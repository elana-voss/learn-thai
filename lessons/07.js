// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson7',
  topic: 'Taking rides',
  title: 'Take me there',
  cast: { tom: { voice: 'm' }, driver: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'road',
  things: [['taxi', 200, 262, 2.3]],
  left: 'tom', right: 'driver', guest: 'nok',
  partner: 'driver',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // get-on and get-off are kept apart.
  groups: [
    ['taxi', 'airport', 'far'],
    ['minute', 'meter', 'park'],
    ['motorbike', 'helmet', 'fast'],
    ['call', 'in-front', 'too'],
    ['songthaew', 'get-on'],
    ['get-off', 'long-time']
  ],
  flow: [
    [{ who: 'mali', th: 'แท็กซี่อยู่ที่ไหนคะ', en: 'Where is the taxi?', parts: ['taxi', 'be-at', 'where', 'polite-f'] },
      { who: 'tom', th: 'ไปสนามบินเท่าไหร่ครับ', en: 'How much to the airport?', parts: ['go', 'airport', 'how-much', 'polite-m'] },
      { who: 'mali', th: 'ไกลไหมคะ', en: 'Is it far?', parts: ['far', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'ไปสนามบินกี่นาทีครับ', en: 'How many minutes to the airport?', parts: ['go', 'airport', 'how-many', 'minute', 'polite-m'] },
      { who: 'mali', th: 'เปิดมิเตอร์ได้ไหมคะ', en: 'Can you turn on the meter?', parts: ['open', 'meter', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'จอดตรงนี้ได้ไหมครับ', en: 'Can you stop here?', parts: ['park', 'here', 'can', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'ขอหมวกกันน็อกค่ะ', en: 'A helmet, please.', parts: ['ask-for', 'helmet', 'polite-f'] },
      { who: 'tom', th: 'มอเตอร์ไซค์เร็วมากครับ', en: 'Motorbikes are very fast.', parts: ['motorbike', 'fast', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'เรียกแท็กซี่ให้หน่อยค่ะ', en: 'Call me a taxi, please.', parts: ['call', 'taxi', 'give', 'softly', 'polite-f'] },
      { who: 'tom', th: 'จอดข้างหน้าได้ไหมครับ', en: 'Can you stop up ahead?', parts: ['park', 'in-front', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'ตุ๊กตุ๊กแพงเกินไปค่ะ', en: 'The tuk-tuk is too expensive.', parts: ['tuk-tuk', 'expensive', 'too', 'polite-f'] }],
    [{ who: 'tom', th: 'สองแถวอยู่ข้างหน้าครับ', en: 'The songthaew is up ahead.', parts: ['songthaew', 'be-at', 'in-front', 'polite-m'] },
      { who: 'mali', th: 'ขึ้นสองแถวตรงนี้ค่ะ', en: 'Get on the songthaew here.', parts: ['get-on', 'songthaew', 'here', 'polite-f'] }],
    [{ who: 'tom', th: 'ลงตรงนี้ครับ', en: "I'll get off here.", parts: ['get-off', 'here', 'polite-m'] },
      { who: 'mali', th: 'ไปสนามบินนานไหมคะ', en: 'Does it take long to get to the airport?', parts: ['go', 'airport', 'long-time', 'question', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'จอดตรงนี้ได้ไหมครับ', en: 'Can you stop here?', parts: ['park', 'here', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'จอดข้างหน้าได้ไหมครับ', en: 'Can you stop up ahead?', parts: ['park', 'in-front', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'ลงข้างหน้าได้ไหมครับ', en: 'Can I get off up ahead?', parts: ['get-off', 'in-front', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'ลงตรงนี้ได้ไหมครับ', en: 'Can I get off here?', parts: ['get-off', 'here', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'ขึ้นตรงนี้ได้ไหมครับ', en: 'Can I get on here?', parts: ['get-on', 'here', 'can', 'question', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ไปสนามบินเท่าไหร่คะ', en: 'How much to the airport?', parts: ['go', 'airport', 'how-much', 'polite-f'] },
      { who: 'mali', th: 'ไปสนามบินไกลไหมคะ', en: 'Is it far to the airport?', parts: ['go', 'airport', 'far', 'question', 'polite-f'] },
      { who: 'mali', th: 'ไปสนามบินนานไหมคะ', en: 'Does it take long to get to the airport?', parts: ['go', 'airport', 'long-time', 'question', 'polite-f'] },
      { who: 'mali', th: 'ไปโรงแรมนานไหมคะ', en: 'Does it take long to get to the hotel?', parts: ['go', 'hotel', 'long-time', 'question', 'polite-f'] },
      { who: 'mali', th: 'ไปโรงแรมไกลไหมคะ', en: 'Is it far to the hotel?', parts: ['go', 'hotel', 'far', 'question', 'polite-f'] },
      { who: 'mali', th: 'ไปโรงแรมเท่าไหร่คะ', en: 'How much to the hotel?', parts: ['go', 'hotel', 'how-much', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You take a taxi to your hotel. The driver goes a bit too fast.
  scene: [
    { th: 'ไปไหนครับ', en: 'Where to?', parts: ['go', 'where', 'polite-m'], pose: 'give',
      m: { th: 'ไปโรงแรมครับ เปิดมิเตอร์ได้ไหมครับ', en: 'To the hotel. Can you turn on the meter?', parts: ['go', 'hotel', 'polite-m', 'open', 'meter', 'can', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'ไปโรงแรมค่ะ เปิดมิเตอร์ได้ไหมคะ', en: 'To the hotel. Can you turn on the meter?', parts: ['go', 'hotel', 'polite-f', 'open', 'meter', 'can', 'question', 'polite-f'], pose: 'give' } },
    { th: 'ได้ครับ โรงแรมไม่ไกลครับ', en: 'Yes. The hotel is not far.', parts: ['can', 'polite-m', 'hotel', 'not', 'far', 'polite-m'], pose: 'thumb',
      m: { th: 'เร็วเกินไปครับ ช้าๆ หน่อยครับ', en: 'Too fast! A bit slower, please.', parts: ['fast', 'too', 'polite-m', 'slowly', 'softly', 'polite-m'], pose: 'fan' },
      f: { th: 'เร็วเกินไปค่ะ ช้าๆ หน่อยค่ะ', en: 'Too fast! A bit slower, please.', parts: ['fast', 'too', 'polite-f', 'slowly', 'softly', 'polite-f'], pose: 'fan' } },
    { th: 'โรงแรมอยู่ข้างหน้าครับ', en: 'The hotel is up ahead.', parts: ['hotel', 'be-at', 'in-front', 'polite-m'], pose: 'far',
      m: { th: 'จอดตรงนี้ได้ไหมครับ ขอบคุณครับ', en: 'Can you stop here? Thank you.', parts: ['park', 'here', 'can', 'question', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'จอดตรงนี้ได้ไหมคะ ขอบคุณค่ะ', en: 'Can you stop here? Thank you.', parts: ['park', 'here', 'can', 'question', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมไปไหนคะ', en: 'Where are you going, Tom?', parts: ['tom', 'go', 'where', 'polite-f'], pose: 'give', answer: { th: 'ไปโรงแรมครับ', en: 'To the hotel.', parts: ['go', 'hotel', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิไปไหนคะ', en: 'Where are you going, Mali?', parts: ['mali', 'go', 'where', 'polite-f'], pose: 'give', answer: { th: 'ไปโรงแรมค่ะ', en: 'To the hotel.', parts: ['go', 'hotel', 'polite-f'] } } },
      { m: { who: 'nok', th: 'โรงแรมไกลไหมคะ', en: 'Is the hotel far?', parts: ['hotel', 'far', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ไกลครับ', en: "No, it isn't.", parts: ['not', 'far', 'polite-m'] } },
        f: { who: 'nok', th: 'โรงแรมไกลไหมคะ', en: 'Is the hotel far?', parts: ['hotel', 'far', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ไกลค่ะ', en: "No, it isn't.", parts: ['not', 'far', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณชอบนั่งมอเตอร์ไซค์ไหมคะ', en: 'Do you like riding on a motorbike?', parts: ['you', 'like', 'sit', 'motorbike', 'question', 'polite-f'], pose: 'give', answer: { th: 'ชอบครับ', en: 'Yes, I do.', parts: ['like', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณชอบนั่งมอเตอร์ไซค์ไหมคะ', en: 'Do you like riding on a motorbike?', parts: ['you', 'like', 'sit', 'motorbike', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ชอบค่ะ', en: "No, I don't.", parts: ['not', 'like', 'polite-f'] } } }
    ]
  }
});
