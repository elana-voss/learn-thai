// Lesson files and recordings: complete, consistent, and only words the learner knows by then.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { z } from 'zod';
import { lines, read } from '../tools/record.mjs';

const data = read(), { WORDS, NAMES, COURSE, LESSONS } = data, ALL = { ...WORDS, ...NAMES };
const art = readFileSync('art.js', 'utf8');
const { PICS, PLACES, MELODY, ARMS, THINGS, PEOPLE } = new Function(art + '\nreturn { PICS, PLACES, MELODY, ARMS, THINGS, PEOPLE };')();
const thai = z.string().regex(/^[\u0E00-\u0E7F ]+$/);
const line = { th: thai, en: z.string().min(1), parts: z.array(z.string()).min(1) };
const Spoken = z.object({ ...line, who: z.string() }).passthrough();
const Thing = z.tuple([z.string(), z.number(), z.number()]);
const Scene = z.object({
  place: z.string(), things: z.array(Thing).optional(),
  people: z.array(z.object({ who: z.string(), x: z.number(), flip: z.boolean().optional(), mouth: z.string().optional(), pose: z.string().optional(), red: z.boolean().optional() }).strict()).min(1),
  lines: z.array(z.object({ ...line, who: z.string(), pose: z.string().optional(), off: z.boolean().optional(), add: z.array(Thing).optional(), faces: z.record(z.string(), z.string()).optional(), poses: z.record(z.string(), z.string()).optional() }).strict()).min(1)
}).strict();
const Asked = z.object({ ...line, who: z.string(), pose: z.string().optional(), answer: z.object(line).strict() }).strict(), Ask = z.object({ show: z.string().optional(), m: Asked, f: Asked }).strict();
const Lesson = z.object({
  id: z.string().regex(/^lesson\d+$/), topic: z.enum(COURSE), title: z.string().min(1).max(60), place: z.string(), left: z.string(), right: z.string(), guest: z.string(), partner: z.string(),
  cast: z.record(z.string(), z.object({ voice: z.enum(['m', 'f']) })),
  learner: z.object({ m: z.object({ who: z.string(), hello: thai }), f: z.object({ who: z.string(), hello: thai }) }),
  groups: z.array(z.array(z.string()).min(2).max(5)).min(1), // the rule for the size is in METHOD.md
  intros: z.record(z.string(), z.array(Spoken)).optional(),
  dialogue: z.array(Spoken).min(1).optional(), sentences: z.array(Spoken).min(1).optional(),
  flow: z.array(z.array(z.union([Spoken, z.object({ m: z.object(line), f: z.object(line) }).strict()])).min(1)).optional(),
  build: z.array(z.object({ ...line, who: z.string(), parts: z.array(z.string()).min(2).max(4) })).min(1).optional(),
  tones: z.array(z.object({ id: z.string(), melody: z.string() })).min(2), notAsExtra: z.array(z.string()),
  things: z.array(Thing).optional(), story: z.array(Scene).optional(),
  scene: z.array(z.object({ ...line, m: z.object(line), f: z.object(line) }).passthrough()).min(1),
  questions: z.object({ about: z.array(Ask).min(1).max(2), own: z.array(Ask).length(1) }).strict().optional()
}).strict();

test('every word is complete and has a picture', () => {
  for (const [id, w] of Object.entries(ALL)) {
    assert.match(id, /^[a-z0-9-]+$/);
    assert.ok(thai.safeParse(w.th).success && w.en && w.look, id);
    if (id !== 'mali') assert.ok(PICS[id], `${id} has no picture`);
    if (WORDS[id]) assert.notEqual(w.look.toLowerCase(), w.en.toLowerCase(), `${id}: the description gives the meaning away`);
  }
});

