// All pictures are drawn here. Flat shapes, light from the upper left.
const C = { ink: '#1b2a5c', gold: '#ffc629', red: '#d81e2c', teal: '#157a6e', white: '#fff', pink: '#f58ba8', sky: '#8fd3e8' };
const PEOPLE = {
  tom: { skin: '#f3c39a', shade: '#dfa577', hair: '#8a4b25', shirt: '#2b4aa0', fold: '#1f3780' },
  nok: { skin: '#dc9c68', shade: '#c17f4c', hair: '#1c1a2b', shirt: '#d81e2c', fold: '#ae1420' },
  lek: { skin: '#c98652', shade: '#ab6b3c', hair: '#1c1a2b', shirt: '#157a6e', fold: '#0e5c53' }
};
const ARMS = { // left elbow, left hand, right elbow, right hand (as seen by the viewer)
  rest:    [-50, 62, -42, 112, 50, 62, 42, 112],
  self:    [-50, 62, -42, 112, 54, 54, 6, 38],
  give:    [-50, 62, -42, 112, 58, 48, 92, 14],
  giveOut: [-58, 48, -92, 14, 50, 62, 42, 112],
  thumb:   [-50, 62, -42, 112, 62, 50, 58, 2],
  wai:     [-54, 56, -5, 22, 54, 56, 5, 22]
};
function person(who, { x = 0, y = 0, s = 1, pose = 'rest', mouth = 'smile', flip = false, dark = false } = {}) {
  const p = dark ? { skin: C.ink, shade: C.ink, hair: C.ink, shirt: C.ink, fold: C.ink } : PEOPLE[who];
  const a = ARMS[pose];
  const arm = i => `<path d="M${i ? 30 : -30} 14Q${a[i * 4]} ${a[i * 4 + 1]} ${a[i * 4 + 2]} ${a[i * 4 + 3]}" fill="none" stroke="${i ? p.fold : p.shirt}" stroke-width="20" stroke-linecap="round"/>`;
  const hand = i => `<circle cx="${a[i * 4 + 2]}" cy="${a[i * 4 + 3]}" r="10.5" fill="${p.skin}"/>`;
  const longHair = who === 'nok';
  const back = longHair ? `<path d="M-37-48C-42-96 42-96 37-48L41 10Q0 26-41 10Z" fill="${p.hair}"/>` : '';
  const fringe = who === 'tom'
    ? `<path d="M-32-46C-40-90 6-98 22-82C38-80 36-56 32-46C28-62 14-64 2-66C-12-66-26-62-32-46Z" fill="${p.hair}"/>`
    : longHair
      ? `<path d="M-33-42C-38-90 38-90 33-42C30-62 18-70 4-72C-6-62-24-60-33-42Z" fill="${p.hair}"/>`
      : `<path d="M-33-50C-36-94 36-94 33-50L27-62L16-58L6-66L-6-58L-18-65L-27-58Z" fill="${p.hair}"/>`;
  const eyes = mouth === 'happy'
    ? `<path d="M-17-40q5-7 10 0M7-40q5-7 10 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-12" cy="-41" r="3.4" fill="${C.ink}"/><circle cx="12" cy="-41" r="3.4" fill="${C.ink}"/>`;
  const glasses = who === 'lek' ? `<g fill="none" stroke="${C.ink}" stroke-width="2.6"><circle cx="-12" cy="-41" r="9"/><circle cx="12" cy="-41" r="9"/><path d="M-3-41h6"/></g>` : '';
  const lips = { smile: `<path d="M-9-25q9 9 18 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
    happy: `<path d="M-12-28h24q-3 15-12 15t-12-15Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    talk: `<ellipse cx="0" cy="-22" rx="7" ry="6" fill="#7d1822"/>`,
    flat: `<path d="M-8-22h16" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>` }[mouth];
  const extra = pose === 'wai' ? `<path d="M-9 34Q-10 8 0-6Q10 8 9 34Z" fill="${p.skin}"/><path d="M0-4V34" stroke="${p.shade}" stroke-width="2"/>`
    : pose === 'thumb' ? `<path d="M55 0V-15" stroke="${p.skin}" stroke-width="9" stroke-linecap="round"/>`
    : pose === 'self' ? `<path d="M6 38H-8" stroke="${p.skin}" stroke-width="10" stroke-linecap="round"/>`
    : pose === 'give' ? `<path d="M92 14l17-9" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>`
    : pose === 'giveOut' ? `<path d="M-92 14l-17-9" stroke="${p.skin}" stroke-width="8" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${back}
    <path d="M-11-14h22v20h-22z" fill="${p.shade}"/>
    <path d="M-40 26Q-38 0-14 0Q0 12 14 0Q38 0 40 26L38 200H-38Z" fill="${p.shirt}"/>
    <path d="M14 0Q38 0 40 26L38 200H14Q26 90 14 0Z" fill="${p.fold}"/>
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
  tom: ['#ffe07a', () => person('tom', { x: 100, y: 128, s: 1.15 })],
  nok: ['#ffe07a', () => person('nok', { x: 100, y: 128, s: 1.15 })],
  lek: ['#ffe07a', () => person('lek', { x: 100, y: 128, s: 1.15 })]
};
// Two people, one speaking: for words that a single picture can't explain.
function duo(a, left, right) {
  const one = (who, x, flip) => person(who, { x, y: 128, s: .74, flip, pose: who === a.who ? a.pose : 'rest', mouth: who === a.who ? 'talk' : a.react });
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="#cfe8f0" d="M0 0h200v200H0z"/>${one(right, 150, true)}${one(left, 50, false)}${a.ask ? q(a.who === left ? 88 : 112, 34, .7) : ''}</svg>`;
}
const pic = id => `<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="${PICS[id][0]}" d="M0 0h200v200H0z"/>${PICS[id][1]()}</svg>`;

