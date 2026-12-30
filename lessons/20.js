// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson20',
  topic: 'Everyday life',
  title: 'An ordinary day',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'home',
  things: [['cup', 200, 356]],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Noon and midnight are kept apart.
  groups: [
    ['wake-up', 'shower', 'then'],
    ['every', 'read', 'late'],
    ['cook', 'finished', 'sometimes'],
    ['noon', 'rest', 'before'],
    ['evening', 'wash', 'sleep'],
    ['midnight', 'early-hour']
  ],
  flow: [
    [{ who: 'tom', th: 'ตื่นหกโมงครับ', en: 'I get up at six.', parts: ['wake-up', 'six', 'oclock', 'polite-m'] },
      { who: 'mali', th: 'อาบน้ำแล้วก็กินข้าวค่ะ', en: 'I take a shower and then I eat.', parts: ['shower', 'then', 'eat', 'rice', 'polite-f'] }],
    [{ who: 'tom', th: 'ดื่มกาแฟทุกวันครับ', en: 'I drink coffee every day.', parts: ['drink', 'coffee', 'every', 'day', 'polite-m'] },
      { who: 'mali', th: 'อ่านเมนูได้ไหมคะ', en: 'Can you read the menu?', parts: ['read', 'menu', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'วันนี้ตื่นสายครับ', en: 'I got up late today.', parts: ['today', 'wake-up', 'late', 'polite-m'] }],
    [{ who: 'mali', th: 'ทำอาหารเสร็จหรือยังคะ', en: 'Have you finished cooking?', parts: ['cook', 'finished', 'yet', 'polite-f'] },
      { who: 'tom', th: 'ยังไม่เสร็จครับ', en: 'Not finished yet.', parts: ['not-yet', 'not', 'finished', 'polite-m'] },
      { who: 'mali', th: 'บางครั้งไปตลาดค่ะ', en: 'Sometimes I go to the market.', parts: ['sometimes', 'go', 'market', 'polite-f'] }],
    [{ who: 'tom', th: 'พักเที่ยงหนึ่งชั่วโมงครับ', en: "I have an hour's lunch break.", parts: ['rest', 'noon', 'one', 'hour', 'polite-m'] },
      { who: 'mali', th: 'กินข้าวก่อนนะคะ', en: 'Eat first, okay?', parts: ['eat', 'rice', 'before', 'na', 'polite-f'] }],
    [{ who: 'tom', th: 'ตอนเย็นซักผ้าครับ', en: 'I wash my clothes in the evening.', parts: ['evening', 'wash', 'polite-m'] },
      { who: 'mali', th: 'นอนกี่โมงคะ', en: 'What time do you go to bed?', parts: ['sleep', 'how-many', 'oclock', 'polite-f'] }],
    [{ who: 'tom', th: 'ร้านปิดเที่ยงคืนครับ', en: 'The shop closes at midnight.', parts: ['shop', 'close', 'midnight', 'polite-m'] },
      { who: 'mali', th: 'ตื่นตีห้าค่ะ', en: 'I get up at five in the morning.', parts: ['wake-up', 'early-hour', 'five', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'ทำอาหารทุกวันครับ', en: 'I cook every day.', parts: ['cook', 'every', 'day', 'polite-m'] },
      { who: 'tom', th: 'ซักผ้าทุกวันครับ', en: 'I wash my clothes every day.', parts: ['wash', 'every', 'day', 'polite-m'] },
      { who: 'tom', th: 'ซักผ้าตอนเย็นครับ', en: 'I wash my clothes in the evening.', parts: ['wash', 'evening', 'polite-m'] },
      { who: 'tom', th: 'ทำอาหารตอนเย็นครับ', en: 'I cook in the evening.', parts: ['cook', 'evening', 'polite-m'] },
      { who: 'tom', th: 'บางครั้งทำอาหารตอนเย็นครับ', en: 'Sometimes I cook in the evening.', parts: ['sometimes', 'cook', 'evening', 'polite-m'] },
      { who: 'tom', th: 'บางครั้งซักผ้าตอนเย็นครับ', en: 'Sometimes I wash my clothes in the evening.', parts: ['sometimes', 'wash', 'evening', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'อาบน้ำแล้วก็กินข้าวค่ะ', en: 'I take a shower and then I eat.', parts: ['shower', 'then', 'eat', 'rice', 'polite-f'] },
      { who: 'mali', th: 'อาบน้ำก่อนกินข้าวค่ะ', en: 'I take a shower before I eat.', parts: ['shower', 'before', 'eat', 'rice', 'polite-f'] },
      { who: 'mali', th: 'กินข้าวก่อนอาบน้ำค่ะ', en: 'I eat before I take a shower.', parts: ['eat', 'rice', 'before', 'shower', 'polite-f'] },
      { who: 'mali', th: 'กินข้าวก่อนนอนค่ะ', en: 'I eat before I go to sleep.', parts: ['eat', 'rice', 'before', 'sleep', 'polite-f'] },
      { who: 'mali', th: 'ซักผ้าก่อนนอนค่ะ', en: 'I wash my clothes before I go to sleep.', parts: ['wash', 'before', 'sleep', 'polite-f'] },
      { who: 'mali', th: 'ซักผ้าแล้วก็นอนค่ะ', en: 'I wash my clothes and then I go to sleep.', parts: ['wash', 'then', 'sleep', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Nok wants to go to the market with you, but she gets up very early.
  scene: [
    { th: 'พรุ่งนี้ไปตลาดกันไหมคะ', en: 'Shall we go to the market tomorrow?', parts: ['tomorrow', 'go', 'market', 'each-other', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ได้ครับ คุณตื่นกี่โมงครับ', en: 'All right. What time do you get up?', parts: ['can', 'polite-m', 'you', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give' },
      f: { th: 'ได้ค่ะ คุณตื่นกี่โมงคะ', en: 'All right. What time do you get up?', parts: ['can', 'polite-f', 'you', 'wake-up', 'how-many', 'oclock', 'polite-f'], pose: 'give' } },
    { th: 'ตื่นตีห้าค่ะ ทุกวันค่ะ', en: 'At five. Every day.', parts: ['wake-up', 'early-hour', 'five', 'polite-f', 'every', 'day', 'polite-f'], pose: 'thumb',
      m: { th: 'ขอโทษครับ ผมตื่นสายทุกวันครับ', en: 'Sorry. I get up late every day.', parts: ['sorry', 'polite-m', 'i-m', 'wake-up', 'late', 'every', 'day', 'polite-m'], pose: 'fan' },
      f: { th: 'ขอโทษค่ะ ฉันตื่นสายทุกวันค่ะ', en: 'Sorry. I get up late every day.', parts: ['sorry', 'polite-f', 'i-f', 'wake-up', 'late', 'every', 'day', 'polite-f'], pose: 'fan' } },
    { th: 'ตื่นแปดโมงได้ไหมคะ', en: 'Can you get up at eight?', parts: ['wake-up', 'eight', 'oclock', 'can', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ได้ครับ อาบน้ำแล้วก็ไปกันครับ', en: "Yes. I'll take a shower and then we'll go.", parts: ['can', 'polite-m', 'shower', 'then', 'go', 'each-other', 'polite-m'], pose: 'thumb' },
      f: { th: 'ได้ค่ะ อาบน้ำแล้วก็ไปกันค่ะ', en: "Yes. I'll take a shower and then we'll go.", parts: ['can', 'polite-f', 'shower', 'then', 'go', 'each-other', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'นกตื่นกี่โมงครับ', en: 'What time does Nok get up?', parts: ['nok', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'ตีห้าครับ', en: 'At five.', parts: ['early-hour', 'five', 'polite-m'] } },
        f: { who: 'lek', th: 'นกตื่นกี่โมงครับ', en: 'What time does Nok get up?', parts: ['nok', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'ตีห้าค่ะ', en: 'At five.', parts: ['early-hour', 'five', 'polite-f'] } } },
      { m: { who: 'lek', th: 'พรุ่งนี้ทอมไปไหนครับ', en: 'Where are you going tomorrow, Tom?', parts: ['tomorrow', 'tom', 'go', 'where', 'polite-m'], pose: 'give', answer: { th: 'ไปตลาดครับ', en: 'To the market.', parts: ['go', 'market', 'polite-m'] } },
        f: { who: 'lek', th: 'พรุ่งนี้มะลิไปไหนครับ', en: 'Where are you going tomorrow, Mali?', parts: ['tomorrow', 'mali', 'go', 'where', 'polite-m'], pose: 'give', answer: { th: 'ไปตลาดค่ะ', en: 'To the market.', parts: ['go', 'market', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'วันนี้คุณตื่นกี่โมงครับ', en: 'What time did you get up today?', parts: ['today', 'you', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'หกโมงครับ', en: 'At six.', parts: ['six', 'oclock', 'polite-m'] } },
        f: { who: 'lek', th: 'วันนี้คุณตื่นกี่โมงครับ', en: 'What time did you get up today?', parts: ['today', 'you', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'แปดโมงค่ะ', en: 'At eight.', parts: ['eight', 'oclock', 'polite-f'] } } }
    ]
  }
});
