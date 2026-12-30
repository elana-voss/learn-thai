// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson27',
  topic: 'People and town',
  title: 'On the phone',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'call',
  things: [],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Ask and answer, remember and forget are kept apart.
  groups: [
    ['phone-hello', 'hear', 'moment'],
    ['send', 'message', 'later'],
    ['line', 'address', 'forget'],
    ['battery', 'ask', 'charge'],
    ['answer', 'remember']
  ],
  flow: [
    [{ who: 'tom', th: 'ฮัลโหลครับ', en: 'Hello?', parts: ['phone-hello', 'polite-m'] },
      { who: 'mali', th: 'ได้ยินฉันไหมคะ', en: 'Can you hear me?', parts: ['hear', 'i-f', 'question', 'polite-f'] },
      { who: 'tom', th: 'รอแป๊บนึงนะครับ', en: 'Wait a moment, okay?', parts: ['wait', 'moment', 'na', 'polite-m'] }],
    [{ who: 'mali', th: 'ส่งข้อความมาหน่อยค่ะ', en: 'Send me a message, please.', parts: ['send', 'message', 'come', 'softly', 'polite-f'] },
      { who: 'tom', th: 'จะโทรทีหลังครับ', en: "I'll call later.", parts: ['will', 'phone-call', 'later', 'polite-m'] }],
    [{ who: 'tom', th: 'คุณมีไลน์ไหมครับ', en: 'Do you have Line?', parts: ['you', 'have', 'line', 'question', 'polite-m'] },
      { who: 'mali', th: 'ส่งที่อยู่ให้หน่อยค่ะ', en: 'Send me the address, please.', parts: ['send', 'address', 'give', 'softly', 'polite-f'] },
      { who: 'tom', th: 'ลืมเอากุญแจมาครับ', en: 'I forgot to bring the key.', parts: ['forget', 'take', 'key', 'come', 'polite-m'] },
      { who: 'mali', th: 'อย่าลืมร่มนะคะ', en: "Don't forget the umbrella, okay?", parts: ['dont', 'forget', 'umbrella', 'na', 'polite-f'] }],
    [{ who: 'mali', th: 'แบตหมดแล้วค่ะ', en: 'The battery is empty.', parts: ['battery', 'run-out', 'already', 'polite-f'] },
      { who: 'tom', th: 'ถามหมอก่อนครับ', en: 'Ask the doctor first.', parts: ['ask', 'doctor', 'before', 'polite-m'] },
      { who: 'mali', th: 'ชาร์จโทรศัพท์ได้ไหมคะ', en: 'Can I charge my phone?', parts: ['charge', 'phone', 'can', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'เขาไม่ตอบข้อความครับ', en: "He doesn't answer messages.", parts: ['he-she', 'not', 'answer', 'message', 'polite-m'] },
      { who: 'mali', th: 'จำได้ไหมคะ', en: 'Do you remember?', parts: ['remember', 'question', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'จะโทรทีหลังครับ', en: "I'll call later.", parts: ['will', 'phone-call', 'later', 'polite-m'] },
      { who: 'tom', th: 'จะส่งข้อความทีหลังครับ', en: "I'll send a message later.", parts: ['will', 'send', 'message', 'later', 'polite-m'] },
      { who: 'tom', th: 'จะส่งข้อความพรุ่งนี้ครับ', en: "I'll send a message tomorrow.", parts: ['will', 'send', 'message', 'tomorrow', 'polite-m'] },
      { who: 'tom', th: 'จะส่งที่อยู่พรุ่งนี้ครับ', en: "I'll send the address tomorrow.", parts: ['will', 'send', 'address', 'tomorrow', 'polite-m'] },
      { who: 'tom', th: 'จะส่งที่อยู่ทีหลังครับ', en: "I'll send the address later.", parts: ['will', 'send', 'address', 'later', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'อย่าลืมกุญแจนะคะ', en: "Don't forget the key, okay?", parts: ['dont', 'forget', 'key', 'na', 'polite-f'] },
      { who: 'mali', th: 'อย่าลืมร่มนะคะ', en: "Don't forget the umbrella, okay?", parts: ['dont', 'forget', 'umbrella', 'na', 'polite-f'] },
      { who: 'mali', th: 'อย่าลืมโทรศัพท์นะคะ', en: "Don't forget your phone, okay?", parts: ['dont', 'forget', 'phone', 'na', 'polite-f'] },
      { who: 'mali', th: 'ลืมโทรศัพท์บ่อยค่ะ', en: 'I often forget my phone.', parts: ['forget', 'phone', 'often', 'polite-f'] },
      { who: 'mali', th: 'ลืมกุญแจบ่อยค่ะ', en: 'I often forget my key.', parts: ['forget', 'key', 'often', 'polite-f'] },
      { who: 'mali', th: 'ลืมร่มบ่อยค่ะ', en: 'I often forget my umbrella.', parts: ['forget', 'umbrella', 'often', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You call Nok, but she can hardly hear you. You agree to write instead.
  scene: [
    { th: 'ฮัลโหลค่ะ นั่นใครคะ', en: 'Hello? Who is that?', parts: ['phone-hello', 'polite-f', 'that', 'who', 'polite-f'], pose: 'phone',
      m: { th: 'ผมทอมครับ ได้ยินไหมครับ', en: "It's Tom. Can you hear me?", parts: ['i-m', 'tom', 'polite-m', 'hear', 'question', 'polite-m'], pose: 'phone' },
      f: { th: 'ฉันมะลิค่ะ ได้ยินไหมคะ', en: "It's Mali. Can you hear me?", parts: ['i-f', 'mali', 'polite-f', 'hear', 'question', 'polite-f'], pose: 'phone' } },
    { th: 'ไม่ได้ยินค่ะ พูดอีกครั้งได้ไหมคะ', en: "I can't hear you. Can you say that again?", parts: ['not', 'hear', 'polite-f', 'speak', 'again', 'can', 'question', 'polite-f'], pose: 'phone',
      m: { th: 'จะส่งข้อความให้ครับ ตอบหน่อยนะครับ', en: "I'll send you a message. Please answer, okay?", parts: ['will', 'send', 'message', 'give', 'polite-m', 'answer', 'softly', 'na', 'polite-m'], pose: 'phone' },
      f: { th: 'จะส่งข้อความให้ค่ะ ตอบหน่อยนะคะ', en: "I'll send you a message. Please answer, okay?", parts: ['will', 'send', 'message', 'give', 'polite-f', 'answer', 'softly', 'na', 'polite-f'], pose: 'phone' } },
    { th: 'ได้ค่ะ ส่งไลน์มานะคะ', en: 'All right. Send it on Line, okay?', parts: ['can', 'polite-f', 'send', 'line', 'come', 'na', 'polite-f'], pose: 'phone',
      m: { th: 'ได้ครับ จะโทรทีหลังครับ', en: "All right. I'll call later.", parts: ['can', 'polite-m', 'will', 'phone-call', 'later', 'polite-m'], pose: 'phone' },
      f: { th: 'ได้ค่ะ จะโทรทีหลังค่ะ', en: "All right. I'll call later.", parts: ['can', 'polite-f', 'will', 'phone-call', 'later', 'polite-f'], pose: 'phone' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'นกได้ยินไหมครับ', en: 'Can Nok hear you?', parts: ['nok', 'hear', 'question', 'polite-m'], pose: 'give', answer: { th: 'ไม่ได้ยินครับ', en: "No, she can't.", parts: ['not', 'hear', 'polite-m'] } },
        f: { who: 'lek', th: 'นกได้ยินไหมครับ', en: 'Can Nok hear you?', parts: ['nok', 'hear', 'question', 'polite-m'], pose: 'give', answer: { th: 'ไม่ได้ยินค่ะ', en: "No, she can't.", parts: ['not', 'hear', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมจะส่งอะไรครับ', en: 'What will you send, Tom?', parts: ['tom', 'will', 'send', 'what', 'polite-m'], pose: 'give', answer: { th: 'ส่งข้อความครับ', en: 'A message.', parts: ['send', 'message', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิจะส่งอะไรครับ', en: 'What will you send, Mali?', parts: ['mali', 'will', 'send', 'what', 'polite-m'], pose: 'give', answer: { th: 'ส่งข้อความค่ะ', en: 'A message.', parts: ['send', 'message', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณลืมอะไรบ่อยครับ', en: 'What do you often forget?', parts: ['you', 'forget', 'what', 'often', 'polite-m'], pose: 'give', answer: { th: 'ลืมกุญแจบ่อยครับ', en: 'I often forget the key.', parts: ['forget', 'key', 'often', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณลืมอะไรบ่อยครับ', en: 'What do you often forget?', parts: ['you', 'forget', 'what', 'often', 'polite-m'], pose: 'give', answer: { th: 'ลืมโทรศัพท์บ่อยค่ะ', en: 'I often forget my phone.', parts: ['forget', 'phone', 'often', 'polite-f'] } } }
    ]
  }
});
