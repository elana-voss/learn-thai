import { expect, skip, test } from './help.mjs';

// A learner: taps every picture asked for, builds every sentence and goes through the dialogs with Next, until the lesson ends.
const play = async (app, end = () => app.page.locator('#all').count()) => {
  for (let i = 0; i < 6000 && !await end(); i++) {
    await app.page.evaluate(() => {
      document.querySelector('.who button')?.click();
      document.querySelector('#next.ready')?.click();
      const last = said.at(-1), grid = document.querySelector('.grid:not(.held)');
      if (!grid || document.querySelector('.pick .tile.right')) return;
      let id;
      if (grid.matches('.pick')) id = [...grid.children].map(x => x.dataset.id).find(x => WORDS[x].th === last);
      else {
        const all = LESSONS.flatMap(l => [...(l.vary || []).flat(), ...(l.flow || []).flat().flatMap(s => s.m ? [s.m, s.f] : [s])]);
        id = all.find(s => s.th === last)?.parts[document.querySelectorAll('.slot.full').length];
      }
      if (id) grid.querySelector(`.tile[data-id="${id}"]:not(.used)`)?.click();
    });
    await app.page.waitForTimeout(8);
  }
};
const DONE = { step: 'end', at: null, done: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'vary', 'dialog', 'talk'], missed: [] };
// The words of lesson 1, taught on this day.
const learned = (date = new Date(), missed) => { const d = new Date(date), day = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); return Object.fromEntries('hello polite-m polite-f i-m i-f name you what this who friend fine question thanks yes not'.split(' ').map(id => [id, { since: day, last: null, due: day + 1, again: id === missed, card: null }])); };
const nextTo = async (page, what) => { while (!await page.locator(what).count()) await skip(page); };
const toTap = page => nextTo(page, '.pick'), toSay = page => nextTo(page, '#guide li');
const toBuild = async page => { while (!await page.locator('.slots').count()) await skip(page); };
// Taps Next whenever it is highlighted.
const through = async page => { while (!await page.locator('#all').count()) { await page.evaluate(() => document.querySelector('#next.ready')?.click()); await page.waitForTimeout(8); } };

for (const lesson of Array.from({ length: 32 }, (_, i) => i + 1)) test(`lesson ${lesson} can be played from start to end`, async ({ app }) => {
  const { page } = app;
  await app.open({ all: true, lesson, speed: 40 });
  await page.click('#begin');
  await play(app);
  await expect(page.locator('h2')).toContainText('Lesson done');
  const saved = await app.saved(), p = saved.lessons['lesson' + lesson];
  const { words, parts } = await page.evaluate(n => ({ words: LESSONS[n - 1].groups.flat(), parts: LESSONS[n - 1].flow.map((x, i) => 'part' + (i + 1)) }), lesson);
  expect(p.done).toEqual([...(lesson === 1 ? [] : ['review']), ...parts, 'vary', 'dialog', 'talk']);
  expect(p.missed).toEqual([]);
  expect(Object.keys(saved.words).sort()).toEqual(words.sort());
});

// Notes every new instruction and everything said ('!' in front), with the time.
const follow = page => page.evaluate(() => {
  window.seen = []; let last = '';
  const note = x => seen.push([x, performance.now()]), guide = document.querySelector('#guide');
  new MutationObserver(() => { const t = guide.textContent; if (t !== last) { last = t; if (t) note(t); } }).observe(guide, { childList: true, subtree: true });
  const push = said.push.bind(said); said.push = x => { note('!' + x); return push(x); };
});

test('the words of a part are all heard, then tapped in mixed order, then all said, then used in sentences', async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 10, length: 60 }); await follow(page);
  await page.click('#begin'); await play(app, () => page.locator('h2').count());
  await expect(page.locator('h2')).toHaveText('Next: Part 2');
  const seen = (await page.evaluate(() => window.seen)).map(([x]) => x), th = await page.evaluate(() => LESSONS[0].groups[0].map(id => WORDS[id].th)), [hello, m, f] = th, bars = 'ListenRepeatListen again', again = x => [bars, x, x, 'Done'];
  const tap = seen.indexOf('Tap the picture you hear'), first = seen.indexOf(bars);
  expect(seen.slice(0, tap)).toEqual(['Listen', '!' + hello, '!สวัสดี', '!สวัสดีครับ', '!' + m, '!สวัสดี', '!สวัสดีค่ะ', '!' + f]);
  expect(seen.slice(tap + 1, first)).not.toEqual(th.map(x => '!' + x)); expect(seen[tap + 1]).not.toBe('!' + f);
  expect(seen.slice(tap + 1, first).sort()).toEqual(th.map(x => '!' + x).sort());
  const order = 'Tap the pictures in the order you hear', built = x => [order, '!' + x, ...again('!' + x)];
  expect(seen.slice(first)).toEqual([...th.flatMap(x => again('!' + x)), ...built('สวัสดีครับ'), ...built('สวัสดีค่ะ')]);
});

