// All pictures are drawn here. Flat shapes, light from the upper left.
const C = { ink: '#1b2a5c', gold: '#ffc629', red: '#d81e2c', teal: '#157a6e', white: '#fff', pink: '#f58ba8', sky: '#8fd3e8' };
const PEOPLE = {
  tom: { skin: '#f3c39a', shade: '#dfa577', hair: '#8a4b25', shirt: '#2b4aa0', fold: '#1f3780' },
  nok: { skin: '#dc9c68', shade: '#c17f4c', hair: '#1c1a2b', shirt: '#d81e2c', fold: '#ae1420' },
  lek: { skin: '#c98652', shade: '#ab6b3c', hair: '#1c1a2b', shirt: '#157a6e', fold: '#0e5c53' },
  mali: { skin: '#e8b083', shade: '#cf9264', hair: '#5a2f1c', shirt: '#8557b0', fold: '#694190' }
};
const ARMS = { // left elbow, left hand, right elbow, right hand (as seen by the viewer)
  rest:    [-50, 62, -42, 112, 50, 62, 42, 112],
  self:    [-50, 62, -42, 112, 54, 54, 6, 38],
  give:    [-50, 62, -42, 112, 58, 48, 92, 14],
  giveOut: [-58, 48, -92, 14, 50, 62, 42, 112],
  thumb:   [-50, 62, -42, 112, 62, 50, 58, 2],
  wai:     [-54, 56, -5, 22, 54, 56, 5, 22],
  heart:   [-54, 58, -9, 48, 54, 58, 9, 48],
  eat:     [-50, 62, -42, 112, 64, 50, 26, -14],
  drink:   [-50, 62, -42, 112, 64, 52, 26, -10],
  wave:    [-50, 62, -42, 112, 68, 30, 58, -34],
  fan:     [-68, 30, -46, -22, 68, 30, 46, -22],
  lift:    [-66, -12, -50, -88, 66, -12, 50, -88],
  swing:   [-58, 46, -72, 84, 50, 60, 26, 100],
  beckon:  [-50, 62, -42, 112, 68, 34, 70, -14],
  down:    [-50, 62, -42, 112, 66, 34, 80, 62],
  far:     [-50, 62, -42, 112, 62, 24, 98, -8],
  farOut:  [-62, 24, -98, -8, 50, 62, 42, 112],
  ear:     [-50, 62, -42, 112, 74, 20, 42, -34],
  look:    [-68, 22, -32, -36, 68, 22, 32, -36]
};
// Legs, for the few pictures that show a whole person. The body then ends at the hips.
const CLOTH = '#56607f', CLOTH2 = '#424b68', SHOE = '#2a2f45';
const LEGS = {
  stand: `<path d="M-37 100h36l-3 96h-30z" fill="${CLOTH}"/><path d="M1 100h36l-3 96H4z" fill="${CLOTH2}"/><path d="M-44 206q0-14 14-14h26v14zM4 192h26q14 0 14 14H4z" fill="${SHOE}"/>`,
  sit: `<path d="M-37 98h36v36h-38q-4-20 2-36z" fill="${CLOTH}"/><path d="M1 98h36q6 16 2 36H1z" fill="${CLOTH2}"/><path d="M-36 130h30l-2 66h-26z" fill="${CLOTH2}"/><path d="M6 130h30l-2 66H8z" fill="${SHOE}"/><path d="M-44 208q0-14 14-14h24v14zM6 194h24q14 0 14 14H6z" fill="${SHOE}"/>`,
  walk: `<path d="M-10 106L-32 150L-66 184" fill="none" stroke="${CLOTH2}" stroke-width="30" stroke-linejoin="round"/><path d="M8 106L38 146L40 192" fill="none" stroke="${CLOTH}" stroke-width="30" stroke-linejoin="round"/><path d="M-84 176l22 24l-12 10l-24-24zM24 192h34q18 2 20 16H24z" fill="${SHOE}"/>`
};
function person(who, { x = 0, y = 0, s = 1, pose = 'rest', mouth = 'smile', flip = false, dark = false, red = false, legs = '' } = {}) {
  const p = dark ? { skin: C.ink, shade: C.ink, hair: C.ink, shirt: C.ink, fold: C.ink } : red ? { ...PEOPLE[who], skin: '#ee7a5e', shade: '#d4573d' } : PEOPLE[who];
  const a = ARMS[pose], hip = legs ? 110 : 200;
  const arm = i => `<path d="M${i ? 30 : -30} 14Q${a[i * 4]} ${a[i * 4 + 1]} ${a[i * 4 + 2]} ${a[i * 4 + 3]}" fill="none" stroke="${i ? p.fold : p.shirt}" stroke-width="20" stroke-linecap="round"/>`;
  const hand = i => `<circle cx="${a[i * 4 + 2]}" cy="${a[i * 4 + 3]}" r="10.5" fill="${p.skin}"/>`;
  const longHair = who === 'nok';
  const back = who === 'mali' ? `<path d="M-37-46C-42-94 42-94 37-46L38-22Q30-12 22-14H-22Q-30-12-38-22Z" fill="${p.hair}"/>` : longHair ? `<path d="M-37-48C-42-96 42-96 37-48L41 10Q0 26-41 10Z" fill="${p.hair}"/>` : '';
  const fringe = who === 'tom'
    ? `<path d="M-32-46C-40-90 6-98 22-82C38-80 36-56 32-46C28-62 14-64 2-66C-12-66-26-62-32-46Z" fill="${p.hair}"/>`
    : longHair || who === 'mali'
      ? `<path d="M-33-42C-38-90 38-90 33-42C30-62 18-70 4-72C-6-62-24-60-33-42Z" fill="${p.hair}"/>`
      : `<path d="M-33-50C-36-94 36-94 33-50L27-62L16-58L6-66L-6-58L-18-65L-27-58Z" fill="${p.hair}"/>`;
  const eyes = mouth === 'happy'
    ? `<path d="M-17-40q5-7 10 0M7-40q5-7 10 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-12" cy="-41" r="3.4" fill="${C.ink}"/><circle cx="12" cy="-41" r="3.4" fill="${C.ink}"/>`;
  const glasses = who === 'lek' ? `<g fill="none" stroke="${C.ink}" stroke-width="2.6"><circle cx="-12" cy="-41" r="9"/><circle cx="12" cy="-41" r="9"/><path d="M-3-41h6"/></g>` : '';
  const lips = { smile: `<path d="M-9-25q9 9 18 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
    happy: `<path d="M-12-28h24q-3 15-12 15t-12-15Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    talk: `<ellipse cx="0" cy="-22" rx="7" ry="6" fill="#7d1822"/>`,
    open: `<ellipse cx="0" cy="-21" rx="9" ry="9" fill="#7d1822"/>`,
    sad: `<path d="M-9-19q9-9 18 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
    hot: `<path d="M-11-27h22q-2 15-11 15t-11-15Z" fill="#7d1822"/><path d="M-5-19h10v11a5 5 0 0 1-10 0z" fill="#ff8d8d"/><path d="M36-62q7 10 0 14q-7-4 0-14z" fill="#7cc7e8"/>`,
    flat: `<path d="M-8-22h16" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>` }[mouth];
  const extra = pose === 'wai' ? `<path d="M-9 34Q-10 8 0-6Q10 8 9 34Z" fill="${p.skin}"/><path d="M0-4V34" stroke="${p.shade}" stroke-width="2"/>`
    : pose === 'heart' ? `<path d="M0 58C-34 34-22 12-8 14Q-2 15 0 22Q2 15 8 14C22 12 34 34 0 58z" fill="${C.white}"/><path d="M0 52C-26 33-17 18-7 19Q-2 20 0 27Q2 20 7 19C17 18 26 33 0 52z" fill="#f0486a"/>`
    : pose === 'eat' ? `<path d="M30-12L8-20" stroke="#9aa3b5" stroke-width="5" stroke-linecap="round"/><ellipse cx="5" cy="-21" rx="8" ry="5" fill="#9aa3b5"/>`
    : pose === 'drink' ? `<path d="M8-28L32-20L26 4L6-4z" fill="#fff" stroke="#9aa3b5" stroke-width="2.500" stroke-linejoin="round"/><path d="M11-17L28-12L24 0L9-6z" fill="#8a4b25"/>`
    : pose === 'thumb' ? `<path d="M55 0V-15" stroke="${p.skin}" stroke-width="9" stroke-linecap="round"/>`
    : pose === 'self' ? `<path d="M6 38H-8" stroke="${p.skin}" stroke-width="10" stroke-linecap="round"/>`
    : pose === 'give' ? `<path d="M92 14l17-9" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>`
    : pose === 'down' ? `<path d="M80 62l7 17" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>`
    : pose === 'far' ? `<path d="M98-8l17-7" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>`
    : pose === 'farOut' ? `<path d="M-98-8l-17-7" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>`
    : pose === 'look' ? `<path d="M-30-54h26v26h-26zM4-54h26v26H4zM-6-46H6v10H-6z" fill="${C.ink}"/><circle cx="-17" cy="-41" r="9" fill="#8fd3e8"/><circle cx="17" cy="-41" r="9" fill="#8fd3e8"/><path d="M-33-34v8M33-34v8" stroke="${p.skin}" stroke-width="12" stroke-linecap="round"/>`
    : pose === 'giveOut' ? `<path d="M-92 14l-17-9" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${back}
    <path d="M-11-14h22v20h-22z" fill="${p.shade}"/>${legs && LEGS[legs]}
    <path d="M-40 26Q-38 0-14 0Q0 12 14 0Q38 0 40 26L38 ${hip}H-38Z" fill="${p.shirt}"/>
    <path d="M14 0Q38 0 40 26L38 ${hip}H14Q26 90 14 0Z" fill="${p.fold}"/>
    <ellipse cx="0" cy="-42" rx="32" ry="35" fill="${p.skin}"/>
    ${dark ? '' : eyes + glasses + lips}${fringe}
    ${arm(0)}${arm(1)}${hand(0)}${hand(1)}${dark ? '' : extra}</g>`;
}
const spot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.white}"/>`;
const q = (x, y, s, c = C.red) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13-14C-13-34 15-34 15-15C15-2 0-2 0 11" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="27" r="5.6" fill="${c}"/></g>`;
const tick = (x, y, s, c = C.teal) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-16 0L-4 13L18-14" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (x, y, s, c = C.red) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14-14L14 14M14-14L-14 14" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
const bubble = (inner, x = 0) => `<path d="M${x + 88} 20h86a14 14 0 0 1 14 14v36a14 14 0 0 1-14 14h-62l-20 18l2-18h-6a14 14 0 0 1-14-14V34a14 14 0 0 1 14-14z" fill="${C.white}"/>${inner}`;
const ending = c => bubble(`<path d="M90 52h44" stroke="#b9c0d6" stroke-width="9" stroke-linecap="round"/><circle cx="160" cy="52" r="13" fill="${c}"/>`);
const nod = d => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

// Things that stand on a table or are held up in a scene. Drawn around 0,0, about 60 wide.
const THINGS = {
  cup: `<path d="M-22-14h40v18a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="#fff"/><path d="M18-8h6a9 9 0 0 1 0 18h-8" fill="none" stroke="#fff" stroke-width="6"/><ellipse cx="-2" cy="-14" rx="20" ry="5" fill="#6b3a1c"/><path d="M-10-26q-6-8 0-14t0-14M6-26q-6-8 0-14t0-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  bowl: `<ellipse cx="0" cy="-10" rx="32" ry="10" fill="#fff"/><path d="M-32-10h64q-3 32-32 32t-32-32z" fill="#2b4aa0"/><path d="M-26-11q26-22 52 0z" fill="#ffc629"/><circle cx="-8" cy="-16" r="4" fill="#d81e2c"/><circle cx="9" cy="-15" r="4" fill="#7dbb3c"/>`,
  hotbowl: `<ellipse cx="0" cy="-10" rx="32" ry="10" fill="#fff"/><path d="M-32-10h64q-3 32-32 32t-32-32z" fill="#2b4aa0"/><path d="M-26-11q26-22 52 0z" fill="#e4521b"/><path d="M-16-14q10-14 26-8M-6-20q14-2 20 8" fill="none" stroke="#d81e2c" stroke-width="7" stroke-linecap="round"/><path d="M-14-32q-10-12 0-22q2 8 8 4q6 12-8 18zM10-34q-8-10 2-20q2 8 7 5q4 11-9 15z" fill="#ff8a1c"/>`,
  glass: `<path d="M-15-24h30l-4 44h-22z" fill="#fff"/><path d="M-13-10h26l-3 28h-20z" fill="#5cb8e6"/>`,
  jug: `<path d="M-20-44h36l6 64h-48z" fill="#fff"/><path d="M-22-14h40l3 32h-46z" fill="#5cb8e6"/><path d="M17-34h10q10 0 9 12l-2 14q-1 8-12 8" fill="none" stroke="#fff" stroke-width="6"/>`,
  chilli: `<path d="M-26-12C-10 2 14 6 30 26C6 26-22 14-34-4z" fill="#d81e2c"/><path d="M-36-16q-2 12 10 12q4-8-2-12z" fill="#157a6e"/><path d="M-32-14q-6-6-4-14" fill="none" stroke="#157a6e" stroke-width="5" stroke-linecap="round"/>`
};
const thing = (id, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${THINGS[id]}</g>`;
const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46-60h12V40h-12zM34-60h12V40H34z" fill="#a96f38"/><path d="M-46-66h92v22h-92zM-34-30h68v14h-68z" fill="#c98b4e"/><path d="M-50 88h12V40h-12zM38 40h12v48H38z" fill="#8a5628"/><path d="M-50 30h100l8 18H-58z" fill="#e0a566"/><path d="M-58 48H58v10H-58z" fill="#a96f38"/><path d="M-58 58h13v60h-13zM45 58h13v60H45z" fill="#a96f38"/></g>`;
const pin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="22" ry="7" fill="#fff"/><path d="M0 0C-8-18-24-26-24-44a24 24 0 0 1 48 0C24-26 8-18 0 0z" fill="${C.red}"/><circle cx="0" cy="-44" r="9" fill="#fff"/></g>`;
const arrow = (x, y, s, turn = 0) => `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${s})" d="M-36-9H4V-26L38 0L4 26V9h-40z" fill="#fff"/>`;
const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 26C-40-4-26-28-11-26Q-3-25 0-15Q3-25 11-26C26-28 40-4 0 26z" fill="#f0486a"/>`;
const speech = flag => `<path d="M88 14h84a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-58l-22 20l2-20h-6a16 16 0 0 1-16-16V30a16 16 0 0 1 16-16z" fill="#fff"/>${flag}`;
// Flags are 92 by 56, at 84 24 in the speech bubble. Plain shapes, nothing is cut off.
const bars = (...b) => b.map(([y, h, c]) => `<rect x="84" y="${y}" width="92" height="${h}" fill="${c}"/>`).join('');
const cross2 = (a, b, c) => `<path d="M84 24h${a}L176 ${80 - b}v${b}h-${a}L84 ${24 + b}zM176 24h-${a}L84 ${80 - b}v${b}h${a}L176 ${24 + b}z" fill="${c}"/>`;

const PICS = {
  'hello': ['#8fd3e8', () => person('nok', { x: 100, y: 120, s: 1.1, pose: 'wai' })],
  'polite-m': ['#ff9d5c', () => person('tom', { x: 56, y: 146, s: .92, mouth: 'talk' }) + ending(C.red)],
  'polite-f': ['#f7a8bd', () => person('nok', { x: 56, y: 146, s: .92, mouth: 'talk' }) + ending(C.red)],
  'i-m': ['#ff9d5c', () => spot(100, 96, 84) + person('tom', { x: 100, y: 118, s: 1, pose: 'self', mouth: 'talk' })],
  'i-f': ['#f7a8bd', () => spot(100, 96, 84) + person('nok', { x: 100, y: 118, s: 1, pose: 'self', mouth: 'talk' })],
  'you': ['#8fd3e8', () => spot(152, 104, 62) + person('nok', { x: 154, y: 128, s: .72 }) + person('tom', { x: 42, y: 134, s: .72, pose: 'give', mouth: 'talk' })],
  'name': ['#a6d8a8', () => `<path d="M70-4L94 50M130-4L106 50" stroke="${C.red}" stroke-width="9"/><rect x="32" y="48" width="136" height="118" rx="12" fill="#fff"/><path d="M32 60a12 12 0 0 1 12-12h112a12 12 0 0 1 12 12v18H32z" fill="${C.red}"/><circle cx="64" cy="106" r="17" fill="#dc9c68"/><path d="M40 146q24-34 48 0z" fill="${C.teal}"/><path d="M102 116q8-18 14 0t14 0t14 0" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M102 138h46" stroke="#c9cfdf" stroke-width="5" stroke-linecap="round"/>`],
  'what': ['#d9b8ee', () => `<path d="M46 86h108v78H46z" fill="#c98b4e"/><path d="M118 86h36v78h-36z" fill="#a96f38"/><path d="M36 66h128v24H36z" fill="#e0a566"/>` + q(82, 122, .95, C.white) + q(100, 34, .7)],
  'who': ['#d9b8ee', () => person('lek', { x: 100, y: 122, s: 1.08, dark: true }) + q(100, 72, 1, C.gold)],
  'this': ['#a6d8a8', () => spot(134, 128, 50) + `<path d="M106 140c-4-34 26-52 46-36c18 16 6 52-20 54c-14 2-24-6-26-18z" fill="#ffb01f"/><path d="M148 102c20 14 8 54-16 56c30-10 28-38 16-56z" fill="#e58a0c"/><path d="M146 102q4-14 16-14q-2 14-16 14z" fill="${C.teal}"/>` + `<path d="M-6 30L62 74" stroke="#d81e2c" stroke-width="34" stroke-linecap="round"/><path d="M58 72L100 100" stroke="#dc9c68" stroke-width="13" stroke-linecap="round"/><circle cx="62" cy="76" r="18" fill="#dc9c68"/>`],
  'friend': ['#ffe07a', () => person('lek', { x: 136, y: 122, s: .86, mouth: 'happy' }) + person('nok', { x: 66, y: 122, s: .86, mouth: 'happy' }) + `<path d="M36 142Q92 166 158 138" fill="none" stroke="#d81e2c" stroke-width="16" stroke-linecap="round"/><circle cx="160" cy="138" r="9" fill="#dc9c68"/>`],
  'fine': ['#a6d8a8', () => person('nok', { x: 92, y: 122, s: 1.08, pose: 'thumb', mouth: 'happy' })],
  'thanks': ['#8fd3e8', () => person('nok', { x: 66, y: 120, s: .95, pose: 'wai', mouth: 'happy' }) + `<path d="M210 96L168 112" stroke="#2b4aa0" stroke-width="22" stroke-linecap="round"/><path d="M118 92h50v44h-50z" fill="${C.gold}"/><path d="M138 92h10v44h-10z" fill="${C.red}"/><path d="M143 92q-22-22-20-4q4 6 20 4q22-22 20-4q-4 6-20 4z" fill="${C.red}"/><circle cx="168" cy="126" r="10" fill="#f3c39a"/>`],
  'yes': ['#a6d8a8', () => person('tom', { x: 74, y: 128, s: .95, mouth: 'happy' }) + nod('M22 62v44M12 94l10 12l10-12') + `<circle cx="150" cy="62" r="36" fill="#fff"/>` + tick(149, 63, 1.1)],
  'not': ['#ff9d5c', () => person('tom', { x: 74, y: 128, s: .95, mouth: 'flat' }) + nod('M46 28h54M58 18L46 28l12 10M88 18l12 10l-12 10') + `<circle cx="150" cy="66" r="36" fill="#fff"/>` + cross(150, 66, 1.1)],
  'question': ['#d9b8ee', () => `<path d="M34 24h132a18 18 0 0 1 18 18v84a18 18 0 0 1-18 18H98l-32 32l2-32H34a18 18 0 0 1-18-18V42a18 18 0 0 1 18-18z" fill="#fff"/>` + tick(50, 86, .9) + q(100, 80, 1.15, C.ink) + cross(150, 86, .85)],
  'sorry': ['#8fd3e8', () => person('tom', { x: 88, y: 116, s: 1, pose: 'wai', mouth: 'sad' }) + `<ellipse cx="156" cy="180" rx="38" ry="10" fill="#6b3a1c"/><g transform="translate(152 162) rotate(-68) scale(.9)"><path d="M-22-14h40v18a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="#fff"/><path d="M18-8h6a9 9 0 0 1 0 18h-8" fill="none" stroke="#fff" stroke-width="6"/></g>`],
  'he-she': ['#ffe07a', () => spot(152, 84, 46) + person('lek', { x: 152, y: 106, s: .56 }) + person('tom', { x: 84, y: 156, s: .66, pose: 'give', mouth: 'talk' }) + person('nok', { x: 26, y: 158, s: .66 })],
  'speak': ['#f7a8bd', () => person('lek', { x: 72, y: 132, s: 1.2, mouth: 'open' }) + `<path d="M124 88q14 18 0 36M142 74q26 32 0 64M160 60q38 46 0 92" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`],
  'thai': ['#d9b8ee', () => person('nok', { x: 50, y: 150, s: .9, mouth: 'talk' }) + speech(bars([24, 56, '#f0f1f5'], [24, 10, '#d81e2c'], [42, 20, '#26377f'], [70, 10, '#d81e2c']))],
  'english': ['#a6d8a8', () => person('tom', { x: 50, y: 150, s: .9, mouth: 'talk' }) + speech(bars([24, 56, '#26377f']) + cross2(14, 9, '#fff') + cross2(5, 3, '#d81e2c') + `<path d="M121 24h18v56h-18zM84 43h92v18H84z" fill="#fff"/><path d="M125 24h10v56h-10zM84 47h92v10H84z" fill="#d81e2c"/>`)],
  'understand': ['#8fd3e8', () => person('tom', { x: 100, y: 156, s: 1.05, mouth: 'happy' }) + `<path d="M100 4v-10M58 18l-9-8M142 18l9-8M50 44H38M150 44h12" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M100 10a24 24 0 0 1 13 44v8H87v-8a24 24 0 0 1 13-44z" fill="${C.gold}"/><path d="M88 62h24v6H88z" fill="${C.ink}"/>`],
  'slowly': ['#a6d8a8', () => `<path d="M0 156h200v44H0z" fill="#7dbb3c"/><path d="M26 160Q40 168 150 160Q172 156 172 118" fill="none" stroke="#f3c39a" stroke-width="22" stroke-linecap="round"/><circle cx="172" cy="112" r="15" fill="#f3c39a"/><path d="M166 100l-8-20M178 100l8-20" stroke="#f3c39a" stroke-width="5" stroke-linecap="round"/><circle cx="158" cy="78" r="5" fill="${C.ink}"/><circle cx="186" cy="78" r="5" fill="${C.ink}"/><path d="M166 120q8 6 14 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="106" r="48" fill="#c98b4e"/><path d="M88 106m-6 0a10 10 0 0 1 18-4a22 22 0 0 1-36 20a34 34 0 0 1 24-56a40 40 0 0 1 40 40" fill="none" stroke="#a96f38" stroke-width="9" stroke-linecap="round"/>`],
  'a-little': ['#f7a8bd', () => `<path d="M58 36h84l-8 128a14 14 0 0 1-14 12H80a14 14 0 0 1-14-12z" fill="#fef2f5"/><path d="M65 148h70l-1 16a14 14 0 0 1-14 12H80a14 14 0 0 1-14-12z" fill="${C.red}"/><path d="M58 36h84" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M178 116v24M168 132l10 12l10-12" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`],
  'like': ['#8fd3e8', () => person('nok', { x: 88, y: 126, s: 1.12, pose: 'heart', mouth: 'happy' }) + heart(164, 52, .8) + heart(182, 104, .45)],
  'eat': ['#ff9d5c', () => person('tom', { x: 92, y: 112, s: 1.1, pose: 'eat', mouth: 'open' }) + thing('bowl', 100, 176, 1.25)],
  'drink': ['#a6d8a8', () => person('nok', { x: 92, y: 124, s: 1.15, pose: 'drink' })],
  'spicy': ['#ffe07a', () => person('tom', { x: 80, y: 134, s: 1.15, mouth: 'hot', red: true }) + `<path d="M118 112q32-34 66-22q-12 8-4 18q-14 0-10 14q-26 10-52-4z" fill="#ff8a1c"/><path d="M120 114q22-20 42-14q-8 6-2 12q-20 8-40 6z" fill="#ffd94a"/>` + thing('chilli', 160, 44, .95)],
  'coffee': ['#d9b8ee', () => `<ellipse cx="100" cy="164" rx="76" ry="16" fill="#fff"/><ellipse cx="100" cy="161" rx="52" ry="9" fill="#dcd3e6"/>` + thing('cup', 104, 122, 2.1) + `<path d="M34 176q8-16 22-8q-2 14-22 8zM150 178q4-16 20-12q2 14-20 12z" fill="#6b3a1c"/>`],
  'sit': ['#a6d8a8', () => `<path d="M0 172h200v28H0z" fill="#7fbf83"/>` + chair(100, 98, .82) + person('nok', { x: 100, y: 64, s: .62, legs: 'sit' })],
  'stand': ['#8fd3e8', () => `<path d="M0 172h200v28H0z" fill="#5fb4cf"/>` + person('tom', { x: 84, y: 60, s: .62, legs: 'stand' }) + arrow(160, 100, .85, -90)],
  'chair': ['#ffe07a', () => `<path d="M0 156h200v44H0z" fill="#f0c94a"/>` + chair(100, 74, .98)],
  'come': ['#ffe07a', () => `<path d="M0 172h200v28H0z" fill="#f0c94a"/>` + person('tom', { x: 164, y: 92, s: .46, legs: 'walk', pose: 'swing', flip: true }) + arrow(114, 40, .8, 180) + person('nok', { x: 52, y: 128, s: .95, pose: 'beckon', mouth: 'talk' })],
  'go': ['#ff9d5c', () => `<path d="M0 172h200v28H0z" fill="#e07c3a"/>` + person('nok', { x: 34, y: 112, s: .34, legs: 'stand' }) + person('tom', { x: 112, y: 70, s: .58, legs: 'walk', pose: 'swing' }) + arrow(168, 40, .8)],
  'here': ['#d9b8ee', () => `<path d="M0 172h200v28H0z" fill="#b98fd6"/>` + person('mali', { x: 62, y: 98, s: .9, pose: 'down', mouth: 'talk' }) + pin(164, 188, .8)],
  'there': ['#a6d8a8', () => `<path d="M0 120Q90 96 200 108V200H0z" fill="#7fbf83"/>` + pin(182, 104, .46) + person('mali', { x: 48, y: 126, s: .84, pose: 'far', mouth: 'talk' })],
  'look': ['#8fd3e8', () => person('lek', { x: 84, y: 132, s: 1.15, pose: 'look' }) + `<path d="M150 40q12-14 22 0q10-14 22 0" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`],
  'listen': ['#f7a8bd', () => person('tom', { x: 82, y: 130, s: 1.12, pose: 'ear' }) + `<path d="M150 72q14 18 0 36M168 58q26 32 0 64" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M188 90h-1" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`],
  'walk': ['#a6d8a8', () => `<path d="M0 170h200v30H0z" fill="#c9cfd8"/>` + person('mali', { x: 108, y: 58, s: .62, legs: 'walk', pose: 'swing' }) + `<path d="M14 70h32M6 96h32M14 122h26" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`],
  'stop': ['#ffe07a', () => `<path d="M62 12h76l50 50v76l-50 50H62l-50-50V62z" fill="#fff"/><path d="M66 22h68l44 44v68l-44 44H66l-44-44V66z" fill="${C.red}"/><path d="M76 100V62M94 96V48M112 96V52M130 104V68" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M68.500 92h69v28q0 38-34 38q-22 0-32-18l-18-32q-2-10 8-10q5 0 9 8z" fill="#fff"/>`],
  'table': ['#f7a8bd', () => `<path d="M0 160h200v40H0z" fill="#e58aa3"/><path d="M34 92h16v84H34zM150 92h16v84h-16z" fill="#a96f38"/><path d="M56 92h12v60H56zM132 92h12v60h-12z" fill="#8a5628"/><path d="M36 66h128l22 24H14z" fill="#e0a566"/><path d="M14 90h172v14H14z" fill="#c98b4e"/>`],
  'toilet': ['#8fd3e8', () => `<path d="M0 164h200v36H0z" fill="#5fb4cf"/><path d="M58 24h84v62H58z" fill="#fff"/><path d="M52 16h96v14H52z" fill="#e4e9f2"/><circle cx="100" cy="48" r="7" fill="#9aa3b5"/><path d="M50 104h100q-2 44-32 54v24H82v-24q-30-10-32-54z" fill="#fff"/><path d="M118 158v24h-16v-20q32-14 34-58h14q-2 44-32 54z" fill="#dfe5ef"/><ellipse cx="100" cy="102" rx="54" ry="18" fill="#e4e9f2"/><ellipse cx="100" cy="102" rx="38" ry="10" fill="#5cb8e6"/><path d="M168 60h20v26h-20z" fill="#fff"/><circle cx="178" cy="60" r="10" fill="#e4e9f2"/><circle cx="178" cy="60" r="3.500" fill="#9aa3b5"/>`],
  'water': ['#ffe07a', () => `<path d="M58 30h84l-10 146H68z" fill="#fff"/><path d="M62 66h76l-7.500 104h-61z" fill="#5cb8e6"/><path d="M62 66h76l-1.500 18h-73z" fill="#8fd3f0"/><path d="M170 34q16 22 0 32q-16-10 0-32zM32 96q13 18 0 26q-13-8 0-26z" fill="#5cb8e6"/>`],
  'bye': ['#d9b8ee', () => `<path d="M0 110h200v90H0z" fill="#b98fd6"/>` + person('nok', { x: 174, y: 58, s: .34, legs: 'stand', pose: 'wave' }) + person('tom', { x: 58, y: 126, s: 1.05, pose: 'wave', mouth: 'happy' }) + `<path d="M138 74q9 14 0 30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
  mali: ['#ffe07a', () => person('mali', { x: 100, y: 128, s: 1.15 })],
  tom: ['#ffe07a', () => person('tom', { x: 100, y: 128, s: 1.15 })],
  nok: ['#ffe07a', () => person('nok', { x: 100, y: 128, s: 1.15 })],
  lek: ['#ffe07a', () => person('lek', { x: 100, y: 128, s: 1.15 })]
};
// Two people, one speaking: for words that a single picture can't explain.
function duo(a, left, right) {
  const one = (who, x, flip) => person(who, { x, y: 128, s: .74, flip, pose: who === a.who ? a.pose : 'rest', mouth: who === a.who ? 'talk' : a.react });
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="#cfe8f0" d="M0 0h200v200H0z"/>${one(right, 150, true)}${one(left, 50, false)}${a.ask ? q(a.who === left ? 88 : 112, 34, .7) : ''}</svg>`;
}
// A word without a clear picture is shown as the short English word on a plain tile (see METHOD.md).
const tile = text => {
  const lines = text.split(' '), size = Math.min(66, 320 / Math.max(...lines.map(l => l.length))), top = 100 + size * (.35 - (lines.length - 1) * .55);
  return `<path fill="#d3e2f8" d="M0 0h200v200H0z"/><g font-weight="600" font-size="${size}" text-anchor="middle" fill="#1c1d1f">${lines.map((l, i) => `<text x="100" y="${top + i * size * 1.1}">${l}</text>`).join('')}</g>`;
};
const pic = id => `<svg viewBox="0 0 200 200" aria-hidden="true">${WORDS[id]?.tile ? tile(WORDS[id].tile) : `<path fill="${PICS[id][0]}" d="M0 0h200v200H0z"/>${PICS[id][1]()}`}</svg>`;

// Morning street: mountain with its golden chedi, a shophouse row, a fruit stall in front.
const PLACES = { street, eatery, home };
function street(front) {
  // Fruit along the whole stall, also on wide screens. Each one is a plain shape: no repeating pattern (see DESIGN.md).
  const fruit = Array.from({ length: 82 }, (_, k) => {
    const i = k % 7, x = -1040 + 30 * k, [c, light] = [['#ffb01f', '#ffd484'], ['#d81e2c', '#ea838b'], ['#7dbb3c', '#b8da94']][(i + 2) % 3], y = 360 + (i % 2) * 5;
    return `<ellipse cx="${x + 5}" cy="${y + 17}" rx="17" ry="14" fill="${c}"/><ellipse cx="${x}" cy="${y + 11}" rx="5" ry="3" fill="${light}"/>`;
  }).join('');
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#8fd3e8"/><circle cx="318" cy="64" r="30" fill="#fff3c4"/>
  <path d="M-2400 230H-400Q-120 150 40 178Q130 80 214 74Q300 82 372 168Q560 120 800 220H2800V440H-2400z" fill="#4fa79a"/>
  <path d="M214 74Q300 82 372 168Q560 120 800 220H2800V300H250Q270 160 214 74z" fill="#3b9186"/>
  <path d="M206 78h28l-4-10h-20zM212 68h16l-4-18h-8zM219 50h2l-1-20z" fill="${C.gold}" stroke="${C.gold}" stroke-width="2"/>
  <rect x="-2400" y="236" width="5200" height="210" fill="#e8f0df"/>
  <path d="M-2400 214h2484v170h-2484z" fill="#fff"/><path d="M-2400 200h2496l-10 24h-2486z" fill="${C.red}"/><path d="M18 250h48v140H18z" fill="#2b4aa0"/><path d="M-60 250h56v62h-56z" fill="#c4e7f1"/>
  <path d="M316 206h2484v180H316z" fill="#f7a8bd"/><path d="M304 194h2496v22H314z" fill="${C.teal}"/><path d="M338 244h52v66h-52z" fill="#fff3c4"/>
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#a96f38"/><rect x="-2400" y="384" width="5200" height="16" fill="#c98b4e"/>${fruit}</svg>`;
}
// A small open-air eatery: lamps, a shelf of bowls, a table in front. Things stand on the table.
function eatery(front, things = []) {
  const lamp = x => `<path d="M${x}-300V52" stroke="${C.ink}" stroke-width="3"/><path d="M${x - 26} 78q2-28 26-28t26 28z" fill="${C.red}"/><ellipse cx="${x}" cy="79" rx="13" ry="6" fill="#fff3c4"/>`;
  const shelf = `${[-2, -1, 0, 1, 2].map(i => `<path d="M${200 + i * 62 - 20} 124h40q-2 20-20 20t-20-20z" fill="${['#2b4aa0', '#ffc629', '#fff'][(i + 5) % 3]}"/>`).join('')}`;
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#ffd9a0"/><rect x="-2400" y="230" width="5200" height="220" fill="#f2b56b"/>
  <path d="M-900 100h500v130h-500zM800 100h500v130h-500zM-260 60h150v170h-150zM510 60h150v170h-150z" fill="#8fd3e8"/>
  <path d="M40 144h320v9H40z" fill="#a96f38"/>${shelf}${[-300, -100, 90, 310, 500, 700].map(lamp).join('')}
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#a96f38"/><rect x="-2400" y="372" width="5200" height="28" fill="#c98b4e"/>${things.map(t => thing(...t)).join('')}</svg>`;
}
// A living room: a window with a garden, a picture, a plant, a table in front.
function home(front, things = []) {
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#cfe3d2"/><rect x="-2400" y="300" width="5200" height="150" fill="#b7d0bc"/>
  <path d="M122 30h156v132H122z" fill="#fff"/><path d="M130 38h140v116H130z" fill="#8fd3e8"/><path d="M130 126q34-34 70-10q34-22 70 6v32H130z" fill="#7dbb3c"/><path d="M196 38h8v116h-8z" fill="#fff"/><path d="M100 22h40q2 80-26 146h-14zM300 22h-40q-2 80 26 146h14z" fill="${C.red}"/><path d="M92 14h216v10H92z" fill="#a96f38"/>
  <path d="M328 56h54v66h-54z" fill="#a96f38"/><path d="M335 63h40v52h-40z" fill="#fff3c4"/><path d="M355 102q-26-20-12-30q8-4 12 6q4-10 12-6q14 10-12 30z" fill="#f0486a"/>
  <path d="M28 150q-26-30-20-62q22 16 24 52q0-50 22-72q14 36-12 84z" fill="${C.teal}"/><path d="M10 148h48l-7 44H17z" fill="#e0a566"/><path d="M-400 192H76v12H-400z" fill="#a96f38"/>
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#8a5628"/><rect x="-2400" y="372" width="5200" height="28" fill="#e0a566"/>${things.map(t => thing(...t)).join('')}</svg>`;
}
const sounds = (x, y, flip) => `<div class="waves" aria-hidden="true">${['M0-9q8 9 0 18', 'M13-18q15 18 0 36'].map(d => `<svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet"><path transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)" d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`).join('')}</div>`;
// Melody shapes of the Thai tones that have been needed so far.
const MELODY = { mid: 'M10 32H110', low: 'M10 40Q50 44 110 54', high: 'M10 26Q60 24 110 8', falling: 'M10 16Q46 0 68 16T110 52', rising: 'M10 40Q46 62 70 40T110 8' };
const contour = shape => `<svg viewBox="0 0 120 60" aria-hidden="true"><path d="${MELODY[shape]}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`;
const ICON = Object.fromEntries(Object.entries({
  play: 'M7 4l13 8-13 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', next: 'M5 4l10 8-10 8zM16 4h3v16h-3z', stop: 'M6 6h12v12H6z'
}).map(([k, d]) => [k, `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`]).concat(Object.entries({
  talk: 'M9 12a4 4 0 1 0-.01 0M2 20.500q0-5.500 7-5.500t7 5.500M16.500 6q2 2.500 0 5M19.800 4q4 4.500 0 9', 
  check: 'M5 12.500l4.500 4.500L19 7.500', ear: 'M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M18.500 6q6 6 0 12', again: 'M19 12a7 7 0 1 1-2-5M17 2v5h-5', slow: 'M12 3a9 9 0 1 0 .01 0M12 7v5l4 2', mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4', back: 'M15 5l-7 7 7 7', home: 'M4 11l8-7 8 7v9H4z'
}).map(([k, d]) => [k, `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`])));
