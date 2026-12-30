// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson9',
  topic: 'Shopping',
  title: 'Does it fit?',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, clerk: { voice: 'm' }, mali: { voice: 'f' } },
  place: 'shop',
  things: [['brownTrousers', 52, 401, .74]],
  left: 'tom', right: 'clerk', guest: 'lek',
  partner: 'clerk',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Blue and green are kept apart, and so are new and old.
  groups: [
    ['trousers', 'blue', 'size'],
    ['try-on', 'fit', 'other'],
    ['new', 'green', 'good'],
    ['already', 'broken', 'old'],
    ['shop', 'today', 'yellow'],
    ['exchange', 'which-one', 'than-this']
  ],
  flow: [
    [{ who: 'tom', th: 'กางเกงสีน้ำเงินครับ', en: 'Blue trousers.', parts: ['trousers', 'colour', 'blue', 'polite-m'] },
      { who: 'mali', th: 'มีไซส์ใหญ่ไหมคะ', en: 'Do you have a big size?', parts: ['have', 'size', 'big', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'ลองได้ไหมครับ', en: 'Can I try it on?', parts: ['try-on', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'พอดีไหมคะ', en: 'Does it fit?', parts: ['fit', 'question', 'polite-f'] },
      { who: 'tom', th: 'มีสีอื่นไหมครับ', en: 'Do you have another colour?', parts: ['have', 'colour', 'other', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'กางเกงใหม่สีเขียวค่ะ', en: 'The new trousers are green.', parts: ['trousers', 'new', 'colour', 'green', 'polite-f'] },
      { who: 'tom', th: 'อันนี้ดีไหมครับ', en: 'Is this one good?', parts: ['this-one', 'good', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'โทรศัพท์เสียแล้วค่ะ', en: 'The phone is broken.', parts: ['phone', 'broken', 'already', 'polite-f'] },
      { who: 'tom', th: 'กระเป๋าเก่ามากครับ', en: 'The bag is very old.', parts: ['bag', 'old', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'วันนี้ร้านปิดค่ะ', en: 'The shop is closed today.', parts: ['today', 'shop', 'close', 'polite-f'] },
      { who: 'tom', th: 'เขียวหรือเหลืองครับ', en: 'Green or yellow?', parts: ['green', 'or', 'yellow', 'polite-m'] },
      { who: 'mali', th: 'ร้านเปิดแล้วค่ะ', en: 'The shop is open now.', parts: ['shop', 'open', 'already', 'polite-f'] }],
    [{ who: 'tom', th: 'เปลี่ยนได้ไหมครับ', en: 'Can I exchange it?', parts: ['exchange', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'อันไหนดีคะ', en: 'Which one is good?', parts: ['which-one', 'good', 'polite-f'] },
      { who: 'tom', th: 'มีใหญ่กว่านี้ไหมครับ', en: 'Do you have a bigger one?', parts: ['have', 'big', 'than-this', 'question', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'มีไซส์อื่นไหมครับ', en: 'Do you have another size?', parts: ['have', 'size', 'other', 'question', 'polite-m'] },
      { who: 'tom', th: 'ไม่มีไซส์อื่นครับ', en: "We don't have any other size.", parts: ['not', 'have', 'size', 'other', 'polite-m'] },
      { who: 'tom', th: 'ไม่มีสีอื่นครับ', en: "We don't have any other colour.", parts: ['not', 'have', 'colour', 'other', 'polite-m'] },
      { who: 'tom', th: 'ไม่มีสีเขียวครับ', en: "We don't have it in green.", parts: ['not', 'have', 'colour', 'green', 'polite-m'] },
      { who: 'tom', th: 'มีสีเขียวไหมครับ', en: 'Do you have it in green?', parts: ['have', 'colour', 'green', 'question', 'polite-m'] },
      { who: 'tom', th: 'มีสีอื่นไหมครับ', en: 'Do you have another colour?', parts: ['have', 'colour', 'other', 'question', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'กางเกงพอดีไหมคะ', en: 'Do the trousers fit?', parts: ['trousers', 'fit', 'question', 'polite-f'] },
      { who: 'mali', th: 'กางเกงไม่พอดีค่ะ', en: "The trousers don't fit.", parts: ['trousers', 'not', 'fit', 'polite-f'] },
      { who: 'mali', th: 'รองเท้าไม่พอดีค่ะ', en: "The shoes don't fit.", parts: ['shoes', 'not', 'fit', 'polite-f'] },
      { who: 'mali', th: 'รองเท้าใหม่พอดีไหมคะ', en: 'Do the new shoes fit?', parts: ['shoes', 'new', 'fit', 'question', 'polite-f'] },
      { who: 'mali', th: 'เสื้อใหม่พอดีไหมคะ', en: 'Does the new shirt fit?', parts: ['shirt', 'new', 'fit', 'question', 'polite-f'] },
      { who: 'mali', th: 'เสื้อใหม่ไม่พอดีค่ะ', en: "The new shirt doesn't fit.", parts: ['shirt', 'new', 'not', 'fit', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // The trousers you bought today are too small. You change them.
  scene: [
    { th: 'อยากเปลี่ยนอะไรครับ', en: 'What would you like to exchange?', parts: ['want-to', 'exchange', 'what', 'polite-m'], pose: 'give',
      m: { th: 'เปลี่ยนกางเกงครับ เล็กเกินไปครับ', en: 'These trousers. They are too small.', parts: ['exchange', 'trousers', 'polite-m', 'small', 'too', 'polite-m'], pose: 'fan' },
      f: { th: 'เปลี่ยนกางเกงค่ะ เล็กเกินไปค่ะ', en: 'These trousers. They are too small.', parts: ['exchange', 'trousers', 'polite-f', 'small', 'too', 'polite-f'], pose: 'fan' } },
    { th: 'มีไซส์ใหญ่กว่านี้ครับ ลองไหมครับ', en: 'There is a bigger size. Would you like to try it on?', parts: ['have', 'size', 'big', 'than-this', 'polite-m', 'try-on', 'question', 'polite-m'], pose: 'giveOut',
      m: { th: 'ลองครับ มีสีน้ำเงินไหมครับ', en: 'Yes. Do you have it in blue?', parts: ['try-on', 'polite-m', 'have', 'colour', 'blue', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'ลองค่ะ มีสีน้ำเงินไหมคะ', en: 'Yes. Do you have it in blue?', parts: ['try-on', 'polite-f', 'have', 'colour', 'blue', 'question', 'polite-f'], pose: 'give' } },
    { th: 'มีครับ อันนี้พอดีไหมครับ', en: 'We do. Does this one fit?', parts: ['have', 'polite-m', 'this-one', 'fit', 'question', 'polite-m'], pose: 'giveOut',
      m: { th: 'พอดีครับ เอาอันนี้ครับ', en: "It fits. I'll take this one.", parts: ['fit', 'polite-m', 'take', 'this-one', 'polite-m'], pose: 'thumb' },
      f: { th: 'พอดีค่ะ เอาอันนี้ค่ะ', en: "It fits. I'll take this one.", parts: ['fit', 'polite-f', 'take', 'this-one', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ทอมเปลี่ยนอะไรครับ', en: 'What did you exchange, Tom?', parts: ['tom', 'exchange', 'what', 'polite-m'], pose: 'give', answer: { th: 'เปลี่ยนกางเกงครับ', en: 'The trousers.', parts: ['exchange', 'trousers', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิเปลี่ยนอะไรครับ', en: 'What did you exchange, Mali?', parts: ['mali', 'exchange', 'what', 'polite-m'], pose: 'give', answer: { th: 'เปลี่ยนกางเกงค่ะ', en: 'The trousers.', parts: ['exchange', 'trousers', 'polite-f'] } } },
      { m: { who: 'lek', th: 'กางเกงใหม่สีอะไรครับ', en: 'What colour are the new trousers?', parts: ['trousers', 'new', 'colour', 'what', 'polite-m'], pose: 'give', answer: { th: 'สีน้ำเงินครับ', en: 'Blue.', parts: ['colour', 'blue', 'polite-m'] } },
        f: { who: 'lek', th: 'กางเกงใหม่สีอะไรครับ', en: 'What colour are the new trousers?', parts: ['trousers', 'new', 'colour', 'what', 'polite-m'], pose: 'give', answer: { th: 'สีน้ำเงินค่ะ', en: 'Blue.', parts: ['colour', 'blue', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'วันนี้คุณซื้ออะไรครับ', en: 'What have you bought today?', parts: ['today', 'you', 'buy', 'what', 'polite-m'], pose: 'give', answer: { th: 'ซื้อน้ำกับกาแฟครับ', en: 'Water and coffee.', parts: ['buy', 'water', 'and', 'coffee', 'polite-m'] } },
        f: { who: 'lek', th: 'วันนี้คุณซื้ออะไรครับ', en: 'What have you bought today?', parts: ['today', 'you', 'buy', 'what', 'polite-m'], pose: 'give', answer: { th: 'ซื้อรองเท้าค่ะ', en: 'Shoes.', parts: ['buy', 'shoes', 'polite-f'] } } }
    ]
  }
});
