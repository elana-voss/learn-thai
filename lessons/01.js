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
  learner: { // the two choices on the start screen
    m: { who: 'tom', hello: 'สวัสดีครับ' },
    f: { who: 'mali', hello: 'สวัสดีค่ะ' }
  },
  // One line per part of the lesson: its new words. flow holds the sentences built and said at the end of each part.
  groups: [
    ['hello', 'polite-m', 'polite-f'],
    ['i-m', 'i-f', 'name'],
    ['you', 'what'],
    ['this', 'who', 'friend'],
    ['fine', 'question', 'thanks'],
    ['yes', 'not']
  ],
  // m and f: what the learner says as a man or as a woman.
  flow: [
    [{ m: { th: 'สวัสดีครับ', en: 'Hello.', parts: ['hello', 'polite-m'] }, f: { th: 'สวัสดีค่ะ', en: 'Hello.', parts: ['hello', 'polite-f'] } }],
    [{ m: { th: 'ผมชื่อทอมครับ', en: 'My name is Tom.', parts: ['i-m', 'name', 'tom', 'polite-m'] }, f: { th: 'ฉันชื่อมะลิค่ะ', en: 'My name is Mali.', parts: ['i-f', 'name', 'mali', 'polite-f'] } }],
    [{ m: { th: 'คุณชื่ออะไรครับ', en: 'What is your name?', parts: ['you', 'name', 'what', 'polite-m'] }, f: { th: 'คุณชื่ออะไรคะ', en: 'What is your name?', parts: ['you', 'name', 'what', 'polite-f'] } }],
    [{ m: { th: 'นี่ใครครับ', en: 'Who is this?', parts: ['this', 'who', 'polite-m'] }, f: { th: 'นี่ใครคะ', en: 'Who is this?', parts: ['this', 'who', 'polite-f'] } },
      { m: { th: 'นี่เพื่อนครับ', en: 'This is a friend.', parts: ['this', 'friend', 'polite-m'] }, f: { th: 'นี่เพื่อนค่ะ', en: 'This is a friend.', parts: ['this', 'friend', 'polite-f'] } }],
    [{ m: { th: 'คุณสบายดีไหมครับ', en: 'How are you?', parts: ['you', 'fine', 'question', 'polite-m'] }, f: { th: 'คุณสบายดีไหมคะ', en: 'How are you?', parts: ['you', 'fine', 'question', 'polite-f'] } }],
    [{ m: { th: 'ไม่ใช่ครับ', en: "No, that's not right.", parts: ['not', 'yes', 'polite-m'] }, f: { th: 'ไม่ใช่ค่ะ', en: "No, that's not right.", parts: ['not', 'yes', 'polite-f'] } }]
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
  tones: [{ id: 'not', melody: 'falling' }, { id: 'question', melody: 'rising' }],
  // Too close to the right answer to be offered as a wrong picture in sentences.
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f'],
  // The dialog at the end: first heard, then the learner plays one part.
  scene: [
    { th: 'สวัสดีค่ะ คุณชื่ออะไรคะ', en: 'Hello. What is your name?', parts: ['hello', 'polite-f', 'you', 'name', 'what', 'polite-f'], pose: 'wai',
      m: { th: 'สวัสดีครับ ผมชื่อทอมครับ', en: 'Hello. My name is Tom.', parts: ['hello', 'polite-m', 'i-m', 'name', 'tom', 'polite-m'] },
      f: { th: 'สวัสดีค่ะ ฉันชื่อมะลิค่ะ', en: 'Hello. My name is Mali.', parts: ['hello', 'polite-f', 'i-f', 'name', 'mali', 'polite-f'] } },
    { th: 'คุณสบายดีไหมคะ', en: 'How are you?', parts: ['you', 'fine', 'question', 'polite-f'], pose: 'give',
      m: { th: 'สบายดีครับ ขอบคุณครับ', en: "I'm fine, thank you.", parts: ['fine', 'polite-m', 'thanks', 'polite-m'] },
      f: { th: 'สบายดีค่ะ ขอบคุณค่ะ', en: "I'm fine, thank you.", parts: ['fine', 'polite-f', 'thanks', 'polite-f'] } },
    { th: 'นี่ใครคะ เพื่อนใช่ไหมคะ', en: 'Who is this? A friend, right?', parts: ['this', 'who', 'polite-f', 'friend', 'yes', 'question', 'polite-f'], pose: 'give', show: 'lek',
      m: { th: 'ใช่ครับ นี่เพื่อนครับ', en: 'Yes, this is a friend.', parts: ['yes', 'polite-m', 'this', 'friend', 'polite-m'] },
      f: { th: 'ใช่ค่ะ นี่เพื่อนค่ะ', en: 'Yes, this is a friend.', parts: ['yes', 'polite-f', 'this', 'friend', 'polite-f'] } }
  ]
});
