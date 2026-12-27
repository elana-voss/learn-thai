# UX: rules and check

Read before changing any screen. Nothing goes to the owner before the check at the end is done and its findings are fixed.

## Rules
1. **Always clear: what is happening, what do I do now.** One instruction at a time, in plain words. (Nielsen 1, 6)
2. **Only what is in use is on the screen.** Everything else competes with it. (Nielsen 8, coherence)
3. **A change is announced before it happens.** New task, new word, new part: first the picture changes and the instruction can be read in silence, then the sound starts. Never a new screen and a sound at the same moment. (signaling)
4. **Small pieces with a real break between them.** One word is one piece. Its end and the start of the next must be noticeable. (segmenting)
5. **The learner sets the pace.** It runs by itself, but waits for answers, and Pause, Back, Next and hearing again always work. Nothing advances faster than it can be read and understood. (WCAG 2.2.1, 2.2.2, Nielsen 3)
6. **Word and picture belong together:** the picture for a word is there while the word is heard. (temporal contiguity)
7. **Every action gets an immediate answer:** seen and heard. (Nielsen 1)
8. **The same thing looks, sounds and is called the same everywhere.** (Nielsen 4)
9. **Mistakes are easy to make good:** show the right answer, say what to do next, no dead ends. (Nielsen 3, 5, 9)
10. **No explanation should be needed.** If a screen needs one, the screen is wrong. (Nielsen 10)
11. **When a flow changes, everything made for the old flow is checked again:** labels, bars, buttons, pauses, sounds.

## Times
Starting values. Only trying it out shows whether they are right.
| Moment | Time |
|---|---|
| New screen until its first sound | 1.5 s |
| Word heard until the task changes | 2 s |
| End of a word until the next word appears | 1.5 s |
| End of a part | a visible stop, not just a longer pause |

## Check before the owner gets it
1. `npm run walk -- "Part 1" 75` prints second by second what is seen and heard. Read it as somebody who has never seen the app. It shows the rhythm, which pictures can't.
2. At every line, the four questions of a cognitive walkthrough:
   - Does the learner know what they are supposed to do here?
   - Do they notice how?
   - Do they connect that with what they want?
   - Do they see that it worked?
3. Does everything visible have a use at this moment?
4. One look at one combined picture of the changed screens.
5. **Limits:** Claude can't hear the app or feel its rhythm. This check finds breaks of the rules, not whether it feels right. Only a person trying it can tell.

## Findings in lesson 1, 27 December 2026
Open, nothing changed yet.
1. Every new screen starts to speak in the same moment it appears. There is no time to read the instruction. (rule 3)
2. 0.7 s after hearing a word, the task changes to tapping. (rules 3, 4)
3. 1 s after a word ends the next begins, without any sign. The scene for "khrap" and "kha" even starts with the word before, "sawatdee", so it seems to go on. (rule 4)
4. The mixed questions follow each other after 0.7 s. (rule 4)
5. A new part starts 1 s after the last sentence of the old one. Nobody notices that something was finished. (rules 1, 4, 7)
6. Pause is shown while the app waits for a tap, when there is nothing to pause. (rule 2)

## Sources
- Nielsen, 10 usability heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/
- Cognitive walkthrough: https://www.nngroup.com/articles/cognitive-walkthroughs/ and https://en.wikipedia.org/wiki/Cognitive_walkthrough
- Mayer, multimedia learning (coherence, signaling, segmenting, contiguity): https://medicine.nus.edu.sg/medixperience/scholarly-article/mayers-12-principles-of-multimedia-instruction/
- WCAG 2.2, enough time: https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html and https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
