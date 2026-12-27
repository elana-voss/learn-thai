// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson2',
  topic: 'First contact',
  title: 'Getting along',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'eatery',
  things: [['bowl', 60, 370], ['cup', 176, 372], ['bowl', 330, 370]], // what stands on the table
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: {
    m: { who: 'tom', hello: 'สวัสดีครับ' },
    f: { who: 'mali', hello: 'สวัสดีค่ะ' }
  },
  groups: [
    ['speak', 'thai', 'english'],
    ['can', 'a-little'],
    ['sorry', 'never-mind', 'understand'],
    ['slowly', 'again'],
    ['eat', 'spicy'],
    ['drink', 'coffee'],
    ['like', 'he-she', 'and-you']
  ],
  intros: {
    'can': [
      { who: 'lek', th: 'พูดไทยได้ไหมครับ', en: 'Can you speak Thai?', parts: ['speak', 'thai', 'can', 'question', 'polite-m'], pose: 'give', react: 'smile', ask: true },
      { who: 'tom', th: 'ได้ครับ', en: 'Yes, I can.', parts: ['can', 'polite-m'], pose: 'thumb', react: 'happy' }
    ],
    'never-mind': [
      { who: 'tom', th: 'ขอโทษครับ', en: 'Sorry.', parts: ['sorry', 'polite-m'], pose: 'wai', react: 'flat' },
      { who: 'lek', th: 'ไม่เป็นไรครับ', en: 'Never mind.', parts: ['never-mind', 'polite-m'], pose: 'wave', react: 'happy' }
    ],
    'again': [
      { who: 'lek', th: 'สวัสดี', en: 'Hello.', parts: ['hello'], pose: 'wai', react: 'flat' },
      { who: 'tom', th: 'อีกครั้งครับ', en: 'Once more, please.', parts: ['again', 'polite-m'], pose: 'give', react: 'smile' },
      { who: 'lek', th: 'สวัสดี', en: 'Hello.', parts: ['hello'], pose: 'wai', react: 'happy' }
    ],
    'and-you': [
      { who: 'lek', th: 'ผมสบายดี แล้วคุณล่ะครับ', en: 'I am fine. And you?', parts: ['i-m', 'fine', 'and-you', 'polite-m'], pose: 'give', react: 'smile', ask: true },
      { who: 'tom', th: 'สบายดีครับ', en: 'I am fine.', parts: ['fine', 'polite-m'], pose: 'thumb', react: 'happy' }
    ]
  },
  dialogue: [
    { who: 'lek', th: 'สวัสดีครับ คุณพูดไทยได้ไหมครับ', parts: ['hello', 'polite-m', 'you', 'speak', 'thai', 'can', 'question', 'polite-m'], en: 'Hello. Can you speak Thai?', pose: 'wai', guest: true },
    { who: 'tom', th: 'พูดได้นิดหน่อยครับ', parts: ['speak', 'can', 'a-little', 'polite-m'], en: 'I can speak a little.', pose: 'self', guest: true },
    { who: 'lek', th: 'คุณชื่ออะไรครับ', parts: ['you', 'name', 'what', 'polite-m'], en: 'What is your name?', pose: 'give' },
    { who: 'tom', th: 'ขอโทษครับ ไม่เข้าใจครับ', parts: ['sorry', 'polite-m', 'not', 'understand', 'polite-m'], en: "Sorry, I don't understand.", pose: 'wai' },
    { who: 'tom', th: 'พูดช้าๆ ได้ไหมครับ', parts: ['speak', 'slowly', 'can', 'question', 'polite-m'], en: 'Can you speak slowly?', pose: 'give' },
    { who: 'lek', th: 'ไม่เป็นไรครับ คุณชื่ออะไร', parts: ['never-mind', 'polite-m', 'you', 'name', 'what'], en: 'No problem. What is your name?', pose: 'wave' },
    { who: 'tom', th: 'ผมชื่อทอมครับ', parts: ['i-m', 'name', 'tom', 'polite-m'], en: 'My name is Tom.', pose: 'self' },
    { who: 'lek', th: 'เขาชื่ออะไรครับ', parts: ['he-she', 'name', 'what', 'polite-m'], en: 'What is her name?', pose: 'giveOut', guest: true },
    { who: 'tom', th: 'เขาชื่อนกครับ', parts: ['he-she', 'name', 'nok', 'polite-m'], en: 'Her name is Nok.', pose: 'give', guest: true },
    { who: 'lek', th: 'คุณกินเผ็ดได้ไหมครับ', parts: ['you', 'eat', 'spicy', 'can', 'question', 'polite-m'], en: 'Can you eat spicy food?', pose: 'give', guest: true },
    { who: 'tom', th: 'ได้ครับ ผมชอบกินเผ็ด', parts: ['can', 'polite-m', 'i-m', 'like', 'eat', 'spicy'], en: 'Yes, I can. I like spicy food.', pose: 'thumb', guest: true },
    { who: 'lek', th: 'ดื่มกาแฟไหมครับ', parts: ['drink', 'coffee', 'question', 'polite-m'], en: 'Would you like some coffee?', pose: 'give', guest: true },
    { who: 'tom', th: 'ขอบคุณครับ แล้วคุณล่ะครับ', parts: ['thanks', 'polite-m', 'and-you', 'polite-m'], en: 'Thank you. And you?', pose: 'wai', guest: true }
  ],
  tones: [{ id: 'eat', melody: 'mid' }, { id: 'drink', melody: 'low' }, { id: 'like', melody: 'falling' }, { id: 'question', melody: 'rising' }],
  notAsExtra: ['never-mind', 'and-you'],
  sentences: [
    { who: 'tom', th: 'พูดไทยได้นิดหน่อย', en: 'I can speak a little Thai.', parts: ['speak', 'thai', 'can', 'a-little'] },
    { who: 'nok', th: 'พูดช้าๆ ได้ไหม', en: 'Can you speak slowly?', parts: ['speak', 'slowly', 'can', 'question'] },
    { who: 'tom', th: 'พูดอีกครั้งได้ไหม', en: 'Can you say it again?', parts: ['speak', 'again', 'can', 'question'] },
    { who: 'nok', th: 'ขอโทษ ไม่เข้าใจ', en: "Sorry, I don't understand.", parts: ['sorry', 'not', 'understand'] },
    { who: 'tom', th: 'กินเผ็ดได้ไหม', en: 'Can you eat spicy food?', parts: ['eat', 'spicy', 'can', 'question'] },
    { who: 'nok', th: 'เขาพูดอังกฤษได้', en: 'He can speak English.', parts: ['he-she', 'speak', 'english', 'can'] },
    { who: 'tom', th: 'ผมชอบกาแฟ แล้วคุณล่ะ', en: 'I like coffee. And you?', parts: ['i-m', 'like', 'coffee', 'and-you'] },
    { who: 'nok', th: 'ฉันไม่ดื่มกาแฟ', en: "I don't drink coffee.", parts: ['i-f', 'not', 'drink', 'coffee'] }
  ],
  build: [
    { who: 'lek', th: 'เขาชอบกาแฟ', en: 'She likes coffee.', parts: ['he-she', 'like', 'coffee'] },
    { who: 'nok', th: 'ใครกินเผ็ดได้', en: 'Who can eat spicy food?', parts: ['who', 'eat', 'spicy', 'can'] },
    { who: 'tom', th: 'พูดไม่ได้', en: "I can't speak.", parts: ['speak', 'not', 'can'] },
    { who: 'nok', th: 'คุณชอบดื่มอะไร', en: 'What do you like to drink?', parts: ['you', 'like', 'drink', 'what'] },
    { who: 'lek', th: 'เพื่อนพูดไทย', en: 'My friend speaks Thai.', parts: ['friend', 'speak', 'thai'] }
  ],
  scene: [
    { th: 'สวัสดีครับ พูดไทยได้ไหมครับ', en: 'Hello. Can you speak Thai?', parts: ['hello', 'polite-m', 'speak', 'thai', 'can', 'question', 'polite-m'], pose: 'wai',
      m: { th: 'พูดได้นิดหน่อยครับ', en: 'I can speak a little.', parts: ['speak', 'can', 'a-little', 'polite-m'] },
      f: { th: 'พูดได้นิดหน่อยค่ะ', en: 'I can speak a little.', parts: ['speak', 'can', 'a-little', 'polite-f'] } },
    { th: 'เขาชื่ออะไรครับ', en: 'What is her name?', parts: ['he-she', 'name', 'what', 'polite-m'], pose: 'give', show: 'nok',
      m: { th: 'เขาชื่อนกครับ', en: 'Her name is Nok.', parts: ['he-she', 'name', 'nok', 'polite-m'] },
      f: { th: 'เขาชื่อนกค่ะ', en: 'Her name is Nok.', parts: ['he-she', 'name', 'nok', 'polite-f'] } },
    { th: 'คุณกินเผ็ดได้ไหมครับ', en: 'Can you eat spicy food?', parts: ['you', 'eat', 'spicy', 'can', 'question', 'polite-m'], pose: 'give',
      m: { th: 'ไม่ได้ครับ ขอโทษครับ', en: "No, I can't. Sorry.", parts: ['not', 'can', 'polite-m', 'sorry', 'polite-m'] },
      f: { th: 'ไม่ได้ค่ะ ขอโทษค่ะ', en: "No, I can't. Sorry.", parts: ['not', 'can', 'polite-f', 'sorry', 'polite-f'] } },
    { th: 'ไม่เป็นไรครับ ดื่มกาแฟไหมครับ', en: 'Never mind. Would you like some coffee?', parts: ['never-mind', 'polite-m', 'drink', 'coffee', 'question', 'polite-m'], pose: 'wave',
      m: { th: 'ดื่มครับ ขอบคุณครับ', en: 'Yes, thank you.', parts: ['drink', 'polite-m', 'thanks', 'polite-m'] },
      f: { th: 'ดื่มค่ะ ขอบคุณค่ะ', en: 'Yes, thank you.', parts: ['drink', 'polite-f', 'thanks', 'polite-f'] } },
    { th: 'ผมชอบกาแฟ แล้วคุณล่ะครับ', en: 'I like coffee. And you?', parts: ['i-m', 'like', 'coffee', 'and-you', 'polite-m'], pose: 'self',
      m: { th: 'ผมชอบครับ', en: 'I like it.', parts: ['i-m', 'like', 'polite-m'] },
      f: { th: 'ฉันชอบค่ะ', en: 'I like it.', parts: ['i-f', 'like', 'polite-f'] } }
  ],
  // Only listening. people and things stay for the whole scene; a line can change faces and poses, or add a thing.
  story: [
    { place: 'street',
      people: [{ who: 'tom', x: 88 }, { who: 'nok', x: 200, flip: true }, { who: 'lek', x: 312, flip: true }],
      lines: [
        { who: 'nok', th: 'สวัสดีค่ะ คุณสบายดีไหมคะ', en: 'Hello. How are you?', parts: ['hello', 'polite-f', 'you', 'fine', 'question', 'polite-f'], pose: 'wai' },
        { who: 'tom', th: 'สบายดีครับ แล้วคุณล่ะครับ', en: "I'm fine. And you?", parts: ['fine', 'polite-m', 'and-you', 'polite-m'], pose: 'wai' },
        { who: 'nok', th: 'สบายดีค่ะ นี่เพื่อนฉันค่ะ', en: "I'm fine. This is my friend.", parts: ['fine', 'polite-f', 'this', 'friend', 'i-f', 'polite-f'], pose: 'giveOut' },
        { who: 'nok', th: 'เขาชื่อเล็กค่ะ', en: 'His name is Lek.', parts: ['he-she', 'name', 'lek', 'polite-f'], pose: 'giveOut' },
        { who: 'lek', th: 'สวัสดีครับ คุณพูดไทยได้ไหมครับ', en: 'Hello. Can you speak Thai?', parts: ['hello', 'polite-m', 'you', 'speak', 'thai', 'can', 'question', 'polite-m'], pose: 'wai' },
        { who: 'tom', th: 'ได้นิดหน่อยครับ', en: 'A little.', parts: ['can', 'a-little', 'polite-m'], pose: 'self' }
      ] },
    { place: 'eatery',
      people: [{ who: 'tom', x: 88 }, { who: 'nok', x: 200, flip: true }, { who: 'lek', x: 312, flip: true }],
      lines: [
        { who: 'lek', th: 'คุณชอบดื่มอะไรครับ', en: 'What do you like to drink?', parts: ['you', 'like', 'drink', 'what', 'polite-m'], pose: 'give', faces: { tom: 'flat' } },
        { who: 'tom', th: 'ขอโทษครับ พูดอีกครั้งได้ไหมครับ', en: 'Sorry, can you say it again?', parts: ['sorry', 'polite-m', 'speak', 'again', 'can', 'question', 'polite-m'], pose: 'wai' },
        { who: 'lek', th: 'คุณชอบดื่มอะไรครับ', en: 'What do you like to drink?', parts: ['you', 'like', 'drink', 'what', 'polite-m'], pose: 'drink' },
        { who: 'tom', th: 'เข้าใจครับ ผมชอบกาแฟครับ', en: 'I understand. I like coffee.', parts: ['understand', 'polite-m', 'i-m', 'like', 'coffee', 'polite-m'], pose: 'thumb' },
        { who: 'nok', th: 'ฉันไม่ดื่มกาแฟค่ะ', en: "I don't drink coffee.", parts: ['i-f', 'not', 'drink', 'coffee', 'polite-f'], pose: 'wave' }
      ] },
    { place: 'eatery',
      people: [{ who: 'tom', x: 88 }, { who: 'nok', x: 200, flip: true }, { who: 'lek', x: 312, flip: true }],
      things: [['bowl', 200, 370], ['hotbowl', 312, 370]],
      lines: [
        { who: 'lek', th: 'คุณกินเผ็ดได้ไหมครับ', en: 'Can you eat spicy food?', parts: ['you', 'eat', 'spicy', 'can', 'question', 'polite-m'], pose: 'give' },
        { who: 'tom', th: 'ได้ครับ ผมชอบกินเผ็ด', en: 'Yes, I can. I like spicy food.', parts: ['can', 'polite-m', 'i-m', 'like', 'eat', 'spicy'], pose: 'thumb', faces: { nok: 'flat' } },
        { who: 'nok', th: 'นี่เผ็ดค่ะ', en: 'This is spicy.', parts: ['this', 'spicy', 'polite-f'], pose: 'give', add: [['hotbowl', 88, 370]] },
        { who: 'tom', th: 'ไม่เป็นไรครับ', en: 'No problem.', parts: ['never-mind', 'polite-m'], pose: 'wave', add: [['hotbowl', 88, 370]], faces: { nok: 'flat' } }
      ] },
    { place: 'eatery',
      people: [{ who: 'tom', x: 88, red: true, mouth: 'hot' }, { who: 'nok', x: 200, flip: true, mouth: 'flat' }, { who: 'lek', x: 312, flip: true, mouth: 'happy' }],
      things: [['hotbowl', 88, 370], ['bowl', 200, 370], ['hotbowl', 312, 370]],
      lines: [
        { who: 'tom', th: 'เผ็ด เผ็ด', en: 'Spicy! Spicy!', parts: ['spicy', 'spicy'], pose: 'fan' },
        { who: 'nok', th: 'คุณสบายดีไหมคะ', en: 'Are you all right?', parts: ['you', 'fine', 'question', 'polite-f'], pose: 'give', poses: { tom: 'fan' } },
        { who: 'tom', th: 'พูดไม่ได้ครับ', en: "I can't speak.", parts: ['speak', 'not', 'can', 'polite-m'], pose: 'fan' },
        { who: 'lek', th: 'ดื่มกาแฟไหมครับ', en: 'Would you like some coffee?', parts: ['drink', 'coffee', 'question', 'polite-m'], pose: 'give', add: [['cup', 146, 366]] }
      ] },
    { place: 'eatery',
      people: [{ who: 'tom', x: 88, mouth: 'happy' }, { who: 'nok', x: 200, flip: true, mouth: 'happy' }, { who: 'lek', x: 312, flip: true, mouth: 'happy' }],
      things: [['cup', 88, 368], ['bowl', 200, 370], ['bowl', 312, 370]],
      lines: [
        { who: 'tom', th: 'ขอบคุณครับ', en: 'Thank you.', parts: ['thanks', 'polite-m'], pose: 'wai' },
        { who: 'nok', th: 'คุณชอบกินเผ็ดไหมคะ', en: 'Do you like spicy food?', parts: ['you', 'like', 'eat', 'spicy', 'question', 'polite-f'], pose: 'give' },
        { who: 'tom', th: 'ผมชอบกาแฟครับ', en: 'I like coffee.', parts: ['i-m', 'like', 'coffee', 'polite-m'], pose: 'heart' },
        { who: 'lek', th: 'ใช่ครับ', en: "That's right.", parts: ['yes', 'polite-m'], pose: 'thumb' }
      ] }
  ]
});
