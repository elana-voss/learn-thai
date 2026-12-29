// The plan of both courses holds together, and the lessons follow it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plan } from '../tools/plan.mjs';
import { read } from '../tools/record.mjs';

const { lessons, byId, say } = plan(), { WORDS, LESSONS } = read(), id = p => p.split(':')[0];
const names = Object.keys(byId).filter(x => byId[x].name);

test('32 lessons, 14 to 18 new words each, no word taught twice', () => {
  assert.deepEqual(lessons.map(l => l.n), Array.from({ length: 32 }, (_, i) => i + 1));
  const tiles = new Set(), seen = new Map(), thai = new Map(), twice = ['hair', 'face', 'trip', 'wear']; // sound like an earlier word: only asked inside a phrase
  for (const l of lessons) {
    assert.ok(l.words.length >= 14 && l.words.length <= 18, `${l.n}: ${l.words.length} words`);
    for (const w of l.words) {
      assert.ok(!seen.has(w.id), `${w.id} is in ${seen.get(w.id)} and ${l.n}`); seen.set(w.id, l.n);
      const same = thai.get(w.th[0]); thai.set(w.th[0], w.id);
      if (same) assert.ok(twice.includes(w.id), `${w.id} sounds the same as ${same}`);
    }
    for (const [w, text] of (l.tiles || '').split('; ').filter(Boolean).map(x => x.split('='))) {
      assert.ok(l.words.some(x => x.id === w), `${l.n}: ${w} is not a word of this lesson`);
      assert.ok(text && text.length <= 12 && !tiles.has(text), `${l.n}: tile "${text}" is too long or used twice`); tiles.add(text);
    }
    for (const w of (l.confusable || '').replace(/[();:,]/g, ' ').split(/ +/).filter(x => x && !/^\d+$/.test(x))) assert.ok(byId[w], `${l.n}: confusable ${w}`);
    assert.ok(l.dialog, `${l.n}: no dialog`);
  }
});
test('course 1: sentences, dialogs and questions only use words known by then, and every new word is used', () => {
  const known = new Set(names);
  for (const l of lessons.filter(x => x.course === 1)) {
    l.words.forEach(w => known.add(w.id));
    const all = [...l.sentences, ...l.lines, ...l.questions, ...l.questions.filter(q => q.answer).map(q => ({ parts: q.answer, en: q.en }))], used = new Set(all.flatMap(s => s.parts.map(id)));
    for (const p of used) assert.ok(known.has(p), `${l.n}: ${p} is not known yet`);
    for (const s of all) assert.ok(!say(s.parts).includes('?'), s.en);
    if (l.n > 1) assert.deepEqual(l.words.map(w => w.id).filter(w => !used.has(w)), [], `lesson ${l.n}`);
  }
});
test('course 1: every lesson ends with a dialog of six lines in turns, with questions about it and about oneself', () => {
  for (const l of lessons.filter(x => x.course === 1)) {
    assert.deepEqual(l.lines.map(x => x.who), ['partner', 'learner', 'partner', 'learner', 'partner', 'learner'], `lesson ${l.n}`);
    assert.ok(l.with && l.questions.some(q => q.own) && l.questions.some(q => q.answer), `lesson ${l.n}`);
  }
});
test('the lessons built so far teach exactly the planned words', () => {
  LESSONS.forEach((l, i) => {
    const p = lessons[i], own = l.groups.flat();
    assert.deepEqual([...own].sort(), p.words.map(w => w.id).sort(), l.id);
    assert.equal(l.title, p.title); assert.equal(l.topic, p.topic);
    const tiles = Object.fromEntries((p.tiles || '').split('; ').filter(Boolean).map(x => x.split('=')));
    for (const id of own) assert.equal(WORDS[id].tile, tiles[id], `${id}: word tile`);
    for (const w of p.words) assert.deepEqual([WORDS[w.id].th, ...Object.keys(WORDS[w.id].forms || {})], w.th, w.id);
  });
});
