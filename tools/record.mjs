// Records the Thai lines that have no recording yet, each one a few times, with one male and one female voice.
// Runs in GitHub (see .github/workflows/record.yml), where the Azure key is kept as a secret, and puts the takes on the
// branch "takes". tools/choose.py then checks them and puts the best take of each line into the app.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Chosen by the owner on 28 December 2026. They speak slowly by nature: never slow them down, that leaves fragments in the sound.
const VOICES = { m: 'th-TH-Pattara:DragonLatestNeural', f: 'th-TH-Premwadee:DragonHDOmniLatestNeural' };
const REFERENCE = { m: 'th-TH-NiwatNeural', f: 'th-TH-PremwadeeNeural' }; // Azure's older voices: never in the app, only to compare the melody
const TAKES = 3; // these voices say a line a little differently every time
const AGAIN = existsSync('audio/again.json') ? JSON.parse(readFileSync('audio/again.json', 'utf8')) : {}; // lines of which no take was good enough: how often they were sent back
// The man's voice reads the usual spelling of Ireland wrongly (aw-laen, six takes of six). He gets it as it sounds.
const asSpoken = (th, sex) => sex === 'm' ? th.replace('ไอร์แลนด์', 'ไอแลนด์') : th;
export const fileOf = ({ th, sex }) => `${sex}-${createHash('sha256').update([th, VOICES[sex], 'plain', AGAIN[`${sex}|${th}`] || 0].join('|')).digest('hex').slice(0, 10)}`;
const REGIONS = ['westeurope', 'northeurope', 'germanywestcentral', 'swedencentral', 'francecentral', 'switzerlandnorth', 'switzerlandwest', 'norwayeast', 'uksouth', 'ukwest', 'italynorth',
  'southeastasia', 'eastasia', 'japaneast', 'japanwest', 'koreacentral', 'centralindia', 'australiaeast', 'eastus', 'eastus2', 'westus', 'westus2', 'westus3', 'centralus', 'northcentralus',
  'southcentralus', 'westcentralus', 'canadacentral', 'canadaeast', 'brazilsouth', 'southafricanorth', 'uaenorth', 'qatarcentral'];