test('a new screen is silent first, a word can sink in, and what is finished says so', async ({ app }) => {
  const { page } = app, guide = page.locator('#guide'), gap = async (x, n = 0) => page.evaluate(([x, n]) => { const i = seen.findIndex((s, k) => k >= n && s[0] === x); return seen[i + 1][1] - seen[i][1]; }, [x, n]);
  await app.open({ speed: 1, lag: 5, length: 100 }); await follow(page);
  await page.click('#begin');
  await expect.poll(app.said, { timeout: 8000 }).toBe(2);
  expect(await gap('Listen')).toBeGreaterThan(1400); // time to read
  expect(await gap('!สวัสดี')).toBeGreaterThan(3400); // time to take in the word, and to look at the next picture
  await toTap(page);
  const n = await app.said();
  await page.locator('.pick .tile').first().click(); // too early: nothing was asked yet
  await expect(page.locator('.tile.right')).toHaveCount(0);
  await expect.poll(app.said).toBe(n + 1);
  expect(await gap('Tap the picture you hear')).toBeGreaterThan(1400);
  await toSay(page);
  await expect(page.locator('#guide .now')).toHaveText('Listen');
  await expect(page.locator('#guide .now')).toHaveText('Repeat');
  const now = await app.said();
  await page.waitForTimeout(1000);
  expect(await app.said()).toBe(now); // the learner's time to speak
  await expect(guide).toHaveText('Done', { timeout: 8000 });
  await expect(page.locator('#guide li')).toHaveCount(3, { timeout: 5000 });
  expect(await gap('Done')).toBeGreaterThan(1400); // the break before the next word
});

test('Stop is there only while something runs that it can stop', async ({ app }) => {
  const { page } = app, pause = page.locator('#pause');
  await app.open({ speed: 1, lag: 5, length: 100 });
  await page.click('#begin');
  await expect(pause).toBeVisible();
  await toTap(page); await expect(pause).toBeHidden();
  await app.question(); await expect(pause).toBeHidden();
  await toSay(page); await expect(pause).toBeVisible();
  await toBuild(page); await expect(pause).toBeHidden();
  await page.click('#cue');
  for (const id of ['hello', 'polite-m']) await app.tap(id);
  await expect(pause).toBeVisible(); await expect(page.locator('.grid')).toBeHidden(); // nothing left to choose
  await page.click('.stops [aria-label="Dialog"]'); await expect(pause).toBeHidden();
});

test('English: a button below the picture, on every screen, also while a picture has to be tapped', async ({ app }) => {
  const { page } = app, eye = page.locator('[data-for=meaning]'), text = page.locator('#meaning');
  await app.open({ speed: 1, lag: 5, length: 100 });
  await page.click('#begin');
  await expect(text).toHaveText('');
  await eye.click();
  await expect(eye).toHaveAttribute('aria-pressed', 'true'); await expect(text).not.toHaveText('');
  await toTap(page); await expect(eye).toBeVisible(); await expect(text).not.toHaveText(''); // from the start
  await app.question();
  const id = await app.asked(), en = await page.evaluate(id => WORDS[id].en, id);
  await expect(text).toHaveText(en);
  await app.tap(id); await expect(eye).toBeVisible(); await expect(text).toHaveText(en);
  await toSay(page); await expect(text).not.toHaveText(''); // stays on
  await eye.click(); await expect(text).toHaveText('');
  expect((await app.saved()).meaning).toBe(false);
});

test('a place kept from before the parts were rebuilt does no harm: the part starts again', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 6, speaker: 'm', meaning: false, words: {}, last: 'lesson1', lessons: { lesson1: { step: 'part2', at: { i: 2, list: [['word', 'i-m'], ['word', 'i-f'], ['word', 'name'], ['build', 0]] }, done: ['part1'], missed: [] } } } } });
  await page.click('#go');
  expect(await app.step()).toBe('Part 2');
  expect((await app.saved()).lessons.lesson1.at.i).toBe(0);
  await expect(page.locator('#guide')).toHaveText('Listen');
});

test('between two parts a screen says what comes next, then it goes on by itself; leaving there continues with the next part', async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 4 });
  await page.click('#begin'); await toBuild(page); await skip(page); await skip(page);
  await expect(page.locator('.lead')).toHaveText('Next: Part 2');
  expect(await app.step()).toBe('Part 1');
  await expect.poll(app.step).toBe('Part 2');
  await page.click('.stops [aria-label="Part 1"]'); await toBuild(page); await skip(page); await skip(page);
  await page.click('#pause'); await page.reload(); await page.click('#go');
  expect(await app.step()).toBe('Part 2');
});

test('nobody is asked who they are at the start; the part to play is chosen before the dialog', async ({ app }) => {
  const { page } = app;
  await app.open();
  await expect(page.locator('[data-s]')).toHaveCount(0);
  await page.click('#begin');
  await page.click('.stops [aria-label="Dialog"]');
  await expect(page.locator('#guide')).toHaveText('Who do you want to play?');
  await page.click('[data-s=f]');
  await through(page);
  await expect(page.locator('h2')).toContainText('Lesson done');
  // Heard once, one question about it, then played, and one question about the learner, which has no right answer to hear.
  const want = await page.evaluate(() => { const l = LESSONS[0], lines = l.scene.flatMap(s => [s.th, s.f.th]), q = l.questions; return [...lines, q.about[0].f.th, q.about[0].f.answer.th, ...lines, q.own[0].f.th]; });
  expect((await page.evaluate(() => said)).slice(-want.length)).toEqual(want);
});

