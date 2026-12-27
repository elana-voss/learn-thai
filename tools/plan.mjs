// Reads COURSE.md. Run directly to print the plan with its Thai sentences and what comes back when.
import { readFileSync } from 'node:fs';

// "name ไทย/form meaning, with commas, next-word ไทย meaning"
const word = /([a-z0-9-]+) ([\u0E00-\u0E7F/]+) ((?:(?!, [a-z0-9-]+ [\u0E00-\u0E7F]).)+)/g;
export function plan() {
  const lessons = [];
  let course = 0, l;
  for (const row of readFileSync('COURSE.md', 'utf8').split('\n')) {
    let m;
    if (/^# Course/.test(row)) course++;
    else if (course && (m = row.match(/^## (\d+)\. (.+)/))) lessons.push(l = { n: +m[1], title: m[2], course, main: [], borrowed: [], sentences: [] });
    else if (m = row.match(/^(Main|Borrowed|Words): (.+)/)) {
      const found = [...m[2].matchAll(word)].map(([, id, th, en]) => ({ id, th: th.split('/'), en }));
      l[m[1] === 'Borrowed' ? 'borrowed' : 'main'] = found;
    }
    else if (m = row.match(/^(Topic|Can do|Pure|Patterns|Dialog|Back|Note): (.+)/)) l[m[1].toLowerCase()] = m[2];
    else if (m = row.match(/^- (.+) \| (.+)/)) l.sentences.push({ parts: m[1].split(' '), en: m[2] });
    else if (course && l && row.trim() && !row.startsWith('#')) throw new Error(`COURSE.md: can't read "${row}"`);
  }
  for (const x of lessons) x.words = [...x.main, ...x.borrowed];
  const byId = Object.fromEntries(lessons.flatMap(x => x.words).map(w => [w.id, w]));
  for (const [id, th] of [['tom', 'ทอม'], ['nok', 'นก'], ['mali', 'มะลิ'], ['lek', 'เล็ก']]) byId[id] = { id, th: [th], name: true };
  const say = parts => parts.map(p => { const [id, form = 1] = p.split(':'); return byId[id]?.th[form - 1] ?? `?${p}?`; }).join('');
  return { lessons, byId, say };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { lessons, say } = plan(), id = p => p.split(':')[0];
  for (const l of lessons) {
    console.log(`\n${l.n}. ${l.title} (${l.main.length} + ${l.borrowed.length})  ${l.words.map(w => `${w.id} ${w.th.join('/')}`).join(', ')}`);
    for (const s of l.sentences) console.log(`   ${say(s.parts)}  ${s.en}`);
  }
  const uses = x => new Set([...x.sentences.flatMap(s => s.parts.map(id)), ...(x.back || '').split(' ')]);
  console.log('\nWords that come back too late or never:');
  for (const l of lessons.filter(x => x.course === 1 && x.n < 16)) {
    const soon = lessons.filter(x => x.n > l.n && x.n <= l.n + 4).map(uses);
    console.log(`${l.n}: ${l.words.map(w => w.id).filter(w => !soon.some(u => u.has(w))).join(' ') || '-'}`);
  }
}
