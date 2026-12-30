# UX: rules and check

Read before changing any screen. Nothing goes to the owner before the check at the end is done and its findings are fixed.

## Rules
1. **Always clear: what is happening, what do I do now.** One instruction at a time, in plain words. (Nielsen 1, 6)
2. **Only what is in use is on the screen.** Everything else competes with it. (Nielsen 8, coherence)
3. **A change is announced before it happens.** New task, new word, new part: first the picture changes and the instruction can be read in silence, then the sound starts. Never a new screen and a sound at the same moment. Where the learner taps Next for each sentence, that tap is the announcement. (signaling)
4. **Small pieces with a real break between them.** One word is one piece. Its end and the start of the next must be noticeable. (segmenting)
5. **The learner sets the pace.** The parts run by themselves, but wait for answers, and Stop, hearing again and the dots work wherever they make sense. Variations, the dialog and "Your turn" never run by themselves: each tap on Next says one line (the owner, 29 December 2026: running by themselves was irritating). Nothing advances faster than it can be read and understood. (WCAG 2.2.1, 2.2.2, Nielsen 3)
6. **Word and picture belong together:** the picture for a word is there while the word is heard. (temporal contiguity)
7. **Every action gets an immediate answer:** seen and heard. (Nielsen 1)
8. **The same thing looks, sounds and is called the same everywhere.** (Nielsen 4)
9. **Mistakes are easy to make good:** show the right answer, say what to do next, no dead ends. (Nielsen 3, 5, 9)
10. **No explanation should be needed.** If a screen needs one, the screen is wrong. (Nielsen 10)
11. **When a flow changes, everything made for the old flow is checked again:** labels, bars, buttons, pauses, sounds.
12. **Waiting is shown where the learner is waiting.** While the sound of a step loads, the button that starts it fills from left to right with what has really been loaded, and can be tapped when it is full. Sound that is there at once needs no sign.

## Times
Starting values. Only trying it out shows whether they are right.
| Moment | Time |
|---|---|
| New screen until its first sound | 1.5 s |
| Word heard until the task changes | 2 s |
| End of a word ("Done") until the next word appears | 1.5 s |
| Right answer until the next screen | 1 s |
| Between two parts | a screen that says what comes next, 4 s |

## Check before the owner gets it
0. New drawing or something new that moves? The rules against blinking white dots are in `DESIGN.md`, Pictures.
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
Fixed the same day (times: `QUIET`, `SINK`, `REST`, `STOP` in `app.js`), and the same for every lesson.
1. New screens spoke in the moment they appeared. Now 1.5 s to read first; taps count only once the question is being asked.
2. The task changed 0.7 s after a word. Now 2 s.
3. Words ran into each other. Now the instruction line says "Done", then 1.5 s, then the next word. Scenes are shown still before they start.
4. Mixed questions followed each other after 0.7 s. Now 1 s with the right answer, then 1.5 s to look at the next.
5. Parts had no end. Now a screen "Next: Part 2" for 4 s; it goes on by itself. It doesn't say what has just ended (the owner, 29 December 2026: not needed).
6. Pause was shown while nothing ran. Now only on screens that move on by themselves.
7. After a sentence was built, the pictures to choose from stayed. Now they go.

## Sources
- Nielsen, 10 usability heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/
- Cognitive walkthrough: https://www.nngroup.com/articles/cognitive-walkthroughs/ and https://en.wikipedia.org/wiki/Cognitive_walkthrough
- Mayer, multimedia learning (coherence, signaling, segmenting, contiguity): https://medicine.nus.edu.sg/medixperience/scholarly-article/mayers-12-principles-of-multimedia-instruction/
- WCAG 2.2, enough time: https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html and https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
