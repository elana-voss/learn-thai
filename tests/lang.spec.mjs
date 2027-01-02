// The app in another language: the picker, what it changes, and what happens when something is missing.
import { readFileSync } from 'node:fs';
import { read } from '../tools/record.mjs';
import { expect, skip, test } from './help.mjs';
const IN = (lang, more) => ({ 'learn-thai': { v: 9, speaker: 'm', meaning: true, letters: false, lessons: {}, words: {}, own: { country: 'switzerland', job: 'teacher' }, lang, ...more } });

const choose = async (page, id) => { if (await page.locator('#lang:not([open])').count()) await page.click('#lang summary'); await page.click(`#lang [data-lang=${id}]`); };

// What lang.js offers: everybody the finished languages, with ?try the drafts too.
const [, all] = readFileSync('lang.js', 'utf8').match(/const ALL = \{(.*)\};/), NAMES = [...all.matchAll(/name: '([^']+)', flag: '\w+'(, draft: true)?/g)];
test('a language that is not finished is only offered with ?try in the address', async ({ app }) => {
  await app.open({ list: true });
  await expect(app.page.locator('#lang li')).toHaveText(NAMES.filter(x => !x[2]).map(x => x[1]));
  await app.page.goto('/?try');
  await expect(app.page.locator('#lang li')).toHaveText(NAMES.map(x => x[1]));
});

test('the picker changes the app at once, it stays so, and back to English nothing German is left', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, all: true }); await page.goto('/?try');
  await expect(page.locator('h1')).toHaveText('About you');
  await choose(page, 'de');
  await expect(page.locator('h1')).toHaveText('Über dich');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('#lang summary')).toBeFocused(); await expect(page.locator('#lang')).not.toHaveAttribute('open');
  await page.click('#tell');
  const names = await page.locator('.about .grid span').allTextContents();
  expect(names).toContain('Österreich'); expect([...names].sort((a, b) => a.localeCompare(b, 'de'))).toEqual(names);
  await page.goto('/'); // chosen once, it stays
  await expect(page.locator('h1')).toHaveText('Über dich');
  await choose(page, 'en');
  await expect(page.locator('h1')).toHaveText('About you');
  await expect(page.locator('.list')).toContainText('Meeting someone');
  expect(await page.evaluate(() => [WORDS.hello.en, WORDS.can.tile, OWN.country.germany.en, WORDS.germany.look])).toEqual(['hello, also goodbye', 'can', 'Germany', 'A flag: Germany']);
});

test('words, word tiles, sentences and the row of a lesson are in the chosen language, the Thai stays', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, all: true, saved: IN('de') });
  await expect(page.locator('#about')).toContainText('Schweiz');
  await page.click('[data-id=lesson2]');
  await expect(page.locator('h1')).toHaveText('Sich verständigen');
  await page.click('#begin');
  await page.locator('.stops [aria-label=Dialog]').click(); await page.locator('.who button').first().click();
  await expect(page.locator('#guide')).toHaveText('Tippe zum Start auf Weiter');
  await skip(page);
  await expect(page.locator('#meaning')).toHaveText('Kannst du Thai sprechen?');
  await expect(page.locator('#row svg text').first()).toHaveText('können');
  expect(await page.evaluate(() => said.at(-1))).toBe('คุณพูดไทยได้ไหมครับ');
});

test('a language whose file cannot be loaded: the app says so and stays as it was', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true }); await page.goto('/?try');
  await page.route('**/lang/de.js', r => r.abort());
  page.removeAllListeners('console'); // the browser itself reports the missing file
  await choose(page, 'de');
  await expect(page.locator('[role=alert]')).toHaveText('The language could not be loaded. Please check your connection.');
  await expect(page.locator('#lang summary')).toHaveText('English');
  expect((await app.saved())?.lang).toBeUndefined();
  await page.unroute('**/lang/de.js');
  await choose(page, 'de'); // the next try works
  await expect(page.locator('h1')).toHaveText('Über dich');
});

test('without a choice the app takes the language of the phone', async ({ browser }) => {
  const c = await browser.newContext({ locale: 'de-AT' }), page = await c.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Über dich');
  await c.close();
});

