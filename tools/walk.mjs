// Plays a part of a lesson in real time with the real recordings and prints, second by second, what a learner
// sees and hears. For the UX check in UX.md: pictures can't show rhythm, this can.
// npm run walk -- "Part 1" 90 [lesson]
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

const [step = 'Part 1', seconds = '90', lesson = '1'] = process.argv.slice(2);
const server = spawn('python3', ['-m', 'http.server', '8198'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 390, height: 700 } });
await page.goto('http://localhost:8198/');
await page.click(`.list [data-id="lesson${lesson}"]`);
await page.evaluate(() => {
  const t0 = performance.now(); window.out = [];
  const log = (kind, text) => out.push([(performance.now() - t0) / 1000, kind, text]);
  const say = Sound.say; let asked, heard;
  Sound.say = async (th, o) => {
    const w = Object.entries({ ...WORDS, ...NAMES }).find(([, x]) => x.th === th);
    asked = w?.[0]; heard = th;
    await say(th, { ...o, onstart: () => { log('HEAR', w ? w[0] : th); o.onstart?.(); } });
    log('quiet', '');
  };
  let last = '';
  const look = () => {
    const g = document.querySelector('#guide'), now = document.querySelector('#guide .now')?.textContent;
    const what = document.querySelector('.slots') ? 'sentence tiles' : document.querySelector('.pick') ? `${document.querySelectorAll('.pick .tile').length} pictures` : document.querySelector('.big') ? 'one big picture' : document.querySelector('.scene') ? 'scene' : document.querySelector('.who') ? 'choice of person' : '';
    const text = `${g.hidden ? '' : now ? `[${now}]` : g.innerText.replace(/\s+/g, ' ')} / ${what}`;
    if (text !== last) { last = text; log('SEE', text); }
    // The stand-in learner taps Next 1.5 seconds after it is highlighted.
    const next = document.querySelector('#next.ready');
    if (next && !next.dataset.soon) { next.dataset.soon = 1; setTimeout(() => { delete next.dataset.soon; if (next.matches('.ready')) { log('TAP', 'Next'); next.click(); } }, 1500); }
    // The stand-in learner answers 1.5 seconds after a question can be answered.
    const grid = document.querySelector('.grid:not(.held)');
    if (grid && !document.querySelector('.pick .tile.right') && !grid.dataset.soon) {
      grid.dataset.soon = 1;
      setTimeout(() => {
        const sentence = LESSONS.flatMap(l => [...(l.vary || []).flat(), ...l.flow.flat().flatMap(s => s.m ? [s.m, s.f] : [s])]).find(s => s.th === heard);
        const id = grid.matches('.pick') ? asked : sentence?.parts[document.querySelectorAll('.slot.full').length];
        const tile = grid.querySelector(`[data-id="${id}"]:not(.used)`);
        delete grid.dataset.soon;
        if (tile) { log('TAP', id); tile.click(); }
      }, 1500);
    }
  };
  setInterval(look, 40);
});
await page.click('#begin');
if (step !== 'Part 1') await page.click(`.stops [aria-label="${step}"]`);
await page.waitForTimeout(+seconds * 1000);
let before = 0;
for (const [t, kind, text] of await page.evaluate(() => out)) { console.log(`${t.toFixed(1).padStart(6)}  +${(t - before).toFixed(1).padEnd(4)} ${kind.padEnd(5)} ${text}`); before = t; }
await browser.close(); server.kill();
