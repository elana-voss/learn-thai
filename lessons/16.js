// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson16',
  topic: 'Directions and help',
  title: 'Getting help',
  cast: { tom: { voice: 'm' }, police: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' } },
  place: 'road',
  things: [['policecar', 196, 258, 1.9]],
  left: 'tom', right: 'police', guest: 'nok',
  partner: 'police',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Hurt and ache are kept apart, and so are need and stomach, which sound alike.
  groups: [
    ['sick', 'doctor', 'medicine'],
    ['stomach', 'ache', 'fever'],
    ['hospital', 'need', 'hurt'],
    ['around-here', 'pharmacy', 'know'],
    ['passport', 'gone'],
    ['police', 'phone-call']
  ],
  flow: [
    [{ who: 'mali', th: 'ฉันไม่สบายค่ะ', en: "I'm ill.", parts: ['i-f', 'sick', 'polite-f'] },
      { who: 'tom', th: 'ช่วยเรียกหมอหน่อยครับ', en: 'Call a doctor, please.', parts: ['help', 'call', 'doctor', 'softly', 'polite-m'] },
      { who: 'mali', th: 'อยากซื้อยาค่ะ', en: "I'd like to buy medicine.", parts: ['want-to', 'buy', 'medicine', 'polite-f'] }],
    [{ who: 'tom', th: 'ปวดท้องมากครับ', en: 'I have a bad stomach ache.', parts: ['ache', 'stomach', 'very', 'polite-m'] },
      { who: 'mali', th: 'มีไข้ไหมคะ', en: 'Do you have a fever?', parts: ['have', 'fever', 'question', 'polite-f'] }],
    [{ who: 'tom', th: 'ต้องไปโรงพยาบาลครับ', en: 'I have to go to hospital.', parts: ['need', 'go', 'hospital', 'polite-m'] },
      { who: 'mali', th: 'เจ็บตรงนี้ค่ะ', en: 'It hurts here.', parts: ['hurt', 'here', 'polite-f'] }],
    [{ who: 'tom', th: 'แถวนี้มีร้านขายยาไหมครับ', en: 'Is there a pharmacy near here?', parts: ['around-here', 'have', 'pharmacy', 'question', 'polite-m'] },
      { who: 'mali', th: 'ไม่รู้ค่ะ', en: "I don't know.", parts: ['not', 'know', 'polite-f'] }],
    [{ who: 'tom', th: 'พาสปอร์ตหายครับ', en: 'My passport is gone.', parts: ['passport', 'gone', 'polite-m'] }],
    [{ who: 'mali', th: 'ต้องโทรเรียกตำรวจค่ะ', en: 'I have to call the police.', parts: ['need', 'phone-call', 'call', 'police', 'polite-f'] },
      { who: 'tom', th: 'สถานีตำรวจอยู่ที่ไหนครับ', en: 'Where is the police station?', parts: ['station', 'police', 'be-at', 'where', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'ต้องไปโรงพยาบาลครับ', en: 'I have to go to hospital.', parts: ['need', 'go', 'hospital', 'polite-m'] },
      { who: 'tom', th: 'ต้องไปร้านขายยาครับ', en: 'I have to go to the pharmacy.', parts: ['need', 'go', 'pharmacy', 'polite-m'] },
      { who: 'tom', th: 'ไม่ต้องไปร้านขายยาครับ', en: "You don't have to go to the pharmacy.", parts: ['not', 'need', 'go', 'pharmacy', 'polite-m'] },
      { who: 'tom', th: 'ไม่ต้องไปโรงพยาบาลครับ', en: "You don't have to go to hospital.", parts: ['not', 'need', 'go', 'hospital', 'polite-m'] },
      { who: 'tom', th: 'ไม่อยากไปโรงพยาบาลครับ', en: "I don't want to go to hospital.", parts: ['not', 'want-to', 'go', 'hospital', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ปวดท้องไหมคะ', en: 'Does your stomach hurt?', parts: ['ache', 'stomach', 'question', 'polite-f'] },
      { who: 'mali', th: 'ปวดท้องมากค่ะ', en: 'My stomach hurts a lot.', parts: ['ache', 'stomach', 'very', 'polite-f'] },
      { who: 'mali', th: 'เขาปวดท้องมากค่ะ', en: 'His stomach hurts a lot.', parts: ['he-she', 'ache', 'stomach', 'very', 'polite-f'] },
      { who: 'mali', th: 'เขามีไข้ค่ะ', en: 'He has a fever.', parts: ['he-she', 'have', 'fever', 'polite-f'] },
      { who: 'mali', th: 'เขามีไข้ไหมคะ', en: 'Does he have a fever?', parts: ['he-she', 'have', 'fever', 'question', 'polite-f'] },
      { who: 'mali', th: 'มีไข้ไหมคะ', en: 'Do you have a fever?', parts: ['have', 'fever', 'question', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // Your bag is gone, with your passport. The police have found it.
  scene: [
    { th: 'มีอะไรให้ช่วยไหมครับ', en: 'How can I help?', parts: ['have', 'what', 'give', 'help', 'question', 'polite-m'], pose: 'give',
      m: { th: 'กระเป๋าผมหายครับ พาสปอร์ตอยู่ในกระเป๋าครับ', en: 'My bag is gone. My passport is in the bag.', parts: ['bag', 'i-m', 'gone', 'polite-m', 'passport', 'be-at', 'in', 'bag', 'polite-m'], pose: 'fan' },
      f: { th: 'กระเป๋าฉันหายค่ะ พาสปอร์ตอยู่ในกระเป๋าค่ะ', en: 'My bag is gone. My passport is in the bag.', parts: ['bag', 'i-f', 'gone', 'polite-f', 'passport', 'be-at', 'in', 'bag', 'polite-f'], pose: 'fan' } },
    { th: 'กระเป๋าสีอะไรครับ หายที่ไหนครับ', en: 'What colour is the bag? Where did you lose it?', parts: ['bag', 'colour', 'what', 'polite-m', 'gone', 'where', 'polite-m'], pose: 'give',
      m: { th: 'สีดำครับ หายบนรถสองแถวครับ', en: 'Black. I lost it on the songthaew.', parts: ['colour', 'black', 'polite-m', 'gone', 'on', 'car', 'songthaew', 'polite-m'], pose: 'self' },
      f: { th: 'สีดำค่ะ หายบนรถสองแถวค่ะ', en: 'Black. I lost it on the songthaew.', parts: ['colour', 'black', 'polite-f', 'gone', 'on', 'car', 'songthaew', 'polite-f'], pose: 'self' } },
    { th: 'อันนี้ใช่ไหมครับ', en: 'Is it this one?', parts: ['this-one', 'yes', 'question', 'polite-m'], pose: 'thumb',
      m: { th: 'ใช่ครับ ขอบคุณมากครับ', en: 'Yes! Thank you very much.', parts: ['yes', 'polite-m', 'thanks', 'very', 'polite-m'], pose: 'wai' },
      f: { th: 'ใช่ค่ะ ขอบคุณมากค่ะ', en: 'Yes! Thank you very much.', parts: ['yes', 'polite-f', 'thanks', 'very', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'กระเป๋าสีอะไรคะ', en: 'What colour is the bag?', parts: ['bag', 'colour', 'what', 'polite-f'], pose: 'give', answer: { th: 'สีดำครับ', en: 'Black.', parts: ['colour', 'black', 'polite-m'] } },
        f: { who: 'nok', th: 'กระเป๋าสีอะไรคะ', en: 'What colour is the bag?', parts: ['bag', 'colour', 'what', 'polite-f'], pose: 'give', answer: { th: 'สีดำค่ะ', en: 'Black.', parts: ['colour', 'black', 'polite-f'] } } },
      { m: { who: 'nok', th: 'พาสปอร์ตอยู่ที่ไหนคะ', en: 'Where is the passport?', parts: ['passport', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'อยู่ในกระเป๋าครับ', en: 'In the bag.', parts: ['be-at', 'in', 'bag', 'polite-m'] } },
        f: { who: 'nok', th: 'พาสปอร์ตอยู่ที่ไหนคะ', en: 'Where is the passport?', parts: ['passport', 'be-at', 'where', 'polite-f'], pose: 'give', answer: { th: 'อยู่ในกระเป๋าค่ะ', en: 'In the bag.', parts: ['be-at', 'in', 'bag', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'บ้านคุณอยู่ใกล้โรงพยาบาลไหมคะ', en: 'Is your home near a hospital?', parts: ['home', 'you', 'be-at', 'near', 'hospital', 'question', 'polite-f'], pose: 'give', answer: { th: 'ใกล้ครับ', en: 'Yes, it is.', parts: ['near', 'polite-m'] } },
        f: { who: 'nok', th: 'บ้านคุณอยู่ใกล้โรงพยาบาลไหมคะ', en: 'Is your home near a hospital?', parts: ['home', 'you', 'be-at', 'near', 'hospital', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ใกล้ค่ะ', en: "No, it isn't.", parts: ['not', 'near', 'polite-f'] } } }
    ]
  }
});
