# Plan: from lesson 1 to a production-ready app

## 1. Goal
A complete beginner can hold simple everyday conversations in Thailand by listening and speaking: CEFR A1, about 500 words, no reading, writing or grammar lessons. The method follows Manna school in Chiang Mai (Total Physical Response): hear, see, respond, repeat, build sentences, use them in a scene.

Success is not "lessons finished" but **words still understood and said weeks later**.

**Production ready** means version 1.0: phase 1 (16 lessons, about 250 immediately useful words: greetings, prices, shopping, food, rides, directions), at its own web address, on phone and PC, passing every gate in section 6. Phase 2 (about 250 more words) completes A1 and ships afterwards on the same app.

## 2. Where we are
Done: lesson 1 with six steps, design rules (`DESIGN.md`), lesson data separate from the app, recorded male and female voices, a job that records changed lines by itself.

**To fix in milestone 1**
- Next without an answer counts as right. It must count as skipped.
- In "Build sentences" a mistake counts only from the second wrong tap.
- Leaving in the middle of a step restarts that step.
- The lesson runs on when the app is in the background, and can hang when a phone call interrupts the sound.
- The comparison recording may stay silent on iPhones.
- All sound is loaded at once. With 16 lessons that is too much. Load per lesson.
- Screen-reader labels give away quiz answers.
- Abstract words (polite endings, question word) are shown as a symbol. They need a short scene.
- Clips are checked for size only, so a cut-off ending would go unnoticed.

**Missing**
- Several lessons, lesson list, word memory, review, reset, automated tests, own address, offline use, a Thai speaker's check.

## 3. Rules for all lessons
- About 16 new words. Length: 15 minutes including review, to be corrected after timing real beginners. Leave at any point, resume at the same item.
- One picture story per lesson, about 5 minutes, only listening, made of known words. It adds hearing time without repeating questions. Manna uses stories too.
- Sentences mix old and new words, and this is written into the lesson by hand, because sentences are recorded in advance.
- The same question never comes twice, except after a mistake. The tones step gets several word pairs instead of one.
- Pictures must be understood without English. Abstract words are taught in a short scene.
- Every lesson ends in something usable, such as agreeing a fare.

## 4. Word memory (spaced repetition)
One system for the whole app: **one memory record per word**, scheduled by **FSRS**.

- **Used in two places:** the review, and the older words mixed into the picture questions of the next lesson.
- **Not used inside a lesson.** There a new word simply returns in each step in a different task.
- **Review** opens every lesson from 2 on, and is also its own entry in the lesson list. It therefore keeps working after the last lesson and after a break.
- **What counts:** only picture questions and review, because only they have a right and a wrong answer. The first answer to a word on each local calendar day counts: right = Good, wrong = Again. Skipped counts as nothing.
- **A new word's first real test is the next lesson or the next day.** Right after hearing it, a correct tap says little.
- **Several lessons a day:** words that aren't due aren't tested, but appear in sentences. A missed word is reviewed in the next lesson, even on the same day.
- **Settings, from a simulation of all 16 lessons:** aim for 80% remembered, at most 30 words per review, about 3 minutes. With 12 words, the backlog grew to about 100 words by lesson 16. With 30 it stayed clear, and about 85% was still known a week after the last lesson. Real learners will differ, so this is checked in the beginner tests.
- **Backlog:** if more than 30 words are due, the app suggests a review first, then the new lesson. The learner can still skip it.
- **Speaking** is practised but not graded by the app. It is measured in the beginner tests by the Thai speaker.
- **Start fresh:** one action with a confirmation erases progress and all word records.

## 5. Technology
A plain web app without a framework: small, fast, no server. A library is used wherever it does a job better than our own code:

| Job | Choice |
|---|---|
| Scheduling words | `ts-fsrs` (MIT), a fixed version stored in the repo, daily intervals only |
| Offline use | `workbox-build` (MIT) |
| Checking lesson files | `zod` (MIT), in tests only |
| Logic tests | Node's built-in test runner |
| Browser tests, screenshots | Playwright (Apache 2.0) |
| Accessibility checks | `@axe-core/playwright` (MPL 2.0), in tests only |
| Voices | Azure Speech, recorded in advance |

Our own code: lesson steps, drawings, player.

- **One central word list** with permanent, unique IDs. Lessons refer to it. Without it, words can't be followed across lessons.
- **Saved progress** has a version number, so later changes can convert old data. The app asks the browser to keep it permanently.
- **Safari** deletes data of sites unused for seven days, except apps on the home screen. On iPhone a home-screen app may start with its own empty data, so the app suggests installing before the first lesson, and a backup file can move progress.
- **Release path:** a change is recorded and tested on its own branch, gets a preview address, is approved, and only then goes live. Approvals are stored per recording, so a changed line needs a new approval. The last version can be restored at once.
- **Updates** never interrupt a running lesson.

## 6. Quality gates
**Software (automatic, on every change; nothing goes live if one fails)**
- Lesson files: every line lists its words, all words are known by then, pictures and recordings exist.
- Recordings: speech recognition hears the same words, so cut-off or wrong clips are caught.
- Word memory: right, wrong, skipped, two lessons a day, a month's break, changed time zone, reset, old saved data, storage unavailable.
- A robot plays every lesson from start to end, including pause, back, next, wrong answers, leaving and resuming, slow connection, no connection.
- Chrome, WebKit and Firefox, at phone and PC sizes.

