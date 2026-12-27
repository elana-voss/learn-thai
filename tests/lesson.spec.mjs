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

for (const lesson of [1, 2]) test(`lesson ${lesson} runs by itself from start to end`, async ({ app }) => {
  const { page } = app;
  await app.open({ all: true, lesson });
  await page.click('#begin');
  await expect.poll(app.step, { timeout: 30000 }).toBe('New words'); // with nothing to review, that step passes by itself
  await answers(app, 'Say it');
  await expect.poll(app.step, { timeout: 60000 }).toBe('Sentences');
  for (const parts of await page.evaluate(n => LESSONS[n - 1].build.map(s => s.parts), lesson)) {
    await page.waitForFunction(p => p.every(id => document.querySelector(`.grid .tile[data-id="${id}"]:not(.used)`)) && !document.querySelector('.slot.full'), parts);
    for (const id of parts) await app.tap(id);
  }
  await expect(page.locator('#all')).toBeVisible({ timeout: 30000 });
  const p = (await app.saved()).lessons['lesson' + lesson];
  const story = await page.evaluate(n => (LESSONS[n - 1].story || []).flatMap(s => s.lines.map(l => l.th)), lesson);
  expect(p.done).toEqual([...(lesson > 1 ? ['review'] : []), 'words', 'tones', 'say', 'build', 'dialog', 'talk', ...(story.length ? ['story'] : [])]);
  if (story.length) expect((await page.evaluate(() => said)).slice(-story.length)).toEqual(story);
  expect(p.missed).toEqual([]);
});

test('a wrong pick waits, counts as missed and is asked again; skipping counts as nothing', async ({ app }) => {
  const { page } = app;
  await app.open();
  await page.click('#begin'); await app.jump('New words');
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
  await page.click('#begin'); await app.jump('Sentences');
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
  await app.jump('Dialog');
  await page.click('#next');
  await page.click('#back'); await page.click('#back');
  expect(await app.step()).toBe('Sentences');
  await app.jump('Say it');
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

for (const [step, forward] of [['Dialog', 4], ['New words', 5], ['Say it', 6], ['Sentences', 2], ['Your turn', 3]]) test(`leaving "${step}" and coming back continues at the same item`, async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 5000 });
  await page.click('#begin'); await app.jump(step);
  for (let i = 0; i < forward; i++) await page.click('#next');
  const at = (await app.saved()).lessons.lesson1.at, screen = () => page.locator('#stage .work, #stage .scene').first().innerHTML();
  const before = await screen();
  await page.reload();
  await page.click('#go');
  expect((await app.saved()).lessons.lesson1.at).toEqual(at);
  if (step !== 'New words' && step !== 'Sentences') expect(await screen()).toBe(before);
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
  await app.question();
  expect(await app.step()).toBe('New words');
});

