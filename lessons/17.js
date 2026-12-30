// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson17',
  topic: 'Everyday life',
  title: 'My family and me',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'home',
  things: [['frame', 200, 346]],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Older and younger, husband and wife, work and do are kept apart.
  groups: [
    ['family', 'father', 'be'],
    ['mother', 'older-sibling', 'of'],
    ['work', 'at', 'younger-sibling'],
    ['child', 'age', 'year'],
    ['partner', 'marry', 'husband'],
    ['wife', 'do']
  ],
  flow: [
    [{ who: 'tom', th: 'นี่ครอบครัวผมครับ', en: 'This is my family.', parts: ['this', 'family', 'i-m', 'polite-m'] },
      { who: 'mali', th: 'พ่อฉันเป็นหมอค่ะ', en: 'My father is a doctor.', parts: ['father', 'i-f', 'be', 'doctor', 'polite-f'] }],
    [{ who: 'tom', th: 'นี่พี่ของผมครับ', en: 'This is my older brother.', parts: ['this', 'older-sibling', 'of', 'i-m', 'polite-m'] },
      { who: 'mali', th: 'แม่ไม่กินเผ็ดค่ะ', en: "My mother doesn't eat spicy food.", parts: ['mother', 'not', 'eat', 'spicy', 'polite-f'] }],
    [{ who: 'tom', th: 'พ่อทำงานที่โรงพยาบาลครับ', en: 'My father works at a hospital.', parts: ['father', 'work', 'at', 'hospital', 'polite-m'] },
      { who: 'mali', th: 'น้องทำงานที่สนามบินค่ะ', en: 'My younger brother works at the airport.', parts: ['younger-sibling', 'work', 'at', 'airport', 'polite-f'] }],
    [{ who: 'mali', th: 'มีลูกกี่คนคะ', en: 'How many children do you have?', parts: ['have', 'child', 'how-many', 'person', 'polite-f'] },
      { who: 'tom', th: 'อายุสามสิบปีครับ', en: "I'm thirty.", parts: ['age', 'three', 'ten', 'year', 'polite-m'] },
      { who: 'mali', th: 'ลูกอายุเท่าไหร่คะ', en: 'How old is your child?', parts: ['child', 'age', 'how-much', 'polite-f'] }],
    [{ who: 'tom', th: 'มีแฟนหรือยังครับ', en: 'Do you have a girlfriend or boyfriend?', parts: ['have', 'partner', 'yet', 'polite-m'] },
      { who: 'mali', th: 'สามีไปทำงานแล้วค่ะ', en: 'My husband has gone to work.', parts: ['husband', 'go', 'work', 'already', 'polite-f'] },
      { who: 'tom', th: 'แต่งงานสองปีแล้วครับ', en: "I've been married for two years.", parts: ['marry', 'two', 'year', 'already', 'polite-m'] }],
    [{ who: 'mali', th: 'วันนี้ทำอะไรคะ', en: 'What are you doing today?', parts: ['today', 'do', 'what', 'polite-f'] },
      { who: 'tom', th: 'นี่ภรรยาพี่ผมครับ', en: "This is my brother's wife.", parts: ['this', 'wife', 'older-sibling', 'i-m', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'พ่อทำงานที่โรงพยาบาลครับ', en: 'My father works at a hospital.', parts: ['father', 'work', 'at', 'hospital', 'polite-m'] },
      { who: 'tom', th: 'แม่ทำงานที่โรงพยาบาลครับ', en: 'My mother works at a hospital.', parts: ['mother', 'work', 'at', 'hospital', 'polite-m'] },
      { who: 'tom', th: 'แม่ทำงานที่สนามบินครับ', en: 'My mother works at the airport.', parts: ['mother', 'work', 'at', 'airport', 'polite-m'] },
      { who: 'tom', th: 'แม่ทำงานอะไรครับ', en: 'What does your mother do?', parts: ['mother', 'work', 'what', 'polite-m'] },
      { who: 'tom', th: 'พ่อทำงานอะไรครับ', en: 'What does your father do?', parts: ['father', 'work', 'what', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'มีลูกสองคนค่ะ', en: 'I have two children.', parts: ['have', 'child', 'two', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีพี่สองคนค่ะ', en: 'I have two older brothers.', parts: ['have', 'older-sibling', 'two', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีน้องสองคนค่ะ', en: 'I have two younger brothers.', parts: ['have', 'younger-sibling', 'two', 'person', 'polite-f'] },
      { who: 'mali', th: 'มีน้องไหมคะ', en: 'Do you have a younger brother or sister?', parts: ['have', 'younger-sibling', 'question', 'polite-f'] },
      { who: 'mali', th: 'มีพี่ไหมคะ', en: 'Do you have an older brother or sister?', parts: ['have', 'older-sibling', 'question', 'polite-f'] },
      { who: 'mali', th: 'มีลูกไหมคะ', en: 'Do you have children?', parts: ['have', 'child', 'question', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You show Nok a photo of your family. She asks who is who.
  scene: [
    { th: 'นี่ครอบครัวคุณใช่ไหมคะ', en: 'Is this your family?', parts: ['this', 'family', 'you', 'yes', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ใช่ครับ นี่พ่อกับแม่ผมครับ', en: 'Yes. This is my father and my mother.', parts: ['yes', 'polite-m', 'this', 'father', 'and', 'mother', 'i-m', 'polite-m'], pose: 'give' },
      f: { th: 'ใช่ค่ะ นี่พ่อกับแม่ฉันค่ะ', en: 'Yes. This is my father and my mother.', parts: ['yes', 'polite-f', 'this', 'father', 'and', 'mother', 'i-f', 'polite-f'], pose: 'give' } },
    { th: 'นี่ใครคะ น้องใช่ไหมคะ', en: 'Who is this? Your younger brother?', parts: ['this', 'who', 'polite-f', 'younger-sibling', 'yes', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ไม่ใช่ครับ นี่พี่ผมครับ คุณมีพี่ไหมครับ', en: 'No, this is my older brother. Do you have an older brother or sister?', parts: ['not', 'yes', 'polite-m', 'this', 'older-sibling', 'i-m', 'polite-m', 'you', 'have', 'older-sibling', 'question', 'polite-m'], pose: 'self' },
      f: { th: 'ไม่ใช่ค่ะ นี่พี่ฉันค่ะ คุณมีพี่ไหมคะ', en: 'No, this is my older brother. Do you have an older brother or sister?', parts: ['not', 'yes', 'polite-f', 'this', 'older-sibling', 'i-f', 'polite-f', 'you', 'have', 'older-sibling', 'question', 'polite-f'], pose: 'self' } },
    { th: 'ไม่มีค่ะ พี่คุณทำงานอะไรคะ', en: "No, I don't. What does your brother do?", parts: ['not', 'have', 'polite-f', 'older-sibling', 'you', 'work', 'what', 'polite-f'], pose: 'give',
      m: { th: 'เป็นหมอครับ ทำงานที่โรงพยาบาลครับ', en: 'He is a doctor. He works at a hospital.', parts: ['be', 'doctor', 'polite-m', 'work', 'at', 'hospital', 'polite-m'], pose: 'thumb' },
      f: { th: 'เป็นหมอค่ะ ทำงานที่โรงพยาบาลค่ะ', en: 'He is a doctor. He works at a hospital.', parts: ['be', 'doctor', 'polite-f', 'work', 'at', 'hospital', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'พี่ของทอมทำงานอะไรครับ', en: 'What does your brother do, Tom?', parts: ['older-sibling', 'of', 'tom', 'work', 'what', 'polite-m'], pose: 'give', answer: { th: 'เป็นหมอครับ', en: 'He is a doctor.', parts: ['be', 'doctor', 'polite-m'] } },
        f: { who: 'lek', th: 'พี่ของมะลิทำงานอะไรครับ', en: 'What does your brother do, Mali?', parts: ['older-sibling', 'of', 'mali', 'work', 'what', 'polite-m'], pose: 'give', answer: { th: 'เป็นหมอค่ะ', en: 'He is a doctor.', parts: ['be', 'doctor', 'polite-f'] } } },
      { m: { who: 'lek', th: 'นกมีพี่ไหมครับ', en: 'Does Nok have an older brother or sister?', parts: ['nok', 'have', 'older-sibling', 'question', 'polite-m'], pose: 'give', answer: { th: 'ไม่มีครับ', en: "No, she doesn't.", parts: ['not', 'have', 'polite-m'] } },
        f: { who: 'lek', th: 'นกมีพี่ไหมครับ', en: 'Does Nok have an older brother or sister?', parts: ['nok', 'have', 'older-sibling', 'question', 'polite-m'], pose: 'give', answer: { th: 'ไม่มีค่ะ', en: "No, she doesn't.", parts: ['not', 'have', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณมีพี่น้องกี่คนครับ', en: 'How many brothers and sisters do you have?', parts: ['you', 'have', 'older-sibling', 'younger-sibling', 'how-many', 'person', 'polite-m'], pose: 'give', answer: { th: 'มีสองคนครับ', en: 'Two.', parts: ['have', 'two', 'person', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณมีพี่น้องกี่คนครับ', en: 'How many brothers and sisters do you have?', parts: ['you', 'have', 'older-sibling', 'younger-sibling', 'how-many', 'person', 'polite-m'], pose: 'give', answer: { th: 'มีหนึ่งคนค่ะ', en: 'One.', parts: ['have', 'one', 'person', 'polite-f'] } } }
    ]
  }
});
