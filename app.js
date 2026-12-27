{
const $ = s => document.querySelector(s);
const stage = $('#stage'), road = $('#road');
const W = { ...WORDS, ...NAMES };
const REVIEW = 9; // the review is a screen of its own, not a step
const STEPS = ['Listen', 'New words', 'Tones', 'Say it', 'Sentences', 'Your turn', 'Story'];
const stepsOf = l => l.story ? STEPS : STEPS.slice(0, 6); // the story comes last, and lesson 1 has none

/* Saved progress. Raise the version and convert here whenever the shape changes. */
const KEY = 'learn-thai';
const S = Object.assign({ v: 3, speaker: 'm', meaning: false, lessons: {} }, load());
function load() {
  try {
    const now = JSON.parse(localStorage.getItem(KEY));
    if (now) return now;
    const old = JSON.parse(localStorage.getItem('learn-thai:lesson1')); // version 1 knew one lesson only
    if (old) return { speaker: old.speaker, meaning: old.meaning, lessons: { lesson1: { step: old.lastStep || 0, at: null, done: old.done || [], missed: [] } } };
  } catch {}
  return {};
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
if (!S.words) { // version 2 had no word memory: start it with the words already taught
  S.words = {}; S.v = 3;
  Memory.use(S.words, save);
  for (const l of LESSONS) if (S.lessons[l.id]?.done.includes(1)) Memory.teach(l.groups.flat(), S.lessons[l.id].missed);
}
Memory.use(S.words, save);
let LESSON, P, here = -1; // the open lesson, its progress, the step on screen (-1 = its start)
const keep = at => { P.at = at; save(); }; // the exact place within a step

const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// A word is always spoken by the voice of the lesson that taught it, so its recording exists.
const home = id => LESSONS.find(l => l.groups.flat().includes(id));
const whoSays = id => W[id].who || (home(id) || LESSON).partner;
const sexOf = who => (LESSON.cast[who] || LESSONS.find(l => l.cast[who]).cast[who]).voice;
const place = front => PLACES[LESSON.place](front, LESSON.things);
const btn = (id, icon, label, cls = '') => `<button class="btn ${cls}" id="${id}">${icon ? ICON[icon] : ''}${label}</button>`;
const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
const announce = t => { $('#live').textContent = t; };
/* One quiet bar for the whole step. It never starts over within a step. */
const bar = part => { $('#bar i').style.width = part * 100 + '%'; };
const caption = '<p class="meaning" id="meaning"></p>';

/* The dock is the same on every step: Back, a side action, the voice button, Pause, Next.
   The voice button always repeats the last thing said. Its icon: a speaker while Thai is heard,
   a replay arrow once it can be repeated, a speaking person when it is the learner's turn. */
const key = (id, icon, label) => `<button class="key" id="${id}"><i>${ICON[icon]}</i><span>${label}</span></button>`;
const dock = side => `<div class="dock">${key('back', 'back', 'Back')}${side || '<span></span>'}<button class="cue" id="cue" aria-label="Hear again"><i>${ICON.ear}</i><svg class="ring" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="41" pathLength="100"/></svg></button>${key('pause', 'pause', 'Pause')}${key('next', 'next', 'Next')}</div>`;
function cue(is, ms) {
  const e = $('#cue'); if (!e) return;
  if (e.dataset.is !== is) {
    e.firstChild.innerHTML = ICON[{ listen: 'ear', idle: 'again', say: 'talk' }[is]];
    e.setAttribute('aria-label', is === 'say' ? 'Your turn to speak. Hear again' : 'Hear again');
  }
  e.dataset.is = is;
  e.classList.remove('run');
  if (ms) { e.style.setProperty('--t', ms + 'ms'); void e.offsetWidth; e.classList.add('run'); }
}
/* Pictures are dimmed until it is time to tap them. */
const hold = yes => $('.grid')?.classList.toggle('held', yes);
const ready = yes => $('#next')?.classList.toggle('ready', yes);

/* Steps run by themselves. Every screen says what Back, Next, the voice button and resuming do. */
let paused = false;
function setPaused(yes) {
  paused = yes;
  const b = $('#pause'); if (!b) return;
  b.firstChild.innerHTML = ICON[yes ? 'play' : 'pause'];
  b.lastChild.textContent = yes ? 'Resume' : 'Pause';
}
function nav({ back, next, again, resume }) {
  paused = false;
  const act = f => () => { const was = paused; setPaused(false); hush(); was && f === again ? (resume || again)() : f(); };
  on('back', act(back)); on('next', act(next)); on('cue', act(again));
  on('pause', () => {
    if (paused) { setPaused(false); (resume || again)(); }
    else pauseNow();
  });
}
function pauseNow() { if (paused || !$('#pause')) return; setPaused(true); hush(); cue('idle'); }
/* The lesson waits when the app is hidden or something else, such as a call, stops the sound. */
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseNow(); });
Sound.onInterrupt = pauseNow;
/* Wait, but give up if the learner did something or the screen changed meanwhile. */
async function after(ms) { const me = turn; await wait(ms); return me === turn; }

