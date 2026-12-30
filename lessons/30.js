// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson30',
  topic: 'Travel and saying goodbye',
  title: 'Comparing things',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'market',
  things: [],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Long and short, same and different, correct and wrong are kept apart.
  groups: [
    ['long', 'wear', 'heavy'],
    ['most', 'think', 'short-length'],
    ['same', 'only', 'light-weight'],
    ['repair', 'correct', 'different'],
    ['find', 'wrong', 'enter']
  ],
  flow: [
    [{ who: 'tom', th: 'กางเกงยาวเกินไปครับ', en: 'The trousers are too long.', parts: ['trousers', 'long', 'too', 'polite-m'] },
      { who: 'mali', th: 'ใส่เสื้อสีน้ำเงินค่ะ', en: "I'm wearing a blue shirt.", parts: ['wear', 'shirt', 'colour', 'blue', 'polite-f'] },
      { who: 'tom', th: 'กระเป๋าเดินทางหนักมากครับ', en: 'The suitcase is very heavy.', parts: ['luggage', 'heavy', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'อันนี้สวยที่สุดค่ะ', en: 'This one is the most beautiful.', parts: ['this-one', 'beautiful', 'most', 'polite-f'] },
      { who: 'tom', th: 'คิดว่าแพงเกินไปครับ', en: "I think it's too expensive.", parts: ['think', 'expensive', 'too', 'polite-m'] },
      { who: 'mali', th: 'อันนี้สั้นกว่าค่ะ', en: 'This one is shorter.', parts: ['this-one', 'short-length', 'more-than', 'polite-f'] }],
    [{ who: 'tom', th: 'เสื้อเหมือนกันไหมครับ', en: 'Are the shirts the same?', parts: ['shirt', 'same', 'question', 'polite-m'] },
      { who: 'mali', th: 'แค่สองร้อยบาทค่ะ', en: 'Only two hundred baht.', parts: ['only', 'two', 'hundred', 'baht', 'polite-f'] },
      { who: 'tom', th: 'กระเป๋าใหม่เบากว่าครับ', en: 'The new bag is lighter.', parts: ['bag', 'new', 'light-weight', 'more-than', 'polite-m'] }],
    [{ who: 'mali', th: 'ซ่อมโทรศัพท์ได้ไหมคะ', en: 'Can you repair the phone?', parts: ['repair', 'phone', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'ที่อยู่ถูกต้องไหมครับ', en: 'Is the address correct?', parts: ['address', 'correct', 'question', 'polite-m'] },
      { who: 'mali', th: 'สีต่างกันนิดหน่อยค่ะ', en: 'The colours are a little different.', parts: ['colour', 'different', 'a-little', 'polite-f'] }],
    [{ who: 'tom', th: 'หาเจอแล้วครับ', en: "I've found it.", parts: ['find', 'already', 'polite-m'] },
      { who: 'mali', th: 'รหัสผิดค่ะ', en: 'The password is wrong.', parts: ['password', 'wrong', 'polite-f'] },
      { who: 'tom', th: 'เข้าไปได้ไหมครับ', en: 'Can I go in?', parts: ['enter', 'go', 'can', 'question', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'อันนี้หนักกว่าครับ', en: 'This one is heavier.', parts: ['this-one', 'heavy', 'more-than', 'polite-m'] },
      { who: 'tom', th: 'อันนี้เบากว่าครับ', en: 'This one is lighter.', parts: ['this-one', 'light-weight', 'more-than', 'polite-m'] },
      { who: 'tom', th: 'อันนั้นเบากว่าครับ', en: 'That one is lighter.', parts: ['that-one', 'light-weight', 'more-than', 'polite-m'] },
      { who: 'tom', th: 'อันนั้นเบาที่สุดครับ', en: 'That one is the lightest.', parts: ['that-one', 'light-weight', 'most', 'polite-m'] },
      { who: 'tom', th: 'อันนั้นหนักที่สุดครับ', en: 'That one is the heaviest.', parts: ['that-one', 'heavy', 'most', 'polite-m'] },
      { who: 'tom', th: 'อันนั้นยาวที่สุดครับ', en: 'That one is the longest.', parts: ['that-one', 'long', 'most', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'สีเหมือนกันไหมคะ', en: 'Are the colours the same?', parts: ['colour', 'same', 'question', 'polite-f'] },
      { who: 'mali', th: 'สีไม่เหมือนกันค่ะ', en: "The colours aren't the same.", parts: ['colour', 'not', 'same', 'polite-f'] },
      { who: 'mali', th: 'เสื้อไม่เหมือนกันค่ะ', en: "The shirts aren't the same.", parts: ['shirt', 'not', 'same', 'polite-f'] },
      { who: 'mali', th: 'เสื้อต่างกันนิดหน่อยค่ะ', en: 'The shirts are a little different.', parts: ['shirt', 'different', 'a-little', 'polite-f'] },
      { who: 'mali', th: 'สีต่างกันนิดหน่อยค่ะ', en: 'The colours are a little different.', parts: ['colour', 'different', 'a-little', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You choose between two bags with Nok.
  scene: [
    { th: 'ชอบอันไหนคะ', en: 'Which one do you like?', parts: ['like', 'which-one', 'polite-f'], pose: 'give',
      m: { th: 'อันนี้สวยกว่าครับ แต่หนักครับ', en: "This one is more beautiful. But it's heavy.", parts: ['this-one', 'beautiful', 'more-than', 'polite-m', 'but', 'heavy', 'polite-m'], pose: 'give' },
      f: { th: 'อันนี้สวยกว่าค่ะ แต่หนักค่ะ', en: "This one is more beautiful. But it's heavy.", parts: ['this-one', 'beautiful', 'more-than', 'polite-f', 'but', 'heavy', 'polite-f'], pose: 'give' } },
    { th: 'อันนั้นเบากว่าค่ะ', en: 'That one is lighter.', parts: ['that-one', 'light-weight', 'more-than', 'polite-f'], pose: 'giveOut',
      m: { th: 'สีเหมือนกันไหมครับ', en: 'Are the colours the same?', parts: ['colour', 'same', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'สีเหมือนกันไหมคะ', en: 'Are the colours the same?', parts: ['colour', 'same', 'question', 'polite-f'], pose: 'give' } },
    { th: 'ไม่เหมือนกันค่ะ แต่อันนั้นแค่สามร้อยบาทค่ะ', en: "No, they aren't. But that one is only three hundred baht.", parts: ['not', 'same', 'polite-f', 'but', 'that-one', 'only', 'three', 'hundred', 'baht', 'polite-f'], pose: 'giveOut',
      m: { th: 'เอาอันนั้นครับ ดีที่สุดครับ', en: "I'll take that one. It's the best.", parts: ['take', 'that-one', 'polite-m', 'good', 'most', 'polite-m'], pose: 'thumb' },
      f: { th: 'เอาอันนั้นค่ะ ดีที่สุดค่ะ', en: "I'll take that one. It's the best.", parts: ['take', 'that-one', 'polite-f', 'good', 'most', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'อันไหนเบากว่าครับ', en: 'Which one is lighter?', parts: ['which-one', 'light-weight', 'more-than', 'polite-m'], pose: 'give', answer: { th: 'อันนั้นครับ', en: 'That one.', parts: ['that-one', 'polite-m'] } },
        f: { who: 'lek', th: 'อันไหนเบากว่าครับ', en: 'Which one is lighter?', parts: ['which-one', 'light-weight', 'more-than', 'polite-m'], pose: 'give', answer: { th: 'อันนั้นค่ะ', en: 'That one.', parts: ['that-one', 'polite-f'] } } },
      { m: { who: 'lek', th: 'อันนั้นเท่าไหร่ครับ', en: 'How much is that one?', parts: ['that-one', 'how-much', 'polite-m'], pose: 'give', answer: { th: 'สามร้อยบาทครับ', en: 'Three hundred baht.', parts: ['three', 'hundred', 'baht', 'polite-m'] } },
        f: { who: 'lek', th: 'อันนั้นเท่าไหร่ครับ', en: 'How much is that one?', parts: ['that-one', 'how-much', 'polite-m'], pose: 'give', answer: { th: 'สามร้อยบาทค่ะ', en: 'Three hundred baht.', parts: ['three', 'hundred', 'baht', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณชอบไปไหนมากที่สุดครับ', en: 'Where do you like going most?', parts: ['you', 'like', 'go', 'where', 'very', 'most', 'polite-m'], pose: 'give', answer: { th: 'ชอบไปทะเลครับ', en: 'To the sea.', parts: ['like', 'go', 'sea', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณชอบไปไหนมากที่สุดครับ', en: 'Where do you like going most?', parts: ['you', 'like', 'go', 'where', 'very', 'most', 'polite-m'], pose: 'give', answer: { th: 'ชอบไปภูเขาค่ะ', en: 'To the mountains.', parts: ['like', 'go', 'mountain', 'polite-f'] } } }
    ]
  }
});
