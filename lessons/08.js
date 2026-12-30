// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson8',
  topic: 'Shopping',
  title: 'At the market',
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, seller: { voice: 'f' } },
  place: 'market',
  things: [],
  left: 'tom', right: 'seller', guest: 'nok',
  partner: 'seller',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // this one, that one and that are kept apart, and so are buy and shirt, which sound alike.
  groups: [
    ['want-to', 'buy', 'hat'],
    ['market', 'shirt', 'big'],
    ['colour', 'red', 'white'],
    ['that', 'black', 'or'],
    ['this-one', 'shoes', 'small'],
    ['that-one', 'beautiful', 'language']
  ],
  flow: [
    [{ who: 'tom', th: 'อยากซื้อหมวกครับ', en: "I'd like to buy a hat.", parts: ['want-to', 'buy', 'hat', 'polite-m'] }],
    [{ who: 'mali', th: 'อยากไปตลาดค่ะ', en: "I'd like to go to the market.", parts: ['want-to', 'go', 'market', 'polite-f'] },
      { who: 'tom', th: 'เสื้อใหญ่มากครับ', en: 'The shirt is very big.', parts: ['shirt', 'big', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'มีสีแดงไหมคะ', en: 'Do you have it in red?', parts: ['have', 'colour', 'red', 'question', 'polite-f'] },
      { who: 'tom', th: 'ชอบสีขาวครับ', en: 'I like white.', parts: ['like', 'colour', 'white', 'polite-m'] }],
    [{ who: 'mali', th: 'นั่นอะไรคะ', en: 'What is that?', parts: ['that', 'what', 'polite-f'] },
      { who: 'tom', th: 'ขาวหรือดำครับ', en: 'White or black?', parts: ['white', 'or', 'black', 'polite-m'] }],
    [{ who: 'mali', th: 'อันนี้เท่าไหร่คะ', en: 'How much is this one?', parts: ['this-one', 'how-much', 'polite-f'] },
      { who: 'tom', th: 'รองเท้าเล็กมากครับ', en: 'The shoes are very small.', parts: ['shoes', 'small', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'เอาอันนั้นค่ะ', en: "I'll take that one.", parts: ['take', 'that-one', 'polite-f'] },
      { who: 'tom', th: 'หมวกสวยมากครับ', en: 'The hat is very beautiful.', parts: ['hat', 'beautiful', 'very', 'polite-m'] },
      { who: 'mali', th: 'ภาษาไทยเรียกว่าอะไรคะ', en: 'What is it called in Thai?', parts: ['language', 'thai', 'call', 'what', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'อยากซื้อหมวกครับ', en: "I'd like to buy a hat.", parts: ['want-to', 'buy', 'hat', 'polite-m'] },
      { who: 'tom', th: 'อยากซื้อเสื้อครับ', en: "I'd like to buy a shirt.", parts: ['want-to', 'buy', 'shirt', 'polite-m'] },
      { who: 'tom', th: 'ซื้อเสื้อสีขาวครับ', en: "I'm buying a white shirt.", parts: ['buy', 'shirt', 'colour', 'white', 'polite-m'] },
      { who: 'tom', th: 'ซื้อเสื้อสีแดงครับ', en: "I'm buying a red shirt.", parts: ['buy', 'shirt', 'colour', 'red', 'polite-m'] },
      { who: 'tom', th: 'ซื้อหมวกสีแดงครับ', en: "I'm buying a red hat.", parts: ['buy', 'hat', 'colour', 'red', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'รองเท้าเล็กมากค่ะ', en: 'The shoes are very small.', parts: ['shoes', 'small', 'very', 'polite-f'] },
      { who: 'mali', th: 'รองเท้าใหญ่มากค่ะ', en: 'The shoes are very big.', parts: ['shoes', 'big', 'very', 'polite-f'] },
      { who: 'mali', th: 'อันนี้ใหญ่มากค่ะ', en: 'This one is very big.', parts: ['this-one', 'big', 'very', 'polite-f'] },
      { who: 'mali', th: 'อันนี้สวยมากค่ะ', en: 'This one is very beautiful.', parts: ['this-one', 'beautiful', 'very', 'polite-f'] },
      { who: 'mali', th: 'อันนั้นสวยมากค่ะ', en: 'That one is very beautiful.', parts: ['that-one', 'beautiful', 'very', 'polite-f'] },
      { who: 'mali', th: 'อันนั้นเล็กมากค่ะ', en: 'That one is very small.', parts: ['that-one', 'small', 'very', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // At the market you look for a shirt. In the end you buy a hat.
  scene: [
    { th: 'หาอะไรคะ', en: 'What are you looking for?', parts: ['look-for', 'what', 'polite-f'], pose: 'give',
      m: { th: 'อยากซื้อเสื้อครับ มีสีขาวไหมครับ', en: "I'd like to buy a shirt. Do you have one in white?", parts: ['want-to', 'buy', 'shirt', 'polite-m', 'have', 'colour', 'white', 'question', 'polite-m'], pose: 'self' },
      f: { th: 'อยากซื้อเสื้อค่ะ มีสีขาวไหมคะ', en: "I'd like to buy a shirt. Do you have one in white?", parts: ['want-to', 'buy', 'shirt', 'polite-f', 'have', 'colour', 'white', 'question', 'polite-f'], pose: 'self' } },
    { th: 'มีค่ะ อันนี้สองร้อยบาทค่ะ', en: 'Yes. This one is two hundred baht.', parts: ['have', 'polite-f', 'this-one', 'two', 'hundred', 'baht', 'polite-f'], pose: 'giveOut',
      m: { th: 'เล็กเกินไปครับ หมวกเท่าไหร่ครับ', en: 'It is too small. How much is the hat?', parts: ['small', 'too', 'polite-m', 'hat', 'how-much', 'polite-m'], pose: 'give' },
      f: { th: 'เล็กเกินไปค่ะ หมวกเท่าไหร่คะ', en: 'It is too small. How much is the hat?', parts: ['small', 'too', 'polite-f', 'hat', 'how-much', 'polite-f'], pose: 'give' } },
    { th: 'อันนั้นร้อยบาทค่ะ', en: 'That one is a hundred baht.', parts: ['that-one', 'hundred', 'baht', 'polite-f'], pose: 'giveOut',
      m: { th: 'สวยมากครับ เอาหมวกครับ', en: "It is very beautiful. I'll take the hat.", parts: ['beautiful', 'very', 'polite-m', 'take', 'hat', 'polite-m'], pose: 'thumb' },
      f: { th: 'สวยมากค่ะ เอาหมวกค่ะ', en: "It is very beautiful. I'll take the hat.", parts: ['beautiful', 'very', 'polite-f', 'take', 'hat', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'เสื้อเท่าไหร่คะ', en: 'How much is the shirt?', parts: ['shirt', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'สองร้อยบาทครับ', en: 'Two hundred baht.', parts: ['two', 'hundred', 'baht', 'polite-m'] } },
        f: { who: 'nok', th: 'เสื้อเท่าไหร่คะ', en: 'How much is the shirt?', parts: ['shirt', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'สองร้อยบาทค่ะ', en: 'Two hundred baht.', parts: ['two', 'hundred', 'baht', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมซื้ออะไรคะ', en: 'What did you buy, Tom?', parts: ['tom', 'buy', 'what', 'polite-f'], pose: 'give', answer: { th: 'ซื้อหมวกครับ', en: 'A hat.', parts: ['buy', 'hat', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิซื้ออะไรคะ', en: 'What did you buy, Mali?', parts: ['mali', 'buy', 'what', 'polite-f'], pose: 'give', answer: { th: 'ซื้อหมวกค่ะ', en: 'A hat.', parts: ['buy', 'hat', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณชอบสีอะไรคะ', en: 'What colour do you like?', parts: ['you', 'like', 'colour', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชอบสีแดงครับ', en: 'I like red.', parts: ['like', 'colour', 'red', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณชอบสีอะไรคะ', en: 'What colour do you like?', parts: ['you', 'like', 'colour', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชอบสีขาวค่ะ', en: 'I like white.', parts: ['like', 'colour', 'white', 'polite-f'] } } }
    ]
  }
});
