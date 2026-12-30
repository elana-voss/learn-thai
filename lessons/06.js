// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson6',
  topic: 'Numbers and money',
  title: 'How much?',
  cast: { tom: { voice: 'm' }, driver: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'road',
  things: [['tuktuk', 200, 262, 2.3]],
  left: 'tom', right: 'driver', guest: 'nok',
  partner: 'driver',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  groups: [
    ['how-much', 'baht', 'twenty'],
    ['expensive', 'very', 'hundred'],
    ['cheap', 'reduce', 'but'],
    ['hotel', 'tuk-tuk', 'thousand'],
    ['money', 'pay', 'total']
  ],
  flow: [
    [{ who: 'tom', th: 'นี่เท่าไหร่ครับ', en: 'How much is this?', parts: ['this', 'how-much', 'polite-m'] },
      { who: 'mali', th: 'ยี่สิบบาทค่ะ', en: 'Twenty baht.', parts: ['twenty', 'baht', 'polite-f'] },
      { who: 'tom', th: 'สิบเอ็ดบาทครับ', en: 'Eleven baht.', parts: ['ten', 'one', 'baht', 'polite-m'] },
      { who: 'mali', th: 'สามสิบห้าบาทค่ะ', en: 'Thirty-five baht.', parts: ['three', 'ten', 'five', 'baht', 'polite-f'] }],
    [{ who: 'tom', th: 'สองร้อยบาทครับ', en: 'Two hundred baht.', parts: ['two', 'hundred', 'baht', 'polite-m'] },
      { who: 'mali', th: 'แพงมากค่ะ', en: 'Very expensive.', parts: ['expensive', 'very', 'polite-f'] }],
    [{ who: 'tom', th: 'ลดหน่อยได้ไหมครับ', en: 'Can you lower the price a little?', parts: ['reduce', 'softly', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'ถูกมากค่ะ', en: 'Very cheap.', parts: ['cheap', 'very', 'polite-f'] },
      { who: 'tom', th: 'ชอบแต่แพงครับ', en: "I like it, but it's expensive.", parts: ['like', 'but', 'expensive', 'polite-m'] }],
    [{ who: 'mali', th: 'ตุ๊กตุ๊กอยู่ที่ไหนคะ', en: 'Where is the tuk-tuk?', parts: ['tuk-tuk', 'be-at', 'where', 'polite-f'] },
      { who: 'tom', th: 'ไปโรงแรมเท่าไหร่ครับ', en: 'How much to the hotel?', parts: ['go', 'hotel', 'how-much', 'polite-m'] },
      { who: 'mali', th: 'หนึ่งพันบาทค่ะ', en: 'One thousand baht.', parts: ['one', 'thousand', 'baht', 'polite-f'] }],
    [{ who: 'tom', th: 'ทั้งหมดเท่าไหร่ครับ', en: 'How much is it altogether?', parts: ['total', 'how-much', 'polite-m'] },
      { who: 'mali', th: 'เงินอยู่ในกระเป๋าค่ะ', en: 'The money is in the bag.', parts: ['money', 'be-at', 'in', 'bag', 'polite-f'] },
      { who: 'tom', th: 'ผมจ่ายครับ', en: "I'll pay.", parts: ['i-m', 'pay', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'นี่เท่าไหร่ครับ', en: 'How much is this?', parts: ['this', 'how-much', 'polite-m'] },
      { who: 'tom', th: 'ทั้งหมดเท่าไหร่ครับ', en: 'How much is it altogether?', parts: ['total', 'how-much', 'polite-m'] },
      { who: 'tom', th: 'ทั้งหมดสองร้อยบาทครับ', en: 'Two hundred baht altogether.', parts: ['total', 'two', 'hundred', 'baht', 'polite-m'] },
      { who: 'tom', th: 'ทั้งหมดสองพันบาทครับ', en: 'Two thousand baht altogether.', parts: ['total', 'two', 'thousand', 'baht', 'polite-m'] },
      { who: 'tom', th: 'นี่สองร้อยบาทครับ', en: 'This is two hundred baht.', parts: ['this', 'two', 'hundred', 'baht', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'โรงแรมแพงมากค่ะ', en: 'The hotel is very expensive.', parts: ['hotel', 'expensive', 'very', 'polite-f'] },
      { who: 'mali', th: 'โรงแรมถูกมากค่ะ', en: 'The hotel is very cheap.', parts: ['hotel', 'cheap', 'very', 'polite-f'] },
      { who: 'mali', th: 'โรงแรมไม่ถูกค่ะ', en: "The hotel isn't cheap.", parts: ['hotel', 'not', 'cheap', 'polite-f'] },
      { who: 'mali', th: 'โรงแรมแพงแต่ชอบค่ะ', en: 'The hotel is expensive, but I like it.', parts: ['hotel', 'expensive', 'but', 'like', 'polite-f'] },
      { who: 'mali', th: 'ชอบแต่แพงมากค่ะ', en: "I like it, but it's very expensive.", parts: ['like', 'but', 'expensive', 'very', 'polite-f'] },
      { who: 'mali', th: 'ถูกแต่ไม่ชอบค่ะ', en: "It's cheap, but I don't like it.", parts: ['cheap', 'but', 'not', 'like', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You ask a tuk-tuk driver for the fare to your hotel. It is too much at first.
  scene: [
    { th: 'ไปไหนครับ', en: 'Where to?', parts: ['go', 'where', 'polite-m'], pose: 'give',
      m: { th: 'ไปโรงแรมเท่าไหร่ครับ', en: 'How much to the hotel?', parts: ['go', 'hotel', 'how-much', 'polite-m'], pose: 'give' },
      f: { th: 'ไปโรงแรมเท่าไหร่คะ', en: 'How much to the hotel?', parts: ['go', 'hotel', 'how-much', 'polite-f'], pose: 'give' } },
    { th: 'สองร้อยบาทครับ', en: 'Two hundred baht.', parts: ['two', 'hundred', 'baht', 'polite-m'], pose: 'self',
      m: { th: 'แพงมากครับ ร้อยบาทได้ไหมครับ', en: "That's very expensive. A hundred baht?", parts: ['expensive', 'very', 'polite-m', 'hundred', 'baht', 'can', 'question', 'polite-m'], pose: 'fan' },
      f: { th: 'แพงมากค่ะ ร้อยบาทได้ไหมคะ', en: "That's very expensive. A hundred baht?", parts: ['expensive', 'very', 'polite-f', 'hundred', 'baht', 'can', 'question', 'polite-f'], pose: 'fan' } },
    { th: 'ร้อยยี่สิบบาทครับ', en: 'A hundred and twenty baht.', parts: ['hundred', 'twenty', 'baht', 'polite-m'], pose: 'give',
      m: { th: 'ได้ครับ ขอบคุณครับ', en: 'All right, thank you.', parts: ['can', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'ได้ค่ะ ขอบคุณค่ะ', en: 'All right, thank you.', parts: ['can', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมจ่ายเท่าไหร่คะ', en: 'How much are you paying, Tom?', parts: ['tom', 'pay', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'ร้อยยี่สิบบาทครับ', en: 'A hundred and twenty baht.', parts: ['hundred', 'twenty', 'baht', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิจ่ายเท่าไหร่คะ', en: 'How much are you paying, Mali?', parts: ['mali', 'pay', 'how-much', 'polite-f'], pose: 'give', answer: { th: 'ร้อยยี่สิบบาทค่ะ', en: 'A hundred and twenty baht.', parts: ['hundred', 'twenty', 'baht', 'polite-f'] } } },
      { m: { who: 'nok', th: 'สองร้อยบาทแพงไหมคะ', en: 'Is two hundred baht expensive?', parts: ['two', 'hundred', 'baht', 'expensive', 'question', 'polite-f'], pose: 'give', answer: { th: 'แพงมากครับ', en: 'Very expensive.', parts: ['expensive', 'very', 'polite-m'] } },
        f: { who: 'nok', th: 'สองร้อยบาทแพงไหมคะ', en: 'Is two hundred baht expensive?', parts: ['two', 'hundred', 'baht', 'expensive', 'question', 'polite-f'], pose: 'give', answer: { th: 'แพงมากค่ะ', en: 'Very expensive.', parts: ['expensive', 'very', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'โทรศัพท์คุณแพงไหมคะ', en: 'Is your phone expensive?', parts: ['phone', 'you', 'expensive', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่แพงครับ', en: "No, it isn't.", parts: ['not', 'expensive', 'polite-m'] } },
        f: { who: 'nok', th: 'โทรศัพท์คุณแพงไหมคะ', en: 'Is your phone expensive?', parts: ['phone', 'you', 'expensive', 'question', 'polite-f'], pose: 'give', answer: { th: 'แพงมากค่ะ', en: 'Yes, very.', parts: ['expensive', 'very', 'polite-f'] } } }
    ]
  }
});
