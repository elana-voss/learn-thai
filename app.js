{
const $ = s => document.querySelector(s);
const stage = $('#stage'), road = $('#road');
const W = { ...LESSON.words, ...LESSON.names };
const STEPS = ['Listen', 'New words', 'Tones', 'Say it', 'Build sentences', 'Your turn'];
const KEY = 'learn-thai:' + LESSON.id;
const state = Object.assign({ step: -1, speaker: 'm', done: [], missed: [], meaning: false }, load());
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }

// Every screen gets a number. Work started by an older screen stops when it sees a newer one.
let run = 0;
const gone = t => t !== run;
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const whoSays = id => W[id].who || (id === 'tom' ? 'tom' : 'nok');
const btn = (id, icon, label, cls = '') => `<button class="btn ${cls}" id="${id}">${icon ? ICON[icon] : ''}${label}</button>`;
const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
const announce = t => { $('#live').textContent = t; };
const bar = part => `<div class="count"><i style="width:${part * 100}%"></i></div>`;
const caption = '<p class="meaning" id="meaning"></p>';

/* The dock is the same on every step: [side action] [voice button and cue] [go on].
   The voice button always repeats the last thing said, and shows whose turn it is. */
const dock = (side, go) => `<div class="dock col">${side || '<span></span>'}<button class="cue" id="cue"><i></i><span></span></button>${btn('next', 'next', go)}</div>`;
const CUES = { wait: ['wait', 'One moment'], listen: ['ear', 'Listen'], tap: ['tap', 'Tap'], say: ['talk', 'Say it'], idle: ['again', 'Hear again'] };
function cue(is, text) {
  const e = $('#cue'); if (!e) return;
  e.dataset.is = is;
  e.firstChild.innerHTML = ICON[CUES[is][0]];
  e.lastChild.textContent = text || CUES[is][1];
  e.setAttribute('aria-label', (text || CUES[is][1]) + '. Hear it again');
  $('.grid')?.classList.toggle('held', is === 'wait' || is === 'listen');
}
const ready = yes => $('#next')?.classList.toggle('ready', yes);

/* English is one switch for the whole lesson. It always belongs to what was said last. */
let english = '';
function mean(text) { english = text; showMeaning(); }
function showMeaning() { const m = $('#meaning'); if (m) m.textContent = state.meaning ? english : ''; }

/* Speak, keep the cue true to the sound, then hand over. Resolves false if something newer took over. */
let turn = 0;
async function voice(th, who, { rate, then = ['idle'], started } = {}) {
  const me = ++turn;
  cue('wait');
  await Sound.say(th, { who, rate, onstart: () => { if (me === turn) { cue('listen'); started?.(); } } });
  if (me !== turn) return false;
  cue(...then);
  return true;
}
const word = (id, o) => voice(W[id].th, whoSays(id), o);
function hush() { turn++; Sound.stop(); }

function drawRoad() {
  road.hidden = state.step < 0;
  const at = Math.min(state.step, 5);
  if (!road.innerHTML) {
    road.innerHTML = `<button class="home" aria-label="Lesson start">${ICON.home}</button><nav class="stops" aria-label="Lesson steps">${STEPS.map((s, i) => `<button aria-label="${s}" title="${s}"></button>`).join('')}<div class="truck">${truck}</div></nav><button class="eye" aria-label="Show English"></button>`;
    road.querySelector('.home').onclick = () => go(-1);
    road.querySelectorAll('.stops button').forEach((b, i) => { b.onclick = () => go(i); });
    const eye = road.querySelector('.eye');
    const paint = () => { eye.setAttribute('aria-pressed', state.meaning); eye.innerHTML = ICON[state.meaning ? 'eye' : 'noeye']; };
    eye.onclick = () => { state.meaning = !state.meaning; save(); paint(); showMeaning(); };
    paint();
  }
  road.querySelectorAll('.stops button').forEach((b, i) => {
    b.classList.toggle('done', state.done.includes(i));
    i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
  });
  road.querySelector('.truck').style.left = (at + .5) / 6 * 100 + '%';
}
function go(step) {
  run++;
  hush();
  english = '';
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
  <div class="intro col"><h1>${LESSON.title}</h1><p>You will hear only Thai. The pictures show what it means, and the eye at the top adds English. Tap any stop on the road to jump ahead.</p>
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
  const draw = (l, talking) => street(
    (l?.friend ? person('lek', { x: 344, y: 282, s: .92 }) : '') +
    person('nok', { x: l?.friend ? 236 : 276, y: 268, s: 1.15, pose: talking && l.who === 'nok' ? l.pose : 'rest', mouth: talking && l.who === 'nok' ? 'talk' : 'smile', flip: true }) +
    person('tom', { x: l?.friend ? 88 : 116, y: 268, s: 1.15, pose: talking && l.who === 'tom' ? l.pose : 'rest', mouth: talking && l.who === 'tom' ? 'talk' : 'smile' }) +
    (talking ? sounds(l.who === 'tom' ? (l.friend ? 134 : 162) : (l.friend ? 190 : 230), 218, l.who === 'nok') : ''));
  stage.innerHTML = `<div class="scene" id="pic">${draw()}</div>${caption}${dock(btn('slow', 'slow', 'Slower'), 'Next')}`;
  async function play() {
    const me = ++playing;
    ready(false);
    for (const l of LESSON.dialogue) {
      const heard = await voice(l.th, l.who, { rate: slow ? .6 : .8, then: ['listen'], started: () => { $('#pic').innerHTML = draw(l, true); mean(l.en); } });
      if (!heard || gone(t) || me !== playing) return;
      $('#pic').innerHTML = draw(l);
      await wait(slow ? 900 : 450);
      if (gone(t) || me !== playing) return;
    }
    cue('idle'); ready(true);
  }
  on('cue', play);
  on('slow', e => { slow = !slow; e.currentTarget.setAttribute('aria-pressed', slow); play(); });
  on('next', () => complete(0));
  play();
}

