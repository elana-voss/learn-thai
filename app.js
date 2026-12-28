{
const $ = s => document.querySelector(s);
const stage = $('#stage'), road = $('#road');
const W = { ...WORDS, ...NAMES };
/* The steps of a lesson. Progress is stored under these names, so the order can change. */
const STEP = {
  review: ['Review', at => review()], words: ['New words', at => words(at)], tones: ['Tones', at => tones()], say: ['Say it', at => speak(at)],
  build: ['Sentences', at => build(at)], dialog: ['Dialog', at => listen(at)], talk: ['Your turn', at => talk(at)], story: ['Story', at => story(at)]
};
// Lesson 1 has nothing to review and no story.
// A lesson with a flow runs in small parts, each with 2-3 words, then a dialog (see METHOD.md). The others still have the older steps.
const stepsOf = l => l.flow ? [...l.flow.map((x, i) => 'part' + (i + 1)), 'dialog', 'talk'] : Object.keys(STEP).filter(k => k === 'review' ? l !== LESSONS[0] : k !== 'story' || l.story);
const END = 'end', partOf = step => /^part/.test(step) ? step.slice(4) - 1 : -1;
const nameOf = step => partOf(step) >= 0 ? `Part ${partOf(step) + 1}` : STEP[step]?.[0] || '';

/* Saved progress. Raise the version and convert here whenever the shape changes. */
const KEY = 'learn-thai';
const S = Object.assign({ v: 7, speaker: 'm', meaning: false, lessons: {} }, load());
function load() {
  try {
    const now = JSON.parse(localStorage.getItem(KEY));
    if (now) return now;
    const old = JSON.parse(localStorage.getItem('learn-thai:lesson1')); // version 1 knew one lesson only
    if (old) return { v: 1, speaker: old.speaker, meaning: old.meaning, lessons: { lesson1: { step: old.lastStep || 0, at: null, done: old.done || [], missed: [] } } };
  } catch {}
  return {};
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
if (!S.words) { // version 2 had no word memory: start it with the words already taught
  S.words = {};
  Memory.use(S.words, save);
  for (const l of LESSONS) if (S.lessons[l.id]?.done.includes(1)) Memory.teach(l.groups.flat(), S.lessons[l.id].missed);
}
Memory.use(S.words, save);
if (S.v < 4) { // versions 2 and 3 stored the steps as numbers, in another order
  const OLD = ['dialog', 'words', 'tones', 'say', 'build', 'talk', 'story'];
  LESSONS.forEach((l, i) => {
    const p = S.lessons[l.id];
    if (!p || typeof p.done[0] === 'string') return;
    const all = l.story ? 7 : 6;
    p.step = p.step >= all ? END : p.step === 0 && !p.done.length ? null : OLD[p.step];
    if (!p.step) p.at = null;
    p.done = [...(i && p.done.length ? ['review'] : []), ...p.done.map(n => OLD[n])];
  });
}
if (S.v < 5) { // lesson 1 was rebuilt: it starts again, the word memory stays
  if (S.lessons.lesson1) { S.lessons.lesson1 = { step: null, at: null, done: [], missed: [] }; S.last = 'lesson1'; }
  S.v = 5;
}
if (S.v < 7) { if (S.lessons.lesson1) S.lessons.lesson1.at = null; S.v = 7; } // what a part consists of changed: it starts again
let LESSON, P, here = null, alone = false; // the open lesson, its progress, the step on screen (null = none), a review outside a lesson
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
const bar = part => { $('#bar i').style.transform = `scaleX(${part})`; };
const caption = '<p class="caption" id="meaning"></p>';
/* The strip above the content is text only, in one language: grey says what to do now, colour is progress.
   While the learner repeats or answers aloud it has three sections (listen, repeat, listen again). Each fills with
   colour while it lasts and stays filled. When a word or sentence is finished, the whole strip is filled: Done. */
const line = $('#guide'), REPEAT = ['Listen', 'Repeat', 'Listen again'];
function guide(text, full = false) { line.hidden = !text; line.className = full ? 'full' : ''; line.innerHTML = text ? `<p>${text}</p>` : ''; }
function phases(...names) { line.hidden = false; line.className = ''; line.innerHTML = `<ol>${names.map(n => `<li>${n}</li>`).join('')}</ol>`; }
function phase(n, ms) {
  line.querySelectorAll('li').forEach((li, i) => {
    li.className = i < n ? 'past' : '';
    if (i === n) { li.style.setProperty('--t', ms + 'ms'); void li.offsetWidth; li.className = 'now' + (ms ? ' run' : ''); }
  });
}

/* The dock has the same five places on every step: English, a side action, the voice button, Stop, Next.
   Each is there only while it can be used. Next comes only when the lesson waits for it: after a mistake or a recording.
   To go back or ahead there are the dots at the top.
   The voice button always repeats the last thing said. Its icon: a speaker while Thai is heard,
   a replay arrow once it can be repeated, a speaking person when it is the learner's turn. */
const key = (id, icon, label, off) => `<button class="key ${off ? 'off' : ''}" id="${id}"><i>${ICON[icon]}</i><span>${label}</span></button>`;
const dock = (side, sound = true) => `<div class="dock"><button class="key eye off" aria-label="Show English" aria-pressed="false"><i><b>EN</b></i><span>English</span></button>${side || '<span></span>'}${sound ? `<button class="cue" id="cue" aria-label="Hear again"><i>${ICON.ear}</i></button>` : '<span></span>'}${key('pause', 'stop', 'Stop', true)}${key('next', 'next', 'Next', true)}</div>`;
function cue(is) {
  const e = $('#cue'); if (!e) return;
  if (e.dataset.is !== is) {
    e.firstChild.innerHTML = ICON[{ listen: 'ear', idle: 'again', say: 'talk' }[is]];
    e.setAttribute('aria-label', is === 'say' ? 'Your turn to speak. Hear again' : 'Hear again');
  }
  e.dataset.is = is;
}
/* Pictures are dimmed until it is time to tap them. */
const hold = yes => $('.grid')?.classList.toggle('held', yes);
const ready = yes => { const n = $('#next'); n?.classList.toggle('ready', yes); n?.classList.toggle('off', !yes); };

/* The rhythm (see UX.md). A new screen can be read before it speaks, a word can sink in before something is asked,
   and what is finished ends noticeably before the next thing comes. Lessons with a flow only; the others keep their old pace. */
const QUIET = 1500, SINK = 2000, REST = 1500, STOP = 4000;
const calm = () => !!LESSON.flow && !alone;

/* Steps run by themselves. Every screen says what comes next and what the voice button and resuming do.
   Stop is there only while something runs that it can stop. It ends what is being said, and Play says it again from its start.
   Screens that wait for the learner (waits) go without it. What else happens on Stop is up to the screen (onStop). */
let paused = false, running = false, waits = false, onStop = null;
function runs(yes) { running = yes; $('#pause')?.classList.toggle('off', !paused && (waits || !running)); }
function setPaused(yes) {
  paused = yes;
  const b = $('#pause'); if (!b) return;
  b.firstChild.innerHTML = ICON[yes ? 'play' : 'stop'];
  b.lastChild.textContent = yes ? 'Play' : 'Stop';
  runs(running);
}
function nav({ next, again, resume, stopped, wait = false }) {
  paused = false; waits = wait; onStop = stopped; runs(running);
  const act = f => () => { const was = paused; setPaused(false); hush(); was && f === again && !stopped ? (resume || again)() : f(); };
  on('next', act(next)); on('cue', act(again));
  on('pause', () => {
    if (paused) { setPaused(false); (resume || again)(); }
    else pauseNow();
  });
}
function pauseNow() { if (paused || !$('#pause') || !running) return; setPaused(true); hush(); cue('idle'); phase(-1); onStop?.(); }
/* The lesson waits when the app is hidden or something else, such as a call, stops the sound. */
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseNow(); });
Sound.onInterrupt = pauseNow;
/* Wait, but give up if the learner did something or the screen changed meanwhile. */
async function after(ms) { const me = turn; runs(true); await wait(ms); if (me !== turn) return false; runs(false); return true; }