/* Time to speak fits the sentence: twice as long as its recording, plus time to react, or to think of an answer. */
const speakTime = (s, who, think) => Math.round((think ? 3000 : 1000) + 2 * Sound.length(s.th, sexOf(who)));
const CHIME = 350; // the sound for right or wrong ends before any Thai starts

/* English is one switch for the whole lesson. It always belongs to what was said last. */
let english = '';
function mean(text) { english = text; showMeaning(); }
function showMeaning() { const m = $('#meaning'); if (m) m.textContent = S.meaning ? english : ''; }

/* Speak, keep the cue true to the sound, then hand over. Resolves false if something newer took over. */
let turn = 0;
async function voice(th, who, { rate, then = ['idle'], started } = {}) {
  const me = ++turn;
  hold(true);
  await Sound.say(th, { sex: sexOf(who), rate, onstart: () => { if (me === turn) { cue('listen'); started?.(); } } });
  if (me !== turn) return false;
  cue(...then);
  hold(false);
  return true;
}
const word = (id, o) => voice(W[id].th, whoSays(id), o);
function hush() { turn++; Sound.stop(); }

function drawRoad() {
  road.hidden = here < 0;
  const at = Math.min(here, stepsOf(LESSON).length - 1);
  if (road.dataset.of !== LESSON.id) {
    road.dataset.of = LESSON.id;
    road.innerHTML = `<button class="home" aria-label="All lessons">${ICON.home}</button><p id="stepname"></p><nav class="stops" aria-label="Lesson steps">${stepsOf(LESSON).map(s => `<button aria-label="${s}" title="${s}"></button>`).join('')}</nav><button class="eye" aria-label="Show English"><span>English</span></button><div id="bar"><i></i></div>`;
    road.querySelector('.home').onclick = list;
    road.querySelectorAll('.stops button').forEach((b, i) => { b.onclick = () => go(i); });
    const eye = road.querySelector('.eye');
    const paint = () => eye.setAttribute('aria-pressed', S.meaning);
    eye.onclick = () => { S.meaning = !S.meaning; save(); paint(); showMeaning(); };
    paint();
  }
  road.querySelectorAll('.stops button').forEach((b, i) => {
    b.classList.toggle('done', P.done.includes(i));
    i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
  });
  road.querySelector('.stops').hidden = here === REVIEW;
  $('#stepname').textContent = $('#stepname').title = here === REVIEW ? 'Review' : STEPS[at];
}
function go(step, at = null) {
  hush();
  english = '';
  here = step;
  if (step >= 0) { P.step = step; P.at = at; }
  save(); drawRoad();
  step >= stepsOf(LESSON).length ? finish() : [start, listen, words, tones, speak, build, talk, story][step + 1](at);
  announce(stepsOf(LESSON)[step] || LESSON.title);
  stage.focus({ preventScroll: true });
  scrollTo(0, 0);
}
function complete(step) {
  if (!P.done.includes(step)) P.done.push(step);
  if (step === 1) Memory.teach(LESSON.groups.flat(), P.missed);
  go(step + 1);
}
function miss(id) { if (WORDS[id] && !P.missed.includes(id)) P.missed.push(id); Memory.miss(id); save(); }

/* What each step can say, so that it is loaded before the step begins. Without a step: the whole lesson. */
function stepLines(i) {
  const line = l => [sexOf(l.who || LESSON.partner), l.th], word = id => [sexOf(whoSays(id)), W[id].th];
  const words = LESSON.groups.flat(), me = S.speaker, mine = l => [sexOf(LESSON.learner[me].who), l.th];
  const steps = [
    () => LESSON.dialogue.map(line),
    () => [...words.map(word), ...Object.values(LESSON.intros || {}).flat().map(line)],
    () => LESSON.tones.map(t => line(W[t.id])).concat(LESSON.tones.map(t => [sexOf(LESSON.partner), W[t.id].th])),
    () => [...words.map(word), ...LESSON.sentences.map(line)],
    () => LESSON.build.map(line),
    () => LESSON.scene.flatMap(s => [line(s), mine(s[me])]),
    () => storyLines(LESSON).map(line)
  ];
  return i === undefined ? steps.flatMap(f => f()) : steps[i]();
}