// Morning street: mountain with its golden chedi, a shophouse row, a fruit stall in front.
const PLACES = { street };
function street(front) {
  // One stretch of fruit, repeated along the whole stall.
  const fruit = Array.from({ length: 7 }, (_, i) => `<ellipse cx="${i * 30 - 13}" cy="${17 + (i % 2) * 5}" rx="17" ry="14" fill="${['#ffb01f', '#d81e2c', '#7dbb3c'][(i + 2) % 3]}"/><ellipse cx="${i * 30 - 18}" cy="${11 + (i % 2) * 5}" rx="5" ry="3" fill="#fff" opacity=".45"/>`).join('');
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <path d="M-2400-300h5200v740h-5200z" fill="#8fd3e8"/><circle cx="318" cy="64" r="30" fill="#fff3c4"/>
  <path d="M-2400 230H-400Q-120 150 40 178Q130 80 214 74Q300 82 372 168Q560 120 800 220H2800V440H-2400z" fill="#4fa79a"/>
  <path d="M214 74Q300 82 372 168Q560 120 800 220H2800V300H250Q270 160 214 74z" fill="#3b9186"/>
  <path d="M206 78h28l-4-10h-20zM212 68h16l-4-18h-8zM219 50h2l-1-20z" fill="${C.gold}" stroke="${C.gold}" stroke-width="2"/>
  <path d="M-2400 236h5200v210h-5200z" fill="#e8f0df"/>
  <path d="M-2400 214h2484v170h-2484z" fill="#fff"/><path d="M-2400 200h2496l-10 24h-2486z" fill="${C.red}"/><path d="M18 250h48v140H18z" fill="#2b4aa0"/><path d="M-60 250h56v62h-56z" fill="#c4e7f1"/>
  <path d="M316 206h2484v180H316z" fill="#f7a8bd"/><path d="M304 194h2496v22H314z" fill="${C.teal}"/><path d="M338 244h52v66h-52z" fill="#fff3c4"/>
  ${front}
  <path d="M-2400 392h5200v60h-5200z" fill="#a96f38"/><path d="M-2400 384h5200v16h-5200z" fill="#c98b4e"/><pattern id="fruit" x="-400" y="360" width="180" height="40" patternUnits="userSpaceOnUse">${fruit}</pattern><path d="M-2400 360h5200v40h-5200z" fill="url(#fruit)"/></svg>`;
}
const sounds = (x, y, flip) => `<g class="waves" transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M0-9q8 9 0 18"/><path d="M13-18q15 18 0 36"/></g>`;
// Melody shapes of the Thai tones that have been needed so far.
const MELODY = { falling: 'M10 16Q46 0 68 16T110 52', rising: 'M10 40Q46 62 70 40T110 8' };
const contour = shape => `<svg viewBox="0 0 120 60" aria-hidden="true"><path d="${MELODY[shape]}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`;
const ICON = Object.fromEntries(Object.entries({
  play: 'M7 4l13 8-13 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', next: 'M5 4l10 8-10 8zM16 4h3v16h-3z', stop: 'M6 6h12v12H6z'
}).map(([k, d]) => [k, `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`]).concat(Object.entries({
  talk: 'M9 12a4 4 0 1 0-.01 0M2 20.500q0-5.500 7-5.500t7 5.500M16.500 6q2 2.500 0 5M19.800 4q4 4.500 0 9', 
  check: 'M5 12.500l4.500 4.500L19 7.500', ear: 'M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6M18.500 6q6 6 0 12', again: 'M19 12a7 7 0 1 1-2-5M17 2v5h-5', slow: 'M12 3a9 9 0 1 0 .01 0M12 7v5l4 2', mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4', back: 'M15 5l-7 7 7 7', home: 'M4 11l8-7 8 7v9H4z'
}).map(([k, d]) => [k, `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`])));
