#!/usr/bin/env python3
"""Writes a lesson file from a short description, so that the Thai is always put together from words.js.

  python3 tools/make_lesson.py lessons.txt

In the description a sentence is `who: word word word = English`. The polite ending is added by itself, for a man or a woman,
and for a question. `/` separates two sentences, `word:2` is the second form of a word, `~` leaves the ending out.
A dialog or question has one line for both: `me:` is the learner, i-m becomes i-f for a woman, tom becomes mali. See lessons/03.js for the result.
"""
import json, re, subprocess, sys
W = json.loads(subprocess.run(['node', '-e', "const fs=require('fs');console.log(JSON.stringify(new Function(fs.readFileSync('words.js','utf8')+';return {...WORDS,...NAMES}')()))"], capture_output=True, text=True, check=True).stdout)
W['my-country'], W['my-job'] = {'th': '<country>'}, {'th': '<job>'}  # filled in by own.js
ASKS = {'question', 'what', 'who', 'where', 'how-many', 'how-much', 'or', 'which-one', 'how', 'yet', 'and-you', 'when', 'why', 'na'}  # after na a woman says คะ too
q = lambda s: ('"' + s + '"') if "'" in s else "'" + s + "'"
def line(text, sex, me=None):
    words, en = [x.strip() for x in text.split(' = ')]; th, parts = [], []
    for sentence in words.split(' / '):
        ids = sentence.split(); bare = '~' in ids; ids = [x for x in ids if x != '~']
        if me == 'f': ids = [{'i-m': 'i-f', 'tom': 'mali'}.get(x, x) for x in ids]
        elif sex == 'f' and me is None: ids = [{'i-m': 'i-f'}.get(x, x) for x in ids]
        if not bare: ids.append('polite-m' if sex == 'm' else 'polite-f' + (':2' if ASKS & {x.split(':')[0] for x in ids} else ''))
        out = ''
        for x in ids:
            i, _, n = x.partition(':'); t = [W[i]['th'], *W[i].get('forms', {})][int(n or 1) - 1]; out += t + (' ' if t.endswith('ๆ') else ''); parts.append(i)
        th.append(out.strip())
    if me == 'f': en = re.sub(r'\bTom\b', 'Mali', en)
    return f"th: {q(' '.join(th))}, en: {q(en)}, parts: [{', '.join(q(p) for p in parts)}]"
def variations(n):
    '''The sets of lesson n in tools/lessons/vary.txt, as they stand in the lesson file.'''
    m = re.search(rf'(?ms)^## {n}\n(.*?)(?=^## |\Z)', open('tools/lessons/vary.txt').read()); sets = []
    for l in m[1].strip().split('\n'):
        if ' = ' in l: sets[-1][1].append(l)
        else: sets.append((l, []))
    one = lambda w, l: '      { who: ' + q(w) + ', ' + line(l, 'f' if w == 'mali' else 'm') + ' }'
    return '  vary: [\n' + ',\n'.join('    [\n' + ',\n'.join(one(w, l) for l in ls) + '\n    ]' for w, ls in sets) + '\n  ],\n'
def build(block):
    f, flow, scene, about, own = {}, [], [], [], []
    for raw in block.strip().split('\n'):
        k, _, v = raw.strip().partition(' ')
        if k in ('id', 'topic', 'title', 'place', 'things', 'left', 'right', 'guest', 'partner', 'asker', 'note', 'groups', 'dialog'): f[k] = v
        elif k == 'part': flow.append([])
        elif k in ('tom:', 'mali:'): flow[-1].append((k[:-1], v))
        elif k in ('>', '<'): scene.append((k, *v.split(' | ')[0:3]))
        elif k == '?': about.append(v.split(' > '))
        elif k == '!': own.append(v.split(' > '))
        else: raise SystemExit('? ' + raw)
    voice = {'tom': 'm', 'lek': 'm', 'driver': 'm', 'clerk': 'm', 'waiter': 'm', 'police': 'm', 'neighbour': 'm', 'nok': 'f', 'mali': 'f', 'seller': 'f', 'lady': 'f', 'cook': 'f', 'host': 'f', 'agent': 'f', 'doctor': 'f'}; cast = sorted({'tom', 'mali', f['partner'], f['guest'], f['asker']}, key=list(voice).index)
    host, asker = voice[f['partner']], voice[f['asker']]
    said = '\n'.join(f"    [{(',' + chr(10) + '      ').join('{ who: ' + q(w) + ', ' + line(s, voice[w]) + ' }' for w, s in part)}]{',' if i < len(flow) - 1 else ''}" for i, part in enumerate(flow))
    ex = [f"    {{ {line(a[1], host)}, pose: '{a[2]}',\n      m: {{ {line(b[1], 'm', 'm')}, pose: '{b[2]}' }},\n      f: {{ {line(b[1], 'f', 'f')}, pose: '{b[2]}' }} }}" for a, b in zip(scene[::2], scene[1::2])]
    def ask(x):
        two = [x[1], x[2] if len(x) > 2 else x[1]]
        return '{ ' + ',\n        '.join(f"{k}: {{ who: '{f['asker']}', {line(x[0], asker, k)}, pose: 'give', answer: {{ {line(two[k == 'f'], k, k)} }} }}" for k in 'mf') + ' }'
    return f"""// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({{
  id: '{f['id']}',
  topic: '{f['topic']}',
  title: {q(f['title'])},
  cast: {{ {', '.join(f"{w}: {{ voice: '{voice[w]}' }}" for w in cast)} }},
  place: '{f['place']}',
  things: {f['things']},
  left: 'tom', right: '{f['right']}', guest: '{f['guest']}',
  partner: '{f['partner']}',
  learner: {{ m: {{ who: 'tom' }}, f: {{ who: 'mali' }} }},
{'  // ' + f['note'] + chr(10) if 'note' in f else ''}  groups: [
{chr(10).join('    [' + ', '.join(q(w) for w in g.split()) + '],' for g in f['groups'].split(' | '))[:-1]}
  ],
  flow: [
{said}
  ],
{variations(int(f['id'][6:]))}  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // {f['dialog']}
  scene: [
{(',' + chr(10)).join(ex)}
  ],
  questions: {{
    about: [
      {(',' + chr(10) + '      ').join(ask(x) for x in about)}
    ],
    own: [
      {ask(own[0])}
    ]
  }}
}});
"""
if __name__ == '__main__':
    for block in open(sys.argv[1]).read().split('\n---\n'):
        n = int(re.search(r'id lesson(\d+)', block)[1]); open(f'lessons/{n:02}.js', 'w').write(build(block)); print(f'lessons/{n:02}.js')
