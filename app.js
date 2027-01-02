{
const $ = s => document.querySelector(s);
const stage = $('#stage'), road = $('#road');
const W = { ...WORDS, ...NAMES };
/* The steps of a lesson. Progress is stored under these names, so the order can change. */
const STEP = { review: [() => T('Review'), (at, tapped) => review(tapped)], vary: [() => T('Variations'), at => vary(at)], dialog: [() => T('Dialog'), at => listen(at)], talk: [() => T('Your turn'), at => talk(at)] };
// A lesson runs in small parts, each with 2-3 words, then a dialog (see METHOD.md). Lesson 1 has nothing to review.
const stepsOf = l => [...(l === LESSONS[0] ? [] : ['review']), ...l.flow.map((x, i) => 'part' + (i + 1)), 'vary', 'dialog', 'talk'];
const END = 'end', partOf = step => /^part/.test(step) ? step.slice(4) - 1 : -1;
const nameOf = step => partOf(step) >= 0 ? T('Part {{n}}', { n: partOf(step) + 1 }) : STEP[step]?.[0]() || '';

/* Saved progress. Raise the version and convert here whenever the shape changes. */
const KEY = 'learn-thai';
const S = Object.assign({ v: 9, speaker: 'm', meaning: false, letters: false, lessons: {}, words: {} }, load());
function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch {} }
let kept = true; // false when the browser keeps nothing: the list of lessons says so
try { localStorage.setItem(KEY + '-try', 1); localStorage.removeItem(KEY + '-try'); } catch { kept = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); kept = true; } catch { kept = false; } }
// The app is open twice, for example in a tab and from the home screen: this one takes over what was saved in the other as soon as it is looked at.
let stale = false;
const renew = () => { if (stale && !document.hidden) location.reload(); };
addEventListener('storage', e => { if (e.key === KEY) { stale = true; renew(); } });
document.addEventListener('visibilitychange', renew);
// The lessons in the language of the learner (lang.js), with his own country and job in them (own.js). S.own = the choice, missing until "About you" was opened or skipped.
const AS_WRITTEN = [...LESSONS], fillIn = () => LESSONS.splice(0, LESSONS.length, ...AS_WRITTEN.map(l => personal(Lang.lesson(l), S.own)));
Memory.use(S.words, save);
let LESSON, P, here = null, alone = false; // the open lesson, its progress, the step on screen (null = none), a review outside a lesson
const keep = at => { P.at = at; save(); }; // the exact place within a step

// Screens that come right after a tap ignore a second one for a moment.
const calm = () => { stage.classList.add('calm'); setTimeout(() => stage.classList.remove('calm'), 400); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// A word is always spoken by the voice of the lesson that taught it, so its recording exists.
const home = id => LESSONS.find(l => l.groups.flat().includes(id));
const whoSays = id => W[id].who || (home(id) || LESSON).partner;
const sexOf = who => (LESSON.cast[who] || LESSONS.find(l => l.cast[who]).cast[who]).voice;
// A phone call shows two places side by side. That only fits the dialog; everywhere else its people are at home.
const place = (front, both) => PLACES[LESSON.place === 'call' && !both ? 'home' : LESSON.place](front, LESSON.things);
const idle = who => LESSON.place === 'call' && [LESSON.left, LESSON.right].includes(who) ? 'phone' : 'rest';
const btn = (id, icon, label, cls = '') => `<button class="btn ${cls}" id="${id}">${icon ? ICON[icon] : ''}${label}</button>`;
const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
const announce = t => { $('#live').textContent = t; };
/* One quiet bar for the whole step. It never starts over within a step. */
const bar = part => { $('#bar i').style.transform = `scaleX(${part})`; };
const caption = '<div class="caption"><p id="letters"></p><p id="meaning"></p></div>';
/* The strip above the content is text only, in one language: grey says what to do now, colour is progress.
   While the learner repeats it has three sections (listen, repeat, listen again). Each fills with
   colour while it lasts and stays filled. When a word or sentence is finished, the whole strip is filled: Done. */
const line = $('#guide'), repeat = () => phases(T('Listen'), T('Repeat'), T('Listen again'));
function guide(text, full = false) { line.hidden = !text; line.className = full ? 'full' : ''; line.innerHTML = text ? `<p>${text}</p>` : ''; }
function phases(...names) { line.hidden = false; line.className = ''; line.innerHTML = `<ol>${names.map(n => `<li>${n}</li>`).join('')}</ol>`; }
function phase(n, ms) {
  line.querySelectorAll('li').forEach((li, i) => {
    li.className = i < n ? 'past' : '';
    if (i === n) { li.style.setProperty('--t', ms + 'ms'); void li.offsetWidth; li.className = 'now' + (ms ? ' run' : ''); }
  });
}

/* The dock has the same five places on every step: English, the Thai in our letters, the voice button, a side action, and Stop or Next.
   Each is there only while it can be used. In the parts Next comes only when the lesson waits for it: after a mistake or a recording.
   In the dialogs (steps) nothing runs by itself, so there is no Stop, and Next is always there.
   To go back or ahead there are the dots at the top.
   The voice button always repeats the last thing said. Its icon: a speaker while Thai is heard,
   a replay arrow once it can be repeated, a speaking person when it is the learner's turn. */
const key = (id, icon, label, off) => `<button class="key ${off ? 'off' : ''}" id="${id}"><i>${ICON[icon]}</i><span>${label}</span></button>`;
const toggle = (what, icon, label, show) => `<button class="key toggle off" data-for="${what}" aria-label="${show}" aria-pressed="false"><i><b>${icon}</b></i><span>${label}</span></button>`;
const dock = (side, { sound = true, steps = false } = {}) => `<div class="dock">${toggle('meaning', T('EN'), T('English'), T('Show English'))}${toggle('letters', 'abc', T('Phonetic'), T('Show the Thai in our letters'))}${sound ? `<button class="cue" id="cue" aria-label="${T('Hear again')}"><i>${ICON.ear}</i></button>` : '<span></span>'}${side || '<span></span>'}<div class="last">${steps ? '' : key('pause', 'stop', T('Stop'), true)}${key('next', 'next', T('Next'), !steps)}</div></div>`;
function cue(is) {
  const e = $('#cue'); if (!e) return;
  e.classList.toggle('off', !is); // nothing was said yet
  if (!is) return;
  if (e.dataset.is !== is) {
    e.firstChild.innerHTML = ICON[{ listen: 'ear', idle: 'again', say: 'talk' }[is]];
    e.setAttribute('aria-label', is === 'say' ? T('Your turn to speak. Hear again') : T('Hear again'));
  }
  e.dataset.is = is;
}
/* Pictures are dimmed until it is time to tap them. */
const hold = yes => $('.grid')?.classList.toggle('held', yes);
const ready = yes => { const n = $('#next'); n?.classList.toggle('ready', yes); if ($('#pause')) n?.classList.toggle('off', !yes); };

/* The rhythm (see UX.md). A new screen can be read before it speaks, a word can sink in before something is asked,
   and what is finished ends noticeably before the next thing comes. */
const QUIET = 1500, SINK = 2000, REST = 1500, STOP = 4000;

/* Steps run by themselves. Every screen says what comes next and what the voice button and resuming do.
   Stop is there only while something runs that it can stop. It ends what is being said, and Play says it again from its start.
   Screens that wait for the learner (waits) go without it. */
let paused = false, running = false, waits = false, settled = () => {}; // settled = what a screen without Stop shows when its sound was cut off
function runs(yes) { running = yes; $('#pause')?.classList.toggle('off', !paused && (waits || !running)); }
function setPaused(yes) {
  paused = yes;
  const b = $('#pause'); if (!b) return;
  b.firstChild.innerHTML = ICON[yes ? 'play' : 'stop'];
  b.lastChild.textContent = yes ? T('Play') : T('Stop');
  runs(running);
}
function nav({ next, again, resume, wait = false, settle = () => {} }) {
  paused = false; waits = wait; settled = settle; runs(running);
  const act = f => () => { const was = paused; setPaused(false); hush(); was && f === again ? (resume || again)() : f(); };
  on('next', act(next)); on('cue', act(again));
  on('pause', () => {
    if (paused) { setPaused(false); (resume || again)(); }
    else pauseNow();
  });
}
function pauseNow() {
  if (paused || !running) return;
  if (!$('#pause') || $('#next.ready')) { hush(); hold(false); cue('idle'); settled(); return; }
  setPaused(true); hush(); cue('idle'); phase(-1);
}
/* The lesson waits when the app is hidden or something else, such as a call, stops the sound. */
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseNow(); });
Sound.onInterrupt = pauseNow;
/* Wait, but give up if the learner did something or the screen changed meanwhile. */
async function after(ms) { const me = turn; runs(true); await wait(ms); if (me !== turn) return false; runs(false); return true; }

