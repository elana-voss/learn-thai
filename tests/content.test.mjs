// Lesson files and recordings: complete, consistent, and only words the learner knows by then.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { z } from 'zod';
import { missing, wrong } from '../tools/lang.mjs';
import { fileOf, lines, read } from '../tools/record.mjs';

const data = read(), { WORDS, NAMES, COURSE, LESSONS, OWN, VERSIONS } = data, every = { ...data, LESSONS: VERSIONS.flat().map(x => x[1]) }, ALL = { ...WORDS, ...NAMES };
const art = readFileSync('art.js', 'utf8');
const { PICS, PLACES, MELODY, ARMS, THINGS, PEOPLE } = new Function('OWN', art + readFileSync('flags.js', 'utf8') + '\nreturn { PICS, PLACES, MELODY, ARMS, THINGS, PEOPLE };')(OWN);
const thai = z.string().regex(/^[\u0E00-\u0E7F ]+$/);
const line = { th: thai, en: z.string().min(1), parts: z.array(z.string()).min(1) };
const Spoken = z.object({ ...line, who: z.string() }).passthrough();
const Thing = z.tuple([z.string(), z.number(), z.number()]).rest(z.number()), Who = z.object({ who: z.string() }).strict();
const Asked = z.object({ ...line, who: z.string(), pose: z.string().optional(), answer: z.object(line).strict() }).strict(), Ask = z.object({ show: z.string().optional(), m: Asked, f: Asked }).strict();
const Lesson = z.object({
  id: z.string().regex(/^lesson\d+$/), topic: z.enum(COURSE), title: z.string().min(1).max(60), place: z.string(), left: z.string(), right: z.string(), guest: z.string(), partner: z.string(),
  cast: z.record(z.string(), z.object({ voice: z.enum(['m', 'f']) })),
  learner: z.object({ m: Who, f: Who }).strict(),
  groups: z.array(z.array(z.string()).min(2).max(3)).min(1), // the rule for the size is in METHOD.md
  intros: z.record(z.string(), z.array(Spoken)).optional(),
  flow: z.array(z.array(z.union([Spoken, z.object({ m: z.object(line), f: z.object(line) }).strict()])).min(1)),
  vary: z.array(z.array(Spoken).min(5).max(6)).min(1).max(2),
  tones: z.array(z.object({ id: z.string(), melody: z.string() })).min(2).optional(), notAsExtra: z.array(z.string()),
  things: z.array(Thing).optional(),
  scene: z.array(z.object({ ...line, m: z.object(line), f: z.object(line) }).passthrough()).min(1),
  questions: z.object({ about: z.array(Ask).min(1).max(2), own: z.array(Ask).length(1) }).strict()
}).strict();

test('every word is also written in our letters, every syllable with at most one tone mark', () => {
  for (const [id, w] of Object.entries({ ...WORDS, ...NAMES })) for (const say of [w.say, ...Object.values(w.forms || {})]) {
    assert.match(say, /^[a-zàáâǎèéêěìíîǐòóôǒùúûǔ]+(-[a-zàáâǎèéêěìíîǐòóôǒùúûǔ]+)*$/, id);
    for (const part of say.split('-')) assert.ok((part.normalize('NFD').match(/[\u0300-\u036f]/g)?.length ?? 0) <= 1, `${id}: ${part}`);
  }
});

test('every word is complete and has a picture or a word tile', () => {
  for (const [id, w] of Object.entries(ALL)) {
    assert.match(id, /^[a-z0-9-]+$/);
    assert.ok(thai.safeParse(w.th).success && w.en && w.look, id);
    if (id !== 'mali') assert.ok(!!PICS[id] !== !!w.tile, `${id} needs either a picture or a word tile`);
    if (WORDS[id]) assert.notEqual(w.look.toLowerCase(), w.en.toLowerCase(), `${id}: the description gives the meaning away`);
  }
});

