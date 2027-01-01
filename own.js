// What the learner chooses about himself: country and job ("About you" in the lesson list). Lessons 3 and 26 teach the two words.
// In a lesson file <country> and <job> stand for them, in th and en, and my-country and my-job in parts and groups.
// en = name in the list and in a sentence; a = in a sentence, where that differs; is = a word that a lesson teaches anyway;
// use = the words of the sentence, where it isn't เป็น and the job. label = name in the list only.
// In other languages (lang/) a sentence can ask for a form of its own, such as <job:f>.
const OWN = {
  country: {
    'england':     { is: 'english', en: 'England', label: 'United Kingdom' },
    'australia':   { th: 'ออสเตรเลีย', say: 'áwt-sà-tree-lia', en: 'Australia' },
    'austria':     { th: 'ออสเตรีย', say: 'áwt-sà-tria', en: 'Austria' },
    'belgium':     { th: 'เบลเยียม', say: 'ben-yîam', en: 'Belgium' },
    'brazil':      { th: 'บราซิล', say: 'braa-sin', en: 'Brazil' },
    'canada':      { th: 'แคนาดา', say: 'khae-naa-daa', en: 'Canada' },
    'china':       { th: 'จีน', say: 'jiin', en: 'China' },
    'czechia':     { th: 'เช็ก', say: 'chék', en: 'Czechia' },
    'denmark':     { th: 'เดนมาร์ก', say: 'deen-màak', en: 'Denmark' },
    'finland':     { th: 'ฟินแลนด์', say: 'fin-laen', en: 'Finland' },
    'france':      { th: 'ฝรั่งเศส', say: 'fà-ràng-sèet', en: 'France' },
    'germany':     { th: 'เยอรมัน', say: 'yoe-rá-man', en: 'Germany' },
    'india':       { th: 'อินเดีย', say: 'in-dia', en: 'India' },
    'ireland':     { th: 'ไอร์แลนด์', say: 'ai-laen', en: 'Ireland' },
    'italy':       { th: 'อิตาลี', say: 'ì-taa-lîi', en: 'Italy' },
    'japan':       { th: 'ญี่ปุ่น', say: 'yîi-pùn', en: 'Japan' },
    'netherlands': { th: 'เนเธอร์แลนด์', say: 'nee-thoe-laen', en: 'Netherlands', a: 'the Netherlands' },
    'new-zealand': { th: 'นิวซีแลนด์', say: 'niu-sii-laen', en: 'New Zealand' },
    'norway':      { th: 'นอร์เวย์', say: 'naw-wee', en: 'Norway' },
    'poland':      { th: 'โปแลนด์', say: 'poo-laen', en: 'Poland' },
    'portugal':    { th: 'โปรตุเกส', say: 'proo-tù-kèet', en: 'Portugal' },
    'russia':      { th: 'รัสเซีย', say: 'rát-sia', en: 'Russia' },
    'singapore':   { th: 'สิงคโปร์', say: 'sǐng-khá-poo', en: 'Singapore' },
    'south-korea': { th: 'เกาหลีใต้', say: 'kao-lǐi-tâi', en: 'South Korea' },
    'spain':       { th: 'สเปน', say: 'sà-peen', en: 'Spain' },
    'sweden':      { th: 'สวีเดน', say: 'sà-wii-deen', en: 'Sweden' },
    'switzerland': { th: 'สวิตเซอร์แลนด์', say: 'sà-wít-soe-laen', en: 'Switzerland' },
    'ukraine':     { th: 'ยูเครน', say: 'yuu-khreen', en: 'Ukraine' },
    'usa':         { th: 'อเมริกา', say: 'à-mee-rí-kaa', en: 'USA', a: 'the USA' }
  },
  job: {
    'teacher':        { is: 'teacher', en: 'teacher', a: 'a teacher' },
    'accountant':     { th: 'นักบัญชี', say: 'nák-ban-chii', en: 'accountant', a: 'an accountant' },
    'architect':      { th: 'สถาปนิก', say: 'sà-thǎa-pà-ník', en: 'architect', a: 'an architect' },
    'artist':         { th: 'ศิลปิน', say: 'sǐn-lá-pin', en: 'artist', a: 'an artist' },
    'barber':         { th: 'ช่างทำผม', say: 'châng-tham-phǒm', en: 'hairdresser', a: 'a hairdresser' },
    'builder':        { th: 'ช่างก่อสร้าง', say: 'châng-kàw-sâang', en: 'builder', a: 'a builder' },
    'chef':           { th: 'เชฟ', say: 'chép', en: 'chef', a: 'a chef' },
    'mechanic':       { th: 'ช่างซ่อมรถ', say: 'châng-sôm-rót', en: 'car mechanic', a: 'a car mechanic' },
    'dentist':        { th: 'หมอฟัน', say: 'mǎw-fan', en: 'dentist', a: 'a dentist' },
    'designer':       { th: 'นักออกแบบ', say: 'nák-àwk-bàep', en: 'designer', a: 'a designer' },
    'doctor':         { is: 'doctor', en: 'doctor', a: 'a doctor' },
    'electrician':    { th: 'ช่างไฟ', say: 'châng-fai', en: 'electrician', a: 'an electrician' },
    'engineer':       { th: 'วิศวกร', say: 'wít-sà-wá-kawn', en: 'engineer', a: 'an engineer' },
    'farmer':         { th: 'เกษตรกร', say: 'kà-sèet-trà-kawn', en: 'farmer', a: 'a farmer' },
    'journalist':     { th: 'นักข่าว', say: 'nák-khàao', en: 'journalist', a: 'a journalist' },
    'lawyer':         { th: 'ทนาย', say: 'thá-naai', en: 'lawyer', a: 'a lawyer' },
    'manager':        { th: 'ผู้จัดการ', say: 'phûu-jàt-kaan', en: 'manager', a: 'a manager' },
    'musician':       { th: 'นักดนตรี', say: 'nák-don-trii', en: 'musician', a: 'a musician' },
    'nurse':          { th: 'พยาบาล', say: 'phá-yaa-baan', en: 'nurse', a: 'a nurse' },
    'office-worker':  { th: 'พนักงานออฟฟิศ', say: 'phá-nák-ngaan-óp-fít', en: 'office worker', a: 'an office worker' },
    'photographer':   { th: 'ช่างภาพ', say: 'châng-phâap', en: 'photographer', a: 'a photographer' },
    'police':         { is: 'police', en: 'police officer', a: 'a police officer' },
    'programmer':     { th: 'โปรแกรมเมอร์', say: 'proo-kraem-môe', en: 'programmer', a: 'a programmer' },
    'retired':        { th: 'เกษียณ', say: 'kà-sǐan', en: 'retired', use: ['retired', 'already'] },
    'salesperson':    { th: 'พนักงานขาย', say: 'phá-nák-ngaan-khǎai', en: 'salesperson', a: 'a salesperson' },
    'scientist':      { th: 'นักวิทยาศาสตร์', say: 'nák-wít-thá-yaa-sàat', en: 'scientist', a: 'a scientist' },
    'self-employed':  { th: 'ธุรกิจส่วนตัว', say: 'thú-rá-kìt-sùan-tua', en: 'self-employed', use: ['do', 'self-employed'] },
    'soldier':        { th: 'ทหาร', say: 'thá-hǎan', en: 'soldier', a: 'a soldier' },
    'student':        { is: 'uni-student', en: 'university student', a: 'a university student' },
    'waiter':         { th: 'พนักงานเสิร์ฟ', say: 'phá-nák-ngaan-sòep', en: 'waiter', a: 'a waiter' },
    'writer':         { th: 'นักเขียน', say: 'nák-khǐan', en: 'writer', a: 'a writer' }
  }
};
// Their pictures: the flags are in flags.js, the jobs in art.js.
for (const [kind, all] of Object.entries(OWN)) for (const [id, w] of Object.entries(all)) if (!w.is) WORDS[id] = { look: (kind === 'job' ? 'A person at work: ' : 'A flag: ') + w.en, ...w };

/* A lesson with the learner's own country and job in it. Without a choice it is England and teacher. */
function personal(lesson, { country, job } = {}) {
  const c = OWN.country[country] ? country : 'england', j = OWN.job[job] ? job : 'teacher', C = OWN.country[c], J = OWN.job[j];
  const parts = { 'my-country': [C.is || c], 'my-job': J.use || ['be', J.is || j] }, taught = { 'my-country': C.is ? [] : [c], 'my-job': J.is ? [] : [j] };
  const th = { country: WORDS[C.is || c].th, job: parts['my-job'].map(p => WORDS[p].th).join('') }, own = { country: C, job: J };
  const fill = (x, key) => Array.isArray(x) ? x.flatMap(y => typeof y === 'string' ? (key === 'groups' ? taught : parts)[y] || [y] : [fill(y, key)])
    : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, fill(y, k)]))
    : typeof x === 'string' ? x.replace(/<(country|job)(?::(\w+))?>/g, (all, k, form) => key === 'en' ? own[k][form] || own[k].a || own[k].en : th[k]) : x;
  return fill(lesson, '');
}
