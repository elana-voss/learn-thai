{
const $ = s => document.querySelector(s);
const stage = $('#stage'), road = $('#road');
const W = { ...LESSON.words, ...LESSON.names };
const STEPS = ['Listen', 'New words', 'Tones', 'Say it', 'Build sentences', 'Your turn'];
const KEY = 'learn-thai:' + LESSON.id;
const state = Object.assign({ step: -1, speaker: 'm', done: [], missed: [] }, load());
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }

// Every screen gets a number. Work started by an older screen stops when it sees a newer one.
let run = 0;
const gone = t => t !== run;
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sayWord = (id, o) => Sound.say(W[id].th, { who: W[id].who || (id === 'tom' ? 'tom' : 'nok'), ...o });
const btn = (id, icon, label, cls = '') => `<button class="btn ${cls}" id="${id}">${icon ? ICON[icon] : ''}${label}</button>`;
const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
const announce = t => { $('#live').textContent = t; };

function drawRoad() {
  road.hidden = state.step < 0;
  const at = Math.min(state.step, 5);
  if (!road.innerHTML) {
    road.innerHTML = `<button class="home" aria-label="Lesson start">${ICON.home}</button><nav class="stops" aria-label="Lesson steps">${STEPS.map((s, i) => `<button aria-label="${s}"></button>`).join('')}<div class="truck">${truck}</div></nav>`;
    road.querySelector('.home').onclick = () => go(-1);
    road.querySelectorAll('.stops button').forEach((b, i) => { b.onclick = () => go(i); });
  }
  road.querySelectorAll('.stops button').forEach((b, i) => {
    b.classList.toggle('done', state.done.includes(i));
    i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
  });
  road.querySelector('.truck').style.left = (at + .5) / 6 * 100 + '%';
}
function go(step) {
  run++;
  Sound.stop();
  state.step = step;
  if (step >= 0) state.lastStep = step;
  save(); drawRoad();
  [start, listen, words, tones, speak, build, talk, finish][step + 1](run);
  announce(STEPS[step] || LESSON.title);
  stage.focus({ preventScroll: true });
  scrollTo(0, 0);
}
function complete(step) { if (!state.done.includes(step)) state.done.push(step); go(step + 1); }
function miss(id) { if (LESSON.words[id] && !state.missed.includes(id)) state.missed.push(id); save(); }

/* Start */
function start() {
  const resume = state.lastStep > 0 && state.lastStep < 6;
  stage.innerHTML = `<div class="start"><div class="scene">${street(person('nok', { x: 270, y: 268, s: 1.15, pose: 'wai' }) + person('tom', { x: 128, y: 268, s: 1.15, pose: 'wai' }))}</div>
  <div class="intro col"><h1>${LESSON.title}</h1><p>You will hear only Thai. The pictures show what it means. Any step can be skipped.</p>
  <div class="who" role="group" aria-label="Who are you?">
  <button data-s="m"><svg viewBox="0 0 200 104" preserveAspectRatio="xMidYMid slice"><path fill="#ff9d5c" d="M-200 0h600v104h-600z"/>${person('tom', { x: 100, y: 92 })}</svg><span>I’m a man</span></button>
  <button data-s="f"><svg viewBox="0 0 200 104" preserveAspectRatio="xMidYMid slice"><path fill="#f7a8bd" d="M-200 0h600v104h-600z"/>${person('nok', { x: 100, y: 92 })}</svg><span>I’m a woman</span></button></div>
  <p class="note" id="note" hidden></p>
  ${btn('begin', 'play', resume ? 'Continue the lesson' : 'Start the lesson', 'main')}</div></div>`;
  const mark = () => stage.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === state.speaker));
  mark();
  stage.querySelectorAll('[data-s]').forEach(b => { b.onclick = () => {
    state.speaker = b.dataset.s; save(); mark();
    Sound.say(state.speaker === 'm' ? 'สวัสดีครับ' : 'สวัสดีค่ะ', { who: state.speaker === 'm' ? 'tom' : 'nok' });
  }; });
  on('begin', () => go(resume ? state.lastStep : 0));
  const t = run;
  const check = () => {
    if (gone(t)) return;
    const e = Sound.engine(), n = $('#note');
    n.hidden = e === 'device' || e === 'claude';
    if (n.hidden) return;
    n.textContent = e === 'none'
      ? 'There is no sound here. Open this page in Chrome or Safari to hear the Thai.'
      : 'No Thai voice was found. Tap a person above to test the sound. If you hear nothing, add Thai in your device’s text-to-speech settings.';
    wait(1500).then(check);
  };
  wait(1500).then(check);
}