test('a language file that comes late changes nothing any more once the list was left or another language was chosen', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true }); await page.goto('/?try');
  let go; await page.route('**/lang/de.js', async r => { await new Promise(f => go = f); await r.continue(); });
  await choose(page, 'de'); await expect.poll(() => !!go).toBe(true);
  await page.click('[data-id=lesson1]'); go(); await page.waitForTimeout(500);
  await expect(page.locator('#begin')).toHaveText('Start the lesson'); // still in the lesson, still English
  await page.click('.home'); await expect(page.locator('#lang summary')).toHaveText('English');
  await page.reload(); go = null;
  await choose(page, 'de'); await expect.poll(() => !!go).toBe(true); await choose(page, 'en'); go(); await page.waitForTimeout(500);
  await expect(page.locator('h1')).toHaveText('About you'); expect((await app.saved()).lang).toBe('en');
});

test('changed in the middle of a lesson: house, dots and pictures follow, the place is kept', async ({ app }) => {
  const { page } = app;
  await app.open({ list: true, all: true, saved: IN('en') }); await page.goto('/?try');
  await page.click('[data-id=lesson1]'); await page.click('#begin'); await app.jump('Part 2'); await page.click('.home');
  await choose(page, 'de'); await page.click('#go');
  await expect(page.locator('.stops [aria-current]')).toHaveAttribute('aria-label', 'Teil 2');
  await expect(page.locator('.home')).toHaveAttribute('aria-label', 'Alle Lektionen');
  expect(await page.evaluate(() => ['monday', 'december', 'new'].map(id => new DOMParser().parseFromString(pic(id), 'text/html').querySelector('text').textContent))).toEqual(['MO', 'DEZ', 'NEU']);
  await page.click('.home'); await choose(page, 'en'); await page.click('#go');
  await expect(page.locator('.stops [aria-current]')).toHaveAttribute('aria-label', 'Part 2');
  expect(await page.evaluate(() => ['monday', 'december', 'new'].map(id => new DOMParser().parseFromString(pic(id), 'text/html').querySelector('text').textContent))).toEqual(['MON', 'DEC', 'NEW']);
});

test('country and job in a sentence take the form the language asks for, never an English one', async ({ app }) => {
  await app.open({ list: true, all: true, saved: IN('de') });
  expect(await app.page.evaluate(() => {
    LANG.de.lessons.lesson3 = { 'ผมมาจาก<country>ครับ': 'Ich komme aus <country>.' }; LANG.de.lessons.lesson26 = { 'ผม<job>ครับ': 'Ich bin <job:m>.' };
    const say = (id, own, start) => JSON.stringify(personal(Lang.lesson({ id, x: start }), own).x.en), a = { th: 'ผมมาจาก<country>ครับ', en: 'I come from <country>.' }, b = { th: 'ผม<job>ครับ', en: "I'm <job>." };
    return [say('lesson3', { country: 'switzerland' }, a), say('lesson26', { job: 'nurse' }, b), say('lesson26', { job: 'retired' }, b)];
  })).toEqual(['"Ich komme aus der Schweiz."', '"Ich bin Krankenpfleger."', '"Ich bin im Ruhestand."']);
});

test('in Thai the meaning is the spoken sentence itself, also with the country and the job in it', async ({ app }) => {
  await app.open({ list: true, all: true, saved: IN('th') });
  const wrong = await app.page.evaluate(lessons => {
    const bad = [], look = x => { if (!x || typeof x !== 'object') return; if (x.th && x.parts && x.en !== x.th) bad.push([x.th, x.en]); Object.values(x).forEach(look); };
    for (const job of Object.keys(OWN.job)) for (const country of ['germany', 'usa']) for (const l of lessons) look(personal(Lang.lesson(l), { country, job }));
    return bad.slice(0, 5);
  }, read().WRITTEN.filter(l => ['lesson3', 'lesson26'].includes(l.id)));
  expect(wrong).toEqual([]);
});

test('the languages open with a tap, each with its flag, and close with a tap beside them, Escape or the one in use', async ({ app }) => {
  const { page } = app, list = page.locator('#lang ul');
  await app.open({ list: true });
  await expect(list).toBeHidden();
  await page.click('#lang summary'); await expect(list).toBeVisible();
  await expect(page.locator('#lang li .flag svg')).toHaveCount(NAMES.filter(x => !x[2]).length);
  await page.mouse.click(30, 60); await expect(list).toBeHidden();
  await page.click('#lang summary'); await page.keyboard.press('Escape'); await expect(list).toBeHidden(); await expect(page.locator('#lang summary')).toBeFocused();
  await page.click('#lang summary'); await page.click('#lang [aria-current]'); await expect(list).toBeHidden();
  await expect(page.locator('h1')).toHaveText('About you');
});