/* The list of lessons: the one to do now on top, then all of them. Nothing is locked. */
const isDone = l => S.lessons[l.id]?.done.length >= stepsOf(l).length;
/* The lesson to do now: the one opened last, or else the first that isn't done. */
const current = () => LESSONS.find(l => l.id === S.last && !isDone(l)) || LESSONS.find(l => !isDone(l));
function pickLesson(lesson) {
  LESSON = lesson;
  P = S.lessons[lesson.id] ??= { step: 0, at: null, done: [], missed: [] };
}
/* Where to go on: the exact place, or the first step that was jumped over. Null if there is nothing to go on with. */
function openAt() {
  if (P.step < stepsOf(LESSON).length) return P.step || P.at ? [P.step, P.at] : null;
  const left = stepsOf(LESSON).findIndex((s, i) => !P.done.includes(i));
  return left < 0 ? null : [left, null];
}
function open(lesson) { pickLesson(lesson); S.last = lesson.id; go(-1); }
function list() {
  hush(); here = -1; road.hidden = true;
  const now = current(), due = Memory.due().length, first = due > Memory.MOST || !now, topics = COURSE.filter(t => LESSONS.some(l => l.topic === t)), coming = COURSE.filter(t => !topics.includes(t));
  pickLesson(now || LESSONS.at(-1));
  const from = now && openAt(), steps = (n, l) => `${n} of ${stepsOf(l).length} steps done`;
  const row = l => {
    const n = S.lessons[l.id]?.done.length || 0, is = isDone(l) ? 'done' : l === now ? 'now' : 'open';
    return `<li><button data-id="${l.id}" class="${is}"${is === 'now' ? ' aria-current="true"' : ''}><i>${is === 'done' ? ICON.check : ''}</i><span>${l.title}</span><small>${is === 'done' ? 'Done' : n ? steps(n, l) : ''}</small></button></li>`;
  };
  stage.innerHTML = `<div class="scene low">${place(person(LESSON.right, { x: 276, y: 268, s: 1.15, pose: now ? 'rest' : 'wai', mouth: 'smile', flip: true }) + person(LESSON.left, { x: 116, y: 268, s: 1.15, pose: 'wai', mouth: 'smile' }))}</div>
  <div class="intro col">${now
    ? `<h1>${LESSON.title}</h1>`
    : `<h1>All lessons done</h1><p>${due ? 'Keep your words fresh.' : `Next review ${when(Memory.next())}.`} Tap a lesson to do it again.</p>`}${(first ? b => b.reverse() : b => b)([
    now && btn('go', 'play', from ? 'Continue' : 'Start', first ? 'plain' : ''),
    due && btn('review', 'again', `Review ${count(Math.min(due, Memory.MOST))}`, first ? '' : 'plain')
  ].filter(Boolean)).join('')}</div>
  <div class="list col">${topics.map(t => `<h2>${t}</h2><ol>${LESSONS.filter(l => l.topic === t).map(row).join('')}</ol>`).join('')}
  ${coming.length ? `<h2>Coming later</h2><ul>${coming.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
  ${Object.keys(S.words).length || LESSONS.some(l => S.lessons[l.id]?.step) ? '<button class="all" id="fresh">Start fresh</button>' : ''}</div>`;
  stage.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => open(LESSONS.find(l => l.id === b.dataset.id)); });
  if (now) {
    if (from) loadThen('go', from[0], () => { S.last = now.id; go(...from); }); else on('go', () => open(now));
  }
  if (due) on('review', () => review(null));
  on('fresh', startFresh);
  announce('All lessons');
  stage.focus({ preventScroll: true }); scrollTo(0, 0);
}
const count = n => n === 1 ? '1 word' : `${n} words`;
function when(day) {
  const away = day - Memory.dayOf();
  if (away <= 1) return 'tomorrow';
  return 'on ' + new Date(Date.now() + away * 864e5).toLocaleDateString('en', away < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'long' });
}
/* Erase everything that was learned, after asking once. */
function startFresh() {
  const d = document.createElement('dialog');
  d.setAttribute('aria-labelledby', 'ask');
  d.innerHTML = `<h2 id="ask">Start fresh?</h2><p>This erases your lesson progress and your word memory. It can’t be undone.</p>${btn('keep', '', 'Keep my progress')}${btn('erase', '', 'Erase everything', 'plain')}`;
  document.body.append(d);
  d.onclose = () => d.remove();
  d.showModal();
  on('keep', () => d.close());
  on('erase', () => {
    S.lessons = {}; S.words = {}; delete S.last;
    Memory.use(S.words, save); save();
    try { localStorage.removeItem('learn-thai:lesson1'); } catch {}
    d.close(); list();
  });
}

/* Review: words from earlier lessons that are due, hear one and tap its picture.
   Opens a lesson, or stands alone when then is null. Every answer is saved at once, so it can be left at any time. */
function review(then) {
  hush(); english = ''; here = REVIEW;
  const ids = Memory.due({ lesson: !!then }).filter(id => !then || home(id) !== LESSON).slice(0, Memory.MOST);
  const queue = [...ids], missed = [], known = Object.keys(S.words);
  drawRoad(); announce('Review'); scrollTo(0, 0);
  function show(i) {
    if (i >= queue.length) { then ? then() : end(); return; }
    bar(i / queue.length);
    const id = queue[i], again = missed.includes(id);
    // Pictures from the same lesson are the most useful wrong answers.
    const others = shuffle(known.filter(x => x !== id)).sort((a, b) => (home(b) === home(id)) - (home(a) === home(id))).slice(0, 3);
    pick(id, shuffle([id, ...others]), { back: () => i ? show(i - 1) : then ? go(-1) : list() }, ok => {
      if (ok !== null && !again) Memory.answer(id, ok);
      if (ok === false && !again) { missed.push(id); queue.splice(Math.min(i + 4, queue.length), 0, id); }
      show(i + 1);
    });
  }
  function end() {
    bar(1);
    const left = Memory.due().length;
    stage.innerHTML = `<div class="lead col"><h2>${missed.length ? 'Review done. Hear these once more.' : 'Review done.'}</h2></div>
    <div class="grid small sheet">${missed.slice(0, 9).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div>
    <div class="end">${left ? btn('more', 'again', `Review ${Math.min(left, Memory.MOST)} more`, 'plain') : ''}${btn('all', '', 'All lessons')}</div>`;
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => word(b.dataset.id); });
    on('all', list); on('more', () => review(null));
  }
  Sound.load(ids.map(id => [sexOf(whoSays(id)), W[id].th]));
  show(0);
}
/* A button that starts a step once its sound is there. */
function loadThen(id, step, f) {
  const b = $('#' + id), label = b.innerHTML;
  b.disabled = true; b.textContent = 'Loading sound';
  Sound.load(stepLines(step)).then(() => { b.disabled = false; b.innerHTML = label; if (b.isConnected) Sound.load(stepLines()); });
  b.onclick = f;
}

/* Start */
function start() {
  const from = openAt(), fromBefore = from || isDone(LESSON) ? 0 : Math.min(Memory.MOST, Memory.due({ lesson: true }).filter(id => home(id) !== LESSON).length);
  stage.innerHTML = `<div class="start"><div class="scene">${place(person(LESSON.right, { x: 270, y: 268, s: 1.15, pose: 'wai' }) + person(LESSON.left, { x: 128, y: 268, s: 1.15, pose: 'wai' }))}</div>
  <div class="intro col"><button class="all" id="all">All lessons</button><h1>${LESSON.title}</h1><p>You will hear only Thai. The pictures show what it means, and the English button adds a translation. Tap a dot at the top to jump ahead.</p>
  <div class="who" role="group" aria-label="Who are you?">
  <button data-s="m"><svg viewBox="0 0 200 104" preserveAspectRatio="xMidYMid slice"><path fill="#e9ecee" d="M-200 0h600v104h-600z"/>${person(LESSON.learner.m.who, { x: 100, y: 92 })}</svg><span>I’m a man</span></button>
  <button data-s="f"><svg viewBox="0 0 200 104" preserveAspectRatio="xMidYMid slice"><path fill="#e9ecee" d="M-200 0h600v104h-600z"/>${person(LESSON.learner.f.who, { x: 100, y: 92 })}</svg><span>I’m a woman</span></button></div>
  <p class="note" id="note" hidden></p>
  ${btn('begin', 'play', from ? 'Continue the lesson' : 'Start the lesson')}
  ${fromBefore ? `<p>It begins with ${count(fromBefore)} from before. <button class="all" id="skip">Skip them</button></p>` : ''}</div></div>`;
  const mark = () => stage.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === S.speaker));
  mark();
  on('all', list);
  stage.querySelectorAll('[data-s]').forEach(b => { b.onclick = () => {
    S.speaker = b.dataset.s; save(); mark();
    const me = LESSON.learner[S.speaker]; Sound.say(me.hello, { sex: sexOf(me.who) });
  }; });
  loadThen('begin', from ? from[0] : 0, () => { if (!from) P.missed = []; fromBefore ? review(() => go(0)) : go(...(from || [0])); });
  on('skip', () => go(0));
  const check = () => {
    const e = Sound.engine(), n = $('#note');
    if (!n) return;
    n.hidden = ['clips', 'device', 'claude'].includes(e);
    if (n.hidden) return;
    n.textContent = e === 'none'
      ? 'There is no sound here. Open this page in Chrome or Safari to hear the Thai.'
      : 'No Thai voice was found. Tap a person above to test the sound. If you hear nothing, add Thai in your device’s text-to-speech settings.';
    wait(1500).then(check);
  };
  wait(1500).then(check);
}

/* Lines played one after the other over a picture. Used for the opening dialog and the story. */
function tell(step, lines, draw, at, gap, toBack) {
  let slow = false, n = Math.min(at || 0, lines.length - 1);
  stage.innerHTML = `<div class="scene" id="pic">${draw(lines[n])}</div>${caption}${dock(key('slow', 'slow', 'Slower'))}`;
  const still = () => { const p = $('#pic'); if (p && here === step) p.innerHTML = draw(lines[Math.min(n, lines.length - 1)]); };
  async function play() {
    for (; n < lines.length; n++) {
      const l = lines[n];
      bar(n / lines.length); keep(n);
      if (!await voice(l.th, l.who, { rate: slow ? .68 : .8, then: ['listen'], started: () => { $('#pic').innerHTML = draw(l, true); mean(l.en); } })) { still(); return; }
      still();
      if (!await after(slow ? gap * 2 : gap)) return;
    }
    if (await after(700)) complete(step);
  }
  nav({
    back: () => { if (!n && toBack) toBack(); else { n = Math.max(0, n - 1); play(); } },
    next: () => { if (++n < lines.length) play(); else complete(step); },
    again: play
  });
  on('slow', e => { slow = !slow; e.currentTarget.setAttribute('aria-pressed', slow); setPaused(false); hush(); play(); });
  play();
}

/* 1 Listen */
function listen(at) {
  const { left, right, guest } = LESSON;
  tell(0, LESSON.dialogue, (l, talking) => {
    const three = l?.guest, says = who => talking && l.who === who;
    const one = (who, at) => person(who, { y: 268, s: 1.15, pose: says(who) ? l.pose : 'rest', mouth: says(who) ? 'talk' : 'smile', ...at });
    return place((three ? person(guest, { x: 344, y: 282, s: .92 }) : '') +
      one(right, { x: three ? 236 : 276, flip: true }) + one(left, { x: three ? 88 : 116 }) +
      (talking ? sounds(l.who === left ? (three ? 134 : 162) : (three ? 190 : 230), 218, l.who === right) : ''));
  }, at, 450);
}

/* 7 Story: only listening. A lesson may have one. Each scene has a place, people and things, and lines that can
   change a face (faces), show a thing (add) or be told by someone who is not in the picture (off). */
const storyLines = l => (l.story || []).flatMap(scene => scene.lines.map(line => ({ ...line, scene })));
function story(at) {
  tell(6, storyLines(LESSON), (l, talking) => {
    const people = l.scene.people.map(p => {
      const says = talking && l.who === p.who && !l.off, x = p.x, y = p.y || 268, s = p.s || 1;
      return person(p.who, { ...p, y, s, pose: says && l.pose || l.poses?.[p.who] || p.pose || 'rest', mouth: says ? 'talk' : l.faces?.[p.who] || p.mouth || 'smile' }) +
        (says ? sounds(x + (p.flip ? -42 : 42) * s, y - 46 * s, p.flip) : '');
    }).join('');
    return PLACES[l.scene.place](people, (l.scene.things || []).concat(l.add || []));
  }, at, 900, () => go(5));
}

/* 2 New words */
function words(at) {
  const G = LESSON.groups;
  // Each set: its words once, then each word once as a question, plus one older word.
  // The older word comes from an earlier lesson if one is due, otherwise from this lesson.
  const old = Memory.due({ lesson: true }).filter(id => home(id) !== LESSON);
  const size = G.map((x, g) => x.length * 2 + (g || old[g] ? 1 : 0));
  const asked = {}; // when each word was last asked, so the one that waited longest comes back
  const all = size.reduce((a, b) => a + b);
  const step = (g, k) => bar((size.slice(0, g).reduce((a, b) => a + b, 0) + k) / all);
  function present(g, i) {
    step(g, i); keep({ g, i });
    const id = G[g][i], acts = LESSON.intros?.[id] || [];
    stage.innerHTML = `<div class="work"><div class="big">${pic(id)}</div>${caption}</div>${dock()}`;
    mean(W[id].en);
    const next = () => i + 1 < G[g].length ? present(g, i + 1) : quiz(g);
    const big = $('.big');
    const play = async () => {
      for (const a of acts) {
        if (!await voice(a.th, a.who, { then: ['listen'], started: () => { big.innerHTML = duo(a, LESSON.left, LESSON.right); mean(a.en); } }) || !await after(900)) return;
      }
      big.innerHTML = pic(id); mean(W[id].en);
      if (!acts.length && (!await word(id, { then: ['listen'] }) || !await after(900))) return;
      if (await word(id) && await after(900)) next();
    };
    nav({ back: () => i ? present(g, i - 1) : g ? present(g - 1, G[g - 1].length - 1) : go(0), next, again: play });
    play();
  }
  function quiz(g, left, was) {
    const group = G[g], known = G.slice(0, g).flat();
    const older = old[g] ? [old[g]] : [...known].sort((a, b) => P.missed.includes(b) - P.missed.includes(a) || (asked[a] || 0) - (asked[b] || 0)).slice(0, 1);
    const queue = left || [...shuffle(group), ...older];
    let done = was || 0;
    (function round() {
      if (!queue.length) { if (g + 1 < G.length) present(g + 1, 0); else complete(1); return; }
      step(g, group.length + done); keep({ g, left: [...queue], was: done });
      const id = queue.shift();
      asked[id] = performance.now();
      const others = shuffle([...group, ...known].filter(x => x !== id)).sort((a, b) => group.includes(b) - group.includes(a));
      pick(id, shuffle([id, ...others.slice(0, 3)]), { back: () => present(g, group.length - 1) }, ok => {
        if (ok !== null && home(id) !== LESSON) Memory.answer(id, ok);
        if (ok !== false) done++; else { miss(id); queue.splice(Math.min(2, queue.length), 0, id); }
        round();
      });
    })();
  }
  if (at?.left && G[at.g]) quiz(at.g, at.left, at.was); else present(...(G[at?.g]?.[at.i] ? [at.g, at.i] : [0, 0]));
}
/* Hear one, tap its picture. Used for words and for tones. Reports true, false, or null when skipped.
   A right answer moves on by itself. A wrong one stays until Next. */
function pick(id, ids, { back, tile = pic, who = whoSays(id) }, done) {
  let answer = null;
  stage.innerHTML = `<div class="work"><div class="grid pick">${ids.map(x => `<button class="tile ${tile === pic ? '' : 'tone'}" data-id="${x}" aria-label="${W[x].look}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock()}`;
  mean('');
  const say = () => voice(W[id].th, who, { then: ['idle'] });
  nav({ back, next: () => done(answer), again: say, resume: () => answer ? done(true) : say() });
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
    if (answer !== null) return;
    setPaused(false); hush();
    answer = b.dataset.id === id;
    Sound.chime(answer);
    if (!answer) b.classList.add('wrong');
    stage.querySelector(`.tile[data-id="${id}"]`).classList.add('right');
    announce(answer ? 'Right' : `It was: ${W[id].en}`);
    mean(W[id].en);
    if (answer) { cue('idle'); hold(false); if (await after(S.meaning ? 1200 : 650)) done(true); }
    else { ready(true); if (await after(CHIME)) say(); }
  }; });
  say();
}

/* 3 Tones */
function tones() {
  const melody = Object.fromEntries(LESSON.tones.map(x => [x.id, x.melody])), ids = Object.keys(melody);
  const tile = x => pic(x) + contour(melody[x]);
  function intro() {
    bar(0);
    stage.innerHTML = `<div class="work"><div class="grid">${ids.map(x => `<button class="tile tone" data-id="${x}" aria-label="${W[x].en}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock()}`;
    const one = id => {
      stage.querySelectorAll('.tile').forEach(b => b.classList.toggle('now', b.dataset.id === id));
      mean(W[id].en);
      return voice(W[id].th, LESSON.partner, { then: ['listen'] });
    };
    const play = async () => {
      for (const id of [...ids, ...ids]) if (!await one(id) || !await after(700)) return;
      rounds();
    };
    nav({ back: () => go(1), next: rounds, again: play });
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
      setPaused(false); hush();
      if (await one(b.dataset.id) && await after(4000)) rounds();
    }; });
    play();
  }
  function rounds() {
    // Done after three right in a row, with both tones among them. Eight tries at most.
    const NEED = 3, order = shuffle(ids);
    let right = 0, best = 0, n = 0;
    (function round() {
      if (right === NEED || n === 8) { complete(2); return; }
      bar(best / NEED);
      const id = n < order.length ? order[n] : shuffle(ids)[0];
      n++;
      pick(id, ids, { back: intro, tile, who: LESSON.partner }, ok => {
        if (ok !== false) best = Math.max(best, ++right); else { right = 0; miss(id); }
        round();
      });
    })();
  }
  intro();
}

