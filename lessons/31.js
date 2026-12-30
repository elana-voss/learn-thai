// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson31',
  topic: 'Travel and saying goodbye',
  title: 'Birthdays and dates',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, cook: { voice: 'f' } },
  place: 'eatery',
  things: [['cup', 62, 356], ['cup', 338, 356]],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // June and July, March and May, January and November are kept apart.
  groups: [
    ['date', 'january', 'february'],
    ['birthday', 'march', 'april'],
    ['may', 'june', 'august'],
    ['july', 'september', 'october'],
    ['november', 'december'],
    ['born', 'gift']
  ],
  flow: [
    [{ who: 'tom', th: 'วันนี้วันที่ห้ามกราคมครับ', en: 'Today is the fifth of January.', parts: ['today', 'date', 'five', 'january', 'polite-m'] },
      { who: 'mali', th: 'วันที่สิบกุมภาพันธ์ค่ะ', en: 'The tenth of February.', parts: ['date', 'ten', 'february', 'polite-f'] }],
    [{ who: 'tom', th: 'วันเกิดคุณเมื่อไหร่ครับ', en: 'When is your birthday?', parts: ['birthday', 'you', 'when', 'polite-m'] },
      { who: 'mali', th: 'เมษายนร้อนกว่ามีนาคมค่ะ', en: 'April is hotter than March.', parts: ['april', 'hot', 'more-than', 'march', 'polite-f'] }],
    [{ who: 'tom', th: 'มาเดือนมิถุนายนครับ', en: 'I came in June.', parts: ['come', 'month', 'june', 'polite-m'] },
      { who: 'mali', th: 'สิงหาคมว่างไหมคะ', en: 'Are you free in August?', parts: ['august', 'vacant', 'question', 'polite-f'] },
      { who: 'tom', th: 'พฤษภาคมฝนตกเยอะครับ', en: 'It rains a lot in May.', parts: ['may', 'rain', 'a-lot', 'polite-m'] }],
    [{ who: 'mali', th: 'วันที่สองกรกฎาคมค่ะ', en: 'The second of July.', parts: ['date', 'two', 'july', 'polite-f'] },
      { who: 'tom', th: 'กันยายนฝนตกทุกวันครับ', en: 'It rains every day in September.', parts: ['september', 'rain', 'every', 'day', 'polite-m'] },
      { who: 'mali', th: 'ตุลาคมจะไปทะเลค่ะ', en: "In October I'll go to the sea.", parts: ['october', 'will', 'go', 'sea', 'polite-f'] }],
    [{ who: 'tom', th: 'พฤศจิกายนหนาวนิดหน่อยครับ', en: 'November is a little cold.', parts: ['november', 'cold-weather', 'a-little', 'polite-m'] },
      { who: 'mali', th: 'ธันวาคมกลับบ้านค่ะ', en: "I'm going home in December.", parts: ['december', 'go-back', 'home', 'polite-f'] }],
    [{ who: 'tom', th: 'เกิดเดือนอะไรครับ', en: 'Which month were you born in?', parts: ['born', 'month', 'what', 'polite-m'] },
      { who: 'mali', th: 'ซื้อของขวัญให้แม่ค่ะ', en: "I'm buying a present for my mother.", parts: ['buy', 'gift', 'give', 'mother', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'วันนี้วันที่สองมิถุนายนครับ', en: 'Today is the second of June.', parts: ['today', 'date', 'two', 'june', 'polite-m'] },
      { who: 'tom', th: 'วันนี้วันที่สามมิถุนายนครับ', en: 'Today is the third of June.', parts: ['today', 'date', 'three', 'june', 'polite-m'] },
      { who: 'tom', th: 'วันเกิดวันที่สามมิถุนายนครับ', en: 'My birthday is on the third of June.', parts: ['birthday', 'date', 'three', 'june', 'polite-m'] },
      { who: 'tom', th: 'วันเกิดวันที่สามมีนาคมครับ', en: 'My birthday is on the third of March.', parts: ['birthday', 'date', 'three', 'march', 'polite-m'] },
      { who: 'tom', th: 'วันเกิดวันที่สองมีนาคมครับ', en: 'My birthday is on the second of March.', parts: ['birthday', 'date', 'two', 'march', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'เกิดเดือนมกราคมค่ะ', en: 'I was born in January.', parts: ['born', 'month', 'january', 'polite-f'] },
      { who: 'mali', th: 'เกิดเดือนพฤศจิกายนค่ะ', en: 'I was born in November.', parts: ['born', 'month', 'november', 'polite-f'] },
      { who: 'mali', th: 'ลูกเกิดเดือนพฤศจิกายนค่ะ', en: 'My child was born in November.', parts: ['child', 'born', 'month', 'november', 'polite-f'] },
      { who: 'mali', th: 'นกเกิดเดือนพฤศจิกายนค่ะ', en: 'Nok was born in November.', parts: ['nok', 'born', 'month', 'november', 'polite-f'] },
      { who: 'mali', th: 'นกเกิดเดือนมกราคมค่ะ', en: 'Nok was born in January.', parts: ['nok', 'born', 'month', 'january', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Lek has a birthday next month. You ask the date and plan a present with Nok.
  scene: [
    { th: 'เดือนหน้าวันเกิดเล็กค่ะ', en: "Lek's birthday is next month.", parts: ['month', 'coming', 'birthday', 'lek', 'polite-f'], pose: 'give',
      m: { th: 'วันที่เท่าไหร่ครับ', en: 'What date?', parts: ['date', 'how-much', 'polite-m'], pose: 'give' },
      f: { th: 'วันที่เท่าไหร่คะ', en: 'What date?', parts: ['date', 'how-much', 'polite-f'], pose: 'give' } },
    { th: 'วันที่ยี่สิบแปดธันวาคมค่ะ', en: 'The twenty-eighth of December.', parts: ['date', 'twenty', 'eight', 'december', 'polite-f'], pose: 'self',
      m: { th: 'ซื้อของขวัญอะไรดีครับ', en: 'What present shall we buy?', parts: ['buy', 'gift', 'what', 'good', 'polite-m'], pose: 'give' },
      f: { th: 'ซื้อของขวัญอะไรดีคะ', en: 'What present shall we buy?', parts: ['buy', 'gift', 'what', 'good', 'polite-f'], pose: 'give' } },
    { th: 'เล็กชอบอ่านหนังสือค่ะ', en: 'Lek likes reading books.', parts: ['lek', 'like', 'read', 'book', 'polite-f'], pose: 'thumb',
      m: { th: 'ดีครับ ไปซื้อหนังสือด้วยกันนะครับ', en: "Good. Let's go and buy a book together.", parts: ['good', 'polite-m', 'go', 'buy', 'book', 'together', 'na', 'polite-m'], pose: 'thumb' },
      f: { th: 'ดีค่ะ ไปซื้อหนังสือด้วยกันนะคะ', en: "Good. Let's go and buy a book together.", parts: ['good', 'polite-f', 'go', 'buy', 'book', 'together', 'na', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'cook', th: 'วันเกิดเล็กวันที่เท่าไหร่คะ', en: "What date is Lek's birthday?", parts: ['birthday', 'lek', 'date', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'วันที่ยี่สิบแปดธันวาคมครับ', en: 'The twenty-eighth of December.', parts: ['date', 'twenty', 'eight', 'december', 'polite-m'] } },
        f: { who: 'cook', th: 'วันเกิดเล็กวันที่เท่าไหร่คะ', en: "What date is Lek's birthday?", parts: ['birthday', 'lek', 'date', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'วันที่ยี่สิบแปดธันวาคมค่ะ', en: 'The twenty-eighth of December.', parts: ['date', 'twenty', 'eight', 'december', 'polite-f'] } } },
      { m: { who: 'cook', th: 'ทอมจะซื้ออะไรคะ', en: 'What will you buy, Tom?', parts: ['tom', 'will', 'buy', 'what', 'polite-f'], pose: 'give', answer: { th: 'ซื้อหนังสือครับ', en: 'A book.', parts: ['buy', 'book', 'polite-m'] } },
        f: { who: 'cook', th: 'มะลิจะซื้ออะไรคะ', en: 'What will you buy, Mali?', parts: ['mali', 'will', 'buy', 'what', 'polite-f'], pose: 'give', answer: { th: 'ซื้อหนังสือค่ะ', en: 'A book.', parts: ['buy', 'book', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'cook', th: 'วันเกิดคุณวันที่เท่าไหร่คะ', en: 'What date is your birthday?', parts: ['birthday', 'you', 'date', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'วันที่ห้าพฤษภาคมครับ', en: 'The fifth of May.', parts: ['date', 'five', 'may', 'polite-m'] } },
        f: { who: 'cook', th: 'วันเกิดคุณวันที่เท่าไหร่คะ', en: 'What date is your birthday?', parts: ['birthday', 'you', 'date', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'วันที่สองตุลาคมค่ะ', en: 'The second of October.', parts: ['date', 'two', 'october', 'polite-f'] } } }
    ]
  }
});
