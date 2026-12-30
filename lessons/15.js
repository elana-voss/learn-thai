// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson15',
  topic: 'Taking rides',
  title: 'When does it leave?',
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, agent: { voice: 'f' } },
  place: 'station',
  things: [],
  left: 'tom', right: 'agent', guest: 'nok',
  partner: 'agent',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Car, bus and train are kept apart, and so are the words for the time of day.
  groups: [
    ['train', 'leave', 'station'],
    ['ticket', 'sheet', 'boat'],
    ['oclock', 'car', 'when'],
    ['afternoon', 'plane', 'day'],
    ['evening-hour', 'bus', 'traffic-jam'],
    ['hour', 'on-holiday']
  ],
  flow: [
    [{ who: 'tom', th: 'รถไฟออกแล้วครับ', en: 'The train has left.', parts: ['train', 'leave', 'already', 'polite-m'] },
      { who: 'mali', th: 'สถานีรถไฟอยู่ที่ไหนคะ', en: 'Where is the railway station?', parts: ['station', 'train', 'be-at', 'where', 'polite-f'] }],
    [{ who: 'tom', th: 'ขอตั๋วสองใบครับ', en: 'Two tickets, please.', parts: ['ask-for', 'ticket', 'two', 'sheet', 'polite-m'] },
      { who: 'mali', th: 'ตั๋วเรือเท่าไหร่คะ', en: 'How much is a boat ticket?', parts: ['ticket', 'boat', 'how-much', 'polite-f'] }],
    [{ who: 'tom', th: 'เรือออกแปดโมงครับ', en: 'The boat leaves at eight in the morning.', parts: ['boat', 'leave', 'eight', 'oclock', 'polite-m'] },
      { who: 'mali', th: 'จอดรถได้ไหมคะ', en: 'Can I park the car?', parts: ['park', 'car', 'can', 'question', 'polite-f'] },
      { who: 'tom', th: 'ไปเชียงใหม่เมื่อไหร่ครับ', en: 'When are you going to Chiang Mai?', parts: ['go', 'chiang-mai', 'when', 'polite-m'] }],
    [{ who: 'mali', th: 'ออกบ่ายสองโมงค่ะ', en: 'It leaves at two in the afternoon.', parts: ['leave', 'afternoon', 'two', 'oclock', 'polite-f'] },
      { who: 'tom', th: 'เครื่องบินถึงแล้วครับ', en: 'The plane has arrived.', parts: ['plane', 'arrive', 'already', 'polite-m'] },
      { who: 'mali', th: 'มากี่วันคะ', en: 'How many days are you here for?', parts: ['come', 'how-many', 'day', 'polite-f'] }],
    [{ who: 'tom', th: 'รถไฟถึงสองทุ่มครับ', en: 'The train arrives at eight in the evening.', parts: ['train', 'arrive', 'two', 'evening-hour', 'polite-m'] },
      { who: 'mali', th: 'รถเมล์ไปสนามบินไหมคะ', en: 'Does the bus go to the airport?', parts: ['bus', 'go', 'airport', 'question', 'polite-f'] },
      { who: 'tom', th: 'วันนี้รถติดมากครับ', en: "There's a lot of traffic today.", parts: ['today', 'traffic-jam', 'very', 'polite-m'] }],
    [{ who: 'mali', th: 'เดินหนึ่งชั่วโมงค่ะ', en: 'One hour on foot.', parts: ['walk', 'one', 'hour', 'polite-f'] },
      { who: 'tom', th: 'มาเที่ยวสิบวันครับ', en: "I'm here on holiday for ten days.", parts: ['come', 'on-holiday', 'ten', 'day', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'รถไฟออกแล้วครับ', en: 'The train has left.', parts: ['train', 'leave', 'already', 'polite-m'] },
      { who: 'tom', th: 'เรือออกแล้วครับ', en: 'The boat has left.', parts: ['boat', 'leave', 'already', 'polite-m'] },
      { who: 'tom', th: 'เรือถึงแล้วครับ', en: 'The boat has arrived.', parts: ['boat', 'arrive', 'already', 'polite-m'] },
      { who: 'tom', th: 'เรือถึงเมื่อไหร่ครับ', en: 'When does the boat arrive?', parts: ['boat', 'arrive', 'when', 'polite-m'] },
      { who: 'tom', th: 'รถไฟถึงเมื่อไหร่ครับ', en: 'When does the train arrive?', parts: ['train', 'arrive', 'when', 'polite-m'] },
      { who: 'tom', th: 'รถไฟออกเมื่อไหร่ครับ', en: 'When does the train leave?', parts: ['train', 'leave', 'when', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ออกบ่ายสองโมงค่ะ', en: 'It leaves at two in the afternoon.', parts: ['leave', 'afternoon', 'two', 'oclock', 'polite-f'] },
      { who: 'mali', th: 'ถึงบ่ายสองโมงค่ะ', en: 'It arrives at two in the afternoon.', parts: ['arrive', 'afternoon', 'two', 'oclock', 'polite-f'] },
      { who: 'mali', th: 'ถึงบ่ายสามโมงค่ะ', en: 'It arrives at three in the afternoon.', parts: ['arrive', 'afternoon', 'three', 'oclock', 'polite-f'] },
      { who: 'mali', th: 'ถึงสามทุ่มค่ะ', en: 'It arrives at nine in the evening.', parts: ['arrive', 'three', 'evening-hour', 'polite-f'] },
      { who: 'mali', th: 'ออกสามทุ่มค่ะ', en: 'It leaves at nine in the evening.', parts: ['leave', 'three', 'evening-hour', 'polite-f'] },
      { who: 'mali', th: 'ออกสองทุ่มค่ะ', en: 'It leaves at eight in the evening.', parts: ['leave', 'two', 'evening-hour', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You want two train tickets to Chiang Mai. The train has already left, but there is another one tonight.
  scene: [
    { th: 'ไปไหนคะ', en: 'Where to?', parts: ['go', 'where', 'polite-f'], pose: 'give',
      m: { th: 'ไปเชียงใหม่ครับ ตั๋วสองใบเท่าไหร่ครับ', en: 'To Chiang Mai. How much are two tickets?', parts: ['go', 'chiang-mai', 'polite-m', 'ticket', 'two', 'sheet', 'how-much', 'polite-m'], pose: 'give' },
      f: { th: 'ไปเชียงใหม่ค่ะ ตั๋วสองใบเท่าไหร่คะ', en: 'To Chiang Mai. How much are two tickets?', parts: ['go', 'chiang-mai', 'polite-f', 'ticket', 'two', 'sheet', 'how-much', 'polite-f'], pose: 'give' } },
    { th: 'ขอโทษค่ะ รถไฟออกแล้วค่ะ', en: 'Sorry. The train has already left.', parts: ['sorry', 'polite-f', 'train', 'leave', 'already', 'polite-f'], pose: 'wai',
      m: { th: 'มีรถไฟอีกไหมครับ ออกกี่โมงครับ', en: 'Is there another train? What time does it leave?', parts: ['have', 'train', 'more', 'question', 'polite-m', 'leave', 'how-many', 'oclock', 'polite-m'], pose: 'fan' },
      f: { th: 'มีรถไฟอีกไหมคะ ออกกี่โมงคะ', en: 'Is there another train? What time does it leave?', parts: ['have', 'train', 'more', 'question', 'polite-f', 'leave', 'how-many', 'oclock', 'polite-f'], pose: 'fan' } },
    { th: 'มีค่ะ ออกสองทุ่มค่ะ สองใบแปดร้อยบาทค่ะ', en: 'Yes, at eight in the evening. Eight hundred baht for two.', parts: ['have', 'polite-f', 'leave', 'two', 'evening-hour', 'polite-f', 'two', 'sheet', 'eight', 'hundred', 'baht', 'polite-f'], pose: 'give',
      m: { th: 'เอาสองใบครับ ขอบคุณครับ', en: 'Two, please. Thank you.', parts: ['take', 'two', 'sheet', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'เอาสองใบค่ะ ขอบคุณค่ะ', en: 'Two, please. Thank you.', parts: ['take', 'two', 'sheet', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมไปไหนคะ', en: 'Where are you going, Tom?', parts: ['tom', 'go', 'where', 'polite-f'], pose: 'give', answer: { th: 'ไปเชียงใหม่ครับ', en: 'To Chiang Mai.', parts: ['go', 'chiang-mai', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิไปไหนคะ', en: 'Where are you going, Mali?', parts: ['mali', 'go', 'where', 'polite-f'], pose: 'give', answer: { th: 'ไปเชียงใหม่ค่ะ', en: 'To Chiang Mai.', parts: ['go', 'chiang-mai', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมเอาตั๋วกี่ใบคะ', en: 'How many tickets are you buying, Tom?', parts: ['tom', 'take', 'ticket', 'how-many', 'sheet', 'polite-f'], pose: 'give', answer: { th: 'สองใบครับ', en: 'Two.', parts: ['two', 'sheet', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิเอาตั๋วกี่ใบคะ', en: 'How many tickets are you buying, Mali?', parts: ['mali', 'take', 'ticket', 'how-many', 'sheet', 'polite-f'], pose: 'give', answer: { th: 'สองใบค่ะ', en: 'Two.', parts: ['two', 'sheet', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณมาเที่ยวกี่วันคะ', en: 'How many days are you here on holiday?', parts: ['you', 'come', 'on-holiday', 'how-many', 'day', 'polite-f'], pose: 'give', answer: { th: 'สิบวันครับ', en: 'Ten days.', parts: ['ten', 'day', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณมาเที่ยวกี่วันคะ', en: 'How many days are you here on holiday?', parts: ['you', 'come', 'on-holiday', 'how-many', 'day', 'polite-f'], pose: 'give', answer: { th: 'เจ็ดวันค่ะ', en: 'Seven days.', parts: ['seven', 'day', 'polite-f'] } } }
    ]
  }
});
