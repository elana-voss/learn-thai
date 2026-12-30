// Puts the recordings together into a few files: some for each lesson: words (w), sentences of the parts (p), variations (v), dialog and questions (d).
// One more (x) for each country and job that can be chosen, see own.js.
// The app loads only the ones it needs. The recordings are placed one after the other, byte for byte, nothing is encoded again.
// audio/clips.js says where each one lies: [file, start, length]. Runs at the end of tools/choose.py, or: node tools/pack.mjs
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileOf, lines, read } from './record.mjs';

const { WORDS, NAMES, VERSIONS } = read(), clips = {}, single = new Set(Object.values({ ...WORDS, ...NAMES }).flatMap(w => [w.th, ...Object.keys(w.forms || {})]));
rmSync('audio/packs', { recursive: true, force: true }); mkdirSync('audio/packs');
for (const [own, l] of VERSIONS.flat()) {
  const nr = l.id.replace('lesson', '').padStart(2, '0'), parts = lines({ WORDS, NAMES, LESSONS: [{ ...l, vary: [], scene: [], questions: {} }] }), varied = lines({ WORDS, NAMES, LESSONS: [{ ...l, scene: [], questions: {} }] }), packs = {};
  for (const [id, line] of lines({ WORDS, NAMES, LESSONS: [l] })) {
    if (clips[id]) continue; // an earlier lesson has it
    const name = own && own !== VERSIONS.find(v => v.some(x => x[1] === l))[0][0] ? 'x-' + own : (single.has(line.th) ? 'w' : parts.has(id) ? 'p' : varied.has(id) ? 'v' : 'd') + nr, pack = packs[name] ??= { size: 0, all: [] }, bytes = readFileSync(`audio/${fileOf(line)}.mp3`);
    clips[id] = [name, pack.size, bytes.length]; pack.size += bytes.length; pack.all.push(bytes);
  }
  for (const [name, { all }] of Object.entries(packs)) writeFileSync(`audio/packs/${name}.mp3`, Buffer.concat(all));
}
writeFileSync('audio/clips.js', `// Written by tools/pack.mjs. Do not edit.\nconst CLIPS = {\n${Object.entries(clips).map(([id, c]) => ` ${JSON.stringify(id)}: ${JSON.stringify(c)}`).join(',\n')}\n};\n`);
