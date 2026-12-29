# Learn Thai

Browser app for learning spoken Thai with pictures and sound. No reading, writing or grammar lessons.
Modelled on Total Physical Response lessons. Goal: A1 listening and speaking (about 500 words in two phases).

Status: lesson 1 of phase 1, as a test. The Thai is checked by AI only, see "Language" in `PLAN.md`.

## Run
Open `index.html` in a browser. Nothing to install or build.

## Tests
`npm ci`, then `npm test`: lesson files and recordings, every step played by a robot, every screen compared with its reference picture, accessibility.
Tests run in Chrome where the app is built, never on GitHub: failed runs there send the owner emails. After a wanted change of the look, `npm run look` makes new reference pictures; do that before a new lesson is finished, not after every change.

## Files
- `METHOD.md`: how the app teaches
- `UX.md`: rules for using it, and the check before anything is shown
- `COURSE.md`: the plan of all lessons, read by the tests. `npm run plan` prints it with the Thai sentences
- `words.js`: every word of the course, once, with a permanent ID
- `course.js`: the topics in order
- `lessons/`: one file per lesson, with everything that belongs to it
- `art.js`: pictures
- `audio.js`: plays the clips, optional recording of the learner
- `audio/`: recorded clips. GitHub records new lines when `lessons/` or `words.js` change and puts the takes on the branch `takes`; that is all that runs there (`tools/record.mjs`, needs the `AZURE_SPEECH_KEY` secret). Then `tools/choose.py` checks them here, keeps the best ones, and `tools/pack.mjs` puts them together into three files for each lesson, `audio/packs/`, which the app loads
- `audio.js`: plays the recordings with `lib/howler.js` (Howler, MIT)
- `memory.js`: word memory, decides when a word comes back. Scheduling by `lib/ts-fsrs.js` (`npm run lib` makes it again)
- `lib/floating-ui.js`: keeps the bubble of a tapped word on the screen (Floating UI, MIT; `npm run lib` too)
- `app.js`: lesson steps, the same for every lesson
- `PLAN.md`: what is left until version 1.0
- `DESIGN.md`, `style.css`: design rules and look
- `fonts/`: Sarabun, SIL Open Font License (latin, and latin-ext for the tone marks)