/* 1 Listen */
function listen(t) {
  let slow = false, playing = 0;
  const draw = l => street(
    (l?.friend ? person('lek', { x: 344, y: 282, s: .92 }) : '') +
    person('nok', { x: l?.friend ? 236 : 276, y: 268, s: 1.15, pose: l?.who === 'nok' ? l.pose : 'rest', mouth: l?.who === 'nok' ? 'talk' : 'smile', flip: true }) +
    person('tom', { x: l?.friend ? 88 : 116, y: 268, s: 1.15, pose: l?.who === 'tom' ? l.pose : 'rest', mouth: l?.who === 'tom' ? 'talk' : 'smile' }) +
    (l ? sounds(l.who === 'tom' ? (l.friend ? 134 : 162) : (l.friend ? 190 : 230), 218, l.who === 'nok') : ''));
  stage.innerHTML = `<div class="scene" id="pic">${draw()}</div><div class="pad"><div class="bar col">${btn('replay', 'again', 'Play again')}${btn('slow', 'slow', 'Slower')}${btn('next', 'next', 'Next', 'main')}</div></div>`;
  async function play() {
    const me = ++playing;
    await wait(500);
    for (const l of LESSON.dialogue) {
      if (gone(t) || me !== playing) return;
      $('#pic').innerHTML = draw(l);
      await Sound.say(l.th, { who: l.who, rate: slow ? .55 : .85 });
      if (gone(t) || me !== playing) return;
      await wait(slow ? 1100 : 600);
    }
    if (!gone(t) && me === playing) $('#pic').innerHTML = draw();
  }
  on('replay', play);
  on('slow', e => { slow = !slow; e.currentTarget.setAttribute('aria-pressed', slow); play(); });
  on('next', () => complete(0));
  play();
}

/* 2 New words */
async function words(t) {
  const known = [];
  for (const [g, group] of LESSON.groups.entries()) {
    for (const id of group) { await present(id, t, `Set ${g + 1} of ${LESSON.groups.length}`); if (gone(t)) return; }
    const review = shuffle(known).sort((a, b) => state.missed.includes(b) - state.missed.includes(a)).slice(0, 2);
    let queue = [...shuffle(group), ...shuffle([...group, ...review])];
    const total = queue.length; let done = 0;
    while (queue.length) {
      const id = queue.shift();
      const others = shuffle([...group, ...known].filter(x => x !== id)).sort((a, b) => group.includes(b) - group.includes(a));
      const ok = await pick(id, others.slice(0, 3), done / total, t);
      if (gone(t)) return;
      if (ok) done++; else { miss(id); queue.splice(Math.min(2, queue.length), 0, id); }
    }
    known.push(...group);
  }
  complete(1);
}
function meaningBar(getText) {
  on('mean', () => { const m = $('#meaning'); m.textContent = m.textContent ? '' : getText(); });
}
function present(id, t, label) {
  return new Promise(resolve => {
    let over = false;
    const end = () => { if (!over) { over = true; Sound.stop(); resolve(); } };
    stage.innerHTML = `<div class="work"><p class="turn">${label}</p><button class="big" id="pic" aria-label="Hear it again">${pic(id)}</button><p class="meaning" id="meaning"></p></div>
    <div class="pad"><div class="bar col">${btn('mean', 'eye', 'Meaning')}${btn('skip', '', 'Skip to tones')}${btn('next', 'next', 'Next', 'main')}</div></div>`;
    let auto = true;
    meaningBar(() => { auto = false; return W[id].en; });
    on('pic', () => { auto = false; sayWord(id); });
    on('next', end);
    on('skip', () => complete(1));
    (async () => {
      await wait(350);
      for (let i = 0; i < 2; i++) { if (over || gone(t) || !auto) return; await sayWord(id, { rate: i ? .85 : .65 }); if (over || gone(t) || !auto) return; await wait(1300); }
      if (auto) end();
    })();
  });
}
function pick(id, others, part, t) {
  return new Promise(resolve => {
    let locked = false;
    stage.innerHTML = `<div class="work"><div class="count"><i style="width:${part * 100}%"></i></div><button class="hear" id="hear" aria-label="Hear the word">${ICON.ear}</button>
    <div class="grid">${shuffle([id, ...others]).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div></div>
    <div class="pad"><div class="bar col">${btn('skip', '', 'Skip to tones')}</div></div>`;
    on('hear', () => { if (!locked) sayWord(id); });
    on('skip', () => complete(1));
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
      if (locked) return; locked = true;
      const ok = b.dataset.id === id;
      if (!ok) b.classList.add('wrong');
      stage.querySelector(`.tile[data-id="${id}"]`).classList.add('right');
      announce(ok ? 'Right' : `It was: ${W[id].en}`);
      await sayWord(id, { rate: ok ? .85 : .65 });
      if (gone(t)) return;
      await wait(ok ? 350 : 1200);
      if (!gone(t)) resolve(ok);
    }; });
    wait(300).then(() => { if (!gone(t) && !locked) sayWord(id); });
  });
}

