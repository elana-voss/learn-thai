// The button that starts a lesson fills while its sound is loading, and can be tapped when it is full.
import { test, expect } from '@playwright/test';
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs'; import { extname } from 'node:path';
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg' };
// Hands out the recordings in ten pieces, wait ms apart. wait = Infinity: only the first piece ever comes.
const serve = async wait => {
  const s = createServer(async (q, a) => {
    const f = q.url.slice(1).split('?')[0] || 'index.html'; let b;
    try { b = readFileSync(f); } catch { a.writeHead(404).end(); return; }
    a.writeHead(200, { 'content-type': TYPE[extname(f)] || 'application/octet-stream' });
    if (!f.startsWith('audio/packs') || !wait) { a.end(b); return; }
    for (let i = 0; i < 10; i++) { a.write(b.subarray(b.length * i / 10, b.length * (i + 1) / 10)); if (wait === Infinity) return; await new Promise(r => setTimeout(r, wait)); }
    a.end();
  });
  await new Promise(r => s.listen(0, r)); return { url: `http://localhost:${s.address().port}/`, stop: () => { s.closeAllConnections(); s.close(); } };
};
const part = b => b.evaluate(e => parseFloat(e.style.getPropertyValue('--part')));
test('slow sound: the button fills step by step, does nothing when tapped, then starts the lesson', async ({ page }) => {
  const s = await serve(200); await page.goto(s.url); await page.click('.list [data-id="lesson1"]');
  const b = page.locator('#begin'), seen = [];
  await expect(b).toHaveClass(/loading/); await expect(b).toBeDisabled(); await expect(b).toContainText('Start the lesson');
  await b.click({ force: true }); await expect(b).toBeVisible();
  while (await b.isDisabled()) { seen.push(await part(b)); await page.waitForTimeout(100); }
  expect(seen).toEqual([...seen].sort((x, y) => x - y)); expect(new Set(seen).size).toBeGreaterThan(5); expect(seen[0]).toBeLessThan(50); expect(Math.max(...seen)).toBeGreaterThan(80);
  await expect(b).not.toHaveClass(/loading/); await expect(page.locator('.fill')).toHaveCount(0); await expect(b).toHaveText('Start the lesson');
  await b.click(); await expect(page.locator('#stepname')).toHaveText('Part 1'); s.stop();
});
test('sound that is there at once: no sign of loading', async ({ page }) => {
  const s = await serve(0);
  await page.addInitScript(() => { window.signs = 0; new MutationObserver(() => { if (document.querySelector('.loading')) signs++; }).observe(document, { subtree: true, childList: true, attributes: true }); });
  await page.goto(s.url); await page.click('.list [data-id="lesson1"]'); await expect(page.locator('#begin')).toBeEnabled(); expect(await page.evaluate(() => signs)).toBe(0); s.stop();
});
test('sound that stops arriving: after ten seconds it says so and offers to try again', async ({ page }) => {
  const s = await serve(Infinity); await page.goto(s.url); await page.click('.list [data-id="lesson1"]');
  await expect(page.locator('#begin')).toHaveClass(/loading/); await expect(page.locator('#begin')).toHaveText('Try again', { timeout: 13_000 }); await expect(page.locator('.note')).toContainText('could not be loaded'); s.stop();
});
