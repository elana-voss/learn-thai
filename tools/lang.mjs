// The texts of the app in another language (see "Languages" in METHOD.md). lang/de.js and the others are written by this tool, never by hand.
//   node tools/lang.mjs de                      what is missing, numbered
//   node tools/lang.mjs de lesson1 lesson2      only the texts of the app and of these lessons
//   node tools/lang.mjs de lesson1 put FILE     takes the translations: one line each, the number and the text; several fields are divided by |
//   node tools/lang.mjs de lesson1 all          also what is there already, with its translation
// The numbers stay the same whether something is missing or not, as long as the same lessons are named.
// A text counts as missing again when its English has changed: tools/lang/de.json keeps a mark of the English each one was made from.
// A line that a man and a woman say with no other difference is listed once. Where they differ in the other language: man || woman.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { read } from './record.mjs';

const SOURCES = ['app.js', 'offline.js', 'lang.js', 'art.js'];
export const load = id => existsSync(`lang/${id}.js`) ? new Function(`const LANG = {}; ${readFileSync(`lang/${id}.js`, 'utf8')}; return LANG;`)()[id] : {};
const same = th => th.replace(/ครับ|ค่ะ|คะ/g, '·').replace(/ผม|ฉัน/g, '–');
const sexOf = th => /ค่ะ|คะ|ฉัน/.test(th) ? 'f' : 'm';

