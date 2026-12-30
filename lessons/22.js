// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson22',
  topic: 'Living here',
  title: 'Weather and nature',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'street',
  things: [],
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Why and because are kept apart, and so are rain and rainy season.
  groups: [
    ['weather', 'sea', 'sunshine'],
    ['rain', 'umbrella', 'if'],
    ['island', 'maybe', 'mountain'],
    ['why', 'river', 'cold-weather'],
    ['because', 'rainy-season', 'tree']
  ],
  flow: [
    [{ who: 'tom', th: 'วันนี้อากาศดีมากครับ', en: 'The weather is very good today.', parts: ['today', 'weather', 'good', 'very', 'polite-m'] },
      { who: 'mali', th: 'อยากไปทะเลค่ะ', en: "I'd like to go to the sea.", parts: ['want-to', 'go', 'sea', 'polite-f'] },
      { who: 'tom', th: 'แดดร้อนมากครับ', en: 'The sun is very hot.', parts: ['sunshine', 'hot', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'ฝนตกรถติดมากค่ะ', en: "It's raining, there's a lot of traffic.", parts: ['rain', 'traffic-jam', 'very', 'polite-f'] },
      { who: 'tom', th: 'มีร่มไหมครับ', en: 'Do you have an umbrella?', parts: ['have', 'umbrella', 'question', 'polite-m'] },
      { who: 'mali', th: 'ถ้าฝนตกไม่ไปค่ะ', en: "If it rains, I won't go.", parts: ['if', 'rain', 'not', 'go', 'polite-f'] }],
    [{ who: 'tom', th: 'นั่งเรือไปเกาะครับ', en: 'We take a boat to the island.', parts: ['sit', 'boat', 'go', 'island', 'polite-m'] },
      { who: 'mali', th: 'อาจจะไปพรุ่งนี้ค่ะ', en: "Maybe I'll go tomorrow.", parts: ['maybe', 'go', 'tomorrow', 'polite-f'] },
      { who: 'tom', th: 'เดินบนภูเขาครับ', en: "We're walking in the mountains.", parts: ['walk', 'on', 'mountain', 'polite-m'] }],
    [{ who: 'mali', th: 'ทำไมมาสายคะ', en: 'Why are you late?', parts: ['why', 'come', 'late', 'polite-f'] },
      { who: 'tom', th: 'แม่น้ำอยู่ข้างหลังโรงแรมครับ', en: 'The river is behind the hotel.', parts: ['river', 'be-at', 'behind', 'hotel', 'polite-m'] },
      { who: 'mali', th: 'หนาวปิดแอร์หน่อยค่ะ', en: "I'm cold, turn off the air conditioning, please.", parts: ['cold-weather', 'close', 'aircon', 'softly', 'polite-f'] }],
    [{ who: 'tom', th: 'ไม่ไปเพราะฝนตกครับ', en: "I'm not going because it's raining.", parts: ['not', 'go', 'because', 'rain', 'polite-m'] },
      { who: 'mali', th: 'ตอนนี้หน้าฝนค่ะ', en: "It's the rainy season now.", parts: ['now', 'rainy-season', 'polite-f'] },
      { who: 'tom', th: 'จอดรถใต้ต้นไม้ครับ', en: "I'm parking the car under the tree.", parts: ['park', 'car', 'under', 'tree', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'ถ้าฝนตกไม่ไปครับ', en: "If it rains, I won't go.", parts: ['if', 'rain', 'not', 'go', 'polite-m'] },
      { who: 'tom', th: 'ถ้าหนาวไม่ไปครับ', en: "If it's cold, I won't go.", parts: ['if', 'cold-weather', 'not', 'go', 'polite-m'] },
      { who: 'tom', th: 'ไม่ไปเพราะหนาวครับ', en: "I'm not going because it's cold.", parts: ['not', 'go', 'because', 'cold-weather', 'polite-m'] },
      { who: 'tom', th: 'ไม่ไปเพราะฝนตกครับ', en: "I'm not going because it's raining.", parts: ['not', 'go', 'because', 'rain', 'polite-m'] },
      { who: 'tom', th: 'ไม่มาเพราะฝนตกครับ', en: "He isn't coming because it's raining.", parts: ['not', 'come', 'because', 'rain', 'polite-m'] },
      { who: 'tom', th: 'ถ้าฝนตกไม่มาครับ', en: "If it rains, he won't come.", parts: ['if', 'rain', 'not', 'come', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'อยากไปทะเลค่ะ', en: "I'd like to go to the sea.", parts: ['want-to', 'go', 'sea', 'polite-f'] },
      { who: 'mali', th: 'อาจจะไปทะเลค่ะ', en: "Maybe I'll go to the sea.", parts: ['maybe', 'go', 'sea', 'polite-f'] },
      { who: 'mali', th: 'อาจจะไปภูเขาค่ะ', en: "Maybe I'll go to the mountains.", parts: ['maybe', 'go', 'mountain', 'polite-f'] },
      { who: 'mali', th: 'อาจจะไปเกาะค่ะ', en: "Maybe I'll go to an island.", parts: ['maybe', 'go', 'island', 'polite-f'] },
      { who: 'mali', th: 'พรุ่งนี้อาจจะไปเกาะค่ะ', en: "Maybe I'll go to an island tomorrow.", parts: ['tomorrow', 'maybe', 'go', 'island', 'polite-f'] },
      { who: 'mali', th: 'พรุ่งนี้อาจจะไปทะเลค่ะ', en: "Maybe I'll go to the sea tomorrow.", parts: ['tomorrow', 'maybe', 'go', 'sea', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You and Lek want to go to an island. It may rain.
  scene: [
    { th: 'พรุ่งนี้ไปเกาะกันไหมครับ', en: 'Shall we go to an island tomorrow?', parts: ['tomorrow', 'go', 'island', 'each-other', 'question', 'polite-m'], pose: 'give',
      m: { th: 'อยากไปครับ แต่อากาศจะดีไหมครับ', en: "I'd like to. But will the weather be good?", parts: ['want-to', 'go', 'polite-m', 'but', 'weather', 'will', 'good', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'อยากไปค่ะ แต่อากาศจะดีไหมคะ', en: "I'd like to. But will the weather be good?", parts: ['want-to', 'go', 'polite-f', 'but', 'weather', 'will', 'good', 'question', 'polite-f'], pose: 'give' } },
    { th: 'อาจจะไม่ดีเพราะตอนนี้หน้าฝนครับ', en: "Maybe not, because it's the rainy season now.", parts: ['maybe', 'not', 'good', 'because', 'now', 'rainy-season', 'polite-m'], pose: 'fan',
      m: { th: 'ถ้าฝนตกจะทำอะไรครับ', en: 'What will we do if it rains?', parts: ['if', 'rain', 'will', 'do', 'what', 'polite-m'], pose: 'give' },
      f: { th: 'ถ้าฝนตกจะทำอะไรคะ', en: 'What will we do if it rains?', parts: ['if', 'rain', 'will', 'do', 'what', 'polite-f'], pose: 'give' } },
    { th: 'ถ้าฝนตกไปกินข้าวกันครับ', en: "If it rains, we'll go and eat.", parts: ['if', 'rain', 'go', 'eat', 'rice', 'each-other', 'polite-m'], pose: 'thumb',
      m: { th: 'ดีครับ ผมจะเอาร่มไปครับ', en: "Good. I'll bring an umbrella.", parts: ['good', 'polite-m', 'i-m', 'will', 'take', 'umbrella', 'go', 'polite-m'], pose: 'self' },
      f: { th: 'ดีค่ะ ฉันจะเอาร่มไปค่ะ', en: "Good. I'll bring an umbrella.", parts: ['good', 'polite-f', 'i-f', 'will', 'take', 'umbrella', 'go', 'polite-f'], pose: 'self' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'พรุ่งนี้ไปไหนคะ', en: 'Where are you going tomorrow?', parts: ['tomorrow', 'go', 'where', 'polite-f'], pose: 'give', answer: { th: 'ไปเกาะครับ', en: 'To an island.', parts: ['go', 'island', 'polite-m'] } },
        f: { who: 'nok', th: 'พรุ่งนี้ไปไหนคะ', en: 'Where are you going tomorrow?', parts: ['tomorrow', 'go', 'where', 'polite-f'], pose: 'give', answer: { th: 'ไปเกาะค่ะ', en: 'To an island.', parts: ['go', 'island', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ถ้าฝนตกจะทำอะไรคะ', en: 'What will you do if it rains?', parts: ['if', 'rain', 'will', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'ไปกินข้าวครับ', en: 'Go and eat.', parts: ['go', 'eat', 'rice', 'polite-m'] } },
        f: { who: 'nok', th: 'ถ้าฝนตกจะทำอะไรคะ', en: 'What will you do if it rains?', parts: ['if', 'rain', 'will', 'do', 'what', 'polite-f'], pose: 'give', answer: { th: 'ไปกินข้าวค่ะ', en: 'Go and eat.', parts: ['go', 'eat', 'rice', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณชอบทะเลหรือภูเขาคะ', en: 'Do you prefer the sea or the mountains?', parts: ['you', 'like', 'sea', 'or', 'mountain', 'polite-f'], pose: 'give', answer: { th: 'ชอบทะเลครับ', en: 'The sea.', parts: ['like', 'sea', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณชอบทะเลหรือภูเขาคะ', en: 'Do you prefer the sea or the mountains?', parts: ['you', 'like', 'sea', 'or', 'mountain', 'polite-f'], pose: 'give', answer: { th: 'ชอบภูเขาค่ะ', en: 'The mountains.', parts: ['like', 'mountain', 'polite-f'] } } }
    ]
  }
});
