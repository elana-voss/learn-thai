// Records every Thai line of every lesson once, with one male and one female voice.
// Runs in GitHub (see .github/workflows/record.yml), where the Azure key is kept as a secret.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const VOICES = { m: 'th-TH-NiwatNeural', f: 'th-TH-PremwadeeNeural' };
const RATE = '-15%'; // stronger slowing makes the voice jitter
const CUT = 'v1'; // raise this when trim() changes, so every clip is made again
const REGIONS = ['westeurope', 'northeurope', 'germanywestcentral', 'swedencentral', 'francecentral', 'switzerlandnorth', 'switzerlandwest', 'norwayeast', 'uksouth', 'ukwest', 'italynorth',
  'southeastasia', 'eastasia', 'japaneast', 'japanwest', 'koreacentral', 'centralindia', 'australiaeast', 'eastus', 'eastus2', 'westus', 'westus2', 'westus3', 'centralus', 'northcentralus',
  'southcentralus', 'westcentralus', 'canadacentral', 'canadaeast', 'brazilsouth', 'southafricanorth', 'uaenorth', 'qatarcentral'];

// Which voice says what. Mirrors app.js.
export function lines(lesson) {
  const sex = who => lesson.cast[who].voice, out = new Map();
  const add = (th, s) => out.set(`${s}|${th}`, { th, sex: s });
  for (const w of [...Object.values(lesson.words), ...Object.values(lesson.names)]) add(w.th, sex(w.who || lesson.partner));
  for (const { id } of lesson.tones) add(lesson.words[id].th, sex(lesson.partner));
  for (const l of [...lesson.dialogue, ...lesson.sentences, ...lesson.build]) add(l.th, sex(l.who));
  for (const s of lesson.scene) { add(s.th, sex(lesson.partner)); for (const k of ['m', 'f']) add(s[k], sex(lesson.learner[k].who)); }
  for (const l of Object.values(lesson.learner)) add(l.hello, sex(l.who));
  return out;
}
export const read = file => new Function(readFileSync(file, 'utf8') + '\nreturn LESSON;')();

async function findRegion(key) {
  for (const r of [process.env.AZURE_SPEECH_REGION, ...REGIONS].filter(Boolean)) {
    const ok = await fetch(`https://${r}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Length': '0' } }).then(x => x.ok, () => false);
    if (ok) return r;
  }
  throw new Error('The key was not accepted in any known region.');
}
async function record(region, key, { th, sex }) {
  const body = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="th-TH"><voice name="${VOICES[sex]}"><prosody rate="${RATE}">${th}</prosody></voice></speak>`;
  for (let i = 0; i < 6; i++) {
    const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, { method: 'POST', body,
      headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'riff-24khz-16bit-mono-pcm', 'User-Agent': 'learn-thai' } });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    if (r.status !== 429 && r.status < 500) throw new Error(`Azure said ${r.status} ${r.statusText}`);
    await new Promise(x => setTimeout(x, 5000 * (i + 1)));
  }
  throw new Error('Azure kept refusing. Try again later.');
}

// Azure pads its clips with silence. Without it the app answers at once.
function trim(wav) {
  const edge = keep => `silenceremove=start_periods=1:start_threshold=-46dB:start_silence=${keep},areverse`;
  return execFileSync('ffmpeg', ['-loglevel', 'error', '-i', 'pipe:0', '-af', `${edge(0.04)},${edge(0.12)}`, '-b:a', '96k', '-f', 'mp3', 'pipe:1'], { input: wav, maxBuffer: 1 << 26 });
}

if (process.argv[1]?.endsWith('record.mjs')) {
  const key = process.env.AZURE_SPEECH_KEY?.trim();
  if (!key) throw new Error('AZURE_SPEECH_KEY is missing.');
  mkdirSync('audio', { recursive: true });
  const all = new Map(readdirSync('.').filter(f => /^lesson\d+\.js$/.test(f)).flatMap(f => [...lines(read(f))]));
  const clips = {};
  let region, made = 0;
  for (const [id, line] of all) {
    const file = `${line.sex}-${createHash('sha256').update([line.th, VOICES[line.sex], RATE, CUT].join('|')).digest('hex').slice(0, 10)}.mp3`;
    clips[id] = file;
    if (existsSync('audio/' + file)) continue;
    region ??= await findRegion(key);
    const mp3 = trim(await record(region, key, line));
    if (mp3.length < 1000) throw new Error(`Empty clip for ${id}`);
    writeFileSync('audio/' + file, mp3); made++;
  }
  const keep = new Set(Object.values(clips));
  for (const f of readdirSync('audio')) if (f.endsWith('.mp3') && !keep.has(f)) rmSync('audio/' + f);
  writeFileSync('audio/clips.js', '// Written by tools/record.mjs. Do not edit.\nconst CLIPS = ' + JSON.stringify(clips, null, 1) + ';\n');
  console.log(`${all.size} lines, ${made} newly recorded${region ? ' in ' + region : ''}.`);
}
