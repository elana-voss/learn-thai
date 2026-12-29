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
  // Before and after, noon and midnight are kept apart.
  groups: [
    ['wake-up', 'shower', 'then'],
    ['every', 'read', 'late'],
    ['cook', 'finished', 'sometimes'],
    ['noon', 'rest', 'before'],
    ['evening', 'wash', 'sleep'],
    ['after', 'midnight', 'early-hour']
  ],
  flow: [
    [{ who: 'tom', th: 'ตื่นหกโมงครับ', en: 'I get up at six.', parts: ['wake-up', 'six', 'oclock', 'polite-m'] },
      { who: 'mali', th: 'อาบน้ำแล้วก็กินข้าวค่ะ', en: 'I take a shower and then I eat.', parts: ['shower', 'then', 'eat', 'rice', 'polite-f'] }],
    [{ who: 'tom', th: 'ดื่มกาแฟทุกวันครับ', en: 'I drink coffee every day.', parts: ['drink', 'coffee', 'every', 'day', 'polite-m'] },
      { who: 'mali', th: 'วันนี้ตื่นสายค่ะ', en: 'I got up late today.', parts: ['today', 'wake-up', 'late', 'polite-f'] },
      { who: 'tom', th: 'อ่านอะไรครับ', en: 'What are you reading?', parts: ['read', 'what', 'polite-m'] }],
    [{ who: 'mali', th: 'ทำอาหารเสร็จแล้วค่ะ', en: "I've finished cooking.", parts: ['cook', 'finished', 'already', 'polite-f'] },
      { who: 'tom', th: 'บางครั้งทำอาหารครับ', en: 'Sometimes I cook.', parts: ['sometimes', 'cook', 'polite-m'] }],
    [{ who: 'mali', th: 'เที่ยงแล้วค่ะ', en: "It's noon now.", parts: ['noon', 'already', 'polite-f'] },
      { who: 'tom', th: 'พักก่อนครับ', en: 'Take a rest first.', parts: ['rest', 'before', 'polite-m'] },
      { who: 'mali', th: 'กินข้าวก่อนไปค่ะ', en: 'Eat before you go.', parts: ['eat', 'rice', 'before', 'go', 'polite-f'] }],
    [{ who: 'tom', th: 'ตอนเย็นซักผ้าครับ', en: 'I wash my clothes in the evening.', parts: ['evening', 'wash', 'polite-m'] },
      { who: 'mali', th: 'นอนกี่โมงคะ', en: 'What time do you go to bed?', parts: ['sleep', 'how-many', 'oclock', 'polite-f'] }],
    [{ who: 'tom', th: 'นอนเที่ยงคืนครับ', en: 'I go to bed at midnight.', parts: ['sleep', 'midnight', 'polite-m'] },
      { who: 'mali', th: 'ตื่นตีห้าค่ะ', en: 'I get up at five in the morning.', parts: ['wake-up', 'early-hour', 'five', 'polite-f'] },
      { who: 'tom', th: 'หลังจากอาบน้ำทำอะไรครับ', en: 'What do you do after your shower?', parts: ['after', 'shower', 'do', 'what', 'polite-m'] }]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Nok asks about your day: when you get up, what you do, when you go to bed.
  scene: [
    { th: 'ทุกวันคุณตื่นกี่โมงคะ', en: 'What time do you get up every day?', parts: ['every', 'day', 'you', 'wake-up', 'how-many', 'oclock', 'polite-f'], pose: 'give',
      m: { th: 'ตื่นเจ็ดโมงครับ อาบน้ำแล้วก็ดื่มกาแฟครับ', en: 'At seven. I take a shower and then I drink coffee.', parts: ['wake-up', 'seven', 'oclock', 'polite-m', 'shower', 'then', 'drink', 'coffee', 'polite-m'], pose: 'self' },
      f: { th: 'ตื่นเจ็ดโมงค่ะ อาบน้ำแล้วก็ดื่มกาแฟค่ะ', en: 'At seven. I take a shower and then I drink coffee.', parts: ['wake-up', 'seven', 'oclock', 'polite-f', 'shower', 'then', 'drink', 'coffee', 'polite-f'], pose: 'self' } },
    { th: 'ตอนเย็นทำอะไรคะ', en: 'What do you do in the evening?', parts: ['evening', 'do', 'what', 'polite-f'], pose: 'give',
      m: { th: 'บางครั้งทำอาหารครับ บางครั้งไปกินข้าวกับเพื่อนครับ', en: 'Sometimes I cook. Sometimes I go out to eat with a friend.', parts: ['sometimes', 'cook', 'polite-m', 'sometimes', 'go', 'eat', 'rice', 'and', 'friend', 'polite-m'], pose: 'give' },
      f: { th: 'บางครั้งทำอาหารค่ะ บางครั้งไปกินข้าวกับเพื่อนค่ะ', en: 'Sometimes I cook. Sometimes I go out to eat with a friend.', parts: ['sometimes', 'cook', 'polite-f', 'sometimes', 'go', 'eat', 'rice', 'and', 'friend', 'polite-f'], pose: 'give' } },
    { th: 'นอนกี่โมงคะ', en: 'What time do you go to bed?', parts: ['sleep', 'how-many', 'oclock', 'polite-f'], pose: 'give',
      m: { th: 'นอนเที่ยงคืนครับ พรุ่งนี้ตื่นสายครับ', en: "At midnight. Tomorrow I'll get up late.", parts: ['sleep', 'midnight', 'polite-m', 'tomorrow', 'wake-up', 'late', 'polite-m'], pose: 'fan' },
      f: { th: 'นอนเที่ยงคืนค่ะ พรุ่งนี้ตื่นสายค่ะ', en: "At midnight. Tomorrow I'll get up late.", parts: ['sleep', 'midnight', 'polite-f', 'tomorrow', 'wake-up', 'late', 'polite-f'], pose: 'fan' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ทอมตื่นกี่โมงครับ', en: 'What time do you get up, Tom?', parts: ['tom', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'เจ็ดโมงครับ', en: 'At seven.', parts: ['seven', 'oclock', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิตื่นกี่โมงครับ', en: 'What time do you get up, Mali?', parts: ['mali', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'เจ็ดโมงค่ะ', en: 'At seven.', parts: ['seven', 'oclock', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมนอนกี่โมงครับ', en: 'What time do you go to bed, Tom?', parts: ['tom', 'sleep', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'เที่ยงคืนครับ', en: 'At midnight.', parts: ['midnight', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลินอนกี่โมงครับ', en: 'What time do you go to bed, Mali?', parts: ['mali', 'sleep', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'เที่ยงคืนค่ะ', en: 'At midnight.', parts: ['midnight', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'วันนี้คุณตื่นกี่โมงครับ', en: 'What time did you get up today?', parts: ['today', 'you', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'หกโมงครับ', en: 'At six.', parts: ['six', 'oclock', 'polite-m'] } },
        f: { who: 'lek', th: 'วันนี้คุณตื่นกี่โมงครับ', en: 'What time did you get up today?', parts: ['today', 'you', 'wake-up', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'แปดโมงค่ะ', en: 'At eight.', parts: ['eight', 'oclock', 'polite-f'] } } }
    ]
  }
});
