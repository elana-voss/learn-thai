// The real recordings, under the strict rules of phones.
import { expect, test } from '@playwright/test';
import { skip } from './help.mjs';

// Notes every clip the library plays: how long it took to start, and whether it was ready in memory.
const watch = page => page.addInitScript(() => {
  window.plays = []; window.spoken = [];
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], addEventListener() {}, cancel() {}, speak(u) { spoken.push(u.text); u.onend?.(); } } });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  document.addEventListener('DOMContentLoaded', () => {
    const play = Howl.prototype.play;
    Howl.prototype.play = function (...a) {
      const t = performance.now(), p = { src: this._src, memory: this._webAudio && this.state() === 'loaded' }, id = play.apply(this, a);
      plays.push(p); this.once('play', () => { p.lag = performance.now() - t; }, id);
      return id;
    };
  });
});
const open = async page => { await page.goto('/'); await page.click('.list [data-id]'); };

test('clips play at once from memory, even on a slow connection', async ({ page, context }) => {
  await watch(page);
  const net = await context.newCDPSession(page);
  await net.send('Network.enable');
  await net.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 80000, uploadThroughput: 80000 });
  await open(page);
  await expect(page.locator('#begin')).toBeDisabled();
  await page.click('#begin', { timeout: 20000 });
  await expect.poll(() => page.evaluate(() => plays.length), { timeout: 30000 }).toBeGreaterThan(1);
  for (const p of await page.evaluate(() => window.plays.slice(0, -1))) { expect(p.memory, p.src).toBe(true); expect(p.lag).toBeLessThan(400); }
  expect(await page.evaluate(() => spoken)).toEqual([]);
});

test('a call that takes the sound away pauses the lesson, and it wakes up again', async ({ page }) => {
  await watch(page); await open(page);
  await page.click('#begin');
  await expect(page.locator('#cue[data-is=listen]')).toBeVisible();
  await page.evaluate(() => Howler.ctx.suspend());
  await expect(page.locator('#pause')).toHaveText('Play');
  const n = await page.evaluate(() => plays.length);
  await page.click('#pause');
  await expect.poll(() => page.evaluate(() => plays.length)).toBe(n + 1);
  await expect.poll(() => page.evaluate(() => plays.length), { timeout: 8000 }).toBe(n + 2); // and goes on
});

test('recording yourself plays the original, then you', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await watch(page); await open(page);
  await page.click('#begin'); while (!await page.locator('#rec').count()) await skip(page); // to saying the first word
  await page.click('#rec');
  await expect(page.locator('#rec')).toHaveText('Stop');
  await expect(page.locator('#pause')).toBeHidden(); // one Stop, not two
  await expect(page.locator('#guide')).toHaveText('Say it, then tap Stop');
  await page.waitForTimeout(800);
  const n = await page.evaluate(() => plays.length);
  await page.click('#rec');
  await expect(page.locator('#rec')).toHaveText('Compare');
  await expect.poll(() => page.evaluate(() => plays.length), { timeout: 10000 }).toBe(n + 2);
  expect(await page.evaluate(() => plays.at(-1).src)).toMatch(/^blob:/);
  await expect(page.locator('#next.ready')).toBeVisible({ timeout: 10000 });
  await page.click('#cue'); // heard again, it can be recorded again
  await expect(page.locator('#rec')).toHaveText('Record');
});

test('slower keeps the pitch and still plays', async ({ page }) => {
  await watch(page); await open(page);
  await page.click('#begin'); await page.click('.stops [aria-label="Dialog"]'); await page.click('[data-s=m]');
  await page.click('#slow');
  await page.click('#next');
  await expect.poll(() => page.evaluate(() => plays.some(p => !p.memory && p.lag > 0)), { timeout: 10000 }).toBe(true);
  expect(await page.evaluate(() => spoken)).toEqual([]);
});

test('the pause is worked out from the real length of the recording', async ({ page }) => {
  await page.goto('/');
  const [short, long, none] = await page.evaluate(async () => {
    await Sound.load([['m', 'ไม่ใช่ครับ'], ['f', 'คุณสบายดีไหมคะ']]);
    return [Sound.length('ไม่ใช่ครับ', 'm'), Sound.length('คุณสบายดีไหมคะ', 'f'), Sound.length('ไม่มีเสียง', 'm')];
  });
  expect(short).toBeGreaterThan(400); expect(long).toBeGreaterThan(short + 200); expect(long).toBeLessThan(2500);
  expect(none).toBeGreaterThan(400);
});
