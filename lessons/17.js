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
    ['work', 'younger-sibling', 'child'],
    ['age', 'year', 'partner'],
    ['husband', 'marry'],
    ['wife', 'do']
  ],
  flow: [
    [{ who: 'tom', th: 'นี่ครอบครัวผมครับ', en: 'This is my family.', parts: ['this', 'family', 'i-m', 'polite-m'] },
      { who: 'mali', th: 'นี่พ่อฉันค่ะ', en: 'This is my father.', parts: ['this', 'father', 'i-f', 'polite-f'] },
      { who: 'tom', th: 'เขาเป็นเพื่อนผมครับ', en: 'He is my friend.', parts: ['he-she', 'be', 'friend', 'i-m', 'polite-m'] }],
    [{ who: 'mali', th: 'แม่ของฉันค่ะ', en: 'My mother.', parts: ['mother', 'of', 'i-f', 'polite-f'] },
      { who: 'tom', th: 'มีพี่สองคนครับ', en: 'I have two older brothers.', parts: ['have', 'older-sibling', 'two', 'person', 'polite-m'] }],
    [{ who: 'mali', th: 'พ่อทำงานที่ไหนคะ', en: 'Where does your father work?', parts: ['father', 'work', 'where', 'polite-f'] },
      { who: 'tom', th: 'น้องทำงานแล้วครับ', en: 'My younger brother has a job.', parts: ['younger-sibling', 'work', 'already', 'polite-m'] },
      { who: 'mali', th: 'มีลูกกี่คนคะ', en: 'How many children do you have?', parts: ['have', 'child', 'how-many', 'person', 'polite-f'] }],
    [{ who: 'tom', th: 'อายุเท่าไหร่ครับ', en: 'How old are you?', parts: ['age', 'how-much', 'polite-m'] },
      { who: 'mali', th: 'อายุสามสิบปีค่ะ', en: "I'm thirty.", parts: ['age', 'three', 'ten', 'year', 'polite-f'] },
      { who: 'tom', th: 'มีแฟนหรือยังครับ', en: 'Do you have a girlfriend or boyfriend?', parts: ['have', 'partner', 'yet', 'polite-m'] }],
    [{ who: 'mali', th: 'แต่งงานแล้วค่ะ', en: "I'm married.", parts: ['marry', 'already', 'polite-f'] },
      { who: 'tom', th: 'สามีอยู่ที่ไหนครับ', en: 'Where is your husband?', parts: ['husband', 'be-at', 'where', 'polite-m'] }],
    [{ who: 'mali', th: 'ทำอะไรคะ', en: 'What are you doing?', parts: ['do', 'what', 'polite-f'] },
      { who: 'tom', th: 'นี่ภรรยาผมครับ', en: 'This is my wife.', parts: ['this', 'wife', 'i-m', 'polite-m'] }]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You show Nok a photo of your family. She asks who is who.
  scene: [
    { th: 'นี่ครอบครัวคุณใช่ไหมคะ', en: 'Is this your family?', parts: ['this', 'family', 'you', 'yes', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ใช่ครับ นี่พ่อกับแม่ผมครับ', en: 'Yes. This is my father and my mother.', parts: ['yes', 'polite-m', 'this', 'father', 'and', 'mother', 'i-m', 'polite-m'], pose: 'give' },
      f: { th: 'ใช่ค่ะ นี่พ่อกับแม่ฉันค่ะ', en: 'Yes. This is my father and my mother.', parts: ['yes', 'polite-f', 'this', 'father', 'and', 'mother', 'i-f', 'polite-f'], pose: 'give' } },
    { th: 'นี่ใครคะ น้องใช่ไหมคะ', en: 'Who is this? Your younger brother?', parts: ['this', 'who', 'polite-f', 'younger-sibling', 'yes', 'question', 'polite-f'], pose: 'give',
      m: { th: 'ไม่ใช่ครับ นี่พี่ผมครับ', en: 'No, this is my older brother.', parts: ['not', 'yes', 'polite-m', 'this', 'older-sibling', 'i-m', 'polite-m'], pose: 'self' },
      f: { th: 'ไม่ใช่ค่ะ นี่พี่ฉันค่ะ', en: 'No, this is my older brother.', parts: ['not', 'yes', 'polite-f', 'this', 'older-sibling', 'i-f', 'polite-f'], pose: 'self' } },
    { th: 'พี่คุณทำงานอะไรคะ', en: 'What does your brother do?', parts: ['older-sibling', 'you', 'work', 'what', 'polite-f'], pose: 'give',
      m: { th: 'พี่เป็นหมอครับ', en: 'He is a doctor.', parts: ['older-sibling', 'be', 'doctor', 'polite-m'], pose: 'thumb' },
      f: { th: 'พี่เป็นหมอค่ะ', en: 'He is a doctor.', parts: ['older-sibling', 'be', 'doctor', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'พี่ของทอมทำงานอะไรครับ', en: 'What does your brother do, Tom?', parts: ['older-sibling', 'of', 'tom', 'work', 'what', 'polite-m'], pose: 'give', answer: { th: 'เป็นหมอครับ', en: 'He is a doctor.', parts: ['be', 'doctor', 'polite-m'] } },
        f: { who: 'lek', th: 'พี่ของมะลิทำงานอะไรครับ', en: 'What does your brother do, Mali?', parts: ['older-sibling', 'of', 'mali', 'work', 'what', 'polite-m'], pose: 'give', answer: { th: 'เป็นหมอค่ะ', en: 'He is a doctor.', parts: ['be', 'doctor', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ทอมมีพี่ไหมครับ', en: 'Do you have an older brother, Tom?', parts: ['tom', 'have', 'older-sibling', 'question', 'polite-m'], pose: 'give', answer: { th: 'มีครับ', en: 'Yes, I do.', parts: ['have', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิมีพี่ไหมครับ', en: 'Do you have an older brother, Mali?', parts: ['mali', 'have', 'older-sibling', 'question', 'polite-m'], pose: 'give', answer: { th: 'มีค่ะ', en: 'Yes, I do.', parts: ['have', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณมีพี่น้องกี่คนครับ', en: 'How many brothers and sisters do you have?', parts: ['you', 'have', 'older-sibling', 'younger-sibling', 'how-many', 'person', 'polite-m'], pose: 'give', answer: { th: 'มีสองคนครับ', en: 'Two.', parts: ['have', 'two', 'person', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณมีพี่น้องกี่คนครับ', en: 'How many brothers and sisters do you have?', parts: ['you', 'have', 'older-sibling', 'younger-sibling', 'how-many', 'person', 'polite-m'], pose: 'give', answer: { th: 'มีหนึ่งคนค่ะ', en: 'One.', parts: ['have', 'one', 'person', 'polite-f'] } } }
    ]
  }
});