/* Time to speak fits the sentence: twice as long as its recording, plus time to react, or to think of an answer. */
const speakTime = (s, who, think) => Math.round((think ? 3000 : 1000) + 2 * Sound.length(s.th, sexOf(who)));
const CHIME = 350; // the sound for right or wrong ends before any Thai starts

/* English is one switch for the whole lesson: the EN button in the dock, the text below the picture.
   It always belongs to what was said last. Where there is nothing to show, or it would give the answer away, the button is not there. */
let english = '';
function mean(text) { english = text; showMeaning(); }
/* The pictures of the sentence being said, below the scene of a dialog. The place for them is always kept, so nothing jumps.
   Five fit. If there are more, the row slides along while the sentence is said, until the learner moves it by hand. */
const row = '<div class="row" id="row" tabindex="0" role="group" aria-label="Pictures of the sentence"><i></i></div>';
let slid = 0;
function showRow(parts) { const r = $('#row'); slid++; if (r) { r.innerHTML = parts.map(pic).join(''); r.scrollLeft = 0; } }
function slide(ms, delay = 0) {
  const r = $('#row'), me = ++slid, from = performance.now() + delay, far = r ? r.scrollWidth - r.clientWidth : 0;
  if (far < 1) return;
  r.scrollLeft = 0;
  requestAnimationFrame(function step() {
    if (me !== slid || !r.isConnected) return;
    const done = Math.min(1, Math.max(0, (performance.now() - from) / ms));
    r.scrollLeft = far * done;
    if (done < 1) requestAnimationFrame(step);
  });
}
for (const by of ['pointerdown', 'wheel', 'keydown']) stage.addEventListener(by, e => { if (e.target.closest('#row')) slid++; }, { passive: true });
function showMeaning() {
  const m = $('#meaning'); if (!m) return;
  m.textContent = S.meaning ? english : '';
  const b = $('.eye'); b?.setAttribute('aria-pressed', S.meaning); b?.classList.toggle('off', !english);
}
stage.addEventListener('click', e => { if (e.target.closest('.eye')) { S.meaning = !S.meaning; save(); showMeaning(); } });

/* Speak, keep the cue true to the sound, then hand over. Resolves false if something newer took over. */
let turn = 0;
async function voice(th, who, { rate, then = 'idle', started } = {}) {
  const me = ++turn;
  hold(true); runs(true);
  await Sound.say(th, { sex: sexOf(who), rate, onstart: () => { if (me === turn) { cue('listen'); started?.(); } } });
  if (me !== turn) return false;
  cue(then);
  hold(false); runs(false);
  return true;
}
/* Hear it, speak, hear it again. The three parts of the bar run along. done shows that this one is finished.
   open: there is no right answer to hear. */
