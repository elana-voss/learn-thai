// Everything that belongs to this lesson and to no other. th = what is spoken, en = meaning (shown only on request).
// Thai wording still needs checking by a native speaker.
const LESSON = {
  id: 'lesson1',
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
  words: {
    sawatdee: { th: 'สวัสดี', en: 'hello' },
    khrap:    { th: 'ครับ', en: 'polite ending, said by a man', who: 'tom' },
    kha:      { th: 'ค่ะ', en: 'polite ending, said by a woman', who: 'nok' },
    phom:     { th: 'ผม', en: 'I, said by a man', who: 'tom' },
    chan:     { th: 'ฉัน', en: 'I, said by a woman', who: 'nok' },
    khun:     { th: 'คุณ', en: 'you' },
    chue:     { th: 'ชื่อ', en: 'name' },
    arai:     { th: 'อะไร', en: 'what' },
    khrai:    { th: 'ใคร', en: 'who' },
    nee:      { th: 'นี่', en: 'this' },
    phuean:   { th: 'เพื่อน', en: 'friend' },
    sabaidee: { th: 'สบายดี', en: 'fine, well' },
    khopkhun: { th: 'ขอบคุณ', en: 'thank you' },
    chai:     { th: 'ใช่', en: 'yes, that is right' },
    mai:      { th: 'ไม่', en: 'not' },
    maiq:     { th: 'ไหม', en: 'makes a yes-or-no question' }
  },
  // Name tiles: used in sentences, not counted as vocabulary.
  names: {
    tom: { th: 'ทอม', en: 'Tom', who: 'tom' },
    nok: { th: 'นก', en: 'Nok', who: 'nok' }
  },
  groups: [
    ['sawatdee', 'khrap', 'kha'],
    ['phom', 'chan', 'khun'],
    ['chue', 'arai', 'khrai'],
    ['nee', 'phuean'],
    ['sabaidee', 'khopkhun'],
    ['chai', 'mai', 'maiq']
  ],
  dialogue: [
    { who: 'tom', th: 'สวัสดีครับ', en: "Hello.", pose: 'wai' },
    { who: 'nok', th: 'สวัสดีค่ะ', en: "Hello.", pose: 'wai' },
    { who: 'nok', th: 'คุณชื่ออะไรคะ', en: "What is your name?", pose: 'give' },
    { who: 'tom', th: 'ผมชื่อทอมครับ', en: "My name is Tom.", pose: 'self' },
    { who: 'tom', th: 'คุณชื่ออะไรครับ', en: "What is your name?", pose: 'give' },
    { who: 'nok', th: 'ฉันชื่อนกค่ะ', en: "My name is Nok.", pose: 'self' },
    { who: 'tom', th: 'คุณสบายดีไหมครับ', en: "How are you?", pose: 'give' },
    { who: 'nok', th: 'สบายดีค่ะ ขอบคุณค่ะ', en: "I'm fine, thank you.", pose: 'thumb' },
    { who: 'tom', th: 'นี่ใครครับ', en: "Who is this?", pose: 'give', guest: true },
    { who: 'nok', th: 'นี่เพื่อนฉันค่ะ', en: "This is my friend.", pose: 'giveOut', guest: true }
  ],
  tones: [{ id: 'mai', melody: 'falling' }, { id: 'maiq', melody: 'rising' }],
  // Too close to the right answer to be offered as a wrong picture in sentences.
  notAsExtra: ['khrap', 'kha', 'phom', 'chan'],
  // Said aloud in step 4.
  sentences: [
    { who: 'tom', th: 'คุณชื่ออะไร', en: 'What is your name?', parts: ['khun', 'chue', 'arai'] },
    { who: 'tom', th: 'ผมชื่อทอม', en: 'My name is Tom.', parts: ['phom', 'chue', 'tom'] },
    { who: 'nok', th: 'ฉันชื่อนก', en: 'My name is Nok.', parts: ['chan', 'chue', 'nok'] },
    { who: 'tom', th: 'นี่ใคร', en: 'Who is this?', parts: ['nee', 'khrai'] },
    { who: 'nok', th: 'นี่เพื่อน', en: 'This is a friend.', parts: ['nee', 'phuean'] },
    { who: 'tom', th: 'คุณสบายดีไหม', en: 'How are you?', parts: ['khun', 'sabaidee', 'maiq'] },
    { who: 'nok', th: 'ไม่ใช่', en: 'No, that is not right.', parts: ['mai', 'chai'] }
  ],
  // Built from pictures in step 5: the same words, but none of the sentences above.
  build: [
    { who: 'nok', th: 'เพื่อนชื่ออะไร', en: "What is your friend's name?", parts: ['phuean', 'chue', 'arai'] },
    { who: 'tom', th: 'ใครชื่อนก', en: 'Who is called Nok?', parts: ['khrai', 'chue', 'nok'] },
    { who: 'nok', th: 'ไม่ใช่ทอม', en: 'It is not Tom.', parts: ['mai', 'chai', 'tom'] },
    { who: 'tom', th: 'เพื่อนสบายดีไหม', en: 'Is your friend well?', parts: ['phuean', 'sabaidee', 'maiq'] }
  ],
  scene: [
    { th: 'สวัสดีค่ะ', en: 'Hello.', pose: 'wai', m: 'สวัสดีครับ', f: 'สวัสดีค่ะ', men: "Hello.", fen: "Hello." },
    { th: 'คุณชื่ออะไรคะ', en: 'What is your name?', pose: 'give', m: 'ผมชื่อทอมครับ', f: 'ฉันชื่อมะลิค่ะ', men: "My name is Tom.", fen: "My name is Mali." },
    { th: 'คุณสบายดีไหมคะ', en: 'How are you?', pose: 'rest', m: 'สบายดีครับ ขอบคุณครับ', f: 'สบายดีค่ะ ขอบคุณค่ะ', men: "I'm fine, thank you.", fen: "I'm fine, thank you." },
    { th: 'นี่ใครคะ', en: 'Who is this?', pose: 'give', show: 'lek', m: 'นี่เพื่อนครับ', f: 'นี่เพื่อนค่ะ', men: "This is a friend.", fen: "This is a friend." },
    { th: 'นี่ทอมใช่ไหมคะ', en: 'This is Tom, right?', pose: 'give', show: 'lek', m: 'ไม่ใช่ครับ', f: 'ไม่ใช่ค่ะ', men: "No, it isn't.", fen: "No, it isn't." }
  ]
};