/* 3 Tones */
async function tones(t) {
  const ids = LESSON.tones;
  const draw = (text, part) => { stage.innerHTML = `<div class="work"><div class="count"><i style="width:${part * 100}%"></i></div><p class="turn">${text}</p><button class="hear" id="hear" aria-label="Hear it again">${ICON.ear}</button>
    <div class="grid">${ids.map(x => `<button class="tile tone" data-id="${x}" aria-label="${W[x].en}">${pic(x)}${contour(x)}</button>`).join('')}</div></div>
    <div class="pad"><div class="bar col">${btn('ready', '', part < 0 ? 'Start' : 'Skip to say it', part < 0 ? 'main' : '')}</div></div>`; };
  draw('Tap each one. Only the melody differs.', -1);
  stage.querySelector('.count').hidden = true;
  stage.querySelector('#hear').hidden = true;
  let begin; const begun = new Promise(r => { begin = r; });
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => sayWord(b.dataset.id, { rate: .65, who: 'nok' }); });
  on('ready', begin);
  await begun; if (gone(t)) return;
  let queue = shuffle([...ids, ...ids, ...ids, ...ids]); const total = queue.length; let done = 0;
  while (queue.length) {
    const id = queue.shift();
    draw('Which one do you hear?', done / total);
    on('ready', () => complete(2));
    const say = () => sayWord(id, { rate: .75, who: 'nok' });
    on('hear', say);
    const ok = await new Promise(r => {
      let locked = false;
      stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
        if (locked) return; locked = true;
        const right = b.dataset.id === id;
        if (!right) b.classList.add('wrong');
        stage.querySelector(`.tile[data-id="${id}"]`).classList.add('right');
        await say(); if (gone(t)) return;
        await wait(right ? 300 : 1000); if (!gone(t)) r(right);
      }; });
      wait(300).then(() => { if (!gone(t) && !locked) say(); });
    });
    if (gone(t)) return;
    if (ok) done++; else { miss(id); if (queue.length < 6) queue.push(id); else done++; }
  }
  stage.innerHTML = `<div class="scene">${street(person('nok', { x: 200, y: 268, s: 1.15, pose: 'thumb', mouth: 'happy' }))}</div><div class="intro lead col"><h2>Halfway. A good place to stop for today.</h2><p>Your place is saved on this device.</p></div><div class="pad"><div class="bar col">${btn('later', '', 'Stop here')}${btn('next', 'next', 'Keep going', 'main')}</div></div>`;
  if (!state.done.includes(2)) state.done.push(2);
  state.lastStep = 3; save();
  on('later', () => { go(-1); });
  on('next', () => complete(2));
}

