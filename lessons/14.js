// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson14',
  topic: 'Ordering',
  title: 'Booking a room',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, mali: { voice: 'f' }, host: { voice: 'f' } },
  place: 'lobby',
  things: [],
  left: 'tom', right: 'host', guest: 'lek',
  partner: 'host',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Night and tonight are kept apart, and so are vacant and free, cash and change.
  groups: [
    ['room', 'reserve', 'night'],
    ['vacant', 'key', 'aircon'],
    ['wifi', 'free', 'towel'],
    ['tonight', 'password', 'use'],
    ['cash', 'card', 'tomorrow'],
    ['cash-machine', 'change']
  ],
  flow: [
    [{ who: 'mali', th: 'จองห้องสองคืนค่ะ', en: 'A room for two nights, please.', parts: ['reserve', 'room', 'two', 'night', 'polite-f'] }],
    [{ who: 'tom', th: 'มีห้องว่างไหมครับ', en: 'Do you have a free room?', parts: ['have', 'room', 'vacant', 'question', 'polite-m'] },
      { who: 'mali', th: 'กุญแจห้องอยู่ที่ไหนคะ', en: 'Where is the room key?', parts: ['key', 'room', 'be-at', 'where', 'polite-f'] },
      { who: 'tom', th: 'ห้องมีแอร์ไหมครับ', en: 'Does the room have air conditioning?', parts: ['room', 'have', 'aircon', 'question', 'polite-m'] }],
    [{ who: 'mali', th: 'มีไวไฟฟรีไหมคะ', en: 'Is there free wifi?', parts: ['have', 'wifi', 'free', 'question', 'polite-f'] },
      { who: 'tom', th: 'ขอผ้าเช็ดตัวครับ', en: 'A towel, please.', parts: ['ask-for', 'towel', 'polite-m'] }],
    [{ who: 'mali', th: 'อยากจองโต๊ะคืนนี้ค่ะ', en: "I'd like to book a table for tonight.", parts: ['want-to', 'reserve', 'table', 'tonight', 'polite-f'] },
      { who: 'tom', th: 'ขอรหัสไวไฟหน่อยครับ', en: 'May I have the wifi password?', parts: ['ask-for', 'password', 'wifi', 'softly', 'polite-m'] },
      { who: 'mali', th: 'ใช้ไวไฟได้ไหมคะ', en: 'Can I use the wifi?', parts: ['use', 'wifi', 'can', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'จ่ายบัตรได้ไหมครับ', en: 'Can I pay by card?', parts: ['pay', 'card', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'จ่ายเงินสดค่ะ', en: "I'll pay cash.", parts: ['pay', 'cash', 'polite-f'] },
      { who: 'tom', th: 'พรุ่งนี้ไปตลาดครับ', en: "I'm going to the market tomorrow.", parts: ['tomorrow', 'go', 'market', 'polite-m'] }],
    [{ who: 'mali', th: 'ตู้เอทีเอ็มอยู่ที่ไหนคะ', en: 'Where is the cash machine?', parts: ['cash-machine', 'be-at', 'where', 'polite-f'] },
      { who: 'tom', th: 'ทอนสามสิบบาทครับ', en: 'Thirty baht change.', parts: ['change', 'three', 'ten', 'baht', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'ห้องมีแอร์ไหมครับ', en: 'Does the room have air conditioning?', parts: ['room', 'have', 'aircon', 'question', 'polite-m'] },
      { who: 'tom', th: 'ห้องมีไวไฟไหมครับ', en: 'Does the room have wifi?', parts: ['room', 'have', 'wifi', 'question', 'polite-m'] },
      { who: 'tom', th: 'ห้องมีผ้าเช็ดตัวไหมครับ', en: 'Are there towels in the room?', parts: ['room', 'have', 'towel', 'question', 'polite-m'] },
      { who: 'tom', th: 'ห้องไม่มีผ้าเช็ดตัวครับ', en: 'There are no towels in the room.', parts: ['room', 'not', 'have', 'towel', 'polite-m'] },
      { who: 'tom', th: 'ห้องไม่มีแอร์ครับ', en: 'The room has no air conditioning.', parts: ['room', 'not', 'have', 'aircon', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'จ่ายบัตรได้ไหมคะ', en: 'Can I pay by card?', parts: ['pay', 'card', 'can', 'question', 'polite-f'] },
      { who: 'mali', th: 'ใช้บัตรได้ไหมคะ', en: 'Can I use a card?', parts: ['use', 'card', 'can', 'question', 'polite-f'] },
      { who: 'mali', th: 'ใช้ไวไฟได้ไหมคะ', en: 'Can I use the wifi?', parts: ['use', 'wifi', 'can', 'question', 'polite-f'] },
      { who: 'mali', th: 'ใช้ไวไฟไม่ได้ค่ะ', en: "You can't use the wifi.", parts: ['use', 'wifi', 'not', 'can', 'polite-f'] },
      { who: 'mali', th: 'ใช้บัตรไม่ได้ค่ะ', en: "You can't use a card.", parts: ['use', 'card', 'not', 'can', 'polite-f'] },
      { who: 'mali', th: 'จ่ายบัตรไม่ได้ค่ะ', en: "You can't pay by card.", parts: ['pay', 'card', 'not', 'can', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You booked a room, but the hotel can't find your name. There is still one free.
  scene: [
    { th: 'จองห้องหรือยังคะ', en: 'Have you booked a room?', parts: ['reserve', 'room', 'yet', 'polite-f'], pose: 'give',
      m: { th: 'จองแล้วครับ ชื่อทอมครับ', en: 'Yes. The name is Tom.', parts: ['reserve', 'already', 'polite-m', 'name', 'tom', 'polite-m'], pose: 'self' },
      f: { th: 'จองแล้วค่ะ ชื่อมะลิค่ะ', en: 'Yes. The name is Mali.', parts: ['reserve', 'already', 'polite-f', 'name', 'mali', 'polite-f'], pose: 'self' } },
    { th: 'ขอโทษค่ะ ไม่มีชื่อคุณแต่มีห้องว่างค่ะ', en: "Sorry. Your name isn't here, but there is a free room.", parts: ['sorry', 'polite-f', 'not', 'have', 'name', 'you', 'but', 'have', 'room', 'vacant', 'polite-f'], pose: 'wai',
      m: { th: 'มีแอร์ไหมครับ สองคืนเท่าไหร่ครับ', en: 'Does it have air conditioning? How much is it for two nights?', parts: ['have', 'aircon', 'question', 'polite-m', 'two', 'night', 'how-much', 'polite-m'], pose: 'give' },
      f: { th: 'มีแอร์ไหมคะ สองคืนเท่าไหร่คะ', en: 'Does it have air conditioning? How much is it for two nights?', parts: ['have', 'aircon', 'question', 'polite-f', 'two', 'night', 'how-much', 'polite-f'], pose: 'give' } },
    { th: 'มีค่ะ สองคืนหนึ่งพันบาทค่ะ', en: 'Yes. Two nights is a thousand baht.', parts: ['have', 'polite-f', 'two', 'night', 'one', 'thousand', 'baht', 'polite-f'], pose: 'thumb',
      m: { th: 'เอาครับ จ่ายเงินสดครับ', en: "I'll take it. I'll pay cash.", parts: ['take', 'polite-m', 'pay', 'cash', 'polite-m'], pose: 'give' },
      f: { th: 'เอาค่ะ จ่ายเงินสดค่ะ', en: "I'll take it. I'll pay cash.", parts: ['take', 'polite-f', 'pay', 'cash', 'polite-f'], pose: 'give' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ห้องมีแอร์ไหมครับ', en: 'Does the room have air conditioning?', parts: ['room', 'have', 'aircon', 'question', 'polite-m'], pose: 'give', answer: { th: 'มีครับ', en: 'Yes, it does.', parts: ['have', 'polite-m'] } },
        f: { who: 'lek', th: 'ห้องมีแอร์ไหมครับ', en: 'Does the room have air conditioning?', parts: ['room', 'have', 'aircon', 'question', 'polite-m'], pose: 'give', answer: { th: 'มีค่ะ', en: 'Yes, it does.', parts: ['have', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมจ่ายบัตรหรือเงินสดครับ', en: 'Are you paying by card or in cash, Tom?', parts: ['tom', 'pay', 'card', 'or', 'cash', 'polite-m'], pose: 'give', answer: { th: 'จ่ายเงินสดครับ', en: 'In cash.', parts: ['pay', 'cash', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิจ่ายบัตรหรือเงินสดครับ', en: 'Are you paying by card or in cash, Mali?', parts: ['mali', 'pay', 'card', 'or', 'cash', 'polite-m'], pose: 'give', answer: { th: 'จ่ายเงินสดค่ะ', en: 'In cash.', parts: ['pay', 'cash', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'พรุ่งนี้คุณไปไหนครับ', en: 'Where are you going tomorrow?', parts: ['tomorrow', 'you', 'go', 'where', 'polite-m'], pose: 'give', answer: { th: 'ไปตลาดครับ', en: 'To the market.', parts: ['go', 'market', 'polite-m'] } },
        f: { who: 'lek', th: 'พรุ่งนี้คุณไปไหนครับ', en: 'Where are you going tomorrow?', parts: ['tomorrow', 'you', 'go', 'where', 'polite-m'], pose: 'give', answer: { th: 'ไปวัดค่ะ', en: 'To a temple.', parts: ['go', 'temple', 'polite-f'] } } }
    ]
  }
});
