// Every word of the whole course, once. The ID is permanent: progress is stored under it, so never rename or reuse one.
// th = spoken Thai, en = meaning, look = what the picture shows (read out by screen readers without giving the meaning away),
// tile = shown as this English word instead of a picture (see METHOD.md), who = always said by this person, forms = other spellings of the same word.
// Thai wording is checked by AI only, see "Language" in PLAN.md.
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
  'question': { th: 'ไหม', en: 'makes a yes-or-no question', look: 'A speech bubble with a question mark between a tick and a cross' },

  // Lesson 2
  'sorry':     { th: 'ขอโทษ', en: 'sorry', look: 'A man bowing his head, palms together, beside a spilled cup' },
  'never-mind':{ th: 'ไม่เป็นไร', en: 'never mind, no problem', look: 'The words never mind', tile: 'never mind' },
  'he-she':    { th: 'เขา', en: 'he, she', look: 'Two people talking, one pointing to a third person further away' },
  'speak':     { th: 'พูด', en: 'speak', look: 'A man with his mouth open and sound coming out' },
  'thai':      { th: 'ไทย', en: 'Thai', look: 'A woman with a speech bubble in the colours of the Thai flag' },
  'english':   { th: 'อังกฤษ', en: 'English', look: 'A man with a speech bubble in the colours of the British flag' },
  'can':       { th: 'ได้', en: 'can', look: 'The word can', tile: 'can' },
  'understand':{ th: 'เข้าใจ', en: 'understand', look: 'A smiling man with a light bulb over his head' },
  'slowly':    { th: 'ช้าๆ', en: 'slowly', look: 'A snail' },
  'again':     { th: 'อีกครั้ง', en: 'once more', look: 'The word again', tile: 'again' },
  'a-little':  { th: 'นิดหน่อย', en: 'a little', look: 'A tall glass with very little in it' },
  'like':      { th: 'ชอบ', en: 'like', look: 'A happy woman holding a heart' },
  'eat':       { th: 'กิน', en: 'eat', look: 'A man putting a spoon in his mouth' },
  'drink':     { th: 'ดื่ม', en: 'drink', look: 'A woman with a glass at her lips' },
  'spicy':     { th: 'เผ็ด', en: 'spicy', look: 'A man with a red face, his tongue out, and a flame' },
  'coffee':    { th: 'กาแฟ', en: 'coffee', look: 'A steaming cup on a saucer' },
  'and-you':   { th: 'แล้วคุณล่ะ', en: 'and you?', look: 'The words and you, with a question mark', tile: 'and you?' },

  // Lesson 3
  'sit':       { th: 'นั่ง', en: 'sit', look: 'A woman on a chair' },
  'stand':     { th: 'ยืน', en: 'stand', look: 'A man on his feet, an arrow pointing up' },
  'chair':     { th: 'เก้าอี้', en: 'chair', look: 'A wooden seat with a back' },
  'come':      { th: 'มา', en: 'come', look: 'A woman beckoning, a man walking towards her' },
  'here':      { th: 'ตรงนี้', en: 'here', look: 'A woman pointing at a marked spot right beside her' },
  'look':      { th: 'ดู', en: 'look', look: 'A man with binoculars, a bird' },
  'walk':      { th: 'เดิน', en: 'walk', look: 'A woman taking a big step on a pavement' },
  'stop':      { th: 'หยุด', en: 'stop', look: 'A red sign with a raised hand' },
  'listen':    { th: 'ฟัง', en: 'listen', look: 'A man with his hand behind his ear' },
  'table':     { th: 'โต๊ะ', en: 'table', look: 'A wooden top on four legs' },
  'there':     { th: 'ตรงนั้น', en: 'there, over there', look: 'A woman pointing at a marked spot far away' },
  'be-at':     { th: 'อยู่', en: 'be somewhere', look: 'The words is at', tile: 'is at' },
  'where':     { th: 'ที่ไหน', en: 'where', look: 'The word where, with a question mark', tile: 'where?', forms: ['ไหน'] },
  'toilet':    { th: 'ห้องน้ำ', en: 'toilet, bathroom', look: 'A white bowl with a tank' },
  'go':        { th: 'ไป', en: 'go', look: 'A man walking away from a woman' },
  'water':     { th: 'น้ำ', en: 'water', look: 'A glass filled with something clear and blue' },
  'from':      { th: 'จาก', en: 'from', look: 'The word from', tile: 'from' },
  'bye':       { th: 'บ๊ายบาย', en: 'bye', look: 'Two people waving to each other from far apart' }
};
// People's names: used in sentences, not counted as vocabulary.
const NAMES = {
  'tom':  { th: 'ทอม', en: 'Tom', look: 'Tom', who: 'tom' },
  'nok':  { th: 'นก', en: 'Nok', look: 'Nok', who: 'nok' },
  'lek':  { th: 'เล็ก', en: 'Lek', look: 'Lek', who: 'lek' },
  'mali': { th: 'มะลิ', en: 'Mali', look: 'Mali', who: 'mali' }
};
