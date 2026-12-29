#!/usr/bin/env python3
"""Puts the words of some lessons from tools/lessons/words-17-32.txt into words.js: python3 tools/add_words.py 17 20 [words.js]"""
import re, sys
first, last = int(sys.argv[1]), int(sys.argv[2]); path = sys.argv[3] if len(sys.argv) > 3 else 'words.js'
q = lambda s: '"' + s + '"' if "'" in s else "'" + s + "'"
js, out, n = open(path).read(), '', 0
for row in open('tools/lessons/words-17-32.txt').read().split('\n'):
    if row.startswith('## '):
        n = int(row[3:])
        if first <= n <= last: out += f'\n\n  // Lesson {n}\n'
    elif '|' in row and first <= n <= last:
        i, th, say, en, look, *tile = row.split('|')
        assert not re.search(r"^  '" + i + "':", js, re.M), i + ' is there already'
        (th, *ths), (say, *says) = th.split(', '), say.split(', ')  # after a comma: other forms of the word
        forms = ', forms: { ' + ', '.join(f'{q(a)}: {q(b)}' for a, b in zip(ths, says)) + ' }' if ths else ''
        out += f"  {q(i) + ':':<14} {{ th: {q(th)}, say: {q(say)}, en: {q(en)}, look: {q(look)}" + (f', tile: {q(tile[0])}' if tile else '') + forms + ' },\n'
end = re.search(r"\n\};\n// Names", js).start()
open(path, 'w').write(js[:end].rstrip().rstrip(',') + ',' + out.rstrip().rstrip(',') + js[end:])