/* Time to repeat fits the sentence: twice as long as its recording, plus time to react. */
const speakTime = s => 1000 + Math.round(2 * Sound.length(s.th, sexOf(s.who)));
const CHIME = 350; // the sound for right or wrong ends before any Thai starts

/* Two switches for the whole lesson: English, and the Thai in our letters. Both are text below the picture and belong to what
   was said last, or is asked for. Where there is nothing to show, the buttons are not there. */
let shown = null;
function mean(x) { shown = x && { meaning: x.en, letters: lettersOf(x) }; showMeaning(); }
/* The words of a sentence, each in the form it has there. */
function wordsOf(x) {
  let rest = x.th;
  return x.parts.map(id => {
    const gap = rest[0] === ' '; rest = rest.trimStart();
    // A form can begin like the word itself: the longest one that fits is meant.
    const [th, say] = Object.entries({ [W[id].th]: W[id].say, ...W[id].forms }).filter(([th]) => rest.startsWith(th)).sort((a, b) => b[0].length - a[0].length)[0];
    rest = rest.slice(th.length);
    if (th.endsWith('ๆ')) rest = rest.trimStart(); // this sign is always followed by a space
    return { id, th, say, gap };
  });
}
/* A sentence is put together from its words. Between two sentences there is a comma. */
const lettersOf = x => x.parts ? wordsOf(x).map((w, i) => (!i ? '' : w.gap ? ', ' : ' ') + w.say).join('') : x.say;
/* In the dialogs the text keeps as much place as the longest line needs, so that the picture above never changes its size. */
let lines = null;
function texts(all) { lines = all; mean(null); } // a new dialog screen: the place is kept, nothing is shown before it is said
// A word in our letters is never split at its hyphens.
// Lines break between two sentences rather than inside one. A short one such as "Yes." stays with the next.
function put(t, text) {
  const gap = /[。！？]/.test(text) ? '' : ' ', short = gap ? 8 : 4; // Japanese has no blanks, and a sign says more than a letter
  const all = !text ? [] : t === 'letters' ? text.split(' ') : text.split(/(?<=[.!?]) |(?<=[。！？])/).reduce((l, x) => l.length && l.at(-1).length < short ? [...l.slice(0, -1), l.at(-1) + gap + x] : [...l, x], []);
  $('#' + t).innerHTML = all.map(x => `<span>${x}</span>`).join(gap);
}
const TEXTS = ['letters', 'meaning'];
function room() {
  const box = $('#letters')?.parentNode; if (!box) return;
  const on = TEXTS.filter(t => !$('#' + t).hidden);
  box.style.minHeight = '';
  if (on.length) box.style.minHeight = Math.max(...lines.map(l => { for (const t of on) put(t, t === 'letters' ? lettersOf(l) : l.en); return box.offsetHeight; })) + 'px';
}
/* The pictures of the sentence being said, below the scene of a dialog. The place for them is always kept, so nothing jumps.
   Five fit. If there are more, the row slides along while the sentence is said, until the learner moves it by hand. */
const row = () => `<div class="row" id="row" role="group" aria-label="${T('Pictures of the sentence')}"><i></i></div>`;
let slid = 0, inRow = [];
function showRow(x) {
  const r = $('#row'); slid++; closeBubble();
  inRow = wordsOf(x);
  r.innerHTML = inRow.map(w => `<button aria-label="${W[w.id].en}">${pic(w.id)}</button>`).join(''); r.scrollLeft = 0;
}
function slide(ms, delay = 0) {
  const r = $('#row'), me = ++slid, from = performance.now() + delay, far = r ? r.scrollWidth - r.clientWidth : 0;
  if (far < 1) return;
  r.scrollLeft = 0;
  requestAnimationFrame(function step() {
    if (me !== slid || !r.isConnected) return;
    const done = Math.min(1, Math.max(0, (performance.now() - from) / ms));
    r.scrollLeft = far * done;
    if (done < 1) requestAnimationFrame(step);
    else setTimeout(() => me === slid && r.scrollTo({ left: 0, behavior: 'smooth' }), 800); // at rest it shows its beginning
  });
}
/* A tap on a picture of the row says that word. A bubble above it shows the word in our letters and in English, whatever the
   switches say, until the learner does something else. settle ends what was being said and tells what the voice button is then. */
