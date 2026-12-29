// Draws the app's icons from the picture of the word Thai: node tools/icons.mjs
import { chromium } from '@playwright/test'; import { readFileSync } from 'node:fs';
const [bg, draw] = new Function(readFileSync('words.js', 'utf8') + readFileSync('art.js', 'utf8') + ';return PICS.thai')();
const b = await chromium.launch(), p = await b.newPage();
// [file, size, part of the square that the picture fills]. Android cuts a maskable icon to a circle, so its picture is smaller.
for (const [name, size, part] of [['192', 192, 1], ['512', 512, 1], ['maskable-512', 512, .74], ['apple-180', 180, 1]]) {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(`<style>*{margin:0}svg{display:block}</style><svg viewBox="0 0 200 200" width="${size}" height="${size}"><path fill="${bg}" d="M0 0h200v200H0z"/><g transform="translate(${100 - 100 * part} ${part < 1 ? 200 - 200 * part : 0}) scale(${part})">${draw()}</g></svg>`);
  await p.screenshot({ path: `icons/${name}.png` });
}
await b.close();