const known = new Set(Object.keys(NAMES)), taught = new Map(), seen = new Set();
for (const l of LESSONS) {
  const taughtBefore = [...known], own = l.groups.flat(); own.forEach(id => known.add(id));
  const knownNow = new Set(known);
  const flow = l.flow.map(p => p.flatMap(s => s.m ? [s.m, s.f] : [s])), spoken = [...flow.flat(), ...(l.vary || []).flat(), ...l.scene, ...l.scene.flatMap(s => [s.m, s.f]), ...Object.values(l.questions).flat().flatMap(q => [q.m, q.f, q.m.answer, q.f.answer]), ...Object.values(l.intros || {}).flat()];
  test(`${l.id}: file is valid`, () => {
    Lesson.parse(l);
    assert.ok(!seen.has(l.id)); seen.add(l.id);
    assert.ok(PLACES[l.place]);
    for (const w of Object.keys(l.cast)) assert.ok(PEOPLE[w], w);
    for (const [t] of l.things || []) assert.ok(THINGS[t], t);
    for (const x of spoken) assert.ok(!x.pose || ARMS[x.pose], x.pose);
    for (const t of l.tones || []) assert.ok(MELODY[t.melody] && knownNow.has(t.id));
    for (const w of [l.left, l.right, l.guest, l.partner, l.learner.m.who, l.learner.f.who]) assert.ok(l.cast[w], w);
  });
  test(`${l.id}: variations change one or two words at a time, three at most once in a set, keep at least one, and share eight pictures`, () => {
    for (const set of l.vary) {
      assert.ok(new Set(set.flatMap(s => s.parts)).size <= 8); assert.equal(new Set(set.map(s => s.th)).size, set.length); assert.equal(new Set(set.map(s => s.who)).size, 1);
      let large = 0, last = -1, same = 1;
      set.forEach((s, i) => {
        assert.ok(s.parts.length <= 5 && new Set(s.parts).size === s.parts.length && s.parts.every(p => knownNow.has(p)), s.en);
        if (i) { const a = set[i - 1].parts, n = Math.max(s.parts.filter(p => !a.includes(p)).length, a.filter(p => !s.parts.includes(p)).length); assert.ok(n <= 3, `${s.en} changes ${n} words`); /* 0: two words change places */ const spot = a.length === s.parts.length && n === 1 ? a.findIndex((p, k) => p !== s.parts[k]) : -1; same = spot >= 0 && spot === last ? same + 1 : 1; last = spot; assert.ok(same < 3, `${s.en}: the same place changes three times running`); large += n > 2; assert.ok(s.parts.some(p => a.includes(p) && !p.startsWith('polite')), `${s.en} keeps nothing`); }
      });
      assert.ok(large <= 1, 'three words change more than once');
    }
  });
  test(`${l.id}: 14 to 18 new words, none taught before`, () => {
    assert.ok(own.length >= 14 && own.length <= 18, `${own.length} words`);
    for (const id of own) { assert.ok(WORDS[id], id); assert.ok(!taught.has(id), `${id} was taught in ${taught.get(id)}`); taught.set(id, l.id); }
  });
  test(`${l.id}: every line says exactly its words, and only known ones`, () => {
    for (const s of spoken) {
      for (const p of s.parts) assert.ok(knownNow.has(p), `${s.th}: ${p} is not known yet`);
      const say = new RegExp('^' + s.parts.map(p => `(${[ALL[p].th, ...Object.keys(ALL[p].forms || {})].join('|')})`).join('') + '$');
      assert.match(s.th.replaceAll(' ', ''), say, s.parts.join(' '));
    }
  });
  test(`${l.id}: each part has 2 or 3 new words and a sentence made only of words known by then`, () => {
    assert.equal(l.flow.length, l.groups.length);
    const sofar = new Set([...Object.keys(NAMES), ...taughtBefore]);
    l.groups.forEach((g, i) => {
      g.forEach(id => sofar.add(id));
      for (const s of flow[i]) {
        for (const p of s.parts) assert.ok(sofar.has(p), `part ${i + 1}: ${p} is not known yet`);
        assert.ok(s.parts.length >= 2 && s.parts.length <= 5 && new Set(s.parts).size === s.parts.length, s.th);
        if (!VERSIONS[LESSONS.indexOf(l)][1] || s.en !== "I'm a teacher.") assert.ok(s.parts.some(p => g.includes(p)), `part ${i + 1}: ${s.th} uses no new word`); // with a job of one's own this sentence has one
      }
    });
    assert.equal(l.scene.length, 3, 'the dialog has six lines');
  });
  test(`${l.id}: every new word is used, and no sentence comes twice`, () => {
    const used = new Set(spoken.flatMap(s => s.parts));
    assert.deepEqual(own.filter(id => !used.has(id)), []);
    const say = flow.flat().map(s => s.th);
    assert.equal(new Set(say).size, say.length);
  });
}

test('every country and job fits into its lesson', () => {
  assert.deepEqual(VERSIONS.map((v, i) => v.length > 1 ? i + 1 : 0).filter(Boolean), [3, 26]);
  for (const [i, v] of VERSIONS.entries()) if (v.length > 1) for (const [id, l] of v) {
    const known = new Set([...Object.keys(NAMES), ...LESSONS.slice(0, i).flatMap(x => x.groups.flat()), ...l.groups.flat()]);
    Lesson.parse(l); assert.doesNotMatch(JSON.stringify(l), /[<>]|my-/, id);
    const check = x => { if (!x || typeof x !== 'object') return; if (x.parts) assert.ok(x.parts.every(p => known.has(p)), `${id}: ${x.en}`); Object.values(x).forEach(check); }; check(l);
    for (const s of l.flow.flat()) if (!s.m) assert.ok(s.parts.length <= 5, s.en);
  }
  const ids = Object.values(OWN).flatMap(k => Object.entries(k)); assert.equal(new Set(ids.map(x => x[0])).size, ids.length);
  for (const [id, o] of ids) assert.ok(o.is ? taught.has(o.is) : !taught.has(id) && o.th && o.say, id);
});

