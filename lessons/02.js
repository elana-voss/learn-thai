// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson2',
  topic: 'First contact',
  title: 'Getting along',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'eatery',
  things: [['bowl', 60, 370], ['cup', 176, 372], ['bowl', 330, 370]], // what stands on the table
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Sizes by the rule in METHOD.md: never more than three.
  // he-she and understand sound alike at the start, so they are in different parts.
  groups: [
    ['eat', 'drink', 'coffee'],
    ['spicy', 'like'],
    ['speak', 'thai', 'can'],
    ['he-she', 'english', 'a-little'],
    ['sorry', 'understand', 'never-mind'],
    ['slowly', 'again', 'and-you']
  ],
  flow: [
    [{ who: 'mali', th: 'ฉันไม่ดื่มกาแฟค่ะ', en: "I don't drink coffee.", parts: ['i-f', 'not', 'drink', 'coffee', 'polite-f'] }],
    [{ who: 'tom', th: 'ผมชอบกินเผ็ดครับ', en: 'I like spicy food.', parts: ['i-m', 'like', 'eat', 'spicy', 'polite-m'] }],
    [{ who: 'tom', th: 'พูดไทยได้ไหมครับ', en: 'Can you speak Thai?', parts: ['speak', 'thai', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'ไม่ได้ค่ะ', en: "No, I can't.", parts: ['not', 'can', 'polite-f'] }],
    [{ who: 'tom', th: 'เขาพูดอังกฤษได้ครับ', en: 'She can speak English.', parts: ['he-she', 'speak', 'english', 'can', 'polite-m'] },
      { who: 'mali', th: 'พูดได้นิดหน่อยค่ะ', en: 'I can speak a little.', parts: ['speak', 'can', 'a-little', 'polite-f'] }],
    [{ who: 'tom', th: 'ขอโทษครับ', en: 'Sorry.', parts: ['sorry', 'polite-m'] },
      { who: 'mali', th: 'ไม่เป็นไรค่ะ', en: "Never mind, that's all right.", parts: ['never-mind', 'polite-f'] },
      { who: 'tom', th: 'ผมไม่เข้าใจครับ', en: "I don't understand.", parts: ['i-m', 'not', 'understand', 'polite-m'] }],
    [{ who: 'tom', th: 'พูดช้าๆ ได้ไหมครับ', en: 'Can you speak slowly?', parts: ['speak', 'slowly', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'พูดอีกครั้งได้ไหมคะ', en: 'Can you say that again?', parts: ['speak', 'again', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'ผมชอบกาแฟ แล้วคุณล่ะครับ', en: 'I like coffee. And you?', parts: ['i-m', 'like', 'coffee', 'and-you', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'mali', th: 'เขาชอบกาแฟค่ะ', en: 'He likes coffee.', parts: ['he-she', 'like', 'coffee', 'polite-f'] },
      { who: 'mali', th: 'เขาไม่ชอบกาแฟค่ะ', en: "He doesn't like coffee.", parts: ['he-she', 'not', 'like', 'coffee', 'polite-f'] },
      { who: 'mali', th: 'เขาไม่ดื่มกาแฟค่ะ', en: "He doesn't drink coffee.", parts: ['he-she', 'not', 'drink', 'coffee', 'polite-f'] },
      { who: 'mali', th: 'เขาไม่กินเผ็ดค่ะ', en: "He doesn't eat spicy food.", parts: ['he-she', 'not', 'eat', 'spicy', 'polite-f'] },
      { who: 'mali', th: 'เขาชอบกินเผ็ดค่ะ', en: 'He likes spicy food.', parts: ['he-she', 'like', 'eat', 'spicy', 'polite-f'] },
      { who: 'mali', th: 'เขาดื่มกาแฟค่ะ', en: 'He drinks coffee.', parts: ['he-she', 'drink', 'coffee', 'polite-f'] }
    ],
    [
      { who: 'tom', th: 'พูดไทยได้ไหมครับ', en: 'Can you speak Thai?', parts: ['speak', 'thai', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'พูดอังกฤษได้ไหมครับ', en: 'Can you speak English?', parts: ['speak', 'english', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'พูดอังกฤษไม่ได้ครับ', en: "I can't speak English.", parts: ['speak', 'english', 'not', 'can', 'polite-m'] },
      { who: 'tom', th: 'พูดไทยไม่ได้ครับ', en: "I can't speak Thai.", parts: ['speak', 'thai', 'not', 'can', 'polite-m'] },
      { who: 'tom', th: 'พูดไทยได้นิดหน่อยครับ', en: 'I can speak a little Thai.', parts: ['speak', 'thai', 'can', 'a-little', 'polite-m'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Lunch with Lek. You don't catch his second question and ask him to say it again.
  scene: [
    { th: 'คุณพูดไทยได้ไหมครับ', en: 'Can you speak Thai?', parts: ['you', 'speak', 'thai', 'can', 'question', 'polite-m'], pose: 'give',
      m: { th: 'ได้นิดหน่อยครับ', en: 'Yes, a little.', parts: ['can', 'a-little', 'polite-m'], pose: 'self' },
      f: { th: 'ได้นิดหน่อยค่ะ', en: 'Yes, a little.', parts: ['can', 'a-little', 'polite-f'], pose: 'self' } },
    { th: 'กินเผ็ดได้ไหมครับ', en: 'Can you eat spicy food?', parts: ['eat', 'spicy', 'can', 'question', 'polite-m'], pose: 'give',
      m: { th: 'ขอโทษครับ พูดอีกครั้งได้ไหมครับ', en: 'Sorry, can you say that again?', parts: ['sorry', 'polite-m', 'speak', 'again', 'can', 'question', 'polite-m'], pose: 'wai' },
      f: { th: 'ขอโทษค่ะ พูดอีกครั้งได้ไหมคะ', en: 'Sorry, can you say that again?', parts: ['sorry', 'polite-f', 'speak', 'again', 'can', 'question', 'polite-f'], pose: 'wai' } },
    { th: 'คุณกินเผ็ดได้ไหมครับ', en: 'Can you eat spicy food?', parts: ['you', 'eat', 'spicy', 'can', 'question', 'polite-m'], pose: 'eat',
      m: { th: 'ได้ครับ ชอบกินเผ็ดครับ', en: 'Yes, I like spicy food.', parts: ['can', 'polite-m', 'like', 'eat', 'spicy', 'polite-m'], pose: 'thumb' },
      f: { th: 'ได้ค่ะ ชอบกินเผ็ดค่ะ', en: 'Yes, I like spicy food.', parts: ['can', 'polite-f', 'like', 'eat', 'spicy', 'polite-f'], pose: 'thumb' } }
  ],
  // Nok asks. She calls the learner by name, as Thai people do instead of saying "you".
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมพูดไทยได้ไหมคะ', en: 'Can you speak Thai, Tom?', parts: ['tom', 'speak', 'thai', 'can', 'question', 'polite-f'], pose: 'give', answer: { th: 'ได้นิดหน่อยครับ', en: 'Yes, a little.', parts: ['can', 'a-little', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิพูดไทยได้ไหมคะ', en: 'Can you speak Thai, Mali?', parts: ['mali', 'speak', 'thai', 'can', 'question', 'polite-f'], pose: 'give', answer: { th: 'ได้นิดหน่อยค่ะ', en: 'Yes, a little.', parts: ['can', 'a-little', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมชอบกินเผ็ดไหมคะ', en: 'Do you like spicy food, Tom?', parts: ['tom', 'like', 'eat', 'spicy', 'question', 'polite-f'], pose: 'give', answer: { th: 'ชอบครับ', en: 'Yes, I do.', parts: ['like', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิชอบกินเผ็ดไหมคะ', en: 'Do you like spicy food, Mali?', parts: ['mali', 'like', 'eat', 'spicy', 'question', 'polite-f'], pose: 'give', answer: { th: 'ชอบค่ะ', en: 'Yes, I do.', parts: ['like', 'polite-f'] } } }
    ],
    own: [{
      m: { who: 'nok', th: 'ชอบกาแฟไหมคะ', en: 'Do you like coffee?', parts: ['like', 'coffee', 'question', 'polite-f'], pose: 'give', answer: { th: 'ชอบครับ', en: 'Yes, I do.', parts: ['like', 'polite-m'] } },
      f: { who: 'nok', th: 'ชอบกาแฟไหมคะ', en: 'Do you like coffee?', parts: ['like', 'coffee', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ชอบค่ะ', en: "No, I don't.", parts: ['not', 'like', 'polite-f'] } } }]
  }
});