const known = new Set(Object.keys(NAMES)), taught = new Map(), seen = new Set();
for (const l of LESSONS) {
  const taughtBefore = [...known], own = l.groups.flat(); own.forEach(id => known.add(id));
  const knownNow = new Set(known);
  const story = (l.story || []).flatMap(s => s.lines), flow = (l.flow || []).map(p => p.flatMap(s => s.m ? [s.m, s.f] : [s])), spoken = [...story, ...flow.flat(), ...(l.dialogue || []), ...(l.sentences || []), ...(l.build || []), ...l.scene, ...l.scene.flatMap(s => [s.m, s.f]), ...Object.values(l.questions || {}).flat().flatMap(q => [q.m, q.f, q.m.answer, q.f.answer]), ...Object.values(l.intros || {}).flat()];
  test(`${l.id}: file is valid`, () => {
    Lesson.parse(l);
    assert.ok(!seen.has(l.id)); seen.add(l.id);
    assert.ok(PLACES[l.place]);
    for (const w of Object.keys(l.cast)) assert.ok(PEOPLE[w], w);
    const things = [...(l.things || []), ...(l.story || []).flatMap(s => [...(s.things || []), ...s.lines.flatMap(x => x.add || [])])];
    for (const [t] of things) assert.ok(THINGS[t], t);
    for (const s of l.story || []) {
      const here = s.people.map(p => p.who);
      assert.ok(PLACES[s.place], s.place);
      for (const x of s.lines) for (const w of [...(x.off ? [] : [x.who]), ...Object.keys(x.faces || {}), ...Object.keys(x.poses || {})]) assert.ok(here.includes(w), `${x.th}: ${w} is not in the picture`);
    }
    for (const x of spoken) assert.ok(!x.pose || ARMS[x.pose], x.pose);
    for (const t of l.tones) assert.ok(MELODY[t.melody] && knownNow.has(t.id));
    for (const w of [l.left, l.right, l.guest, l.partner, l.learner.m.who, l.learner.f.who]) assert.ok(l.cast[w], w);
  });
  test(`${l.id}: 15 to 18 new words, none taught before`, () => {
    assert.ok(own.length >= 15 && own.length <= 18, `${own.length} words`);
    for (const id of own) { assert.ok(WORDS[id], id); assert.ok(!taught.has(id), `${id} was taught in ${taught.get(id)}`); taught.set(id, l.id); }
  });
  test(`${l.id}: every line says exactly its words, and only known ones`, () => {
    for (const s of spoken) {
      for (const p of s.parts) assert.ok(knownNow.has(p), `${s.th}: ${p} is not known yet`);
      const say = new RegExp('^' + s.parts.map(p => `(${[ALL[p].th, ...(ALL[p].forms || [])].join('|')})`).join('') + '$');
      assert.match(s.th.replaceAll(' ', ''), say, s.parts.join(' '));
    }
  });
  if (l.flow) test(`${l.id}: each part has 2 or 3 new words and a sentence made only of words known by then`, () => {
    assert.equal(l.flow.length, l.groups.length);
    const sofar = new Set([...Object.keys(NAMES), ...taughtBefore]);
    l.groups.forEach((g, i) => {
      g.forEach(id => sofar.add(id));
      for (const s of flow[i]) {
        for (const p of s.parts) assert.ok(sofar.has(p), `part ${i + 1}: ${p} is not known yet`);
        assert.ok(s.parts.length >= 2 && s.parts.length <= 4 && new Set(s.parts).size === s.parts.length, s.th);
        assert.ok(s.parts.some(p => g.includes(p)), `part ${i + 1}: ${s.th} uses no new word`);
      }
    });
    assert.ok(l.scene.length >= 2 && l.scene.length <= 3, 'the dialog has 4 to 6 lines');
  });
  test(`${l.id}: every new word is used, and no sentence comes twice`, () => {
    const used = new Set(spoken.flatMap(s => s.parts));
    assert.deepEqual(own.filter(id => !used.has(id)), []);
    const say = [...(l.sentences || []), ...(l.build || [])].map(s => s.th);
    assert.equal(new Set(say).size, say.length);
  });
}

// Blinking white dots on a phone: see "Drawing" in DESIGN.md.
test('pictures are plain shapes, and whatever moves only uses transform and opacity', () => {
  const tricks = /<(pattern|clipPath|mask|filter|linearGradient|radialGradient)|url\(#|opacity=/;
  assert.doesNotMatch(art.replace(/^\s*\/\/.*$/gm, ''), tricks);
  const css = readFileSync('style.css', 'utf8');
  for (const [, name, body] of css.matchAll(/@keyframes (\w+)\{((?:[^{}]*\{[^{}]*\})*)\}/g)) for (const [, prop] of body.matchAll(/([\w-]+):/g)) assert.ok(['transform', 'opacity'].includes(prop), `${name} moves ${prop}`);
});

test('every line is recorded', () => {
  const clips = new Function(readFileSync('audio/clips.js', 'utf8') + '\nreturn CLIPS;')();
  for (const id of lines(data).keys()) {
    assert.ok(clips[id], `${id} has no recording`);
    assert.ok(existsSync('audio/' + clips[id]) && statSync('audio/' + clips[id]).size > 2000, id);
  }
});

test('recordings are heard as what they should say', () => {
  const heard = JSON.parse(readFileSync('audio/heard.json', 'utf8'));
  const plain = s => s.replace(/[\s.,?!ๆ]/g, '').replaceAll('คะ', 'ค่ะ').replaceAll('มั้ย', 'ไหม').replaceAll('ชั้น', 'ฉัน');
  const distance = (a, b) => { let row = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next; } return row[b.length]; };
  // Heard as another word, but measured and found right. Also listed in COURSE.md.
  const measured = { 'เผ็ดครับ': 'เพชรครับ' }; // same sounds; the recording has the low tone it should have (130 Hz against 160)
  const off = [];
  for (const [file, h] of Object.entries(heard)) {
    const want = plain(h.said), got = plain(h.heard);
    if (measured[want] === got) continue;
    // A single syllable has too many sound-alikes to judge. Their tones are measured, see "Language" in PLAN.md.
    if (want.length < 8) { if (!got) off.push(`${file} ${h.said}: nothing heard`); continue; }
    if (distance(want, got) / want.length > .34) off.push(`${file} ${h.said}: heard "${h.heard}"`);
  }
  assert.deepEqual(off, []);
});