// Everything the app can say, as [voice, text]. Mirrors stepLines() in app.js.
export function read() {
  const files = ['words.js', 'own.js', 'course.js', ...readdirSync('lessons').filter(f => f.endsWith('.js')).sort().map(f => 'lessons/' + f)];
  return new Function(files.map(f => readFileSync(f, 'utf8')).join('\n') + `
// LESSONS as they are without a choice. VERSIONS: each lesson once more for every country or job in it, as [choice, lesson].
// WRITTEN: the lessons with <country> and <job> still in them.
return { WORDS, NAMES, COURSE, OWN, WRITTEN: LESSONS, LESSONS: LESSONS.map(l => personal(l)),
  VERSIONS: LESSONS.map(l => { const kind = JSON.stringify(l).match(/<(country|job)>/)?.[1]; return kind ? Object.keys(OWN[kind]).map(id => [id, personal(l, { [kind]: id })]) : [['', l]]; }) };`)();
}
export function lines({ WORDS, NAMES, LESSONS }) {
  const out = new Map();
  for (const l of LESSONS) {
    const sex = who => l.cast[who || l.partner].voice;
    const add = (th, s) => out.set(`${s}|${th}`, { th, sex: s });
    for (const id of l.groups.flat()) for (const th of [WORDS[id].th, ...Object.keys(WORDS[id].forms || {})]) add(th, sex(WORDS[id].who)); // every form can be tapped in the dialogs
    for (const t of l.tones || []) add(WORDS[t.id].th, sex());
    for (const x of [...l.scene, ...Object.values(l.intros || {}).flat()]) add(x.th, sex(x.who));
    for (const s of [...l.flow.flat(), ...(l.vary || []).flat()]) if (!s.m) add(s.th, sex(s.who));
    for (const s of [...l.flow.flat().filter(s => s.m), ...l.scene]) for (const k of ['m', 'f']) add(s[k].th, sex(l.learner[k].who));
    // A name in a sentence can be tapped in the dialogs too.
    for (const [, p] of JSON.stringify([l.scene, l.questions]).matchAll(/"([a-z-]+)"/g)) if (NAMES[p]) add(NAMES[p].th, sex(NAMES[p].who));
    for (const q of Object.values(l.questions).flat()) for (const k of ['m', 'f']) { add(q[k].th, sex(q[k].who)); add(q[k].answer.th, sex(l.learner[k].who)); }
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
async function record(region, key, { th, sex }, voices = VOICES) {
  const body = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="th-TH"><voice name="${voices[sex]}">${asSpoken(th, sex)}</voice></speak>`;
  for (let i = 0; i < 12; i++) {
    const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, { method: 'POST', body,
      headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'riff-24khz-16bit-mono-pcm', 'User-Agent': 'learn-thai' } });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    if (r.status !== 429 && r.status < 500) throw new Error(`Azure said ${r.status} ${r.statusText}`);
    await new Promise(x => setTimeout(x, Math.min(30, 4 * (i + 1)) * 1000));
  }
  throw new Error('Azure kept refusing. Try again later.');
}

// Azure gets the plain Thai and its recording is not altered (see "Voices" in PLAN.md). Only the silence before and after it is cut, so that the app answers at once.
function trim(wav) {
  const edge = keep => `silenceremove=start_periods=1:start_threshold=-58dB:start_silence=${keep},areverse`;
  return execFileSync('ffmpeg', ['-loglevel', 'error', '-i', 'pipe:0', '-af', `${edge(0.08)},${edge(0.2)}`, '-b:a', '96k', '-f', 'mp3', 'pipe:1'], { input: wav, maxBuffer: 1 << 26 });
}

// Speech recognition listens to each new clip, so that cut-off or wrong recordings are noticed.
async function hear(region, key, mp3) {
  // It sometimes misses a single syllable, so it gets a few tries with a different pause before it.
  for (const pause of [300, 700, 1200]) { const text = await hearOnce(region, key, mp3, pause); if (text) return text; }
  return '';
}
async function hearOnce(region, key, mp3, pause) {
  const wav = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', 'pipe:0', '-af', `adelay=${pause},apad=pad_dur=0.6`, '-ar', '16000', '-ac', '1', '-f', 'wav', 'pipe:1'], { input: mp3, maxBuffer: 1 << 26 });
  let r;
  for (let i = 0; i < 6; i++) { // it sometimes refuses a request for no reason, even with 401
    if (i) await new Promise(x => setTimeout(x, 3000 * i));
    r = await fetch(`https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=th-TH`, { method: 'POST', body: wav,
    headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000', Accept: 'application/json' } }).catch(() => null);
    if (r?.ok) break;
  }
  if (!r?.ok) throw new Error(`Recognition said ${r?.status} ${r?.statusText}`);
  return (await r.json()).DisplayText || '';
}

if (process.argv[1]?.endsWith('record.mjs')) {
  // "list" prints every line with the name of its recording, for tools/choose.py.
  const data = read(), all = [...lines({ ...data, LESSONS: data.VERSIONS.flat().map(x => x[1]) })].map(([id, line]) => ({ id, ...line, file: fileOf(line) }));
  if (process.argv[2] === 'list') { await new Promise(done => process.stdout.write(JSON.stringify(all), done)); process.exit(); } // waits until all of it is out
  const key = process.env.AZURE_SPEECH_KEY?.trim();
  if (!key) throw new Error('AZURE_SPEECH_KEY is missing.');
  const open = all.filter(x => !existsSync(`audio/${x.file}.mp3`)), heard = {};
  mkdirSync('takes', { recursive: true });
  const region = open.length ? await findRegion(key) : '';
  // The two voices have limits of their own, so they are recorded side by side.
  await Promise.all(['m', 'f'].map(async sex => {
    for (const line of open.filter(x => x.sex === sex)) for (let n = 0; n <= TAKES; n++) {
      const name = `${line.file}-${n || 'ref'}`;
      try {
        const mp3 = trim(await record(region, key, line, n ? VOICES : REFERENCE));
        writeFileSync(`takes/${name}.mp3`, mp3);
        if (n) heard[name] = await hear(region, key, mp3);
      } catch (e) { heard[name] ??= ''; console.log(name, line.th, e.message); } // one refusal must not cost the other takes
    }
  }));
  writeFileSync('takes/heard.json', JSON.stringify(heard, null, 1) + '\n');
  console.log(`${all.length} lines, ${open.length} newly recorded${region ? ' in ' + region : ''}.`);
}
