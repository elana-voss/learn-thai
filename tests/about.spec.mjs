// "About you": country and job are picked before lesson 1, and lessons 3 and 26 teach them.
import { expect, skip, test } from './help.mjs';
const row = p => p.locator('#about'), saved = own => ({ 'learn-thai': { v: 9, speaker: 'm', words: {}, lessons: {}, ...own } });
test('a new learner is asked for country and job first; the lessons then use them', async ({ app }) => {
  const { page } = app; await app.open({ all: true, list: true });
  await expect(page.locator('h1')).toHaveText('About you'); await expect(page.locator('#review')).toHaveCount(0); await expect(row(page)).toHaveClass('now');
  await page.click('#tell'); await expect(page.locator('h1')).toHaveText('Which country are you from?'); await expect(page.locator('.about .grid button')).toHaveCount(29);
  await page.click('[data-id=germany]'); await expect(page.locator('h1')).toHaveText('What do you do?'); await expect(page.locator('.about .grid button')).toHaveCount(31);
  await page.click('[data-id=engineer]');
  await expect(row(page)).toContainText('Germany, Engineer'); await expect(row(page)).toHaveClass('done'); await expect(page.locator('h1')).toHaveText('Meeting someone');
  await page.reload(); await expect(row(page)).toContainText('Germany, Engineer');
  expect(await page.evaluate(() => LESSONS[2].groups[5])).toEqual(['water', 'from', 'germany']);
  expect(await page.evaluate(() => [LESSONS[2].flow[5].at(-1).en, LESSONS[25].scene[0].m.en])).toEqual(['I come from Germany.', "I'm an engineer. And you?"]);
  await page.click('.list [data-id="lesson3"]'); await page.click('#begin'); await app.jump('Part 6'); const seen = new Set();
  while (await app.step() === 'Part 6' && !await page.locator('.lead').count()) { for (const t of await page.evaluate(() => said)) seen.add(t); if (await page.locator('.slots').count()) seen.add(...await page.locator('.grid [data-id=germany]').evaluateAll(e => e.map(x => x.dataset.id))); await page.waitForTimeout(140); await skip(page); }
  expect(seen.has('เยอรมัน')).toBe(true);
});
test('skipped: England and teacher stay, and it can be done later', async ({ app }) => {
  const { page } = app; await app.open({ all: true, list: true });
  await page.click('#skip'); await expect(page.locator('h1')).toHaveText('Meeting someone'); await expect(row(page)).toHaveClass('open');
  expect(await page.evaluate(() => [LESSONS[2].groups[5].length, LESSONS[2].flow[5].at(-1).en, LESSONS[25].scene[0].m.en])).toEqual([2, 'I come from England.', "I'm a teacher. And you?"]);
  await row(page).click(); await page.click('#none'); await page.click('[data-id=retired]'); await expect(row(page)).toContainText('Retired');
  expect(await page.evaluate(() => LESSONS[25].scene[0].m.th)).toBe('เกษียณแล้วครับ แล้วคุณล่ะครับ');
});
test('another choice later: the old word is not asked any more, and the part with the new one is offered again', async ({ app }) => {
  const { page } = app, word = { since: 1, last: null, due: 99999, again: false, card: null }, done = ['review', 'part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'vary', 'dialog', 'talk'];
  await app.open({ all: true, list: true, saved: saved({ own: { country: 'spain', job: null }, words: { spain: word, water: word }, lessons: { lesson3: { step: 'end', at: null, done, missed: [] } } }) });
  await expect(page.locator('[data-id=lesson3]')).toContainText('Done');
  await row(page).click(); await expect(page.locator('[data-id=spain]')).toHaveAttribute('aria-pressed', 'true'); await page.click('[data-id=usa]'); await page.click('#none');
  const s = await app.saved(); expect(Object.keys(s.words)).toEqual(['water']); expect(s.lessons.lesson3.done).not.toContain('part6');
  await expect(page.locator('[data-id=lesson3]')).toContainText('8 of 9');
});
for (const [width, height] of [[320, 568], [390, 700]]) test(`the two pickers fit at ${width}`, async ({ app }) => {
  const { page } = app; await page.setViewportSize({ width, height }); await app.open({ all: true, list: true }); await page.click('#tell');
  for (const id of ['switzerland', 'photographer']) {
    expect(await page.evaluate(() => [document.documentElement.scrollWidth <= innerWidth, [...document.querySelectorAll('.about button, .about span')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent)])).toEqual([true, []]);
    if (id === 'switzerland') await page.click(`[data-id=${id}]`);
  }
});