async function turns(ask, reply, { think, started, heard, before, done, open } = {}) {
  const long = l => Sound.length(l.th, sexOf(l.who)), ms = speakTime(reply, reply.who, think);
  ready(false); waits = false;
  const ok = await voice(ask.th, ask.who, { then: 'say', started: () => { phase(0, long(ask)); started?.(); } });
  heard?.(ok);
  if (!ok) return false;
  phase(1, ms);
  if (!await after(ms)) return false;
  if (!open) before?.();
  if (!open && !await voice(reply.th, reply.who, { started: () => phase(2, long(reply)) })) return false;
  done?.();
  return after(calm() ? REST : 1000);
}
const word = (id, o) => voice(W[id].th, whoSays(id), o);
function hush() { turn++; slid++; Sound.stop(); runs(false); }

function drawRoad() {
  road.hidden = !here;
  const steps = stepsOf(LESSON), at = here === END ? steps.length - 1 : steps.indexOf(here);
  if (road.dataset.of !== LESSON.id) {
    road.dataset.of = LESSON.id;
    road.innerHTML = `<button class="home" aria-label="All lessons">${ICON.home}</button><p id="stepname"></p><nav class="stops" aria-label="Lesson steps">${steps.map(s => `<button aria-label="${nameOf(s)}" title="${nameOf(s)}"></button>`).join('')}</nav><div id="bar"><i></i></div>`;
    road.querySelector('.home').onclick = list;
    road.querySelectorAll('.stops button').forEach((b, i) => { b.onclick = () => go(steps[i]); });
  }
  road.querySelectorAll('.stops button').forEach((b, i) => {
    b.classList.toggle('done', P.done.includes(steps[i]));
    i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
  });
  road.querySelector('.stops').hidden = alone;
  $('#stepname').textContent = $('#stepname').title = nameOf(here === END ? steps.at(-1) : here || '');
}
function go(step, at = null) {
  hush();
  english = '';
  here = step; alone = false;
  if (step) { P.step = step; P.at = at; }
  guide(''); save(); drawRoad();
  if (!step) start(); else if (step === END) finish(); else if (partOf(step) >= 0) part(partOf(step), at); else STEP[step][1](at);
  if (here !== step) return; // a review with nothing to ask went straight on
  announce(step && step !== END ? `${nameOf(step)}. ${line.textContent}` : LESSON.title);
  stage.focus({ preventScroll: true });
  scrollTo(0, 0);
}
const following = () => { const all = stepsOf(LESSON); return all[all.indexOf(here) + 1] || END; };
function complete() {
  if (!P.done.includes(here)) P.done.push(here);
  if (here === 'words') Memory.teach(LESSON.groups.flat(), P.missed);
  if (partOf(here) >= 0) Memory.teach(LESSON.groups[partOf(here)], P.missed);
  const to = following();
  LESSON.flow && to !== END ? ended(to) : go(to);
}
/* The end of a part has a screen of its own, so that it is noticed. It goes on by itself. */
function ended(to) {
  const title = `${nameOf(here)} done`, onward = async () => { if (await after(STOP)) go(to); };
  P.step = to; P.at = null; save();
  drawRoad(); bar(1); guide('');
  stage.innerHTML = `<div class="scene">${place(person(LESSON.right, { x: 276, y: 268, s: 1.15, mouth: 'happy', flip: true }) + person(LESSON.left, { x: 116, y: 268, s: 1.15, mouth: 'happy' }))}</div>
  <div class="lead col"><h2>${title}</h2><p>Next: ${nameOf(to)}</p></div>${dock('', false)}`;
  nav({ next: () => go(to), again: onward });
  announce(`${title}. Next: ${nameOf(to)}`);
  onward();
}
function miss(id) { if (WORDS[id] && !P.missed.includes(id)) P.missed.push(id); Memory.miss(id); save(); }

/* What each step can say, so that it is loaded before the step begins. Without a step: the whole lesson. */
function stepLines(i) {
  const line = l => [sexOf(l.who || LESSON.partner), l.th], word = id => [sexOf(whoSays(id)), W[id].th];
  const words = LESSON.groups.flat();
  if (LESSON.flow) {
    const both = x => x.m ? ['m', 'f'].map(k => [sexOf(LESSON.learner[k].who), x[k].th]) : [line(x)];
    const asks = Object.values(LESSON.questions || {}).flat().flatMap(q => ['m', 'f'].flatMap(k => [line(q[k]), [sexOf(LESSON.learner[k].who), q[k].answer.th]]));
    const scene = () => [...LESSON.scene.flatMap(s => [line(s), ...both(s)]), ...asks];
    const lines = k => partOf(k) < 0 ? scene() : [...LESSON.groups[partOf(k)].map(word), ...LESSON.groups[partOf(k)].flatMap(id => LESSON.intros?.[id] || []).map(line),
      ...LESSON.flow[partOf(k)].flatMap(both), ...LESSON.tones.map(t => [sexOf(LESSON.partner), W[t.id].th])];
    return i ? lines(i) : stepsOf(LESSON).flatMap(lines);
  }
  const steps = {
    review: () => dueHere().map(word),
    words: () => [...words.map(word), ...Object.values(LESSON.intros || {}).flat().map(line)],
    tones: () => LESSON.tones.map(t => line(W[t.id])).concat(LESSON.tones.map(t => [sexOf(LESSON.partner), W[t.id].th])),
    say: () => [...words.map(word), ...LESSON.sentences.map(line)],
    build: () => LESSON.build.map(line),
    dialog: () => LESSON.dialogue.map(line),
    talk: () => LESSON.scene.flatMap(s => [line(s), ...['m', 'f'].map(k => [sexOf(LESSON.learner[k].who), s[k].th])]),
    story: () => storyLines(LESSON).map(line)
  };
  return i ? steps[i]() : Object.values(steps).flatMap(f => f());
}

