// Every word of the whole course, once. The ID is permanent: progress is stored under it, so never rename or reuse one.
// th = spoken Thai, en = meaning, look = what the picture shows (read out by screen readers without giving the meaning away),
// say = the Thai in our letters (rules in METHOD.md), forms = other ways it is said, tile = shown as this English word instead of a picture (see METHOD.md), who = always said by this person, forms = other spellings of the same word.
// Thai wording is checked by AI only, see "Language" in PLAN.md.
const WORDS = {
  'hello':    { th: 'สวัสดี', say: 'sà-wàt-dii', en: 'hello', look: 'A woman with her palms together' },
  'polite-m': { th: 'ครับ', say: 'khráp', en: 'polite ending, said by a man', look: 'A man speaking, the end of his words marked red', who: 'tom' },
  'polite-f': { th: 'ค่ะ', say: 'khâ', en: 'polite ending, said by a woman', look: 'A woman speaking, the end of her words marked red', who: 'nok', forms: { 'คะ': 'khá' } },
  'i-m':      { th: 'ผม', say: 'phǒm', en: 'I, said by a man', look: 'A man with his hand on his chest', who: 'tom' },
  'i-f':      { th: 'ฉัน', say: 'chǎn', en: 'I, said by a woman', look: 'A woman with her hand on her chest', who: 'nok' },
  'you':      { th: 'คุณ', say: 'khun', en: 'you', look: 'A man pointing to the woman facing him' },
  'name':     { th: 'ชื่อ', say: 'chûe', en: 'name', look: 'A badge with a face and writing' },
  'what':     { th: 'อะไร', say: 'à-rai', en: 'what', look: 'A closed box with question marks' },
  'who':      { th: 'ใคร', say: 'khrai', en: 'who', look: 'A dark outline of a person with a question mark' },
  'this':     { th: 'นี่', say: 'nîi', en: 'this', look: 'A finger pointing at a mango close by' },
  'friend':   { th: 'เพื่อน', say: 'phûean', en: 'friend', look: 'Two people arm in arm, laughing' },
  'fine':     { th: 'สบายดี', say: 'sà-baai-dii', en: 'fine, well', look: 'A smiling woman with her thumb up' },
  'thanks':   { th: 'ขอบคุณ', say: 'khàwp-khun', en: 'thank you', look: 'A woman receiving a present, palms together' },
  'yes':      { th: 'ใช่', say: 'châi', en: 'yes, that is right', look: 'A man nodding, with a tick' },
  'not':      { th: 'ไม่', say: 'mâi', en: 'not', look: 'A man shaking his head, with a cross' },
  'question': { th: 'ไหม', say: 'mǎi', en: 'makes a yes-or-no question', look: 'A speech bubble with a question mark between a tick and a cross' },

  // Lesson 2
  'sorry':     { th: 'ขอโทษ', say: 'khǎw-thôot', en: 'sorry', look: 'A man bowing his head, palms together, beside a spilled cup' },
  'never-mind':{ th: 'ไม่เป็นไร', say: 'mâi-pen-rai', en: 'never mind, no problem', look: 'The words never mind', tile: 'never mind' },
  'he-she':    { th: 'เขา', say: 'khǎo', en: 'he, she', look: 'Two people talking, one pointing to a third person further away' },
  'speak':     { th: 'พูด', say: 'phûut', en: 'speak', look: 'A man with his mouth open and sound coming out' },
  'thai':      { th: 'ไทย', say: 'thai', en: 'Thai', look: 'A woman with a speech bubble in the colours of the Thai flag' },
  'english':   { th: 'อังกฤษ', say: 'ang-krìt', en: 'English', look: 'A man with a speech bubble in the colours of the British flag' },
  'can':       { th: 'ได้', say: 'dâai', en: 'can', look: 'The word can', tile: 'can' },
  'understand':{ th: 'เข้าใจ', say: 'khâo-jai', en: 'understand', look: 'A smiling man with a light bulb over his head' },
  'slowly':    { th: 'ช้าๆ', say: 'cháa-cháa', en: 'slowly', look: 'A snail' },
  'again':     { th: 'อีกครั้ง', say: 'ìik-khráng', en: 'once more', look: 'The word again', tile: 'again' },
  'a-little':  { th: 'นิดหน่อย', say: 'nít-nòi', en: 'a little', look: 'A tall glass with very little in it' },
  'like':      { th: 'ชอบ', say: 'châwp', en: 'like', look: 'A happy woman holding a heart' },
  'eat':       { th: 'กิน', say: 'kin', en: 'eat', look: 'A man putting a spoon in his mouth' },
  'drink':     { th: 'ดื่ม', say: 'dùem', en: 'drink', look: 'A woman with a glass at her lips' },
  'spicy':     { th: 'เผ็ด', say: 'phèt', en: 'spicy', look: 'A man with a red face, his tongue out, and a flame' },
  'coffee':    { th: 'กาแฟ', say: 'kaa-fae', en: 'coffee', look: 'A steaming cup on a saucer' },
  'and-you':   { th: 'แล้วคุณล่ะ', say: 'láew-khun-lâ', en: 'and you?', look: 'The words and you, with a question mark', tile: 'and you?' },

  // Lesson 3
  'sit':       { th: 'นั่ง', say: 'nâng', en: 'sit', look: 'A woman on a chair' },
  'stand':     { th: 'ยืน', say: 'yuen', en: 'stand', look: 'A man on his feet, an arrow pointing up' },
  'chair':     { th: 'เก้าอี้', say: 'kâo-îi', en: 'chair', look: 'A wooden seat with a back' },
  'come':      { th: 'มา', say: 'maa', en: 'come', look: 'A woman beckoning, a man walking towards her' },
  'here':      { th: 'ตรงนี้', say: 'trong-níi', en: 'here', look: 'A woman pointing at a marked spot right beside her' },
  'look':      { th: 'ดู', say: 'duu', en: 'look', look: 'A man with binoculars, a bird' },
  'walk':      { th: 'เดิน', say: 'doen', en: 'walk', look: 'A woman taking a big step on a pavement' },
  'stop':      { th: 'หยุด', say: 'yùt', en: 'stop', look: 'A red sign with a raised hand' },
  'listen':    { th: 'ฟัง', say: 'fang', en: 'listen', look: 'A man with his hand behind his ear' },
  'table':     { th: 'โต๊ะ', say: 'tó', en: 'table', look: 'A wooden top on four legs' },
  'there':     { th: 'ตรงนั้น', say: 'trong-nán', en: 'there, over there', look: 'A woman pointing at a marked spot far away' },
  'be-at':     { th: 'อยู่', say: 'yùu', en: 'be somewhere', look: 'The words is at', tile: 'is at' },
  'where':     { th: 'ที่ไหน', say: 'thîi-nǎi', en: 'where', look: 'The word where, with a question mark', tile: 'where?', forms: { 'ไหน': 'nǎi' } },
  'toilet':    { th: 'ห้องน้ำ', say: 'hông-náam', en: 'toilet, bathroom', look: 'A white bowl with a tank' },
  'go':        { th: 'ไป', say: 'pai', en: 'go', look: 'A man walking away from a woman' },
  'water':     { th: 'น้ำ', say: 'náam', en: 'water', look: 'A glass filled with something clear and blue' },
  'from':      { th: 'จาก', say: 'jàak', en: 'from', look: 'The word from', tile: 'from' },
  'bye':       { th: 'บ๊ายบาย', say: 'báai-baai', en: 'bye', look: 'A man waving after a woman who walks away' }
};
// People's names: used in sentences, not counted as vocabulary.
const NAMES = {
  'tom':  { th: 'ทอม', say: 'thawm', en: 'Tom', look: 'Tom', who: 'tom' },
  'nok':  { th: 'นก', say: 'nók', en: 'Nok', look: 'Nok', who: 'nok' },
  'lek':  { th: 'เล็ก', say: 'lék', en: 'Lek', look: 'Lek', who: 'lek' },
  'mali': { th: 'มะลิ', say: 'má-lí', en: 'Mali', look: 'Mali', who: 'mali' }
};