/* 4 Say it */
function speak(at) {
  // Whole sentences, plus only those words that no sentence contains.
  const inSentence = new Set(LESSON.sentences.flatMap(s => s.parts));
  const items = [...LESSON.groups.flat().filter(id => !inSentence.has(id)).map(id => ({ th: W[id].th, en: W[id].en, who: whoSays(id), pics: [id] })),
    ...LESSON.sentences.map(s => ({ ...s, pics: s.parts }))];
  let mic = Sound.canRecord();
  function show(i) {
    const x = items[i];
    bar(i / items.length); keep(i);
    stage.innerHTML = `<div class="work">${x.pics.length > 1 ? `<div class="slots">${x.pics.map(p => `<div class="slot full">${pic(p)}</div>`).join('')}</div>` : `<div class="big">${pic(x.pics[0])}</div>`}${caption}</div>${dock(mic ? key('rec', 'mic', 'Record') : '')}`;
    mean(x.en);
    const next = () => i + 1 < items.length ? show(i + 1) : complete(3);
    const ms = speakTime(x, x.who);
    const say = then => voice(x.th, x.who, { then });
    const play = async () => {
      if (!await say(['say', ms]) || !await after(ms)) return;
      if (await say(['idle']) && await after(800)) next();
    };
    nav({ back: () => i ? show(i - 1) : go(2), next, again: play });
    on('rec', () => { setPaused(false); recordMe(x, say); });
    play();
  }
  async function recordMe(x, say) {
    hush();
    const b = $('#rec'), old = () => !b.isConnected;
    const face = (icon, label) => { b.firstChild.innerHTML = ICON[icon]; b.lastChild.textContent = label; };
    b.disabled = true; cue('idle');
    const me = turn;
    try { await Sound.record(); } catch {
      if (old()) return;
      mic = false; b.style.visibility = 'hidden'; cue('say'); ready(true);
      $('#meaning').textContent = 'No microphone here. Just say it aloud.';
      return;
    }
    b.disabled = false;
    if (old() || me !== turn) { Sound.stopRecording(); return; }
    cue('say');
    b.classList.add('live'); face('stop', 'Stop');
    const compare = async () => {
      if (!await say(['say']) || old()) return;
      const now = turn; await Sound.playRecording();
      if (!old() && now === turn) { cue('idle'); ready(true); }
    };
    b.onclick = async () => {
      b.onclick = null;
      await Sound.stopRecording(); if (old()) return;
      b.classList.remove('live'); face('again', 'Compare');
      b.onclick = () => { setPaused(false); hush(); compare(); };
      compare();
    };
  }
  show(Math.min(at || 0, items.length - 1));
}