/* The list of lessons: the one to do now on top, then all of them. Nothing is locked. */
const isDone = l => S.lessons[l.id]?.done.length >= stepsOf(l).length;
/* The lesson to do now: the one opened last, or else the first that isn't done. */
const current = () => LESSONS.find(l => l.id === S.last && !isDone(l)) || LESSONS.find(l => !isDone(l));
function pickLesson(lesson) {
  LESSON = lesson;
  P = S.lessons[lesson.id] ??= { step: null, at: null, done: [], missed: [] };
}
/* Where to go on: the exact place, or the first step that was jumped over. Null if there is nothing to go on with. */
function openAt() {
  const steps = stepsOf(LESSON);
  if (steps.includes(P.step)) return P.step !== steps[0] || P.at ? [P.step, P.at] : null;
  if (P.step !== END) return null;
  const left = steps.find(s => !P.done.includes(s) && (s !== 'review' || dueHere().length));
  return left ? [left, null] : null;
}
/* Words from earlier lessons to ask at the start of this one. */
const dueHere = () => Memory.due({ lesson: true }).filter(id => home(id) !== LESSON).slice(0, Memory.MOST);
function open(lesson) { pickLesson(lesson); S.last = lesson.id; go(null); }
function list() {
  hush(); here = null; guide(''); road.hidden = true;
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
  if (due) on('review', reviewAlone);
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

/* Review: words from earlier lessons that are due, hear one and tap its picture. The first step of a lesson,
   or alone from the list. Every answer is saved at once, so it can be left at any time. */
function reviewAlone() { hush(); english = ''; here = 'review'; alone = true; drawRoad(); announce('Review'); scrollTo(0, 0); review(); }
function review() {
  const ids = alone ? Memory.due().slice(0, Memory.MOST) : dueHere();
  if (!ids.length) { complete(); return; }
  const queue = [...ids], missed = [], known = Object.keys(S.words);
  function show(i) {
    if (i >= queue.length) { alone ? end() : complete(); return; }
    bar(i / queue.length);
    const id = queue[i], again = missed.includes(id);
    // Pictures from the same lesson are the most useful wrong answers.
    const others = shuffle(known.filter(x => x !== id)).sort((a, b) => (home(b) === home(id)) - (home(a) === home(id))).slice(0, 3);
    pick(id, shuffle([id, ...others]), {}, ok => {
      if (ok !== null && !again) Memory.answer(id, ok);
      if (ok === false && !again) { missed.push(id); queue.splice(Math.min(i + 4, queue.length), 0, id); }
      show(i + 1);
    });
  }
  function end() {
    bar(1); guide('');
    const left = Memory.due().length;
    stage.innerHTML = `<div class="lead col"><h2>${missed.length ? 'Review done. Hear these once more.' : 'Review done.'}</h2></div>
    <div class="grid small sheet">${missed.slice(0, 9).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div>
    <div class="end">${left ? btn('more', 'again', `Review ${Math.min(left, Memory.MOST)} more`, 'plain') : ''}${btn('all', '', 'All lessons')}</div>`;
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => word(b.dataset.id); });
    on('all', list); on('more', reviewAlone);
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
  const from = openAt(), first = stepsOf(LESSON)[0], fromBefore = from || first !== 'review' ? 0 : dueHere().length;
  stage.innerHTML = `<div class="start"><div class="scene">${place(person(LESSON.right, { x: 270, y: 268, s: 1.15, pose: 'wai' }) + person(LESSON.left, { x: 128, y: 268, s: 1.15, pose: 'wai' }))}</div>
  <div class="intro col"><button class="all" id="all">All lessons</button><h1>${LESSON.title}</h1><p>You will hear only Thai. The pictures show what it means, and the EN button adds a translation. Tap a dot at the top to jump ahead.</p>
  <p class="note" id="note" hidden></p>
  ${btn('begin', 'play', from ? 'Continue the lesson' : 'Start the lesson')}
  ${fromBefore ? `<p>It begins with ${count(fromBefore)} from before. <button class="all" id="skip">Skip them</button></p>` : ''}</div></div>`;
  on('all', list);
  loadThen('begin', from ? from[0] : first, () => { if (!from) P.missed = []; go(...(from || [first])); });
  on('skip', () => { here = 'review'; complete(); });
  const check = () => {
    const e = Sound.engine(), n = $('#note');
    if (!n) return;
    n.hidden = ['clips', 'device', 'claude'].includes(e);
    if (n.hidden) return;
    n.textContent = e === 'none'
      ? 'There is no sound here. Open this page in Chrome or Safari to hear the Thai.'
      : 'No Thai voice was found. Add Thai in your device’s text-to-speech settings.';
    wait(1500).then(check);
  };
  wait(1500).then(check);
}

