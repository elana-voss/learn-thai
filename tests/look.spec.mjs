// Every screen at four sizes, compared with the approved pictures in tests/look, plus accessibility.
import AxeBuilder from '@axe-core/playwright';
import { expect, skip, test } from './help.mjs';

const go = async (app, step, next = 0) => { await app.page.click('#begin'); await app.jump(step); for (let i = 0; i < next; i++) await skip(app.page); };
// A still picture: paused, or on a screen without Stop, waiting for the learner after the Thai was heard.
const quick = async app => app.page.evaluate(() => { window.lag = window.length_ = 1; });
const quiet = async app => {
  const { page } = app;
  if (await page.locator('#pause').isVisible()) await page.click('#pause');
  else { await quick(app); await page.click('#cue'); await (await page.locator('.grid').count() ? expect(page.locator('.grid')).not.toHaveClass(/held/) : expect(page.locator('#next')).toHaveClass(/ready/)); }
  await page.mouse.move(0, 0);
};
// English and the Thai in our letters switched on: the fullest a screen can be.
const both = async app => { for (const t of ['meaning', 'letters']) await app.page.click(`[data-for=${t}]`); };
const next = async (app, n) => { for (let i = 0; i < n; i++) await skip(app.page); };
const part = async (app, name) => { await app.page.click('#begin'); await app.jump(name); };
const nextTo = async (app, what) => { while (!await app.page.locator(what).count()) await next(app, 1); };
const toBuild = app => nextTo(app, '.slots'), toTap = app => nextTo(app, '.pick'), toSay = app => nextTo(app, '#guide li');
const SCREENS = {
  start: async () => {},
  word: async app => { await part(app, 'Part 3'); await quiet(app); },
  question: async app => { await part(app, 'Part 3'); await toTap(app); await quiet(app); },
  answered: async app => { await part(app, 'Part 3'); await toTap(app); await quiet(app); const id = await app.asked(); await app.page.evaluate(id => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== id).click(), id); await quiet(app); await both(app); await app.page.mouse.move(0, 0); },
  'say-word': async app => { await part(app, 'Part 3'); await toSay(app); await both(app); await quiet(app); },
  tones: async app => { await part(app, 'Part 6'); while (!await app.page.locator('.tone').count()) await next(app, 1); await quiet(app); },
  build: async app => { await part(app, 'Part 3'); await toBuild(app); await quiet(app); },
  'build-both': async app => { await part(app, 'Part 3'); await toBuild(app); await both(app); await quiet(app); },
  built: async app => { await part(app, 'Part 3'); await toBuild(app); await app.page.click('#cue'); for (const p of ['you', 'name', 'what', 'polite-f']) await app.tap(p); await expect(app.page.locator('#guide li')).toHaveCount(3); await quiet(app); },
  done: async app => { await part(app, 'Part 3'); await toSay(app); await quick(app); await expect(app.page.locator('#guide')).toHaveText('Done', { timeout: 9000 }); await quiet(app); },
  'part-end': async app => { await part(app, 'Part 3'); await toBuild(app); await next(app, 1); await quiet(app); },
  choose: async app => { await app.page.click('#begin'); await app.page.click('.stops [aria-label="Dialog"]'); },
  listen: async app => { await app.page.click('#begin'); await both(app); await app.jump('Dialog'); },
  line: async app => { await go(app, 'Dialog', 1); await quiet(app); await both(app); },
  // Somebody speaks: the speech sign is on.
  talking: async app => { await go(app, 'Your turn', 1); await app.page.evaluate(() => { window.lag = 1; window.length_ = 60000; }); await app.page.click('#cue'); await expect(app.page.locator('.waves')).toBeVisible(); },
  'your-turn': async app => { await go(app, 'Your turn', 1); await quiet(app); await app.page.click('[data-for=meaning]'); },
  end: async app => { await part(app, 'Part 1'); await toBuild(app); await app.page.click('#cue'); await app.tap('polite-m'); await app.jump('Your turn'); await nextTo(app, '#all'); },
  'ask-dialog': async app => { await go(app, 'Dialog', 7); },
  'ask-you': async app => { await go(app, 'Your turn', 11); await quiet(app); await both(app); }
};
// Lesson 2: what lesson 1 doesn't have, a table and words shown as English words.
const SECOND = {
  '2-start': async () => {},
  '2-word': async app => { await part(app, 'Part 5'); await next(app, 2); await quiet(app); },
  '2-question': async app => { await part(app, 'Part 3'); await toTap(app); await quiet(app); },
  '2-build': async app => { await part(app, 'Part 6'); await toBuild(app); await quiet(app); },
  '2-line': async app => { await go(app, 'Dialog', 4); await quiet(app); await both(app); },
  '2-your-turn': async app => { await go(app, 'Your turn', 4); await quiet(app); await both(app); },
  '2-ask-dialog': async app => { await go(app, 'Dialog', 8); await quiet(app); },
  '2-ask-you': async app => { await go(app, 'Your turn', 11); await quiet(app); }
};
// Lesson 3: a room, and pictures of whole people.
const THIRD = {
  '3-start': async () => {},
  '3-word': async app => { await part(app, 'Part 1'); await quiet(app); },
  '3-question': async app => { await part(app, 'Part 2'); await toTap(app); await quiet(app); },
  '3-build': async app => { await part(app, 'Part 5'); await toBuild(app); await both(app); await quiet(app); },
  '3-line': async app => { await go(app, 'Dialog', 4); await quiet(app); await both(app); },
  '3-ask-dialog': async app => { await go(app, 'Dialog', 8); await quiet(app); }
};
// The later lessons: new places, numbers, long lines, everything switched on.
const LATER_ONES = Object.fromEntries([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].flatMap(n => [
  [`${n}-start`, async () => {}],
  [`${n}-question`, async app => { await part(app, 'Part 3'); await toTap(app); await quiet(app); }],
  [`${n}-build`, async app => { await part(app, 'Part 4'); await toBuild(app); await quiet(app); await both(app); }],
  [`${n}-line`, async app => { await go(app, 'Dialog', 4); await quiet(app); await both(app); }],
  [`${n}-your-turn`, async app => { await go(app, 'Your turn', 4); await quiet(app); await both(app); }]
]));
const lessonOf = name => +/^\d+/.exec(name)?.[0] || 1;
const SAVED = {
  lessons: { 'learn-thai': { v: 9, speaker: 'm', meaning: false, words: {}, lessons: { lesson1: { step: 'end', at: null, done: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'vary', 'dialog', 'talk'], missed: [] }, lesson2: { step: 'part3', at: null, done: ['review', 'part1', 'part2'], missed: [] } } } },
  'lessons-done': { 'learn-thai': { v: 9, speaker: 'm', meaning: false, words: {}, lessons: { lesson1: { step: 'end', at: null, done: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'vary', 'dialog', 'talk'], missed: [] } } } }
};
// A learner with words due: 20 days after the first lesson, with a missed word.
const LATER = { 'learn-thai': { v: 9, speaker: 'm', meaning: false, lessons: SAVED['lessons-done']['learn-thai'].lessons, words: Object.fromEntries('hello polite-m polite-f i-m i-f you name what who this friend fine thanks yes not question'.split(' ').map(id => [id, { since: 20000, last: null, due: 20001, again: id === 'you', card: null }])) } };
const DUE = {
  'due-lesson': { second: true }, 'due-only': {},
  'start-review': { second: true, show: async app => { await app.page.click('#go'); } },
  review: { show: async app => { await app.page.click('#review'); await quiet(app); } },
  'review-end': { show: async app => { await app.page.click('#review'); await wrong2(app); while (await app.page.locator('#next').count()) await skip(app.page); } },
  fresh: { show: async app => { await app.page.click('#fresh'); } }
};
const wrong2 = async app => app.page.evaluate(() => [...document.querySelectorAll('.pick .tile')].find(x => x.dataset.id !== 'you').click());
const SIZES = [[320, 568], [360, 640], [390, 700], [1280, 800]];

