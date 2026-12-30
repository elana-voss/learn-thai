// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson26',
  topic: 'People and town',
  title: 'Work and study',
  cast: { tom: { voice: 'm' }, neighbour: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'street',
  things: [],
  left: 'tom', right: 'neighbour', guest: 'nok',
  partner: 'neighbour',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Difficult and easy, pupil and university student are kept apart.
  groups: [
    ['job', 'company', 'start'],
    ['school', 'teacher', 'difficult'],
    ['busy', 'office', 'student'],
    ['easy', 'computer', 'customer'],
    ['uni-student', 'internet']
  ],
  flow: [
    [{ who: 'tom', th: 'หางานใหม่ครับ', en: "I'm looking for a new job.", parts: ['look-for', 'job', 'new', 'polite-m'] },
      { who: 'mali', th: 'บริษัทอยู่ใกล้สถานีค่ะ', en: 'The company is near the station.', parts: ['company', 'be-at', 'near', 'station', 'polite-f'] },
      { who: 'tom', th: 'เริ่มทำงานแปดโมงครับ', en: 'I start work at eight.', parts: ['start', 'work', 'eight', 'oclock', 'polite-m'] }],
    [{ who: 'mali', th: 'ลูกไปโรงเรียนแล้วค่ะ', en: 'The child has gone to school.', parts: ['child', 'go', 'school', 'already', 'polite-f'] },
      { who: 'tom', th: 'อยากเป็นครูครับ', en: "I'd like to be a teacher.", parts: ['want-to', 'be', 'teacher', 'polite-m'] },
      { who: 'mali', th: 'ภาษาไทยยากไหมคะ', en: 'Is Thai difficult?', parts: ['language', 'thai', 'difficult', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'วันนี้ยุ่งมากครับ', en: "I'm very busy today.", parts: ['today', 'busy', 'very', 'polite-m'] },
      { who: 'mali', th: 'ไปออฟฟิศทุกวันค่ะ', en: 'I go to the office every day.', parts: ['go', 'office', 'every', 'day', 'polite-f'] },
      { who: 'tom', th: 'มีนักเรียนยี่สิบคนครับ', en: 'There are twenty pupils.', parts: ['have', 'student', 'twenty', 'person', 'polite-m'] }],
    [{ who: 'mali', th: 'ภาษาอังกฤษง่ายกว่าค่ะ', en: 'English is easier.', parts: ['language', 'english', 'easy', 'more-than', 'polite-f'] },
      { who: 'tom', th: 'คอมพิวเตอร์เสียแล้วครับ', en: 'The computer is broken.', parts: ['computer', 'broken', 'already', 'polite-m'] },
      { who: 'mali', th: 'ยุ่งเพราะลูกค้าเยอะค่ะ', en: "I'm busy because there are a lot of customers.", parts: ['busy', 'because', 'customer', 'a-lot', 'polite-f'] }],
    [{ who: 'tom', th: 'น้องเป็นนักศึกษาครับ', en: 'My younger brother is a university student.', parts: ['younger-sibling', 'be', 'uni-student', 'polite-m'] },
      { who: 'mali', th: 'บ้านไม่มีอินเทอร์เน็ตค่ะ', en: "There's no internet at home.", parts: ['home', 'not', 'have', 'internet', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'mali', th: 'ฉันเป็นครูค่ะ', en: "I'm a teacher.", parts: ['i-f', 'be', 'teacher', 'polite-f'] },
      { who: 'mali', th: 'ฉันอยากเป็นครูค่ะ', en: "I'd like to be a teacher.", parts: ['i-f', 'want-to', 'be', 'teacher', 'polite-f'] },
      { who: 'mali', th: 'น้องอยากเป็นครูค่ะ', en: 'My younger brother would like to be a teacher.', parts: ['younger-sibling', 'want-to', 'be', 'teacher', 'polite-f'] },
      { who: 'mali', th: 'น้องเป็นนักศึกษาค่ะ', en: 'My younger brother is a university student.', parts: ['younger-sibling', 'be', 'uni-student', 'polite-f'] },
      { who: 'mali', th: 'พี่เป็นนักศึกษาค่ะ', en: 'My older brother is a university student.', parts: ['older-sibling', 'be', 'uni-student', 'polite-f'] },
      { who: 'mali', th: 'พี่เป็นครูค่ะ', en: 'My older brother is a teacher.', parts: ['older-sibling', 'be', 'teacher', 'polite-f'] }
    ],
    [
      { who: 'tom', th: 'อยากพูดไทยได้ครับ', en: "I'd like to be able to speak Thai.", parts: ['want-to', 'speak', 'thai', 'can', 'polite-m'] },
      { who: 'tom', th: 'พูดไทยยากไหมครับ', en: 'Is it difficult to speak Thai?', parts: ['speak', 'thai', 'difficult', 'question', 'polite-m'] },
      { who: 'tom', th: 'พูดไทยไม่ยากครับ', en: "It isn't difficult to speak Thai.", parts: ['speak', 'thai', 'not', 'difficult', 'polite-m'] },
      { who: 'tom', th: 'พูดไทยไม่ได้ครับ', en: "I can't speak Thai.", parts: ['speak', 'thai', 'not', 'can', 'polite-m'] },
      { who: 'tom', th: 'พูดไทยได้ไหมครับ', en: 'Can you speak Thai?', parts: ['speak', 'thai', 'can', 'question', 'polite-m'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You meet a new neighbour. You ask each other about your work.
  scene: [
    { th: 'สวัสดีครับ คุณทำงานอะไรครับ', en: 'Hello. What do you do?', parts: ['hello', 'polite-m', 'you', 'work', 'what', 'polite-m'], pose: 'wai',
      m: { th: 'เป็นครูครับ แล้วคุณล่ะครับ', en: "I'm a teacher. And you?", parts: ['be', 'teacher', 'polite-m', 'and-you', 'polite-m'], pose: 'self' },
      f: { th: 'เป็นครูค่ะ แล้วคุณล่ะคะ', en: "I'm a teacher. And you?", parts: ['be', 'teacher', 'polite-f', 'and-you', 'polite-f'], pose: 'self' } },
    { th: 'ผมทำงานที่บริษัทคอมพิวเตอร์ครับ', en: 'I work at a computer company.', parts: ['i-m', 'work', 'at', 'company', 'computer', 'polite-m'], pose: 'self',
      m: { th: 'งานยากไหมครับ เริ่มงานกี่โมงครับ', en: 'Is the job difficult? What time do you start?', parts: ['job', 'difficult', 'question', 'polite-m', 'start', 'job', 'how-many', 'oclock', 'polite-m'], pose: 'give' },
      f: { th: 'งานยากไหมคะ เริ่มงานกี่โมงคะ', en: 'Is the job difficult? What time do you start?', parts: ['job', 'difficult', 'question', 'polite-f', 'start', 'job', 'how-many', 'oclock', 'polite-f'], pose: 'give' } },
    { th: 'ไม่ยากครับ แต่เริ่มเจ็ดโมงทุกวันครับ', en: "It isn't difficult. But I start at seven every day.", parts: ['not', 'difficult', 'polite-m', 'but', 'start', 'seven', 'oclock', 'every', 'day', 'polite-m'], pose: 'fan',
      m: { th: 'ผมเริ่มแปดโมงครับ แต่นักเรียนเยอะครับ', en: 'I start at eight. But there are a lot of pupils.', parts: ['i-m', 'start', 'eight', 'oclock', 'polite-m', 'but', 'student', 'a-lot', 'polite-m'], pose: 'self' },
      f: { th: 'ฉันเริ่มแปดโมงค่ะ แต่นักเรียนเยอะค่ะ', en: 'I start at eight. But there are a lot of pupils.', parts: ['i-f', 'start', 'eight', 'oclock', 'polite-f', 'but', 'student', 'a-lot', 'polite-f'], pose: 'self' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมทำงานอะไรคะ', en: 'What do you do, Tom?', parts: ['tom', 'work', 'what', 'polite-f'], pose: 'give', answer: { th: 'เป็นครูครับ', en: "I'm a teacher.", parts: ['be', 'teacher', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิทำงานอะไรคะ', en: 'What do you do, Mali?', parts: ['mali', 'work', 'what', 'polite-f'], pose: 'give', answer: { th: 'เป็นครูค่ะ', en: "I'm a teacher.", parts: ['be', 'teacher', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมเริ่มงานกี่โมงคะ', en: 'What time do you start, Tom?', parts: ['tom', 'start', 'job', 'how-many', 'oclock', 'polite-f'], pose: 'give', answer: { th: 'แปดโมงครับ', en: 'At eight.', parts: ['eight', 'oclock', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิเริ่มงานกี่โมงคะ', en: 'What time do you start, Mali?', parts: ['mali', 'start', 'job', 'how-many', 'oclock', 'polite-f'], pose: 'give', answer: { th: 'แปดโมงค่ะ', en: 'At eight.', parts: ['eight', 'oclock', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณทำงานที่ไหนคะ', en: 'Where do you work?', parts: ['you', 'work', 'where', 'polite-f'], pose: 'give', answer: { th: 'ทำงานที่โรงพยาบาลครับ', en: 'At a hospital.', parts: ['work', 'at', 'hospital', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณทำงานที่ไหนคะ', en: 'Where do you work?', parts: ['you', 'work', 'where', 'polite-f'], pose: 'give', answer: { th: 'ทำงานที่บ้านค่ะ', en: 'At home.', parts: ['work', 'at', 'home', 'polite-f'] } } }
    ]
  }
});
