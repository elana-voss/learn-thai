// Plays the recorded clips (audio/packs, made by tools/record.mjs, choose.py and pack.mjs).
// A line without a clip falls back to the device's Thai voice, then to Claude's.
const Sound = (() => {
  const synth = window.speechSynthesis;
  let voices = [], claudeVoice = null, current = null, finish = null;
  const isThai = v => /^th([-_]|$)/i.test(v.lang);
  const findVoices = () => { voices = synth ? synth.getVoices().filter(isThai) : []; };
  findVoices();
  synth?.addEventListener?.('voiceschanged', findVoices);
  // Inside the Claude app the browser voice may be missing; its own voice is the fallback.
  window.claude?.use?.('tts').then(t => { claudeVoice = t; t?.onState?.(({ state }) => { if (state === 'speaking') begin(); }); }, () => {});

  const clips = typeof CLIPS === 'undefined' ? {} : CLIPS;
  const NORMAL = 0.8; // the app's normal rate: recordings play as they are, a browser voice is slowed to this

  // Recordings are played by Howler: fully decoded in memory, on the browser's own sound thread.
  // A larger buffer keeps the sound smooth while a phone is busy drawing. The output stays open between
  // clips, because opening it again can swallow the first syllable.
  const Context = window.AudioContext;
  if (Context) window.AudioContext = class extends Context { constructor(o) { super({ latencyHint: 'playback', ...o }); } };
  Howler.autoSuspend = false;
  const session = type => { try { navigator.audioSession.type = type; } catch {} }; // iPhone: play despite the silent switch
  session('playback');

  const ready = {}, loading = {}, slow = {};
  let playing = null, latest = 0;
  const open = (src, more) => new Promise(done => {
    const h = new Howl({ src: [src], onload: () => done(h), onloaderror: () => done(null), ...more });
  });
  // Several recordings come in one file. Each is cut out of it and handed to the player as it is.
  const packs = {}, got = {}, size = {}; // got = bytes received so far, size = all bytes of a file
  for (const [name, from, long] of Object.values(clips)) size[name] = Math.max(size[name] || 0, from + long);
  const watching = new Set(), moved = () => watching.forEach(f => f());
  const fetched = async name => {
    const r = await fetch(`audio/packs/${name}.mp3`); if (!r.ok) return null;
    const bits = [], from = r.body.getReader(); got[name] = 0;
    for (let x; !(x = await from.read()).done;) { bits.push(x.value); got[name] += x.value.length; moved(); }
    return new Blob(bits);
  };
  const pack = name => packs[name] ??= fetched(name).catch(() => null).then(b => { if (!b) { delete packs[name]; delete got[name]; } return b; });
  const cut = async id => { const [name, from, size] = clips[id], all = await pack(name); return all && all.slice(from, from + size, 'audio/mpeg'); };
  const asText = blob => new Promise(done => { const f = new FileReader(); f.onload = () => done(f.result); f.readAsDataURL(blob); });
  const loadOne = id => loading[id] ??= cut(id).then(async b => b && open(await asText(b))).then(h => { if (h) ready[id] = h; else delete loading[id]; moved(); });
  // How long a line takes to say, in ms. Taken from its recording, or guessed from its letters if there is none.
  const length = (th, sex) => ready[`${sex}|${th}`]?.duration() * 1000 || 400 + th.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E ]/g, '').length * 95;

  // Short sounds for right and wrong.
  const chimes = { true: new Howl({ src: ['sounds/right.mp3'] }), false: new Howl({ src: ['sounds/wrong.mp3'] }) };
  const chime = right => { chimes[!!right].play(); };

  const soon = (work, ms) => Promise.race([work, new Promise(r => setTimeout(r, ms))]);
  /* Loads these lines. progress is told how much is there, from 0 to 1: a file counts while it arrives, a line once it can be played.
     It gives up when nothing has moved for ten seconds; what is missing is then loaded when it is needed. */
  function load(lines, progress) {
    const ids = [...new Set(lines.map(l => l.join('|')))].filter(id => clips[id]), files = [...new Set(ids.filter(id => !ready[id]).map(id => clips[id][0]))];
    const sum = (list, f) => list.reduce((n, x) => n + f(x), 0), all = sum(files, f => size[f]) + sum(ids, id => clips[id][2]);
    return new Promise(done => {
      let limit;
      const end = () => { clearTimeout(limit); watching.delete(step); done(); };
      const step = () => { clearTimeout(limit); limit = setTimeout(end, 10000); progress?.((sum(files, f => got[f] || 0) + sum(ids, id => ready[id] ? clips[id][2] : 0)) / all); };
      watching.add(step); step();
      Promise.all(ids.map(loadOne)).then(end);
    });
  }
  const voice = () => voices.length ? 'device' : claudeVoice ? 'claude' : synth ? 'untested' : 'none';
  const engine = () => Object.keys(clips).length ? 'clips' : voice();

  // onstart fires when sound is really heard, so the screen never says "listen" too early.
  let started = null;
  const begin = () => { const f = started; started = null; f?.(); };
  function stop() {
    started = null; latest++;
    if (playing) { const p = playing; playing = null; p.howl.stop(p.id); }
    synth?.cancel();
    try { claudeVoice?.stop(); } catch {}
    current = null;
    finish?.(); finish = null;
  }

  async function say(th, { sex, rate = NORMAL, onstart } = {}) {
    stop();
    const id = `${sex}|${th}`, me = latest;
    if (clips[id] && !ready[id]) { await soon(loadOne(id), 5000); if (me !== latest) return; }
    let howl = ready[id];
    // Slower needs the browser's stretching player, which keeps the pitch.
    if (howl && rate < NORMAL) { howl = await (slow[id] ??= cut(id).then(b => b && open(URL.createObjectURL(b), { format: ['mp3'], html5: true, rate: rate / NORMAL }))) || howl; if (me !== latest) return; }
    if (howl && await playClip(howl, onstart)) return;
    return speak(th, { sex, rate, onstart });
  }
  // True when the clip was played or stopped on purpose, false when it could not be played.
  function playClip(howl, onstart) {
    return new Promise(resolve => {
      wake();
      const id = howl.play(), me = playing = { howl, id };
      const end = ok => { if (finish === stopped) finish = null; if (playing === me) playing = null; resolve(ok); };
      const stopped = () => end(true);
      finish = stopped;
      howl.once('play', () => { if (playing === me) onstart?.(); }, id);
      howl.once('end', stopped, id);
      howl.once('playerror', () => end(playing !== me), id);
    });
  }
  // A phone call or another app can take the sound away: tell the app instead of hanging, and wake up at the next clip.
  let watched = null;
  function wake() {
    const c = Howler.ctx;
    if (!c) return;
    if (watched !== c) { watched = c; c.addEventListener('statechange', () => { if (c.state !== 'running' && playing) api.onInterrupt?.(); }); }
    if (c.state !== 'running') c.resume().catch(() => {});
  }
  function speak(th, { sex, rate, onstart }) {
    return new Promise(resolve => {
      const kind = voice(), length = 2500 + th.length * 190 / rate;
      let limit;
      const done = () => { clearTimeout(limit); if (finish === done) { finish = null; started = null; } resolve(); };
      finish = done;
      if (kind === 'none') { onstart?.(); limit = setTimeout(done, 900); return; }
      // Some browsers never report the end of speech, so there is always a time limit.
      // It starts counting at the first sound, because a voice can take seconds to arrive.
      started = () => { clearTimeout(limit); limit = setTimeout(done, length); onstart?.(); };
      limit = setTimeout(done, kind === 'claude' ? 15000 : length + 2000);
      if (kind === 'claude') {
        claudeVoice.speak(th, { language: 'th', rate: Math.max(0.7, rate), voice: sex === 'm' ? 'rounded' : 'airy' }).then(done, done);
        return;
      }
      const u = current = new SpeechSynthesisUtterance(th);
      u.lang = 'th-TH';
      if (voices.length) u.voice = voices[0];
      u.rate = rate;
      u.pitch = sex === 'm' ? 0.7 : 1.25;
      u.onstart = () => { if (current === u) begin(); };
      u.onend = u.onerror = done;
      synth.speak(u);
    });
  }

  let rec = null, stream = null, own = null;
  const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  async function record() {
    stop();
    session('play-and-record');
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const bits = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => bits.push(e.data);
    rec.ended = new Promise(r => { rec.onstop = () => {
      const type = rec.mimeType, url = URL.createObjectURL(new Blob(bits, { type }));
      const format = [/mp4|aac/.test(type) ? 'mp4' : /ogg/.test(type) ? 'ogg' : 'webm'];
      own = open(url, { format }).then(h => h || open(url, { format, html5: true }));
      session('playback');
      stream.getTracks().forEach(t => t.stop());
      rec = null; r();
    }; });
    rec.start();
  }
  async function stopRecording() { if (rec) { const e = rec.ended; if (rec.state !== 'inactive') rec.stop(); await e; } }
  const playRecording = async () => { stop(); const me = latest, howl = await own; if (howl && me === latest) await playClip(howl); };
  const quiet = () => { stop(); if (rec) stopRecording(); };
  const api = { say, load, length, chime, stop: quiet, engine, canRecord, record, stopRecording, playRecording };
  return api;
})();