test('a wrong pick waits, counts as missed and is asked again; Next is there only then', async ({ app }) => {
  const { page } = app;
  await app.open();
  await page.click('#begin'); await toTap(page);
  await app.question();
  await expect(page.locator('#next')).toBeHidden();
  const missed = await app.asked(), other = await page.evaluate(m => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== m).dataset.id, missed);
  await app.tap(other);
  await page.waitForTimeout(400);
  await expect(page.locator('.tile.right')).toHaveAttribute('data-id', missed);
  await page.click('#next');
  await expect(page.locator('#next')).toBeHidden();
  await app.question();
  const skipped = await app.asked();
  await skip(page);
  expect((await app.saved()).lessons.lesson1.missed).toEqual([missed]);
  expect(skipped).not.toBe(missed);
});

test('a mistake in a sentence counts at once', async ({ app }) => {
  const { page } = app;
  await app.open();
  await page.click('#begin'); await toBuild(page); await page.click('#cue');
  await app.tap('polite-m');
  expect((await app.saved()).lessons.lesson1.missed).toEqual(['hello']);
});

test('stop, play, the dots and replay', async ({ app }) => {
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
  expect(await app.step()).toBe('Dialog');
  await app.jump('Part 2');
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
  await expect(page.locator('#pause')).toHaveText('Play');
});

for (const [step, forward] of [['Part 1', 5], ['Part 3', 6], ['Dialog', 3], ['Your turn', 3]]) test(`leaving "${step}" after ${forward} and coming back continues at the same item`, async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 5000 });
  await page.click('#begin'); await app.jump(step);
  for (let i = 0; i < forward; i++) await skip(page);
  const at = (await app.saved()).lessons.lesson1.at;
  await page.reload();
  await page.click('#go');
  expect((await app.saved()).lessons.lesson1.at).toEqual(at);
  if (step.startsWith('Part')) return;
  // It waits before the line that was last heard, and Next says that one again.
  await expect(page.locator('#guide')).toHaveText('Tap Next to begin'); expect(await app.said()).toBe(0);
  await page.click('#next'); await expect.poll(app.said, { timeout: 8000 }).toBe(1);
});

test('from the first version, the settings and the learned words are kept; the rebuilt lesson starts again', async ({ app }) => {
  await app.open({ saved: { 'learn-thai:lesson1': { step: 3, speaker: 'f', done: [0, 1, 2], missed: ['what'], meaning: true, lastStep: 3 } } });
  await expect(app.page.locator('#begin')).toHaveText('Start the lesson');
  await app.page.click('#begin');
  expect(await app.step()).toBe('Part 1');
  expect((await app.saved()).speaker).toBe('f');
  expect(Object.keys((await app.saved()).words)).toHaveLength(16);
});

test('works when the browser refuses to save', async ({ app }) => {
  await app.page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('refused'); } }); });
  await app.open();
  await app.page.click('#begin');
  await app.question();
  expect(await app.step()).toBe('Part 1');
});

test('the list: what is done, what is next, and each lesson keeps its own progress', async ({ app }) => {
  const { page } = app, row = n => page.locator('.list [data-id]').nth(n - 1);
  await app.open({ second: true, list: true }); await page.click('#skip'); // "About you"
  await expect(page.locator('.list [data-id]')).toHaveCount(2);
  await expect(row(1)).toHaveClass('now');
  await expect(page.locator('#go')).toHaveText('Start');
  await row(2).click(); // nothing is locked
  await page.click('#begin'); await app.jump('Part 3');
  await page.click('.home');
  await expect(row(2)).toHaveClass('now');
  await expect(row(1)).toHaveClass('open');
  await page.click('#go');
  expect(await app.step()).toBe('Part 3');
});

test('steps that were jumped over are offered again, and only then is the lesson done', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 5, speaker: 'm', meaning: false, words: {}, lessons: { lesson1: { ...DONE, done: ['part2', 'dialog', 'talk'] } } } } });
  await expect(page.locator('.list [data-id] small').first()).toHaveText('3 of 9 steps done');
  await page.click('#go');
  expect(await app.step()).toBe('Part 1');
});

test('a finished lesson stays marked when it is repeated', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 5, speaker: 'm', meaning: false, words: learned(), lessons: { lesson1: { ...DONE, missed: ['you'] } } } } });
  await expect(page.locator('#go')).toHaveCount(0);
  await page.click('.list [data-id]');
  await expect(page.locator('#begin')).toHaveText('Start the lesson');
  await page.click('#begin'); await page.click('.home');
  await expect(page.locator('.list [data-id] small').first()).toHaveText('Done');
});

/* Word memory. The date is set by hand. */
const at = (page, date) => page.clock.setFixedTime(new Date(`${date}T09:00:00`));
const reply = async (app, right = true) => {
  await app.question();
  const id = await app.asked();
  // The question is marked, so a quick change to the next one can't be missed.
  await app.page.evaluate(() => { document.querySelector('.pick').dataset.old = 1; });
  await app.tap(right ? id : await app.page.evaluate(m => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== m).dataset.id, id));
  if (!right) await skip(app.page);
  await app.page.waitForFunction(() => !document.querySelector('.pick[data-old]'));
  return id;
};

