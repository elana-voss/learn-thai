// Everything that belongs to this lesson and to no other. The fields are explained in 01.js.
LESSONS.push({
  id: 'lesson24',
  topic: 'Living here',
  title: 'My body',
  cast: { tom: { voice: 'm' }, nok: { voice: 'f' }, mali: { voice: 'f' }, doctor: { voice: 'f' } },
  place: 'clinic',
  things: [],
  left: 'tom', right: 'doctor', guest: 'nok',
  partner: 'doctor',
  learner: { m: { who: 'tom' }, f: { who: 'mali' } },
  // Arm and leg are kept apart. Hair sounds like I, face like next.
  groups: [
    ['head', 'eye', 'hand'],
    ['leg', 'tooth', 'better'],
    ['arm', 'mouth', 'cough'],
    ['back', 'foot', 'ear'],
    ['pill', 'times', 'after'],
    ['hair', 'face']
  ],
  flow: [
    [{ who: 'tom', th: 'ปวดหัวมากครับ', en: 'I have a bad headache.', parts: ['ache', 'head', 'very', 'polite-m'] },
      { who: 'mali', th: 'ตาแดงมากค่ะ', en: 'Your eyes are very red.', parts: ['eye', 'red', 'very', 'polite-f'] },
      { who: 'tom', th: 'วางมือบนหัวครับ', en: 'Put your hand on your head.', parts: ['put', 'hand', 'on', 'head', 'polite-m'] }],
    [{ who: 'mali', th: 'กินหวานปวดฟันค่ะ', en: 'Sweet things give me a toothache.', parts: ['eat', 'sweet', 'ache', 'tooth', 'polite-f'] },
      { who: 'tom', th: 'กินยาแล้วดีขึ้นครับ', en: "I took medicine and I'm better.", parts: ['eat', 'medicine', 'already', 'better', 'polite-m'] },
      { who: 'mali', th: 'เจ็บขาขวาค่ะ', en: 'My right leg hurts.', parts: ['hurt', 'leg', 'right', 'polite-f'] }],
    [{ who: 'tom', th: 'ไอสามวันแล้วครับ', en: "I've been coughing for three days.", parts: ['cough', 'three', 'day', 'already', 'polite-m'] },
      { who: 'mali', th: 'เจ็บในปากค่ะ', en: 'It hurts in my mouth.', parts: ['hurt', 'in', 'mouth', 'polite-f'] },
      { who: 'tom', th: 'เจ็บแขนซ้ายครับ', en: 'My left arm hurts.', parts: ['hurt', 'arm', 'left', 'polite-m'] }],
    [{ who: 'mali', th: 'นั่งนานปวดหลังค่ะ', en: 'Sitting for a long time gives me a backache.', parts: ['sit', 'long-time', 'ache', 'back', 'polite-f'] },
      { who: 'tom', th: 'เดินนานปวดเท้าครับ', en: 'Walking for a long time makes my feet ache.', parts: ['walk', 'long-time', 'ache', 'foot', 'polite-m'] },
      { who: 'mali', th: 'ปวดหูเพราะเสียงดังค่ะ', en: "My ears ache because it's so noisy.", parts: ['ache', 'ear', 'because', 'noisy', 'polite-f'] }],
    [{ who: 'tom', th: 'กินสองเม็ดครับ', en: 'Take two tablets.', parts: ['eat', 'two', 'pill', 'polite-m'] },
      { who: 'mali', th: 'วันละสามครั้งค่ะ', en: 'Three times a day.', parts: ['day', 'per', 'three', 'times', 'polite-f'] },
      { who: 'tom', th: 'พักหลังจากกินยาครับ', en: 'Rest after taking the medicine.', parts: ['rest', 'after', 'eat', 'medicine', 'polite-m'] }],
    [{ who: 'mali', th: 'ผมสีดำค่ะ', en: 'My hair is black.', parts: ['hair', 'colour', 'black', 'polite-f'] },
      { who: 'tom', th: 'หน้าแดงเพราะแดดครับ', en: 'Your face is red from the sun.', parts: ['face', 'red', 'because', 'sunshine', 'polite-m'] }]
  ],
  vary: [
    [
      { who: 'tom', th: 'เจ็บแขนซ้ายครับ', en: 'My left arm hurts.', parts: ['hurt', 'arm', 'left', 'polite-m'] },
      { who: 'tom', th: 'เจ็บแขนขวาครับ', en: 'My right arm hurts.', parts: ['hurt', 'arm', 'right', 'polite-m'] },
      { who: 'tom', th: 'เจ็บขาขวาครับ', en: 'My right leg hurts.', parts: ['hurt', 'leg', 'right', 'polite-m'] },
      { who: 'tom', th: 'เจ็บเท้าขวาครับ', en: 'My right foot hurts.', parts: ['hurt', 'foot', 'right', 'polite-m'] },
      { who: 'tom', th: 'เจ็บเท้าซ้ายครับ', en: 'My left foot hurts.', parts: ['hurt', 'foot', 'left', 'polite-m'] }
    ],
    [
      { who: 'mali', th: 'ครั้งละสองเม็ดค่ะ', en: 'Two tablets at a time.', parts: ['times', 'per', 'two', 'pill', 'polite-f'] },
      { who: 'mali', th: 'วันละสองเม็ดค่ะ', en: 'Two tablets a day.', parts: ['day', 'per', 'two', 'pill', 'polite-f'] },
      { who: 'mali', th: 'วันละสองครั้งค่ะ', en: 'Twice a day.', parts: ['day', 'per', 'two', 'times', 'polite-f'] },
      { who: 'mali', th: 'วันละสามครั้งค่ะ', en: 'Three times a day.', parts: ['day', 'per', 'three', 'times', 'polite-f'] },
      { who: 'mali', th: 'วันละสามเม็ดค่ะ', en: 'Three tablets a day.', parts: ['day', 'per', 'three', 'pill', 'polite-f'] },
      { who: 'mali', th: 'ครั้งละสามเม็ดค่ะ', en: 'Three tablets at a time.', parts: ['times', 'per', 'three', 'pill', 'polite-f'] }
    ]
  ],
  notAsExtra: ['polite-m', 'polite-f', 'i-m', 'i-f', 'never-mind', 'and-you'],
  // At the doctor: you say what hurts and since when, and hear how often to take the pills.
  scene: [
    { th: 'เป็นอะไรคะ', en: "What's wrong?", parts: ['be', 'what', 'polite-f'], pose: 'give',
      m: { th: 'ปวดหัวครับ แล้วก็ไอมากครับ', en: 'I have a headache. And I cough a lot.', parts: ['ache', 'head', 'polite-m', 'then', 'cough', 'very', 'polite-m'], pose: 'head' },
      f: { th: 'ปวดหัวค่ะ แล้วก็ไอมากค่ะ', en: 'I have a headache. And I cough a lot.', parts: ['ache', 'head', 'polite-f', 'then', 'cough', 'very', 'polite-f'], pose: 'head' } },
    { th: 'เป็นมากี่วันแล้วคะ', en: 'How many days have you had it?', parts: ['be', 'come', 'how-many', 'day', 'already', 'polite-f'], pose: 'give',
      m: { th: 'สามวันแล้วครับ ไปทำงานได้ไหมครับ', en: 'Three days. Can I go to work?', parts: ['three', 'day', 'already', 'polite-m', 'go', 'work', 'can', 'question', 'polite-m'], pose: 'give' },
      f: { th: 'สามวันแล้วค่ะ ไปทำงานได้ไหมคะ', en: 'Three days. Can I go to work?', parts: ['three', 'day', 'already', 'polite-f', 'go', 'work', 'can', 'question', 'polite-f'], pose: 'give' } },
    { th: 'ไม่ได้ค่ะ กินยาครั้งละสองเม็ดค่ะ วันละสามครั้งค่ะ', en: 'No. Take two tablets at a time. Three times a day.', parts: ['not', 'can', 'polite-f', 'eat', 'medicine', 'times', 'per', 'two', 'pill', 'polite-f', 'day', 'per', 'three', 'times', 'polite-f'], pose: 'give',
      m: { th: 'วันละสามครั้งใช่ไหมครับ ขอบคุณครับ', en: 'Three times a day, right? Thank you.', parts: ['day', 'per', 'three', 'times', 'yes', 'question', 'polite-m', 'thanks', 'polite-m'], pose: 'wai' },
      f: { th: 'วันละสามครั้งใช่ไหมคะ ขอบคุณค่ะ', en: 'Three times a day, right? Thank you.', parts: ['day', 'per', 'three', 'times', 'yes', 'question', 'polite-f', 'thanks', 'polite-f'], pose: 'wai' } }
  ],
  questions: {
    about: [
      { m: { who: 'nok', th: 'ทอมเป็นอะไรคะ', en: "What's wrong, Tom?", parts: ['tom', 'be', 'what', 'polite-f'], pose: 'give', answer: { th: 'ปวดหัวครับ', en: 'I have a headache.', parts: ['ache', 'head', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิเป็นอะไรคะ', en: "What's wrong, Mali?", parts: ['mali', 'be', 'what', 'polite-f'], pose: 'give', answer: { th: 'ปวดหัวค่ะ', en: 'I have a headache.', parts: ['ache', 'head', 'polite-f'] } } },
      { m: { who: 'nok', th: 'ทอมไปทำงานได้ไหมคะ', en: 'Can you go to work, Tom?', parts: ['tom', 'go', 'work', 'can', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ได้ครับ', en: "No, I can't.", parts: ['not', 'can', 'polite-m'] } },
        f: { who: 'nok', th: 'มะลิไปทำงานได้ไหมคะ', en: 'Can you go to work, Mali?', parts: ['mali', 'go', 'work', 'can', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่ได้ค่ะ', en: "No, I can't.", parts: ['not', 'can', 'polite-f'] } } }
    ],
    own: [
      { m: { who: 'nok', th: 'คุณปวดหัวบ่อยไหมคะ', en: 'Do you often have headaches?', parts: ['you', 'ache', 'head', 'often', 'question', 'polite-f'], pose: 'give', answer: { th: 'ไม่บ่อยครับ', en: 'Not often.', parts: ['not', 'often', 'polite-m'] } },
        f: { who: 'nok', th: 'คุณปวดหัวบ่อยไหมคะ', en: 'Do you often have headaches?', parts: ['you', 'ache', 'head', 'often', 'question', 'polite-f'], pose: 'give', answer: { th: 'บ่อยค่ะ', en: 'Yes, often.', parts: ['often', 'polite-f'] } } }
    ]
  }
});