// Blinking white dots on a phone: see "Drawing" in DESIGN.md.
test('pictures are plain shapes, and whatever moves only uses transform and opacity', () => {
  const tricks = /<(pattern|clipPath|mask|filter|linearGradient|radialGradient)|url\(#|opacity=/;
  assert.doesNotMatch(art.replace(/^\s*\/\/.*$/gm, ''), tricks);
  const css = readFileSync('style.css', 'utf8');
  for (const [, name, body] of css.matchAll(/@keyframes (\w+)\{((?:[^{}]*\{[^{}]*\})*)\}/g)) for (const [, prop] of body.matchAll(/([\w-]+):/g)) assert.ok(['transform', 'opacity'].includes(prop), `${name} moves ${prop}`);
});

test('every line is recorded, and the app gets exactly this recording', () => {
  const clips = new Function(readFileSync('audio/clips.js', 'utf8') + '\nreturn CLIPS;')(), packs = {};
  for (const [id, line] of lines(every)) {
    const file = `audio/${fileOf(line)}.mp3`;
    assert.ok(existsSync(file) && statSync(file).size > 2000, `${id} has no recording`);
    assert.ok(clips[id], `${id}: run node tools/pack.mjs`);
    const [name, from, size] = clips[id], pack = packs[name] ??= readFileSync(`audio/packs/${name}.mp3`);
    assert.ok(readFileSync(file).equals(pack.subarray(from, from + size)), `${id}: run node tools/pack.mjs`);
  }
});

test('a line has a gap only between two sentences', () => {
  for (const { th } of lines(every).values()) for (const part of th.replaceAll('ๆ ', 'ๆ').split(' ').slice(0, -1)) assert.match(part, /(ครับ|ค่ะ|คะ|กาแฟ)$/, th);
});

test('every recording passed the check of tools/choose.py', () => {
  const heard = JSON.parse(readFileSync('audio/heard.json', 'utf8')), all = [...lines(every)].map(([id, line]) => [id, fileOf(line) + '.mp3']);
  for (const [id, file] of all) {
    assert.equal(heard[file]?.said, id.slice(2), id);
    assert.ok(heard[file].heard && heard[file].second, `${id}: not heard by both`);
  }
});

test('the app takes every sentence apart into exactly its words', () => {
  const app = readFileSync('app.js', 'utf8'), wordsOf = new Function('W', app.slice(app.indexOf('function wordsOf(x)'), app.indexOf('/* A sentence is put together')) + ';return wordsOf')(ALL);
  const check = x => {
    if (!x || typeof x !== 'object') return;
    if (x.th && x.parts) assert.equal(wordsOf(x).map(w => w.th).join(''), x.th.replaceAll(' ', ''), x.th);
    Object.values(x).forEach(check);
  };
  every.LESSONS.forEach(check);
});
test('sw.js saves the app as it is now, and everything that index.html loads', async () => {
  const { manifest } = await import('../tools/offline.mjs'), { manifestEntries } = await manifest(), sw = readFileSync('sw.js', 'utf8'), urls = new Set(manifestEntries.map(e => e.url));
  for (const e of manifestEntries) assert.ok(sw.includes(e.integrity) && sw.includes(`"${e.url}"`), `${e.url} has changed: npm run offline`);
  assert.equal(sw.match(/integrity:"sha256-/g).length, urls.size, 'npm run offline');
  for (const [, url] of readFileSync('index.html', 'utf8').matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(urls.has(url), `${url} is not saved`);
  for (const [, url] of readFileSync('style.css', 'utf8').matchAll(/url\(['"]?([^)'"]+)/g)) assert.ok(urls.has(url), `${url} is not saved`);
  const CLIPS = new Function(readFileSync('audio/clips.js', 'utf8') + ';return CLIPS')();
  for (const [file] of Object.values(CLIPS)) assert.ok(urls.has(`audio/packs/${file}.mp3`), `${file} is not saved`);
});

// The languages, as lang.js offers them. A draft may have gaps: they are shown in English.
for (const [, id, draft] of readFileSync('lang.js', 'utf8').match(/const ALL = \{(.*)\};/)[1].matchAll(/(\w+): \{ name: '[^']+', flag: '\w+'(, draft: true)? \}/g)) if (id !== 'en') test(`language ${id}: ${draft ? 'a draft, but what is there fits' : 'complete'}`, () => {
  assert.deepEqual(wrong(id), []);
  if (!draft) assert.deepEqual(missing(id).map(t => t.en), []);
});