test('review: taught today, asked tomorrow, then further away; a missed word returns', async ({ app }) => {
  const { page } = app;
  await at(page, '2027-03-01');
  await app.open({ list: true, saved: { 'learn-thai': { v: 5, speaker: 'm', meaning: false, words: learned('2027-03-01T09:00:00', 'you'), lessons: { lesson1: DONE } } } });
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

test('a review word shows its buttons and, switched on, its words from the start', async ({ app }) => {
  const { page } = app, on = ['[data-for=letters]', '[data-for=meaning]'];
  await app.open({ all: true, lesson: 2, speed: 1, lag: 5, length: 60, saved: { 'learn-thai': { v: 9, speaker: 'm', meaning: false, letters: false, lessons: {}, words: Object.fromEntries('hello you name what'.split(' ').map(id => [id, { since: 20000, last: null, due: 20001, again: false, card: null }])) } } });
  await page.click('#begin'); expect(await app.step()).toBe('Review');
  for (const b of on) { await expect(page.locator(b)).toBeVisible(); await page.click(b); }
  expect(await app.said()).toBe(0); await expect(page.locator('#letters')).not.toHaveText(''); await expect(page.locator('#meaning')).not.toHaveText('');
  await app.question(); const id = await app.asked();
  await expect(page.locator('#meaning')).toHaveText(await page.evaluate(id => WORDS[id].en, id));
  await app.tap(id); await expect.poll(() => page.locator('#meaning').textContent()).not.toBe(await page.evaluate(id => WORDS[id].en, id)); // the next word, with its own words
  await expect(page.locator('#letters')).not.toHaveText('');
});

test('the dot of the review says so when no word is due, and Next goes on', async ({ app }) => {
  const { page } = app;
  await at(page, '2027-03-01');
  await app.open({ all: true, lesson: 2, speed: 4, saved: { 'learn-thai': { v: 9, speaker: 'm', meaning: false, letters: true, lessons: { lesson1: DONE }, words: Object.fromEntries(['hello', 'you'].map(id => [id, { since: 20600, last: 20878, due: 20950, again: false, card: { due: '2027-05-12', stability: 80, difficulty: 5, elapsed_days: 0, scheduled_days: 72, reps: 3, lapses: 0, state: 2 } }])) } } });
  await page.click('#begin'); expect(await app.step()).toBe('Part 1'); // nothing to ask: straight on
  await app.jump('Review'); expect(await app.step()).toBe('Review');
  await expect(page.locator('.lead')).toContainText('Nothing to review now'); await expect(page.locator('.lead p')).toHaveText(/^Next review on .+\.$/);
  await expect(page.locator('.toggle:visible')).toHaveCount(0); await expect(page.locator('#next')).toHaveClass(/ready/);
  const n = await app.said(); await page.waitForTimeout(1500); expect(await app.step()).toBe('Review'); expect(await app.said()).toBe(n);
  await page.click('#next'); expect(await app.step()).toBe('Part 1');
});

test('leaving a review keeps what was answered', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, saved: { 'learn-thai': { v: 5, speaker: 'm', meaning: false, words: learned(), lessons: { lesson1: DONE } } } });
  await at(page, '2030-03-02'); await page.reload();
  await page.click('#review'); await reply(app); await reply(app);
  await app.question(); await skip(page); // skipped: stays due
  await page.click('.home');
  await expect(page.locator('#review')).toHaveText('Review 14 words');
});

test('the second lesson begins with the words of the first, on the same day too, and they can be skipped', async ({ app }) => {
  const { page } = app;
  await app.open({ second: true, list: true, saved: { 'learn-thai': { v: 5, speaker: 'm', meaning: false, words: learned(), lessons: { lesson1: DONE } } } });
  await expect(page.locator('#review')).toHaveCount(0);
  await page.click('#go');
  await expect(page.locator('.intro')).toContainText('It begins with 16 words from before.');
  await page.click('#begin');
  expect(await app.step()).toBe('Review'); // a step of the lesson, with its own dot
  await reply(app);
  for (let i = 0; i < 15; i++) { await app.question(); await skip(page); }
  await expect.poll(app.step).toBe('Part 1');
  expect((await app.saved()).lessons.lesson2.done).toEqual(['review']);
});

test('start fresh asks first, then erases everything', async ({ app }) => {
  const { page } = app, saved = { 'learn-thai': { v: 5, own: {}, speaker: 'f', meaning: true, words: learned(), lessons: { lesson1: DONE } } };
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
  await app.jump('Part 2'); await toTap(page);
  await app.question();
  const id = await app.asked(), n = await app.said();
  await page.evaluate(() => { window.speed = 1; });
  await app.tap(await page.evaluate(m => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== m).dataset.id, id));
  expect(await page.evaluate(() => log)).toEqual(['wrong']);
  expect(await app.said()).toBe(n); // the Thai waits for the sound to end
  await expect.poll(() => app.said()).toBe(n + 1);
  await app.jump('Part 1'); await toBuild(page); await page.click('#cue');
  await page.evaluate(() => { log.length = 0; });
  const parts = await page.evaluate(() => LESSONS[0].flow[0][0].m.parts);
  await app.tap(parts[1]); for (const p of parts) await app.tap(p);
  expect(await page.evaluate(() => log)).toEqual(['wrong', 'right', 'right']);
});

