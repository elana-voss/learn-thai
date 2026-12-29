// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson25',
  topic: 'People and town',
  title: 'People and feelings',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'market',
  things: [],
  left: 'tom', right: 'nok', guest: 'lek',
  partner: 'nok',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Tall and short, angry and sad are kept apart.
  groups: [
    ['man', 'tall', 'kind'],
    ['woman', 'funny', 'thin'],
    ['kid', 'short', 'tired'],
    ['love', 'happy', 'a-lot'],
    ['angry', 'afraid', 'fat'],
    ['sad', 'old-person', 'more-than']
  ],
  flow: [
    [{ who: 'tom', th: 'ผู้ชายตรงนั้นสูงมากครับ', en: 'The man over there is very tall.', parts: ['man', 'there', 'tall', 'very', 'polite-m'] },
      { who: 'mali', th: 'หมอใจดีมากค่ะ', en: 'The doctor is very kind.', parts: ['doctor', 'kind', 'very', 'polite-f'] }],
    [{ who: 'tom', th: 'ผู้หญิงตรงนั้นชื่ออะไรครับ', en: 'What is the name of the woman over there?', parts: ['woman', 'there', 'name', 'what', 'polite-m'] },
      { who: 'mali', th: 'หนังตลกมากค่ะ', en: 'The film is very funny.', parts: ['film', 'funny', 'very', 'polite-f'] },
      { who: 'tom', th: 'เขาผอมเกินไปครับ', en: 'He is too thin.', parts: ['he-she', 'thin', 'too', 'polite-m'] }],
    [{ who: 'mali', th: 'มีเด็กกี่คนคะ', en: 'How many children are there?', parts: ['have', 'kid', 'how-many', 'person', 'polite-f'] },
      { who: 'tom', th: 'เหนื่อยอยากพักครับ', en: "I'm tired, I'd like to rest.", parts: ['tired', 'want-to', 'rest', 'polite-m'] },
      { who: 'mali', th: 'เขาไม่เตี้ยค่ะ', en: "He isn't short.", parts: ['he-she', 'not', 'short', 'polite-f'] }],
    [{ who: 'tom', th: 'ผมรักครอบครัวครับ', en: 'I love my family.', parts: ['i-m', 'love', 'family', 'polite-m'] },
      { who: 'mali', th: 'ดีใจเพราะเจอเพื่อนค่ะ', en: "I'm glad because I met a friend.", parts: ['happy', 'because', 'meet', 'friend', 'polite-f'] },
      { who: 'tom', th: 'มีเพื่อนเยอะครับ', en: 'I have a lot of friends.', parts: ['have', 'friend', 'a-lot', 'polite-m'] }],
    [{ who: 'mali', th: 'โกรธเพราะรอนานค่ะ', en: "I'm angry because I waited so long.", parts: ['angry', 'because', 'wait', 'long-time', 'polite-f'] },
      { who: 'tom', th: 'กลัวขึ้นเครื่องบินครับ', en: "I'm afraid of flying.", parts: ['afraid', 'get-on', 'plane', 'polite-m'] },
      { who: 'mali', th: 'อ้วนเพราะกินเยอะค่ะ', en: 'He is fat because he eats a lot.', parts: ['fat', 'because', 'eat', 'a-lot', 'polite-f'] }],
    [{ who: 'tom', th: 'เสียใจเพราะแฟนโกรธครับ', en: "I'm sad because my girlfriend is angry.", parts: ['sad', 'because', 'partner', 'angry', 'polite-m'] },
      { who: 'mali', th: 'เขาแก่กว่าฉันค่ะ', en: 'He is older than me.', parts: ['he-she', 'old-person', 'more-than', 'i-f', 'polite-f'] }]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You look for a friend in a crowd and describe him to Nok.
  scene: [
    { th: 'หาใครคะ', en: 'Who are you looking for?', parts: ['look-for', 'who', 'polite-f'], pose: 'give',
      m: { th: 'หาเพื่อนครับ เห็นเขาไหมครับ', en: "I'm looking for a friend. Do you see him?", parts: ['look-for', 'friend', 'polite-m', 'see', 'he-she', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'หาเพื่อนค่ะ เห็นเขาไหมคะ', en: "I'm looking for a friend. Do you see him?", parts: ['look-for', 'friend', 'polite-f', 'see', 'he-she', 'question', 'polite-f'], pose: 'give' } },
    { th: 'เขาสูงไหมคะ', en: 'Is he tall?', parts: ['he-she', 'tall', 'question', 'polite-f'], pose: 'give',
      m: { th: 'สูงแล้วก็ผอมครับ เสื้อสีเขียวครับ', en: 'Tall and thin. His shirt is green.', parts: ['tall', 'then', 'thin', 'polite-m', 'shirt', 'colour', 'green', 'polite-m'], pose: 'lift' },
      f: { th: 'สูงแล้วก็ผอมค่ะ เสื้อสีเขียวค่ะ', en: 'Tall and thin. His shirt is green.', parts: ['tall', 'then', 'thin', 'polite-f', 'shirt', 'colour', 'green', 'polite-f'], pose: 'lift' } },
    { th: 'ผู้ชายตรงนั้นใช่ไหมคะ', en: 'The man over there, right?', parts: ['man', 'there', 'yes', 'question', 'polite-f'], pose: 'far',
      m: { th: 'ใช่ครับ เขาโกรธเพราะรอนานครับ', en: 'Yes! He is angry because he has waited so long.', parts: ['yes', 'polite-m', 'he-she', 'angry', 'because', 'wait', 'long-time', 'polite-m'], pose: 'fan' },
      f: { th: 'ใช่ค่ะ เขาโกรธเพราะรอนานค่ะ', en: 'Yes! He is angry because he has waited so long.', parts: ['yes', 'polite-f', 'he-she', 'angry', 'because', 'wait', 'long-time', 'polite-f'], pose: 'fan' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมหาใครคะ', en: 'Who are you looking for, Tom?', parts: ['tom', 'look-for', 'who', 'polite-f'], pose: 'give', answer: { th: 'หาเพื่อนครับ', en: 'A friend.', parts: ['look-for', 'friend', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิหาใครคะ', en: 'Who are you looking for, Mali?', parts: ['mali', 'look-for', 'who', 'polite-f'], pose: 'give', answer: { th: 'หาเพื่อนค่ะ', en: 'A friend.', parts: ['look-for', 'friend', 'polite-f'] } } },
      { m: { who: 'nok', th: 'เสื้อเพื่อนทอมสีอะไรคะ', en: "What colour is your friend's shirt, Tom?", parts: ['shirt', 'friend', 'tom', 'colour', 'what', 'polite-f'], pose: 'give', answer: { th: 'สีเขียวครับ', en: 'Green.', parts: ['colour', 'green', 'polite-m'] } },
        f: { who: 'nok', th: 'เสื้อเพื่อนมะลิสีอะไรคะ', en: "What colour is your friend's shirt, Mali?", parts: ['shirt', 'friend', 'mali', 'colour', 'what', 'polite-f'], pose: 'give', answer: { th: 'สีเขียวค่ะ', en: 'Green.', parts: ['colour', 'green', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'เพื่อนคุณเป็นคนยังไงคะ', en: 'What is your friend like?', parts: ['friend', 'you', 'be', 'person', 'how', 'polite-f'], pose: 'give', answer: { th: 'ใจดีมากครับ', en: 'Very kind.', parts: ['kind', 'very', 'polite-m'] } },
        f: { who: 'nok', th: 'เพื่อนคุณเป็นคนยังไงคะ', en: 'What is your friend like?', parts: ['friend', 'you', 'be', 'person', 'how', 'polite-f'], pose: 'give', answer: { th: 'ตลกมากค่ะ', en: 'Very funny.', parts: ['funny', 'very', 'polite-f'] } } }
    ]
  }
});