/* Lines played one after the other over a picture. Used for the dialog and the story. After Stop it goes on
   sentence by sentence: Next says one and waits, the voice button repeats it, Play lets it run on. */
function tell(text, lines, draw, at, gap, end = complete) {
  guide(text);
  let slow = false, n = Math.min(at || 0, lines.length - 1), single = false, heard = false;
  stage.innerHTML = `<div class="scene" id="pic">${draw(lines[n])}</div>${calm() ? row : ''}${caption}${dock(key('slow', 'slow', 'Slower'))}`;
  mean(lines[n].en); if (calm()) showRow(lines[n].parts);
  const picture = $('#pic'), still = () => { picture.innerHTML = draw(lines[Math.min(n, lines.length - 1)]); };
  function stopped() {
    single = true; cue('idle'); ready(true);
    guide(n < lines.length - 1 ? 'Tap Next for the next sentence' : 'Tap Next to go on');
  }
  async function play(fresh) {
    guide(text); ready(false);
    if (fresh && calm() && !await after(QUIET)) return;
    for (; n < lines.length; n++) {
      const l = lines[n];
      heard = false;
      bar(n / lines.length); keep(n);
      if (!await voice(l.th, l.who, { rate: slow ? .68 : .8, then: 'listen', started: () => { picture.innerHTML = draw(l, true); mean(l.en); if (calm()) { showRow(l.parts); slide(Sound.length(l.th, sexOf(l.who)) * (slow ? .8 / .68 : 1)); } } })) { still(); return; }
      still(); heard = true;
      if (single) { setPaused(true); stopped(); return; }
      if (!await after(calm() ? SINK : slow ? gap * 2 : gap)) return;
    }
    if (await after(calm() ? REST : 700)) end();
  }
  nav({
    next: () => { if (++n < lines.length) play(); else end(); },
    again: () => play(), stopped,
    resume: () => { single = false; if (heard && ++n >= lines.length) end(); else play(); }
  });
  on('slow', e => { slow = !slow; e.currentTarget.setAttribute('aria-pressed', slow); setPaused(false); hush(); play(); });
  play(true);
}

