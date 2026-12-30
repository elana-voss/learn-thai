# Design rules

How it looks. How it must behave for the learner is in `UX.md`, which comes first.

Every screen and every lesson follows these. The values live at the top of `style.css`.

## Principles
1. The pictures carry the colour. Everything around them is white, black or grey.
2. One accent colour, `--active`, and only for what is active now: the current dot, sound playing, the learner's turn, the right answer, a button that is waiting to be tapped.
3. Nothing on screen that doesn't tell the learner something.
4. Every control keeps its place. Nothing moves when a state changes.

## Values
| What | Value |
|---|---|
| Font | Sarabun, 400 for text, 600 for names and titles |
| Sizes | 14 labels, 16 text, 18 Thai in our letters, 20 English meaning, 30 title |
| Colours | paper `#fff`, text `#1d1f21`, soft `#6b7075`, line `#d9dcde`, active `#b4125f`, grey strip `#eceeef`, light colour for progress `#f6d0e0` |
| Corners | 3px on buttons, none on pictures |
| Lines | 1px |

## Top bar
One line: house (goes to the lesson list), step name, dots. "About you" and the start of a lesson: the same line shows only the house with "All lessons" beside it. At the end of a lesson "All lessons" is an outlined button below "Next lesson".
- Only the name may shrink. It never wraps and ends in "…". On phones narrower than 350 px it is left out.
- Dots: filled grey is done, active colour is current, hollow is still to come.
- The thin line at the bottom edge fills once per step and never starts over.

## Instruction line
- Bold text only. No lines, no icons, nothing else inside.
- Two backgrounds, and they always mean the same: grey says what to do now, the light colour is progress.
One line under the top bar, always the same height, on every step. It says what to do now, in a few words.
- Only while the learner repeats has it three sections: Listen, Repeat, Listen again. The section fills with the light colour while it lasts and stays filled; the text of what is still to come is a little lighter. "Done": the whole strip is filled.
- Hearing is always called "Listen".
- A question is announced first ("A question about the dialog", "A question about you"). After a question about oneself there is no comparing, but "Example" says how somebody else answers, once the question was heard.
- What isn't in use at a moment isn't on the screen. When a step changes, everything made for the old step is checked again.
- No separate instruction screens.

## Lesson list
- On top the one lesson to do now, with a single button that continues at the exact place. Below, all lessons by topic.
- Marks: tick is done, active colour is the lesson to do now, hollow is not done.
- When words are due, a second, outlined button offers a review. It becomes the main button when there is no lesson to do or more than 30 words wait.
- Nothing is locked. A finished lesson stays marked when it is repeated.
- Topics without a lesson are listed under "Coming later".

## Pictures
- Edge to edge, square, 3px apart, starting directly under the instruction line.
- Text below the picture: the Thai in our letters (18px), below it English (20px). Each has a switch in the control bar, EN and abc: outlined is off, filled is on. A line that is off takes no place. Neither is there while there is nothing to show. When a picture has to be tapped they are there from the start, as on every other screen: whoever switches English on wants to see it (the owner, 29 December 2026).
- In the dialogs both lines keep the place the longest sentence needs, so the scene never changes its size. The scene takes what is left; it needs no drawing of its own for that.
- In a dialog a row below the scene shows the pictures of the sentence being said, in word order. Always the same size, for any length: five fit, and half of a sixth shows that there is more. A longer row slides along while the sentence is said and then back to its beginning; the learner can also swipe it. The place is always kept, so nothing jumps. In "Your turn" it shows the answer while the learner answers.
- A tap on a picture of that row says the word as it is said in this sentence, and shows it in our letters (18px) and in English (16px) in a black bubble above it, whatever the switches say. It also works while a sentence is being said, which ends that sentence. The bubble always stays 8px inside the screen while its tip stays on the picture, and it goes with the next tap, swipe or Next. No hover, no long press: a phone has no hover, and nobody finds a long press.
- Dimmed while Thai plays, full strength when it is time to tap.
- Word tiles (see `METHOD.md`): the English word in black, 600, on plain light blue `#d3e2f8`, the same for all of them. Not grey: grey is the instruction bar. `tile` in `words.js` holds the word.
- Right answer: frame in the active colour. Wrong pick: dimmed.

### Drawing: avoid blinking white dots
On the owner's phone (Android) small white blocks blinked at the lower edge of the fruit row. Phones draw a page in tiles. When something moves on a tile, everything on it is drawn again, up to 60 times a second, and now and then a block of a complicated shape comes out white. Two things have to come together: a drawing trick, and drawing again and again. So:
1. **Pictures are made of plain shapes only.** No repeating patterns (`<pattern>`), no filters, masks or gradients, no transparency inside a picture: use the mixed colour instead. Wide strips are rectangles.
2. **Pictures are drawn once.** Each has a layer of its own (`will-change: transform`). Nothing that moves lies inside a picture.
3. **Whatever moves only uses `transform` and `opacity`.** Never animate width, height, colour or background.
4. **Checked by tests:** "nothing is drawn again while something moves" has to count zero, and `content.test.mjs` looks for the forbidden tricks. A computer doesn't show the dots; this count is the only sign of them here.
5. Only pictures and what moves get a layer; layers cost memory. Sources: https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count, https://developer.chrome.com/blog/re-rastering-composite
6. If dots still appear on a phone, the fallback is to turn the scenes into image files (WebP).

## Control bar
Five fixed places: English, Phonetic (the Thai in our letters), the voice button, a side action, and Stop or Next, which are never needed at the same time. Each is there only while it can be used. Icon with a label; only the two switches have a circle.

The voice button is the only round, filled control. It never changes size.
| State | Icon | Colour |
|---|---|---|
| Thai is playing | speaker | active, soft glow |
| Can be replayed | replay arrow | black |
| Learner's turn | speaking person | active |

## Order of steps
One dot each: Review (from lesson 2 on), Part 1, Part 2 and so on, Variations, Dialog, Your turn. The same for every lesson. When no word is due the lesson begins with Part 1; whoever taps the Review dot then reads that there is nothing to review now and when the next review is. Words are never asked before their time, not even for practice. The dialog comes only after its words are known.

## Behaviour
- The parts run by themselves. Going back is done with the dots. Stop is there only on screens that move on by themselves. It ends the current sentence; it then says Play, which says it again from the start. While a recording runs only its own Stop is there. When a word or sentence is finished, the instruction line says "Done"; between two parts a screen says what comes next. Times are in `UX.md`.
- Variations, the dialog, "Your turn" and their questions never run by themselves. There is no Stop; Next is always there and highlighted when it is time for it. The line above the picture says one thing at a time: Tap Next to begin, Listen, Answer aloud then tap Next, Compare, Tap Next. There is no clock for the answer.
- A right answer moves on. In the parts Next is there only when the lesson waits for it: after a mistake and after recording oneself.
- A word may come back, but each time in a new task or a new sentence. The same question returns only after a mistake.
- Every right and every wrong answer has its own short sound. It ends before any Thai starts. Speaking is not judged, so it has none.
- After the learner's turn to speak, the right sentence is always said.
- Time to speak is worked out from the recording: twice its length plus 1 second. For an answer there is no clock.
- Recording is optional and never blocks.
- "Next" is the only word for going on.

## Lessons
A lesson is one data file. Speakers, place, words, tones and sentences belong there, never in `app.js`.
