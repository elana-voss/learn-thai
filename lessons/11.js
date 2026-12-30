// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson11',
  topic: 'Food',
  title: 'Are you hungry?',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'street',
  things: [],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // The three ways of cooking are kept apart.
  groups: [
    ['hungry', 'rice', 'yet'],
    ['now', 'noodles', 'delicious'],
    ['chicken', 'deep-fried', 'pork'],
    ['stir-fried', 'shrimp', 'fish'],
    ['beef', 'grilled', 'food'],
    ['we', 'each-other', 'not-yet']
  ],
  flow: [
    [{ who: 'tom', th: 'หิวไหมครับ', en: 'Are you hungry?', parts: ['hungry', 'question', 'polite-m'] },
      { who: 'mali', th: 'กินข้าวหรือยังคะ', en: 'Have you eaten yet?', parts: ['eat', 'rice', 'yet', 'polite-f'] }],
    [{ who: 'mali', th: 'ตอนนี้หิวมากค่ะ', en: "I'm very hungry now.", parts: ['now', 'hungry', 'very', 'polite-f'] },
      { who: 'tom', th: 'อยากกินก๋วยเตี๋ยวครับ', en: "I'd like to eat noodles.", parts: ['want-to', 'eat', 'noodles', 'polite-m'] },
      { who: 'mali', th: 'ก๋วยเตี๋ยวอร่อยไหมคะ', en: 'Are the noodles delicious?', parts: ['noodles', 'delicious', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'ไก่ทอดอร่อยมากครับ', en: 'The fried chicken is very delicious.', parts: ['chicken', 'deep-fried', 'delicious', 'very', 'polite-m'] },
      { who: 'mali', th: 'ฉันไม่กินหมูค่ะ', en: "I don't eat pork.", parts: ['i-f', 'not', 'eat', 'pork', 'polite-f'] }],
    [{ who: 'tom', th: 'เอาข้าวผัดกุ้งครับ', en: "I'd like shrimp fried rice.", parts: ['take', 'rice', 'stir-fried', 'shrimp', 'polite-m'] },
      { who: 'mali', th: 'เขาชอบกินปลาค่ะ', en: 'He likes to eat fish.', parts: ['he-she', 'like', 'eat', 'fish', 'polite-f'] }],
    [{ who: 'mali', th: 'ไก่ย่างอร่อยค่ะ', en: 'The grilled chicken is delicious.', parts: ['chicken', 'grilled', 'delicious', 'polite-f'] },
      { who: 'tom', th: 'ชอบอาหารไทยไหมครับ', en: 'Do you like Thai food?', parts: ['like', 'food', 'thai', 'question', 'polite-m'] },
      { who: 'mali', th: 'คุณกินเนื้อไหมคะ', en: 'Do you eat beef?', parts: ['you', 'eat', 'beef', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'เราหิวแล้วครับ', en: "We're hungry now.", parts: ['we', 'hungry', 'already', 'polite-m'] },
      { who: 'mali', th: 'ไปกินข้าวกันค่ะ', en: "Let's go and eat.", parts: ['go', 'eat', 'rice', 'each-other', 'polite-f'] },
      { who: 'tom', th: 'ยังครับ', en: 'Not yet.', parts: ['not-yet', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'อยากกินก๋วยเตี๋ยวครับ', en: "I'd like to eat noodles.", parts: ['want-to', 'eat', 'noodles', 'polite-m'] },
      { who: 'tom', th: 'อยากกินปลาครับ', en: "I'd like to eat fish.", parts: ['want-to', 'eat', 'fish', 'polite-m'] },
      { who: 'tom', th: 'ไม่กินปลาครับ', en: "I don't eat fish.", parts: ['not', 'eat', 'fish', 'polite-m'] },
      { who: 'tom', th: 'ไม่กินหมูครับ', en: "I don't eat pork.", parts: ['not', 'eat', 'pork', 'polite-m'] },
      { who: 'tom', th: 'กินหมูไหมครับ', en: 'Do you eat pork?', parts: ['eat', 'pork', 'question', 'polite-m'] },
      { who: 'tom', th: 'กินก๋วยเตี๋ยวไหมครับ', en: 'Would you like to eat noodles?', parts: ['eat', 'noodles', 'question', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'กินข้าวหรือยังคะ', en: 'Have you eaten yet?', parts: ['eat', 'rice', 'yet', 'polite-f'] },
      { who: 'mali', th: 'กินข้าวแล้วค่ะ', en: "I've eaten.", parts: ['eat', 'rice', 'already', 'polite-f'] },
      { who: 'mali', th: 'หิวแล้วค่ะ', en: "I'm hungry now.", parts: ['hungry', 'already', 'polite-f'] },
      { who: 'mali', th: 'หิวหรือยังคะ', en: 'Are you hungry yet?', parts: ['hungry', 'yet', 'polite-f'] },
      { who: 'mali', th: 'ยังไม่หิวค่ะ', en: "I'm not hungry yet.", parts: ['not-yet', 'not', 'hungry', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You and Nok are hungry. You agree on what to eat.
  scene: [
    { th: 'กินข้าวหรือยังคะ', en: 'Have you eaten yet?', parts: ['eat', 'rice', 'yet', 'polite-f'], pose: 'give',
      m: { th: 'ยังครับ หิวมากครับ', en: "Not yet. I'm very hungry.", parts: ['not-yet', 'polite-m', 'hungry', 'very', 'polite-m'], pose: 'self' },
      f: { th: 'ยังค่ะ หิวมากค่ะ', en: "Not yet. I'm very hungry.", parts: ['not-yet', 'polite-f', 'hungry', 'very', 'polite-f'], pose: 'self' } },
    { th: 'อยากกินอะไรคะ', en: 'What would you like to eat?', parts: ['want-to', 'eat', 'what', 'polite-f'], pose: 'give',
      m: { th: 'อยากกินก๋วยเตี๋ยวครับ แล้วคุณล่ะครับ', en: "I'd like noodles. And you?", parts: ['want-to', 'eat', 'noodles', 'polite-m', 'and-you', 'polite-m'], pose: 'give' },
      f: { th: 'อยากกินก๋วยเตี๋ยวค่ะ แล้วคุณล่ะคะ', en: "I'd like noodles. And you?", parts: ['want-to', 'eat', 'noodles', 'polite-f', 'and-you', 'polite-f'], pose: 'give' } },
    { th: 'อยากกินข้าวผัดกุ้งค่ะ', en: "I'd like shrimp fried rice.", parts: ['want-to', 'eat', 'rice', 'stir-fried', 'shrimp', 'polite-f'], pose: 'self',
      m: { th: 'ไปกินกันครับ', en: "Let's go and eat.", parts: ['go', 'eat', 'each-other', 'polite-m'], pose: 'thumb' },
      f: { th: 'ไปกินกันค่ะ', en: "Let's go and eat.", parts: ['go', 'eat', 'each-other', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ทอมกินข้าวหรือยังครับ', en: 'Have you eaten yet, Tom?', parts: ['tom', 'eat', 'rice', 'yet', 'polite-m'], pose: 'give', answer: { th: 'ยังครับ', en: 'Not yet.', parts: ['not-yet', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิกินข้าวหรือยังครับ', en: 'Have you eaten yet, Mali?', parts: ['mali', 'eat', 'rice', 'yet', 'polite-m'], pose: 'give', answer: { th: 'ยังค่ะ', en: 'Not yet.', parts: ['not-yet', 'polite-f'] } } },
      { m: { who: 'lek', th: 'นกอยากกินอะไรครับ', en: 'What does Nok want to eat?', parts: ['nok', 'want-to', 'eat', 'what', 'polite-m'], pose: 'give', answer: { th: 'ข้าวผัดกุ้งครับ', en: 'Shrimp fried rice.', parts: ['rice', 'stir-fried', 'shrimp', 'polite-m'] } },
        f: { who: 'lek', th: 'นกอยากกินอะไรครับ', en: 'What does Nok want to eat?', parts: ['nok', 'want-to', 'eat', 'what', 'polite-m'], pose: 'give', answer: { th: 'ข้าวผัดกุ้งค่ะ', en: 'Shrimp fried rice.', parts: ['rice', 'stir-fried', 'shrimp', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณชอบกินอาหารไทยอะไรครับ', en: 'What Thai food do you like?', parts: ['you', 'like', 'eat', 'food', 'thai', 'what', 'polite-m'], pose: 'give', answer: { th: 'ชอบกินไก่ย่างครับ', en: 'I like grilled chicken.', parts: ['like', 'eat', 'chicken', 'grilled', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณชอบกินอาหารไทยอะไรครับ', en: 'What Thai food do you like?', parts: ['you', 'like', 'eat', 'food', 'thai', 'what', 'polite-m'], pose: 'give', answer: { th: 'ชอบกินก๋วยเตี๋ยวค่ะ', en: 'I like noodles.', parts: ['like', 'eat', 'noodles', 'polite-f'] } } }
    ]
  }
});
