// Things that go wrong in real life: the app is hidden or left in the middle, tapped twice, open in two tabs, or without sound. (Bug hunt of 30 December 2026)
import { expect, skip, test } from './help.mjs';
const see = (page, hidden) => page.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, value: h }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
const saved = x => ({ 'learn-thai': { v: 9, own: {}, speaker: 'm', words: {}, lessons: {}, ...x } }), word = { since: 1, last: null, due: 1, again: false, card: null };
const wrong = async app => { const id = await app.asked(), other = await app.page.evaluate(id => [...document.querySelectorAll('.pick .tile')].map(x => x.dataset.id).find(x => x !== id), id); await app.tap(other); return id; };
const ALL = ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'vary', 'dialog', 'talk'];

test('the voice button after a right answer: it is said once more, then it goes on', async ({ app }) => {
  const { page } = app; await app.open({ speed: 1, length: 300 }); await page.click('#begin'); while (!await page.locator('.pick').count()) await skip(page);
  await expect(page.locator('.grid')).not.toHaveClass(/held/, { timeout: 9000 }); const n = await app.said(); expect(n).toBeGreaterThan(0);
  await app.tap(await app.asked()); await page.click('#cue'); await page.waitForTimeout(100); expect(await app.said()).toBe(n + 1);
  await expect(page.locator('.tile.right')).toHaveCount(0, { timeout: 4000 });
});
test('Variations: hidden while the sentence is coming or being said, it can be tapped and heard again', async ({ app }) => {
  const { page } = app, grid = page.locator('.grid'); await app.open({ speed: 1, length: 1200 }); await page.click('#begin'); await app.jump('Variations');
  await page.waitForTimeout(200); await see(page, true); await see(page, false); await page.waitForTimeout(1800); expect(await app.said()).toBe(0); await expect(grid).not.toHaveClass(/held/);
  await page.locator('.grid .tile').first().click(); await expect.poll(app.said).toBe(1);
  await see(page, true); await see(page, false); await expect(grid).not.toHaveClass(/held/); await expect(page.locator('#cue')).toHaveAttribute('data-is', 'idle');
});
test('hidden after a wrong answer: only Next is there, not Play on top of it', async ({ app }) => {
  const { page } = app; await app.open({ speed: 20, length: 2000 }); await page.click('#begin'); while (!await page.locator('.pick').count()) await skip(page);
  await page.waitForFunction(() => document.querySelector('#cue')?.dataset.is === 'listen' && said.length); await wrong(app); await page.waitForTimeout(150); await see(page, true); await see(page, false);
  await expect(page.locator('#next')).toHaveClass(/ready/); await expect(page.locator('#pause')).toHaveClass(/off/);
});
test('the voice button while recording: the recording ends and the button says Record again', async ({ app }) => {
  const { page } = app; await app.open({ speed: 2, length: 500 }); await page.click('#begin'); while (!await page.locator('#rec').count()) await skip(page);
  await page.click('#rec'); await expect(page.locator('#rec')).toHaveText('Stop'); await page.click('#cue'); await expect(page.locator('#rec')).toHaveText('Record'); await expect(page.locator('#rec')).not.toHaveClass(/live/);
});
test('leaving Part 6 of lesson 1 and coming back continues at the same item', async ({ app }) => {
  const { page } = app; await app.open({ speed: 20 }); await page.click('#begin'); await app.jump('Part 6'); for (let i = 0; i < 4; i++) { await page.waitForTimeout(30); await skip(page); }
  await page.click('.home'); const i = (await app.saved()).lessons.lesson1.at.i; expect(i).toBeGreaterThan(0); await page.click('#go'); await page.waitForTimeout(60); expect((await app.saved()).lessons.lesson1.at.i).toBe(i);
});
test('two tabs: the one that was in the background takes over what the other saved', async ({ app, context }) => {
  const { page } = app; await app.open({ list: true, all: true, saved: saved() }); const b = await context.newPage(); await b.goto('/'); await see(page, true);
  await b.click('.list [data-id=lesson1]'); await b.click('#begin'); await b.click('.stops [aria-label="Part 3"]'); const now = () => b.evaluate(() => JSON.parse(localStorage.getItem('learn-thai')).lessons.lesson1.step); expect(await now()).toBe('part3');
  await Promise.all([page.waitForEvent('load'), see(page, false)]); await expect(page.locator('#go')).toHaveText('Continue'); await page.click('#about'); await page.click('#none'); expect(await now()).toBe('part3');
});
test('a double tap on a country does not choose a job as well', async ({ app }) => {
  const { page } = app; await app.open({ list: true, all: true }); await page.click('#tell'); const b = await page.locator('[data-id=austria]').boundingBox();
  await page.mouse.click(b.x + 50, b.y + 50); await page.mouse.click(b.x + 50, b.y + 50); await expect(page.locator('h1')).toHaveText('What do you do?'); expect((await app.saved()).own).toEqual({ country: 'austria' });
});
test('Example is there only once the question about you was heard', async ({ app }) => {
  const { page } = app, b = page.locator('#answer'); await app.open({ speed: 1, length: 600, list: true, saved: saved({ last: 'lesson1', lessons: { lesson1: { step: 'talk', at: 3, done: ALL.slice(0, 8), missed: [] } } }) });
  await page.click('#go'); await expect(b).toHaveClass(/off/); await page.click('#next'); await page.waitForTimeout(200); await expect(b).toHaveClass(/off/); await expect(b).not.toHaveClass(/off/, { timeout: 3000 });
});
test('an answer counts at once, even if the learner leaves straight away', async ({ app }) => {
  const { page } = app; await app.open({ all: true, list: true, speed: 5, saved: saved({ words: { hello: word, what: word, who: word, name: word } }) });
  await page.click('#review'); await app.question(); const id = await wrong(app); await page.click('.home'); expect((await app.saved()).words[id].last).not.toBeNull();
});
test('a lesson whose review was jumped over is done all the same', async ({ app }) => {
  const { page } = app; await app.open({ all: true, list: true, saved: saved({ last: 'lesson2', words: { hello: { ...word, last: 1, due: 99999, card: {} } }, lessons: { lesson1: { step: 'end', at: null, done: ALL, missed: [] }, lesson2: { step: 'end', at: null, done: ALL, missed: [] } } }) });
  await expect(page.locator('[data-id=lesson2]')).toContainText('Done'); await expect(page.locator('h1')).toHaveText('Come in, sit down');
});
test('Skip them: old mistakes are forgotten and the lesson begins', async ({ app }) => {
  const { page } = app; await app.open({ all: true, lesson: 2, saved: saved({ words: { hello: word }, lessons: { lesson2: { step: null, at: null, done: [], missed: ['eat'] } } }) });
  await page.click('#skip'); await expect(page.locator('#stepname')).toHaveText('Part 1'); expect((await app.saved()).lessons.lesson2.missed).toEqual([]);
});
test('a browser that keeps nothing: the list says so', async ({ app }) => {
  await app.page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('full'); }; }); await app.open({ list: true }); await expect(app.page.locator('.note')).toContainText('does not keep your progress');
});
test('large text: the instruction stays inside its strip', async ({ app }) => {
  const { page } = app; await page.setViewportSize({ width: 360, height: 700 }); await app.open(); await page.addStyleTag({ content: '#guide{font-size:24px}' }); await page.click('#begin'); await app.jump('Variations');
  expect(await page.evaluate(() => { const g = document.querySelector('#guide').getBoundingClientRect(), p = document.querySelector('#guide p').getBoundingClientRect(); return p.top >= g.top && p.bottom <= g.bottom; })).toBe(true);
});
test('no sound to be had and no Thai voice: it says so and offers to try again', async ({ page }) => {
  let block = true; await page.route('**/audio/packs/*', r => block ? r.abort() : r.continue()); await page.goto('/'); await page.click('.list [data-id=lesson1]');
  await expect(page.locator('#begin')).toHaveText('Try again'); await expect(page.locator('.note')).toBeVisible(); block = false; await page.click('#begin');
  await expect(page.locator('#begin')).toHaveText('Start the lesson'); await expect(page.locator('#begin')).toBeEnabled(); await expect(page.locator('.note')).toHaveCount(0);
});
