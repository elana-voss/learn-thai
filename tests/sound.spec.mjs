// The real recordings, under the strict rules of phones.
import { expect, test } from '@playwright/test';

const watch = () => {
  window.plays = []; window.spoken = [];
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [], addEventListener() {}, cancel() {}, speak(u) { spoken.push(u.text); u.onend?.(); } } });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { const t = performance.now(), p = { memory: this.src.startsWith('blob:') }; plays.push(p); window.player = this; this.addEventListener('playing', () => { p.lag = performance.now() - t; }, { once: true }); return play.call(this); };
};

test('clips play at once, even on a slow connection', async ({ page, context }) => {
  await page.addInitScript(watch);
  const net = await context.newCDPSession(page);
  await net.send('Network.enable');
  await net.send('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 80000, uploadThroughput: 80000 });
  await page.goto('/'); await page.click('.list button');
  await expect(page.locator('#begin')).toBeDisabled();
  await page.click('#begin', { timeout: 20000 });
  await expect.poll(() => page.evaluate(() => plays.length), { timeout: 20000 }).toBeGreaterThan(5);
  const plays = await page.evaluate(() => window.plays.slice(0, -1));
  for (const p of plays) { expect(p.memory).toBe(true); expect(p.lag).toBeLessThan(400); }
  expect(await page.evaluate(() => spoken)).toEqual([]);
});

test('a call that stops the sound pauses the lesson', async ({ page }) => {
  await page.addInitScript(watch);
  await page.goto('/'); await page.click('.list button');
  await page.click('#begin');
  await expect(page.locator('#cue[data-is=listen]')).toBeVisible();
  await page.evaluate(() => player.pause());
  await expect(page.locator('#pause')).toHaveText('Resume');
  const n = await page.evaluate(() => plays.length);
  await page.click('#pause');
  await expect.poll(() => page.evaluate(() => plays.length)).toBe(n + 1);
});

test('recording yourself plays the original, then you', async ({ page, context }) => {
  await context.grantPermissions(['microphone']);
  await page.addInitScript(watch);
  await page.goto('/'); await page.click('.list button');
  await page.click('#begin'); await page.click('.stops button:nth-child(4)');
  await page.click('#rec');
  await expect(page.locator('#rec')).toHaveText('Stop');
  await page.waitForTimeout(800);
  const n = await page.evaluate(() => plays.length);
  await page.click('#rec');
  await expect(page.locator('#rec')).toHaveText('Compare');
  await expect.poll(() => page.evaluate(() => plays.length), { timeout: 10000 }).toBe(n + 2);
  await expect(page.locator('#next.ready')).toBeVisible({ timeout: 10000 });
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
