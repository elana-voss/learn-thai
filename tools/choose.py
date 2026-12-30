#!/usr/bin/env python3
"""Checks the takes that GitHub recorded and puts the best one of each line into the app.

  git fetch origin takes && git archive origin/takes takes | tar x
  pip install sherpa-onnx praat-parselmouth numpy
  python3 tools/choose.py

1. Two speech recognition systems of different makers (Azure, and a Thai Zipformer trained on GigaSpeech 2) must hear
   exactly what was meant. Azure's result comes with the takes, the other one runs here.
2. The melody is measured and compared with a reference: the same line said by Azure's older, long-proven Thai voices.
   Lines that differ are printed. They have to be looked at: a difference can be right too, see "Voices" in PLAN.md.
A line without a good take is listed. Raise its number in audio/again.json ({"m|text": 1}) and push: it is recorded again.
"""
import glob, json, os, re, subprocess, sys, urllib.request
import numpy as np, parselmouth, sherpa_onnx

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MODEL, HOME = 'sherpa-onnx-zipformer-thai-2024-06-20', os.path.expanduser('~/.cache/learn-thai/')
if not os.path.exists(HOME + MODEL):
    os.makedirs(HOME, exist_ok=True); print('Downloading the recognition model (700 MB) ...')
    urllib.request.urlretrieve(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{MODEL}.tar.bz2', HOME + 'm.tar.bz2')
    subprocess.run(['tar', 'xjf', HOME + 'm.tar.bz2', '-C', HOME], check=True); os.remove(HOME + 'm.tar.bz2')
M = HOME + MODEL + '/'
ASR = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=glob.glob(M + 'encoder*int8*')[0], decoder=[x for x in glob.glob(M + 'decoder*.onnx') if 'int8' not in x][0],
    joiner=glob.glob(M + 'joiner*int8*')[0], tokens=M + 'tokens.txt', num_threads=2, decoding_method='modified_beam_search')

def samples(f):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)
def hear(x):  # it sometimes adds a polite ending or misses a short word, so it listens with three lengths of silence around it
    out = []
    for pad in (.5, .15, 1.):
        z = np.zeros(int(16000 * pad), np.float32); s = ASR.create_stream(); s.accept_waveform(16000, np.concatenate([z, x, z])); ASR.decode_stream(s); out.append(s.result.text.strip())
    return out

# Spellings of the same sound. The ending ค่ะ or คะ is told apart by its melody, not by its spelling.
SAME = [('คุณละคะ', 'คุณล่ะคะ'), ('เบลเยี่ยม', 'เบลเยียม'), ('เดนมาร์ค', 'เดนมาร์ก'), ('เดนมาค่ะ', 'เดนมาร์กค่ะ'), ('ไอแลนด์', 'ไอร์แลนด์'), ('เนเทอร์', 'เนเธอร์'), ('นอเวย์', 'นอร์เวย์'), ('นอรเวย์', 'นอร์เวย์'), ('โปรตูเกต', 'โปรตุเกส'), ('โปรตูเกส', 'โปรตุเกส'), ('สวิสเซอร์', 'สวิตเซอร์'), ('สวิสเตอร์', 'สวิตเซอร์'),  # other spellings of the same names
        ('เค้า', 'เขา'), ('ปรายศนีย์', 'ไปรษณีย์'), ('ซุปเปอร์', 'ซูเปอร์'), ('ฯ', ''), ('ลิป', 'ลิฟต์'), ('ซ่อม', 'ส้อม'), ('ข้างข้าง', 'ข้าง'), ('เงียบเงียบ', 'เงียบ'), ('สะอาดสะอาด', 'สะอาด'), ('เร็วเร็ว', 'เร็ว'), ('เจ็ดร้อยสิบเอ็ด', 'เซเว่น'), ('\u0E4D\u0E32', '\u0E33'), ('คะ', 'ค่ะ'), ('มั้ย', 'ไหม'), ('ชั้น', 'ฉัน'), ('ธอม', 'ทอม'), ('มลิ', 'มะลิ'), ('มะมะลิ', 'มะลิ'), ('หนี้', 'นี่'), ('น็อค', 'น็อก'), ('เช็ก', 'เช็ค'), ('เช็คบิน', 'เช็คบิล'), ('รถเมย์', 'รถเมล์')]