/* 4 Say it */
function speak(t) {
  const items = [...LESSON.groups.flat().map(id => ({ th: W[id].th, en: W[id].en, who: W[id].who || 'nok', pics: [id] })),
    ...LESSON.sentences.map(s => ({ ...s, pics: s.parts }))];
  let i = 0, turn = 0, paused = false;
  const say = (x, rate = .8) => Sound.say(x.th, { who: x.who, rate });
  function draw() {
    const x = items[i];
    stage.innerHTML = `<div class="work"><div class="count"><i style="width:${i / items.length * 100}%"></i></div>
    ${x.pics.length > 1 ? `<div class="slots">${x.pics.map(p => `<div class="slot full">${pic(p)}</div>`).join('')}</div>` : `<div class="big">${pic(x.pics[0])}</div>`}
    <p class="turn" id="cue"></p><div class="meter" id="meter"><i></i></div><p class="meaning" id="meaning"></p></div>
    <div class="pad"><div class="bar col">${btn('back', 'back', '<span class="sr">Back</span>')}${btn('hold', paused ? 'play' : 'pause', paused ? 'Resume' : 'Pause')}${btn('next', 'next', 'Next', 'main')}</div>
    <div class="bar col" style="margin-top:10px">${btn('mean', 'eye', 'Meaning')}${Sound.canRecord() ? btn('rec', 'mic', 'Record me') : ''}</div></div>`;
    $('#back').disabled = !i; $('#back').style.opacity = i ? 1 : .4;
    on('back', () => { if (i) { i--; play(); } });
    on('next', advance);
    on('hold', () => { paused = !paused; if (paused) { turn++; Sound.stop(); draw(); $('#cue').textContent = 'Paused'; } else play(); });
    meaningBar(() => x.en);
    on('rec', recordMe);
  }
  function advance() { if (++i < items.length) play(); else complete(3); }
  async function play() {
    Sound.stop(); paused = false;
    const me = ++turn, x = items[i], old = () => gone(t) || me !== turn;
    draw();
    const cue = $('#cue'), meter = $('#meter');
    cue.textContent = 'Listen';
    await wait(300); if (old()) return;
    await say(x); if (old()) return;
    const ms = 2000 + x.pics.length * 700;
    cue.textContent = 'Say it aloud'; meter.style.setProperty('--t', ms + 'ms'); meter.classList.add('run');
    await wait(ms); if (old()) return;
    cue.textContent = 'Listen again'; meter.classList.remove('run');
    await say(x); if (old()) return;
    await wait(700); if (!old()) advance();
  }
  async function recordMe() {
    Sound.stop(); const me = ++turn, x = items[i], old = () => gone(t) || me !== turn;
    paused = true; draw();
    const cue = $('#cue'), b = $('#rec');
    b.disabled = true;
    try { await Sound.record(); } catch { if (!old()) { cue.textContent = 'The microphone isn’t available here. Say it aloud instead.'; b.hidden = true; } return; }
    if (old()) { Sound.stopRecording(); return; }
    cue.textContent = 'Recording. Say it now.';
    b.disabled = false; b.classList.add('live'); b.innerHTML = ICON.stop + 'Stop';
    b.onclick = async () => {
      b.onclick = null;
      await Sound.stopRecording(); if (old()) return;
      const compare = async () => {
        cue.textContent = 'The original'; await say(x); if (old()) return;
        await wait(300); if (old()) return;
        cue.textContent = 'You'; await Sound.playRecording(); if (!old()) cue.textContent = 'Compare again, or go on';
      };
      b.classList.remove('live'); b.innerHTML = ICON.again + 'Compare'; b.onclick = compare;
      compare();
    };
  }
  play();
}