/* 5 Build sentences */
function build(from) {
  const all = LESSON.build;
  function show(n) {
    const s = all[n];
    const extra = shuffle(LESSON.groups.flat().filter(x => !s.parts.includes(x) && !LESSON.notAsExtra.includes(x))).slice(0, 6 - s.parts.length);
    let at = 0, wrong = 0;
    bar(n / all.length); keep(n);
    stage.innerHTML = `<div class="work"><div class="slots">${s.parts.map(() => '<div class="slot"></div>').join('')}</div>${caption}
    <div class="grid small">${shuffle([...s.parts, ...extra]).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].look}">${pic(x)}</button>`).join('')}</div></div>${dock()}`;
    mean(s.en);
    const next = () => n + 1 < all.length ? show(n + 1) : complete(4);
    const full = () => at === s.parts.length;
    const say = async () => {
      if (await voice(s.th, s.who, { then: ['idle'] }) && full() && await after(1000)) next();
    };
    nav({ back: () => n ? show(n - 1) : go(3), next, again: say });
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => {
      if (full()) return;
      if (paused) setPaused(false);
      const id = b.dataset.id;
      stage.querySelectorAll('.tile').forEach(x => x.classList.remove('wrong', 'right'));
      if (id !== s.parts[at]) {
        void b.offsetWidth; b.classList.add('wrong');
        Sound.chime(false);
        miss(s.parts[at]);
        if (++wrong >= 2) stage.querySelector(`.tile[data-id="${s.parts[at]}"]`).classList.add('right');
        return;
      }
      wrong = 0;
      Sound.chime(true);
      const slot = stage.querySelectorAll('.slot')[at++];
      slot.innerHTML = pic(id); slot.classList.add('full'); b.classList.add('used');
      if (full()) { hush(); after(CHIME).then(ok => ok && say()); }
    }; });
    say();
  }
  show(Math.min(from || 0, all.length - 1));
}

/* 6 Your turn */
function talk(at) {
  function show(i) {
    const s = LESSON.scene[i], me = S.speaker, host = LESSON.partner, mine = s[me], self = LESSON.learner[me].who;
    bar(i / LESSON.scene.length); keep(i);
    const draw = talking => place((s.show ? person(s.show, { x: 318, y: 280, s: .95 }) : '') +
      person(host, { x: s.show ? 146 : 200, y: 262, s: 1.3, pose: talking || s.show ? s.pose : 'rest', mouth: talking ? 'talk' : 'smile' }) + (talking ? sounds(s.show ? 200 : 254, 206) : ''));
    stage.innerHTML = `<div class="scene" id="pic">${draw()}</div>${caption}${dock(key('answer', 'talk', 'Example'))}`;
    const picture = $('#pic'), still = () => { picture.innerHTML = draw(); };
    const next = () => i + 1 < LESSON.scene.length ? show(i + 1) : complete(5);
    // The learner speaks, then hears the right answer, as in "Say it".
    const answer = async ms => {
      if (!await after(ms)) return;
      mean(mine.en);
      if (await voice(mine.th, self) && await after(1000)) next();
    };
    const ask = async () => {
      mean(s.en);
      const ms = speakTime(mine, self, true);
      const ok = await voice(s.th, host, { then: ['say', ms], started: () => { picture.innerHTML = draw(true); } });
      still();
      if (ok) answer(ms);
    };
    nav({ back: () => i ? show(i - 1) : go(4), next, again: ask });
    on('answer', async () => {
      setPaused(false); hush(); mean(mine.en);
      const ms = speakTime(mine, self);
      if (await voice(mine.th, self, { then: ['say', ms] })) answer(ms);
    });
    ask();
  }
  show(Math.min(at || 0, LESSON.scene.length - 1));
}

/* Finish */
function finish() {
  bar(1);
  const again = P.missed.slice(0, 6), next = LESSONS[LESSONS.indexOf(LESSON) + 1];
  stage.innerHTML = `<div class="scene">${place(person(LESSON.guest, { x: 330, y: 280, s: .95, mouth: 'happy' }) + person(LESSON.right, { x: 212, y: 268, s: 1.1, pose: 'wai', mouth: 'happy' }) + person(LESSON.left, { x: 90, y: 268, s: 1.1, pose: 'wai', mouth: 'happy' }))}</div>
  <div class="lead col"><h2>${again.length ? 'Lesson done. Hear these once more.' : 'Lesson done.'}</h2>
  </div><div class="grid small sheet">${again.map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div>
  <div class="end">${next ? btn('more', 'play', 'Next lesson') : ''}${next ? '<button class="all" id="all">All lessons</button>' : btn('all', '', 'All lessons')}</div>`;
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => word(b.dataset.id); });
  on('all', list); on('more', () => open(next));
}

list();
}
