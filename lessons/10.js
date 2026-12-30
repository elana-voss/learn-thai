// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson10',
  topic: 'Directions and help',
  title: 'Left, right, straight on',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, mali: { voice: 'f' }, lady: { voice: 'f' } },
  place: 'road',
  things: [['light', 354, 196, 1.25]],
  left: 'tom', right: 'lady', guest: 'lek',
  partner: 'lady',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Left and right are kept apart, and so are next to and behind.
  groups: [
    ['temple', 'near', 'how'],
    ['turn', 'left', 'straight'],
    ['traffic-light', 'arrive', 'right'],
    ['behind', 'road', 'lost'],
    ['soi', 'next-to', 'help'],
    ['home', 'go-back']
  ],
  flow: [
    [{ who: 'tom', th: 'วัดอยู่ที่ไหนครับ', en: 'Where is the temple?', parts: ['temple', 'be-at', 'where', 'polite-m'] },
      { who: 'mali', th: 'วัดอยู่ใกล้ไหมคะ', en: 'Is the temple near?', parts: ['temple', 'be-at', 'near', 'question', 'polite-f'] },
      { who: 'tom', th: 'ไปวัดยังไงครับ', en: 'How do I get to the temple?', parts: ['go', 'temple', 'how', 'polite-m'] }],
    [{ who: 'mali', th: 'เลี้ยวซ้ายค่ะ', en: 'Turn left.', parts: ['turn', 'left', 'polite-f'] },
      { who: 'tom', th: 'ตรงไปแล้วเลี้ยวซ้ายครับ', en: 'Straight on, then turn left.', parts: ['straight', 'already', 'turn', 'left', 'polite-m'] }],
    [{ who: 'mali', th: 'ข้างหน้ามีไฟแดงค่ะ', en: "There's a traffic light ahead.", parts: ['in-front', 'have', 'traffic-light', 'polite-f'] },
      { who: 'tom', th: 'ถึงไฟแดงเลี้ยวขวาครับ', en: 'Turn right at the traffic light.', parts: ['arrive', 'traffic-light', 'turn', 'right', 'polite-m'] }],
    [{ who: 'mali', th: 'ห้องน้ำอยู่ข้างหลังค่ะ', en: 'The toilet is at the back.', parts: ['toilet', 'be-at', 'behind', 'polite-f'] },
      { who: 'tom', th: 'นี่ถนนอะไรครับ', en: 'Which road is this?', parts: ['this', 'road', 'what', 'polite-m'] },
      { who: 'mali', th: 'หลงทางแล้วค่ะ', en: "I'm lost.", parts: ['lost', 'already', 'polite-f'] }],
    [{ who: 'tom', th: 'โรงแรมอยู่ในซอยครับ', en: 'The hotel is in the side street.', parts: ['hotel', 'be-at', 'in', 'soi', 'polite-m'] },
      { who: 'mali', th: 'วัดอยู่ข้างๆ โรงแรมค่ะ', en: 'The temple is next to the hotel.', parts: ['temple', 'be-at', 'next-to', 'hotel', 'polite-f'] },
      { who: 'tom', th: 'ช่วยหน่อยครับ', en: 'Please help me.', parts: ['help', 'softly', 'polite-m'] },
      { who: 'mali', th: 'ช่วยด้วยค่ะ', en: 'Help!', parts: ['help', 'polite-f'] }],
    [{ who: 'tom', th: 'กลับโรงแรมครับ', en: "I'm going back to the hotel.", parts: ['go-back', 'hotel', 'polite-m'] },
      { who: 'mali', th: 'กลับบ้านยังไงคะ', en: 'How do I get home?', parts: ['go-back', 'home', 'how', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'วัดอยู่ใกล้ไหมครับ', en: 'Is the temple near?', parts: ['temple', 'be-at', 'near', 'question', 'polite-m'] },
      { who: 'tom', th: 'วัดอยู่ไกลไหมครับ', en: 'Is the temple far?', parts: ['temple', 'be-at', 'far', 'question', 'polite-m'] },
      { who: 'tom', th: 'บ้านอยู่ไกลไหมครับ', en: 'Is your home far?', parts: ['home', 'be-at', 'far', 'question', 'polite-m'] },
      { who: 'tom', th: 'บ้านอยู่ใกล้วัดครับ', en: 'My home is near the temple.', parts: ['home', 'be-at', 'near', 'temple', 'polite-m'] },
      { who: 'tom', th: 'บ้านอยู่ข้างหลังวัดครับ', en: 'My home is behind the temple.', parts: ['home', 'be-at', 'behind', 'temple', 'polite-m'] },
      { who: 'tom', th: 'วัดอยู่ข้างหลังบ้านครับ', en: 'The temple is behind my home.', parts: ['temple', 'be-at', 'behind', 'home', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'เลี้ยวซ้ายค่ะ', en: 'Turn left.', parts: ['turn', 'left', 'polite-f'] },
      { who: 'mali', th: 'เลี้ยวขวาค่ะ', en: 'Turn right.', parts: ['turn', 'right', 'polite-f'] },
      { who: 'mali', th: 'ถึงไฟแดงเลี้ยวขวาค่ะ', en: 'Turn right at the traffic light.', parts: ['arrive', 'traffic-light', 'turn', 'right', 'polite-f'] },
      { who: 'mali', th: 'ถึงไฟแดงเลี้ยวซ้ายค่ะ', en: 'Turn left at the traffic light.', parts: ['arrive', 'traffic-light', 'turn', 'left', 'polite-f'] },
      { who: 'mali', th: 'ถึงวัดเลี้ยวซ้ายค่ะ', en: 'Turn left at the temple.', parts: ['arrive', 'temple', 'turn', 'left', 'polite-f'] },
      { who: 'mali', th: 'เลี้ยวซ้ายข้างหน้าค่ะ', en: 'Turn left up ahead.', parts: ['turn', 'left', 'in-front', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You are lost and ask a passer-by the way to the temple.
  scene: [
    { th: 'ไปไหนคะ', en: 'Where are you going?', parts: ['go', 'where', 'polite-f'], pose: 'give',
      m: { th: 'ไปวัดครับ หลงทางแล้วครับ', en: "To the temple. I'm lost.", parts: ['go', 'temple', 'polite-m', 'lost', 'already', 'polite-m'], pose: 'fan' },
      f: { th: 'ไปวัดค่ะ หลงทางแล้วค่ะ', en: "To the temple. I'm lost.", parts: ['go', 'temple', 'polite-f', 'lost', 'already', 'polite-f'], pose: 'fan' } },
    { th: 'ตรงไปค่ะ ถึงไฟแดงเลี้ยวซ้ายค่ะ', en: 'Straight on. At the traffic light turn left.', parts: ['straight', 'polite-f', 'arrive', 'traffic-light', 'turn', 'left', 'polite-f'], pose: 'far',
      m: { th: 'เลี้ยวซ้ายใช่ไหมครับ ไกลไหมครับ', en: 'So I turn left? Is it far?', parts: ['turn', 'left', 'yes', 'question', 'polite-m', 'far', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'เลี้ยวซ้ายใช่ไหมคะ ไกลไหมคะ', en: 'So I turn left? Is it far?', parts: ['turn', 'left', 'yes', 'question', 'polite-f', 'far', 'question', 'polite-f'], pose: 'give' } },
    { th: 'ไม่ไกลค่ะ วัดอยู่ข้างๆ ตลาดค่ะ', en: 'Not far. The temple is next to the market.', parts: ['not', 'far', 'polite-f', 'temple', 'be-at', 'next-to', 'market', 'polite-f'], pose: 'far',
      m: { th: 'เข้าใจแล้วครับ ขอบคุณครับ', en: 'I understand. Thank you.', parts: ['understand', 'already', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'เข้าใจแล้วค่ะ ขอบคุณค่ะ', en: 'I understand. Thank you.', parts: ['understand', 'already', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ถึงไฟแดงเลี้ยวซ้ายหรือเลี้ยวขวาครับ', en: 'Left or right at the traffic light?', parts: ['arrive', 'traffic-light', 'turn', 'left', 'or', 'turn', 'right', 'polite-m'], pose: 'give', answer: { th: 'เลี้ยวซ้ายครับ', en: 'Left.', parts: ['turn', 'left', 'polite-m'] } },
        f: { who: 'lek', th: 'ถึงไฟแดงเลี้ยวซ้ายหรือเลี้ยวขวาครับ', en: 'Left or right at the traffic light?', parts: ['arrive', 'traffic-light', 'turn', 'left', 'or', 'turn', 'right', 'polite-m'], pose: 'give', answer: { th: 'เลี้ยวซ้ายค่ะ', en: 'Left.', parts: ['turn', 'left', 'polite-f'] } } },
      { m: { who: 'lek', th: 'วัดอยู่ที่ไหนครับ', en: 'Where is the temple?', parts: ['temple', 'be-at', 'where', 'polite-m'], pose: 'give', answer: { th: 'อยู่ข้างๆ ตลาดครับ', en: 'Next to the market.', parts: ['be-at', 'next-to', 'market', 'polite-m'] } },
        f: { who: 'lek', th: 'วัดอยู่ที่ไหนครับ', en: 'Where is the temple?', parts: ['temple', 'be-at', 'where', 'polite-m'], pose: 'give', answer: { th: 'อยู่ข้างๆ ตลาดค่ะ', en: 'Next to the market.', parts: ['be-at', 'next-to', 'market', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'บ้านคุณอยู่ใกล้อะไรครับ', en: 'What is your home near to?', parts: ['home', 'you', 'be-at', 'near', 'what', 'polite-m'], pose: 'give', answer: { th: 'อยู่ใกล้ตลาดครับ', en: "It's near the market.", parts: ['be-at', 'near', 'market', 'polite-m'] } },
        f: { who: 'lek', th: 'บ้านคุณอยู่ใกล้อะไรครับ', en: 'What is your home near to?', parts: ['home', 'you', 'be-at', 'near', 'what', 'polite-m'], pose: 'give', answer: { th: 'อยู่ใกล้วัดค่ะ', en: "It's near a temple.", parts: ['be-at', 'near', 'temple', 'polite-f'] } } }
    ]
  }
});