let bubble = null, bubbleAt = 0;
function closeBubble() { bubble?.remove(); bubble = null; }
function openBubble(b, w) {
  closeBubble();
  b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); // the last one may be half hidden
  bubbleAt = b.parentNode.scrollLeft;
  const me = bubble = document.createElement('div');
  me.className = 'bubble'; me.id = 'bubble'; me.setAttribute('role', 'tooltip');
  me.innerHTML = `<b>${w.say}</b><span>${W[w.id].en}</span><i></i>`;
  document.body.append(me); b.setAttribute('aria-describedby', 'bubble');
  const tip = me.lastChild, { offset, flip, shift, arrow } = Float;
  Float.computePosition(b, me, { placement: 'top', middleware: [offset(6), flip({ padding: 8 }), shift({ padding: 8 }), arrow({ element: tip, padding: 6 })] }).then(({ x, y, placement, middlewareData }) => {
    Object.assign(me.style, { left: x + 'px', top: y + 'px' });
    tip.style.left = middlewareData.arrow.x + 'px'; me.dataset.side = placement;
  });
}
function taps(settle) {
  $('#row').onclick = e => {
    const b = e.target.closest('button'), w = b && inRow[[...b.parentNode.children].indexOf(b)]; if (!w) return;
    hush(); openBubble(b, w);
    voice(w.th, whoSays(w.id), { then: settle() });
  };
}
for (const by of ['pointerdown', 'click']) document.addEventListener(by, e => { if (!e.target.closest('#row button')) closeBubble(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBubble(); });
stage.addEventListener('scroll', e => { if (e.target.id === 'row' && Math.abs(e.target.scrollLeft - bubbleAt) > 2) closeBubble(); }, true);
addEventListener('resize', closeBubble);
for (const by of ['pointerdown', 'wheel', 'keydown']) stage.addEventListener(by, e => { if (e.target.closest('#row')) slid++; }, { passive: true });
function showMeaning() {
  if (!$('#meaning')) return;
  for (const t of TEXTS) $('#' + t).hidden = !S[t];
  if (lines) room(); // measures with every line, so the text is put in only afterwards
  for (const t of TEXTS) {
    put(t, S[t] && shown?.[t] || '');
    const b = $(`.toggle[data-for=${t}]`); b?.setAttribute('aria-pressed', S[t]); b?.classList.toggle('off', !shown);
  }
}
stage.addEventListener('click', e => { const t = e.target.closest('.toggle')?.dataset.for; if (t) { S[t] = !S[t]; save(); showMeaning(); } });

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
/* Hear it, say it, hear it again. The three parts of the strip run along. done shows that this one is finished. */
async function turns(it, done) {
  const long = Sound.length(it.th, sexOf(it.who)), ms = speakTime(it);
  ready(false); waits = false;
  if (!await voice(it.th, it.who, { then: 'say', started: () => phase(0, long) })) return false;
  phase(1, ms);
  if (!await after(ms) || !await voice(it.th, it.who, { started: () => phase(2, long) })) return false;
  done();
  return after(REST);
}
const word = (id, o) => voice(W[id].th, whoSays(id), o);
function hush() { turn++; slid++; Sound.stop(); runs(false); }

function drawRoad() {
  road.hidden = false;
  if (!here) { // before a lesson there is only the way back, in the place where the house always is
    road.dataset.of = ''; road.innerHTML = `<button class="home named">${ICON.home}<span>${T('All lessons')}</span></button>`;
    road.querySelector('.home').onclick = list; return;
  }
  const steps = stepsOf(LESSON), at = here === END ? steps.length - 1 : steps.indexOf(here);
  if (road.dataset.of !== LESSON.id + Lang.now) {
    road.dataset.of = LESSON.id + Lang.now;
    road.innerHTML = `<button class="home" aria-label="${T('All lessons')}">${ICON.home}</button><p id="stepname"></p><nav class="stops" aria-label="${T('Lesson steps')}">${steps.map(s => `<button aria-label="${nameOf(s)}" title="${nameOf(s)}"></button>`).join('')}</nav><div id="bar"><i></i></div>`;
    road.querySelector('.home').onclick = list;
    road.querySelectorAll('.stops button').forEach((b, i) => { b.onclick = () => go(steps[i], null, true); });
  }
  road.querySelectorAll('.stops button').forEach((b, i) => {
    b.classList.toggle('done', P.done.includes(steps[i]));
    i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
  });
  road.querySelector('.stops').hidden = alone;
  $('#stepname').textContent = $('#stepname').title = nameOf(here === END ? steps.at(-1) : here || '');
}
function go(step, at = null, tapped = false) { // tapped = by its dot
  hush();
  shown = lines = null;
  here = step; alone = false;
  if (step) { P.step = step; P.at = at; }
  guide(''); save(); drawRoad();
  if (!step) start(); else if (step === END) finish(); else if (partOf(step) >= 0) part(partOf(step), at); else STEP[step][1](at, tapped);
  if (here !== step) return; // a review with nothing to ask went straight on
  announce(step && step !== END ? `${nameOf(step)}. ${line.textContent}` : T(LESSON.title));
  stage.focus({ preventScroll: true });
  scrollTo(0, 0);
}
const following = () => { const all = stepsOf(LESSON); return all[all.indexOf(here) + 1] || END; };
function complete() {
  if (!P.done.includes(here)) P.done.push(here);
  if (partOf(here) >= 0) Memory.teach(LESSON.groups[partOf(here)], P.missed);
  const to = following();
  to === END ? go(to) : ended(to);
}
// A step in which nothing was done, such as a review with nothing to ask, needs no screen at its end.
function pass() { if (!P.done.includes(here)) P.done.push(here); go(following()); }
/* Between two steps a screen says what comes next. It goes on by itself. */
function ended(to) {
  const title = T('Next: {{step}}', { step: nameOf(to) }), onward = async () => { if (await after(STOP)) go(to); };
  P.step = to; P.at = null; save();
  drawRoad(); bar(1); guide('');
  stage.innerHTML = `<div class="scene">${place(person(LESSON.right, { x: 276, y: 268, s: 1.15, mouth: 'happy', flip: true }) + person(LESSON.left, { x: 116, y: 268, s: 1.15, mouth: 'happy' }))}</div>
  <div class="lead col"><h2>${title}</h2></div>${dock('', { sound: false })}`;
  nav({ next: () => go(to), again: onward });
  announce(title);
  onward();
}
function miss(id) { if (WORDS[id] && !P.missed.includes(id)) P.missed.push(id); Memory.miss(id); save(); }

/* What each step can say, so that it is loaded before the step begins. Without a step: the whole lesson. */
function stepLines(i) {
  const line = l => [sexOf(l.who || LESSON.partner), l.th], word = id => [sexOf(whoSays(id)), W[id].th];
  const both = x => x.m ? ['m', 'f'].map(k => [sexOf(LESSON.learner[k].who), x[k].th]) : [line(x)];
  const asks = Object.values(LESSON.questions).flat().flatMap(q => ['m', 'f'].flatMap(k => [line(q[k]), [sexOf(LESSON.learner[k].who), q[k].answer.th]]));
  const part = n => [...LESSON.groups[n].map(word), ...older(n).map(word), ...LESSON.groups[n].flatMap(id => LESSON.intros?.[id] || []).map(line),
    ...LESSON.flow[n].flatMap(both), ...(LESSON.tones || []).map(t => [sexOf(LESSON.partner), W[t.id].th])];
  const spoken = [...LESSON.scene.flatMap(s => [s, s.m, s.f]), ...Object.values(LESSON.questions).flat().flatMap(q => [q.m, q.m.answer, q.f, q.f.answer])];
  const single = spoken.flatMap(wordsOf).map(w => [sexOf(whoSays(w.id)), w.th]); // the words that can be tapped
  const lines = k => k === 'review' ? dueHere().map(word) : k === 'vary' ? LESSON.vary.flat().map(line) : partOf(k) >= 0 ? part(partOf(k)) : [...LESSON.scene.flatMap(s => [line(s), ...both(s)]), ...asks, ...single];
  return i ? lines(i) : stepsOf(LESSON).flatMap(lines);
}

/* The list of lessons: the one to do now on top, then all of them. Nothing is locked. */
// The review doesn't count: its words can also be reviewed from the list.
const toDo = l => stepsOf(l).filter(s => s !== 'review'), doneIn = l => toDo(l).filter(s => S.lessons[l.id]?.done.includes(s)).length;
const isDone = l => doneIn(l) === toDo(l).length;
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

/* About you: the learner picks a country, then a job. Nothing is taught here; lessons 3 and 26 do that. */
const ABOUT = { country: () => [T('Which country are you from?'), T('My country is not here')], job: () => [T('What do you do?'), T('My job is not here')] };
const chosen = kind => OWN[kind][S.own?.[kind]], labelOf = o => { const x = o.label || o.en; return x[0].toUpperCase() + x.slice(1); };
const teaches = kind => LESSONS[AS_WRITTEN.findIndex(l => l.groups.flat().includes('my-' + kind))];
function about(kind = 'country') {
  hush(); here = null; guide(''); drawRoad();
  const [title, none] = ABOUT[kind](), all = Object.entries(OWN[kind]).sort((a, b) => labelOf(a[1]).localeCompare(labelOf(b[1]), Lang.now));
  stage.innerHTML = `<div class="about col"><h1>${title}</h1><p>${T('The lesson “{{title}}” teaches you to say it.', { title: T(teaches(kind).title) })}</p>
  <div class="grid small" role="group" aria-label="${title}">${all.map(([id, o]) => `<button data-id="${id}" aria-pressed="${S.own?.[kind] === id}">${pic(kind === 'job' && o.is || id)}<span>${labelOf(o)}</span></button>`).join('')}</div>
  ${btn('none', '', none, 'plain')}</div>`;
  const pickOne = id => { setOwn(kind, id); kind === 'country' ? about('job') : list(); calm(); };
  stage.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => pickOne(b.dataset.id); });
  on('none', () => pickOne(null));
  announce(title); stage.focus({ preventScroll: true }); scrollTo(0, 0);
}
function setOwn(kind, id) {
  const old = S.own?.[kind] ?? null;
  S.own = { ...S.own, [kind]: id };
  if (old !== id) {
    for (const l in fromLast) delete fromLast[l];
    if (old && !OWN[kind][old].is) delete S.words[old]; // the word chosen before is not asked any more
    fillIn();
    // A lesson that was done without this word offers the part with it again.
    const l = LESSONS.find(l => l.groups.flat().includes(id)), done = l && S.lessons[l.id]?.done, part = l && 'part' + (l.groups.findIndex(g => g.includes(id)) + 1);
    if (done?.includes(part)) done.splice(done.indexOf(part), 1);
  }
  save();
}
function list() {
  hush(); here = null; guide(''); road.hidden = true;
  const begun = S.own || LESSONS.some(l => S.lessons[l.id]?.step), now = current(), due = Memory.due().length, first = due > Memory.MOST || !now, topics = COURSE.filter(t => LESSONS.some(l => l.topic === t)), coming = COURSE.filter(t => !topics.includes(t));
  pickLesson(now || LESSONS.at(-1));
  const langs = Lang.offered(S.lang);
  const mine = ['country', 'job'].map(chosen).filter(Boolean).map(labelOf).join(Lang.now === 'ja' ? '、' : ', ');
  const from = now && openAt(), steps = (n, l) => T('{{n}} of {{all}} steps done', { n, all: toDo(l).length });
  const row = l => {
    const n = doneIn(l), is = isDone(l) ? 'done' : l === now && begun ? 'now' : 'open';
    return `<li><button data-id="${l.id}" class="${is}"${is === 'now' ? ' aria-current="true"' : ''}><i>${is === 'done' ? ICON.check : ''}</i><span>${T(l.title)}</span><small>${is === 'done' ? T('Done') : n ? steps(n, l) : ''}</small></button></li>`;
  };
  stage.innerHTML = `<div class="scene low">${place(person(LESSON.right, { x: 276, y: 268, s: 1.15, pose: now ? 'rest' : 'wai', mouth: 'smile', flip: true }) + person(LESSON.left, { x: 116, y: 268, s: 1.15, pose: 'wai', mouth: 'smile' }))}${langs.length > 1 ? languages(langs) : ''}</div>
  <div class="intro col">${!begun
    ? `<h1>${T('About you')}</h1><p>${T('Two questions before you begin: your country and your job. The lessons teach you to say them in Thai.')}</p>`
    : now
    ? `<h1>${T(LESSON.title)}</h1>`
    : `<h1>${T('All lessons done')}</h1><p>${due ? T('Keep your words fresh.') : nextReview(Memory.next())} ${T('Tap a lesson to do it again.')}</p>`}${!begun ? btn('tell', 'play', T('Start')) + btn('skip', '', T('Skip'), 'plain') : (first ? b => b.reverse() : b => b)([
    now && btn('go', 'play', from ? T('Continue') : T('Start'), first ? 'plain' : ''),
    due && btn('review', 'again', T('Review {{count}} words', { count: Math.min(due, Memory.MOST) }), first ? '' : 'plain')
  ].filter(Boolean)).join('')}${kept ? '' : `<p class="note">${T('This browser does not keep your progress. A private window or full storage can be the reason.')}</p>`}${Offline.line()}</div>
  <div class="list col"><ol><li><button id="about" class="${mine ? 'done' : begun ? 'open' : 'now'}"><i>${mine ? ICON.check : ''}</i><span>${T('About you')}</span><small>${mine}</small></button></li></ol>
  ${topics.map(t => `<h2>${T(t)}</h2><ol>${LESSONS.filter(l => l.topic === t).map(row).join('')}</ol>`).join('')}
  ${coming.length ? `<h2>${T('Coming later')}</h2><ul>${coming.map(t => `<li>${T(t)}</li>`).join('')}</ul>` : ''}
  ${Object.keys(S.words).length || LESSONS.some(l => S.lessons[l.id]?.step) ? `<button class="all" id="fresh">${T('Start fresh')}</button>` : ''}</div>`;
  stage.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => open(LESSONS.find(l => l.id === b.dataset.id)); });
  on('about', () => about()); on('tell', () => about()); on('skip', () => { S.own = {}; save(); list(); });
  if (now && begun) {
    if (from) loadThen('go', from[0], () => { S.last = now.id; go(...from); }); else on('go', () => open(now));
  }
  if (due && begun) loadThen('review', dueAlone().map(lineOf), reviewAlone);
  on('fresh', startFresh);
  stage.querySelectorAll('[data-lang]').forEach(b => { b.onclick = () => { shut(); speakIn(b.dataset.lang); }; });
  announce(T('All lessons'));
  stage.focus({ preventScroll: true }); scrollTo(0, 0);
}
function nextReview(day) {
  const away = day - Memory.dayOf(), name = how => new Date(Date.now() + away * 864e5).toLocaleDateString(Lang.now, how);
  return away <= 1 ? T('Next review tomorrow.') : away < 7 ? T('Next review on {{weekday}}.', { weekday: name({ weekday: 'long' }) }) : T('Next review on {{date}}.', { date: name({ day: 'numeric', month: 'long' }) });
}
/* The languages to choose from: the one in use, and below it all of them while it is open. */
function languages(all) {
  const say = id => `${Lang.flag(id)}<span>${Lang.name(id)}</span>`;
  return `<details class="lang" id="lang"><summary aria-label="${T('Language')}: ${Lang.name(Lang.now)}">${say(Lang.now)}${ICON.open}</summary><ul>${all.map(id => `<li><button data-lang="${id}" lang="${id}"${id === Lang.now ? ' aria-current="true"' : ''}>${say(id)}${id === Lang.now ? ICON.check : ''}</button></li>`).join('')}</ul></details>`;
}
/* Closes it: a tap beside it, Escape, or the focus moving on. */
function shut() { const d = $('#lang[open]'); if (d) { d.open = false; d.firstElementChild.focus({ preventScroll: true }); } }
document.addEventListener('pointerdown', e => { const d = $('#lang[open]'); if (d && !d.contains(e.target)) d.open = false; });
document.addEventListener('focusin', e => { const d = $('#lang[open]'); if (d && !d.contains(e.target)) d.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
/* Another language was chosen in the list. */
async function speakIn(id) {
  const from = $('#lang'), there = await Lang.use(id, () => from.isConnected); // not when the list was left meanwhile
  if (there === undefined) return;
  if (there) { S.lang = id; save(); }
  inLanguage(there); $('#lang summary')?.focus({ preventScroll: true });
}
function inLanguage(there) {
  fillIn(); list();
  if (!there) $('.intro').insertAdjacentHTML('afterbegin', `<p class="note" role="alert">${T('The language could not be loaded. Please check your connection.')}</p>`);
}
/* Erase everything that was learned, after asking once. */
function startFresh() {
  const d = document.createElement('dialog');
  d.setAttribute('aria-labelledby', 'ask');
  d.innerHTML = `<h2 id="ask">${T('Start fresh?')}</h2><p>${T('This erases your lesson progress and your word memory. It can’t be undone.')}</p>${btn('keep', '', T('Keep my progress'))}${btn('erase', '', T('Erase everything'), 'plain')}`;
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

const dueAlone = () => Memory.due().slice(0, Memory.MOST), lineOf = id => [sexOf(whoSays(id)), W[id].th];
/* Review: words from earlier lessons that are due, hear one and tap its picture. The first step of a lesson,
   or alone from the list. Every answer is saved at once, so it can be left at any time. */
function reviewAlone() { hush(); shown = lines = null; here = 'review'; alone = true; drawRoad(); announce(T('Review')); scrollTo(0, 0); review(); }
function review(tapped) {
  const ids = alone ? dueAlone() : dueHere();
  if (!ids.length) { tapped ? nothing() : pass(); return; }
  const queue = [...ids], missed = [], known = Object.keys(S.words);
  function show(i) {
    if (i >= queue.length) { alone ? end() : complete(); return; }
    bar(i / queue.length);
    const id = queue[i], again = missed.includes(id);
    // Pictures from the same lesson are the most useful wrong answers.
    const others = shuffle(known.filter(x => x !== id)).sort((a, b) => (home(b) === home(id)) - (home(a) === home(id))).slice(0, 3);
    pick(id, shuffle([id, ...others]), { told: ok => again || Memory.answer(id, ok) }, ok => {
      if (ok === false && !again) { missed.push(id); queue.splice(Math.min(i + 4, queue.length), 0, id); }
      show(i + 1);
    });
  }
  function end() {
    bar(1); guide('');
    const left = Memory.due().length;
    stage.innerHTML = `<div class="lead col"><h2>${missed.length ? T('Review done. Hear these once more.') : T('Review done.')}</h2></div>
    <div class="grid small">${missed.slice(0, 9).map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div>
    <div class="end">${left ? btn('more', 'again', T('Review {{count}} more', { count: Math.min(left, Memory.MOST) }), 'plain') : ''}${btn('all', '', T('All lessons'))}</div>`;
    stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => word(b.dataset.id); });
    on('all', list); if (left) loadThen('more', dueAlone().map(lineOf), reviewAlone);
  }
  Sound.load(ids.map(lineOf));
  show(0);
}
/* The dot of the review was tapped, but no word is due. Words are never asked before their time. */
function nothing() {
  const day = Memory.next();
  bar(1);
  stage.innerHTML = `<div class="scene">${place(person(LESSON.right, { x: 276, y: 268, s: 1.15, flip: true }) + person(LESSON.left, { x: 116, y: 268, s: 1.15 }))}</div>
  <div class="lead col"><h2>${T('Nothing to review now')}</h2>${day > Memory.dayOf() ? `<p>${nextReview(day)}</p>` : ''}</div>${dock('', { sound: false, steps: true })}`;
  nav({ next: pass, again: () => {} }); ready(true);
}
/* A button that starts a step. It can be tapped once the sound of the step is there. what = the step, or the lines themselves.
   now = it goes on by itself then. Without sound and without a Thai voice on the device it offers to try again. */
function loadThen(id, what, f, now) {
  const b = $('#' + id), label = b.innerHTML, all = Array.isArray(what) ? what : stepLines(what);
  let part = 0;
  const fill = () => b.style.setProperty('--part', Math.floor(part * 100) + '%');
  b.disabled = true; b.setAttribute('aria-busy', 'true');
  // Sound that is there at once needs no sign. Otherwise the button fills from left to right with what has been loaded.
  const slow = setTimeout(() => { b.classList.add('loading'); fill(); b.innerHTML = `${label}<span class="fill" aria-hidden="true">${label}</span>`; }, 300);
  Sound.load(all, x => { part = x; fill(); }).then(async there => {
    clearTimeout(slow);
    if (there && b.classList.contains('loading')) { part = 1; fill(); await new Promise(r => setTimeout(r, 250)); } // it is seen to be full
    b.classList.remove('loading'); b.innerHTML = label; b.disabled = false; b.removeAttribute('aria-busy');
    if (!b.isConnected) return;
    if (!there && !Sound.hasVoice()) {
      b.insertAdjacentHTML('beforebegin', `<p class="note" role="alert">${T('The sound could not be loaded. Please check your connection.')}</p>`); b.textContent = T('Try again');
      b.onclick = () => { b.previousElementSibling.remove(); b.innerHTML = label; loadThen(id, what, f, now); };
      return;
    }
    if (now) f(); else Sound.load(stepLines());
  });
  b.onclick = f;
}

/* Start */
function start() {
  const from = openAt(), first = stepsOf(LESSON)[0], fromBefore = from || first !== 'review' ? 0 : dueHere().length;
  const isNew = !LESSONS.some(l => l !== LESSON && S.lessons[l.id]?.done.length); // how it works is said until a step of another lesson is done
  stage.innerHTML = `<div class="start"><div class="scene">${place(person(LESSON.right, { x: 270, y: 268, s: 1.15, pose: 'wai' }) + person(LESSON.left, { x: 128, y: 268, s: 1.15, pose: 'wai' }))}</div>
  <div class="intro col"><h1>${T(LESSON.title)}</h1>${isNew ? `<p>${T('You will hear only Thai. The pictures show what it means. EN adds the English, abc the Thai in our letters. Tap a dot at the top to jump ahead.')}</p>` : ''}
  ${btn('begin', 'play', from ? T('Continue the lesson') : T('Start the lesson'))}
  ${fromBefore ? `<p>${T('It begins with {{count}} words from before.', { count: fromBefore })} <button class="all" id="skip">${T('Skip them')}</button></p>` : ''}</div></div>`;
  loadThen('begin', from ? from[0] : first, () => { if (!from) P.missed = []; go(...(from || [first])); });
  on('skip', e => { P.missed = []; e.currentTarget.parentNode.remove(); loadThen('begin', 'part1', () => { here = 'review'; pass(); }, true); });
}

/* The dialog, heard line by line: each Next says one, the voice button says it again. Nothing runs by itself. */
const begin = () => T('Tap Next to begin'), goOn = () => T('Tap Next');
function tell(all, draw, at, end) {
  let slow = false, n = Math.min(at || 0, all.length - 1) - 1, run = 0; // n = the line said last
  stage.innerHTML = `<div class="scene" id="pic">${draw(all[n + 1])}</div>${row()}${caption}${dock(key('slow', 'slow', T('Slower')), { steps: true })}`;
  const picture = $('#pic');
  texts(all); bar((n + 1) / all.length); keep(n + 1);
  async function play(i) {
    const l = all[n = i], me = ++run;
    bar(n / all.length); keep(n); guide(T('Listen')); ready(false);
    await voice(l.th, l.who, { rate: slow ? .68 : .8, started: () => { picture.innerHTML = draw(l, true); mean(l); showRow(l); slide(Sound.length(l.th, sexOf(l.who)) * (slow ? .8 / .68 : 1)); } });
    if (me !== run || !picture.isConnected) return; // something newer took over
    picture.innerHTML = draw(l); cue('idle'); guide(goOn()); ready(true);
  }
  const settle = () => { run++; picture.innerHTML = draw(all[Math.max(n, 0)]); guide(goOn()); ready(true); };
  nav({ next: () => n + 1 < all.length ? play(n + 1) : end(), again: () => play(Math.max(n, 0)), settle });
  taps(() => { settle(); return 'idle'; });
  on('slow', e => { slow = !slow; e.currentTarget.setAttribute('aria-pressed', slow); if (n >= 0) { hush(); play(n); } });
  cue(); guide(begin()); ready(true);
}

/* Before the role play: whose part to play. */
function choose(then) {
  const { m, f } = LESSON.learner, face = who => `${pic(who)}<span>${W[who].en}</span>`;
  const title = T('Who do you want to play?'); guide(title);
  stage.innerHTML = `<div class="work"><div class="who" role="group" aria-label="${title}"><button data-s="m">${face(m.who)}</button><button data-s="f">${face(f.who)}</button></div></div>`;
  stage.querySelectorAll('[data-s]').forEach(b => { b.onclick = () => { hush(); S.speaker = b.dataset.s; save(); then(); }; });
}

/* Dialog: only listening. By now its words are known. It is the learner's own dialog: first heard, then played. */
function listen(at) {
  if (at === null) { choose(() => listen(0)); return; }
  const me = S.speaker, left = LESSON.learner[me].who, { partner: right, guest } = LESSON;
  const lines = LESSON.scene.flatMap(s => [{ ...s, who: right }, { pose: 'self', ...s[me], who: left }].map(l => ({ ...l, guest: !!s.show })));
  const asked = (i = 0) => questions('about', i, lines.length);
  if (at >= lines.length) { asked(at - lines.length); return; }
  tell(lines, (l, talking) => {
    const three = l?.guest, says = who => talking && l.who === who;
    const one = (who, at) => person(who, { y: 268, s: 1.15, pose: says(who) ? l.pose : idle(who), mouth: says(who) ? 'talk' : 'smile', ...at });
    return place((three ? person(guest, { x: 344, y: 282, s: .92 }) : '') +
      one(right, { x: three ? 236 : 276, flip: true }) + one(left, { x: three ? 88 : 116 }), true) +
      (talking ? sounds(l.who === left ? (three ? 134 : 162) : (three ? 190 : 230), 218, l.who === right) : '');
  }, at, () => asked());
}

/* A part of the lesson: 2-3 words. All of them are heard, then tapped in mixed order with an older one among them,
   then each is said. They go straight into a sentence that is built and said. */
// The older word that is tapped along with the new ones: from this lesson, one that was missed first; in its first part from the lesson before.
function older(n) {
  const pair = (LESSON.tones || []).map(t => t.id), before = LESSON.groups.slice(0, n).flat(), last = LESSONS[LESSONS.indexOf(LESSON) - 1];
  const pick = ids => shuffle(ids.filter(id => !pair.includes(id))).sort((a, b) => P.missed.includes(b) - P.missed.includes(a)).slice(0, 1);
  return n ? pick(before) : fromLast[LESSON.id] ??= pick(last?.groups.flat() || []); // chosen once, so that its sound can be loaded
}
const fromLast = {};
function part(n, at) {
  const set = LESSON.groups[n], before = LESSON.groups.slice(0, n).flat(), known = [...before, ...set];
  const sentences = LESSON.flow[n].flatMap(x => x.m ? ['m', 'f'].map(k => ({ ...x[k], who: LESSON.learner[k].who })) : [x]);
  const melody = Object.fromEntries((LESSON.tones || []).map(t => [t.id, t.melody])), pair = Object.keys(melody);
  const fresh = () => {
    const tones = pair.every(id => known.includes(id)) && pair.some(id => set.includes(id)) ? shuffle(pair) : [];
    return [...set.map(id => ['hear', id]), ...mixed(tones, older(n)), ...set.map(id => ['say', id]), ...sentences.map((x, i) => ['build', i])];
  };
  // What to tap: never in the order it was heard, nor beginning with the word heard last.
  function mixed(tones, older) {
    for (let tries = 0; ; tries++) {
      const taps = shuffle([...set.filter(id => !tones.includes(id)), ...older]).map(id => ['tap', id]);
      const all = shuffle([taps, tones.map(id => ['tone', id])]).flat(), own = all.map(x => x[1]).filter(id => set.includes(id));
      if (tries > 50 || own.join() !== set.join() && all[0][1] !== set.at(-1)) return all;
    }
  }
  // A place kept from before this part was changed doesn't fit any more: then it starts again.
  const fits = at?.list?.every(([kind, x]) => kind === 'build' ? sentences[x] : kind === 'tap' ? home(x) : kind === 'tone' ? pair.includes(x) : set.includes(x)) && set.every(id => at.list.some(([, x]) => x === id));
  const list = fits ? at.list : fresh();
  // Up to four pictures to choose from, those of this part first.
  const pool = [...new Set([...known, ...list.filter(x => x[0] === 'tap').map(x => x[1])])];
  const few = id => shuffle([id, ...shuffle(pool.filter(x => x !== id)).sort((a, b) => set.includes(b) - set.includes(a)).slice(0, 3)]);
  function show(i) {
    if (i >= list.length) { complete(); return; }
    bar(i / list.length); keep({ i, list });
    const [kind, x] = list[i], step = { next: () => show(i + 1), done: () => { guide(T('Done'), true); bar((i + 1) / list.length); } };
    if (kind === 'hear') hear(x, step); else if (kind === 'say') say(x, step); else if (kind === 'build') sentence(sentences[x], step);
    else ask(x, kind === 'tone', i, step);
  }
  const view = (id, side) => { stage.innerHTML = `<div class="work"><div class="big">${pic(id)}</div>${caption}</div>${dock(side)}`; mean(W[id]); };
  function hear(id, { next }) {
    const it = { th: W[id].th, who: whoSays(id) }, acts = LESSON.intros?.[id] || [];
    view(id);
    const big = $('.big'), scene = (a, still) => { big.innerHTML = duo(still ? { ...a, who: '', react: 'smile', ask: false } : a, LESSON.left, LESSON.right); mean(a); };
    const play = async fresh => {
      guide(T('Listen'));
      if (acts.length) {
        if (fresh) { scene(acts[0], true); if (!await after(QUIET)) return; }
        for (const a of acts) if (!await voice(a.th, a.who, { then: 'listen', started: () => scene(a) }) || !await after(900)) return;
      }
      big.innerHTML = pic(id); mean(W[id]);
      if ((fresh || acts.length) && !await after(QUIET)) return;
      if (await voice(it.th, it.who, { then: 'listen' }) && await after(SINK)) next();
    };
    nav({ next, again: () => play() });
    play(true);
  }
  function say(id, { next, done }) {
    const it = { th: W[id].th, who: whoSays(id) };
    view(id, mic ? key('rec', 'mic', T('Record')) : '');
    const play = async fresh => {
      repeat(); phase(0, 0);
      if (fresh && !await after(QUIET)) return;
      if (await turns(it, done)) next();
    };
    nav({ next, again: () => $('#rec.used') ? say(id, { next, done }) : play() }); // after a recording it can be recorded again
    on('rec', () => { setPaused(false); repeat(); recordMe(it, then => voice(it.th, it.who, { then })); });
    play(true);
  }
  function ask(id, tone, i, { next }) {
    const more = { told: ok => ok || miss(id), ...(tone && { tile: x => pic(x) + contour(melody[x]), who: LESSON.partner }) };
    pick(id, tone ? pair : few(id), more, ok => {
      if (ok === false) { list.splice(Math.min(i + 3, list.findIndex(x => x[0] === 'say')), 0, [tone ? 'tone' : 'tap', id]); }
      next();
    });
  }
  function sentence(s, { next, done }) {
    buildOne(s, offer([s], known, 6), { next, full: async (say, fresh) => {
      repeat(); phase(0, 0);
      if (fresh && !await after(QUIET)) return;
      if (await turns(s, done)) next();
    } });
  }
  show(fits ? Math.min(at.i || 0, list.length - 1) : 0);
}

/* Hear one, tap its picture. told gets the answer at once, done when it goes on: true, false, or null when skipped.
   A right answer moves on by itself. A wrong one stays until Next. */
function pick(id, ids, { tile = pic, who = whoSays(id), told }, done) {
  let answer = null, asked = false; // nothing can be tapped before the question was asked
  guide(T('Tap the picture you hear'));
  stage.innerHTML = `<div class="work"><div class="grid pick">${ids.map(x => `<button class="tile ${tile === pic ? '' : 'tone'}" data-id="${x}" aria-label="${W[x].look}">${tile(x)}</button>`).join('')}</div>${caption}</div>${dock()}`;
  mean(W[id]);
  // Heard once more after the right tap, it goes on afterwards.
  const say = async () => { asked = true; if (await voice(W[id].th, who, { then: 'idle' }) && answer) done(true); };
  nav({ next: () => done(answer), wait: true, again: say, resume: () => answer ? done(true) : say() });
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = async () => {
    if (answer !== null || !asked) return;
    setPaused(false); hush();
    answer = b.dataset.id === id; told(answer);
    Sound.chime(answer);
    if (!answer) b.classList.add('wrong');
    stage.querySelector(`.tile[data-id="${id}"]`).classList.add('right');
    announce(answer ? T('Right') : T('It was: {{word}}', { word: W[id].en }));
    if (answer) { cue('idle'); hold(false); if (await after(1000)) done(true); }
    else { ready(true); guide(T('This is the right one. Tap Next.')); if (await after(CHIME)) say(); }
  }; });
  first(say);
}
/* The first sound of a question. */
function first(say) {
  hold(true);
  after(QUIET).then(ok => ok && say());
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
    $('#meaning').hidden = false; $('#meaning').textContent = T('No microphone here. Just say it aloud.');
    return;
  }
  b.disabled = false;
  if (old() || me !== turn) { Sound.stopRecording(); return; }
  cue('say'); phase(1); waits = true; runs(true); // the recording has a Stop of its own
  b.classList.add('used', 'live'); face('stop', T('Stop')); guide(T('Say it, then tap Stop'));
  const compare = async () => {
    repeat(); phase(2); ready(false); waits = false;
    if (!await say('say') || old()) return;
    const now = turn; runs(true); await Sound.playRecording();
    if (!old() && now === turn) { cue('idle'); ready(true); runs(false); guide(goOn()); }
  };
  b.onclick = async () => {
    b.onclick = null;
    await Sound.stopRecording(); if (old()) return;
    b.classList.remove('live'); face('compare', T('Compare'));
    b.onclick = () => { setPaused(false); hush(); compare(); };
    compare();
  };
}

