// The word memory: single rules, then a simulated learner over all 16 lessons.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const src = readFileSync('lib/ts-fsrs.js', 'utf8') + '\n' + readFileSync('memory.js', 'utf8') + '\nreturn Memory;';
const fresh = () => { const M = new Function(src)(), store = {}; M.use(store, () => {}); return { M, store }; };
const D = 20000;

test('a new word is asked in the next lesson or on the next day, not at once', () => {
  const { M } = fresh(); M.teach(['a'], [], D);
  assert.deepEqual(M.due({ day: D }), []);
  assert.deepEqual(M.due({ day: D, lesson: true }), ['a']);
  assert.deepEqual(M.due({ day: D + 1 }), ['a']);
});
test('teaching a word twice changes nothing', () => {
  const { M, store } = fresh(); M.teach(['a'], [], D); M.answer('a', true, D + 1);
  const before = JSON.stringify(store); M.teach(['a'], ['a'], D + 2);
  assert.equal(JSON.stringify(store), before);
});
test('right answers push a word further and further away', () => {
  const { M, store } = fresh(); M.teach(['a'], [], D);
  let day = D + 1, gaps = [];
  for (let i = 0; i < 5; i++) { M.answer('a', true, day); gaps.push(store.a.due - day); day = store.a.due; }
  for (let i = 1; i < gaps.length; i++) assert.ok(gaps[i] > gaps[i - 1], gaps.join());
});
test('a wrong answer brings a word back sooner', () => {
  const { M, store } = fresh(); M.teach(['a', 'b'], [], D);
  for (const id of ['a', 'b']) { M.answer(id, true, D + 1); }
  const day = store.a.due; M.answer('a', true, day); M.answer('b', false, day);
  assert.ok(store.b.due < store.a.due);
});
test('only the first answer of a day counts', () => {
  const { M, store } = fresh(); M.teach(['a'], [], D); M.answer('a', false, D + 1);
  const due = store.a.due, card = JSON.stringify(store.a.card);
  M.answer('a', true, D + 1); M.answer('a', true, D + 1);
  assert.equal(store.a.due, due); assert.equal(JSON.stringify(store.a.card), card);
});
test('two lessons on one day: a missed word comes back, a known one does not', () => {
  const { M } = fresh(); M.teach(['a', 'b'], [], D); M.answer('a', true, D); M.answer('b', false, D);
  assert.deepEqual(M.due({ day: D, lesson: true }), ['b']);
  assert.deepEqual(M.due({ day: D }), []);
});
test('missed while building a sentence: asked in the next lesson, not graded', () => {
  const { M, store } = fresh(); M.teach(['a'], [], D); M.answer('a', true, D + 1);
  const due = store.a.due; M.miss('a'); M.miss('unknown');
  assert.equal(store.a.due, due);
  assert.deepEqual(M.due({ day: D + 1, lesson: true }), ['a']);
});
test('travelling west, where the date goes back, does not count twice or break anything', () => {
  const { M, store } = fresh(); M.teach(['a'], [], D); M.answer('a', true, D + 1);
  const due = store.a.due; M.answer('a', false, D);
  assert.equal(store.a.due, due);
});
test('after a break of a month, or of years, everything is due and still works', () => {
  for (const gap of [30, 1500]) {
    const { M, store } = fresh(); M.teach(['a', 'b'], [], D); M.answer('a', true, D + 1); M.answer('b', false, D + 1);
    assert.equal(M.due({ day: D + gap }).length, 2);
    M.answer('a', true, D + gap); assert.ok(store.a.due > D + gap);
  }
});
test('survives being saved and loaded', () => {
  const { M, store } = fresh(); M.teach(['a'], [], D); M.answer('a', true, D + 1);
  const again = new Function(src)(), copy = JSON.parse(JSON.stringify(store)); again.use(copy, () => {});
  const day = store.a.due; M.answer('a', true, day); again.answer('a', true, day);
  assert.deepEqual(copy, JSON.parse(JSON.stringify(store)));
});
test('a day is a calendar day, whatever the hour or season', () => {
  const { M } = fresh(), at = (...a) => M.dayOf(new Date(...a));
  assert.equal(at(2027, 2, 28, 0, 1), at(2027, 2, 28, 23, 59));
  for (const m of [2, 9]) for (let d = 20; d < 31; d++) assert.equal(at(2027, m, d + 1) - at(2027, m, d), 1);
});

// A learner who does 16 lessons, 3 or 4 a week, and remembers as FSRS expects.
// A word never asked before is known 7 times in 10.
function course(freeDays) {
  let seed = 11; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { M, store } = fresh(), lessons = [0, 2, 4, 7, 9, 11, 14, 16, 18, 21, 23, 25, 28, 30, 32, 35], end = 35;
  let over = 0;
  const review = (day, lesson) => {
    const all = M.due({ day, lesson });
    over = Math.max(over, all.length - M.MOST);
    for (const id of all.slice(0, M.MOST)) M.answer(id, random() < (store[id].card ? M.chance(id, day) : 0.7), day);
  };
  for (let d = 0; d <= end + 7; d++) {
    const n = lessons.indexOf(d);
    if (n >= 0) { review(D + d, true); M.teach(Array.from({ length: 16 }, (_, i) => `w${n}-${i}`), [], D + d); }
    else if (freeDays || (d > end && (d - end) % 2 === 0)) review(D + d, false);
  }
  const ids = Object.keys(store);
  return { over, known: ids.reduce((s, id) => s + M.chance(id, D + end + 7), 0) / ids.length };
}
test('16 lessons with a short review on free days: no backlog, 85% known a week later', () => {
  const { over, known } = course(true);
  assert.ok(over <= 10, `${over} words too many`); assert.ok(known > 0.85, String(known));
});
test('16 lessons without any review on free days: still 75% known a week later', () => {
  const { known } = course(false); assert.ok(known > 0.75, String(known));
});