# Recognition writes numbers as digits, Thai or ours. They are read out: 11 as สิบเอ็ด, 089 digit by digit.
DIGIT = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า']
def read_out(m):
    t = ''.join(str('๐๑๒๓๔๕๖๗๘๙'.index(c)) if c in '๐๑๒๓๔๕๖๗๘๙' else c for c in m[0]); out = ''
    if t[0] == '0' or len(t) > 4: return ''.join(DIGIT[int(c)] for c in t)
    for i, c in enumerate(map(int, t)):
        place = len(t) - 1 - i
        if c: out += ('เอ็ด' if place == 0 and c == 1 and len(t) > 1 else {1: '', 2: 'ยี่'}.get(c, DIGIT[c]) if place == 1 else DIGIT[c]) + ['', 'สิบ', 'ร้อย', 'พัน'][place]
    return out
MONTH = 'มกราคม กุมภาพันธ์ มีนาคม เมษายน พฤษภาคม มิถุนายน กรกฎาคม สิงหาคม กันยายน ตุลาคม พฤศจิกายน ธันวาคม'.split()
def plain(s):
    s = re.sub(r'(\d\d)/(\d\d)', lambda m: str(int(m[1])) + MONTH[int(m[2]) - 1], s.replace('00:00', 'เที่ยงคืน'))  # 28/12 is said as the 28th of December
    s = re.sub(r'[0-9๐-๙]+', read_out, re.sub(r'[\s.,?!]', '', s)); s = re.sub('หนึ่ง(ร้อย|พัน)', r'\1', s); s = re.sub(r'([\u0E40-\u0E44]?[\u0E01-\u0E2E][\u0E30-\u0E4E]*)ๆ', r'\1', s)
    for a, b in SAME: s = s.replace(a, b)
    return re.sub(r'([\u0E01-\u0E2E][\u0E31-\u0E4E]+)\1', r'\1', s)

# The second system hears tuk-tuk only once, and writes ticket (ตั๋ว) as body (ตัว), also when the proven voices say it. The first one has to hear both exactly.
once = lambda s: s.replace('ตุ๊กตุ๊ก', 'ตุ๊ก').replace('ตั๋ว', 'ตัว').replace('ซ่อม', 'ส้อม')  # fork and repair sound the same
def pitch(x, sex):
    lo, hi = (65, 320) if sex == 'm' else (110, 480)
    s = parselmouth.Sound(np.concatenate([np.zeros(1600), x, np.zeros(1600)]).astype(float), 16000)
    p = s.to_pitch_ac(time_step=.01, pitch_floor=lo, pitch_ceiling=hi, octave_jump_cost=.6, octave_cost=.02)
    return s, p.xs(), p.selected_array['frequency']
def features(x, sex):
    s, t, h = pitch(x, sex); m = s.to_mfcc(number_of_coefficients=12, window_length=.025, time_step=.01); c = m.to_array()[1:].T
    h = h[np.clip(np.searchsorted(t, m.xs()), 0, len(t) - 1)]
    return (c - c.mean(0)) / (c.std(0) + 1e-6), np.where(h > 0, 12 * np.log2(np.maximum(h, 1)), np.nan)
def alike(x, y, sex):
    """Lines up the same sounds in both, then says how much the two melodies go together: 1 is the same, 0 is unrelated."""
    (a, ha), (b, hb) = features(x, sex), features(y, sex); n, m = len(a), len(b)
    d = np.sqrt(((a[:, None] - b[None]) ** 2).sum(-1)); c = np.full((n + 1, m + 1), 1e9); c[0, 0] = 0
    for i in range(1, n + 1):
        for j in range(1, m + 1): c[i, j] = d[i - 1, j - 1] + min(c[i - 1, j - 1], c[i - 1, j] + .5, c[i, j - 1] + .5)
    i, j, path = n, m, []
    while i and j:
        path.append((i - 1, j - 1)); k = np.argmin([c[i - 1, j - 1], c[i - 1, j] + .5, c[i, j - 1] + .5]); i, j = i - (k != 2), j - (k != 1)
    path = np.array(path); p, q = ha[path[:, 0]], hb[path[:, 1]]; ok = ~np.isnan(p) & ~np.isnan(q); p, q = p[ok], q[ok]
    return float(np.corrcoef(p, q)[0, 1]) if len(p) > 7 and p.std() > .05 and q.std() > .05 else 0.
