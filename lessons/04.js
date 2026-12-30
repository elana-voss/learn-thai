// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson4',
  topic: 'Actions and objects',
  title: 'Things at home',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'home',
  things: [['glass', 200, 368]],
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // open and close are kept apart, and so are on, in and under.
  groups: [
    ['door', 'open', 'softly'],
    ['window', 'close', 'have'],
    ['glass', 'put', 'on'],
    ['ask-for', 'and', 'phone'],
    ['bag', 'in', 'look-for'],
    ['under', 'pick-up', 'give']
  ],
  flow: [
    [{ who: 'tom', th: 'เปิดประตูหน่อยครับ', en: 'Open the door, please.', parts: ['open', 'door', 'softly', 'polite-m'] }],
    [{ who: 'mali', th: 'ปิดหน้าต่างหน่อยค่ะ', en: 'Close the window, please.', parts: ['close', 'window', 'softly', 'polite-f'] },
      { who: 'tom', th: 'มีน้ำไหมครับ', en: 'Do you have water?', parts: ['have', 'water', 'question', 'polite-m'] },
      { who: 'mali', th: 'ไม่มีค่ะ', en: "No, I don't.", parts: ['not', 'have', 'polite-f'] }],
    [{ who: 'tom', th: 'วางบนโต๊ะหน่อยครับ', en: 'Put it on the table, please.', parts: ['put', 'on', 'table', 'softly', 'polite-m'] },
      { who: 'mali', th: 'แก้วอยู่บนโต๊ะค่ะ', en: 'The glass is on the table.', parts: ['glass', 'be-at', 'on', 'table', 'polite-f'] }],
    [{ who: 'tom', th: 'ขอน้ำกับกาแฟครับ', en: 'May I have water and coffee?', parts: ['ask-for', 'water', 'and', 'coffee', 'polite-m'] },
      { who: 'mali', th: 'โทรศัพท์คุณอยู่ที่ไหนคะ', en: 'Where is your phone?', parts: ['phone', 'you', 'be-at', 'where', 'polite-f'] }],
    [{ who: 'tom', th: 'โทรศัพท์อยู่ในกระเป๋าครับ', en: 'The phone is in the bag.', parts: ['phone', 'be-at', 'in', 'bag', 'polite-m'] },
      { who: 'mali', th: 'หาอะไรคะ', en: 'What are you looking for?', parts: ['look-for', 'what', 'polite-f'] },
      { who: 'tom', th: 'หากระเป๋าครับ', en: "I'm looking for the bag.", parts: ['look-for', 'bag', 'polite-m'] }],
    [{ who: 'tom', th: 'กระเป๋าอยู่ใต้เก้าอี้ครับ', en: 'The bag is under the chair.', parts: ['bag', 'be-at', 'under', 'chair', 'polite-m'] },
      { who: 'mali', th: 'หยิบกระเป๋าให้หน่อยค่ะ', en: 'Pass me the bag, please.', parts: ['pick-up', 'bag', 'give', 'softly', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'โทรศัพท์อยู่บนโต๊ะครับ', en: 'The phone is on the table.', parts: ['phone', 'be-at', 'on', 'table', 'polite-m'] },
      { who: 'tom', th: 'โทรศัพท์อยู่ในกระเป๋าครับ', en: 'The phone is in the bag.', parts: ['phone', 'be-at', 'in', 'bag', 'polite-m'] },
      { who: 'tom', th: 'กระเป๋าอยู่บนโต๊ะครับ', en: 'The bag is on the table.', parts: ['bag', 'be-at', 'on', 'table', 'polite-m'] },
      { who: 'tom', th: 'กระเป๋าอยู่ใต้โต๊ะครับ', en: 'The bag is under the table.', parts: ['bag', 'be-at', 'under', 'table', 'polite-m'] },
      { who: 'tom', th: 'โทรศัพท์อยู่ใต้โต๊ะครับ', en: 'The phone is under the table.', parts: ['phone', 'be-at', 'under', 'table', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'เปิดประตูหน่อยค่ะ', en: 'Open the door, please.', parts: ['open', 'door', 'softly', 'polite-f'] },
      { who: 'mali', th: 'ปิดประตูหน่อยค่ะ', en: 'Close the door, please.', parts: ['close', 'door', 'softly', 'polite-f'] },
      { who: 'mali', th: 'ปิดหน้าต่างหน่อยค่ะ', en: 'Close the window, please.', parts: ['close', 'window', 'softly', 'polite-f'] },
      { who: 'mali', th: 'เปิดหน้าต่างได้ไหมคะ', en: 'Can you open the window?', parts: ['open', 'window', 'can', 'question', 'polite-f'] },
      { who: 'mali', th: 'เปิดประตูได้ไหมคะ', en: 'Can you open the door?', parts: ['open', 'door', 'can', 'question', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Lek can't find his phone. You help him look.
  scene: [
    { th: 'โทรศัพท์ผมอยู่ที่ไหนครับ', en: 'Where is my phone?', parts: ['phone', 'i-m', 'be-at', 'where', 'polite-m'], pose: 'fan',
      m: { th: 'อยู่บนโต๊ะไหมครับ', en: 'Is it on the table?', parts: ['be-at', 'on', 'table', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'อยู่บนโต๊ะไหมคะ', en: 'Is it on the table?', parts: ['be-at', 'on', 'table', 'question', 'polite-f'], pose: 'give' } },
    { th: 'บนโต๊ะไม่มีครับ', en: "It's not on the table.", parts: ['on', 'table', 'not', 'have', 'polite-m'], pose: 'self',
      m: { th: 'กระเป๋าคุณอยู่ที่ไหนครับ', en: 'Where is your bag?', parts: ['bag', 'you', 'be-at', 'where', 'polite-m'], pose: 'give' },
      f: { th: 'กระเป๋าคุณอยู่ที่ไหนคะ', en: 'Where is your bag?', parts: ['bag', 'you', 'be-at', 'where', 'polite-f'], pose: 'give' } },
    { th: 'กระเป๋าอยู่ใต้เก้าอี้ครับ', en: 'The bag is under the chair.', parts: ['bag', 'be-at', 'under', 'chair', 'polite-m'], pose: 'give',
      m: { th: 'โทรศัพท์อยู่ในกระเป๋าครับ', en: 'The phone is in the bag.', parts: ['phone', 'be-at', 'in', 'bag', 'polite-m'], pose: 'thumb' },
      f: { th: 'โทรศัพท์อยู่ในกระเป๋าค่ะ', en: 'The phone is in the bag.', parts: ['phone', 'be-at', 'in', 'bag', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'โทรศัพท์อยู่ที่ไหนคะ', en: 'Where is the phone?', parts: ['phone', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'อยู่ในกระเป๋าครับ', en: "It's in the bag.", parts: ['be-at', 'in', 'bag', 'polite-m'] } },
        f: { who: 'nok', th: 'โทรศัพท์อยู่ที่ไหนคะ', en: 'Where is the phone?', parts: ['phone', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'อยู่ในกระเป๋าค่ะ', en: "It's in the bag.", parts: ['be-at', 'in', 'bag', 'polite-f'] } } },
      { m: { who: 'nok', th: 'กระเป๋าอยู่บนโต๊ะใช่ไหมคะ', en: 'The bag is on the table, right?', parts: ['bag', 'be-at', 'on', 'table', 'yes', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ใช่ครับ อยู่ใต้เก้าอี้ครับ', en: "No, it's under the chair.", parts: ['not', 'yes', 'polite-m', 'be-at', 'under', 'chair', 'polite-m'] } },
        f: { who: 'nok', th: 'กระเป๋าอยู่บนโต๊ะใช่ไหมคะ', en: 'The bag is on the table, right?', parts: ['bag', 'be-at', 'on', 'table', 'yes', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ใช่ค่ะ อยู่ใต้เก้าอี้ค่ะ', en: "No, it's under the chair.", parts: ['not', 'yes', 'polite-f', 'be-at', 'under', 'chair', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'ในกระเป๋าคุณมีอะไรคะ', en: 'What do you have in your bag?', parts: ['in', 'bag', 'you', 'have', 'what', 'polite-f'], pose: 'give', answer: { th: 'มีโทรศัพท์กับน้ำครับ', en: 'A phone and water.', parts: ['have', 'phone', 'and', 'water', 'polite-m'] } },
        f: { who: 'nok', th: 'ในกระเป๋าคุณมีอะไรคะ', en: 'What do you have in your bag?', parts: ['in', 'bag', 'you', 'have', 'what', 'polite-f'], pose: 'give', answer: { th: 'มีโทรศัพท์ค่ะ', en: 'A phone.', parts: ['have', 'phone', 'polite-f'] } } }
    ]
  }
});
