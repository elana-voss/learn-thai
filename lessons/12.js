// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson12',
  topic: 'Food',
  title: 'Not too spicy',
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, cook: { voice: 'f' } },
  place: 'eatery',
  things: [['hotbowl', 62, 356], ['bowl', 338, 356]],
  left: 'tom', right: 'cook', guest: 'nok',
  partner: 'cook',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Sweet, sour and salty are kept apart.
  groups: [
    ['put-in', 'chilli', 'egg'],
    ['sweet', 'banana', 'kilo'],
    ['vegetable', 'sugar', 'less'],
    ['fruit', 'sour', 'full'],
    ['allergic', 'peanut'],
    ['salty', 'morning']
  ],
  flow: [
    [{ who: 'tom', th: 'ไม่ใส่พริกครับ', en: 'No chilli, please.', parts: ['not', 'put-in', 'chilli', 'polite-m'] },
      { who: 'mali', th: 'ใส่ไข่ไหมคะ', en: 'Would you like egg in it?', parts: ['put-in', 'egg', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'กล้วยหวานมากครับ', en: 'The banana is very sweet.', parts: ['banana', 'sweet', 'very', 'polite-m'] },
      { who: 'mali', th: 'อันนี้กิโลละเท่าไหร่คะ', en: 'How much is a kilo of this?', parts: ['this-one', 'kilo', 'how-much', 'polite-f'] }],
    [{ who: 'tom', th: 'เผ็ดน้อยครับ', en: 'Not too spicy, please.', parts: ['spicy', 'less', 'polite-m'] },
      { who: 'mali', th: 'ผัดผักไม่เผ็ดค่ะ', en: 'Stir-fried vegetables, not spicy.', parts: ['stir-fried', 'vegetable', 'not', 'spicy', 'polite-f'] },
      { who: 'tom', th: 'ใส่น้ำตาลนิดหน่อยครับ', en: 'Just a little sugar.', parts: ['put-in', 'sugar', 'a-little', 'polite-m'] }],
    [{ who: 'tom', th: 'ผลไม้เปรี้ยวมากครับ', en: 'The fruit is very sour.', parts: ['fruit', 'sour', 'very', 'polite-m'] },
      { who: 'mali', th: 'อิ่มแล้วค่ะ', en: "I'm full.", parts: ['full', 'already', 'polite-f'] }],
    [{ who: 'mali', th: 'ฉันแพ้ถั่วลิสงค่ะ', en: "I'm allergic to peanuts.", parts: ['i-f', 'allergic', 'peanut', 'polite-f'] },
      { who: 'tom', th: 'แพ้กุ้งไหมครับ', en: 'Are you allergic to shrimp?', parts: ['allergic', 'shrimp', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'เค็มมากค่ะ', en: 'Very salty.', parts: ['salty', 'very', 'polite-f'] },
      { who: 'tom', th: 'ตอนเช้าดื่มกาแฟครับ', en: 'In the morning I drink coffee.', parts: ['morning', 'drink', 'coffee', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'ไม่ใส่ไข่ครับ', en: 'No egg, please.', parts: ['not', 'put-in', 'egg', 'polite-m'] },
      { who: 'tom', th: 'ไม่ใส่ไก่ครับ', en: 'No chicken, please.', parts: ['not', 'put-in', 'chicken', 'polite-m'] },
      { who: 'tom', th: 'ไม่ใส่พริกครับ', en: 'No chilli, please.', parts: ['not', 'put-in', 'chilli', 'polite-m'] },
      { who: 'tom', th: 'ใส่พริกนิดหน่อยครับ', en: 'Just a little chilli.', parts: ['put-in', 'chilli', 'a-little', 'polite-m'] },
      { who: 'tom', th: 'ใส่น้ำตาลนิดหน่อยครับ', en: 'Just a little sugar.', parts: ['put-in', 'sugar', 'a-little', 'polite-m'] },
      { who: 'tom', th: 'ไม่ใส่น้ำตาลครับ', en: 'No sugar, please.', parts: ['not', 'put-in', 'sugar', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ฉันแพ้ถั่วลิสงค่ะ', en: "I'm allergic to peanuts.", parts: ['i-f', 'allergic', 'peanut', 'polite-f'] },
      { who: 'mali', th: 'ฉันแพ้กุ้งค่ะ', en: "I'm allergic to shrimp.", parts: ['i-f', 'allergic', 'shrimp', 'polite-f'] },
      { who: 'mali', th: 'ฉันไม่กินกุ้งค่ะ', en: "I don't eat shrimp.", parts: ['i-f', 'not', 'eat', 'shrimp', 'polite-f'] },
      { who: 'mali', th: 'ฉันไม่กินถั่วลิสงค่ะ', en: "I don't eat peanuts.", parts: ['i-f', 'not', 'eat', 'peanut', 'polite-f'] },
      { who: 'mali', th: 'ไม่ใส่ถั่วลิสงค่ะ', en: 'No peanuts, please.', parts: ['not', 'put-in', 'peanut', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You order noodles, not too spicy. You are allergic to peanuts.
  scene: [
    { th: 'เอาอะไรคะ', en: 'What would you like?', parts: ['take', 'what', 'polite-f'], pose: 'give',
      m: { th: 'เอาก๋วยเตี๋ยวไก่ครับ เผ็ดน้อยครับ', en: 'Chicken noodles, please. Not too spicy.', parts: ['take', 'noodles', 'chicken', 'polite-m', 'spicy', 'less', 'polite-m'], pose: 'self' },
      f: { th: 'เอาก๋วยเตี๋ยวไก่ค่ะ เผ็ดน้อยค่ะ', en: 'Chicken noodles, please. Not too spicy.', parts: ['take', 'noodles', 'chicken', 'polite-f', 'spicy', 'less', 'polite-f'], pose: 'self' } },
    { th: 'ใส่ไข่ไหมคะ', en: 'Would you like egg in it?', parts: ['put-in', 'egg', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ใส่ครับ แต่ไม่ใส่ถั่วลิสงครับ ผมแพ้ครับ', en: "Yes. But no peanuts, please. I'm allergic.", parts: ['put-in', 'polite-m', 'but', 'not', 'put-in', 'peanut', 'polite-m', 'i-m', 'allergic', 'polite-m'], pose: 'fan' },
      f: { th: 'ใส่ค่ะ แต่ไม่ใส่ถั่วลิสงค่ะ ฉันแพ้ค่ะ', en: "Yes. But no peanuts, please. I'm allergic.", parts: ['put-in', 'polite-f', 'but', 'not', 'put-in', 'peanut', 'polite-f', 'i-f', 'allergic', 'polite-f'], pose: 'fan' } },
    { th: 'อร่อยไหมคะ', en: 'Is it delicious?', parts: ['delicious', 'question', 'polite-f'], pose: 'thumb',
      m: { th: 'อร่อยมากครับ อิ่มแล้วครับ', en: "Very delicious. I'm full.", parts: ['delicious', 'very', 'polite-m', 'full', 'already', 'polite-m'], pose: 'heart' },
      f: { th: 'อร่อยมากค่ะ อิ่มแล้วค่ะ', en: "Very delicious. I'm full.", parts: ['delicious', 'very', 'polite-f', 'full', 'already', 'polite-f'], pose: 'heart' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมแพ้อะไรคะ', en: 'What are you allergic to, Tom?', parts: ['tom', 'allergic', 'what', 'polite-f'], pose: 'give', answer: { th: 'แพ้ถั่วลิสงครับ', en: 'Peanuts.', parts: ['allergic', 'peanut', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิแพ้อะไรคะ', en: 'What are you allergic to, Mali?', parts: ['mali', 'allergic', 'what', 'polite-f'], pose: 'give', answer: { th: 'แพ้ถั่วลิสงค่ะ', en: 'Peanuts.', parts: ['allergic', 'peanut', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมกินถั่วลิสงได้ไหมคะ', en: 'Can you eat peanuts, Tom?', parts: ['tom', 'eat', 'peanut', 'can', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ได้ครับ', en: "No, I can't.", parts: ['not', 'can', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิกินถั่วลิสงได้ไหมคะ', en: 'Can you eat peanuts, Mali?', parts: ['mali', 'eat', 'peanut', 'can', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ได้ค่ะ', en: "No, I can't.", parts: ['not', 'can', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'ตอนเช้าคุณกินอะไรคะ', en: 'What do you eat in the morning?', parts: ['morning', 'you', 'eat', 'what', 'polite-f'], pose: 'give', answer: { th: 'กินกล้วยกับไข่ครับ', en: 'Bananas and eggs.', parts: ['eat', 'banana', 'and', 'egg', 'polite-m'] } },
        f: { who: 'nok', th: 'ตอนเช้าคุณกินอะไรคะ', en: 'What do you eat in the morning?', parts: ['morning', 'you', 'eat', 'what', 'polite-f'], pose: 'give', answer: { th: 'กินผลไม้ค่ะ', en: 'Fruit.', parts: ['eat', 'fruit', 'polite-f'] } } }
    ]
  }
});