test('in the dialog the right answer is said after the learner\'s turn', async ({ app }) => {
  const { page } = app;
  await app.open(); await page.click('#begin'); await app.jump('Your turn');
  await through(page);
  await expect(page.locator('h2')).toContainText('Lesson done');
  const want = await page.evaluate(() => [...LESSONS[0].scene.flatMap(s => [s.th, s.m.th]), LESSONS[0].questions.own[0].m.th]);
  expect((await page.evaluate(() => said)).slice(-want.length)).toEqual(want);
});

const rowShows = (page, parts) => page.evaluate(parts => [...document.querySelectorAll('#row svg')].map(e => e.outerHTML).join() === (e => { e.innerHTML = parts.map(pic).join(''); return [...e.children].map(e => e.outerHTML).join(); })(document.createElement('div')), parts);

test('the dialog is heard line by line: nothing is said without a tap', async ({ app }) => {
  const { page } = app, guide = page.locator('#guide'), next = page.locator('#next');
  await app.open({ speed: 1, lag: 5, length: 300 });
  const { lines, parts } = await page.evaluate(() => ({ lines: LESSONS[0].scene.flatMap(s => [s.th, s.m.th]), parts: LESSONS[0].scene[0].parts })), last = () => page.evaluate(() => said.at(-1));
  await page.click('#begin'); await app.jump('Dialog');
  await expect(guide).toHaveText('Tap Next to begin'); await expect(next).toHaveClass(/ready/); await expect(page.locator('#pause')).toHaveCount(0);
  await page.waitForTimeout(700); expect(await app.said()).toBe(0);
  await next.click(); await expect.poll(app.said).toBe(1); expect(await last()).toBe(lines[0]); await expect(guide).toHaveText('Listen'); expect(await rowShows(page, parts)).toBe(true);
  await expect(guide).toHaveText('Tap Next'); await page.waitForTimeout(700); expect(await app.said()).toBe(1);
  await page.click('#cue'); await expect.poll(app.said).toBe(2); expect(await last()).toBe(lines[0]); // the same one again
  await next.click(); await expect.poll(app.said).toBe(3); expect(await last()).toBe(lines[1]); // also while something is being said
  for (let i = 2; i < 6; i++) { await next.click(); await expect.poll(last).toBe(lines[i]); }
  await expect(guide).toHaveText('Tap Next');
  await next.click(); await expect(guide).toHaveText('A question about the dialog');
  const n = await app.said(); await page.waitForTimeout(700); expect(await app.said()).toBe(n);
});

test('your turn: Next asks, Next lets you hear the right answer, Next goes on; there is no clock', async ({ app }) => {
  const { page } = app, guide = page.locator('#guide'), next = page.locator('#next'), last = () => page.evaluate(() => said.at(-1));
  await app.open({ speed: 1, lag: 5, length: 200 });
  const all = await page.evaluate(() => LESSONS[0].scene.map(s => ({ th: s.th, parts: s.parts, mine: s.m })));
  await page.click('#begin'); await app.jump('Your turn');
  await expect(guide).toHaveText('Tap Next to begin');
  const top = () => page.locator('#row').evaluate(e => e.getBoundingClientRect().top), before = await top();
  await next.click(); await expect.poll(last).toBe(all[0].th); expect(await rowShows(page, all[0].parts)).toBe(true);
  await expect(guide).toHaveText('Answer aloud, then tap Next'); expect(await rowShows(page, all[0].mine.parts)).toBe(true); expect(await top()).toBe(before);
  const n = await app.said(); await page.waitForTimeout(1500); expect(await app.said()).toBe(n);
  await page.click('#cue'); await expect.poll(app.said).toBe(n + 1); expect(await last()).toBe(all[0].th);
  await expect(guide).toHaveText('Answer aloud, then tap Next');
  await next.click(); await expect.poll(last).toBe(all[0].mine.th); await expect(guide).toHaveText('Tap Next');
  await next.click(); await expect.poll(last).toBe(all[1].th);
});

test('a dialog that is left while something is said stays silent and changes nothing on the next screen', async ({ app }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 5, length: 500 });
  await page.click('#begin'); await app.jump('Your turn');
  await page.click('#next'); await expect.poll(app.said).toBe(1);
  await app.jump('Dialog'); await page.waitForTimeout(800);
  await expect(page.locator('#guide')).toHaveText('Tap Next to begin'); expect(await app.said()).toBe(1);
});

test('a long row of pictures slides along with the voice, stops when moved by hand, and starts again with each sentence', async ({ app }) => {
  const { page } = app, at = () => page.locator('#row').evaluate(e => [Math.round(e.scrollLeft), e.scrollWidth - e.clientWidth]);
  await app.open({ speed: 1, lag: 5, length: 4000 });
  await page.evaluate(() => { LESSONS[0].scene[0].parts = [...LESSONS[0].scene[0].parts, ...LESSONS[0].scene[0].parts]; LESSONS[0].scene[0].th += LESSONS[0].scene[0].th; }); // twelve pictures
  await page.click('#begin'); await app.jump('Dialog'); await page.click('#next');
  await expect.poll(async () => (await at())[1]).toBeGreaterThan(300); const far = (await at())[1];
  await expect.poll(async () => (await at())[0], { timeout: 9000 }).toBe(far); // all of them were to be seen
  await page.click('#cue');
  await expect.poll(async () => (await at())[0]).toBeLessThan(far / 2);
  await page.locator('#row').dispatchEvent('pointerdown');
  const held = (await at())[0]; await page.waitForTimeout(400); expect((await at())[0]).toBe(held);
});