/* Variations: a sentence is heard and put in order, then it comes again slightly changed. All sentences of a set have the same
   pictures to choose from, in the same places, so that only listening tells what has changed. Each Next says one, as in the dialog. */
function vary(at) {
  const all = LESSON.vary.flatMap(set => { const tiles = offer(set, LESSON.groups.flat(), 8); return set.map(s => ({ s, tiles })); });
  function show(i, first) {
    if (i >= all.length) { complete(); return; }
    const { s, tiles } = all[i];
    bar(i / all.length); keep(i);
    buildOne(s, tiles, { steps: true, soon: !first, next: () => show(i + 1), full: (say, fresh) => { if (fresh) { bar((i + 1) / all.length); guide(goOn()); cue('idle'); ready(true); } else say(); } });
  }
  show(Math.min(at || 0, all.length - 1), true);
}

/* The pictures to choose from: the words of these sentences, filled up with other known ones. */
function offer(sentences, words, size) {
  const own = [...new Set(sentences.flatMap(s => s.parts))];
  return shuffle([...own, ...shuffle(words.filter(x => !own.includes(x) && !LESSON.notAsExtra.includes(x))).slice(0, Math.max(0, size - own.length))]);
}
/* Hear a sentence, tap its pictures in order. Full is called when it is complete, and again when it is replayed.
   steps = it waits for Next, as in the dialogs. soon = it is said at once. */
