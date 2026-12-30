// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson3',
  topic: 'Actions and objects',
  title: 'Come in, sit down',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'home',
  things: [['glass', 76, 368], ['jug', 196, 366], ['glass', 330, 368]],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // my-country is the one chosen under "About you", see own.js.
  // here and there are kept apart, and so are toilet and water, because one is part of the other.
  groups: [
    ['sit', 'stand', 'chair'],
    ['come', 'here', 'look'],
    ['walk', 'stop', 'listen'],
    ['table', 'there', 'be-at'],
    ['go', 'where', 'toilet'],
    ['water', 'from', 'my-country']
  ],
  flow: [
    [{ who: 'tom', th: 'เพื่อนนั่งเก้าอี้ครับ', en: 'My friend is sitting on the chair.', parts: ['friend', 'sit', 'chair', 'polite-m'] },
      { who: 'mali', th: 'ฉันยืนได้ค่ะ', en: 'I can stand.', parts: ['i-f', 'stand', 'can', 'polite-f'] }],
    [{ who: 'mali', th: 'มาตรงนี้ค่ะ', en: 'Come over here.', parts: ['come', 'here', 'polite-f'] },
      { who: 'tom', th: 'นั่งตรงนี้ได้ไหมครับ', en: 'Can I sit here?', parts: ['sit', 'here', 'can', 'question', 'polite-m'] },
      { who: 'mali', th: 'ดูนี่ค่ะ', en: 'Look at this.', parts: ['look', 'this', 'polite-f'] }],
    [{ who: 'tom', th: 'เดินช้าๆ ครับ', en: 'Walk slowly.', parts: ['walk', 'slowly', 'polite-m'] },
      { who: 'mali', th: 'หยุดตรงนี้ค่ะ', en: 'Stop here.', parts: ['stop', 'here', 'polite-f'] },
      { who: 'tom', th: 'ฟังอีกครั้งครับ', en: 'Listen once more.', parts: ['listen', 'again', 'polite-m'] }],
    [{ who: 'mali', th: 'โต๊ะอยู่ตรงนั้นค่ะ', en: 'The table is over there.', parts: ['table', 'be-at', 'there', 'polite-f'] },
      { who: 'tom', th: 'ยืนตรงนั้นครับ', en: 'Stand over there.', parts: ['stand', 'there', 'polite-m'] }],
    [{ who: 'tom', th: 'ห้องน้ำอยู่ที่ไหนครับ', en: 'Where is the toilet?', parts: ['toilet', 'be-at', 'where', 'polite-m'] },
      { who: 'mali', th: 'ไปไหนคะ', en: 'Where are you going?', parts: ['go', 'where', 'polite-f'] },
      { who: 'tom', th: 'ผมไปดื่มกาแฟครับ', en: "I'm going for a coffee.", parts: ['i-m', 'go', 'drink', 'coffee', 'polite-m'] }],
    [{ who: 'mali', th: 'ดื่มน้ำไหมคะ', en: 'Would you like some water?', parts: ['drink', 'water', 'question', 'polite-f'] },
      { who: 'tom', th: 'ผมมาจาก<country>ครับ', en: 'I come from <country>.', parts: ['i-m', 'come', 'from', 'my-country', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'นั่งตรงนี้ได้ไหมครับ', en: 'Can I sit here?', parts: ['sit', 'here', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'ยืนตรงนี้ได้ไหมครับ', en: 'Can I stand here?', parts: ['stand', 'here', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'ยืนตรงนั้นได้ไหมครับ', en: 'Can I stand there?', parts: ['stand', 'there', 'can', 'question', 'polite-m'] },
      { who: 'tom', th: 'ยืนตรงนั้นไม่ได้ครับ', en: "You can't stand there.", parts: ['stand', 'there', 'not', 'can', 'polite-m'] },
      { who: 'tom', th: 'นั่งตรงนั้นไม่ได้ครับ', en: "You can't sit there.", parts: ['sit', 'there', 'not', 'can', 'polite-m'] },
      { who: 'tom', th: 'นั่งตรงนี้ได้ครับ', en: 'You can sit here.', parts: ['sit', 'here', 'can', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ห้องน้ำอยู่ที่ไหนคะ', en: 'Where is the toilet?', parts: ['toilet', 'be-at', 'where', 'polite-f'] },
      { who: 'mali', th: 'โต๊ะอยู่ที่ไหนคะ', en: 'Where is the table?', parts: ['table', 'be-at', 'where', 'polite-f'] },
      { who: 'mali', th: 'โต๊ะอยู่ตรงนั้นค่ะ', en: 'The table is over there.', parts: ['table', 'be-at', 'there', 'polite-f'] },
      { who: 'mali', th: 'เก้าอี้อยู่ตรงนั้นค่ะ', en: 'The chair is over there.', parts: ['chair', 'be-at', 'there', 'polite-f'] },
      { who: 'mali', th: 'เก้าอี้อยู่ตรงนี้ค่ะ', en: 'The chair is here.', parts: ['chair', 'be-at', 'here', 'polite-f'] },
      { who: 'mali', th: 'ห้องน้ำอยู่ตรงนี้ค่ะ', en: 'The toilet is here.', parts: ['toilet', 'be-at', 'here', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You visit Nok at home. She offers water, and you ask for the toilet.
  scene: [
    { th: 'สวัสดีค่ะ มานั่งตรงนี้ค่ะ', en: 'Hello. Come and sit here.', parts: ['hello', 'polite-f', 'come', 'sit', 'here', 'polite-f'], pose: 'give',
      m: { th: 'ขอบคุณครับ', en: 'Thank you.', parts: ['thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'ขอบคุณค่ะ', en: 'Thank you.', parts: ['thanks', 'polite-f'], pose: 'wai' } },
    { th: 'ดื่มน้ำไหมคะ', en: 'Would you like some water?', parts: ['drink', 'water', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ดื่มครับ ห้องน้ำอยู่ที่ไหนครับ', en: 'Yes, I would. Where is the toilet?', parts: ['drink', 'polite-m', 'toilet', 'be-at', 'where', 'polite-m'], pose: 'give' },
      f: { th: 'ดื่มค่ะ ห้องน้ำอยู่ที่ไหนคะ', en: 'Yes, I would. Where is the toilet?', parts: ['drink', 'polite-f', 'toilet', 'be-at', 'where', 'polite-f'], pose: 'give' } },
    { th: 'อยู่ตรงนั้นค่ะ', en: 'It is over there.', parts: ['be-at', 'there', 'polite-f'], pose: 'farOut',
      m: { th: 'ตรงนั้นใช่ไหมครับ ขอบคุณครับ', en: 'Over there, right? Thank you.', parts: ['there', 'yes', 'question', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'ตรงนั้นใช่ไหมคะ ขอบคุณค่ะ', en: 'Over there, right? Thank you.', parts: ['there', 'yes', 'question', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  // Lek asks.
  questions: {
    about: [
      { m: { who: 'lek', th: 'ทอมดื่มอะไรครับ', en: 'What are you drinking, Tom?', parts: ['tom', 'drink', 'what', 'polite-m'], pose: 'give', answer: { th: 'ดื่มน้ำครับ', en: 'Water.', parts: ['drink', 'water', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิดื่มอะไรครับ', en: 'What are you drinking, Mali?', parts: ['mali', 'drink', 'what', 'polite-m'], pose: 'give', answer: { th: 'ดื่มน้ำค่ะ', en: 'Water.', parts: ['drink', 'water', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมไปไหนครับ', en: 'Where are you going, Tom?', parts: ['tom', 'go', 'where', 'polite-m'], pose: 'give', answer: { th: 'ไปห้องน้ำครับ', en: 'To the toilet.', parts: ['go', 'toilet', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิไปไหนครับ', en: 'Where are you going, Mali?', parts: ['mali', 'go', 'where', 'polite-m'], pose: 'give', answer: { th: 'ไปห้องน้ำค่ะ', en: 'To the toilet.', parts: ['go', 'toilet', 'polite-f'] } } }
    ],
    own: [{
      m: { who: 'lek', th: 'คุณมาจากไหนครับ', en: 'Where do you come from?', parts: ['you', 'come', 'from', 'where', 'polite-m'], pose: 'give', answer: { th: 'ผมมาจาก<country>ครับ', en: 'I come from <country>.', parts: ['i-m', 'come', 'from', 'my-country', 'polite-m'] } },
      f: { who: 'lek', th: 'คุณมาจากไหนครับ', en: 'Where do you come from?', parts: ['you', 'come', 'from', 'where', 'polite-m'], pose: 'give', answer: { th: 'ฉันมาจาก<country>ค่ะ', en: 'I come from <country>.', parts: ['i-f', 'come', 'from', 'my-country', 'polite-f'] } } }]
  }
});