test('a tapped picture of the sentence is said and explained, and the dialog goes on from where it was', async ({ app }) => {
  const { page } = app, guide = page.locator('#guide'), next = page.locator('#next'), bubble = page.locator('.bubble'), box = page.locator('#row button'), last = () => page.evaluate(() => said.at(-1));
  await app.open({ all: true, lesson: 6, speed: 1, lag: 5, length: 700 });
  await page.click('#begin'); await app.jump('Dialog'); await next.click(); await expect(guide).toHaveText('Listen'); await expect(box.first()).toBeVisible();
  const words = await page.evaluate(() => { const s = LESSONS[5].scene[0]; let rest = s.th; return s.parts.map(id => { const w = { ...WORDS, ...NAMES }[id], f = { [w.th]: w.say, ...w.forms }; rest = rest.trim(); const th = Object.keys(f).find(t => rest.startsWith(t)); rest = rest.slice(th.length); return { th, say: f[th], en: w.en }; }); });
  for (const [i, w] of words.entries()) { // the first tap comes while the sentence is being said
    await box.nth(i).click(); await expect.poll(last).toBe(w.th);
    await expect(bubble.locator('b')).toHaveText(w.say); await expect(bubble.locator('span')).toHaveText(w.en); await expect(bubble).toHaveCount(1);
    await expect(guide).toHaveText('Tap Next'); await expect(next).toHaveClass(/ready/);
  }
  const n = await app.said(); await page.waitForTimeout(900); expect(await app.said()).toBe(n); await expect(page.locator('#cue')).toHaveAttribute('data-is', 'idle');
  await expect(bubble).toBeVisible(); await page.click('#pic'); await expect(bubble).toHaveCount(0); expect(await app.said()).toBe(n);
  await box.first().click(); await expect(bubble).toBeVisible(); await page.keyboard.press('Escape'); await expect(bubble).toHaveCount(0);
  await box.first().click(); await next.click(); await expect(bubble).toHaveCount(0); await expect.poll(last).toBe(await page.evaluate(() => LESSONS[5].scene[0].m.th));

  await app.jump('Your turn'); await next.click(); await box.first().click(); await expect(guide).toHaveText('Tap Next'); // the question is cut short: Next goes on to the answer
  await next.click(); await expect(guide).toHaveText('Answer aloud, then tap Next');
  await box.first().click(); await expect(bubble).toBeVisible(); await expect(guide).toHaveText('Answer aloud, then tap Next'); await expect(page.locator('#cue')).toHaveAttribute('data-is', 'say');
  await next.click(); await expect(guide).toHaveText('Compare'); await expect(bubble).toHaveCount(0);
  await box.first().click(); await expect(guide).toHaveText('Tap Next'); await next.click(); await expect.poll(last).toBe(await page.evaluate(() => LESSONS[5].scene[1].th));
});

test.describe('with a finger', () => {
test.use({ hasTouch: true });
test('the bubble is always fully on the screen and points at its picture; swiping the row says nothing', async ({ app }) => {
  const { page } = app, box = page.locator('#row button'), left = () => page.locator('#row').evaluate(e => Math.round(e.scrollLeft));
  await app.open({ speed: 1, lag: 5, length: 20 });
  await page.evaluate(() => { const s = LESSONS[0].scene[0]; s.parts = Array(3).fill(s.parts).flat(); s.th = s.th.repeat(3); for (const w of Object.values(WORDS)) w.en = 'a rather long explanation of this word'; });
  await page.click('#begin'); await app.jump('Dialog'); await page.click('#next'); await expect(page.locator('#guide')).toHaveText('Tap Next');
  const count = await box.count(); expect(count).toBeGreaterThan(6);
  for (const [width, height] of [[320, 640], [390, 844], [844, 390], [1280, 800]]) {
    await page.setViewportSize({ width, height }); await page.waitForTimeout(200); // a new size closes the bubble
    if (height < 600) await page.locator('#row').evaluate(e => scrollTo(0, scrollY + e.getBoundingClientRect().top)); // no room above: the bubble goes below
    for (let i = 0; i < count; i++) {
      await box.nth(i).evaluate(e => e.click()); await expect(page.locator('.bubble[data-side]')).toBeVisible();
      const at = await page.evaluate(i => { const r = s => (e => ({ l: e.left, r: e.right, t: e.top, b: e.bottom }))((typeof s === 'string' ? document.querySelector(s) : s).getBoundingClientRect()); return { box: r(document.querySelectorAll('#row button')[i]), bubble: r('.bubble'), tip: r('.bubble i'), w: document.documentElement.clientWidth, h: innerHeight }; }, i);
      const where = `${width} ${i} ${JSON.stringify(at)}`, tip = (at.tip.l + at.tip.r) / 2;
      expect(at.bubble.l >= 7 && at.bubble.r <= at.w - 7 && at.bubble.t >= 0 && at.bubble.b <= at.h, where).toBe(true);
      expect(at.bubble.b <= at.box.t || at.bubble.t >= at.box.b, where).toBe(true);
      expect(Math.abs(tip - (at.box.l + at.box.r) / 2) < 3, where).toBe(true);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 }); await page.locator('#row').evaluate(e => { e.scrollLeft = 0; });
  await box.nth(1).click(); await expect(page.locator('.bubble')).toBeVisible(); await page.waitForTimeout(200); // the word is said
  // A finger that starts on a picture and moves sideways.
  const n = await app.said(), b = await box.nth(3).boundingBox(), touch = await page.context().newCDPSession(page), y = b.y + 20, finger = (type, x) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await finger('touchStart', b.x + 40); for (let d = 10; d <= 150; d += 10) { await finger('touchMove', b.x + 40 - d); await page.waitForTimeout(16); } await finger('touchEnd');
  await expect.poll(left).toBeGreaterThan(60); expect(await app.said()).toBe(n); await expect(page.locator('.bubble')).toHaveCount(0);
});
});