/* Before the role play: whose part to play. */
function choose(then) {
  const { m, f } = LESSON.learner, face = who => `${pic(who)}<span>${W[who].en}</span>`;
  guide('Who do you want to play?');
  stage.innerHTML = `<div class="work"><div class="who" role="group" aria-label="Who do you want to play?"><button data-s="m">${face(m.who)}</button><button data-s="f">${face(f.who)}</button></div></div>`;
  stage.querySelectorAll('[data-s]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.s === S.speaker); b.onclick = () => { hush(); S.speaker = b.dataset.s; save(); then(); }; });
}

/* Dialog: only listening. By now its words are known. */
function listen(at) {
  if (LESSON.flow && at === null) { choose(() => listen(0)); return; }
  const me = S.speaker, self = LESSON.learner[me].who, { flow, partner } = LESSON;
  const left = flow ? self : LESSON.left, right = flow ? partner : LESSON.right, guest = LESSON.guest;
  // In a lesson with a flow it is the learner's own dialog: first heard, then played.
  const lines = LESSON.dialogue || LESSON.scene.flatMap(s => [{ ...s, who: partner }, { pose: 'self', ...s[me], who: self }].map(l => ({ ...l, guest: !!s.show })));
  const asked = () => questions('about', Math.max(0, at - lines.length), lines.length);
  if (at >= lines.length) { asked(); return; }
  tell('Listen', lines, (l, talking) => {
    const three = l?.guest, says = who => talking && l.who === who;
    const one = (who, at) => person(who, { y: 268, s: 1.15, pose: says(who) ? l.pose : 'rest', mouth: says(who) ? 'talk' : 'smile', ...at });
    return place((three ? person(guest, { x: 344, y: 282, s: .92 }) : '') +
      one(right, { x: three ? 236 : 276, flip: true }) + one(left, { x: three ? 88 : 116 })) +
      (talking ? sounds(l.who === left ? (three ? 134 : 162) : (three ? 190 : 230), 218, l.who === right) : '');
  }, at, 450, asked);
}

/* 7 Story: only listening. A lesson may have one. Each scene has a place, people and things, and lines that can
   change a face (faces), show a thing (add) or be told by someone who is not in the picture (off). */
const storyLines = l => (l.story || []).flatMap(scene => scene.lines.map(line => ({ ...line, scene })));
function story(at) {
  tell('Just listen to the story', storyLines(LESSON), (l, talking) => {
    let sign = '';
    const people = l.scene.people.map(p => {
      const says = talking && l.who === p.who && !l.off, x = p.x, y = p.y || 268, s = p.s || 1;
      if (says) sign = sounds(x + (p.flip ? -42 : 42) * s, y - 46 * s, p.flip);
      return person(p.who, { ...p, y, s, pose: says && l.pose || l.poses?.[p.who] || p.pose || 'rest', mouth: says ? 'talk' : l.faces?.[p.who] || p.mouth || 'smile' });
    }).join('');
    return PLACES[l.scene.place](people, (l.scene.things || []).concat(l.add || [])) + sign;
  }, at, 900);
}

/* A part of the flow: 2-3 words. All of them are heard, then tapped in mixed order with an older one among them,
   then each is said. They go straight into a sentence that is built and said. */
function part(n, at) {
  const set = LESSON.groups[n], before = LESSON.groups.slice(0, n).flat(), known = [...before, ...set];
  const sentences = LESSON.flow[n].flatMap(x => x.m ? ['m', 'f'].map(k => ({ ...x[k], who: LESSON.learner[k].who })) : [x]);
  const melody = Object.fromEntries(LESSON.tones.map(t => [t.id, t.melody])), pair = Object.keys(melody);
  const fresh = () => {
    const older = shuffle(before.filter(id => !pair.includes(id))).sort((a, b) => P.missed.includes(b) - P.missed.includes(a)).slice(0, 1);
    const tones = pair.every(id => known.includes(id)) && pair.some(id => set.includes(id)) ? shuffle(pair) : [];
    return [...set.map(id => ['hear', id]), ...mixed(tones, older), ...set.map(id => ['say', id]), ...sentences.map((x, i) => ['build', i])];
  };
  // What to tap: never in the order it was heard, nor beginning with the word heard last.
  function mixed(tones, older) {
    for (let tries = 0; ; tries++) {
      const taps = shuffle([...set.filter(id => !tones.includes(id)), ...older]).map(id => ['tap', id]);
      const all = shuffle([taps, tones.map(id => ['tone', id])]).flat(), own = all.map(x => x[1]).filter(id => set.includes(id));
      if (tries > 50 || own.join() !== set.join() && all[0][1] !== set.at(-1)) return all;
    }
  }
  const list = at?.list || fresh();
  // Up to four pictures to choose from, those of this part first.
  const few = id => shuffle([id, ...shuffle(known.filter(x => x !== id)).sort((a, b) => set.includes(b) - set.includes(a)).slice(0, 3)]);
  function show(i) {
    if (i >= list.length) { complete(); return; }
    bar(i / list.length); keep({ i, list });
    const [kind, x] = list[i], step = { next: () => show(i + 1), done: () => { guide('Done', true); bar((i + 1) / list.length); } };
    if (kind === 'hear') hear(x, step); else if (kind === 'say') say(x, step); else if (kind === 'build') sentence(sentences[x], step);
    else ask(x, kind === 'tone', i, step);
  }
  const view = (id, side) => { stage.innerHTML = `<div class="work"><div class="big">${pic(id)}</div>${caption}</div>${dock(side)}`; mean(W[id].en); };
  function hear(id, { next }) {
    const it = { th: W[id].th, who: whoSays(id) }, acts = LESSON.intros?.[id] || [];
    view(id);
    const big = $('.big'), scene = (a, still) => { big.innerHTML = duo(still ? { ...a, who: '', react: 'smile', ask: false } : a, LESSON.left, LESSON.right); mean(a.en); };
    const play = async fresh => {
      guide('Listen');
      if (acts.length) {
        if (fresh) { scene(acts[0], true); if (!await after(QUIET)) return; }
        for (const a of acts) if (!await voice(a.th, a.who, { then: 'listen', started: () => scene(a) }) || !await after(900)) return;
      }
      big.innerHTML = pic(id); mean(W[id].en);
      if ((fresh || acts.length) && !await after(QUIET)) return;
      if (await voice(it.th, it.who, { then: 'listen' }) && await after(SINK)) next();
    };
    nav({ next, again: () => play() });
    play(true);
  }
  function say(id, { next, done }) {
    const it = { th: W[id].th, who: whoSays(id) };
    view(id, mic ? key('rec', 'mic', 'Record') : '');
    const play = async fresh => {
      phases(...REPEAT); phase(0, 0);
      if (fresh && !await after(QUIET)) return;
      if (await turns(it, it, { done })) next();
    };
    nav({ next, again: () => play() });
    on('rec', () => { setPaused(false); phases(...REPEAT); recordMe(it, then => voice(it.th, it.who, { then })); });
    play(true);
  }
  function ask(id, tone, i, { next }) {
    const more = tone ? { tile: x => pic(x) + contour(melody[x]), who: LESSON.partner } : {};
    pick(id, tone ? pair : few(id), more, ok => {
      if (ok === false) { miss(id); list.splice(Math.min(i + 3, list.findIndex(x => x[0] === 'say')), 0, [tone ? 'tone' : 'tap', id]); }
      next();
    });
  }
  function sentence(s, { next, done }) {
    guide('Tap the pictures in the order you hear');
    buildOne(s, known, { next, full: async (say, fresh) => {
      phases(...REPEAT); phase(0, 0);
      if (fresh && !await after(QUIET)) return;
      if (await turns(s, s, { done })) next();
    } });
  }
  show(Math.min(at?.i || 0, list.length - 1));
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
    const it = { th: W[id].th, who: whoSays(id) };
    const play = async () => {
      if (acts.length) guide('Watch and listen');
      for (const a of acts) {
        if (!await voice(a.th, a.who, { then: 'listen', started: () => { big.innerHTML = duo(a, LESSON.left, LESSON.right); mean(a.en); } }) || !await after(900)) return;
      }
      big.innerHTML = pic(id); mean(W[id].en);
      phases(...REPEAT);
      if (await turns(it, it)) next();
    };
    nav({ next, again: play });
    play();
  }
  function quiz(g, left, was) {
    const group = G[g], known = G.slice(0, g).flat();
    const older = old[g] ? [old[g]] : [...known].sort((a, b) => P.missed.includes(b) - P.missed.includes(a) || (asked[a] || 0) - (asked[b] || 0)).slice(0, 1);
    const queue = left || [...shuffle(group), ...older];
    let done = was || 0;
    (function round() {
      if (!queue.length) { if (g + 1 < G.length) present(g + 1, 0); else complete(); return; }
      step(g, group.length + done); keep({ g, left: [...queue], was: done });
      const id = queue.shift();
      asked[id] = performance.now();
      const others = shuffle([...group, ...known].filter(x => x !== id)).sort((a, b) => group.includes(b) - group.includes(a));
      pick(id, shuffle([id, ...others.slice(0, 3)]), {}, ok => {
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
function pick(id, ids, { tile = pic, who = whoSays(id) }, done) {
  let answer = null, asked = false; // nothing can be tapped before the question was asked
  guide('Tap the picture you hear');
  stage.innerHTML = `<div class="work"><div class="grid pick">${ids.map(x => `<button class="tile ${tile === pic ? '' : 'tone'}" data-id="${x}" aria-label="${W[x].look}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock()}`;
  mean('');
  const say = () => { asked = true; return voice(W[id].th, who, { then: 'idle' }); };
  nav({ next: () => done(answer), wait: true, again: say, resume: () => answer ? done(true) : say() });
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
    if (answer !== null || !asked) return;
    setPaused(false); hush();
    answer = b.dataset.id === id;
    Sound.chime(answer);
    if (!answer) b.classList.add('wrong');
    stage.querySelector(`.tile[data-id="${id}"]`).classList.add('right');
    announce(answer ? 'Right' : `It was: ${W[id].en}`);
    mean(W[id].en);
    if (answer) { cue('idle'); hold(false); if (await after((S.meaning ? 1200 : 650) + (calm() ? 350 : 0))) done(true); }
    else { ready(true); guide('This is the right one. Tap Next.'); if (await after(CHIME)) say(); }
  }; });
  first(say);
}
/* The first sound of a question. */
function first(say) {
  if (!calm()) { say(); return; }
  hold(true);
  after(QUIET).then(ok => ok && say());
}

/* 3 Tones */
function tones() {
  const melody = Object.fromEntries(LESSON.tones.map(x => [x.id, x.melody])), ids = Object.keys(melody);
  const tile = x => pic(x) + contour(melody[x]);
  function intro() {
    bar(0); guide('Listen to the melodies');
    stage.innerHTML = `<div class="work"><div class="grid">${ids.map(x => `<button class="tile tone" data-id="${x}" aria-label="${W[x].en}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock()}`;
    const one = id => {
      stage.querySelectorAll('.tile').forEach(b => b.classList.toggle('now', b.dataset.id === id));
      mean(W[id].en);
      return voice(W[id].th, LESSON.partner, { then: 'listen' });
    };
    const play = async () => {
      for (const id of [...ids, ...ids]) if (!await one(id) || !await after(700)) return;
      rounds();
    };
    nav({ next: rounds, again: play });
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
      if (right === NEED || n === 8) { complete(); return; }
      bar(best / NEED);
      const id = n < order.length ? order[n] : shuffle(ids)[0];
      n++;
      pick(id, ids, { tile, who: LESSON.partner }, ok => {
        if (ok !== false) best = Math.max(best, ++right); else { right = 0; miss(id); }
        round();
      });
    })();
  }
  intro();
}

/* Recording is optional. */
let mic = Sound.canRecord();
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
  cue('say'); phase(1); waits = true; runs(true); // the recording has a Stop of its own
  b.classList.add('live'); face('stop', 'Stop');
  const compare = async () => {
    phase(2); ready(false); waits = false;
    if (!await say('say') || old()) return;
    const now = turn; runs(true); await Sound.playRecording();
    if (!old() && now === turn) { cue('idle'); ready(true); runs(false); }
  };
  b.onclick = async () => {
    b.onclick = null;
    await Sound.stopRecording(); if (old()) return;
    b.classList.remove('live'); face('again', 'Compare');
    b.onclick = () => { setPaused(false); hush(); compare(); };
    compare();
  };
}

