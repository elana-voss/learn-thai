// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson5',
  topic: 'Numbers and money',
  title: 'Counting',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'shop',
  things: [['bottle', 62, 356], ['bottle', 200, 356], ['bottle', 338, 356]],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Numbers that sound or look alike are kept apart: two and three, four and ten, five and nine. Zero comes with the phone number.
  groups: [
    ['bottle', 'how-many', 'two'],
    ['person', 'three', 'four'],
    ['take', 'one', 'five'],
    ['six', 'seven', 'ten'],
    ['eight', 'nine'],
    ['zero', 'phone-number', 'bye']
  ],
  flow: [
    [{ who: 'tom', th: 'มีน้ำกี่ขวดครับ', en: 'How many bottles of water do you have?', parts: ['have', 'water', 'how-many', 'bottle', 'polite-m'] },
      { who: 'mali', th: 'สองขวดค่ะ', en: 'Two bottles.', parts: ['two', 'bottle', 'polite-f'] }],
    [{ who: 'mali', th: 'มีกี่คนคะ', en: 'How many people are there?', parts: ['have', 'how-many', 'person', 'polite-f'] },
      { who: 'tom', th: 'สี่คนครับ', en: 'Four people.', parts: ['four', 'person', 'polite-m'] },
      { who: 'mali', th: 'มีเพื่อนสามคนค่ะ', en: 'I have three friends.', parts: ['have', 'friend', 'three', 'person', 'polite-f'] }],
    [{ who: 'tom', th: 'เอาน้ำหนึ่งขวดครับ', en: "I'd like one bottle of water.", parts: ['take', 'water', 'one', 'bottle', 'polite-m'] },
      { who: 'mali', th: 'ขอน้ำห้าขวดค่ะ', en: 'Five bottles of water, please.', parts: ['ask-for', 'water', 'five', 'bottle', 'polite-f'] }],
    [{ who: 'tom', th: 'มีเพื่อนสิบคนครับ', en: 'I have ten friends.', parts: ['have', 'friend', 'ten', 'person', 'polite-m'] },
      { who: 'mali', th: 'เอากาแฟหกแก้วค่ะ', en: "I'd like six coffees.", parts: ['take', 'coffee', 'six', 'glass', 'polite-f'] },
      { who: 'tom', th: 'เจ็ดคนครับ', en: 'Seven people.', parts: ['seven', 'person', 'polite-m'] }],
    [{ who: 'mali', th: 'แปดขวดค่ะ', en: 'Eight bottles.', parts: ['eight', 'bottle', 'polite-f'] },
      { who: 'tom', th: 'มีเก้าคนครับ', en: 'There are nine people.', parts: ['have', 'nine', 'person', 'polite-m'] }],
    [{ who: 'mali', th: 'ขอเบอร์โทรได้ไหมคะ', en: 'Can I have your phone number?', parts: ['ask-for', 'phone-number', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'ศูนย์แปดเก้าครับ', en: 'Zero eight nine.', parts: ['zero', 'eight', 'nine', 'polite-m'] },
      { who: 'mali', th: 'บ๊ายบายค่ะ', en: 'Bye.', parts: ['bye', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'เอาน้ำสองขวดครับ', en: "I'd like two bottles of water.", parts: ['take', 'water', 'two', 'bottle', 'polite-m'] },
      { who: 'tom', th: 'มีน้ำสองขวดครับ', en: 'There are two bottles of water.', parts: ['have', 'water', 'two', 'bottle', 'polite-m'] },
      { who: 'tom', th: 'มีน้ำกี่ขวดครับ', en: 'How many bottles of water are there?', parts: ['have', 'water', 'how-many', 'bottle', 'polite-m'] },
      { who: 'tom', th: 'มีกี่คนครับ', en: 'How many people are there?', parts: ['have', 'how-many', 'person', 'polite-m'] },
      { who: 'tom', th: 'มีสองคนครับ', en: 'There are two people.', parts: ['have', 'two', 'person', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'มีเพื่อนกี่คนคะ', en: 'How many friends do you have?', parts: ['have', 'friend', 'how-many', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีเพื่อนสี่คนค่ะ', en: 'I have four friends.', parts: ['have', 'friend', 'four', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีเพื่อนสิบคนค่ะ', en: 'I have ten friends.', parts: ['have', 'friend', 'ten', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีสิบคนค่ะ', en: 'There are ten people.', parts: ['have', 'ten', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีสิบสี่คนค่ะ', en: 'There are fourteen people.', parts: ['have', 'ten', 'four', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีสิบเจ็ดคนค่ะ', en: 'There are seventeen people.', parts: ['have', 'ten', 'seven', 'person', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You have friends coming. Nok helps you shop.
  scene: [
    { th: 'เพื่อนมากี่คนคะ', en: 'How many friends are coming?', parts: ['friend', 'come', 'how-many', 'person', 'polite-f'], pose: 'give',
      m: { th: 'มาสี่คนครับ', en: 'Four.', parts: ['come', 'four', 'person', 'polite-m'], pose: 'thumb' },
      f: { th: 'มาสี่คนค่ะ', en: 'Four.', parts: ['come', 'four', 'person', 'polite-f'], pose: 'thumb' } },
    { th: 'เอาน้ำกี่ขวดคะ', en: 'How many bottles of water would you like?', parts: ['take', 'water', 'how-many', 'bottle', 'polite-f'], pose: 'give',
      m: { th: 'เอาห้าขวดครับ', en: 'Five bottles.', parts: ['take', 'five', 'bottle', 'polite-m'], pose: 'self' },
      f: { th: 'เอาห้าขวดค่ะ', en: 'Five bottles.', parts: ['take', 'five', 'bottle', 'polite-f'], pose: 'self' } },
    { th: 'เอากาแฟไหมคะ', en: 'Would you like coffee?', parts: ['take', 'coffee', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ไม่เอาครับ ขอบคุณครับ', en: 'No, thank you.', parts: ['not', 'take', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'ไม่เอาค่ะ ขอบคุณค่ะ', en: 'No, thank you.', parts: ['not', 'take', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ใครมาครับ', en: 'Who is coming?', parts: ['who', 'come', 'polite-m'], pose: 'give', answer: { th: 'เพื่อนครับ', en: 'Friends.', parts: ['friend', 'polite-m'] } },
        f: { who: 'lek', th: 'ใครมาครับ', en: 'Who is coming?', parts: ['who', 'come', 'polite-m'], pose: 'give', answer: { th: 'เพื่อนค่ะ', en: 'Friends.', parts: ['friend', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมเอาอะไรครับ', en: 'What would you like, Tom?', parts: ['tom', 'take', 'what', 'polite-m'], pose: 'give', answer: { th: 'เอาน้ำครับ', en: 'Water.', parts: ['take', 'water', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิเอาอะไรครับ', en: 'What would you like, Mali?', parts: ['mali', 'take', 'what', 'polite-m'], pose: 'give', answer: { th: 'เอาน้ำค่ะ', en: 'Water.', parts: ['take', 'water', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณมีเพื่อนคนไทยกี่คนครับ', en: 'How many Thai friends do you have?', parts: ['you', 'have', 'friend', 'person', 'thai', 'how-many', 'person', 'polite-m'], pose: 'give', answer: { th: 'มีสามคนครับ', en: 'Three.', parts: ['have', 'three', 'person', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณมีเพื่อนคนไทยกี่คนครับ', en: 'How many Thai friends do you have?', parts: ['you', 'have', 'friend', 'person', 'thai', 'how-many', 'person', 'polite-m'], pose: 'give', answer: { th: 'มีสองคนค่ะ', en: 'Two.', parts: ['have', 'two', 'person', 'polite-f'] } } }
    ]
  }
});
