// Everything that belongs to this lesson and to no other. Words are in words.js.
// th = what is spoken, en = meaning (shown only on request), parts = the words in it, in order.
LESSONS.push({
  id: 'lesson1',
  topic: 'First contact',
  title: 'Meeting someone',
  // Who appears. Looks are drawn in art.js; voice is m or f.
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, lek: { voice: 'm' }, mali: { voice: 'f' } },
  place: 'street',
  left: 'tom', right: 'nok', guest: 'lek', // where people stand in the opening scene
  partner: 'nok', // talks to the learner, and is the default voice
  learner: { m: { who: 'tom' }, f: { who: 'mali' } }, // whose part can be played in the dialog
  // One line per part of the lesson: its new words. flow holds the sentences built and said at the end of each part.
  groups: [
    ['hello', 'polite-m', 'polite-f'],
    ['i-m', 'i-f', 'name'],
    ['you', 'what'],
    ['this', 'who', 'friend'],
    ['fine', 'question', 'thanks'],
    ['yes', 'not']
  ],
  // m and f: the same sentence as a man and as a woman says it. Both are built where the words differ;
  // after that Tom and Mali take turns, so that no sentence comes twice.
  flow: [
    [{ m: { th: 'สวัสดีครับ', en: 'Hello.', parts: ['hello', 'polite-m'] }, f: { th: 'สวัสดีค่ะ', en: 'Hello.', parts: ['hello', 'polite-f'] } }],
    [{ m: { th: 'ผมชื่อทอมครับ', en: 'My name is Tom.', parts: ['i-m', 'name', 'tom', 'polite-m'] }, f: { th: 'ฉันชื่อมะลิค่ะ', en: 'My name is Mali.', parts: ['i-f', 'name', 'mali', 'polite-f'] } }],
    [{ who: 'mali', th: 'คุณชื่ออะไรคะ', en: 'What is your name?', parts: ['you', 'name', 'what', 'polite-f'] }],
    [{ who: 'tom', th: 'นี่ใครครับ', en: 'Who is this?', parts: ['this', 'who', 'polite-m'] }, { who: 'mali', th: 'นี่เพื่อนฉันค่ะ', en: 'This is my friend.', parts: ['this', 'friend', 'i-f', 'polite-f'] }],
    [{ who: 'tom', th: 'คุณสบายดีไหมครับ', en: 'How are you?', parts: ['you', 'fine', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'ไม่ใช่ค่ะ', en: "No, that's not right.", parts: ['not', 'yes', 'polite-f'] }]
  ],
  // Variations, before the dialog: sets of sentences, each a slight change of the one before, mostly one or two words, sometimes three. All from at most eight words a set.
  vary: [
    [
      { who: 'tom', th: 'นี่ใครครับ', en: 'Who is this?', parts: ['this', 'who', 'polite-m'] },
      { who: 'tom', th: 'นี่อะไรครับ', en: 'What is this?', parts: ['this', 'what', 'polite-m'] },
      { who: 'tom', th: 'นี่เพื่อนครับ', en: 'This is a friend.', parts: ['this', 'friend', 'polite-m'] },
      { who: 'tom', th: 'นี่เพื่อนผมครับ', en: 'This is my friend.', parts: ['this', 'friend', 'i-m', 'polite-m'] },
      { who: 'tom', th: 'ไม่ใช่เพื่อนผมครับ', en: "That's not my friend.", parts: ['not', 'yes', 'friend', 'i-m', 'polite-m'] },
      { who: 'tom', th: 'นี่ผมครับ', en: 'This is me.', parts: ['this', 'i-m', 'polite-m'] }
    ]
  ],
  // Words that need a short scene before their picture makes sense. react = the listener's face.
  intros: {
    'polite-m': [
      { who: 'tom', th: 'สวัสดี', en: 'Hello, but not polite', parts: ['hello'], pose: 'wai', react: 'flat' },
      { who: 'tom', th: 'สวัสดีครับ', en: 'Hello, polite', parts: ['hello', 'polite-m'], pose: 'wai', react: 'happy' }
    ],
    'polite-f': [
      { who: 'nok', th: 'สวัสดี', en: 'Hello, but not polite', parts: ['hello'], pose: 'wai', react: 'flat' },
      { who: 'nok', th: 'สวัสดีค่ะ', en: 'Hello, polite', parts: ['hello', 'polite-f'], pose: 'wai', react: 'happy' }
    ],
    'question': [
      { who: 'nok', th: 'สบายดีไหม', en: 'Are you well?', parts: ['fine', 'question'], pose: 'give', react: 'smile', ask: true },
      { who: 'tom', th: 'สบายดี', en: 'I am well.', parts: ['fine'], pose: 'thumb', react: 'happy' }
    ]
  },
  // Words that differ only in their melody: asked against each other.
  tones: [{ id: 'not', melody: 'falling' }, { id: 'question', melody: 'rising' }],
  // Too close to the right answer to be offered as a wrong picture in sentences.
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f'],
  // The dialog at the end: first heard, then the learner plays one part. Nok already knows the learner:
  // nobody asks a stranger "How are you?" in Thai.
  scene: [
    { th: 'สวัสดีค่ะ คุณสบายดีไหมคะ', en: 'Hello. How are you?', parts: ['hello', 'polite-f', 'you', 'fine', 'question', 'polite-f'], pose: 'wai',
      m: { th: 'สบายดีครับ ขอบคุณครับ', en: "I'm fine, thank you.", parts: ['fine', 'polite-m', 'thanks', 'polite-m'], pose: 'thumb' },
      f: { th: 'สบายดีค่ะ ขอบคุณค่ะ', en: "I'm fine, thank you.", parts: ['fine', 'polite-f', 'thanks', 'polite-f'], pose: 'thumb' } },
    { th: 'นี่ใครคะ เพื่อนใช่ไหมคะ', en: 'Who is this? A friend, right?', parts: ['this', 'who', 'polite-f', 'friend', 'yes', 'question', 'polite-f'], pose: 'give', show: 'lek',
      m: { th: 'ใช่ครับ นี่เพื่อนผมครับ', en: 'Yes, this is my friend.', parts: ['yes', 'polite-m', 'this', 'friend', 'i-m', 'polite-m'], pose: 'give' },
      f: { th: 'ใช่ค่ะ นี่เพื่อนฉันค่ะ', en: 'Yes, this is my friend.', parts: ['yes', 'polite-f', 'this', 'friend', 'i-f', 'polite-f'], pose: 'give' } },
    { th: 'ชื่ออะไรคะ', en: 'What is his name?', parts: ['name', 'what', 'polite-f'], pose: 'give', show: 'lek',
      m: { th: 'ชื่อเล็กครับ', en: 'His name is Lek.', parts: ['name', 'lek', 'polite-m'], pose: 'give' },
      f: { th: 'ชื่อเล็กค่ะ', en: 'His name is Lek.', parts: ['name', 'lek', 'polite-f'], pose: 'give' } }
  ],
  // See METHOD.md. m and f: whose part the learner plays; somebody else asks.
  // about: asked once the dialog was heard. own: at the very end, about the learner's own life; the answer is only an example.
  questions: {
    about: [{ show: 'lek',
      m: { who: 'mali', th: 'เพื่อนชื่ออะไรคะ', en: "What is your friend's name?", parts: ['friend', 'name', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชื่อเล็กครับ', en: 'His name is Lek.', parts: ['name', 'lek', 'polite-m'] } },
      f: { who: 'tom', th: 'เพื่อนชื่ออะไรครับ', en: "What is your friend's name?", parts: ['friend', 'name', 'what', 'polite-m'], pose: 'give', answer: { th: 'ชื่อเล็กค่ะ', en: 'His name is Lek.', parts: ['name', 'lek', 'polite-f'] } } }],
    own: [{
      m: { who: 'mali', th: 'คุณชื่ออะไรคะ', en: 'What is your name?', parts: ['you', 'name', 'what', 'polite-f'], pose: 'give', answer: { th: 'ผมชื่อทอมครับ', en: 'My name is Tom.', parts: ['i-m', 'name', 'tom', 'polite-m'] } },
      f: { who: 'tom', th: 'คุณชื่ออะไรครับ', en: 'What is your name?', parts: ['you', 'name', 'what', 'polite-m'], pose: 'give', answer: { th: 'ฉันชื่อมะลิค่ะ', en: 'My name is Mali.', parts: ['i-f', 'name', 'mali', 'polite-f'] } } }]
  }
});