/* Every text that needs a translation, as { at: where it stands in the file, en, note }. only = lessons; without it all. */
export function texts(id, only) {
  const { WORDS, NAMES, COURSE, OWN, WRITTEN: LESSONS } = read(), out = [], ui = new Set();
  for (const f of SOURCES) for (const [, q, t] of readFileSync(f, 'utf8').matchAll(/\bT\((['"])((?:(?!\1)[^\\]|\\.)+)\1/g)) ui.add(t.replace(/\\(.)/g, '$1'));
  const one = new Intl.PluralRules(id).resolvedOptions().pluralCategories.includes('one');
  for (const t of [...ui, ...LESSONS.map(l => l.title), ...COURSE]) {
    out.push({ at: [['ui', t]], en: t });
    if (one && t.includes('{{count}}')) out.push({ at: [['ui', t + '_one']], en: t, note: 'for exactly one' });
  }
  if (id === 'th') return out; // meanings are the Thai itself
  const lessons = LESSONS.filter(l => !only || only.includes(l.id)), mine = new Set(Object.values(OWN).flatMap(all => Object.keys(all).filter(id => !all[id].is)));
  const words = only ? lessons.flatMap(l => l.groups.flat()) : Object.keys(WORDS);
  for (const w of [...words.filter(w => WORDS[w] && !mine.has(w)), ...Object.keys(NAMES)]) {
    const { th, en, look, tile } = WORDS[w] || NAMES[w];
    out.push({ at: [['words', w, 'means'], ['words', w, 'look'], ...(tile ? [['words', w, 'tile']] : [])], en: [en, look, ...(tile ? [tile] : [])].join(' | '), note: th });
  }
  for (const [kind, all] of Object.entries(OWN)) for (const [w, o] of Object.entries(all)) out.push({ at: [['own', kind, w]], en: o.label || o.a || o.en, note: 'fields: en=…; label=…; any form' });
  for (const l of lessons) {
    const lines = new Map(), walk = x => { if (!x || typeof x !== 'object') return; if (x.th && x.en) lines.set(`${x.th}|${x.en}`, x); Object.values(x).forEach(walk); };
    walk(l);
    const twice = th => [...lines.values()].filter(x => x.th === th).length > 1, groups = new Map();
    for (const x of lines.values()) { const k = same(x.th) + '|' + x.en; groups.set(k, [...(groups.get(k) || []), x]); }
    for (const g of groups.values()) out.push({ at: g.sort((a, b) => sexOf(b.th) < sexOf(a.th) ? -1 : 1).map(x => ['lessons', l.id, twice(x.th) ? `${x.th}|${x.en}` : x.th]), pair: g.length > 1, en: g[0].en, note: `${l.id} ${g.map(x => x.th).join(' / ')}` });
  }
  return out;
}
export const get = (L, at) => at.reduce((x, k) => x?.[k], L);
const FORM = /<(country|job)(?::(\w+))?>/g;
/* What is wrong with this translation of a text, or nothing. */
function fault(t, x, L) {
  if (t.at[0][0] === 'own') return x.en ? '' : 'en=… is missing';
  if (!x) return 'empty';
  if (t.at[0][0] === 'words') return '';
  const gaps = s => [...new Set([...s.matchAll(/\{\{\w+\}\}|<(?:country|job)\b/g)].map(m => m[0]))].sort().join();
  if (gaps(x) !== gaps(t.en) && !t.note?.startsWith('for exactly')) return 'the gaps differ';
  if (/\|/.test(x)) return 'a stray |';
  for (const [, kind, form] of x.matchAll(FORM)) if (form && !Object.values(L.own?.[kind] || {}).some(o => o[form])) return `no ${kind} has the form ${form}`;
  return '';
}
/* Translations that no text asks for any more, and those that don't fit. */
export function wrong(id) {
  const L = load(id), all = texts(id), known = new Set(all.flatMap(t => t.at.map(a => JSON.stringify(a)))), bad = [];
  for (const t of all) for (const a of t.at) { const x = get(L, a), no = x !== undefined && fault(t, x, L); if (no) bad.push([no, ...a]); }
  for (const [part, x] of Object.entries(L)) for (const [k, y] of Object.entries(x)) {
    if (part === 'ui') { if (!known.has(JSON.stringify([part, k]))) bad.push(['not needed', part, k]); }
    else for (const z of Object.keys(y)) if (!known.has(JSON.stringify([part, k, z]))) bad.push(['not needed', part, k, z]);
  }
  return bad;
}
const marks = id => existsSync(`tools/lang/${id}.json`) ? JSON.parse(readFileSync(`tools/lang/${id}.json`, 'utf8')) : {};
const mark = t => createHash('sha256').update(t.en).digest('base64url').slice(0, 6), keyOf = t => t.at[0].slice(0, t.at[0][0] === 'words' ? 2 : 3).join('|');
const isMissing = (L, M) => t => t.at.some(a => get(L, a) === undefined) || M[keyOf(t)] !== mark(t);
export const missing = (id, only) => texts(id, only).filter(isMissing(load(id), marks(id)));

/* Writes the file in the order of the app, without what no text asks for any more. */
function save(id, L, M) {
  const all = texts(id), rows = (o, tab) => Object.entries(o).map(([k, v]) => `${tab}${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n'), out = { ui: {}, words: {}, own: {}, lessons: {} };
  for (const t of all) for (const a of t.at) { const x = get(L, a); if (x === undefined) continue; let o = out; for (const k of a.slice(0, -1)) o = o[k] ??= {}; o[a.at(-1)] = x; }
  const nested = o => Object.entries(o).map(([k, v]) => `    ${JSON.stringify(k)}: {\n${rows(v, '      ')}\n    }`).join(',\n');
  writeFileSync(`lang/${id}.js`, `// Written by tools/lang.mjs. ui = the texts of the app, words = meaning, what the picture shows, word on a tile; own = countries and jobs; lessons = the sentences.
LANG.${id} = {
  ui: {\n${rows(out.ui, '    ')}\n  },
  words: {\n${rows(out.words, '    ')}\n  },
  own: {\n${nested(out.own)}\n  },
  lessons: {\n${nested(out.lessons)}\n  }
};\n`);
  mkdirSync('tools/lang', { recursive: true });
  writeFileSync(`tools/lang/${id}.json`, JSON.stringify(Object.fromEntries(all.filter(t => M[keyOf(t)]).map(t => [keyOf(t), M[keyOf(t)]])), null, 0).replaceAll('","', '",\n"') + '\n');
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const [id, ...rest] = process.argv.slice(2), file = rest.includes('put') && rest[rest.indexOf('put') + 1], all = rest.includes('all');
  const picked = rest.filter(x => /^lesson\d+$/.test(x)), only = picked.length ? picked : undefined, L = load(id), M = marks(id), list = texts(id, only), open = isMissing(L, M);
  if (!file) {
    const now = t => (t.pair ? [...new Set(t.at.map(a => get(L, a)))] : t.at.map(a => get(L, a))).map(x => typeof x === 'object' ? JSON.stringify(x) : x).join(t.pair ? ' || ' : ' | ');
    list.forEach((t, i) => (all || open(t)) && console.log(`${i + 1} ${t.note ? `[${t.note}] ` : ''}${t.en}${all ? ` => ${now(t)}` : ''}`));
  } else {
    let n = 0;
    for (const row of readFileSync(file, 'utf8').split('\n')) {
      const m = row.match(/^(\d+)\s+(.+?)\s*$/); if (!m) { if (row.trim()) console.log('not understood:', row); continue; }
      const t = list[m[1] - 1]; if (!t) { console.log('no such number:', row); continue; }
      const kind = t.at[0][0], parts = kind === 'own' ? [Object.fromEntries(m[2].split(';').map(x => x.split('=').map(y => y.trim())).filter(x => x.length === 2 && x[1]))] : kind === 'words' ? m[2].split('|').map(x => x.trim()) : t.pair ? m[2].split('||').map(x => x.trim()) : [m[2]];
      const no = kind === 'words' ? parts.length !== t.at.length && 'wrong number of fields' : parts.length > t.at.length && 'too many fields', bad = no || parts.map(x => fault(t, x, L)).find(Boolean);
      if (bad) { console.log(`${bad}:`, row); continue; }
      t.at.forEach((a, i) => { let o = L; for (const k of a.slice(0, -1)) o = o[k] ??= {}; o[a.at(-1)] = parts[i] ?? parts[0]; }); M[keyOf(t)] = mark(t); n++;
    }
    save(id, L, M); console.log(`${n} taken, ${missing(id, only).length} missing`);
  }
}
