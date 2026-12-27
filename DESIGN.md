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
| Sizes | 14 labels, 16 text, 20 English meaning, 30 title |
| Colours | paper `#fff`, text `#1d1f21`, soft `#6b7075`, line `#d9dcde`, active `#b4125f` |
| Corners | 3px on buttons, none on pictures |
| Lines | 1px |

## Top bar
One line: house (goes to the lesson list), step name, dots.
- Only the name may shrink. It never wraps and ends in "…".
- Dots: filled grey is done, active colour is current, hollow is still to come.
- The thin line at the bottom edge fills once per step and never starts over.

## Instruction line
- It has a light fill and no line below, so that it belongs to the picture under it. Text and bars look the same in this.
One line of fixed height under the top bar, on every step. It says what to do now, in a few words.
- Only while the learner speaks is it a bar in three parts: Listen, Repeat, Listen again (Listen, Answer, Compare in the role play). Each part fills up while it lasts; the active part has the active colour. Looking, tapping and building have a plain line.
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
- English: a round EN button below the picture on the left, the text to its right. Outlined is off, filled is on. It is not there while there is nothing to translate, or while the translation would give the answer away.
- Nothing that moves lies inside a picture. The speech sign has a layer of its own above it: on the owner's phone white spots appeared in pictures with a moving part (likely cause, not reproduced here).
- Dimmed while Thai plays, full strength when it is time to tap.
- Right answer: frame in the active colour. Wrong pick: dimmed.

## Control bar
Five fixed places: Back, a side action, the voice button, Pause, Next. Icon with a label, no circles or borders.

The voice button is the only round, filled control. It never changes size.
| State | Icon | Colour |
|---|---|---|
| Thai is playing | speaker | active, soft glow |
| Can be replayed | replay arrow | black |
| Learner's turn | speaking person | active |

## Order of steps
New way (lesson 1): one dot per part, then Dialog and Your turn. Older way (lesson 2 until it is changed): Review (from lesson 2 on), New words, Tones, Say it, Sentences, Dialog, Your turn, Story. The dialog comes only after its words are known.

## Story
The last step from lesson 2 on: only listening, made of known words, in three to five scenes. People keep their place within a scene; faces, poses and things on the table change. It ends with a small joke.

## Behaviour
- Steps run by themselves. Back is always there, Pause only on screens that move on by themselves. When a word or sentence is finished, the instruction line says "Done"; a part ends with a screen of its own. Times are in `UX.md`.
- A right answer moves on. A wrong one waits for Next.
- A word may come back, but each time in a new task or a new sentence. The same question returns only after a mistake.
- Every right and every wrong answer has its own short sound. It ends before any Thai starts. Speaking is not judged, so it has none.
- After the learner's turn to speak, the right sentence is always said.
- Time to speak is worked out from the recording: twice its length plus 1 second to repeat, plus 3 seconds to answer.
- Recording is optional and never blocks.
- "Next" is the only word for going on.

## Lessons
A lesson is one data file. Speakers, place, words, tones and sentences belong there, never in `app.js`.