/* 2 New words */
async function words(t) {
  const known = [];
  for (const group of LESSON.groups) {
    for (const id of group) { await present(id, t); if (gone(t)) return; }
    const review = shuffle(known).sort((a, b) => state.missed.includes(b) - state.missed.includes(a)).slice(0, 2);
    const queue = [...shuffle(group), ...shuffle([...group, ...review])];
    const total = queue.length; let done = 0;
    while (queue.length) {
      const id = queue.shift();
      const others = shuffle([...group, ...known].filter(x => x !== id)).sort((a, b) => group.includes(b) - group.includes(a));
      const ok = await pick(id, [id, ...others.slice(0, 3)], done / total, t);
      if (gone(t)) return;
      if (ok) done++; else { miss(id); queue.splice(Math.min(2, queue.length), 0, id); }
    }
    known.push(...group);
  }
  complete(1);
}
function present(id, t) {
  return new Promise(resolve => {
    stage.innerHTML = `<div class="work"><div class="big">${pic(id)}</div>${caption}</div>${dock('', 'Next')}`;
    mean(W[id].en);
    on('cue', () => word(id));
    on('next', () => { hush(); resolve(); });
    (async () => {
      if (!await word(id, { then: ['listen'] })) return;
      const me = turn; await wait(900);
      if (gone(t) || me !== turn) return;
      if (await word(id)) ready(true);
    })();
  });
}
/* Hear one, tap its picture. Used for words and for tones. Skip leaves out this one item. */
function pick(id, ids, part, t, tile = pic, who) {
  return new Promise(resolve => {
    let locked = false;
    stage.innerHTML = `<div class="work">${bar(part)}<div class="grid">${(tile === pic ? shuffle(ids) : ids).map(x => `<button class="tile ${tile === pic ? '' : 'tone'}" data-id="${x}" aria-label="${W[x].en}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock('', 'Skip')}`;
    mean('');
    const say = () => voice(W[id].th, who || whoSays(id), { then: ['tap', 'Tap what you hear'] });
    on('cue', () => { if (!locked) say(); });
    on('next', () => { hush(); resolve(true); });
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
      if (locked) return; locked = true;
      hush();
      const ok = b.dataset.id === id;
      if (!ok) b.classList.add('wrong');
      stage.querySelector(`.tile[data-id="${id}"]`).classList.add('right');
      cue('idle', ok ? 'Right' : 'This one');
      announce(ok ? 'Right' : `It was: ${W[id].en}`);
      mean(W[id].en);
      const me = turn;
      if (ok) await wait(state.meaning ? 1200 : 650);
      else { await voice(W[id].th, who || whoSays(id), { then: ['idle', 'This one'] }); await wait(900); }
      if (!gone(t) && (!ok || me === turn)) resolve(ok);
    }; });
    say();
  });
}

/* 3 Tones */
async function tones(t) {
  const ids = LESSON.tones, tile = x => pic(x) + contour(x);
  await new Promise(resolve => {
    stage.innerHTML = `<div class="work"><div class="grid">${ids.map(x => `<button class="tile tone" data-id="${x}" aria-label="${W[x].en}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock('', 'Next')}`;
    let last = ids[0];
    const heard = new Set();
    const say = () => { mean(W[last].en); heard.add(last); return voice(W[last].th, 'nok', { then: ['tap', 'Tap both to compare'] }).then(ok => { if (ok && heard.size === ids.length) ready(true); }); };
    cue('tap', 'Tap both to compare');
    on('cue', say);
    on('next', () => { hush(); resolve(); });
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => { last = b.dataset.id; say(); }; });
  });
  if (gone(t)) return;
  const queue = shuffle([...ids, ...ids, ...ids, ...ids]), total = queue.length; let done = 0;
  while (queue.length) {
    const id = queue.shift();
    const ok = await pick(id, ids, done / total, t, tile, 'nok');
    if (gone(t)) return;
    if (ok) done++; else { miss(id); if (queue.length < 6) queue.push(id); else done++; }
  }
  complete(2);
}

