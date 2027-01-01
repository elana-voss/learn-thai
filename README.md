# Learn Thai

Browser app for learning spoken Thai with pictures and sound. No reading, writing or grammar lessons.
Modelled on Total Physical Response lessons. Goal: A1 listening and speaking (about 500 words in two phases).

Status: all 32 lessons are built. The Thai is checked by AI only, see "Language" in `PLAN.md`.
Live at https://elana-voss.github.io/learn-thai/ (GitHub Pages, from the branch `main`: a push is live a minute or two later). After every change of the app run `npm run offline` before the commit; a test checks it.

## Run
`python3 -m http.server` in this folder, then open http://localhost:8000. Nothing to install or build. (Opened as a file, the browser blocks the recordings.)

## Tests
`npm ci`, then `npm test`: lesson files and recordings, every step played by a robot, every screen compared with its reference picture, accessibility.
Tests run in Chrome where the app is built, never on GitHub: failed runs there send the owner emails. After a wanted change of the look, `npm run look` makes new reference pictures; do that before a new lesson is finished, not after every change.

## Files
- `METHOD.md`: how the app teaches
- `UX.md`: rules for using it, and the check before anything is shown
- `COURSE.md`: the plan of all lessons, read by the tests. `npm run plan` prints it with the Thai sentences
- `words.js`: every word of the course, once, with a permanent ID
- `own.js`: the countries and jobs to choose from under "About you", and how they get into lessons 3 and 26. `flags.js` has the flags (`tools/flags.mjs`, country-flag-icons, MIT)
- `course.js`: the topics in order
- `lang.js`, `lang/`: the languages of the app, one file each, written by `tools/lang.mjs` (see "Languages" in `METHOD.md`), with `lib/i18next.js` (i18next, MIT; `npm run lib`)
- `lessons/`: one file per lesson, with everything that belongs to it
- `art.js`: pictures
- `audio/`: recorded clips. GitHub records new lines when a change of `lessons/`, `words.js`, `own.js`, `tools/record.mjs` or `audio/again.json` is pushed to the branch `record` (never to `main`: that is live) and puts the takes on the branch `takes`; that is all that runs there (`tools/record.mjs`, needs the `AZURE_SPEECH_KEY` secret). Then `tools/choose.py` checks them here, keeps the best ones, and `tools/pack.mjs` puts them together into a few files for each lesson and one for each country and job, `audio/packs/`, which the app loads
- `audio.js`: plays the recordings with `lib/howler.js` (Howler, MIT), and records the learner if wanted
- `memory.js`: word memory, decides when a word comes back. Scheduling by `lib/ts-fsrs.js` (`npm run lib` makes it again)
- `lib/floating-ui.js`: keeps the bubble of a tapped word on the screen (Floating UI, MIT; `npm run lib` too)
- `app.js`: lesson steps, the same for every lesson
- `offline.js`: saves the app on the device; `sw.js` does the work and is written by Workbox (`npm run offline`, settings in `tools/offline.mjs`). A newer version is saved in the background and used as soon as it is there if the list of lessons is on the screen and still untouched, otherwise at the next start, never during a lesson in the same tab
- `manifest.webmanifest`, `icons/`: name and icon for the home screen (`npm run icons`)
- `PLAN.md`: what is left until version 1.0
- `DESIGN.md`, `style.css`: design rules and look
- `fonts/`: Sarabun, SIL Open Font License (latin, and latin-ext for the tone marks)
