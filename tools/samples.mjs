import { mkdirSync, writeFileSync } from 'node:fs';
import { findRegion, trim } from './record.mjs';
const key = process.env.AZURE_SPEECH_KEY.trim(), region = await findRegion(key), log = {};
const M = ['สวัสดี', 'เข้าใจ', 'กาแฟ', 'สบายดี', 'เขา', 'กิน', 'ขอโทษ', 'เผ็ด', 'สวัสดีครับ', 'เขาพูดอังกฤษได้ครับ', 'สบายดีครับ ขอบคุณครับ', 'ผมชอบกาแฟ แล้วคุณล่ะครับ', 'ขอโทษครับ พูดอีกครั้งได้ไหมครับ'];
const F = ['คุณ', 'เพื่อน', 'สวัสดี', 'ไม่ได้ค่ะ', 'ทอม ชอบกินเผ็ดไหมคะ', 'ใช่ค่ะ นี่ เพื่อนฉันค่ะ', 'สวัสดีค่ะ คุณสบายดีไหมคะ', 'ขอโทษค่ะ พูดอีกครั้งได้ไหมคะ'];
const v = (name, p) => t => `<voice name="${name}"${p ? ` parameters="${p}"` : ''}>${t}</voice>`, P = 'th-TH-Pattara:DragonLatestNeural', Q = 'th-TH-Premwadee:DragonHDOmniLatestNeural';
const KIND = {
  m: { plain: v(P), cool: v(P, 'temperature=0.4'), dot: t => v(P)(t + '.'), fast: t => `<voice name="${P}"><prosody rate="+12%">${t}</prosody></voice>` },
  f: { plain: v(Q), cool: v(Q, 'temperature=0.3;top_p=0.4'), dot: t => v(Q)(t + '.'), cfg: v(Q, 'cfg_scale=1.8') } };
mkdirSync('samples', { recursive: true });
await Promise.all(['m', 'f'].map(async sex => {
  const L = sex === 'm' ? M : F;
  for (const [kind, f] of Object.entries(KIND[sex])) for (const [i, th] of L.entries()) for (let n = 1; n <= 3; n++) {
    const id = `${sex}-${i}-${kind}-${n}`;
    for (let k = 0; k < 10; k++) {
      const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, { method: 'POST', body: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="th-TH">${f(th)}</speak>`,
        headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'riff-24khz-16bit-mono-pcm', 'User-Agent': 'learn-thai' } }).catch(() => null);
      if (r?.ok) { writeFileSync(`samples/${id}.mp3`, trim(Buffer.from(await r.arrayBuffer()))); log[id] = th; break; }
      if (r && r.status !== 429 && r.status < 500) { log[id] = `FAILED ${r.status}`; break; }
      await new Promise(x => setTimeout(x, Math.min(25, 4 * (k + 1)) * 1000));
    }
  }
}));
writeFileSync('samples/log.json', JSON.stringify(log, null, 0));