/* 4 Say it */
function speak(t) {
  const items = [...LESSON.groups.flat().map(id => ({ th: W[id].th, en: W[id].en, who: whoSays(id), pics: [id] })),
    ...LESSON.sentences.map(s => ({ ...s, pics: s.parts }))];
  let i = 0, mic = Sound.canRecord();
  function show() {
    const x = items[i];
    stage.innerHTML = `<div class="work">${bar(i / items.length)}
    ${x.pics.length > 1 ? `<div class="slots">${x.pics.map(p => `<div class="slot full">${pic(p)}</div>`).join('')}</div>` : `<div class="big">${pic(x.pics[0])}</div>`}${caption}</div>${dock(mic ? btn('rec', 'mic', 'Record') : '', 'Next')}`;
    mean(x.en);
    const say = then => voice(x.th, x.who, { then: then || ['say'] });
    on('cue', () => say().then(ok => ok && ready(true)));
    on('next', () => { hush(); if (++i < items.length) show(); else complete(3); });
    on('rec', () => recordMe(x, say));
    say().then(ok => ok && ready(true));
  }
  async function recordMe(x, say) {
    hush();
    const b = $('#rec'), item = i, old = () => gone(t) || item !== i || !b.isConnected;
    b.disabled = true; cue('wait');
    try { await Sound.record(); } catch {
      if (old()) return;
      mic = false; b.style.visibility = 'hidden'; cue('say');
      $('#meaning').textContent = 'No microphone here. Just say it aloud.';
      return;
    }
    if (old()) { Sound.stopRecording(); return; }
    cue('say', 'Recording');
    b.disabled = false; b.classList.add('live'); b.innerHTML = ICON.stop + 'Stop';
    const compare = async () => {
      if (!await say(['listen', 'You']) || old()) return;
      const me = turn; await Sound.playRecording();
      if (!old() && me === turn) { cue('say'); ready(true); }
    };
    b.onclick = async () => {
      b.onclick = null;
      await Sound.stopRecording(); if (old()) return;
      b.classList.remove('live'); b.innerHTML = ICON.again + 'Compare'; b.onclick = compare;
      compare();
    };
  }
  show();
}

/* 5 Build sentences */
async function build(t) {
  const all = LESSON.sentences;
  for (const [n, s] of all.entries()) {
    await new Promise(resolve => {
      const extra = shuffle(Object.keys(LESSON.words).filter(x => !s.parts.includes(x) && !['khrap', 'kha', 'phom', 'chan'].includes(x))).slice(0, 6 - s.parts.length);
      let at = 0, wrong = 0;
      stage.innerHTML = `<div class="work">${bar(n / all.length)}<div class="slots">${s.parts.map(() => '<div class="slot"></div>').join('')}</div>${caption}
      <div class="grid small">${shuffle([...s.parts, ...extra]).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div></div>${dock('', 'Skip')}`;
      const prompt = ['tap', 'Tap in this order'];
      const say = () => { mean(s.en); return voice(s.th, s.who, { then: at < s.parts.length ? prompt : ['idle'] }); };
      on('cue', say);
      on('next', () => { hush(); resolve(); });
      stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
        if (at >= s.parts.length) return;
        const id = b.dataset.id;
        stage.querySelectorAll('.tile').forEach(x => x.classList.remove('wrong', 'right'));
        if (id !== s.parts[at]) {
          void b.offsetWidth; b.classList.add('wrong');
          if (++wrong >= 2) { stage.querySelector(`.tile[data-id="${s.parts[at]}"]`).classList.add('right'); miss(s.parts[at]); }
          return;
        }
        wrong = 0;
        const slot = stage.querySelectorAll('.slot')[at++];
        slot.innerHTML = pic(id); slot.classList.add('full'); b.classList.add('used');
        if (at < s.parts.length) return;
        $('#next').lastChild.textContent = 'Next';
        if (await say()) ready(true);
      }; });
      say();
    });
    if (gone(t)) return;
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
    stage.innerHTML = `<div class="scene" id="pic">${draw()}</div>${caption}${dock(btn('answer', '', 'Example'), 'Next')}`;
    const still = () => { $('#pic').innerHTML = draw(); };
    const ask = async () => {
      mean(s.en);
      if (await voice(s.th, 'nok', { then: ['say', 'Answer aloud'], started: () => { $('#pic').innerHTML = draw(true); } })) { still(); ready(true); }
    };
    on('cue', ask);
    on('answer', () => { still(); mean(s[me + 'en']); voice(s[me], me === 'm' ? 'tom' : 'nok', { then: ['say', 'Answer aloud'] }).then(ok => ok && ready(true)); });
    on('next', () => { hush(); if (++i < LESSON.scene.length) show(); else complete(5); });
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
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => word(b.dataset.id); });
  on('over', () => { state.done = []; state.missed = []; state.lastStep = 0; go(-1); });
}



state.lastStep ??= Math.max(0, state.step);
go(-1);
}