**Real devices (by hand, one iPhone and one Android phone per release)**
- Sound, silent switch, screen lock, incoming call, home-screen mode, offline, microphone.

**UI (automatic, then one look by eye)**
- Screenshots of every screen at 320, 360, 390 and 1280 px, compared with the approved ones.
- No cut-off text, no overlap, nothing moves when a state changes. Contrast, touch sizes and keyboard use meet WCAG 2.2 AA.
- Spot check against `DESIGN.md`.

**UX (checklist per lesson, then real people)**
- Length, number of taps, repetition, clear cues, pace. The app itself reacts within one second; speaking pauses don't count.
- Picture test: five people who don't know Thai say what each picture or scene means. Four must get it.
- Beginner test with at least three people: watch where they stop. After a week: at least 80% of the words still understood, and a short conversation with the Thai speaker.

**Language (Thai speaker)**
- First the word list and scripts, before anything is drawn. Then every recording.
- If a synthetic voice stays wrong, a human recording replaces it.

## 7. Milestones
Each ends with something the owner can try.

1. **Foundation.** Preview address, bug list from section 2, central word list, lesson list, tests running on every change, paid Azure key and all lines recorded again. *Done when lesson 1 passes the software and UI gates.*
2. **Word memory.** FSRS, review, start fresh. *Done when a simulated month behaves as described in section 4.*
3. **Lesson 2,** with review, old words and a picture story. Thai speaker checks the phase 1 word list and lessons 1 and 2. *Done when the owner likes both lessons.*
4. **First beginner test** with lessons 1 and 2, including the check after a week. Method, length and pace are corrected here, before more lessons are made.
5. **Lessons 3 to 8,** through all gates.
6. **Offline use, home screen, backup file, feedback contact, error reports.** *Done when it works on the owner's phone without a connection.*
7. **Lessons 9 to 16,** then a second beginner test.
8. **Version 1.0.** Privacy page, credits, note that the voices are synthetic, final licence check.
9. **Phase 2.** 16 more lessons to complete A1.

## 8. Decisions for the owner
| Decision | Needed by | Recommendation |
|---|---|---|
| Paid Azure key | 1 | Yes. Microsoft's terms allow use of the recordings only for paid keys. Current credit covers it |
| Hosting | 1 | Cloudflare Pages: free with a private repo. GitHub Pages would need a paid plan |
| Who is the Thai speaker? | 3 | A paid tutor online, 3 to 4 hours per batch of lessons |
| Same progress on phone and PC? | 6 | Not in 1.0. The backup file moves progress by hand. Real sync needs accounts and a server |
| Just for you, or public? | 8 | Decides how much of milestone 8 is needed |

## 9. Risks
- **Words learned but no real conversation:** the test in milestone 4 shows it after two lessons, not after sixteen.
- **Less hearing time than a school:** a Manna level is about 30 hours, these 16 lessons are about 5. Stories and reviews add some. If beginners fall short, more stories come before more words.
- **Synthetic voices teach a wrong tone:** Thai speaker before every release, human recording as a fallback.
- **Drawing effort:** about 230 pictures to come for phase 1. People and places are reused.

## 10. Phase 1 words
Two lessons per topic. Lesson 1 is built. The Thai speaker approves this list before more is drawn. Already known gap: "to be located" (needed for "where is the toilet?"), and "where" itself comes too late.

1. **First contact.** Lesson 1: hello, polite ending (m), polite ending (f), I (m), I (f), you, name, what, who, this, friend, fine, thank you, yes, not, question word. Lesson 2: sorry, never mind, he/she, is, that, have, want, like, can, understand, speak, Thai, English, again, slowly, good.
2. **Actions and objects:** stand, sit, walk, stop, come, go, look, listen, point, pick up, put, give, take, open, close, touch, table, chair, door, window, book, pen, phone, bag, glass, key, on, under, in, here, there, and.
3. **Numbers and money:** 0-10, twenty, hundred, thousand, ten thousand, half, how many, how much, baht, money, price, expensive, cheap, reduce, pay, cash, card, change, total, free.
4. **Shopping:** buy, sell, shop, market, shirt, trousers, shoes, hat, soap, big, small, size, colour, red, white, black, blue, green, yellow, new, old, beautiful, try on, piece, other, same, or, but, only, broken.
5. **Food:** eat, drink, water, rice, noodles, soup, chicken, pork, beef, fish, shrimp, egg, vegetable, fruit, mango, banana, spicy, sweet, salty, sour, delicious, hungry, thirsty, full, fried, grilled, chilli, garlic, bread, ice.
6. **Ordering:** restaurant, menu, order, coffee, tea, milk, beer, juice, sugar, hot, cold, plate, bottle, spoon, fork, bill, takeaway, a little, very, enough, add, without, allergic, peanut, vegetarian, person, already, finished, recommend, reserve.
7. **Taking rides:** taxi, tuk-tuk, songthaew, motorbike taxi, car, bus, train, boat, plane, airport, station, hotel, meter, driver, get on, get off, call, wait, now, fast, far, near, where, minute, hour, ticket, traffic jam, helmet, luggage, arrive.
8. **Directions and places:** left, right, straight on, turn, go back, in front, behind, next to, opposite, road, side street, junction, traffic light, bridge, map, lost, home, toilet, hospital, pharmacy, bank, cash machine, temple, beach, police, help, danger, doctor, sick, passport, from, know.