/* 4 Say it */
function speak(at) {
  // Whole sentences, plus only those words that no sentence contains.
  const inSentence = new Set(LESSON.sentences.flatMap(s => s.parts));
  const items = [...LESSON.groups.flat().filter(id => !inSentence.has(id)).map(id => ({ th: W[id].th, en: W[id].en, who: whoSays(id), pics: [id] })),
    ...LESSON.sentences.map(s => ({ ...s, pics: s.parts }))];
  function show(i) {
    const x = items[i];
    bar(i / items.length); keep(i);
    stage.innerHTML = `<div class="work">${x.pics.length > 1 ? `<div class="slots">${x.pics.map(p => `<div class="slot full">${pic(p)}</div>`).join('')}</div>` : `<div class="big">${pic(x.pics[0])}</div>`}${caption}</div>${dock(mic ? key('rec', 'mic', 'Record') : '')}`;
    mean(x.en);
    const next = () => i + 1 < items.length ? show(i + 1) : complete();
    const say = then => voice(x.th, x.who, { then });
    const play = async () => { if (await turns(x, x)) next(); };
    phases(...REPEAT);
    nav({ next, again: play });
    on('rec', () => { setPaused(false); recordMe(x, say); });
    play();
  }
  show(Math.min(at || 0, items.length - 1));
}

