import { test as base, expect } from '@playwright/test';

// A stand-in voice: silent, quick, and it remembers what it was asked to say. speed shortens every pause.
const fakeVoice = ({ speed, lag, length }) => {
  const real = window.setTimeout.bind(window);
  window.said = []; window.speed = speed; window.lag = lag; window.length_ = length;
  let queue = [];
  Object.defineProperty(window, 'speechSynthesis', { value: {
    getVoices: () => [{ lang: 'th-TH', name: 'fake' }], addEventListener() {},
    cancel() { queue.forEach(clearTimeout); queue = []; },
    speak(u) { queue = [real(() => { said.push(u.text); u.onstart?.(); }, window.lag), real(() => u.onend?.(), window.lag + window.length_)]; }
  } });
  window.SpeechSynthesisUtterance = function (text) { this.text = text; };
  window.setTimeout = (f, ms, ...a) => real(f, (ms || 0) / window.speed, ...a);
  let seed = 7; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
};

// Learners see Next only when the lesson waits for it. The tests use it on every screen, to get to a place quickly.
export const skip = page => page.evaluate(() => document.querySelector('#next').click());

export const test = base.extend({
  // Opens the app with the stand-in voice and fails the test on any error on the page.
  app: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    // Firefox notes every sound that was still loading when a test reloads the page.
    page.on('console', m => { if (m.type() === 'error' && !m.text().includes('Navigated away from page')) errors.push(m.text()); });
    const app = {
      page,
      async open({ speed = 20, lag = 3, length = 8, saved, second, all, list, lesson = 1 } = {}) {
        await page.addInitScript(fakeVoice, { speed, lag, length });
        if (saved) await page.addInitScript(s => { if (!localStorage.length) for (const [k, v] of Object.entries(s)) localStorage.setItem(k, JSON.stringify(v)); }, saved);
        await page.route('**/audio/clips.js', r => r.fulfill({ body: 'const CLIPS = {};', contentType: 'text/javascript' }));
        // Only lesson 1 unless asked: most tests are about one lesson. second gives lesson 2 a long name.
        await page.route(/lessons\/(?!01)\d+\.js/, async r => {
          if (all) return r.continue();
          const body = second && r.request().url().endsWith('02.js') ? (await (await r.fetch()).text()).replace("title: 'Getting along'", "title: 'A second lesson with quite a long name'") : '';
          await r.fulfill({ contentType: 'text/javascript', body });
        });
        await page.goto('/');
        if (!list) await page.click(`.list [data-id="lesson${lesson}"]`); // to the start of a lesson
      },
      step: () => page.locator('.stops [aria-current]').getAttribute('aria-label'),
      saved: () => page.evaluate(() => JSON.parse(localStorage.getItem('learn-thai'))),
      said: () => page.evaluate(() => said.length),
      // The word being asked for, found by what was said last.
      asked: () => page.evaluate(() => { const t = said.at(-1); return [...document.querySelectorAll('.pick .tile')].map(x => x.dataset.id).find(id => WORDS[id].th === t); }),
      question: () => page.waitForFunction(() => document.querySelector('.pick:not(.held)') && !document.querySelector('.tile.right') && said.length),
      tap: id => page.locator(`.grid .tile[data-id="${id}"]:not(.used)`).click(),
      // Before a role play it takes the first person offered, Tom.
      jump: async name => { await page.locator(`.stops [aria-label="${name}"]`).click(); const tom = page.locator('.who button').first(); if (await tom.count()) await tom.click(); }
    };
    await use(app);
    expect(errors).toEqual([]);
  }
});
export { expect };
