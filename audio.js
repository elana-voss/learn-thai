// Plays the recorded clips (audio/, made by tools/record.mjs).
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
  const NORMAL = 0.8; // 0.8 is the app's normal rate, and the pace the clips are recorded at
  const ready = {}, loading = {};
  let playing = null, latest = 0;
  // Whole clips are held in memory, so playing never waits for the network.
  function loadOne(id) {
    return loading[id] ??= fetch('audio/' + clips[id]).then(x => x.ok ? x.blob() : null)
      .then(b => { ready[id] = b ? URL.createObjectURL(b) : 'audio/' + clips[id]; }, () => { ready[id] = 'audio/' + clips[id]; });
  }
  const soon = (work, ms) => Promise.race([work, new Promise(r => setTimeout(r, ms))]);
  // load([[sex, text], ...]) loads those lines first; load() loads everything that is left.
  const load = lines => soon(Promise.all((lines ? lines.map(l => l.join('|')) : Object.keys(clips)).filter(id => clips[id]).map(loadOne)), 10000);
  const voice = () => voices.length ? 'device' : claudeVoice ? 'claude' : synth ? 'untested' : 'none';
  const engine = () => Object.keys(clips).length ? 'clips' : voice();

  // onstart fires when sound is really heard, so the screen never says "listen" too early.
  let started = null;
  const begin = () => { const f = started; started = null; f?.(); };
  function stop() {
    started = null; latest++;
    if (playing) { playing = null; player.pause(); }
    synth?.cancel();
    try { claudeVoice?.stop(); } catch {}
    current = null;
    finish?.(); finish = null;
  }

  async function say(th, { sex, rate = NORMAL, onstart } = {}) {
    stop();
    const id = `${sex}|${th}`, me = latest;
    if (clips[id] && !ready[id]) { await soon(loadOne(id), 5000); if (me !== latest) return; }
    const src = ready[id];
    if (src && await playClip(src, rate / NORMAL, onstart)) return;
    return speak(th, { sex, rate, onstart });
  }
  // One player for everything: phones only let a player start by itself after a tap has started it once.
  const player = new Audio();
  // True when the clip was played or stopped on purpose, false when it could not be played.
  function playClip(src, speed, onstart) {
    return new Promise(resolve => {
      const me = playing = {};
      const done = ok => { if (finish === end) finish = null; resolve(ok); };
      const end = () => done(true);
      finish = end;
      const mine = f => () => { if (playing === me) f(); };
      player.onplaying = mine(() => { player.onplaying = null; onstart?.(); });
      player.onended = mine(end);
      player.onerror = mine(() => done(false));
      player.src = src;
      player.defaultPlaybackRate = player.playbackRate = speed;
      player.play().catch(() => done(playing !== me));
    });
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

  let rec = null, stream = null, clip = null, own = null;
  const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  async function record() {
    stop();
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const bits = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => bits.push(e.data);
    rec.ended = new Promise(r => { rec.onstop = () => {
      if (clip) URL.revokeObjectURL(clip);
      clip = URL.createObjectURL(new Blob(bits, { type: rec.mimeType }));
      stream.getTracks().forEach(t => t.stop());
      rec = null; r();
    }; });
    rec.start();
  }
  async function stopRecording() { if (rec) { const e = rec.ended; if (rec.state !== 'inactive') rec.stop(); await e; } }
  function playRecording() {
    return new Promise(r => { own = new Audio(clip); own.onended = own.onerror = r; own.onpause = r; own.play().catch(r); });
  }
  const quiet = () => { stop(); own?.pause(); if (rec) stopRecording(); };
  return { say, load, stop: quiet, engine, canRecord, record, stopRecording, playRecording };
})();
