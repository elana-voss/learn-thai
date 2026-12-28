# Plan: from lesson 1 to a production-ready app

## 1. Goal
A complete beginner can hold simple everyday conversations in Thailand by listening and speaking: CEFR A1, about 500 words, no reading, writing or grammar lessons. The method is written down in `METHOD.md`, which comes before everything in this plan.

Success is not "lessons finished" but **words still understood and said weeks later**.

**Production ready** means version 1.0: phase 1 (16 lessons, about 250 immediately useful words: greetings, prices, shopping, food, rides, directions), at its own web address, on phone and PC, passing every gate in section 6. Phase 2 (about 250 more words) completes A1 and ships afterwards on the same app.

## 2. Where we are
Done: lesson 1 with six steps, design rules (`DESIGN.md`), lesson data separate from the app, recorded male and female voices, a job that records changed lines by itself.

Milestone 1 also brought: central word list, lesson list, resuming at the exact place, pausing when the app is hidden or a call comes in, loading per lesson, short scenes for abstract words, recordings checked by speech recognition, and automatic tests. Milestone 2 brought the word memory with review and start fresh.

**Missing**
- More lessons, own address, offline use.

## 3. Rules for all lessons
- About 16 new words. Length: 15 minutes including review, to be corrected after timing real beginners. Leave at any point, resume at the same item.
- Every lesson ends with one dialog, made of known words: heard first, then the learner plays a part. The setting is in `COURSE.md`. No separate story that is only listened to (decided with the owner, 27 December 2026).
- Sentences mix old and new words, and this is written into the lesson by hand, because sentences are recorded in advance.
- The same question never comes twice, except after a mistake. The tones step compares three or four words with different melodies.
- Pictures must be understood without English. Words without a clear picture are shown as the short English word, see `METHOD.md`.
- Every lesson ends in something usable, such as agreeing a fare.

## 4. Word memory (spaced repetition)
One system for the whole app: **one memory record per word**, scheduled by **FSRS**.

- **Used in two places:** the review, and the older words mixed into the picture questions of the next lesson.
- **Not used inside a lesson.** There a new word simply returns in each step in a different task.
- **Review** opens every lesson from 2 on, and is also its own entry in the lesson list. It therefore keeps working after the last lesson and after a break.
- **What counts:** only picture questions and review, because only they have a right and a wrong answer. The first answer to a word on each local calendar day counts: right = Good, wrong = Again. Skipped counts as nothing.
- **A new word's first real test is the next lesson or the next day.** Right after hearing it, a correct tap says little.
- **Several lessons a day:** words that aren't due aren't tested, but appear in sentences. A missed word is reviewed in the next lesson, even on the same day.
- **Settings, from a simulation of all 16 lessons at 3 to 4 a week:** aim for 80% remembered, at most 30 words per review, about 3 minutes. With a short review on days without a lesson there is no backlog, and about 90% is known a week after the last lesson. Without any review on free days about 130 words wait at the end, and about 80% is known. So the list offers a review every day something is due. Real learners will differ, so this is checked in the beginner tests.
- **Backlog:** if more than 30 words are due, the app suggests a review first, then the new lesson. The learner can still skip it.
- **Speaking** is practised but not graded by the app. It is not measured.
- **Start fresh:** one action with a confirmation erases progress and all word records.

## 5. Technology
A plain web app without a framework: small, fast, no server. A library is used wherever it does a job better than our own code:

| Job | Choice |
|---|---|
| Scheduling words | `ts-fsrs` (MIT), a fixed version stored in the repo, daily intervals only |
| Playing sound | `howler` (MIT), a fixed version stored in the repo |
| Offline use | `workbox-build` (MIT) |
| Checking lesson files | `zod` (MIT), in tests only |
| Logic tests | Node's built-in test runner |
| Browser tests, screenshots | Playwright (Apache 2.0) |
| Accessibility checks | `@axe-core/playwright` (MPL 2.0), in tests only |
| Voices | Azure Speech, recorded in advance: Pattara (man) and New Premwadee (woman), see "Voices" |

Our own code: lesson steps, drawings.

- **One central word list** with permanent, unique IDs. Lessons refer to it. Without it, words can't be followed across lessons.
- **Saved progress** has a version number, so later changes can convert old data. The app asks the browser to keep it permanently.
- **Safari** deletes data of sites unused for seven days, except apps on the home screen. On iPhone a home-screen app may start with its own empty data, so the app suggests installing before the first lesson, and a backup file can move progress.
- **Release path:** a change is recorded and tested on its own branch, is tried by the owner, is approved, and only then goes live. Approvals are stored per recording, so a changed line needs a new approval. The last version can be restored at once.
- **Updates** never interrupt a running lesson.