test('the list: what is done, what is next, and each lesson keeps its own progress', async ({ app }) => {
  const { page } = app, row = n => page.locator('.list button').nth(n - 1);
  await app.open({ second: true, list: true });
  await expect(page.locator('.list button')).toHaveCount(2);
  await expect(row(1)).toHaveClass('now');
  await expect(page.locator('#go')).toHaveText('Start');
  await row(2).click(); // nothing is locked
  await page.click('#begin'); await app.jump('Say it');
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
  expect(await app.step()).toBe('New words');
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

/* Word memory. The date is set by hand. */
const DONE = { step: 6, at: null, done: [0, 1, 2, 3, 4, 5], missed: [] };
const at = (page, date) => page.clock.setFixedTime(new Date(`${date}T09:00:00`));
const reply = async (app, right = true) => {
  await app.question();
  const id = await app.asked();
  // The question is marked, so a quick change to the next one can't be missed.
  await app.page.evaluate(() => { document.querySelector('.pick').dataset.old = 1; });
  await app.tap(right ? id : await app.page.evaluate(m => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== m).dataset.id, id));
  if (!right) await app.page.click('#next');
  await app.page.waitForFunction(() => !document.querySelector('.pick[data-old]'));
  return id;
};

test('review: taught today, asked tomorrow, then further away; a missed word returns', async ({ app }) => {
  const { page } = app;
  await at(page, '2027-03-01');
  await app.open({ list: true, saved: { 'learn-thai': { v: 2, speaker: 'm', meaning: false, lessons: { lesson1: { ...DONE, missed: ['you'] } } } } });
  await expect(page.locator('#review')).toHaveCount(0);
  await expect(page.locator('.intro p')).toContainText('Next review tomorrow');
  await at(page, '2027-03-02'); await page.reload();
  await expect(page.locator('#review')).toHaveText('Review 16 words');
  await page.click('#review');
  const wrong = await reply(app, false), asked = [];
  expect(wrong).toBe('you'); // the missed word comes first
  for (let i = 0; i < 16; i++) asked.push(await reply(app));
  expect(asked.filter(x => x === wrong)).toHaveLength(1);
  expect(new Set(asked).size).toBe(16);
  await expect(page.locator('h2')).toContainText('Review done');
  const { words } = await app.saved();
  expect(words[wrong].due).toBeLessThan(words[asked.find(x => x !== wrong)].due);
  await page.click('#all');
  await expect(page.locator('#review')).toHaveCount(0);
  await at(page, '2027-04-20'); await page.reload();
  await expect(page.locator('#review')).toHaveText('Review 16 words');
});

test('leaving a review keeps what was answered', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 2, speaker: 'm', meaning: false, lessons: { lesson1: DONE } } } });
  await at(page, '2030-03-02'); await page.reload();
  await page.click('#review'); await reply(app); await reply(app);
  await app.question(); await page.click('#next'); // skipped: stays due
  await page.click('.home');
  await expect(page.locator('#review')).toHaveText('Review 14 words');
});

test('the second lesson begins with the words of the first, on the same day too, and they can be skipped', async ({ app }) => {
  const { page } = app;
  await app.open({ second: true, list: true, saved: { 'learn-thai': { v: 2, speaker: 'm', meaning: false, lessons: { lesson1: DONE } } } });
  await expect(page.locator('#review')).toHaveCount(0);
  await page.click('#go');
  await expect(page.locator('.intro')).toContainText('It begins with 16 words from before.');
  await page.click('#begin');
  expect(await app.step()).toBe('Review'); // a step of the lesson, with its own dot
  await reply(app);
  for (let i = 0; i < 15; i++) { await app.question(); await page.click('#next'); }
  expect(await app.step()).toBe('New words');
  expect((await app.saved()).lessons.lesson2.done).toEqual(['review']);
});

test('start fresh asks first, then erases everything', async ({ app }) => {
  const { page } = app, saved = { 'learn-thai': { v: 2, speaker: 'f', meaning: true, lessons: { lesson1: DONE } } };
  await app.open({ list: true, saved });
  await page.click('#fresh'); await page.click('#keep');
  await expect(page.locator('dialog')).toHaveCount(0);
  expect(Object.keys((await app.saved()).words)).toHaveLength(16);
  await page.click('#fresh'); await page.click('#erase');
  await expect(page.locator('#go')).toHaveText('Start');
  await expect(page.locator('#fresh')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('#go')).toHaveText('Start');
  expect((await app.saved())?.words ?? {}).toEqual({});
});

/* Sounds and pauses */
const listenIn = page => page.evaluate(() => { window.log = []; const chime = Sound.chime; Sound.chime = ok => { log.push(ok ? 'right' : 'wrong'); chime(ok); }; });

