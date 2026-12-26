import { expect, test } from './help.mjs';

const answers = async (app, until) => {
  const { page } = app;
  while (await app.step() !== until) {
    const id = await page.evaluate(() => {
      const g = document.querySelector('.pick:not(.held)');
      if (!g || document.querySelector('.tile.right')) return null;
      return [...g.querySelectorAll('.tile')].map(x => x.dataset.id).find(i => WORDS[i].th === said.at(-1)) || null;
    });
    if (id) await page.evaluate(i => document.querySelector(`.pick:not(.held) .tile[data-id="${i}"]`)?.click(), id);
    await page.waitForTimeout(5);
  }
};

test('a whole lesson runs by itself from start to end', async ({ app }) => {
  const { page } = app;
  await app.open();
  await page.click('#begin');
  await expect.poll(app.step, { timeout: 30000 }).toBe('New words');
  await answers(app, 'Say it');
  await expect.poll(app.step, { timeout: 30000 }).toBe('Sentences');
  for (const parts of await page.evaluate(() => LESSONS[0].build.map(s => s.parts))) {
    await page.waitForFunction(p => p.every(id => document.querySelector(`.grid .tile[data-id="${id}"]:not(.used)`)) && !document.querySelector('.slot.full'), parts);
    for (const id of parts) await app.tap(id);
  }
  await expect(page.locator('#all')).toBeVisible({ timeout: 30000 });
  const p = (await app.saved()).lessons.lesson1;
  expect(p.done).toEqual([0, 1, 2, 3, 4, 5]);
  expect(p.missed).toEqual([]);
});

test('a wrong pick waits, counts as missed and is asked again; skipping counts as nothing', async ({ app }) => {
  const { page } = app;
  await app.open();
  await page.click('#begin'); await app.jump(2);
  for (let i = 0; i < 3; i++) await page.click('#next');
  await app.question();
  const missed = await app.asked(), other = await page.evaluate(m => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== m).dataset.id, missed);
  await app.tap(other);
  await page.waitForTimeout(400);
  await expect(page.locator('.tile.right')).toHaveAttribute('data-id', missed);
  await page.click('#next');
  await app.question();
  const skipped = await app.asked();
  await page.click('#next');
  await app.question();
  expect((await app.saved()).lessons.lesson1.missed).toEqual([missed]);
  expect(skipped).not.toBe(missed);
});

test('a mistake in a sentence counts at once', async ({ app }) => {
  const { page } = app;
  await app.open();
  await page.click('#begin'); await app.jump(5);
  await app.tap('what');
  expect((await app.saved()).lessons.lesson1.missed).toEqual(['friend']);
});

test('pause, resume, back and replay', async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 30, length: 200 });
  await page.click('#begin');
  await expect.poll(app.said).toBe(1);
  await page.click('#pause');
  await page.waitForTimeout(900);
  expect(await app.said()).toBe(1);
  await page.click('#pause');
  await expect.poll(app.said).toBe(2);
  await app.jump(2);
  await page.click('#next');
  await page.click('#back'); await page.click('#back');
  expect(await app.step()).toBe('Listen');
  await app.jump(4);
  const n = await app.said();
  await expect.poll(app.said).toBeGreaterThan(n);
  const before = await app.said();
  await page.click('#cue');
  await expect.poll(app.said).toBe(before + 1);
});

test('the lesson waits while the app is hidden', async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 10, length: 100 });
  await page.click('#begin');
  await expect.poll(app.said).toBe(1);
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  const n = await app.said();
  await page.waitForTimeout(1200);
  expect(await app.said()).toBe(n);
  await expect(page.locator('#pause')).toHaveText('Resume');
});

for (const [step, forward] of [[1, 4], [2, 5], [4, 6], [5, 2], [6, 3]]) test(`leaving step ${step} and coming back continues at the same item`, async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 5000 });
  await page.click('#begin'); await app.jump(step);
  for (let i = 0; i < forward; i++) await page.click('#next');
  const at = (await app.saved()).lessons.lesson1.at, screen = () => page.locator('#stage .work, #stage .scene').first().innerHTML();
  const before = await screen();
  await page.reload();
  await page.click('#go');
  expect((await app.saved()).lessons.lesson1.at).toEqual(at);
  if (step !== 2 && step !== 5) expect(await screen()).toBe(before);
});

test('progress saved by the first version is kept', async ({ app }) => {
  await app.open({ saved: { 'learn-thai:lesson1': { step: 3, speaker: 'f', done: [0, 1, 2], missed: ['mai'], meaning: true, lastStep: 3 } } });
  await expect(app.page.locator('#begin')).toHaveText('Continue the lesson');
  await expect(app.page.locator('[data-s=f]')).toHaveAttribute('aria-pressed', 'true');
  await app.page.click('#begin');
  expect(await app.step()).toBe('Say it');
});

test('works when the browser refuses to save', async ({ app }) => {
  await app.page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('refused'); } }); });
  await app.open();
  await app.page.click('#begin');
  await expect.poll(app.step, { timeout: 30000 }).toBe('New words');
});

test('the list: what is done, what is next, and each lesson keeps its own progress', async ({ app }) => {
  const { page } = app, row = n => page.locator('.list button').nth(n - 1);
  await app.open({ second: true, list: true });
  await expect(page.locator('.list button')).toHaveCount(2);
  await expect(row(1)).toHaveClass('now');
  await expect(page.locator('#go')).toHaveText('Start');
  await row(2).click(); // nothing is locked
  await page.click('#begin'); await app.jump(4);
  await page.click('.home');
  await expect(row(2)).toHaveClass('now');
  await expect(row(1)).toHaveClass('open');
  await page.click('#go');
  expect(await app.step()).toBe('Say it');
});

test('steps that were jumped over are offered again, and only then is the lesson done', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 2, speaker: 'm', meaning: false, lessons: { lesson1: { step: 6, at: null, done: [3, 4, 5], missed: [] } } } } });
  await expect(page.locator('.list small').first()).toHaveText('3 of 6 steps done');
  await page.click('#go');
  expect(await app.step()).toBe('Listen');
});

test('a finished lesson stays marked when it is repeated', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 2, speaker: 'm', meaning: false, lessons: { lesson1: { step: 6, at: null, done: [0, 1, 2, 3, 4, 5], missed: ['you'] } } } } });
  await expect(page.locator('#go')).toHaveCount(0);
  await page.click('.list button');
  await expect(page.locator('#begin')).toHaveText('Start the lesson');
  await page.click('#begin'); await page.click('.home');
  await expect(page.locator('.list small').first()).toHaveText('Done');
});
