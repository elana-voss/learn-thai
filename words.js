// Every word of the whole course, once. The ID is permanent: progress is stored under it, so never rename or reuse one.
// th = spoken Thai, en = meaning, look = what the picture shows (read out by screen readers without giving the meaning away),
// who = always said by this person, forms = other spellings of the same word.
// Thai wording still needs checking by a native speaker.
const WORDS = {
  'hello':    { th: 'สวัสดี', en: 'hello', look: 'A woman with her palms together' },
  'polite-m': { th: 'ครับ', en: 'polite ending, said by a man', look: 'A man speaking, the end of his words marked red', who: 'tom' },
  'polite-f': { th: 'ค่ะ', en: 'polite ending, said by a woman', look: 'A woman speaking, the end of her words marked red', who: 'nok', forms: ['คะ'] },
  'i-m':      { th: 'ผม', en: 'I, said by a man', look: 'A man with his hand on his chest', who: 'tom' },
  'i-f':      { th: 'ฉัน', en: 'I, said by a woman', look: 'A woman with her hand on her chest', who: 'nok' },
  'you':      { th: 'คุณ', en: 'you', look: 'A man pointing to the woman facing him' },
  'name':     { th: 'ชื่อ', en: 'name', look: 'A badge with a face and writing' },
  'what':     { th: 'อะไร', en: 'what', look: 'A closed box with question marks' },
  'who':      { th: 'ใคร', en: 'who', look: 'A dark outline of a person with a question mark' },
  'this':     { th: 'นี่', en: 'this', look: 'A finger pointing at a mango close by' },
  'friend':   { th: 'เพื่อน', en: 'friend', look: 'Two people arm in arm, laughing' },
  'fine':     { th: 'สบายดี', en: 'fine, well', look: 'A smiling woman with her thumb up' },
  'thanks':   { th: 'ขอบคุณ', en: 'thank you', look: 'A woman receiving a present, palms together' },
  'yes':      { th: 'ใช่', en: 'yes, that is right', look: 'A man nodding, with a tick' },
  'not':      { th: 'ไม่', en: 'not', look: 'A man shaking his head, with a cross' },
  'question': { th: 'ไหม', en: 'makes a yes-or-no question', look: 'A speech bubble with a question mark between a tick and a cross' }
};
// People's names: used in sentences, not counted as vocabulary.
const NAMES = {
  'tom':  { th: 'ทอม', en: 'Tom', look: 'Tom', who: 'tom' },
  'nok':  { th: 'นก', en: 'Nok', look: 'Nok', who: 'nok' },
  'mali': { th: 'มะลิ', en: 'Mali', look: 'Mali' }
};
// Each file in lessons/ adds itself here, in order.
const LESSONS = [];
