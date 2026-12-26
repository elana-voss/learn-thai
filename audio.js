// Every sound goes through Sound.say(), so recorded clips can replace the device voice later.
const Sound = (() => {
  const synth = window.speechSynthesis;
  let voices = [], claudeVoice = null, current = null, finish = null;
  const isThai = v => /^th([-_]|$)/i.test(v.lang);
  const load = () => { voices = synth ? synth.getVoices().filter(isThai) : []; };
  load();
  synth?.addEventListener?.('voiceschanged', load);
  // Inside the Claude app the browser voice may be missing; its own voice is the fallback.
  window.claude?.use?.('tts').then(t => { claudeVoice = t; t?.onState?.(({ state }) => { if (state === 'speaking') begin(); }); }, () => {});

  const engine = () => voices.length ? 'device' : claudeVoice ? 'claude' : synth ? 'untested' : 'none';

  // onstart fires when sound is really heard, so the screen never says "listen" too early.
  let started = null;
  const begin = () => { const f = started; started = null; f?.(); };
  function stop() {
    started = null;
    synth?.cancel();
    try { claudeVoice?.stop(); } catch {}
    current = null;
    finish?.(); finish = null;
  }

  function say(th, { who, rate = 0.8, onstart } = {}) {
    stop();
    return new Promise(resolve => {
      const kind = engine(), length = 2500 + th.length * 190 / rate;
      let limit;
      const done = () => { clearTimeout(limit); if (finish === done) { finish = null; started = null; } resolve(); };
      finish = done;
      if (kind === 'none') { onstart?.(); limit = setTimeout(done, 900); return; }
      // Some browsers never report the end of speech, so there is always a time limit.
      // It starts counting at the first sound, because a voice can take seconds to arrive.
      started = () => { clearTimeout(limit); limit = setTimeout(done, length); onstart?.(); };
      limit = setTimeout(done, kind === 'claude' ? 15000 : length + 2000);
      if (kind === 'claude') {
        claudeVoice.speak(th, { language: 'th', rate: Math.max(0.7, rate), voice: who === 'tom' ? 'rounded' : 'airy' }).then(done, done);
        return;
      }
      const u = current = new SpeechSynthesisUtterance(th);
      u.lang = 'th-TH';
      if (voices.length) u.voice = voices[0];
      u.rate = rate;
      u.pitch = who === 'tom' ? 0.7 : who === 'nok' ? 1.25 : 1;
      u.onstart = () => { if (current === u) begin(); };
      u.onend = u.onerror = done;
      synth.speak(u);
    });
  }

  let rec = null, stream = null, clip = null, player = null;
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
    return new Promise(r => { player = new Audio(clip); player.onended = player.onerror = r; player.onpause = r; player.play().catch(r); });
  }
  const quiet = () => { stop(); player?.pause(); if (rec) stopRecording(); };
  return { say, stop: quiet, engine, canRecord, record, stopRecording, playRecording };
})();
