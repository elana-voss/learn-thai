// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson29',
  topic: 'Travel and saying goodbye',
  title: 'A long trip',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, mali: { voice: 'f' }, agent: { voice: 'f' } },
  place: 'station',
  things: [],
  left: 'tom', right: 'agent', guest: 'lek',
  partner: 'agent',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // First, last and next are kept apart.
  groups: [
    ['coach', 'first', 'trip'],
    ['miss-ride', 'seat', 'luggage'],
    ['last', 'return-ticket', 'visa'],
    ['drive', 'petrol', 'danger'],
    ['next', 'one-way', 'country'],
    ['westerner', 'driver', 'ever']
  ],
  flow: [
    [{ who: 'tom', th: 'รถทัวร์เร็วกว่ารถไฟครับ', en: 'The coach is faster than the train.', parts: ['coach', 'fast', 'more-than', 'train', 'polite-m'] },
      { who: 'mali', th: 'เที่ยวแรกหกโมงค่ะ', en: 'The first one is at six.', parts: ['trip', 'first', 'six', 'oclock', 'polite-f'] }],
    [{ who: 'tom', th: 'ตกรถเพราะตื่นสายครับ', en: 'I missed the bus because I got up late.', parts: ['miss-ride', 'because', 'wake-up', 'late', 'polite-m'] },
      { who: 'mali', th: 'มีที่นั่งไหมคะ', en: 'Are there any seats?', parts: ['have', 'seat', 'question', 'polite-f'] },
      { who: 'tom', th: 'กระเป๋าเดินทางอยู่บนรถทัวร์ครับ', en: 'The suitcase is on the coach.', parts: ['luggage', 'be-at', 'on', 'coach', 'polite-m'] }],
    [{ who: 'mali', th: 'เที่ยวสุดท้ายออกแล้วค่ะ', en: 'The last one has left.', parts: ['trip', 'last', 'leave', 'already', 'polite-f'] },
      { who: 'tom', th: 'เอาตั๋วไปกลับครับ', en: 'A return ticket, please.', parts: ['take', 'ticket', 'return-ticket', 'polite-m'] },
      { who: 'mali', th: 'ต้องมีวีซ่าไหมคะ', en: 'Do I need a visa?', parts: ['need', 'have', 'visa', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'ขับรถเร็วอันตรายมากครับ', en: 'Driving fast is very dangerous.', parts: ['drive', 'fast', 'danger', 'very', 'polite-m'] },
      { who: 'mali', th: 'น้ำมันหมดแล้วค่ะ', en: "We're out of petrol.", parts: ['petrol', 'run-out', 'already', 'polite-f'] }],
    [{ who: 'tom', th: 'เที่ยวต่อไปกี่โมงครับ', en: 'What time is the next one?', parts: ['trip', 'next', 'how-many', 'oclock', 'polite-m'] },
      { who: 'mali', th: 'ตั๋วเที่ยวเดียวเท่าไหร่คะ', en: 'How much is a one-way ticket?', parts: ['ticket', 'one-way', 'how-much', 'polite-f'] },
      { who: 'tom', th: 'มาจากประเทศอะไรครับ', en: 'Which country do you come from?', parts: ['come', 'from', 'country', 'what', 'polite-m'] }],
    [{ who: 'mali', th: 'คนขับเป็นฝรั่งค่ะ', en: 'The driver is a westerner.', parts: ['driver', 'be', 'westerner', 'polite-f'] },
      { who: 'tom', th: 'เคยไปอังกฤษไหมครับ', en: 'Have you ever been to England?', parts: ['ever', 'go', 'english', 'question', 'polite-m'] },
      { who: 'mali', th: 'เคยขับรถไหมคะ', en: 'Have you ever driven?', parts: ['ever', 'drive', 'question', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'เที่ยวแรกกี่โมงครับ', en: 'What time is the first one?', parts: ['trip', 'first', 'how-many', 'oclock', 'polite-m'] },
      { who: 'tom', th: 'เที่ยวสุดท้ายกี่โมงครับ', en: 'What time is the last one?', parts: ['trip', 'last', 'how-many', 'oclock', 'polite-m'] },
      { who: 'tom', th: 'เที่ยวต่อไปกี่โมงครับ', en: 'What time is the next one?', parts: ['trip', 'next', 'how-many', 'oclock', 'polite-m'] },
      { who: 'tom', th: 'เที่ยวต่อไปหกโมงครับ', en: 'The next one is at six.', parts: ['trip', 'next', 'six', 'oclock', 'polite-m'] },
      { who: 'tom', th: 'เที่ยวแรกหกโมงครับ', en: 'The first one is at six.', parts: ['trip', 'first', 'six', 'oclock', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'เคยไปเชียงใหม่ไหมคะ', en: 'Have you ever been to Chiang Mai?', parts: ['ever', 'go', 'chiang-mai', 'question', 'polite-f'] },
      { who: 'mali', th: 'เคยไปกรุงเทพไหมคะ', en: 'Have you ever been to Bangkok?', parts: ['ever', 'go', 'bangkok', 'question', 'polite-f'] },
      { who: 'mali', th: 'เคยไปกรุงเทพค่ะ', en: "I've been to Bangkok.", parts: ['ever', 'go', 'bangkok', 'polite-f'] },
      { who: 'mali', th: 'ไม่เคยไปกรุงเทพค่ะ', en: "I've never been to Bangkok.", parts: ['not', 'ever', 'go', 'bangkok', 'polite-f'] },
      { who: 'mali', th: 'ไม่เคยไปเชียงใหม่ค่ะ', en: "I've never been to Chiang Mai.", parts: ['not', 'ever', 'go', 'chiang-mai', 'polite-f'] },
      { who: 'mali', th: 'ไม่เคยขับรถค่ะ', en: "I've never driven.", parts: ['not', 'ever', 'drive', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You have missed the last bus and ask when the first one leaves tomorrow.
  scene: [
    { th: 'มีอะไรให้ช่วยไหมคะ', en: 'How can I help?', parts: ['have', 'what', 'give', 'help', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ผมตกรถครับ เที่ยวสุดท้ายออกแล้วใช่ไหมครับ', en: "I've missed the bus. The last one has left, right?", parts: ['i-m', 'miss-ride', 'polite-m', 'trip', 'last', 'leave', 'already', 'yes', 'question', 'polite-m'], pose: 'fan' },
      f: { th: 'ฉันตกรถค่ะ เที่ยวสุดท้ายออกแล้วใช่ไหมคะ', en: "I've missed the bus. The last one has left, right?", parts: ['i-f', 'miss-ride', 'polite-f', 'trip', 'last', 'leave', 'already', 'yes', 'question', 'polite-f'], pose: 'fan' } },
    { th: 'ใช่ค่ะ พรุ่งนี้เที่ยวแรกหกโมงค่ะ', en: 'Yes. Tomorrow the first one is at six.', parts: ['yes', 'polite-f', 'tomorrow', 'trip', 'first', 'six', 'oclock', 'polite-f'], pose: 'give',
      m: { th: 'มีที่นั่งไหมครับ สองคนครับ', en: 'Are there any seats? Two people.', parts: ['have', 'seat', 'question', 'polite-m', 'two', 'person', 'polite-m'], pose: 'give' },
      f: { th: 'มีที่นั่งไหมคะ สองคนค่ะ', en: 'Are there any seats? Two people.', parts: ['have', 'seat', 'question', 'polite-f', 'two', 'person', 'polite-f'], pose: 'give' } },
    { th: 'มีค่ะ เที่ยวเดียวหรือไปกลับคะ', en: 'Yes. One way or return?', parts: ['have', 'polite-f', 'one-way', 'or', 'return-ticket', 'polite-f'], pose: 'give',
      m: { th: 'เที่ยวเดียวครับ ขอบคุณครับ', en: 'One way. Thank you.', parts: ['one-way', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'เที่ยวเดียวค่ะ ขอบคุณค่ะ', en: 'One way. Thank you.', parts: ['one-way', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'เที่ยวแรกกี่โมงครับ', en: 'What time is the first one?', parts: ['trip', 'first', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'หกโมงครับ', en: 'At six.', parts: ['six', 'oclock', 'polite-m'] } },
        f: { who: 'lek', th: 'เที่ยวแรกกี่โมงครับ', en: 'What time is the first one?', parts: ['trip', 'first', 'how-many', 'oclock', 'polite-m'], pose: 'give', answer: { th: 'หกโมงค่ะ', en: 'At six.', parts: ['six', 'oclock', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมเอาเที่ยวเดียวหรือไปกลับครับ', en: 'Are you taking a one-way or a return ticket, Tom?', parts: ['tom', 'take', 'one-way', 'or', 'return-ticket', 'polite-m'], pose: 'give', answer: { th: 'เอาเที่ยวเดียวครับ', en: 'One way.', parts: ['take', 'one-way', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิเอาเที่ยวเดียวหรือไปกลับครับ', en: 'Are you taking a one-way or a return ticket, Mali?', parts: ['mali', 'take', 'one-way', 'or', 'return-ticket', 'polite-m'], pose: 'give', answer: { th: 'เอาเที่ยวเดียวค่ะ', en: 'One way.', parts: ['take', 'one-way', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณขับรถบ่อยไหมครับ', en: 'Do you drive often?', parts: ['you', 'drive', 'often', 'question', 'polite-m'], pose: 'give', answer: { th: 'บ่อยครับ', en: 'Yes, often.', parts: ['often', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณขับรถบ่อยไหมครับ', en: 'Do you drive often?', parts: ['you', 'drive', 'often', 'question', 'polite-m'], pose: 'give', answer: { th: 'ไม่บ่อยค่ะ', en: 'No, not often.', parts: ['not', 'often', 'polite-f'] } } }
    ]
  }
});