test('questions: the pictures of the answer come only with the answer; a question about oneself has nothing to compare with', async ({ app }) => {
  const { page } = app, guide = page.locator('#guide'), next = page.locator('#next'), last = () => page.evaluate(() => said.at(-1)), answer = () => expect(guide).toHaveText('Answer aloud, then tap Next');
  await app.open({ speed: 4, lag: 5, length: 300 });
  const q = await page.evaluate(() => ({ about: LESSONS[0].questions.about[0].m, own: LESSONS[0].questions.own[0].m }));
  await page.click('#begin'); await app.jump('Dialog'); for (let i = 0; i < 7; i++) await skip(page);
  await expect(guide).toHaveText('A question about the dialog');
  await next.click(); await answer(); expect(await last()).toBe(q.about.th); expect(await rowShows(page, q.about.parts)).toBe(true); await expect(page.locator('#answer')).toHaveCount(0);
  await next.click(); await expect.poll(last).toBe(q.about.answer.th); expect(await rowShows(page, q.about.answer.parts)).toBe(true);
  await expect(guide).toHaveText('Tap Next'); await next.click(); await expect(page.locator('h2')).toHaveText('Next: Your turn');
  await app.jump('Your turn'); while (await guide.textContent() !== 'A question about you') await skip(page);
  await next.click(); await answer();
  await page.click('#answer'); await expect.poll(last).toBe(q.own.answer.th); // somebody else's answer as an example
  await answer(); expect(await rowShows(page, q.own.parts)).toBe(true);
  await next.click(); await expect(page.locator('h2')).toContainText('Lesson done');
});

test('no text before something was said, with both switches on', async ({ app }) => {
  const { page } = app, none = async () => { await expect(page.locator('#letters')).toHaveText(''); await expect(page.locator('#meaning')).toHaveText(''); await expect(page.locator('.toggle:visible')).toHaveCount(0); await expect(page.locator('#row svg')).toHaveCount(0); };
  await app.open({ all: true, lesson: 3, speed: 1, lag: 5, length: 60 });
  await page.click('#begin'); await app.jump('Part 1'); await page.click('[data-for=letters]'); await page.click('[data-for=meaning]');
  for (const [step, title] of [['Dialog', 'A question about the dialog'], ['Your turn', 'A question about you']]) {
    await app.jump(step); await none();
    await page.click('#next'); await expect(page.locator('#letters')).not.toHaveText('');
    while (await page.locator('#guide').textContent() !== title) await skip(page);
    await none();
  }
});

test('the Thai in our letters: a switch of its own beside English, put together from the words, and the picture keeps its size', async ({ app }) => {
  const { page } = app, abc = page.locator('[data-for=letters]'), en = page.locator('[data-for=meaning]'), text = page.locator('#letters');
  await app.open({ speed: 1, lag: 5, length: 60 });
  await page.click('#begin');
  await expect(text).toBeHidden(); await abc.click(); await expect(text).toHaveText('sà-wàt-dii'); await expect(page.locator('#meaning')).toBeHidden();
  await toTap(page); await expect(abc).toBeVisible(); await app.question(); // as with English
  const id = await app.asked(); await expect(text).toHaveText(await page.evaluate(id => WORDS[id].say, id));
  await app.jump('Dialog'); await page.click('#next'); await en.click();
  await expect(text).toHaveText('sà-wàt-dii khâ, khun sà-baai-dii mái khá');
  const high = () => page.locator('#pic').evaluate(e => e.getBoundingClientRect().height), h = await high();
  for (let i = 0; i < 5; i++) { await page.click('#next'); await expect(page.locator('#guide')).toHaveText('Tap Next'); expect(await high()).toBe(h); }
  expect(await app.saved()).toMatchObject({ letters: true, meaning: true });
});

