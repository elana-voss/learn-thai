#!/usr/bin/env python3
"""Collects what is new for the test card in ~/c. Recordings get short numbers there, so that the list of files stays short.
audio/card.json remembers which recording has which name on the card. Prints the new and the deleted files."""
import json, os, shutil
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
out = os.path.expanduser('~') + '/c' if os.path.expanduser('~') != '/root' else '/home/claude/c'
card = json.load(open('audio/card.json')); clips = json.loads(open('audio/clips.js').read().split('const CLIPS = ')[1].rstrip().rstrip(';'))
shutil.rmtree(out, ignore_errors=True); os.makedirs(out); n = card.pop('last'); used = set(clips.values()); new = []
gone = [card.pop(f) for f in list(card) if f not in used]
for f in clips.values():
    if f not in card: n += 1; card[f] = f'{n}.mp3'; shutil.copy('audio/' + f, f'{out}/{n}.mp3'); new.append(n)
open(out + '/clips.js', 'w').write('const CLIPS = ' + json.dumps({k: card[f] for k, f in clips.items()}, ensure_ascii=False, separators=(',', ':')) + ';\n')
json.dump({'last': n, **card}, open('audio/card.json', 'w'), indent=0)
print('new:', f'{new[0]}-{new[-1]}' if new else '-', '| deleted:', gone)
