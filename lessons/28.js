// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson28',
  topic: 'People and town',
  title: 'In town',
  cast: { tom: { voice: 'm' }, lek: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'road',
  things: [],
  left: 'tom', right: 'lek', guest: 'nok',
  partner: 'lek',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Supermarket, convenience store and mall are kept apart.
  groups: [
    ['bank', 'withdraw', 'opposite'],
    ['corner-shop', 'sell', 'post-office'],
    ['mall', 'price', 'map'],
    ['hairdresser', 'building', 'city'],
    ['laundry', 'park-garden'],
    ['supermarket', 'bridge']
  ],
  flow: [
    [{ who: 'tom', th: 'กดเงินสองพันบาทครับ', en: "I'm taking out two thousand baht.", parts: ['withdraw', 'two', 'thousand', 'baht', 'polite-m'] },
      { who: 'mali', th: 'ธนาคารปิดแล้วค่ะ', en: 'The bank is closed.', parts: ['bank', 'close', 'already', 'polite-f'] },
      { who: 'tom', th: 'อยู่ตรงข้ามโรงแรมครับ', en: "It's opposite the hotel.", parts: ['be-at', 'opposite', 'hotel', 'polite-m'] }],
    [{ who: 'mali', th: 'ซื้อน้ำที่เซเว่นค่ะ', en: "I'm buying water at the convenience store.", parts: ['buy', 'water', 'at', 'corner-shop', 'polite-f'] },
      { who: 'tom', th: 'เขาขายอะไรครับ', en: 'What does he sell?', parts: ['he-she', 'sell', 'what', 'polite-m'] },
      { who: 'mali', th: 'ไปรษณีย์ปิดวันอาทิตย์ค่ะ', en: 'The post office is closed on Sunday.', parts: ['post-office', 'close', 'sunday', 'polite-f'] }],
    [{ who: 'tom', th: 'ลดราคาแล้วครับ', en: 'The price is already reduced.', parts: ['reduce', 'price', 'already', 'polite-m'] },
      { who: 'mali', th: 'ดูแผนที่เพราะหลงทางค่ะ', en: "I'm looking at the map because I'm lost.", parts: ['look', 'map', 'because', 'lost', 'polite-f'] },
      { who: 'tom', th: 'ถ้าฝนตกไปห้างครับ', en: "If it rains, we'll go to the mall.", parts: ['if', 'rain', 'go', 'mall', 'polite-m'] }],
    [{ who: 'mali', th: 'ร้านตัดผมอยู่ในตึกค่ะ', en: 'The hairdresser is in the building.', parts: ['hairdresser', 'be-at', 'in', 'building', 'polite-f'] },
      { who: 'tom', th: 'กรุงเทพเป็นเมืองใหญ่ครับ', en: 'Bangkok is a big city.', parts: ['bangkok', 'be', 'city', 'big', 'polite-m'] }],
    [{ who: 'mali', th: 'เอาเสื้อไปร้านซักรีดค่ะ', en: "I'm taking the shirts to the laundry.", parts: ['take', 'shirt', 'go', 'laundry', 'polite-f'] },
      { who: 'tom', th: 'เดินเล่นในสวนครับ', en: "I'm taking a walk in the park.", parts: ['walk', 'play', 'in', 'park-garden', 'polite-m'] }],
    [{ who: 'mali', th: 'ซูเปอร์มาร์เก็ตถูกกว่าห้างค่ะ', en: 'The supermarket is cheaper than the mall.', parts: ['supermarket', 'cheap', 'more-than', 'mall', 'polite-f'] },
      { who: 'tom', th: 'ถึงสะพานเลี้ยวขวาครับ', en: 'Turn right at the bridge.', parts: ['arrive', 'bridge', 'turn', 'right', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'ธนาคารอยู่ตรงข้ามโรงแรมครับ', en: 'The bank is opposite the hotel.', parts: ['bank', 'be-at', 'opposite', 'hotel', 'polite-m'] },
      { who: 'tom', th: 'ธนาคารอยู่ข้างๆ โรงแรมครับ', en: 'The bank is next to the hotel.', parts: ['bank', 'be-at', 'next-to', 'hotel', 'polite-m'] },
      { who: 'tom', th: 'ไปรษณีย์อยู่ข้างๆ โรงแรมครับ', en: 'The post office is next to the hotel.', parts: ['post-office', 'be-at', 'next-to', 'hotel', 'polite-m'] },
      { who: 'tom', th: 'ไปรษณีย์อยู่ข้างๆ ธนาคารครับ', en: 'The post office is next to the bank.', parts: ['post-office', 'be-at', 'next-to', 'bank', 'polite-m'] },
      { who: 'tom', th: 'ไปรษณีย์อยู่ตรงข้ามธนาคารครับ', en: 'The post office is opposite the bank.', parts: ['post-office', 'be-at', 'opposite', 'bank', 'polite-m'] },
      { who: 'tom', th: 'โรงแรมอยู่ตรงข้ามธนาคารครับ', en: 'The hotel is opposite the bank.', parts: ['hotel', 'be-at', 'opposite', 'bank', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ซื้อรองเท้าที่ห้างค่ะ', en: "I'm buying shoes at the mall.", parts: ['buy', 'shoes', 'at', 'mall', 'polite-f'] },
      { who: 'mali', th: 'ซื้อรองเท้าที่ตลาดค่ะ', en: "I'm buying shoes at the market.", parts: ['buy', 'shoes', 'at', 'market', 'polite-f'] },
      { who: 'mali', th: 'ซื้ออาหารที่ตลาดค่ะ', en: "I'm buying food at the market.", parts: ['buy', 'food', 'at', 'market', 'polite-f'] },
      { who: 'mali', th: 'ขายอาหารที่ตลาดค่ะ', en: 'I sell food at the market.', parts: ['sell', 'food', 'at', 'market', 'polite-f'] },
      { who: 'mali', th: 'ขายรองเท้าที่ตลาดค่ะ', en: 'I sell shoes at the market.', parts: ['sell', 'shoes', 'at', 'market', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // You need cash and a haircut. Lek tells you where to go.
  scene: [
    { th: 'ไปไหนครับ', en: 'Where are you going?', parts: ['go', 'where', 'polite-m'], pose: 'give',
      m: { th: 'ไปกดเงินครับ ธนาคารอยู่ที่ไหนครับ', en: 'To take out some money. Where is the bank?', parts: ['go', 'withdraw', 'polite-m', 'bank', 'be-at', 'where', 'polite-m'], pose: 'give' },
      f: { th: 'ไปกดเงินค่ะ ธนาคารอยู่ที่ไหนคะ', en: 'To take out some money. Where is the bank?', parts: ['go', 'withdraw', 'polite-f', 'bank', 'be-at', 'where', 'polite-f'], pose: 'give' } },
    { th: 'อยู่ตรงข้ามไปรษณีย์ครับ เดินห้านาทีครับ', en: "It's opposite the post office. Five minutes on foot.", parts: ['be-at', 'opposite', 'post-office', 'polite-m', 'walk', 'five', 'minute', 'polite-m'], pose: 'far',
      m: { th: 'แถวนี้มีร้านตัดผมไหมครับ', en: 'Is there a hairdresser near here?', parts: ['around-here', 'have', 'hairdresser', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'แถวนี้มีร้านตัดผมไหมคะ', en: 'Is there a hairdresser near here?', parts: ['around-here', 'have', 'hairdresser', 'question', 'polite-f'], pose: 'give' } },
    { th: 'มีครับ อยู่ในห้างครับ', en: "Yes. It's in the mall.", parts: ['have', 'polite-m', 'be-at', 'in', 'mall', 'polite-m'], pose: 'far',
      m: { th: 'ไปธนาคารก่อนนะครับ ขอบคุณครับ', en: "I'll go to the bank first. Thank you.", parts: ['go', 'bank', 'before', 'na', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'ไปธนาคารก่อนนะคะ ขอบคุณค่ะ', en: "I'll go to the bank first. Thank you.", parts: ['go', 'bank', 'before', 'na', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ธนาคารอยู่ที่ไหนคะ', en: 'Where is the bank?', parts: ['bank', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'ตรงข้ามไปรษณีย์ครับ', en: 'Opposite the post office.', parts: ['opposite', 'post-office', 'polite-m'] } },
        f: { who: 'nok', th: 'ธนาคารอยู่ที่ไหนคะ', en: 'Where is the bank?', parts: ['bank', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'ตรงข้ามไปรษณีย์ค่ะ', en: 'Opposite the post office.', parts: ['opposite', 'post-office', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ร้านตัดผมอยู่ที่ไหนคะ', en: 'Where is the hairdresser?', parts: ['hairdresser', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'อยู่ในห้างครับ', en: 'In the mall.', parts: ['be-at', 'in', 'mall', 'polite-m'] } },
        f: { who: 'nok', th: 'ร้านตัดผมอยู่ที่ไหนคะ', en: 'Where is the hairdresser?', parts: ['hairdresser', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'อยู่ในห้างค่ะ', en: 'In the mall.', parts: ['be-at', 'in', 'mall', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณซื้ออาหารที่ไหนคะ', en: 'Where do you buy food?', parts: ['you', 'buy', 'food', 'where', 'polite-f'], pose: 'give', answer: { th: 'ซื้อที่ซูเปอร์มาร์เก็ตครับ', en: 'At the supermarket.', parts: ['buy', 'at', 'supermarket', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณซื้ออาหารที่ไหนคะ', en: 'Where do you buy food?', parts: ['you', 'buy', 'food', 'where', 'polite-f'], pose: 'give', answer: { th: 'ซื้อที่ตลาดค่ะ', en: 'At the market.', parts: ['buy', 'at', 'market', 'polite-f'] } } }
    ]
  }
});
