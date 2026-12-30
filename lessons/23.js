// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson23',
  topic: 'Living here',
  title: 'Free time',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'street',
  things: [],
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Song and sing, film and book, fun and boring, play and dance are kept apart.
  groups: [
    ['film', 'fun', 'play'],
    ['swim', 'football', 'often'],
    ['song', 'run', 'also'],
    ['book', 'learn', 'boring'],
    ['take-photo', 'together', 'dance'],
    ['sing', 'see']
  ],
  flow: [
    [{ who: 'tom', th: 'ไปดูหนังกันครับ', en: "Let's go and see a film.", parts: ['go', 'look', 'film', 'each-other', 'polite-m'] },
      { who: 'mali', th: 'หนังสนุกมากค่ะ', en: 'The film is a lot of fun.', parts: ['film', 'fun', 'very', 'polite-f'] },
      { who: 'tom', th: 'เล่นกับลูกครับ', en: "I'm playing with my child.", parts: ['play', 'and', 'child', 'polite-m'] }],
    [{ who: 'mali', th: 'ไปว่ายน้ำบ่อยไหมคะ', en: 'Do you go swimming often?', parts: ['go', 'swim', 'often', 'question', 'polite-f'] },
      { who: 'tom', th: 'เล่นฟุตบอลทุกอาทิตย์ครับ', en: 'I play football every week.', parts: ['play', 'football', 'every', 'week', 'polite-m'] }],
    [{ who: 'mali', th: 'ชอบฟังเพลงไทยค่ะ', en: 'I like listening to Thai songs.', parts: ['like', 'listen', 'song', 'thai', 'polite-f'] },
      { who: 'tom', th: 'ตอนเช้าไปวิ่งครับ', en: 'In the morning I go running.', parts: ['morning', 'go', 'run', 'polite-m'] },
      { who: 'mali', th: 'ฉันก็ชอบว่ายน้ำค่ะ', en: 'I like swimming too.', parts: ['i-f', 'also', 'like', 'swim', 'polite-f'] }],
    [{ who: 'tom', th: 'เรียนภาษาไทยครับ', en: "I'm learning Thai.", parts: ['learn', 'language', 'thai', 'polite-m'] },
      { who: 'mali', th: 'อ่านหนังสือก่อนนอนค่ะ', en: 'I read a book before I go to sleep.', parts: ['read', 'book', 'before', 'sleep', 'polite-f'] },
      { who: 'tom', th: 'หนังน่าเบื่อมากครับ', en: 'The film is very boring.', parts: ['film', 'boring', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'ช่วยถ่ายรูปให้หน่อยค่ะ', en: 'Take a photo of us, please.', parts: ['help', 'take-photo', 'give', 'softly', 'polite-f'] },
      { who: 'tom', th: 'กินข้าวด้วยกันไหมครับ', en: 'Shall we eat together?', parts: ['eat', 'rice', 'together', 'question', 'polite-m'] },
      { who: 'mali', th: 'ฉันไม่ชอบเต้นค่ะ', en: "I don't like dancing.", parts: ['i-f', 'not', 'like', 'dance', 'polite-f'] }],
    [{ who: 'tom', th: 'ร้องเพลงด้วยกันนะครับ', en: "Let's sing together, okay?", parts: ['sing', 'together', 'na', 'polite-m'] },
      { who: 'mali', th: 'เห็นไฟแดงไหมคะ', en: 'Do you see the traffic light?', parts: ['see', 'traffic-light', 'question', 'polite-f'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'หนังสนุกไหมครับ', en: 'Is the film fun?', parts: ['film', 'fun', 'question', 'polite-m'] },
      { who: 'tom', th: 'หนังน่าเบื่อไหมครับ', en: 'Is the film boring?', parts: ['film', 'boring', 'question', 'polite-m'] },
      { who: 'tom', th: 'หนังสือน่าเบื่อไหมครับ', en: 'Is the book boring?', parts: ['book', 'boring', 'question', 'polite-m'] },
      { who: 'tom', th: 'หนังสือน่าเบื่อมากครับ', en: 'The book is very boring.', parts: ['book', 'boring', 'very', 'polite-m'] },
      { who: 'tom', th: 'หนังสือสนุกมากครับ', en: 'The book is a lot of fun.', parts: ['book', 'fun', 'very', 'polite-m'] },
      { who: 'tom', th: 'หนังสนุกมากครับ', en: 'The film is a lot of fun.', parts: ['film', 'fun', 'very', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ฉันชอบว่ายน้ำค่ะ', en: 'I like swimming.', parts: ['i-f', 'like', 'swim', 'polite-f'] },
      { who: 'mali', th: 'ฉันก็ชอบว่ายน้ำค่ะ', en: 'I like swimming too.', parts: ['i-f', 'also', 'like', 'swim', 'polite-f'] },
      { who: 'mali', th: 'ฉันก็ชอบเต้นค่ะ', en: 'I like dancing too.', parts: ['i-f', 'also', 'like', 'dance', 'polite-f'] },
      { who: 'mali', th: 'ฉันไม่ชอบเต้นค่ะ', en: "I don't like dancing.", parts: ['i-f', 'not', 'like', 'dance', 'polite-f'] },
      { who: 'mali', th: 'ฉันไม่ชอบว่ายน้ำค่ะ', en: "I don't like swimming.", parts: ['i-f', 'not', 'like', 'swim', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Lek asks what you like doing. You agree on something for the weekend.
  scene: [
    { th: 'คุณชอบทำอะไรครับ', en: 'What do you like doing?', parts: ['you', 'like', 'do', 'what', 'polite-m'], pose: 'give',
      m: { th: 'ชอบว่ายน้ำครับ แล้วคุณล่ะครับ', en: 'I like swimming. And you?', parts: ['like', 'swim', 'polite-m', 'and-you', 'polite-m'], pose: 'give' },
      f: { th: 'ชอบว่ายน้ำค่ะ แล้วคุณล่ะคะ', en: 'I like swimming. And you?', parts: ['like', 'swim', 'polite-f', 'and-you', 'polite-f'], pose: 'give' } },
    { th: 'ผมชอบเล่นฟุตบอลครับ เล่นทุกอาทิตย์ครับ', en: 'I like playing football. I play every week.', parts: ['i-m', 'like', 'play', 'football', 'polite-m', 'play', 'every', 'week', 'polite-m'], pose: 'self',
      m: { th: 'ผมก็ชอบฟุตบอลครับ แต่วิ่งไม่เร็วครับ', en: "I like football too. But I don't run fast.", parts: ['i-m', 'also', 'like', 'football', 'polite-m', 'but', 'run', 'not', 'fast', 'polite-m'], pose: 'fan' },
      f: { th: 'ฉันก็ชอบฟุตบอลค่ะ แต่วิ่งไม่เร็วค่ะ', en: "I like football too. But I don't run fast.", parts: ['i-f', 'also', 'like', 'football', 'polite-f', 'but', 'run', 'not', 'fast', 'polite-f'], pose: 'fan' } },
    { th: 'ไม่เป็นไรครับ วันเสาร์เล่นด้วยกันไหมครับ', en: 'Never mind. Shall we play together on Saturday?', parts: ['never-mind', 'polite-m', 'saturday', 'play', 'together', 'question', 'polite-m'], pose: 'give',
      m: { th: 'ได้ครับ แล้วก็ไปกินข้าวกันครับ', en: "All right. And then we'll go and eat.", parts: ['can', 'polite-m', 'then', 'go', 'eat', 'rice', 'each-other', 'polite-m'], pose: 'thumb' },
      f: { th: 'ได้ค่ะ แล้วก็ไปกินข้าวกันค่ะ', en: "All right. And then we'll go and eat.", parts: ['can', 'polite-f', 'then', 'go', 'eat', 'rice', 'each-other', 'polite-f'], pose: 'thumb' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'เล็กชอบทำอะไรคะ', en: 'What does Lek like doing?', parts: ['lek', 'like', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชอบเล่นฟุตบอลครับ', en: 'He likes playing football.', parts: ['like', 'play', 'football', 'polite-m'] } },
        f: { who: 'nok', th: 'เล็กชอบทำอะไรคะ', en: 'What does Lek like doing?', parts: ['lek', 'like', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชอบเล่นฟุตบอลค่ะ', en: 'He likes playing football.', parts: ['like', 'play', 'football', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมวิ่งเร็วไหมคะ', en: 'Do you run fast, Tom?', parts: ['tom', 'run', 'fast', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่เร็วครับ', en: "No, I don't.", parts: ['not', 'fast', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิวิ่งเร็วไหมคะ', en: 'Do you run fast, Mali?', parts: ['mali', 'run', 'fast', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่เร็วค่ะ', en: "No, I don't.", parts: ['not', 'fast', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'วันเสาร์วันอาทิตย์คุณชอบทำอะไรคะ', en: 'What do you like doing on Saturday and Sunday?', parts: ['saturday', 'sunday', 'you', 'like', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชอบดูหนังครับ', en: 'I like watching films.', parts: ['like', 'look', 'film', 'polite-m'] } },
        f: { who: 'nok', th: 'วันเสาร์วันอาทิตย์คุณชอบทำอะไรคะ', en: 'What do you like doing on Saturday and Sunday?', parts: ['saturday', 'sunday', 'you', 'like', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'ชอบไปว่ายน้ำค่ะ', en: 'I like going swimming.', parts: ['like', 'go', 'swim', 'polite-f'] } } }
    ]
  }
});
