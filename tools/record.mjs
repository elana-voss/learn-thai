// Records every Thai line of every lesson once, with one male and one female voice.
// Runs in GitHub (see .github/workflows/record.yml), where the Azure key is kept as a secret.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const VOICES = { m: 'th-TH-NiwatNeural', f: 'th-TH-PremwadeeNeural' };
const RATE = '-15%'; // stronger slowing makes the voice jitter
const PAUSE = '300ms'; // between two parts of a line. The voice adds more, so longer silences are cut (see trim). The space after ๆ is only spelling.
const withPauses = th => th.replace(/(?<!ๆ) /g, `<break time="${PAUSE}"/>`);
const TAKE = 3; // raise this to record every clip again
const REGIONS = ['westeurope', 'northeurope', 'germanywestcentral', 'swedencentral', 'francecentral', 'switzerlandnorth', 'switzerlandwest', 'norwayeast', 'uksouth', 'ukwest', 'italynorth',
  'southeastasia', 'eastasia', 'japaneast', 'japanwest', 'koreacentral', 'centralindia', 'australiaeast', 'eastus', 'eastus2', 'westus', 'westus2', 'westus3', 'centralus', 'northcentralus',
  'southcentralus', 'westcentralus', 'canadacentral', 'canadaeast', 'brazilsouth', 'southafricanorth', 'uaenorth', 'qatarcentral'];

// Everything the app can say, as [voice, text]. Mirrors stepLines() in app.js.
export function read() {
  const files = ['words.js', 'course.js', ...readdirSync('lessons').filter(f => f.endsWith('.js')).sort().map(f => 'lessons/' + f)];
  return new Function(files.map(f => readFileSync(f, 'utf8')).join('\n') + '\nreturn { WORDS, NAMES, COURSE, LESSONS };')();
}
export function lines({ WORDS, NAMES, LESSONS }) {
  const out = new Map();
  for (const l of LESSONS) {
    const sex = who => l.cast[who || l.partner].voice;
    const add = (th, s) => out.set(`${s}|${th}`, { th, sex: s });
    for (const id of l.groups.flat()) add(WORDS[id].th, sex(WORDS[id].who));
    for (const t of l.tones) add(WORDS[t.id].th, sex());
    for (const x of [...(l.dialogue || []), ...(l.sentences || []), ...(l.build || []), ...l.scene, ...(l.story || []).flatMap(s => s.lines), ...Object.values(l.intros || {}).flat()]) add(x.th, sex(x.who));
    for (const s of (l.flow || []).flat()) if (!s.m) add(s.th, sex(s.who));
    for (const s of [...(l.flow || []).flat().filter(s => s.m), ...l.scene]) for (const k of ['m', 'f']) add(s[k].th, sex(l.learner[k].who));
    for (const q of Object.values(l.questions || {}).flat()) for (const k of ['m', 'f']) { add(q[k].th, sex(q[k].who)); add(q[k].answer.th, sex(l.learner[k].who)); }
    for (const x of Object.values(l.learner)) add(x.hello, sex(x.who));
  }
  return out;
}

async function findRegion(key) {
  for (const r of [process.env.AZURE_SPEECH_REGION, ...REGIONS].filter(Boolean)) {
    const ok = await fetch(`https://${r}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Length': '0' } }).then(x => x.ok, () => false);
    if (ok) return r;
  }
  throw new Error('The key was not accepted in any known region.');
}
async function record(region, key, { th, sex }) {
  const body = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="th-TH"><voice name="${VOICES[sex]}"><prosody rate="${RATE}">${withPauses(th)}</prosody></voice></speak>`;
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
  const edge = keep => `silenceremove=start_periods=1:start_threshold=-58dB:start_silence=${keep},areverse`;
  return execFileSync('ffmpeg', ['-loglevel', 'error', '-i', 'pipe:0', '-af', `${edge(0.08)},${edge(0.2)},silenceremove=stop_periods=-1:stop_duration=0.4:stop_threshold=-45dB`, '-b:a', '96k', '-f', 'mp3', 'pipe:1'], { input: wav, maxBuffer: 1 << 26 });
}

// Speech recognition listens to each new clip, so that cut-off or wrong recordings are noticed.
async function hear(region, key, mp3) {
  // It sometimes misses a single syllable, so it gets a few tries with a different pause before it.
  for (const pause of [300, 700, 1200]) { const text = await hearOnce(region, key, mp3, pause); if (text) return text; }
  return '';
}
async function hearOnce(region, key, mp3, pause) {
  const wav = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', 'pipe:0', '-af', `adelay=${pause},apad=pad_dur=0.6`, '-ar', '16000', '-ac', '1', '-f', 'wav', 'pipe:1'], { input: mp3, maxBuffer: 1 << 26 });
  const r = await fetch(`https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=th-TH`, { method: 'POST', body: wav,
    headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000', Accept: 'application/json' } });
  if (!r.ok) throw new Error(`Recognition said ${r.status} ${r.statusText}`);
  return (await r.json()).DisplayText || '';
}

if (process.argv[1]?.endsWith('record.mjs')) {
  const key = process.env.AZURE_SPEECH_KEY?.trim();
  if (!key) throw new Error('AZURE_SPEECH_KEY is missing.');
  mkdirSync('audio', { recursive: true });
  const all = lines(read());
  const clips = {}, heard = existsSync('audio/heard.json') ? JSON.parse(readFileSync('audio/heard.json', 'utf8')) : {};
  let region, made = 0;
  for (const [id, line] of all) {
    const file = `${line.sex}-${createHash('sha256').update([line.th, VOICES[line.sex], RATE, TAKE, ...(withPauses(line.th) !== line.th ? [PAUSE, 'cut'] : [])].join('|')).digest('hex').slice(0, 10)}.mp3`;
    clips[id] = file;
    const have = existsSync('audio/' + file);
    if (have && heard[file]?.heard) continue;
    region ??= await findRegion(key);
    const mp3 = have ? readFileSync('audio/' + file) : trim(await record(region, key, line));
    if (mp3.length < 1000) throw new Error(`Empty clip for ${id}`);
    if (!have) { writeFileSync('audio/' + file, mp3); made++; }
    heard[file] = { said: line.th, heard: await hear(region, key, mp3) };
  }
  const keep = new Set(Object.values(clips));
  for (const f of readdirSync('audio')) if (f.endsWith('.mp3') && !keep.has(f)) rmSync('audio/' + f);
  for (const f of Object.keys(heard)) if (!keep.has(f)) delete heard[f];
  writeFileSync('audio/heard.json', JSON.stringify(heard, null, 1) + '\n');
  writeFileSync('audio/clips.js', '// Written by tools/record.mjs. Do not edit.\nconst CLIPS = ' + JSON.stringify(clips, null, 1) + ';\n');
  console.log(`${all.size} lines, ${made} newly recorded${region ? ' in ' + region : ''}.`);
}
