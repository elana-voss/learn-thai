// The plan of both courses holds together, and the lessons follow it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plan } from '../tools/plan.mjs';
import { read } from '../tools/record.mjs';

const { lessons, byId, say } = plan(), { WORDS, LESSONS } = read(), id = p => p.split(':')[0];
const names = Object.keys(byId).filter(x => byId[x].name);

test('32 lessons, 15 to 18 new words each, no word taught twice', () => {
  assert.deepEqual(lessons.map(l => l.n), Array.from({ length: 32 }, (_, i) => i + 1));
  const seen = new Map(), thai = new Map();
  for (const l of lessons) {
    assert.ok(l.words.length >= 15 && l.words.length <= 18, `${l.n}: ${l.words.length} words`);
    for (const w of l.words) {
      assert.ok(!seen.has(w.id), `${w.id} is in ${seen.get(w.id)} and ${l.n}`); seen.set(w.id, l.n);
      const same = thai.get(w.th[0]); thai.set(w.th[0], w.id);
      if (same) assert.ok(['hair'].includes(w.id), `${w.id} sounds the same as ${same}`);
    }
  }
});
test('course 1: examples and returning words are known by then, and every new word has an example', () => {
  const known = new Set(names);
  for (const l of lessons.filter(x => x.course === 1)) {
    for (const p of (l.back || '').split(' ').filter(Boolean)) assert.ok(known.has(p), `${l.n}: ${p} can't come back yet`);
    l.words.forEach(w => known.add(w.id));
    const used = new Set(l.sentences.flatMap(s => s.parts.map(id)));
    for (const p of used) assert.ok(known.has(p), `${l.n}: ${p} is not known yet`);
    for (const s of l.sentences) assert.ok(!say(s.parts).includes('?'), s.en);
    if (l.n > 1) assert.deepEqual(l.words.map(w => w.id).filter(w => !used.has(w)), [], `lesson ${l.n}`);
  }
});
test('course 1: every word comes back within four lessons', () => {
  const uses = l => new Set([...l.sentences.flatMap(s => s.parts.map(id)), ...(l.back || '').split(' ')]);
  for (const l of lessons.filter(x => x.n < 16)) {
    const soon = lessons.filter(x => x.n > l.n && x.n <= l.n + 4).map(uses);
    // The last lessons have fewer chances: course 2 and the review bring those words back.
    if (l.n < 15) assert.deepEqual(l.words.map(w => w.id).filter(w => !soon.some(u => u.has(w))), [], `lesson ${l.n}`);
  }
});
test('the lessons built so far teach exactly the planned words, and bring the older ones back', () => {
  LESSONS.forEach((l, i) => {
    const p = lessons[i], own = l.groups.flat();
    assert.deepEqual([...own].sort(), p.words.map(w => w.id).sort(), l.id);
    assert.equal(l.title, p.title); assert.equal(l.topic, p.topic);
    for (const w of p.words) assert.deepEqual([WORDS[w.id].th, ...(WORDS[w.id].forms || [])], w.th, w.id);
    const spoken = JSON.stringify([l.dialogue, l.sentences, l.build, l.scene, l.story]);
    for (const b of (p.back || '').split(' ').filter(Boolean)) assert.ok(spoken.includes(`"${b}"`), `${l.id}: ${b} doesn't come back`);
  });
});