function buildOne(s, tiles, { next, full, steps, soon }) {
  let at = 0, wrong = 0, asked = false;
  guide(T('Tap the pictures in the order you hear'));
  stage.innerHTML = `<div class="work"><div class="slots">${s.parts.map(() => '<div class="slot"></div>').join('')}</div>${caption}
  <div class="grid small${tiles.length > 6 ? ' four' : ''}">${tiles.map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].look}">${pic(x)}</button>`).join('')}</div></div>${dock('', { steps })}`;
  mean(s);
  const done = () => at === s.parts.length;
  const say = () => { asked = true; return voice(s.th, s.who); };
  const again = () => done() ? full(say) : say();
  nav({ next, again, wait: true });
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => {
    if (steps && !asked && !running) again(); // it was cut off before it began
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
      stage.querySelector('.grid').classList.add('gone'); // the pictures to choose from have done their job
      after(CHIME).then(ok => ok && full(say, true));
    }
  }; });
  soon ? again() : first(again);
}

/* Your turn */
function talk(at) {
  const all = LESSON.scene;
  function show(i, first) {
    if (i >= all.length) { questions('own', i - all.length, all.length); return; }
    bar(i / all.length); keep(i);
    exchange('play', all[i], all[i][S.speaker], first, () => show(i + 1));
  }
  show(at || 0, true);
}
/* The questions of a lesson: about the dialog, and about the learner's own life. before = how many items the step has before them. */
const ASKS = { play: begin, about: () => T('A question about the dialog'), own: () => T('A question about you') };
function questions(kind, i, before, first = true) {
  const all = LESSON.questions[kind];
  if (i >= all.length) { complete(); return; }
  const s = all[i][S.speaker];
  bar((before + i) / (before + all.length)); keep(before + i);
  exchange(kind, { ...s, show: all[i].show }, s.answer, first, () => questions(kind, i + 1, before, false));
}
/* Somebody speaks, the learner answers aloud, then hears the right answer. Each Next is one step; nothing runs by itself. kind:
   play   the learner's line in the dialog. The pictures of the answer help with what to say.
   about  a question about the dialog. The pictures of the answer only come together with the right answer.
   own    a question about the learner's own life. There is no right answer; Example says how somebody else answers.
   first  the screen waits before the first line; after that, Next already asks for the next one. */
function exchange(kind, s, mine, first, next) {
  const host = s.who || LESSON.partner, self = LESSON.learner[S.speaker].who, own = kind === 'own';
  const draw = talking => place((s.show ? person(s.show, { x: 330, y: 280, s: .95 }) : '') +
    person(host, { x: s.show ? 122 : 200, y: 262, s: 1.3, pose: talking || s.show ? s.pose : idle(host), mouth: talking ? 'talk' : 'smile' })) + (talking ? sounds(s.show ? 176 : 254, 206) : '');
  stage.innerHTML = `<div class="scene" id="pic">${draw()}</div>${row()}${caption}${dock(own ? key('answer', 'talk', T('Example'), true) : '', { steps: true })}`;
  const picture = $('#pic'), show = l => { mean(l); showRow(l); };
  let now = 'begin', run = 0;
  // Says one line. Reports false if something newer took over.
  async function say(l, who, text) {
    const me = ++run, asks = l === s;
    guide(text); ready(false); show(l);
    await voice(l.th, who, { started: () => { if (asks) picture.innerHTML = draw(true); slide(Sound.length(l.th, sexOf(who))); } });
    if (me !== run || !picture.isConnected) return false;
    if (asks) picture.innerHTML = draw();
    return true;
  }
  const example = yes => $('#answer')?.classList.toggle('off', !yes); // there once the question was heard
  async function ask() { now = 'ask'; example(false); if (await say(s, host, T('Listen'))) answer(); }
  function answer() {
    now = 'answer'; run++; example(true);
    picture.innerHTML = draw(); cue('say'); guide(T('Answer aloud, then tap Next')); ready(true);
    if (kind === 'play') { show(mine); slide(2 * Sound.length(mine.th, sexOf(self)), 3000); } else show(s);
  }
  async function compare() { now = 'compare'; if (await say(mine, self, T('Compare'))) { now = 'done'; cue('idle'); guide(goOn()); ready(true); } }
  const onward = { begin: ask, ask: answer, answer: own ? next : compare, compare: next, done: next };
  const settle = () => { if (now === 'compare') now = 'done'; run++; picture.innerHTML = draw(); guide(goOn()); ready(true); };
  nav({ next: () => onward[now](), again: () => now === 'compare' || now === 'done' ? compare() : ask(), settle });
  taps(() => { if (now === 'answer') return 'say'; settle(); return 'idle'; });
  on('answer', async () => { hush(); now = 'ask'; if (await say(mine, self, T('Listen'))) answer(); });
  texts([...LESSON.scene.flatMap(x => [x, x[S.speaker]]), ...Object.values(LESSON.questions).flat().flatMap(q => [q[S.speaker], q[S.speaker].answer])]);
  if (first) { cue(); guide(ASKS[kind]()); ready(true); } else ask();
}

/* Finish */
function finish() {
  bar(1);
  const again = P.missed.slice(0, 6), next = LESSONS[LESSONS.indexOf(LESSON) + 1], left = toDo(LESSON).filter(s => !S.lessons[LESSON.id].done.includes(s));
  stage.innerHTML = `<div class="scene">${place(person(LESSON.guest, { x: 330, y: 280, s: .95, mouth: 'happy' }) + person(LESSON.right, { x: 212, y: 268, s: 1.1, pose: 'wai', mouth: 'happy' }) + person(LESSON.left, { x: 90, y: 268, s: 1.1, pose: 'wai', mouth: 'happy' }))}</div>
  <div class="lead col"><h2>${left.length ? T('Almost done.') : T('Lesson done.')} ${again.length ? T('Hear these once more.') : ''}</h2>${left.length ? `<p>${T('Still open: {{steps}}. Tap a dot at the top.', { steps: Lang.list(left.map(s => nameOf(s).replace(' ', '&nbsp;'))) })}</p>` : ''}
  </div><div class="grid small">${again.map(x => `<button class="tile" data-id="${x}" aria-label="${W[x].en}">${pic(x)}</button>`).join('')}</div>
  <div class="end">${next ? btn('more', 'play', T('Next lesson')) : ''}${btn('all', '', T('All lessons'), next ? 'plain' : '')}</div>`;
  stage.querySelectorAll('.tile').forEach(b => { b.onclick = () => word(b.dataset.id); });
  on('all', list); on('more', () => open(next)); calm();
}

Lang.use(S.lang).then(inLanguage);
}