def course(x, sex, n=6):
    h = pitch(x, sex)[2]; h = h[h > 0]
    return ' '.join(f'{np.median(w):.0f}' for w in np.array_split(h[1:-1], n)) if len(h) > n + 2 else '-'
def ending(x, falls):  # the last syllable of a woman's line: how far it goes up or down, in semitones
    h = pitch(x, 'f')[2]; h = h[h > 0][-20:-2]
    if len(h) <= 12: return 0.
    top = h[:5] if not falls else sorted(h, reverse=True)[:5]  # a fall counts from its highest point: before it there can be a low word
    return 12 * np.log2(np.median(h[-5:]) / np.median(top))

lines = json.loads(subprocess.run(['node', 'tools/record.mjs', 'list'], capture_output=True, text=True, check=True).stdout)
azure = json.load(open('takes/heard.json')); kept = json.load(open('audio/heard.json')) if os.path.exists('audio/heard.json') else {}
heard, bad, look, chosen = {}, [], [], 0
for l in lines:
    file, th, sex = l['file'] + '.mp3', l['th'], l['sex']
    if os.path.exists('audio/' + file) and file in kept: heard[file] = kept[file]; continue
    ref = f"takes/{l['file']}-ref.mp3"; ref = samples(ref) if os.path.exists(ref) else None
    takes, why = [], []
    for path in sorted(glob.glob(f"takes/{l['file']}-[0-9]*.mp3")):
        x, first = samples(path), azure.get(os.path.basename(path)[:-4], ''); second = hear(x); want = plain(th)
        right = plain(first) == want and any(once(want) in once(plain(s)) for s in second)
        end = ending(x, th.endswith('ค่ะ')) if sex == 'f' and re.search('ค(ะ|่ะ)$', th) else None
        if end is not None and (end > -1 if th.endswith('ค่ะ') else end < -1.5): right = False; why.append(f'ending goes {end:+.1f}')
        if not right: why.append(f'{first} / {second[0]}'); continue
        takes.append(dict(path=path, x=x, first=first, second=next(t for t in second if once(want) in once(plain(t))), like=alike(x, ref, sex) if ref is not None else 0))
    if not takes: bad.append(f'{sex}|{th}: ' + '; '.join(why)); continue
    middle = np.median([len(t['x']) for t in takes])  # a take that is much longer or shorter than the others is suspicious
    best = max(takes, key=lambda t: t['like'] - 2 * max(0, abs(len(t['x']) / middle - 1) - .1))
    os.makedirs('chosen', exist_ok=True); subprocess.run(['cp', best['path'], 'chosen/' + file], check=True); chosen += 1
    heard[file] = dict(said=th, heard=best['first'], second=best['second'], melody=round(best['like'], 2))
    if best['like'] < .75: look.append(f"{best['like']:.2f} {sex}|{th}: {course(best['x'], sex)}   reference: {course(ref, sex) if ref is not None else '-'}")
print(f'{chosen} new recordings chosen, {len(lines) - chosen - len(bad)} were there already.')
if look: print('\nMelody differs from the reference, look at these:\n' + '\n'.join(look))
for f in glob.glob('chosen/*.mp3'): os.replace(f, 'audio/' + os.path.basename(f))
if os.path.isdir('chosen'): os.rmdir('chosen')
if bad:  # what is good is kept, so that only the rest is recorded again; the app goes on with the recordings it had
    json.dump({**kept, **heard}, open('audio/heard.json', 'w'), ensure_ascii=False, indent=1)
    print('\nNo good take, so the app keeps its old recordings for now:\n' + '\n'.join(bad)); sys.exit(1)
keep = {l['file'] + '.mp3' for l in lines}
for f in glob.glob('audio/*.mp3'):
    if os.path.basename(f) not in keep: os.remove(f)
json.dump(heard, open('audio/heard.json', 'w'), ensure_ascii=False, indent=1)
subprocess.run(['node', 'tools/pack.mjs'], check=True)
