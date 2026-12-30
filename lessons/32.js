// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson32',
  topic: 'Travel and saying goodbye',
  title: 'Looking back, saying goodbye',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'home',
  things: [['glass', 62, 352], ['frame', 338, 346]],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Just and soon are kept apart. Nok also means bird.
  groups: [
    ['photo', 'elephant', 'everyone'],
    ['smile', 'monkey', 'just'],
    ['dog', 'ready', 'cat'],
    ['miss-someone', 'plan', 'soon'],
    ['good-luck', 'bird', 'visit']
  ],
  flow: [
    [{ who: 'tom', th: 'ขอดูรูปหน่อยครับ', en: 'May I see the photos, please?', parts: ['ask-for', 'look', 'photo', 'softly', 'polite-m'] },
      { who: 'mali', th: 'ช้างกินกล้วยค่ะ', en: 'The elephant is eating a banana.', parts: ['elephant', 'eat', 'banana', 'polite-f'] },
      { who: 'tom', th: 'ทุกคนมาหรือยังครับ', en: 'Is everyone here yet?', parts: ['everyone', 'come', 'yet', 'polite-m'] }],
    [{ who: 'mali', th: 'ยิ้มหน่อยนะคะ', en: 'Smile, please.', parts: ['smile', 'softly', 'na', 'polite-f'] },
      { who: 'tom', th: 'เคยเห็นลิงไหมครับ', en: 'Have you ever seen a monkey?', parts: ['ever', 'see', 'monkey', 'question', 'polite-m'] },
      { who: 'mali', th: 'เพิ่งถึงสนามบินค่ะ', en: "I've just arrived at the airport.", parts: ['just', 'arrive', 'airport', 'polite-f'] }],
    [{ who: 'mali', th: 'ลูกรักหมามากค่ะ', en: 'My child loves the dog very much.', parts: ['child', 'love', 'dog', 'very', 'polite-f'] },
      { who: 'tom', th: 'พร้อมไปหรือยังครับ', en: 'Are you ready to go?', parts: ['ready', 'go', 'yet', 'polite-m'] },
      { who: 'mali', th: 'แมวชอบกินปลาค่ะ', en: 'Cats like eating fish.', parts: ['cat', 'like', 'eat', 'fish', 'polite-f'] }],
    [{ who: 'mali', th: 'คิดถึงคุณมากค่ะ', en: 'I miss you very much.', parts: ['miss-someone', 'you', 'very', 'polite-f'] },
      { who: 'tom', th: 'พรุ่งนี้มีแผนไหมครับ', en: 'Do you have plans for tomorrow?', parts: ['tomorrow', 'have', 'plan', 'question', 'polite-m'] },
      { who: 'mali', th: 'จะมาอีกเร็วๆนี้ค่ะ', en: "I'll come again soon.", parts: ['will', 'come', 'more', 'soon', 'polite-f'] }],
    [{ who: 'tom', th: 'โชคดีนะครับ', en: 'Good luck!', parts: ['good-luck', 'na', 'polite-m'] },
      { who: 'mali', th: 'นกอยู่บนต้นไม้ค่ะ', en: 'The bird is in the tree.', parts: ['bird', 'be-at', 'on', 'tree', 'polite-f'] },
      { who: 'tom', th: 'ไปเยี่ยมแม่ทุกอาทิตย์ครับ', en: 'I visit my mother every week.', parts: ['visit', 'mother', 'every', 'week', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'แมวนอนใต้โต๊ะครับ', en: 'The cat is sleeping under the table.', parts: ['cat', 'sleep', 'under', 'table', 'polite-m'] },
      { who: 'tom', th: 'แมวนอนใต้เก้าอี้ครับ', en: 'The cat is sleeping under the chair.', parts: ['cat', 'sleep', 'under', 'chair', 'polite-m'] },
      { who: 'tom', th: 'เห็นแมวใต้เก้าอี้ครับ', en: 'I see a cat under the chair.', parts: ['see', 'cat', 'under', 'chair', 'polite-m'] },
      { who: 'tom', th: 'เห็นหมาใต้เก้าอี้ครับ', en: 'I see a dog under the chair.', parts: ['see', 'dog', 'under', 'chair', 'polite-m'] },
      { who: 'tom', th: 'เห็นหมาใต้โต๊ะครับ', en: 'I see a dog under the table.', parts: ['see', 'dog', 'under', 'table', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ฉันจะคิดถึงคุณค่ะ', en: "I'll miss you.", parts: ['i-f', 'will', 'miss-someone', 'you', 'polite-f'] },
      { who: 'mali', th: 'ฉันจะไปเยี่ยมคุณค่ะ', en: "I'll visit you.", parts: ['i-f', 'will', 'visit', 'you', 'polite-f'] },
      { who: 'mali', th: 'ฉันจะไปเยี่ยมทุกคนค่ะ', en: "I'll visit everyone.", parts: ['i-f', 'will', 'visit', 'everyone', 'polite-f'] },
      { who: 'mali', th: 'ฉันจะคิดถึงทุกคนค่ะ', en: "I'll miss everyone.", parts: ['i-f', 'will', 'miss-someone', 'everyone', 'polite-f'] },
      { who: 'mali', th: 'ฉันคิดถึงทุกคนมากค่ะ', en: 'I miss everyone very much.', parts: ['i-f', 'miss-someone', 'everyone', 'very', 'polite-f'] },
      { who: 'mali', th: 'ฉันคิดถึงคุณมากค่ะ', en: 'I miss you very much.', parts: ['i-f', 'miss-someone', 'you', 'very', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Your last day. You look at your photos with Nok and say goodbye.
  scene: [
    { th: 'ดูรูปกันนะคะ', en: "Let's look at the photos.", parts: ['look', 'photo', 'each-other', 'na', 'polite-f'], pose: 'give',
      m: { th: 'ช้างใหญ่มากครับ ทุกคนยิ้มครับ', en: 'The elephant is very big. Everyone is smiling.', parts: ['elephant', 'big', 'very', 'polite-m', 'everyone', 'smile', 'polite-m'], pose: 'give' },
      f: { th: 'ช้างใหญ่มากค่ะ ทุกคนยิ้มค่ะ', en: 'The elephant is very big. Everyone is smiling.', parts: ['elephant', 'big', 'very', 'polite-f', 'everyone', 'smile', 'polite-f'], pose: 'give' } },
    { th: 'จะกลับบ้านเมื่อไหร่คะ', en: 'When are you going home?', parts: ['will', 'go-back', 'home', 'when', 'polite-f'], pose: 'give',
      m: { th: 'พรุ่งนี้ครับ ผมจะคิดถึงทุกคนครับ', en: "Tomorrow. I'll miss everyone.", parts: ['tomorrow', 'polite-m', 'i-m', 'will', 'miss-someone', 'everyone', 'polite-m'], pose: 'heart' },
      f: { th: 'พรุ่งนี้ค่ะ ฉันจะคิดถึงทุกคนค่ะ', en: "Tomorrow. I'll miss everyone.", parts: ['tomorrow', 'polite-f', 'i-f', 'will', 'miss-someone', 'everyone', 'polite-f'], pose: 'heart' } },
    { th: 'ฉันก็จะคิดถึงคุณค่ะ เจอกันเร็วๆนี้นะคะ', en: "I'll miss you too. See you soon!", parts: ['i-f', 'also', 'will', 'miss-someone', 'you', 'polite-f', 'meet', 'each-other', 'soon', 'na', 'polite-f'], pose: 'wai',
      m: { th: 'ขอบคุณมากครับ โชคดีนะครับ', en: 'Thank you very much. Good luck!', parts: ['thanks', 'very', 'polite-m', 'good-luck', 'na', 'polite-m'], pose: 'wave' },
      f: { th: 'ขอบคุณมากค่ะ โชคดีนะคะ', en: 'Thank you very much. Good luck!', parts: ['thanks', 'very', 'polite-f', 'good-luck', 'na', 'polite-f'], pose: 'wave' } }
  ],
  questions: {
    about: [
      { m: { who: 'lek', th: 'ทอมจะกลับบ้านเมื่อไหร่ครับ', en: 'When are you going home, Tom?', parts: ['tom', 'will', 'go-back', 'home', 'when', 'polite-m'], pose: 'give', answer: { th: 'พรุ่งนี้ครับ', en: 'Tomorrow.', parts: ['tomorrow', 'polite-m'] } },
        f: { who: 'lek', th: 'มะลิจะกลับบ้านเมื่อไหร่ครับ', en: 'When are you going home, Mali?', parts: ['mali', 'will', 'go-back', 'home', 'when', 'polite-m'], pose: 'give', answer: { th: 'พรุ่งนี้ค่ะ', en: 'Tomorrow.', parts: ['tomorrow', 'polite-f'] } } },
      { m: { who: 'lek', th: 'ในรูปมีอะไรครับ', en: 'What is in the photo?', parts: ['in', 'photo', 'have', 'what', 'polite-m'], pose: 'give', answer: { th: 'มีช้างครับ', en: 'An elephant.', parts: ['have', 'elephant', 'polite-m'] } },
        f: { who: 'lek', th: 'ในรูปมีอะไรครับ', en: 'What is in the photo?', parts: ['in', 'photo', 'have', 'what', 'polite-m'], pose: 'give', answer: { th: 'มีช้างค่ะ', en: 'An elephant.', parts: ['have', 'elephant', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'lek', th: 'คุณเคยไปเชียงใหม่ไหมครับ', en: 'Have you ever been to Chiang Mai?', parts: ['you', 'ever', 'go', 'chiang-mai', 'question', 'polite-m'], pose: 'give', answer: { th: 'เคยไปครับ', en: 'Yes, I have.', parts: ['ever', 'go', 'polite-m'] } },
        f: { who: 'lek', th: 'คุณเคยไปเชียงใหม่ไหมครับ', en: 'Have you ever been to Chiang Mai?', parts: ['you', 'ever', 'go', 'chiang-mai', 'question', 'polite-m'], pose: 'give', answer: { th: 'ยังไม่เคยไปค่ะ', en: 'No, not yet.', parts: ['not-yet', 'not', 'ever', 'go', 'polite-f'] } } }
    ]
  }
});
