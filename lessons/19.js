// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson19',
  topic: 'Everyday life',
  title: 'Days and plans',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'street',
  things: [],
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Sunday and week sound alike and are kept apart, and so are next and last.
  groups: [
    ['monday', 'tuesday', 'wednesday'],
    ['thursday', 'friday', 'meet'],
    ['saturday', 'sunday', 'will'],
    ['week', 'coming', 'month'],
    ['yesterday', 'ago'],
    ['half', 'dont']
  ],
  flow: [
    [{ who: 'tom', th: 'วันนี้วันจันทร์ครับ', en: 'Today is Monday.', parts: ['today', 'monday', 'polite-m'] },
      { who: 'mali', th: 'วันอังคารว่างไหมคะ', en: 'Are you free on Tuesday?', parts: ['tuesday', 'vacant', 'question', 'polite-f'] },
      { who: 'tom', th: 'วันพุธไม่ว่างครับ', en: "I'm not free on Wednesday.", parts: ['wednesday', 'not', 'vacant', 'polite-m'] }],
    [{ who: 'mali', th: 'เจอกันวันศุกร์ค่ะ', en: 'See you on Friday.', parts: ['meet', 'each-other', 'friday', 'polite-f'] },
      { who: 'tom', th: 'ไปวันพฤหัสครับ', en: "I'm going on Thursday.", parts: ['go', 'thursday', 'polite-m'] }],
    [{ who: 'mali', th: 'จะไปวันเสาร์ค่ะ', en: "I'll go on Saturday.", parts: ['will', 'go', 'saturday', 'polite-f'] },
      { who: 'tom', th: 'วันอาทิตย์จะทำอะไรครับ', en: 'What will you do on Sunday?', parts: ['sunday', 'will', 'do', 'what', 'polite-m'] }],
    [{ who: 'mali', th: 'อาทิตย์หน้าไปเชียงใหม่ค่ะ', en: "I'm going to Chiang Mai next week.", parts: ['week', 'coming', 'go', 'chiang-mai', 'polite-f'] },
      { who: 'tom', th: 'เดือนหน้าว่างไหมครับ', en: 'Are you free next month?', parts: ['month', 'coming', 'vacant', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'เมื่อวานไปไหนคะ', en: 'Where did you go yesterday?', parts: ['yesterday', 'go', 'where', 'polite-f'] },
      { who: 'tom', th: 'มาอาทิตย์ที่แล้วครับ', en: 'I came last week.', parts: ['come', 'week', 'ago', 'polite-m'] }],
    [{ who: 'mali', th: 'สองทุ่มครึ่งค่ะ', en: 'Half past eight in the evening.', parts: ['two', 'evening-hour', 'half', 'polite-f'] },
      { who: 'tom', th: 'อย่าไปวันนี้ครับ', en: "Don't go today.", parts: ['dont', 'go', 'today', 'polite-m'] }]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You and Lek agree when to meet next week. The first day does not suit him.
  scene: [
    { th: 'อาทิตย์หน้าว่างไหมครับ', en: 'Are you free next week?', parts: ['week', 'coming', 'vacant', 'question', 'polite-m'], pose: 'give',
      m: { th: 'ว่างครับ เจอกันวันอังคารไหมครับ', en: 'Yes. Shall we meet on Tuesday?', parts: ['vacant', 'polite-m', 'meet', 'each-other', 'tuesday', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'ว่างค่ะ เจอกันวันอังคารไหมคะ', en: 'Yes. Shall we meet on Tuesday?', parts: ['vacant', 'polite-f', 'meet', 'each-other', 'tuesday', 'question', 'polite-f'], pose: 'give' } },
    { th: 'วันอังคารไม่ว่างครับ วันศุกร์ได้ไหมครับ', en: "I'm not free on Tuesday. Is Friday all right?", parts: ['tuesday', 'not', 'vacant', 'polite-m', 'friday', 'can', 'question', 'polite-m'], pose: 'fan',
      m: { th: 'ได้ครับ กี่โมงครับ', en: 'Yes. What time?', parts: ['can', 'polite-m', 'how-many', 'oclock', 'polite-m'], pose: 'give' },
      f: { th: 'ได้ค่ะ กี่โมงคะ', en: 'Yes. What time?', parts: ['can', 'polite-f', 'how-many', 'oclock', 'polite-f'], pose: 'give' } },
    { th: 'สองทุ่มครึ่งได้ไหมครับ', en: 'Half past eight in the evening?', parts: ['two', 'evening-hour', 'half', 'can', 'question', 'polite-m'], pose: 'give',
      m: { th: 'ได้ครับ เจอกันวันศุกร์ครับ', en: 'All right. See you on Friday.', parts: ['can', 'polite-m', 'meet', 'each-other', 'friday', 'polite-m'], pose: 'thumb' },
      f: { th: 'ได้ค่ะ เจอกันวันศุกร์ค่ะ', en: 'All right. See you on Friday.', parts: ['can', 'polite-f', 'meet', 'each-other', 'friday', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'วันอังคารเล็กว่างไหมคะ', en: 'Is Lek free on Tuesday?', parts: ['tuesday', 'lek', 'vacant', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ว่างครับ', en: "No, he isn't.", parts: ['not', 'vacant', 'polite-m'] } },
        f: { who: 'nok', th: 'วันอังคารเล็กว่างไหมคะ', en: 'Is Lek free on Tuesday?', parts: ['tuesday', 'lek', 'vacant', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ว่างค่ะ', en: "No, he isn't.", parts: ['not', 'vacant', 'polite-f'] } } },
      { m: { who: 'nok', th: 'เจอกันกี่โมงคะ', en: 'What time are you meeting?', parts: ['meet', 'each-other', 'how-many', 'oclock', 'polite-f'], pose: 'give', answer: { th: 'สองทุ่มครึ่งครับ', en: 'At half past eight in the evening.', parts: ['two', 'evening-hour', 'half', 'polite-m'] } },
        f: { who: 'nok', th: 'เจอกันกี่โมงคะ', en: 'What time are you meeting?', parts: ['meet', 'each-other', 'how-many', 'oclock', 'polite-f'], pose: 'give', answer: { th: 'สองทุ่มครึ่งค่ะ', en: 'At half past eight in the evening.', parts: ['two', 'evening-hour', 'half', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'วันเสาร์คุณจะทำอะไรคะ', en: 'What will you do on Saturday?', parts: ['saturday', 'you', 'will', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'จะไปตลาดครับ', en: "I'll go to the market.", parts: ['will', 'go', 'market', 'polite-m'] } },
        f: { who: 'nok', th: 'วันเสาร์คุณจะทำอะไรคะ', en: 'What will you do on Saturday?', parts: ['saturday', 'you', 'will', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'จะไปกินข้าวกับเพื่อนค่ะ', en: "I'll go and eat with a friend.", parts: ['will', 'go', 'eat', 'rice', 'and', 'friend', 'polite-f'] } } }
    ]
  }
});