test('the first part also asks a word from the lesson before', async ({ app }) => {
  const { page } = app;
  await app.open({ all: true, lesson: 2, speed: 1, lag: 60000 });
  await page.click('#begin'); await app.jump('Part 1');
  const taps = (await app.saved()).lessons.lesson2.at.list.filter(x => x[0] === 'tap').map(x => x[1]);
  const { set, last } = await page.evaluate(() => ({ set: LESSONS[1].groups[0], last: LESSONS[0].groups.flat() }));
  expect(taps).toHaveLength(4);
  expect(taps.filter(id => set.includes(id)).sort()).toEqual([...set].sort());
  expect(last).toContain(taps.find(id => !set.includes(id)));
  await toTap(page);
  await expect(page.locator('.pick .tile')).toHaveCount(4);
});

test('a word without a clear picture is its short English word, on a tile of the same size', async ({ app }) => {
  const { page } = app;
  await app.open({ all: true, lesson: 2, speed: 1, lag: 60000 });
  await page.click('#begin'); await app.jump('Part 3');
  await toBuild(page);
  const can = page.locator('.grid .tile[data-id="can"]'), speak = page.locator('.grid .tile[data-id="speak"]');
  await expect(can).toHaveText('can');
  expect((await can.boundingBox()).width).toBeCloseTo((await speak.boundingBox()).width, 0);
});

test('every step says what to do', async ({ app }) => {
  const { page } = app, guide = page.locator('#guide');
  await app.open({ all: true, lesson: 2, speed: 1, lag: 5000 });
  await page.click('#begin'); await app.jump('Part 2');
  await expect(guide).toHaveText('Listen');
  await toTap(page); await expect(guide).toHaveText('Tap the picture you hear');
  await toSay(page); await expect(guide).toHaveText('ListenRepeatListen again');
  await toBuild(page); await expect(guide).toHaveText('Tap the pictures in the order you hear');
  await app.jump('Dialog'); await expect(guide).toHaveText('Tap Next to begin');
  await app.jump('Your turn'); await expect(guide).toHaveText('Tap Next to begin');
});

test('a lesson that was rebuilt starts again; the learned words stay', async ({ app }) => {
  await app.open({ all: true, list: true, saved: { 'learn-thai': { v: 7, speaker: 'm', meaning: false, words: learned(), last: 'lesson2', lessons: { lesson1: DONE, lesson2: { step: 'say', at: 2, done: ['review', 'words', 'tones'], missed: [] } } } } });
  await app.page.click('#go'); // the next thing to do is lesson 2
  await expect(app.page.locator('h1')).toHaveText('Getting along');
  const s = await app.saved();
  expect(s.lessons.lesson2.done).toEqual([]);
  expect(s.lessons.lesson1).toMatchObject({ step: 'end', done: DONE.done });
  expect(Object.keys(s.words)).toHaveLength(16);
});

test('variations: each Next says one sentence, the pictures to choose from stay the same, and nothing runs by itself', async ({ app }) => {
  const { page } = app, next = page.locator('#next'), guide = page.locator('#guide');
  await app.open({ all: true, lesson: 2 });
  await page.click('#begin'); await app.jump('Variations');
  const all = await page.evaluate(() => LESSONS[1].vary), order = () => page.locator('.grid .tile').evaluateAll(t => t.map(x => x.dataset.id));
  let before;
  for (const [i, s] of all.flat().entries()) {
    await expect(guide).toHaveText('Tap the pictures in the order you hear'); await expect(page.locator('#pause')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => said.at(-1))).toBe(s.th); await expect(page.locator('.grid')).not.toHaveClass(/held/);
    const tiles = await order(); expect(tiles).toHaveLength(8);
    if (i !== all[0].length) i && expect(tiles).toEqual(before); else expect(tiles).not.toEqual(before);
    before = tiles;
    await expect(page.locator('.slot')).toHaveCount(s.parts.length); await expect(next).not.toHaveClass(/ready/);
    for (const p of s.parts) await app.tap(p);
    await expect(guide).toHaveText('Tap Next'); await expect(next).toHaveClass(/ready/);
    const n = await app.said(); await page.waitForTimeout(500); expect(await app.said()).toBe(n); // it waits
    if (i === 6) { await page.reload(); await page.click('.list [data-id="lesson2"]'); await page.click('#begin'); await expect.poll(() => page.evaluate(() => said.at(-1))).toBe(s.th); expect(await app.step()).toBe('Variations'); await expect(page.locator('.grid')).not.toHaveClass(/held/); for (const p of s.parts) await app.tap(p); await expect(next).toHaveClass(/ready/); before = await order(); }
    await next.click();
  }
  await expect(page.locator('h2')).toHaveText('Next: Dialog');
});

test('the way back to all lessons is at the top before a lesson and a button at its end', async ({ app }) => {
  const { page } = app, top = page.locator('.home');
  await app.open({ all: true, lesson: 2, speed: 40 });
  await expect(top).toHaveText('All lessons'); await expect(page.locator('.stops')).toHaveCount(0);
  await top.click(); await expect(page.locator('.list')).toBeVisible(); await expect(page.locator('#road')).toBeHidden();
  await page.click('.list [data-id="lesson2"]'); await page.click('#begin'); await expect(page.locator('.stops button')).toHaveCount(10); await expect(top).toHaveText('');
  await app.jump('Your turn'); await through(page);
  await expect(page.locator('#more')).toBeVisible(); await expect(page.locator('#all')).toHaveClass(/plain/);
  await page.click('#all'); await expect(page.locator('.list')).toBeVisible();
});
