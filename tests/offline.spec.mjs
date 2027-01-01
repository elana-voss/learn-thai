// The app is saved on the device at the first visit, works without a connection, and changes to a newer version at the next start.
import { test, expect } from '@playwright/test';
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs'; import { extname } from 'node:path';
test.use({ serviceWorkers: 'allow' });
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
// A server of its own, in a folder like on GitHub Pages. change: other contents for a file.
const serve = async change => {
  const s = createServer((q, a) => {
    const f = q.url.split('?')[0].replace('/learn-thai/', '') || 'index.html';
    try { const body = change[f] ?? readFileSync(f); a.writeHead(200, { 'content-type': TYPE[extname(f)] || 'text/plain' }).end(body); } catch { a.writeHead(404).end(); }
  });
  await new Promise(r => s.listen(0, r)); return { url: `http://localhost:${s.address().port}/learn-thai/`, stop: () => { s.closeAllConnections(); return new Promise(r => s.close(r)); } };
};
test('saved at the first visit, then everything works without a connection', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(String(e)));
  const server = await serve({});
  await page.goto(server.url);
  await expect(page.locator('#offline')).toContainText('Saving');
  await expect(page.locator('#offline')).toContainText('now works offline', { timeout: 60_000 });
  await server.stop();
  await page.reload();
  await expect(page.locator('.list [data-id]')).toHaveCount(32);
  await expect(page.locator('#offline')).toHaveCount(0);
  const missing = await page.evaluate(async () => {
    const bad = []; await document.fonts.ready;
    for (const f of new Set(Object.values(CLIPS).map(c => c[0]))) if (!await fetch(`audio/packs/${f}.mp3`).then(r => r.ok, () => false)) bad.push(f);
    for (const f of ['sounds/right.mp3', 'sounds/wrong.mp3']) if (!await fetch(f).then(r => r.ok, () => false)) bad.push(f);
    return bad;
  });
  expect(missing).toEqual([]);
  await page.click('.list [data-id="lesson32"]'); await page.click('#begin');
  await expect(page.locator('#stage svg').first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => Howler._howls.some(h => h.playing())), { timeout: 15_000 }).toBe(true); // a real recording is heard
  expect(errors).toEqual([]);
});
for (const inLesson of [false, true]) test(`a newer version is saved in the background and used ${inLesson ? 'at the next start, not during a lesson' : 'at once on the untouched list'}; progress stays`, async ({ page }) => {
  const change = {}, server = await serve(change), colour = page.locator('meta[name=theme-color]');
  await page.goto(server.url);
  await expect(page.locator('#offline')).toContainText('now works offline', { timeout: 60_000 });
  await page.evaluate(() => localStorage.setItem('kept', 'yes'));
  // The newer version: another colour, and an sw.js that knows it.
  const { createHash } = await import('node:crypto'), old = readFileSync('index.html'), html = Buffer.from(String(old).replace('content="#ffffff"', 'content="#fffffe"'));
  const sha = b => createHash('sha256').update(b).digest('base64'), md5 = b => createHash('md5').update(b).digest('hex');
  change['index.html'] = html; change['sw.js'] = readFileSync('sw.js', 'utf8').replace(sha(old), sha(html)).replace(md5(old), md5(html));
  await page.reload();
  if (inLesson) {
    await page.click('.list [data-id="lesson1"]');
    await expect.poll(() => page.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()).waiting), { timeout: 60_000 }).toBe(true);
    await expect(page.locator('#begin')).toBeVisible(); await expect(colour).toHaveAttribute('content', '#ffffff'); // still the old one
    await page.reload();
  }
  await expect(colour).toHaveAttribute('content', '#fffffe', { timeout: 60_000 });
  await expect(page.locator('#offline')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('kept'))).toBe('yes');
  await server.stop();
});