/* 5 Build sentences */
function build(from) {
  const all = LESSON.build;
  function show(n) {
    bar(n / all.length); keep(n);
    const s = all[n], next = () => n + 1 < all.length ? show(n + 1) : complete();
    guide('Tap the pictures in the order you hear');
    buildOne(s, LESSON.groups.flat(), { next, full: async say => { if (await say() && await after(1000)) next(); } });
  }
  show(Math.min(from || 0, all.length - 1));
}
/* Hear a sentence, tap its pictures in order. Full is called when it is complete, and again when it is replayed. */
function buildOne(s, words, { next, full }) {
  const extra = shuffle(words.filter(x => !s.parts.includes(x) && !LESSON.notAsExtra.includes(x))).slice(0, 6 - s.parts.length);
  let at = 0, wrong = 0, asked = false;
  stage.innerHTML = `<div class="work"><div class="slots">${s.parts.map(() => '<div class="slot"></div>').join('')}</div>${caption}
  <div class="grid small">${shuffle([...s.parts, ...extra]).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].look}">${pic(x)}</button>`).join('')}</div></div>${dock()}`;
  mean(s.en);
  const done = () => at === s.parts.length;
  const say = () => { asked = true; return voice(s.th, s.who); };
  const again = () => done() ? full(say) : say();
  nav({ next, again, wait: true });
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => {
    if (done() || !asked) return;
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
    if (done()) {
      hush(); waits = false;
      if (calm()) stage.querySelector('.grid').classList.add('gone'); // the pictures to choose from have done their job
      after(CHIME).then(ok => ok && full(say, true));
    }
  }; });
  first(again);
}

/* 6 Your turn */
function talk(at) {
  if (!LESSON.flow && at === null) { choose(() => talk(0)); return; }
  const all = LESSON.scene;
  let fresh = calm();
  function show(i) {
    if (i >= all.length) { questions('own', i - all.length, all.length); return; }
    bar(i / all.length); keep(i);
    exchange('play', all[i], all[i][S.speaker], fresh, () => show(i + 1));
    fresh = false;
  }
  show(at || 0);
}
/* The questions of a lesson: about the dialog, and about the learner's own life. before = how many items the step has before them. */
const ASKS = { about: 'A question about the dialog', own: 'A question about you' };
function questions(kind, i, before) {
  const all = LESSON.questions?.[kind] || [];
  if (i >= all.length) { complete(); return; }
  const s = all[i][S.speaker];
  bar((before + i) / (before + all.length)); keep(before + i);
  exchange(kind, { ...s, show: all[i].show }, s.answer, true, () => questions(kind, i + 1, before));
}
/* Somebody speaks, the learner answers aloud. kind:
   play   the learner's line in the dialog. The pictures of the answer help with what to say.
   about  a question about the dialog. The pictures of the answer only come together with the right answer.
   own    a question about the learner's own life. There is no right answer; Example says how somebody else answers. */
function exchange(kind, s, mine, fresh, next) {
  const host = s.who || LESSON.partner, self = LESSON.learner[S.speaker].who, title = ASKS[kind];
  const draw = talking => place((s.show ? person(s.show, { x: 318, y: 280, s: .95 }) : '') +
    person(host, { x: s.show ? 146 : 200, y: 262, s: 1.3, pose: talking || s.show ? s.pose : 'rest', mouth: talking ? 'talk' : 'smile' })) + (talking ? sounds(s.show ? 200 : 254, 206) : '');
  stage.innerHTML = `<div class="scene" id="pic">${draw()}</div>${calm() ? row : ''}${caption}${dock(key('answer', 'talk', 'Example'))}`;
  const picture = $('#pic'), pics = l => { mean(l.en); if (calm()) showRow(l.parts); };
  const reply = { th: mine.th, who: self }, long = Sound.length(mine.th, sexOf(self)), before = () => { pics(mine); slide(long); };
  const bars = () => phases('Listen', 'Answer', ...(kind === 'own' ? [] : ['Compare']));
  const ask = async quiet => {
    pics(s);
    if (title && quiet) guide(title); else { bars(); phase(0, 0); }
    if (quiet && !await after(title ? SINK : QUIET)) return;
    if (title && quiet) bars();
    if (await turns({ th: s.th, who: host }, reply, {
      think: true, before, open: kind === 'own', done: title && (() => guide('Done', true)),
      heard: ok => { picture.innerHTML = draw(); if (ok && calm() && kind === 'play') { pics(mine); slide(2 * long, 3000); } },
      started: () => { picture.innerHTML = draw(true); slide(Sound.length(s.th, sexOf(host))); }
    })) next();
  };
  nav({ next, again: () => ask() });
  on('answer', async () => {
    setPaused(false); hush(); before();
    if (kind !== 'own') { bars(); if (await turns(reply, reply, { before, done: title && (() => guide('Done', true)) })) next(); return; }
    guide('Listen');
    if (await voice(reply.th, reply.who, { then: 'listen' }) && await after(SINK)) ask();
  });
  ask(fresh);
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