/* 5 Build sentences */
async function build(t) {
  const all = LESSON.sentences;
  for (const [n, s] of all.entries()) {
    await new Promise(resolve => {
      const extra = shuffle(Object.keys(LESSON.words).filter(x => !s.parts.includes(x) && !['khrap', 'kha', 'phom', 'chan'].includes(x))).slice(0, 5 - s.parts.length + 1);
      let at = 0, wrong = 0;
      stage.innerHTML = `<div class="work"><div class="count"><i style="width:${n / all.length * 100}%"></i></div><button class="hear" id="hear" aria-label="Hear the sentence">${ICON.ear}</button>
      <div class="slots">${s.parts.map(() => '<div class="slot"></div>').join('')}</div><p class="meaning" id="meaning"></p>
      <div class="grid small">${shuffle([...s.parts, ...extra]).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div></div>
      <div class="pad"><div class="bar col">${btn('mean', 'eye', 'Meaning')}${btn('skip', '', 'Skip')}${btn('next', 'next', 'Next', 'main')}</div></div>`;
      $('#next').hidden = true;
      const say = () => Sound.say(s.th, { who: s.who, rate: .75 });
      on('hear', say); on('skip', resolve); on('next', resolve);
      meaningBar(() => s.en);
      stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
        if (at >= s.parts.length) return;
        const id = b.dataset.id;
        stage.querySelectorAll('.tile').forEach(x => x.classList.remove('wrong', 'right'));
        if (id !== s.parts[at]) {
          void b.offsetWidth; b.classList.add('wrong');
          if (++wrong >= 2) { stage.querySelector(`.tile[data-id="${s.parts[at]}"]`).classList.add('right'); miss(s.parts[at]); }
          sayWord(id); return;
        }
        wrong = 0;
        const slot = stage.querySelectorAll('.slot')[at++];
        slot.innerHTML = pic(id); slot.classList.add('full'); b.classList.add('used');
        const last = at === s.parts.length;
        if (last) { $('#skip').hidden = true; $('#next').hidden = false; $('#next').focus(); }
        await sayWord(id); if (gone(t) || !last || !slot.isConnected) return;
        await wait(250); if (!gone(t) && slot.isConnected) say();
      }; });
      const hear = $('#hear');
      wait(350).then(() => { if (!gone(t) && hear.isConnected && !at) say(); });
    });
    if (gone(t)) return;
    Sound.stop();
  }
  complete(4);
}

/* 6 Your turn */
function talk(t) {
  let i = 0;
  function show() {
    const s = LESSON.scene[i], me = state.speaker;
    const draw = talking => street((s.show ? person(s.show, { x: 318, y: 280, s: .95 }) : '') +
      person('nok', { x: s.show ? 146 : 200, y: 262, s: 1.3, pose: talking || s.show ? s.pose : 'rest', mouth: talking ? 'talk' : 'smile' }) + (talking ? sounds(s.show ? 200 : 254, 206) : ''));
    stage.innerHTML = `<div class="scene" id="pic">${draw(true)}</div><p class="turn lead" id="cue">Nok is talking to you</p><p class="meaning" id="meaning"></p>
    <div class="pad"><div class="bar col">${btn('again', 'again', 'Hear again')}${btn('answer', 'ear', 'Hear an answer')}${btn('mean', 'eye', 'Meaning')}${btn('next', 'next', 'I answered', 'main')}</div></div>`;
    const here = $('#cue');
    const ask = async () => {
      $('#pic').innerHTML = draw(true); here.textContent = 'Nok is talking to you';
      await Sound.say(s.th, { who: 'nok', rate: .8 });
      if (gone(t) || !here.isConnected) return;
      $('#pic').innerHTML = draw(false); here.textContent = 'Answer her aloud';
    };
    on('again', ask);
    on('answer', () => { here.textContent = 'You could say this'; $('#pic').innerHTML = draw(false); Sound.say(s[me], { who: me === 'm' ? 'tom' : 'nok', rate: .75 }); });
    meaningBar(() => s.en);
    on('next', () => { if (++i < LESSON.scene.length) show(); else complete(5); });
    ask();
  }
  show();
}

/* Finish */
function finish() {
  const again = state.missed.slice(0, 6);
  stage.innerHTML = `<div class="scene">${street(person('lek', { x: 330, y: 280, s: .95, mouth: 'happy' }) + person('nok', { x: 212, y: 268, s: 1.1, pose: 'wai', mouth: 'happy' }) + person('tom', { x: 90, y: 268, s: 1.1, pose: 'wai', mouth: 'happy' }))}</div>
  <div class="lead col"><h2>${again.length ? 'Lesson done. Hear these once more.' : 'Lesson done.'}</h2>
  <div class="grid small" style="margin-top:12px">${again.map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div></div>
  <div class="pad"><div class="bar col">${btn('over', 'again', 'Start over', 'main')}</div></div>`;
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => sayWord(b.dataset.id, { rate: .7 }); });
  on('over', () => { state.done = []; state.missed = []; state.lastStep = 0; go(-1); });
}



state.lastStep ??= Math.max(0, state.step);
go(-1);
}
