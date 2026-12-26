// Everything that belongs to this lesson and to no other. Words are in words.js.
// th = what is spoken, en = meaning (shown only on request), parts = the words in it, in order.
LESSONS.push({
  id: 'lesson1',
  topic: 'First contact',
  title: 'Meeting someone',
  // Who appears. Looks are drawn in art.js; voice is m or f.
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, lek: { voice: 'm' } },
  place: 'street',
  left: 'tom', right: 'nok', guest: 'lek', // where people stand in the opening scene
  partner: 'nok', // talks to the learner, and is the default voice
  learner: { // the two choices on the start screen
    m: { who: 'tom', hello: 'สวัสดีครับ' },
    f: { who: 'nok', hello: 'สวัสดีค่ะ' }
  },
  groups: [
    ['hello', 'polite-m', 'polite-f'],
    ['i-m', 'i-f', 'you'],
    ['name', 'what', 'who'],
    ['this', 'friend'],
    ['fine', 'thanks'],
    ['yes', 'not', 'question']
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
  dialogue: [
    { who: 'tom', th: 'สวัสดีครับ', parts: ['hello', 'polite-m'], en: "Hello.", pose: 'wai' },
    { who: 'nok', th: 'สวัสดีค่ะ', parts: ['hello', 'polite-f'], en: "Hello.", pose: 'wai' },
    { who: 'nok', th: 'คุณชื่ออะไรคะ', parts: ['you', 'name', 'what', 'polite-f'], en: "What is your name?", pose: 'give' },
    { who: 'tom', th: 'ผมชื่อทอมครับ', parts: ['i-m', 'name', 'tom', 'polite-m'], en: "My name is Tom.", pose: 'self' },
    { who: 'tom', th: 'คุณชื่ออะไรครับ', parts: ['you', 'name', 'what', 'polite-m'], en: "What is your name?", pose: 'give' },
    { who: 'nok', th: 'ฉันชื่อนกค่ะ', parts: ['i-f', 'name', 'nok', 'polite-f'], en: "My name is Nok.", pose: 'self' },
    { who: 'tom', th: 'คุณสบายดีไหมครับ', parts: ['you', 'fine', 'question', 'polite-m'], en: "How are you?", pose: 'give' },
    { who: 'nok', th: 'สบายดีค่ะ ขอบคุณค่ะ', parts: ['fine', 'polite-f', 'thanks', 'polite-f'], en: "I'm fine, thank you.", pose: 'thumb' },
    { who: 'tom', th: 'นี่ใครครับ', parts: ['this', 'who', 'polite-m'], en: "Who is this?", pose: 'give', guest: true },
    { who: 'nok', th: 'นี่เพื่อนฉันค่ะ', parts: ['this', 'friend', 'i-f', 'polite-f'], en: "This is my friend.", pose: 'giveOut', guest: true }
  ],
  tones: [{ id: 'not', melody: 'falling' }, { id: 'question', melody: 'rising' }],
  // Too close to the right answer to be offered as a wrong picture in sentences.
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f'],
  // Said aloud in step 4.
  sentences: [
    { who: 'tom', th: 'คุณชื่ออะไร', en: 'What is your name?', parts: ['you', 'name', 'what'] },
    { who: 'tom', th: 'ผมชื่อทอม', en: 'My name is Tom.', parts: ['i-m', 'name', 'tom'] },
    { who: 'nok', th: 'ฉันชื่อนก', en: 'My name is Nok.', parts: ['i-f', 'name', 'nok'] },
    { who: 'tom', th: 'นี่ใคร', en: 'Who is this?', parts: ['this', 'who'] },
    { who: 'nok', th: 'นี่เพื่อน', en: 'This is a friend.', parts: ['this', 'friend'] },
    { who: 'tom', th: 'คุณสบายดีไหม', en: 'How are you?', parts: ['you', 'fine', 'question'] },
    { who: 'nok', th: 'ไม่ใช่', en: 'No, that is not right.', parts: ['not', 'yes'] }
  ],
  // Built from pictures in step 5: the same words, but none of the sentences above.
  build: [
    { who: 'nok', th: 'เพื่อนชื่ออะไร', en: "What is your friend's name?", parts: ['friend', 'name', 'what'] },
    { who: 'tom', th: 'ใครชื่อนก', en: 'Who is called Nok?', parts: ['who', 'name', 'nok'] },
    { who: 'nok', th: 'ไม่ใช่ทอม', en: 'It is not Tom.', parts: ['not', 'yes', 'tom'] },
    { who: 'tom', th: 'เพื่อนสบายดีไหม', en: 'Is your friend well?', parts: ['friend', 'fine', 'question'] }
  ],
  scene: [
    { th: 'สวัสดีค่ะ', en: 'Hello.', parts: ['hello', 'polite-f'], pose: 'wai',
      m: { th: 'สวัสดีครับ', en: "Hello.", parts: ['hello', 'polite-m'] },
      f: { th: 'สวัสดีค่ะ', en: "Hello.", parts: ['hello', 'polite-f'] } },
    { th: 'คุณชื่ออะไรคะ', en: 'What is your name?', parts: ['you', 'name', 'what', 'polite-f'], pose: 'give',
      m: { th: 'ผมชื่อทอมครับ', en: "My name is Tom.", parts: ['i-m', 'name', 'tom', 'polite-m'] },
      f: { th: 'ฉันชื่อมะลิค่ะ', en: "My name is Mali.", parts: ['i-f', 'name', 'mali', 'polite-f'] } },
    { th: 'คุณสบายดีไหมคะ', en: 'How are you?', parts: ['you', 'fine', 'question', 'polite-f'], pose: 'rest',
      m: { th: 'สบายดีครับ ขอบคุณครับ', en: "I'm fine, thank you.", parts: ['fine', 'polite-m', 'thanks', 'polite-m'] },
      f: { th: 'สบายดีค่ะ ขอบคุณค่ะ', en: "I'm fine, thank you.", parts: ['fine', 'polite-f', 'thanks', 'polite-f'] } },
    { th: 'นี่ใครคะ', en: 'Who is this?', parts: ['this', 'who', 'polite-f'], pose: 'give', show: 'lek',
      m: { th: 'นี่เพื่อนครับ', en: "This is a friend.", parts: ['this', 'friend', 'polite-m'] },
      f: { th: 'นี่เพื่อนค่ะ', en: "This is a friend.", parts: ['this', 'friend', 'polite-f'] } },
    { th: 'นี่ทอมใช่ไหมคะ', en: 'This is Tom, right?', parts: ['this', 'tom', 'yes', 'question', 'polite-f'], pose: 'give', show: 'lek',
      m: { th: 'ไม่ใช่ครับ', en: "No, it isn't.", parts: ['not', 'yes', 'polite-m'] },
      f: { th: 'ไม่ใช่ค่ะ', en: "No, it isn't.", parts: ['not', 'yes', 'polite-f'] } }
  ]
});
