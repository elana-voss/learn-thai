// Goes through every screen of every lesson at two phone sizes: nothing may be cut off, scroll, or lie outside. Run it for new lessons: npx playwright test screens
// In another language: IN=de npx playwright test screens
import { skip, test, expect } from './help.mjs';
const check = () => {
  const out = [], h = document.documentElement, w = h.clientWidth;
  if (h.scrollWidth > w) out.push('scrolls sideways');
  if (document.querySelector('.dock') && h.scrollHeight > h.clientHeight + 1) out.push('scrolls down by ' + (h.scrollHeight - h.clientHeight));
  for (const e of document.querySelectorAll('button, h1, h2, p:not(.sr)')) {
    const r = e.getBoundingClientRect();
    if (r.width && !e.closest('#row') && (r.left < -1 || r.right > w + 1)) out.push('outside: ' + (e.id || e.textContent).slice(0, 40));
    if (e.id !== 'stepname' && e.scrollWidth > e.clientWidth + 1 && !e.matches('.stops *, .cue')) out.push('cut off: ' + (e.id || e.textContent).slice(0, 40));
  }
  for (const t of document.querySelectorAll('#stage svg text')) { const s = t.ownerSVGElement, b = t.getBBox(); if (s.viewBox.baseVal.width === 200 && !t.closest('[transform]') && (b.x < 3 || b.x + b.width > 197)) out.push('word too wide: ' + t.textContent); }
  const scene = document.querySelector('#pic .street'); if (scene && scene.getBoundingClientRect().height < 150) out.push('scene only ' + Math.round(scene.getBoundingClientRect().height) + ' high');
  const name = document.querySelector('#stepname'); if (name && name.scrollWidth > name.clientWidth && getComputedStyle(name).visibility === 'visible') out.push('step name cut off: ' + name.textContent);
  for (const id of ['letters', 'meaning']) { const e = document.getElementById(id); if (e && !e.hidden && (/undefined|NaN|[{<>}]/.test(e.textContent) || e.textContent === 'null' && document.documentElement.lang !== 'de')) out.push('odd text: ' + e.textContent); }
  return out;
};
const IN = process.env.IN || 'en';
for (const [width, height] of [[320, 568], [360, 640], [390, 700]]) for (let lesson = 1; lesson <= 32; lesson++) test(`every screen of lesson ${lesson} at ${width}${IN === 'en' ? '' : ' in ' + IN}`, async ({ app }) => {
  const { page } = app, found = {}; let n = 0;
  await page.setViewportSize({ width, height });
  await app.open({ all: true, lesson, speed: 30, lag: 60000, length: 1 });
  await page.evaluate(lang => { const s = JSON.parse(localStorage.getItem('learn-thai')) || {}; localStorage.setItem('learn-thai', JSON.stringify({ v: 9, speaker: 'm', lessons: {}, words: {}, ...s, lang, meaning: true, letters: true })); }, IN);
  await page.reload(); await page.click(`.list [data-id="lesson${lesson}"]`);
  const look = async where => { n++; for (const x of await page.evaluate(check)) (found[x] ??= []).push(where); };
  await look('start'); await page.click('#begin');
  const steps = await page.locator('.stops button').evaluateAll(b => b.map(x => x.getAttribute('aria-label')));
  for (const [at, s] of steps.entries()) {
    const byHand = at >= steps.length - 3; // variations, dialog, your turn
    await page.evaluate(d => { window.lag = d ? 1 : 60000; }, byHand);
    await app.jump(s);
    for (let i = 0; i < 60; i++) {
      await page.waitForTimeout(byHand ? 45 : 4);
      await look(`${s} ${i}`);
      if (await page.locator('.lead').count() || await app.step().catch(() => s) !== s) break;
      if (await page.locator('.pick').count()) { await page.evaluate(() => document.querySelector('#next').click()); continue; }
      await skip(page);
    }
  }
  expect(found).toEqual({}); expect(n).toBeGreaterThan(60);
});
