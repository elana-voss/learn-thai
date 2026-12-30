// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson18',
  topic: 'Everyday life',
  title: 'Street food',
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, cook: { voice: 'f' } },
  place: 'street',
  things: [],
  left: 'tom', right: 'cook', guest: 'nok',
  partner: 'cook',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Mango and lime, coconut and mango are kept apart.
  groups: [
    ['papaya-salad', 'sticky-rice', 'bag-unit'],
    ['taste', 'curry', 'mango'],
    ['lime', 'fish-sauce', 'boil'],
    ['skewer', 'milk', 'bread'],
    ['coconut', 'spoon'],
    ['juice', 'fork']
  ],
  flow: [
    [{ who: 'tom', th: 'ส้มตำใส่ถั่วลิสงไหมครับ', en: 'Are there peanuts in the papaya salad?', parts: ['papaya-salad', 'put-in', 'peanut', 'question', 'polite-m'] },
      { who: 'mali', th: 'เอาข้าวเหนียวสองถุงค่ะ', en: 'Two bags of sticky rice, please.', parts: ['take', 'sticky-rice', 'two', 'bag-unit', 'polite-f'] }],
    [{ who: 'tom', th: 'ชิมได้ไหมครับ', en: 'Can I taste it?', parts: ['taste', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'แกงไก่เผ็ดไหมคะ', en: 'Is the chicken curry spicy?', parts: ['curry', 'chicken', 'spicy', 'question', 'polite-f'] },
      { who: 'tom', th: 'ข้าวเหนียวมะม่วงหวานมากครับ', en: 'The mango sticky rice is very sweet.', parts: ['sticky-rice', 'mango', 'sweet', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'ใส่มะนาวนิดหน่อยค่ะ', en: 'A little lime, please.', parts: ['put-in', 'lime', 'a-little', 'polite-f'] },
      { who: 'tom', th: 'น้ำปลาเค็มมากครับ', en: 'Fish sauce is very salty.', parts: ['fish-sauce', 'salty', 'very', 'polite-m'] },
      { who: 'mali', th: 'เอาไข่ต้มค่ะ', en: 'A boiled egg, please.', parts: ['take', 'egg', 'boil', 'polite-f'] }],
    [{ who: 'tom', th: 'หมูย่างห้าไม้ครับ', en: 'Five sticks of grilled pork.', parts: ['pork', 'grilled', 'five', 'skewer', 'polite-m'] },
      { who: 'mali', th: 'กาแฟใส่นมไหมคะ', en: 'Would you like milk in your coffee?', parts: ['coffee', 'put-in', 'milk', 'question', 'polite-f'] },
      { who: 'tom', th: 'ตอนเช้ากินขนมปังครับ', en: 'In the morning I eat bread.', parts: ['morning', 'eat', 'bread', 'polite-m'] }],
    [{ who: 'mali', th: 'น้ำมะพร้าวอร่อยมากค่ะ', en: 'The coconut water is delicious.', parts: ['water', 'coconut', 'delicious', 'very', 'polite-f'] },
      { who: 'tom', th: 'ขอช้อนหน่อยครับ', en: 'May I have a spoon, please?', parts: ['ask-for', 'spoon', 'softly', 'polite-m'] }],
    [{ who: 'mali', th: 'น้ำผลไม้ใส่น้ำแข็งไหมคะ', en: 'Would you like ice in the juice?', parts: ['juice', 'put-in', 'ice', 'question', 'polite-f'] },
      { who: 'tom', th: 'ไม่ใช้ส้อมครับ', en: "I don't use a fork.", parts: ['not', 'use', 'fork', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'เอาน้ำมะม่วงครับ', en: 'Mango juice, please.', parts: ['take', 'water', 'mango', 'polite-m'] },
      { who: 'tom', th: 'เอาน้ำมะพร้าวครับ', en: 'Coconut water, please.', parts: ['take', 'water', 'coconut', 'polite-m'] },
      { who: 'tom', th: 'น้ำมะพร้าวหวานไหมครับ', en: 'Is the coconut water sweet?', parts: ['water', 'coconut', 'sweet', 'question', 'polite-m'] },
      { who: 'tom', th: 'น้ำมะนาวหวานไหมครับ', en: 'Is the lime juice sweet?', parts: ['water', 'lime', 'sweet', 'question', 'polite-m'] },
      { who: 'tom', th: 'น้ำมะม่วงหวานไหมครับ', en: 'Is the mango juice sweet?', parts: ['water', 'mango', 'sweet', 'question', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ชิมแกงได้ไหมคะ', en: 'Can I taste the curry?', parts: ['taste', 'curry', 'can', 'question', 'polite-f'] },
      { who: 'mali', th: 'ชิมส้มตำได้ไหมคะ', en: 'Can I taste the papaya salad?', parts: ['taste', 'papaya-salad', 'can', 'question', 'polite-f'] },
      { who: 'mali', th: 'ส้มตำเผ็ดไหมคะ', en: 'Is the papaya salad spicy?', parts: ['papaya-salad', 'spicy', 'question', 'polite-f'] },
      { who: 'mali', th: 'แกงเผ็ดไหมคะ', en: 'Is the curry spicy?', parts: ['curry', 'spicy', 'question', 'polite-f'] },
      { who: 'mali', th: 'แกงไม่เผ็ดค่ะ', en: "The curry isn't spicy.", parts: ['curry', 'not', 'spicy', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // At a food stall you order papaya salad and sticky rice to take away.
  scene: [
    { th: 'เอาอะไรคะ', en: 'What would you like?', parts: ['take', 'what', 'polite-f'], pose: 'give',
      m: { th: 'เอาส้มตำครับ ข้าวเหนียวสองถุงครับ', en: 'Papaya salad, please. And two bags of sticky rice.', parts: ['take', 'papaya-salad', 'polite-m', 'sticky-rice', 'two', 'bag-unit', 'polite-m'], pose: 'give' },
      f: { th: 'เอาส้มตำค่ะ ข้าวเหนียวสองถุงค่ะ', en: 'Papaya salad, please. And two bags of sticky rice.', parts: ['take', 'papaya-salad', 'polite-f', 'sticky-rice', 'two', 'bag-unit', 'polite-f'], pose: 'give' } },
    { th: 'เอาเผ็ดไหมคะ', en: 'Would you like it spicy?', parts: ['take', 'spicy', 'question', 'polite-f'], pose: 'give',
      m: { th: 'เผ็ดนิดหน่อยครับ ไม่ใส่น้ำปลาครับ', en: 'A little spicy. No fish sauce, please.', parts: ['spicy', 'a-little', 'polite-m', 'not', 'put-in', 'fish-sauce', 'polite-m'], pose: 'fan' },
      f: { th: 'เผ็ดนิดหน่อยค่ะ ไม่ใส่น้ำปลาค่ะ', en: 'A little spicy. No fish sauce, please.', parts: ['spicy', 'a-little', 'polite-f', 'not', 'put-in', 'fish-sauce', 'polite-f'], pose: 'fan' } },
    { th: 'ห่อกลับบ้านไหมคะ', en: 'Shall I wrap it to take home?', parts: ['takeaway', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ช่วยห่อกลับบ้านหน่อยครับ ทั้งหมดเท่าไหร่ครับ', en: 'Please wrap it for me. How much is it altogether?', parts: ['help', 'takeaway', 'softly', 'polite-m', 'total', 'how-much', 'polite-m'], pose: 'give' },
      f: { th: 'ช่วยห่อกลับบ้านหน่อยค่ะ ทั้งหมดเท่าไหร่คะ', en: 'Please wrap it for me. How much is it altogether?', parts: ['help', 'takeaway', 'softly', 'polite-f', 'total', 'how-much', 'polite-f'], pose: 'give' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมเอาข้าวเหนียวกี่ถุงคะ', en: 'How many bags of sticky rice are you taking, Tom?', parts: ['tom', 'take', 'sticky-rice', 'how-many', 'bag-unit', 'polite-f'], pose: 'give', answer: { th: 'สองถุงครับ', en: 'Two bags.', parts: ['two', 'bag-unit', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิเอาข้าวเหนียวกี่ถุงคะ', en: 'How many bags of sticky rice are you taking, Mali?', parts: ['mali', 'take', 'sticky-rice', 'how-many', 'bag-unit', 'polite-f'], pose: 'give', answer: { th: 'สองถุงค่ะ', en: 'Two bags.', parts: ['two', 'bag-unit', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมใส่น้ำปลาไหมคะ', en: 'Do you take fish sauce, Tom?', parts: ['tom', 'put-in', 'fish-sauce', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ใส่ครับ', en: "No, I don't.", parts: ['not', 'put-in', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิใส่น้ำปลาไหมคะ', en: 'Do you take fish sauce, Mali?', parts: ['mali', 'put-in', 'fish-sauce', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ใส่ค่ะ', en: "No, I don't.", parts: ['not', 'put-in', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณชอบส้มตำไหมคะ', en: 'Do you like papaya salad?', parts: ['you', 'like', 'papaya-salad', 'question', 'polite-f'], pose: 'give', answer: { th: 'ชอบมากครับ', en: 'Yes, very much.', parts: ['like', 'very', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณชอบส้มตำไหมคะ', en: 'Do you like papaya salad?', parts: ['you', 'like', 'papaya-salad', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ชอบค่ะ', en: "No, I don't.", parts: ['not', 'like', 'polite-f'] } } }
    ]
  }
});
