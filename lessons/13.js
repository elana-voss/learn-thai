// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson13',
  topic: 'Ordering',
  title: 'At the restaurant',
  cast: { tom: { voice: 'm' }, waiter: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'eatery',
  things: [['bottle', 62, 352, .8], ['beer', 338, 356]],
  left: 'tom', right: 'waiter', guest: 'nok',
  partner: 'waiter',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Hot and cold are kept apart.
  groups: [
    ['restaurant', 'menu', 'order'],
    ['tea', 'cold', 'ice'],
    ['beer', 'more', 'plate'],
    ['wait', 'run-out', 'vegetarian'],
    ['hot', 'recommend', 'enough'],
    ['bill', 'takeaway']
  ],
  flow: [
    [{ who: 'tom', th: 'ร้านอาหารอยู่ที่ไหนครับ', en: 'Where is the restaurant?', parts: ['restaurant', 'be-at', 'where', 'polite-m'] },
      { who: 'mali', th: 'ขอเมนูค่ะ', en: 'May I have the menu?', parts: ['ask-for', 'menu', 'polite-f'] },
      { who: 'tom', th: 'สั่งแล้วครับ', en: "I've ordered.", parts: ['order', 'already', 'polite-m'] }],
    [{ who: 'mali', th: 'ชาเย็นหวานมากค่ะ', en: 'The Thai iced tea is very sweet.', parts: ['tea', 'cold', 'sweet', 'very', 'polite-f'] },
      { who: 'tom', th: 'ขอน้ำแข็งนิดหน่อยครับ', en: 'A little ice, please.', parts: ['ask-for', 'ice', 'a-little', 'polite-m'] }],
    [{ who: 'mali', th: 'เอาเบียร์สองขวดค่ะ', en: 'Two bottles of beer, please.', parts: ['take', 'beer', 'two', 'bottle', 'polite-f'] },
      { who: 'tom', th: 'ขออีกหนึ่งจานครับ', en: 'One more plate, please.', parts: ['ask-for', 'more', 'one', 'plate', 'polite-m'] }],
    [{ who: 'mali', th: 'รอกี่นาทีคะ', en: 'How many minutes is the wait?', parts: ['wait', 'how-many', 'minute', 'polite-f'] },
      { who: 'tom', th: 'ปลาหมดแล้วครับ', en: 'The fish has run out.', parts: ['fish', 'run-out', 'already', 'polite-m'] },
      { who: 'mali', th: 'มีอาหารมังสวิรัติไหมคะ', en: 'Do you have vegetarian food?', parts: ['have', 'food', 'vegetarian', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'กาแฟร้อนหนึ่งแก้วครับ', en: 'One hot coffee.', parts: ['coffee', 'hot', 'one', 'glass', 'polite-m'] },
      { who: 'mali', th: 'มีอะไรแนะนำไหมคะ', en: 'What do you recommend?', parts: ['have', 'what', 'recommend', 'question', 'polite-f'] },
      { who: 'tom', th: 'พอแล้วครับ', en: "That's enough.", parts: ['enough', 'already', 'polite-m'] }],
    [{ who: 'mali', th: 'ห่อกลับบ้านได้ไหมคะ', en: 'Can you wrap it to take home?', parts: ['takeaway', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'เช็คบิลครับ', en: 'The bill, please.', parts: ['bill', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'เอาเบียร์หนึ่งขวดครับ', en: 'One bottle of beer, please.', parts: ['take', 'beer', 'one', 'bottle', 'polite-m'] },
      { who: 'tom', th: 'เอาเบียร์สองขวดครับ', en: 'Two bottles of beer, please.', parts: ['take', 'beer', 'two', 'bottle', 'polite-m'] },
      { who: 'tom', th: 'เอาอีกสองขวดครับ', en: 'Two more bottles, please.', parts: ['take', 'more', 'two', 'bottle', 'polite-m'] },
      { who: 'tom', th: 'เอาอีกสองจานครับ', en: 'Two more plates, please.', parts: ['take', 'more', 'two', 'plate', 'polite-m'] },
      { who: 'tom', th: 'เอาอีกหนึ่งจานครับ', en: 'One more plate, please.', parts: ['take', 'more', 'one', 'plate', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ชาหมดแล้วค่ะ', en: 'The tea has run out.', parts: ['tea', 'run-out', 'already', 'polite-f'] },
      { who: 'mali', th: 'กาแฟหมดแล้วค่ะ', en: 'The coffee has run out.', parts: ['coffee', 'run-out', 'already', 'polite-f'] },
      { who: 'mali', th: 'กาแฟเย็นหมดแล้วค่ะ', en: 'The iced coffee has run out.', parts: ['coffee', 'cold', 'run-out', 'already', 'polite-f'] },
      { who: 'mali', th: 'มีกาแฟเย็นไหมคะ', en: 'Do you have iced coffee?', parts: ['have', 'coffee', 'cold', 'question', 'polite-f'] },
      { who: 'mali', th: 'มีชาเย็นไหมคะ', en: 'Do you have Thai iced tea?', parts: ['have', 'tea', 'cold', 'question', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You have been waiting a long time for your food. The fish has run out.
  scene: [
    { th: 'สั่งหรือยังครับ', en: 'Have you ordered yet?', parts: ['order', 'yet', 'polite-m'], pose: 'give',
      m: { th: 'สั่งแล้วครับ รอนานแล้วครับ', en: "Yes. I've been waiting a long time.", parts: ['order', 'already', 'polite-m', 'wait', 'long-time', 'already', 'polite-m'], pose: 'fan' },
      f: { th: 'สั่งแล้วค่ะ รอนานแล้วค่ะ', en: "Yes. I've been waiting a long time.", parts: ['order', 'already', 'polite-f', 'wait', 'long-time', 'already', 'polite-f'], pose: 'fan' } },
    { th: 'ขอโทษครับ ปลาหมดแล้วครับ', en: 'Sorry. The fish has run out.', parts: ['sorry', 'polite-m', 'fish', 'run-out', 'already', 'polite-m'], pose: 'wai',
      m: { th: 'เอาไก่ครับ ขอเบียร์อีกหนึ่งขวดครับ', en: 'Then chicken. And one more bottle of beer, please.', parts: ['take', 'chicken', 'polite-m', 'ask-for', 'beer', 'more', 'one', 'bottle', 'polite-m'], pose: 'self' },
      f: { th: 'เอาไก่ค่ะ ขอเบียร์อีกหนึ่งขวดค่ะ', en: 'Then chicken. And one more bottle of beer, please.', parts: ['take', 'chicken', 'polite-f', 'ask-for', 'beer', 'more', 'one', 'bottle', 'polite-f'], pose: 'self' } },
    { th: 'เอาอะไรอีกไหมครับ', en: 'Would you like anything else?', parts: ['take', 'what', 'more', 'question', 'polite-m'], pose: 'give',
      m: { th: 'พอแล้วครับ ขอบคุณครับ', en: "That's enough, thank you.", parts: ['enough', 'already', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'พอแล้วค่ะ ขอบคุณค่ะ', en: "That's enough, thank you.", parts: ['enough', 'already', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'มีปลาไหมคะ', en: 'Is there any fish?', parts: ['have', 'fish', 'question', 'polite-f'], pose: 'give', answer: { th: 'หมดแล้วครับ', en: 'No, it has run out.', parts: ['run-out', 'already', 'polite-m'] } },
        f: { who: 'nok', th: 'มีปลาไหมคะ', en: 'Is there any fish?', parts: ['have', 'fish', 'question', 'polite-f'], pose: 'give', answer: { th: 'หมดแล้วค่ะ', en: 'No, it has run out.', parts: ['run-out', 'already', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมเอาอะไรคะ', en: 'What would you like, Tom?', parts: ['tom', 'take', 'what', 'polite-f'], pose: 'give', answer: { th: 'เอาไก่กับเบียร์ครับ', en: 'Chicken and beer.', parts: ['take', 'chicken', 'and', 'beer', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิเอาอะไรคะ', en: 'What would you like, Mali?', parts: ['mali', 'take', 'what', 'polite-f'], pose: 'give', answer: { th: 'เอาไก่กับเบียร์ค่ะ', en: 'Chicken and beer.', parts: ['take', 'chicken', 'and', 'beer', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณชอบดื่มชาหรือกาแฟคะ', en: 'Do you prefer tea or coffee?', parts: ['you', 'like', 'drink', 'tea', 'or', 'coffee', 'polite-f'], pose: 'give', answer: { th: 'ชอบดื่มกาแฟครับ', en: 'Coffee.', parts: ['like', 'drink', 'coffee', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณชอบดื่มชาหรือกาแฟคะ', en: 'Do you prefer tea or coffee?', parts: ['you', 'like', 'drink', 'tea', 'or', 'coffee', 'polite-f'], pose: 'give', answer: { th: 'ชอบดื่มชาค่ะ', en: 'Tea.', parts: ['like', 'drink', 'tea', 'polite-f'] } } }
    ]
  }
});