## 6. Quality gates
**Software (automatic, on every change; nothing goes live if one fails)**
- Lesson files: every line lists its words, all words are known by then, pictures and recordings exist.
- Recordings: each one has passed `tools/choose.py`, see "Voices".
- Word memory: right, wrong, skipped, two lessons a day, a month's break, changed time zone, reset, old saved data, storage unavailable.
- A robot plays every lesson from start to end, including pause, back, next, wrong answers, leaving and resuming, slow connection, no connection.
- Chrome only, at phone and PC sizes (the owner's decision).

**Real devices (by hand, one iPhone and one Android phone per release)**
- Sound, silent switch, screen lock, incoming call, home-screen mode, offline, microphone.

**UI (automatic, then one look by eye)**
- Screenshots of every screen at 320, 360, 390 and 1280 px, compared with the approved ones.
- No cut-off text, no overlap, nothing moves when a state changes. Contrast, touch sizes and keyboard use meet WCAG 2.2 AA.
- Spot check against `DESIGN.md`.

**UX (checklist per lesson, then real people)**
- Length, number of taps, repetition, clear cues, pace. The app itself reacts within one second; speaking pauses don't count.
- Picture test: five people who don't know Thai say what each picture or scene means. Four must get it.
- Beginner test with at least three people: watch where they stop. After a week: at least 80% of the words still understood.

**Language (AI only, the owner's decision of 27 December 2026)**
No Thai person will check anything. So before a lesson is recorded:
1. **Independent check:** an AI that didn't write the Thai checks every word and sentence for mistakes and unnatural phrasing.
2. **Blind check:** another AI gets only the Thai and says what it means and in which situation a Thai person would say it. If that differs from what is meant, the sentence is wrong.
3. **Sources:** every doubtful point is looked up in dictionaries and real examples.
4. **No doubtful Thai in the app:** if the checks disagree or no source is found, the sentence is replaced by one that is certain.
5. **Recordings:** every line passes the check under "Voices".

## Voices
Chosen by the owner on 28 December 2026, by ear, out of 14: **Pattara** for all men (`th-TH-Pattara:DragonLatestNeural`) and **New Premwadee** for all women (`th-TH-Premwadee:DragonHDOmniLatestNeural`). Both are previews at Azure. The recordings are ours, so the app keeps working if they disappear, but later lessons would then need another voice.
- **The audio is never altered** (decided on 28 December 2026, after the owner asked why it is altered at all). Azure gets the plain Thai: no pause tags, no speed, no pitch, no volume. Nothing is changed in the recording. Only the silence before and after it is cut, so that the app answers at once. Why: slowing left fragments, and a pause tag after "Tom" made the voice drag his name to three times its length. For the same reason a line has a space only between two sentences.
- **A fault found in one line is taken as a fault of all lines:** find the cause, look in our own work first, fix the cause, then check every line of every lesson.
- They say a line a little differently every time, so each line is recorded three times and the best take is used.
- He can't judge the Thai, so every line is checked, single words too:
  1. Two recognition systems of different makers must hear exactly what was meant.
  2. The melody is compared with the same line in Azure's older voices. Where it differs, the pitch is looked at: is it the tone the word should have? The woman's "kha" must fall in statements and must not fall in questions.
  3. No word may be dragged: the length of every part of the line is compared with the same line in the older voices.
  4. A line that fails or stays doubtful is recorded again (`audio/again.json`). If that doesn't help, it is reworded.
- Known and right: the man says the question word with the high tone ("mái"), as people do when they speak. A single "khrap" rises.
- Limit: this finds wrong words and clearly wrong tones, not a slight accent.

## 7. Milestones
Each ends with something the owner can try.

1. **Foundation.** Bug fixes, central word list, lesson list, tests running on every change, paid Azure key and all lines recorded again. *Done when lesson 1 passes the software and UI gates.*
2. **Word memory.** FSRS, review, start fresh. *Done when a simulated month behaves as described in section 4.*
3. **Lesson 2,** in the new flow, with review, old words and a dialog at the end. The Thai of the phase 1 word list and lessons 1 and 2 passes the language check. *Done when the owner likes both lessons.*
4. **First beginner test** with lessons 1 and 2, including the check after a week. Method, length and pace are corrected here, before more lessons are made.
5. **Lessons 3 to 8,** through all gates.
6. **Own address, offline use, home screen, backup file, feedback contact, error reports.** *Done when it works on the owner's phone without a connection.*
7. **Lessons 9 to 16,** then a second beginner test.
8. **Version 1.0.** Privacy page, credits, note that the voices are synthetic, final licence check.
9. **Phase 2.** 16 more lessons to complete A1.

## 8. Decisions for the owner
| Decision | Needed by | Recommendation |
|---|---|---|
| Paid Azure key | 1 | Done |
| Hosting | 6 | Decided: later. GitHub Pages is possible, with a public repo or a paid GitHub plan. Until then the owner tests in Claude |
| Same progress on phone and PC? | 6 | Not in 1.0. The backup file moves progress by hand. Real sync needs accounts and a server |
| Just for you, or public? | 8 | Decides how much of milestone 8 is needed |

## 9. Risks
- **Words learned but no real conversation:** the test in milestone 4 shows it after two lessons, not after sixteen.
- **Less hearing time than a school:** a Manna level is about 30 hours, these 16 lessons are about 5. Stories and reviews add some. If beginners fall short, more stories come before more words.
- **Synthetic voices teach a wrong tone:** speech recognition and measured tones before every release; a doubtful recording is made again or its sentence replaced.
- **Drawing effort:** about 230 pictures to come for phase 1. People and places are reused.

## 10. Lessons and words
In `COURSE.md`: course 1 (lessons 1 to 16) in full, course 2 (17 to 32) in outline. Most lessons have a main topic and a few words from other topics, so real sentences are possible and question words are spread out. The plan was reviewed by independent AI on 27 December 2026: the Thai twice, once of it blind, and the teaching twice. Lines changed after that (43 of 431) and the sentences of lessons 17 to 32, which are not written yet, get the language check above when their lesson is built.
