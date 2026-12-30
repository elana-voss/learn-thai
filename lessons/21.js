// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson21',
  topic: 'Living here',
  title: 'Finding a room',
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, lady: { voice: 'f' } },
  place: 'home',
  things: [],
  left: 'tom', right: 'lady', guest: 'nok',
  partner: 'lady',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Clean and dirty, quiet and noisy are kept apart.
  groups: [
    ['rent', 'bedroom', 'bed'],
    ['clean', 'kitchen', 'fridge'],
    ['rent-price', 'per', 'ten-thousand'],
    ['quiet', 'fan', 'light'],
    ['deposit', 'lift', 'dirty'],
    ['noisy', 'television']
  ],
  flow: [
    [{ who: 'tom', th: 'เช่าห้องสามเดือนครับ', en: "I'm renting a room for three months.", parts: ['rent', 'room', 'three', 'month', 'polite-m'] },
      { who: 'mali', th: 'มีห้องนอนสองห้องค่ะ', en: 'There are two bedrooms.', parts: ['have', 'bedroom', 'two', 'room', 'polite-f'] },
      { who: 'tom', th: 'ลูกนอนบนเตียงครับ', en: 'My child is sleeping on the bed.', parts: ['child', 'sleep', 'on', 'bed', 'polite-m'] }],
    [{ who: 'mali', th: 'ห้องสะอาดมากค่ะ', en: 'The room is very clean.', parts: ['room', 'clean', 'very', 'polite-f'] },
      { who: 'tom', th: 'ครัวเล็กเกินไปครับ', en: 'The kitchen is too small.', parts: ['kitchen', 'small', 'too', 'polite-m'] },
      { who: 'mali', th: 'ตู้เย็นเสียแล้วค่ะ', en: 'The fridge is broken.', parts: ['fridge', 'broken', 'already', 'polite-f'] }],
    [{ who: 'tom', th: 'ค่าเช่าเท่าไหร่ครับ', en: 'How much is the rent?', parts: ['rent-price', 'how-much', 'polite-m'] },
      { who: 'mali', th: 'เดือนละหมื่นบาทค่ะ', en: 'Ten thousand baht a month.', parts: ['month', 'per', 'ten-thousand', 'baht', 'polite-f'] }],
    [{ who: 'tom', th: 'อยากเช่าห้องเงียบๆ ครับ', en: "I'd like to rent a quiet room.", parts: ['want-to', 'rent', 'room', 'quiet', 'polite-m'] },
      { who: 'mali', th: 'ช่วยเปิดพัดลมหน่อยค่ะ', en: 'Turn on the fan for me, please.', parts: ['help', 'open', 'fan', 'softly', 'polite-f'] },
      { who: 'tom', th: 'ปิดไฟก่อนนอนครับ', en: 'I turn off the light before I go to sleep.', parts: ['close', 'light', 'before', 'sleep', 'polite-m'] }],
    [{ who: 'mali', th: 'มัดจำกี่เดือนคะ', en: "How many months' deposit?", parts: ['deposit', 'how-many', 'month', 'polite-f'] },
      { who: 'tom', th: 'ลิฟต์เสียต้องเดินครับ', en: 'The lift is broken, you have to walk.', parts: ['lift', 'broken', 'need', 'walk', 'polite-m'] },
      { who: 'mali', th: 'เสื้อสกปรกแล้วค่ะ', en: 'The shirt is dirty.', parts: ['shirt', 'dirty', 'already', 'polite-f'] }],
    [{ who: 'tom', th: 'เสียงดังนอนไม่ได้ครับ', en: "It's noisy, I can't sleep.", parts: ['noisy', 'sleep', 'not', 'can', 'polite-m'] },
      { who: 'mali', th: 'ดูทีวีทุกวันค่ะ', en: 'I watch television every day.', parts: ['look', 'television', 'every', 'day', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'อยากเช่าห้องเงียบๆ ครับ', en: "I'd like to rent a quiet room.", parts: ['want-to', 'rent', 'room', 'quiet', 'polite-m'] },
      { who: 'tom', th: 'อยากเช่าห้องสะอาดๆ ครับ', en: "I'd like to rent a clean room.", parts: ['want-to', 'rent', 'room', 'clean', 'polite-m'] },
      { who: 'tom', th: 'ห้องสะอาดไหมครับ', en: 'Is the room clean?', parts: ['room', 'clean', 'question', 'polite-m'] },
      { who: 'tom', th: 'ห้องเสียงดังไหมครับ', en: 'Is the room noisy?', parts: ['room', 'noisy', 'question', 'polite-m'] },
      { who: 'tom', th: 'ห้องเงียบไหมครับ', en: 'Is the room quiet?', parts: ['room', 'quiet', 'question', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ช่วยเปิดพัดลมหน่อยค่ะ', en: 'Turn on the fan for me, please.', parts: ['help', 'open', 'fan', 'softly', 'polite-f'] },
      { who: 'mali', th: 'ช่วยปิดพัดลมหน่อยค่ะ', en: 'Turn off the fan, please.', parts: ['help', 'close', 'fan', 'softly', 'polite-f'] },
      { who: 'mali', th: 'ช่วยปิดไฟหน่อยค่ะ', en: 'Turn off the light, please.', parts: ['help', 'close', 'light', 'softly', 'polite-f'] },
      { who: 'mali', th: 'ช่วยเปิดไฟหน่อยค่ะ', en: 'Turn on the light, please.', parts: ['help', 'open', 'light', 'softly', 'polite-f'] },
      { who: 'mali', th: 'ช่วยเปิดทีวีหน่อยค่ะ', en: 'Turn on the television, please.', parts: ['help', 'open', 'television', 'softly', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You look for a room. It must be quiet, and it is a bit expensive at first.
  scene: [
    { th: 'อยากเช่าห้องใช่ไหมคะ', en: "You'd like to rent a room, right?", parts: ['want-to', 'rent', 'room', 'yes', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ใช่ครับ ห้องเงียบไหมครับ', en: 'Yes. Is the room quiet?', parts: ['yes', 'polite-m', 'room', 'quiet', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'ใช่ค่ะ ห้องเงียบไหมคะ', en: 'Yes. Is the room quiet?', parts: ['yes', 'polite-f', 'room', 'quiet', 'question', 'polite-f'], pose: 'give' } },
    { th: 'เงียบมากค่ะ เดือนละหมื่นบาทค่ะ', en: 'Very quiet. Ten thousand baht a month.', parts: ['quiet', 'very', 'polite-f', 'month', 'per', 'ten-thousand', 'baht', 'polite-f'], pose: 'thumb',
      m: { th: 'แพงเกินไปครับ แปดพันได้ไหมครับ', en: 'Too expensive. Is eight thousand all right?', parts: ['expensive', 'too', 'polite-m', 'eight', 'thousand', 'can', 'question', 'polite-m'], pose: 'fan' },
      f: { th: 'แพงเกินไปค่ะ แปดพันได้ไหมคะ', en: 'Too expensive. Is eight thousand all right?', parts: ['expensive', 'too', 'polite-f', 'eight', 'thousand', 'can', 'question', 'polite-f'], pose: 'fan' } },
    { th: 'ได้ค่ะ มัดจำสองเดือนค่ะ', en: "All right. Two months' deposit.", parts: ['can', 'polite-f', 'deposit', 'two', 'month', 'polite-f'], pose: 'self',
      m: { th: 'ได้ครับ ผมเช่าครับ', en: "All right. I'll rent it.", parts: ['can', 'polite-m', 'i-m', 'rent', 'polite-m'], pose: 'wai' },
      f: { th: 'ได้ค่ะ ฉันเช่าค่ะ', en: "All right. I'll rent it.", parts: ['can', 'polite-f', 'i-f', 'rent', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ค่าเช่าเดือนละเท่าไหร่คะ', en: 'How much is the rent a month?', parts: ['rent-price', 'month', 'per', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'แปดพันบาทครับ', en: 'Eight thousand baht.', parts: ['eight', 'thousand', 'baht', 'polite-m'] } },
        f: { who: 'nok', th: 'ค่าเช่าเดือนละเท่าไหร่คะ', en: 'How much is the rent a month?', parts: ['rent-price', 'month', 'per', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'แปดพันบาทค่ะ', en: 'Eight thousand baht.', parts: ['eight', 'thousand', 'baht', 'polite-f'] } } },
      { m: { who: 'nok', th: 'มัดจำกี่เดือนคะ', en: "How many months' deposit?", parts: ['deposit', 'how-many', 'month', 'polite-f'], pose: 'give', answer: { th: 'สองเดือนครับ', en: 'Two months.', parts: ['two', 'month', 'polite-m'] } },
        f: { who: 'nok', th: 'มัดจำกี่เดือนคะ', en: "How many months' deposit?", parts: ['deposit', 'how-many', 'month', 'polite-f'], pose: 'give', answer: { th: 'สองเดือนค่ะ', en: 'Two months.', parts: ['two', 'month', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'บ้านคุณมีกี่ห้องคะ', en: 'How many rooms does your home have?', parts: ['home', 'you', 'have', 'how-many', 'room', 'polite-f'], pose: 'give', answer: { th: 'มีสามห้องครับ', en: 'Three.', parts: ['have', 'three', 'room', 'polite-m'] } },
        f: { who: 'nok', th: 'บ้านคุณมีกี่ห้องคะ', en: 'How many rooms does your home have?', parts: ['home', 'you', 'have', 'how-many', 'room', 'polite-f'], pose: 'give', answer: { th: 'มีสองห้องค่ะ', en: 'Two.', parts: ['have', 'two', 'room', 'polite-f'] } } }
    ]
  }
});