test('a sound for every right and wrong answer, never over the Thai', async ({ app }) => {
  const { page } = app;
  await app.open(); await page.click('#begin'); await listenIn(page);
  await app.jump('Tones'); await page.click('#next');
  await app.question();
  const id = await app.asked(), n = await app.said();
  await page.evaluate(() => { window.speed = 1; });
  await app.tap(await page.evaluate(m => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== m).dataset.id, id));
  expect(await page.evaluate(() => log)).toEqual(['wrong']);
  expect(await app.said()).toBe(n); // the Thai waits for the sound to end
  await expect.poll(() => app.said()).toBe(n + 1);
  await app.jump('Sentences'); await page.waitForFunction(() => document.querySelector('.slots'));
  await page.evaluate(() => { log.length = 0; });
  const parts = await page.evaluate(() => LESSONS[0].build[0].parts);
  await app.tap(parts[1]); for (const p of parts) await app.tap(p);
  expect(await page.evaluate(() => log)).toEqual(['wrong', 'right', 'right', 'right']);
});

test('in the dialog the right answer is said after the learner\'s turn', async ({ app }) => {
  const { page } = app;
  await app.open(); await page.click('#begin'); await app.jump('Your turn');
  await expect(page.locator('h2')).toContainText('Lesson done', { timeout: 20000 });
  const want = await page.evaluate(() => LESSONS[0].scene.flatMap(s => [s.th, s.m.th]));
  expect((await page.evaluate(() => said)).slice(-want.length)).toEqual(want);
});

test('a longer sentence gets a longer pause', async ({ app }) => {
  const { page } = app;
  await app.open();
  const ring = async n => { await app.jump('Your turn'); for (let i = 1; i < n; i++) await page.click('#next'); await page.waitForFunction(() => document.querySelector('#guide li:nth-child(2).run')); return page.evaluate(() => parseInt(document.querySelector('#guide li:nth-child(2)').style.getPropertyValue('--t'))); };
  await page.click('#begin'); await page.evaluate(() => { window.speed = 1; });
  const long = await ring(3), short = await ring(5);
  expect(long).toBeGreaterThan(short + 500);
  expect(short).toBeGreaterThan(3000);
});

test('new words: hear it, time to repeat, hear it again; the bar shows which', async ({ app }) => {
  const { page } = app, now = () => page.locator('#guide .now span').textContent();
  await app.open({ speed: 1, lag: 5, length: 300 });
  await page.click('#begin');
  await expect(page.locator('#guide .now span')).toHaveText('Listen');
  await expect(page.locator('#guide .now span')).toHaveText('Repeat');
  const pause = await page.evaluate(() => parseInt(document.querySelector('#guide .now').style.getPropertyValue('--t')));
  expect(pause).toBeGreaterThanOrEqual(2000);
  expect(await app.said()).toBe(1);
  await page.waitForTimeout(1500);
  expect(await app.said()).toBe(1); // still the learner's time
  await expect(page.locator('#guide .now span')).toHaveText('Compare');
  expect(await app.said()).toBe(2);
  await page.click('#pause');
  await expect(page.locator('#guide .now')).toHaveCount(0);
});

test('every step says what to do', async ({ app }) => {
  const { page } = app;
  await app.open({ all: true, lesson: 2, speed: 1, lag: 5000 });
  await page.click('#begin');
  const want = { 'New words': 'ListenRepeatCompare', Tones: 'Listen to the melodies', 'Say it': 'ListenRepeatCompare', Sentences: 'Tap the pictures in the order you hear', Dialog: 'Just listen', 'Your turn': 'ListenAnswerCompare', Story: 'Just listen to the story' };
  for (const [step, text] of Object.entries(want)) { await app.jump(step); await expect(page.locator('#guide')).toHaveText(text); }
});

test('progress of the version before is kept in the new order', async ({ app }) => {
  const words = {};
  await app.open({ all: true, list: true, saved: { 'learn-thai': { v: 3, speaker: 'm', meaning: false, words, last: 'lesson2', lessons: { lesson1: { step: 6, at: null, done: [0, 1, 2, 3, 4, 5], missed: [] }, lesson2: { step: 3, at: 2, done: [0, 1, 2], missed: [] } } } } });
  await expect(app.page.locator('.list small').first()).toHaveText('Done');
  await app.page.click('#go');
  expect(await app.step()).toBe('Say it');
  expect((await app.saved()).lessons.lesson2).toMatchObject({ at: 2, done: ['review', 'dialog', 'words', 'tones'] });
});