for (const [name, show] of [...Object.entries(SCREENS), ...Object.entries(SECOND), ...Object.entries(THIRD), ...Object.entries(LATER_ONES), ['lessons', null], ['lessons-done', null], ...Object.keys(DUE).map(k => [k, DUE[k].show || null])]) for (const [width, height] of SIZES)
  test(`${name} at ${width}`, async ({ app }) => {
    const { page } = app;
    await page.setViewportSize({ width, height });
    await app.open({ speed: 1, lag: 60000, all: lessonOf(name) > 1, lesson: lessonOf(name), second: name === 'lessons' || DUE[name]?.second, list: !show || !!DUE[name], saved: DUE[name] ? LATER : SAVED[name] });
    await show?.(app);
    if (!show) await expect(page.locator('#go:disabled')).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);
    const loose = await page.evaluate(() => {
      const out = [], w = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > w) out.push('scrolls sideways');
      const h = document.documentElement;
      if (document.querySelector('.dock') && h.scrollHeight > h.clientHeight + 1) out.push('scrolls down by ' + (h.scrollHeight - h.clientHeight));
      for (const e of document.querySelectorAll('button, h1, h2, p:not(.sr)')) {
        const r = e.getBoundingClientRect();
        if (r.width && !e.closest('#row') && (r.left < -1 || r.right > w + 1)) out.push('outside: ' + (e.id || e.textContent));
        if (e.id !== 'stepname' && e.scrollWidth > e.clientWidth + 1 && !e.matches('.stops *, .cue')) out.push('cut off: ' + (e.id || e.textContent));
      }
      return out;
    });
    expect(loose).toEqual([]);
    await page.evaluate(() => { const r = document.querySelector('#row'); r?.dispatchEvent(new Event('pointerdown', { bubbles: true })); if (r) r.scrollLeft = 0; }); // a long row stands still at its beginning
    await expect(page).toHaveScreenshot(`${name}-${width}.png`);
    if (width === 390) {
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target).join(', ')}`)).toEqual([]);
    }
  });

test('a very long name never moves anything', async ({ app }) => {
  const { page } = app;
  await page.setViewportSize({ width: 320, height: 568 });
  await app.open({ speed: 1, lag: 60000 });
  await page.click('#begin');
  const places = () => page.evaluate(() => [...document.querySelectorAll('.home, .stops')].map(e => e.getBoundingClientRect().toJSON()));
  const before = await places();
  await page.evaluate(() => { document.querySelector('#stepname').textContent = 'Long '.repeat(40) + 'x'.repeat(80); });
  expect(await places()).toEqual(before);
});

// White spots appeared on a phone in pictures that were drawn again and again while something moved (see DESIGN.md).
for (const [lesson, step, moves] of [[1, 'Part 1', '.cue[data-is=listen]'], [1, 'Dialog', '.waves'], [1, 'Your turn', '.waves'], [1, 'Part 1', '#guide .run'], [2, 'Dialog', '.waves'], [2, 'Your turn', '.waves'], [3, 'Dialog', '.waves'], [5, 'Dialog', '.waves'], [6, 'Dialog', '.waves'], [8, 'Dialog', '.waves'], [10, 'Dialog', '.waves'], [14, 'Dialog', '.waves'], [15, 'Dialog', '.waves']]) test(`nothing is drawn again while something moves: lesson ${lesson}, ${step}, ${moves}`, async ({ app, browser }) => {
  const { page } = app;
  await app.open({ speed: 1, lag: 1, length: 60000, all: true, lesson });
  await page.click('#begin'); await app.jump(step);
  if (moves === '#guide .run') while (!await page.locator('#guide li').count()) await skip(page);
  if (!step.startsWith('Part')) await page.click('#next');
  await expect(page.locator(moves)).toBeVisible({ timeout: 8000 });
  await page.waitForTimeout(700);
  await browser.startTracing(page, { categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline'] });
  await page.waitForTimeout(1500);
  const { traceEvents } = JSON.parse(await browser.stopTracing());
  const count = name => traceEvents.filter(e => e.name === name).length;
  expect({ paint: count('Paint'), raster: count('RasterTask') }).toEqual({ paint: 0, raster: 0 });
});
