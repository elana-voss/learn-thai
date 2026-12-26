# Learn Thai

Browser app for learning spoken Thai with pictures and sound. No reading, writing or grammar lessons.
Modelled on Total Physical Response lessons. Goal: A1 listening and speaking (about 500 words in two phases).

Status: lesson 1 of phase 1, as a test. The Thai wording and the recordings still need a native speaker's check.

## Run
Open `index.html` in a browser. Nothing to install or build.

## Files
- `lesson1.js`: everything that belongs to lesson 1
- `art.js`: pictures
- `audio.js`: plays the clips, optional recording of the learner
- `audio/`: recorded clips. GitHub makes them again whenever a lesson file changes (`tools/record.mjs`, needs the `AZURE_SPEECH_KEY` secret)
- `app.js`: lesson steps, the same for every lesson
- `PLAN.md`: what is left until version 1.0
- `DESIGN.md`, `style.css`: design rules and look
- `fonts/`: Sarabun, SIL Open Font License
