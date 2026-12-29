// All pictures are drawn here. Flat shapes, light from the upper left.
const C = { ink: '#1b2a5c', gold: '#ffc629', red: '#d81e2c', teal: '#157a6e', white: '#fff', pink: '#f58ba8', sky: '#8fd3e8' };
const PEOPLE = {
  tom: { skin: '#f3c39a', shade: '#dfa577', hair: '#8a4b25', shirt: '#2b4aa0', fold: '#1f3780' },
  nok: { skin: '#dc9c68', shade: '#c17f4c', hair: '#1c1a2b', shirt: '#d81e2c', fold: '#ae1420' },
  lek: { skin: '#c98652', shade: '#ab6b3c', hair: '#1c1a2b', shirt: '#157a6e', fold: '#0e5c53' },
  mali: { skin: '#e8b083', shade: '#cf9264', hair: '#5a2f1c', shirt: '#8557b0', fold: '#694190' },
  driver: { skin: '#b9744a', shade: '#9c5e39', hair: '#1c1a2b', shirt: '#ff8a1c', fold: '#d96f0c' },
  seller: { skin: '#c98652', shade: '#ab6b3c', hair: '#1c1a2b', shirt: '#e0568a', fold: '#bd3f70' },
  clerk: { skin: '#e0a878', shade: '#c48a5a', hair: '#3a2416', shirt: '#f4f6fb', fold: '#d3d9e6' },
  lady: { skin: '#dfa877', shade: '#c28a58', hair: '#8d93a3', shirt: '#a4683a', fold: '#87522b' },
  cook: { skin: '#d99a66', shade: '#bd7d4a', hair: '#1c1a2b', shirt: '#f4f6fb', fold: '#d3d9e6' },
  waiter: { skin: '#dc9c68', shade: '#c17f4c', hair: '#1c1a2b', shirt: '#2f3650', fold: '#20263b' },
  host: { skin: '#e8b083', shade: '#cf9264', hair: '#3a2416', shirt: '#d9822b', fold: '#b96918' },
  agent: { skin: '#c98652', shade: '#ab6b3c', hair: '#1c1a2b', shirt: '#2b7fb8', fold: '#1f6594' },
  police: { skin: '#c98652', shade: '#ab6b3c', hair: '#1c1a2b', shirt: '#a58a58', fold: '#87703f' }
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
  look:    [-68, 22, -32, -36, 68, 22, 32, -36],
  belly:   [-56, 50, -10, 70, 56, 50, 10, 78],
  hold:    [-56, 50, -34, 30, 56, 50, 34, 30]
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
  const back = who === 'seller' || who === 'host' ? `<circle cx="0" cy="-88" r="16" fill="${p.hair}"/><path d="M-36-40C-42-92 42-92 36-40z" fill="${p.hair}"/>` : ['mali', 'lady', 'agent', 'cook'].includes(who) ? `<path d="M-37-46C-42-94 42-94 37-46L38-22Q30-12 22-14H-22Q-30-12-38-22Z" fill="${p.hair}"/>` : longHair ? `<path d="M-37-48C-42-96 42-96 37-48L41 10Q0 26-41 10Z" fill="${p.hair}"/>` : '';
  const fringe = who === 'tom'
    ? `<path d="M-32-46C-40-90 6-98 22-82C38-80 36-56 32-46C28-62 14-64 2-66C-12-66-26-62-32-46Z" fill="${p.hair}"/>`
    : longHair || ['mali', 'seller', 'lady', 'cook', 'host', 'agent'].includes(who)
      ? `<path d="M-33-42C-38-90 38-90 33-42C30-62 18-70 4-72C-6-62-24-60-33-42Z" fill="${p.hair}"/>`
      : `<path d="M-33-50C-36-94 36-94 33-50L27-62L16-58L6-66L-6-58L-18-65L-27-58Z" fill="${p.hair}"/>`;
  const cap = who === 'driver' ? `<path d="M-35-54C-34-94 34-94 35-54Z" fill="#2b4aa0"/><path d="M-37-58h62q20 0 24 9h-86z" fill="#1f3780"/>`
    : who === 'police' ? `<path d="M-44-78Q0-104 44-78L36-56H-36z" fill="#87703f"/><path d="M-36-60h72v10h-72z" fill="${C.ink}"/><path d="M-34-51h68q-6 9-34 9t-34-9z" fill="#2f3650"/><circle cx="0" cy="-70" r="8" fill="${C.gold}"/>`
    : who === 'cook' ? `<path d="M-32-56V-76Q-52-80-44-96Q-36-108-20-102Q-8-116 8-108Q26-114 36-100Q50-92 32-76V-56Q0-66-32-56z" fill="#fff"/><path d="M-32-56V-66Q0-76 32-66V-56Q0-66-32-56z" fill="#d3d9e6"/>` : '';
  const tie = who === 'clerk' ? `<path d="M-7 5H7L4 15L9 52L0 62L-9 52L-4 15z" fill="${C.red}"/>`
    : who === 'waiter' ? `<path d="M-14 0Q0 12 14 0L0 46z" fill="#fff"/><path d="M0 12l-15-8v16zM0 12l15-8v16z" fill="${C.red}"/>`
    : who === 'cook' ? `<path d="M-15 1Q0 14 15 1L12 14Q0 22-12 14z" fill="${C.red}"/><path d="M-7 34h.1M-7 54h.1M9 34h.1M9 54h.1" stroke="#9aa3b5" stroke-width="6" stroke-linecap="round"/>`
    : who === 'host' ? `<path d="M-14 0Q0 12 14 0L0 34z" fill="#fff"/><path d="M12 38h20v9H12z" fill="${C.gold}"/>`
    : who === 'agent' ? `<path d="M-15 1Q0 14 15 1L10 16L0 14L-10 16z" fill="${C.gold}"/><path d="M12 38h20v9H12z" fill="#fff"/>`
    : who === 'police' ? `<path d="M-14 0Q0 12 14 0L0 20z" fill="#6f5b32"/><path d="M22 28l4 7l8 1l-6 6l2 8l-8-4l-8 4l2-8l-6-6l8-1z" fill="${C.gold}"/><path d="M-40 14l16-8l4 8l-19 9z" fill="#6f5b32"/>` : '';
  const eyes = mouth === 'happy' || mouth === 'yum'
    ? `<path d="M-17-40q5-7 10 0M7-40q5-7 10 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-12" cy="-41" r="3.4" fill="${C.ink}"/><circle cx="12" cy="-41" r="3.4" fill="${C.ink}"/>`;
  const glasses = who === 'lek' || who === 'lady' ? `<g fill="none" stroke="${C.ink}" stroke-width="2.6"><circle cx="-12" cy="-41" r="9"/><circle cx="12" cy="-41" r="9"/><path d="M-3-41h6"/></g>` : '';
  const lips = { smile: `<path d="M-9-25q9 9 18 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
    happy: `<path d="M-12-28h24q-3 15-12 15t-12-15Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    talk: `<ellipse cx="0" cy="-22" rx="7" ry="6" fill="#7d1822"/>`,
    open: `<ellipse cx="0" cy="-21" rx="9" ry="9" fill="#7d1822"/>`,
    yum: `<path d="M-12-28h24q-3 13-12 13t-12-13Z" fill="#7d1822"/><ellipse cx="9" cy="-19" rx="6" ry="7" fill="#ff8d8d"/>`,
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
    <path d="M14 0Q38 0 40 26L38 ${hip}H14Q26 90 14 0Z" fill="${p.fold}"/>${tie}
    <ellipse cx="0" cy="-42" rx="32" ry="35" fill="${p.skin}"/>
    ${dark ? '' : eyes + glasses + lips}${fringe}${cap}
    ${arm(0)}${arm(1)}${hand(0)}${hand(1)}${dark ? '' : extra}</g>`;
}
const spot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.white}"/>`;
const q = (x, y, s, c = C.red) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13-14C-13-34 15-34 15-15C15-2 0-2 0 11" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="27" r="5.6" fill="${c}"/></g>`;
const tick = (x, y, s, c = C.teal) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-16 0L-4 13L18-14" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (x, y, s, c = C.red) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14-14L14 14M14-14L-14 14" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
const bubble = (inner, x = 0) => `<path d="M${x + 88} 20h86a14 14 0 0 1 14 14v36a14 14 0 0 1-14 14h-62l-20 18l2-18h-6a14 14 0 0 1-14-14V34a14 14 0 0 1 14-14z" fill="${C.white}"/>${inner}`;
const ending = c => bubble(`<path d="M90 52h44" stroke="#b9c0d6" stroke-width="9" stroke-linecap="round"/><circle cx="160" cy="52" r="13" fill="${c}"/>`);
const nod = d => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

const wheel = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#c9cfd8"/>`;
const words = (t, x, y, size, c = C.ink) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" text-anchor="middle" fill="${c}">${t}</text>`;
// Things that stand on a table, are held up in a scene, or stand in the street. Drawn around 0,0, about 60 wide.
const tee = (c, line, inner = '') => `<path d="M-30-36l18-8q12 11 24 0l18 8l16 24l-17 11l-5-8v49h-48v-49l-5 8l-17-11z" fill="${c}"/><path d="M-12-44q12 11 24 0" fill="none" stroke="${line}" stroke-width="5"/>${inner}`;
const THINGS = {
  cup: `<path d="M-22-14h40v18a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="#fff"/><path d="M18-8h6a9 9 0 0 1 0 18h-8" fill="none" stroke="#fff" stroke-width="6"/><ellipse cx="-2" cy="-14" rx="20" ry="5" fill="#6b3a1c"/><path d="M-10-26q-6-8 0-14t0-14M6-26q-6-8 0-14t0-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  bowl: `<ellipse cx="0" cy="-10" rx="32" ry="10" fill="#fff"/><path d="M-32-10h64q-3 32-32 32t-32-32z" fill="#2b4aa0"/><path d="M-26-11q26-22 52 0z" fill="#ffc629"/><circle cx="-8" cy="-16" r="4" fill="#d81e2c"/><circle cx="9" cy="-15" r="4" fill="#7dbb3c"/>`,
  hotbowl: `<ellipse cx="0" cy="-10" rx="32" ry="10" fill="#fff"/><path d="M-32-10h64q-3 32-32 32t-32-32z" fill="#2b4aa0"/><path d="M-26-11q26-22 52 0z" fill="#e4521b"/><path d="M-16-14q10-14 26-8M-6-20q14-2 20 8" fill="none" stroke="#d81e2c" stroke-width="7" stroke-linecap="round"/><path d="M-14-32q-10-12 0-22q2 8 8 4q6 12-8 18zM10-34q-8-10 2-20q2 8 7 5q4 11-9 15z" fill="#ff8a1c"/>`,
  glass: `<path d="M-15-24h30l-4 44h-22z" fill="#fff"/><path d="M-13-10h26l-3 28h-20z" fill="#5cb8e6"/>`,
  jug: `<path d="M-20-44h36l6 64h-48z" fill="#fff"/><path d="M-22-14h40l3 32h-46z" fill="#5cb8e6"/><path d="M17-34h10q10 0 9 12l-2 14q-1 8-12 8" fill="none" stroke="#fff" stroke-width="6"/>`,
  bottle: `<path d="M-7-44H7v10q10 6 10 18v40q0 6-6 6h-22q-6 0-6-6v-40q0-12 10-18z" fill="#8fd3f0"/><path d="M-8-53H8v11H-8z" fill="#2b4aa0"/><path d="M-17-8h34v18h-34z" fill="#fff"/>`,
  taxi: `<path d="M-32-42h46q7 0 11 6l15 24h-90l9-24q3-6 9-6z" fill="#157a6e"/><path d="M-68-12h112q22 2 24 18v18H-68z" fill="#ffc629"/><path d="M-34-35h20v21h-29l6-17q1-4 3-4zM-8-35h19q4 0 6 4l11 17H-8z" fill="#c4e7f1"/><path d="M-22-57h38v15h-38z" fill="#d81e2c"/>${words('TAXI', -3, -45.500, 12, '#fff')}<path d="M61 0h7v9h-7z" fill="#fff3c4"/>${wheel(-38, 22)}${wheel(42, 22)}`,
  policecar: `<path d="M-26-42h38q9 0 14 6l14 24h-84l8-24q2-6 10-6z" fill="#fff"/><path d="M-66-12h110q22 2 24 18v18H-66z" fill="#ae1420"/><path d="M-66 2H68v8H-66z" fill="#fff"/><path d="M-26-35h16v21h-26l6-17q1-4 4-4zM-2-35h14q4 0 6 4l10 17H-2z" fill="#c4e7f1"/><path d="M-22-52H0v10h-22z" fill="#d81e2c"/><path d="M0-52h20v10H0z" fill="#2450b8"/><path d="M61-4h7v9h-7z" fill="#fff3c4"/>${wheel(-38, 22)}${wheel(42, 22)}`,
  tuktuk: `<path d="M-50-34v40M0-34v30M40-36l14 44" fill="none" stroke="#9aa3b5" stroke-width="5"/><path d="M5-34h33l12 36H5z" fill="#c4e7f1"/><path d="M-46-20h13V4h-13z" fill="#d81e2c"/><path d="M-54-50h90q11 0 15 14H-60q0-10 6-14z" fill="#ffc629"/><path d="M-60 0H4l4 8h44q16 2 16 18v4H-60z" fill="#2b4aa0"/><path d="M-60 14H68v6H-60z" fill="#ffc629"/><circle cx="62" cy="8" r="6" fill="#fff3c4"/>${wheel(-34, 30, 13)}${wheel(48, 30, 13)}`,
  songthaew: `<path d="M-68-36v34M16-36v34" stroke="#9aa3b5" stroke-width="5"/>${[[-50, '#2b4aa0'], [-28, '#157a6e'], [-6, '#8557b0']].map(([x, c]) => `<path d="M${x - 9} 0v-6q0-8 9-8t9 8v6z" fill="${c}"/><circle cx="${x}" cy="-20" r="8" fill="#dc9c68"/>`).join('')}<path d="M-74-46h96v11h-96z" fill="#ae1420"/><path d="M-72-6h92v26h-92zM20-34h24q5 0 7 4l12 24h7q5 0 5 5v21H20z" fill="#d81e2c"/><path d="M28-27h13q2 0 3 2l9 18H28z" fill="#c4e7f1"/><path d="M-86 14h16v6h-16z" fill="#9aa3b5"/>${wheel(-44, 22)}${wheel(48, 22)}`,
  motorbike: `<path d="M-40 22L-16-4h38l20 26" fill="none" stroke="#ae1420" stroke-width="10" stroke-linejoin="round"/><path d="M-12 2h30l-6 22H-8z" fill="#9aa3b5"/>${wheel(-40, 22, 21)}${wheel(44, 22, 21)}<path d="M44 22L28-30H12" fill="none" stroke="#9aa3b5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-52-20h46q7 0 7 10h-46q-9 0-7-10z" fill="#1b2a5c"/><path d="M-4-16h28l8 16H0z" fill="#d81e2c"/><circle cx="36" cy="-18" r="8" fill="#ffc629"/>`,
  plane: `<path d="M-58-2l-12-30h17l18 22z" fill="#d81e2c"/><path d="M-62 0q4-13 22-13h62q28 2 36 15q-9 9-36 9h-66q-16 0-18-11z" fill="#fff"/><path d="M-12 3h30l-34 36h-17z" fill="#9aa3b5"/><path d="M-28-4h.1M-12-4h.1M4-4h.1M20-4h.1" stroke="#2b4aa0" stroke-width="7" stroke-linecap="round"/>`,
  bag: `<path d="M-24-22q0-30 24-30t24 30" fill="none" stroke="#ae1420" stroke-width="9"/><path d="M-42-24h84l8 66q0 6-6 6h-88q-6 0-6-6z" fill="#d81e2c"/><path d="M-42-24h84l3 26q-45 16-90 0z" fill="#ae1420"/><path d="M-9-2H9v16H-9z" fill="#ffc629"/>`,
  shirt: tee('#157a6e', '#0e5c53'),
  trousers: `<path d="M-30-46h60l8 94H9L0-10L-9 48h-29z" fill="#2450b8"/><path d="M-30-46h60l1 13h-62z" fill="#193a8c"/><path d="M0-33v22" stroke="#193a8c" stroke-width="4"/>`,
  shoe: `<path d="M-42-30q10 8 24 2L6-10Q18-4 34-2Q46 2 46 18H-42z" fill="#d81e2c"/><path d="M-44 17H48v7q0 6-6 6H-38q-6 0-6-6z" fill="#fff"/><path d="M-11-15l8-10M0-8l8-10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  hat: `<ellipse cx="0" cy="20" rx="64" ry="18" fill="#c9962f"/><ellipse cx="0" cy="16" rx="64" ry="17" fill="#e8b84f"/><path d="M-35 14C-38-36 38-36 35 14q-35 15-70 0z" fill="#f6d27c"/><path d="M-36 0q36 15 72 0l-1 14q-35 15-70 0z" fill="#d81e2c"/>`,
  light: `<path d="M-4-10h8v90h-8z" fill="#56607f"/><path d="M-20-72h40q7 0 7 7v58q0 7-7 7h-40q-7 0-7-7v-58q0-7 7-7z" fill="#1b2a5c"/><circle cx="0" cy="-56" r="9" fill="#ff3b3b"/><circle cx="0" cy="-36" r="9" fill="#56607f"/><circle cx="0" cy="-16" r="9" fill="#56607f"/>`,
  coin: `<circle cx="0" cy="0" r="20" fill="#e09a10"/><circle cx="0" cy="0" r="16" fill="#ffc629"/><path d="M0-12v24" stroke="#a96f38" stroke-width="2.500"/>${words('B', 0, 7, 20, '#a96f38')}`,
  chilli: `<path d="M-26-12C-10 2 14 6 30 26C6 26-22 14-34-4z" fill="#d81e2c"/><path d="M-36-16q-2 12 10 12q4-8-2-12z" fill="#157a6e"/><path d="M-32-14q-6-6-4-14" fill="none" stroke="#157a6e" stroke-width="5" stroke-linecap="round"/>`
};
const thing = (id, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${THINGS[id]}</g>`;
const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46-60h12V40h-12zM34-60h12V40H34z" fill="#a96f38"/><path d="M-46-66h92v22h-92zM-34-30h68v14h-68z" fill="#c98b4e"/><path d="M-50 88h12V40h-12zM38 40h12v48H38z" fill="#8a5628"/><path d="M-50 30h100l8 18H-58z" fill="#e0a566"/><path d="M-58 48H58v10H-58z" fill="#a96f38"/><path d="M-58 58h13v60h-13zM45 58h13v60H45z" fill="#a96f38"/></g>`;
const pin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="22" ry="7" fill="#fff"/><path d="M0 0C-8-18-24-26-24-44a24 24 0 0 1 48 0C24-26 8-18 0 0z" fill="${C.red}"/><circle cx="0" cy="-44" r="9" fill="#fff"/></g>`;
const arrow = (x, y, s, turn = 0) => `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${s})" d="M-36-9H4V-26L38 0L4 26V9h-40z" fill="#fff"/>`;
const digits = (n, bg) => [bg, () => words(n, 100, +n <= 10 && n !== '0' ? 100 : 128, { 1: 104, 2: 88, 3: 74, 4: 62 }[n.length]) + (+n <= 10 ? Array.from({ length: +n }, (_, i) => `<circle cx="${100 + ((i % 5) - (Math.min(5, i < 5 ? +n : +n - 5) - 1) / 2) * 28}" cy="${+n > 5 ? (i < 5 ? 134 : 162) : 148}" r="10" fill="${C.red}"/>`).join('') : '')];
const tag = (x, y, s, inner = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44-27h62l26 27l-26 27h-62z" fill="#fff"/><circle cx="28" cy="0" r="5" fill="#9aa3b5"/>${inner}</g>`;
const note = (x, y, s, c, n, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"><path d="M-46-25h92v50h-92z" fill="${c}"/><circle cx="0" cy="0" r="17" fill="#fff"/>${words(n, 0, 6, 17)}</g>`;
const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.red}"/><path d="M${x - r * .5} ${y - r * .3}q${r * .1}-${r * .3} ${r * .4}-${r * .4}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
// An arm that comes in from the upper right, its hand at x, y.
const reach = (x, y, c) => `<path d="M212 ${y - 78}L${x + 40} ${y - 24}" stroke="${c}" stroke-width="32" stroke-linecap="round"/><path d="M${x + 38} ${y - 23}L${x} ${y}" stroke="#dc9c68" stroke-width="18" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="#dc9c68"/>`;
const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const star = (x, y, s, c = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-20Q3-3 20 0Q3 3 0 20Q-3 3-20 0Q-3-3 0-20z" fill="${c}"/>`;
// The colours: the same blot of paint each time, only the colour changes.
const paint = c => ['#b4c0d4', () => `<path d="M176 14L128 74" stroke="#a96f38" stroke-width="15" stroke-linecap="round"/><path d="M136 58l14 12l-28 34l-20-16z" fill="#e4e9f2"/><path d="M96 58q22-10 40 8q30-2 30 26q16 26-10 42q-4 26-34 20q-22 20-42 2q-30 4-32-22q-24-16-8-40q0-28 28-26q10-12 28-10z" fill="${c}"/><circle cx="40" cy="60" r="11" fill="${c}"/><circle cx="26" cy="152" r="8" fill="${c}"/><circle cx="172" cy="166" r="10" fill="${c}"/>`];
// Left, straight on, right: one board, the way to go is lit.
const ways = lit => ['#a6d8a8', () => `<path d="M94 150h12v50H94z" fill="#9aa3b5"/><path d="M20 14h160q10 0 10 10v122q0 10-10 10H20q-10 0-10-10V24q0-10 10-10z" fill="#2b4aa0"/>${[['left', 46, 104, 180], ['straight', 100, 66, -90], ['right', 154, 104, 0]].map(([w, x, y, t]) => `<path transform="translate(${x} ${y}) rotate(${t}) scale(${w === lit ? .95 : .72})" d="M-36-9H4V-26L38 0L4 26V9h-40z" fill="${w === lit ? C.gold : '#5a76c4'}"/>`).join('')}`];
const zoo = (x, y) => `<path d="M0 166h200v34H0z" fill="#7dbb3c"/><path d="M150 112q14 6 12 30" fill="none" stroke="#7e889c" stroke-width="6" stroke-linecap="round"/><path d="M46 170v-52q0-48 50-48h20q42 0 42 46v54h-26v-30H76v30z" fill="#9aa3b5"/><path d="M36 96Q16 122 28 152" fill="none" stroke="#9aa3b5" stroke-width="16" stroke-linecap="round"/><circle cx="58" cy="86" r="32" fill="#9aa3b5"/><path d="M66 62q34-8 34 26q-2 28-26 24q-14-22-8-50z" fill="#7e889c"/><circle cx="46" cy="80" r="4" fill="${C.ink}"/><path d="M40 106q-6 12-18 12q8-6 6-14z" fill="#fff"/><path d="M186 166q12-6 8-18" fill="none" stroke="#f58ba8" stroke-width="3" stroke-linecap="round"/><ellipse cx="177" cy="161" rx="12" ry="8" fill="#8a5f3c"/><circle cx="166" cy="157" r="6" fill="#8a5f3c"/><circle cx="168" cy="150" r="4" fill="#f58ba8"/>` + arrow(x, y, .8, 90);
const box = (x, y) => `<path d="M${x - 46} ${y}h92v72h-92z" fill="#c98b4e"/><path d="M${x - 46} ${y}h92v14h-92z" fill="#e0a566"/>`;
const plate = inner => `<ellipse cx="100" cy="152" rx="92" ry="30" fill="#dfe5ef"/><ellipse cx="100" cy="146" rx="92" ry="30" fill="#fff"/><ellipse cx="100" cy="146" rx="66" ry="19" fill="#eef1f7"/>${inner}`;
const steam = (x, y) => `<path d="M${x - 16} ${y}q-8-10 0-18t0-18M${x + 4} ${y - 4}q-8-10 0-18t0-18M${x + 24} ${y}q-8-10 0-18t0-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const flame = (x, y, s) => at(x, y, s, `<path d="M0 0C-26-4-28-30-12-46Q-10-30-2-34Q-6-54 10-66Q8-48 20-38C34-22 24-2 0 0z" fill="#ff8a1c"/><path d="M0 0C-12-4-12-18-4-26Q0-16 6-26C18-14 12-2 0 0z" fill="#ffd94a"/>`);
const awning = (x, y, w, c, n = 5) => Array.from({ length: n }, (_, i) => { const u = w / n, a = x + i * u; return `<path d="M${a} ${y}h${u}v26a${u / 2} ${u / 2} 0 0 1-${u} 0z" fill="${i % 2 ? '#fff' : c}"/>`; }).join('');
const doorway = `<path d="M64 16h112v168H64z" fill="#8a5628"/><path d="M74 26h92v158H74z" fill="#8fd3e8"/><path d="M74 128q46-22 92 0v56H74z" fill="#7dbb3c"/>`;
const back = `<g transform="translate(2 122) scale(-1.4 1.4)">${THINGS.songthaew}</g>`; // the pickup seen with its back to the right
const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 26C-40-4-26-28-11-26Q-3-25 0-15Q3-25 11-26C26-28 40-4 0 26z" fill="#f0486a"/>`;
const speech = flag => `<path d="M88 14h84a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-58l-22 20l2-20h-6a16 16 0 0 1-16-16V30a16 16 0 0 1 16-16z" fill="#fff"/>${flag}`;
// Flags are 92 by 56, at 84 24 in the speech bubble. Plain shapes, nothing is cut off.
const bars = (...b) => b.map(([y, h, c]) => `<rect x="84" y="${y}" width="92" height="${h}" fill="${c}"/>`).join('');
const cross2 = (a, b, c) => `<path d="M84 24h${a}L176 ${80 - b}v${b}h-${a}L84 ${24 + b}zM176 24h-${a}L84 ${80 - b}v${b}h${a}L176 ${24 + b}z" fill="${c}"/>`;

const CASE = `<path d="M-22-18v-16h44v16" fill="none" stroke="#8a5628" stroke-width="7"/><path d="M-36-18h72v52h-72z" fill="#c98b4e"/><path d="M-24-18h8v52h-8zM16-18h8v52h-8z" fill="#8a5628"/>`; // a suitcase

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
  'come': ['#ffe07a', () => `<path d="M0 172h200v28H0z" fill="#f0c94a"/>` + person('tom', { x: 154, y: 92, s: .46, legs: 'walk', pose: 'swing', flip: true }) + arrow(108, 34, .8, 180) + person('nok', { x: 52, y: 128, s: .95, pose: 'beckon', mouth: 'talk' })],
  'go': ['#ff9d5c', () => `<path d="M0 172h200v28H0z" fill="#e07c3a"/>` + person('nok', { x: 34, y: 98, s: .4, legs: 'stand' }) + person('tom', { x: 112, y: 70, s: .58, legs: 'walk', pose: 'swing' }) + arrow(168, 40, .8)],
  'here': ['#d9b8ee', () => `<path d="M0 172h200v28H0z" fill="#b98fd6"/>` + person('mali', { x: 62, y: 98, s: .9, pose: 'down', mouth: 'talk' }) + pin(164, 188, .8)],
  'there': ['#a6d8a8', () => `<path d="M0 120Q90 96 200 108V200H0z" fill="#7fbf83"/>` + pin(182, 104, .46) + person('mali', { x: 48, y: 126, s: .84, pose: 'far', mouth: 'talk' })],
  'look': ['#8fd3e8', () => person('lek', { x: 84, y: 132, s: 1.15, pose: 'look' }) + `<path d="M150 40q12-14 22 0q10-14 22 0" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`],
  'listen': ['#f7a8bd', () => person('tom', { x: 82, y: 130, s: 1.12, pose: 'ear' }) + `<path d="M150 72q14 18 0 36M168 58q26 32 0 64" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`],
  'walk': ['#a6d8a8', () => `<path d="M0 170h200v30H0z" fill="#c9cfd8"/>` + person('mali', { x: 108, y: 58, s: .62, legs: 'walk', pose: 'swing' })],
  'stop': ['#ffe07a', () => `<path d="M62 12h76l50 50v76l-50 50H62l-50-50V62z" fill="#fff"/><path d="M66 22h68l44 44v68l-44 44H66l-44-44V66z" fill="${C.red}"/><path d="M76 100V62M94 96V48M112 96V52M130 104V68" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M68.500 92h69v28q0 38-34 38q-22 0-32-18l-18-32q-2-10 8-10q5 0 9 8z" fill="#fff"/>`],
  'table': ['#f7a8bd', () => `<path d="M0 160h200v40H0z" fill="#e58aa3"/><path d="M34 92h16v84H34zM150 92h16v84h-16z" fill="#a96f38"/><path d="M56 92h12v60H56zM132 92h12v60h-12z" fill="#8a5628"/><path d="M36 66h128l22 24H14z" fill="#e0a566"/><path d="M14 90h172v14H14z" fill="#c98b4e"/>`],
  'toilet': ['#8fd3e8', () => `<path d="M0 164h200v36H0z" fill="#5fb4cf"/><path d="M58 24h84v62H58z" fill="#fff"/><path d="M52 16h96v14H52z" fill="#e4e9f2"/><circle cx="100" cy="48" r="7" fill="#9aa3b5"/><path d="M50 104h100q-2 44-32 54v24H82v-24q-30-10-32-54z" fill="#fff"/><path d="M118 158v24h-16v-20q32-14 34-58h14q-2 44-32 54z" fill="#dfe5ef"/><ellipse cx="100" cy="102" rx="54" ry="18" fill="#e4e9f2"/><ellipse cx="100" cy="102" rx="38" ry="10" fill="#5cb8e6"/><path d="M168 60h20v26h-20z" fill="#fff"/><circle cx="178" cy="60" r="10" fill="#e4e9f2"/><circle cx="178" cy="60" r="3.500" fill="#9aa3b5"/>`],
  'water': ['#ffe07a', () => `<path d="M58 30h84l-10 146H68z" fill="#fff"/><path d="M62 66h76l-7.500 104h-61z" fill="#5cb8e6"/><path d="M62 66h76l-1.500 18h-73z" fill="#8fd3f0"/><path d="M170 34q16 22 0 32q-16-10 0-32zM32 96q13 18 0 26q-13-8 0-26z" fill="#5cb8e6"/>`],
  'bye': ['#d9b8ee', () => `<path d="M0 110h200v90H0z" fill="#b98fd6"/>` + person('nok', { x: 162, y: 60, s: .4, legs: 'walk', pose: 'swing' }) + `<ellipse cx="162" cy="43" rx="14.500" ry="16" fill="#1c1a2b"/><path d="M149 42h26v24h-26z" fill="#1c1a2b"/><path d="M152 66h20v26h-20z" fill="${C.gold}"/>` + person('tom', { x: 58, y: 126, s: 1.05, pose: 'wave', mouth: 'happy' }) + `<path d="M134 72q8 13 0 27" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
  'door': ['#d9b8ee', () => `<path d="M50 14h100v172H50z" fill="#8a5628"/><path d="M60 24h80v162H60z" fill="#c98b4e"/><path d="M70 36h60v54H70zM70 104h60v68H70z" fill="#a96f38"/><circle cx="129" cy="98" r="7" fill="${C.gold}"/>`],
  'open': ['#ffe07a', () => doorway + `<path d="M74 26L24 8v190l50-14z" fill="#c98b4e"/><path d="M66 42L34 30v54l32 2zM66 102l-32 2v64l32-8z" fill="#a96f38"/><circle cx="33" cy="98" r="6" fill="${C.gold}"/>` + arrow(118, 92, .95, 180)],
  'softly': ['#a6d8a8', () => person('tom', { x: 56, y: 146, s: .92, mouth: 'talk' }) + bubble(`<path d="M90 52h40" stroke="#b9c0d6" stroke-width="9" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${(160 + 10 * Math.sin(i * 1.257)).toFixed(1)}" cy="${(52 - 10 * Math.cos(i * 1.257)).toFixed(1)}" r="7" fill="${C.pink}"/>`).join('')}<circle cx="160" cy="52" r="6" fill="${C.gold}"/>`)],
  'window': ['#cfe3d2', () => `<path d="M38 30h124v132H38z" fill="#fff"/><path d="M47 39h106v114H47z" fill="#8fd3e8"/><path d="M47 122q26-30 53-8q27-20 53 4v35H47z" fill="#7dbb3c"/><path d="M96 39h8v114h-8zM47 92h106v8H47z" fill="#fff"/><path d="M22 20h36q2 84-20 150H22zM178 20h-36q-2 84 20 150h16z" fill="${C.red}"/><path d="M14 12h172v11H14z" fill="#a96f38"/>`],
  'close': ['#8fd3e8', () => doorway + `<path d="M74 26L152 20v170l-78-6z" fill="#c98b4e"/><path d="M84 40l56-4v56H84zM84 106h56v66l-56-4z" fill="#a96f38"/>` + person('mali', { x: 40, y: 136, s: .8, pose: 'give' }) + arrow(112, 62, .8)],
  'glass': ['#d9b8ee', () => `<path d="M58 28h84l-10 146H68z" fill="#fff"/><path d="M68 38h64l-8 126H76z" fill="#d6ecf5"/><path d="M84 52l5 84" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`],
  'put': ['#8fd3e8', () => `<path d="M0 156h200v18H0z" fill="#e0a566"/><path d="M0 174h200v26H0z" fill="#c98b4e"/>` + thing('glass', 98, 124, 1.6) + reach(108, 88, C.red) + arrow(38, 96, .95, 90)],
  'on': ['#a6d8a8', () => `<path d="M46 104h108v72H46z" fill="#c98b4e"/><path d="M46 104h108v14H46z" fill="#e0a566"/>` + ball(100, 74, 30)],
  'phone': ['#ffe07a', () => `<path d="M66 12h68a12 12 0 0 1 12 12v152a12 12 0 0 1-12 12H66a12 12 0 0 1-12-12V24a12 12 0 0 1 12-12z" fill="${C.ink}"/><path d="M62 28h76v136H62z" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${69 + (i % 3) * 22}" y="${40 + (i / 3 | 0) * 28}" width="18" height="18" rx="4" fill="${[C.red, C.teal, C.gold, '#2b4aa0', C.pink, '#7dbb3c', '#8557b0', '#ff8a1c', C.sky][i]}"/>`).join('')}<path d="M88 176h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  'bag': ['#8fd3e8', () => thing('bag', 100, 104, 1.6)],
  'in': ['#ff9d5c', () => `<path d="M40 84h120v92H40z" fill="#8a5628"/><path d="M40 84L16 62h32l24 22zM160 84l24-22h-32l-24 22z" fill="#e0a566"/>` + ball(100, 116, 30) + `<path d="M40 130h120v46H40z" fill="#c98b4e"/>`],
  'look-for': ['#a6d8a8', () => person('lek', { x: 66, y: 134, s: 1, pose: 'give', mouth: 'flat' }) + `<path d="M153 118l6 32" stroke="#8a5628" stroke-width="11" stroke-linecap="round"/><circle cx="146" cy="86" r="34" fill="${C.ink}"/><circle cx="146" cy="86" r="26" fill="#d6ecf5"/><path d="M132 84q2-12 14-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` + q(110, 28, .8)],
  'under': ['#ffe07a', () => ball(100, 144, 26) + `<path d="M34 92h16v84H34zM150 92h16v84h-16z" fill="#a96f38"/><path d="M36 62h128l22 26H14z" fill="#e0a566"/><path d="M14 88h172v14H14z" fill="#c98b4e"/>`],
  'pick-up': ['#d9b8ee', () => `<path d="M0 172h200v28H0z" fill="#b98fd6"/><ellipse cx="100" cy="186" rx="40" ry="6" fill="#9a70ba"/>` + thing('bag', 100, 118, .95) + reach(100, 72, '#2b4aa0') + arrow(32, 104, .95, -90)],
  'give': ['#ffe07a', () => person('nok', { x: 160, y: 128, s: .82, mouth: 'happy', flip: true }) + person('tom', { x: 40, y: 128, s: .82, pose: 'give' }) + `<path d="M100 92h42v38h-42z" fill="${C.gold}"/><path d="M117 92h8v38h-8z" fill="${C.red}"/><path d="M121 92q-18-18-17-4q4 5 17 4q18-18 17-4q-4 5-17 4z" fill="${C.red}"/>` + arrow(100, 34, .85)],
  'bottle': ['#ffe07a', () => thing('bottle', 100, 116, 1.75)],
  'two': digits('2', '#8fd3e8'), 'three': digits('3', '#a6d8a8'), 'four': digits('4', '#ffe07a'), 'one': digits('1', '#f7a8bd'), 'five': digits('5', '#d9b8ee'), 'six': digits('6', '#8fd3e8'),
  'seven': digits('7', '#ffe07a'), 'ten': digits('10', '#a6d8a8'), 'eight': digits('8', '#f7a8bd'), 'nine': digits('9', '#8fd3e8'), 'zero': digits('0', '#ffe07a'),
  'person': ['#a6d8a8', () => `<circle cx="100" cy="42" r="24" fill="${C.ink}"/><path d="M64 92q0-18 18-18h36q18 0 18 18v46h-14V98h-4v88h-15v-46h-6v46H82V98h-4v40H64z" fill="${C.ink}"/>`],
  'phone-number': ['#d9b8ee', () => `<path d="M66 12h68a12 12 0 0 1 12 12v152a12 12 0 0 1-12 12H66a12 12 0 0 1-12-12V24a12 12 0 0 1 12-12z" fill="${C.ink}"/><path d="M62 28h76v136H62z" fill="#fff"/>` + words('089', 100, 62, 28) + words('123', 100, 92, 28) + words('4567', 100, 122, 28) + `<circle cx="100" cy="145" r="13" fill="#7dbb3c"/>`],
  'how-much': ['#8fd3e8', () => tag(104, 104, 2, q(-12, -5, .95))],
  'baht': ['#a6d8a8', () => thing('coin', 100, 100, 3.6)],
  'twenty': digits('20', '#ffe07a'), 'hundred': digits('100', '#f7a8bd'), 'thousand': digits('1000', '#d9b8ee'),
  'expensive': ['#f7a8bd', () => thing('shirt', 66, 116, 1.15) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<ellipse cx="152" cy="${172 - i * 14}" rx="28" ry="10" fill="#e09a10"/><ellipse cx="152" cy="${168 - i * 14}" rx="28" ry="10" fill="${C.gold}"/>`).join('')],
  'cheap': ['#a6d8a8', () => thing('shirt', 66, 116, 1.15) + `<ellipse cx="152" cy="160" rx="28" ry="10" fill="#e09a10"/><ellipse cx="152" cy="156" rx="28" ry="10" fill="${C.gold}"/>`],
  'reduce': ['#ffe07a', () => tag(86, 58, 1.45, words('100', -12, 9, 26) + `<path d="M-38 12L14-12" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>`) + tag(86, 144, 1.45, words('80', -12, 9, 26)) + arrow(172, 104, .8, 90)],
  'hotel': ['#8fd3e8', () => `<path d="M0 176h200v24H0z" fill="#7dbb3c"/><path d="M50 40h100v138H50z" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${62 + (i % 3) * 28} ${62 + (i / 3 | 0) * 34}h20v22h-20z" fill="#5cb8e6"/>`).join('')}<path d="M84 134h32v44H84z" fill="#a96f38"/><path d="M34 14h132v36H34z" fill="${C.red}"/><path d="M66 24v18M66 36h68v6M134 36q0-8-10-8H86v8z" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="76" cy="29" r="4.500" fill="#fff"/>`],
  'tuk-tuk': ['#a6d8a8', () => `<path d="M0 156h200v44H0z" fill="#c9cfd8"/>` + thing('tuktuk', 98, 116, 1.35)],
  'money': ['#ffe07a', () => note(92, 52, 1.35, '#7dbb3c', '20', -8) + note(108, 112, 1.35, '#e0586a', '100', 5) + thing('coin', 66, 170, 1) + thing('coin', 112, 174, 1)],
  'pay': ['#8fd3e8', () => person('tom', { x: 56, y: 116, s: .95, pose: 'give' }) + `<path d="M0 158h200v14H0z" fill="#e0a566"/><path d="M0 172h200v28H0z" fill="#c98b4e"/><path d="M210 118L184 124" stroke="${C.teal}" stroke-width="26" stroke-linecap="round"/><circle cx="172" cy="126" r="11" fill="#c98652"/>` + note(152, 108, .62, '#e0586a', '100', -8)],
  'total': ['#a6d8a8', () => thing('shirt', 40, 74, .68) + thing('bottle', 100, 84, .95) + thing('cup', 158, 86, .95) + `<path d="M18 118q0 18 20 18h44q18 0 18 16q0-16 18-16h44q20 0 20-18" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>` + thing('coin', 100, 176, .95)],
  'taxi': ['#8fd3e8', () => `<path d="M0 150h200v50H0z" fill="#c9cfd8"/>` + thing('taxi', 100, 120, 1.35)],
  'airport': ['#8fd3e8', () => `<path d="M0 166h200v34H0z" fill="#9aa3b5"/><path d="M18 183h34M76 183h34M134 183h34" stroke="#fff" stroke-width="5"/><path d="M26 96h22v70H26z" fill="#fff"/><path d="M10 62h54l-8 34H18z" fill="${C.ink}"/><path d="M18 70h38l-3 14H21z" fill="#fff3c4"/><path d="M35 62V44" stroke="${C.ink}" stroke-width="4"/><g transform="translate(130 88) rotate(-18) scale(1.02)">${THINGS.plane}</g>`],
  'far': ['#a6d8a8', () => `<path d="M0 74q50-22 100-8t100-6v140H0z" fill="#7fbf83"/><path d="M4 200h84Q100 168 142 152Q188 132 150 112Q128 100 148 76h-8Q108 98 122 116Q140 130 98 140Q28 158 4 200z" fill="#e4e9f2"/>` + pin(144, 76, .52) + person('tom', { x: 36, y: 116, s: .4, legs: 'stand' })],
  'minute': ['#ffe07a', () => `<circle cx="100" cy="100" r="78" fill="${C.ink}"/><circle cx="100" cy="100" r="68" fill="#fff"/><path d="M100 100V40A60 60 0 0 1 130 48z" fill="${C.red}"/><path d="M100 40v10M160 100h-10M100 160v-10M40 100h10" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M100 100V48" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="${C.ink}"/>`],
  'meter': ['#a6d8a8', () => `<path d="M26 50h148a10 10 0 0 1 10 10v84a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10V60a10 10 0 0 1 10-10z" fill="#3b415c"/><path d="M30 64h104v64H30z" fill="${C.ink}"/>` + words('35', 82, 116, 56, '#ff6a55') + `<circle cx="158" cy="82" r="11" fill="${C.gold}"/><circle cx="158" cy="114" r="11" fill="${C.red}"/><path d="M80 24h40v26H80z" fill="${C.red}"/>` + words('TAXI', 100, 43, 15, '#fff')],
  'park': ['#8fd3e8', () => `<path d="M0 158h200v42H0z" fill="#c9cfd8"/><path d="M162 60v100" stroke="#9aa3b5" stroke-width="8"/><path d="M134 10h56v56h-56z" fill="#2b4aa0"/>` + words('P', 162, 55, 48, '#fff') + thing('taxi', 80, 134, 1.02)],
  'motorbike': ['#a6d8a8', () => `<path d="M0 158h200v42H0z" fill="#c9cfd8"/>` + thing('motorbike', 98, 114, 1.45)],
  'helmet': ['#8fd3e8', () => `<path d="M30 126C22 58 60 26 104 26C150 26 176 62 174 118v28q0 14-14 14h-46l-8-34z" fill="${C.red}"/><path d="M150 56q18 26 16 62v28q0 14-10 14h4q14 0 14-14v-28q0-40-24-62z" fill="#ae1420"/><path d="M22 86h88q12 0 12 12v24q0 12-12 12H36q-14 0-14-14z" fill="${C.ink}"/><path d="M36 100h42" stroke="#8fd3e8" stroke-width="8" stroke-linecap="round"/>`],
  'fast': ['#ffe07a', () => `<path d="M0 156h200v44H0z" fill="#f0c94a"/><path d="M12 72h36M4 96h34M16 120h22" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M74 122L40 146M88 126L62 152M136 116L176 134M126 122L160 146" stroke="#8a5f3c" stroke-width="11" stroke-linecap="round"/><ellipse cx="104" cy="106" rx="46" ry="23" transform="rotate(-8 104 106)" fill="#b98a62"/><circle cx="60" cy="104" r="10" fill="#fff"/><path d="M148 72L112 44M156 68L128 32" stroke="#b98a62" stroke-width="13" stroke-linecap="round"/><circle cx="156" cy="84" r="19" fill="#b98a62"/><circle cx="162" cy="80" r="3.600" fill="${C.ink}"/><circle cx="174" cy="88" r="4" fill="${C.pink}"/>`],
  'call': ['#f7a8bd', () => thing('taxi', 150, 164, .62) + person('lek', { x: 60, y: 126, s: 1, pose: 'wave', mouth: 'open' }) + `<path d="M140 62q12 16 0 32M156 50q22 28 0 56" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`],
  'in-front': ['#8fd3e8', () => `<path d="M0 84q60-16 100-8t100-4v128H0z" fill="#7dbb3c"/><path d="M88 80h24l70 120H18z" fill="#9aa3b5"/><path d="M99 92h3v8h-3zM98 108h5v12h-5z" fill="#fff"/>` + pin(100, 82, .85) + arrow(100, 128, .62, -90) + `<path d="M0 156q100-18 200 0v44H0z" fill="${C.ink}"/><path d="M62 200a40 40 0 0 1 80 0" fill="none" stroke="#56607f" stroke-width="11"/><path d="M80 196h44" stroke="#56607f" stroke-width="10"/>`],
  'songthaew': ['#ffe07a', () => `<path d="M0 150h200v50H0z" fill="#c9cfd8"/>` + thing('songthaew', 104, 120, 1.22)],
  'get-on': ['#8fd3e8', () => `<path d="M0 168h200v32H0z" fill="#c9cfd8"/>` + back + person('tom', { x: 142, y: 50, s: .46, legs: 'walk', pose: 'swing', flip: true }) + arrow(180, 46, .62, -90)],
  'get-off': ['#8fd3e8', () => `<path d="M0 168h200v32H0z" fill="#c9cfd8"/>` + back + person('tom', { x: 164, y: 88, s: .46, legs: 'walk', pose: 'swing' }) + arrow(142, 36, .72, 90)],
  'buy': ['#ffe07a', () => person('nok', { x: 45, y: 118, s: .82, mouth: 'happy' }) + thing('coin', 156, 44, 1.2) + arrow(110, 44, .6) + at(156, 132, .95, `<path d="M-14-30q0-22 14-22t14 22" fill="none" stroke="#8a5628" stroke-width="5"/>${at(-10, -26, .5, tee('#157a6e', '#0e5c53'))}<path d="M12-44h12v22H12z" fill="#ff8a1c"/><path d="M-32-28h64l6 74h-76z" fill="#fff"/><path d="M-34-4h68l2 20h-72z" fill="${C.red}"/>`) + arrow(98, 150, .55, 180)],
  'market': ['#8fd3e8', () => `<path d="M0 150h200v50H0z" fill="#e8d3a8"/>${[[4, C.red, ['#ffb01f', '#7dbb3c', '#d81e2c']], [72, '#157a6e', ['#d81e2c', '#ffc629', '#8557b0']], [140, '#2b4aa0', ['#7dbb3c', '#ff8a1c', '#ffb01f']]].map(([x, c, f]) => `<path d="M${x + 2} 70h5v90h-5zM${x + 50} 70h5v90h-5z" fill="#8a5628"/>${awning(x - 2, 44, 60, c, 5)}<path d="M${x} 128h56v36H${x}z" fill="#c98b4e"/>${f.map((k, i) => `<circle cx="${x + 10 + i * 18}" cy="122" r="9" fill="${k}"/><circle cx="${x + 19 + i * 12}" cy="111" r="8" fill="${f[(i + 1) % 3]}"/>`).join('')}`).join('')}`],
  'shirt': ['#ffe07a', () => thing('shirt', 100, 102, 1.8)],
  'shoes': ['#8fd3e8', () => thing('shoe', 88, 70, 1.35) + thing('shoe', 108, 142, 1.35)],
  'hat': ['#a6d8a8', () => thing('hat', 100, 104, 1.42)],
  'colour': ['#d3d9e6', () => `<path d="M100 26c52 0 84 30 84 70c0 34-26 34-44 34c-16 0-18 12-10 22c10 14-2 26-30 26C48 178 16 146 16 102S52 26 100 26z" fill="#c98b4e"/><circle cx="96" cy="146" r="12" fill="#d3d9e6"/>${[[52, 82, C.red], [86, 56, C.gold], [128, 62, '#7dbb3c'], [154, 94, '#2450b8'], [48, 122, '#8557b0'], [108, 100, '#fff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/>`).join('')}`],
  'red': paint('#d81e2c'), 'white': paint('#ffffff'), 'black': paint('#15161a'), 'blue': paint('#2450b8'), 'green': paint('#3f9b3a'), 'yellow': paint('#ffd21f'),
  'big': ['#ffe07a', () => zoo(100, 32)], 'small': ['#ffe07a', () => zoo(176, 112)],
  'beautiful': ['#f7a8bd', () => `<ellipse cx="100" cy="98" rx="80" ry="92" fill="${C.gold}"/><ellipse cx="100" cy="98" rx="70" ry="82" fill="#d6ecf5"/>` + at(100, 118, .98, person('nok', { mouth: 'happy', pose: 'hold' })) + [0, 1, 2, 3, 4].map(i => `<circle cx="${(68 + 9 * Math.sin(i * 1.257)).toFixed(1)}" cy="${(54 - 9 * Math.cos(i * 1.257)).toFixed(1)}" r="7" fill="#fff"/>`).join('') + `<circle cx="68" cy="54" r="5" fill="${C.gold}"/>` + star(160, 40, 1.1) + star(36, 126, .8) + star(172, 122, .75) + star(38, 30, .7)],
  'try-on': ['#a6d8a8', () => `<path d="M118 16h70v168h-70z" fill="#a96f38"/><path d="M126 24h54v152h-54z" fill="#d6ecf5"/>` + person('tom', { x: 153, y: 92, s: .56, mouth: 'happy' }) + at(153, 122, .62, tee(C.red, '#ae1420')) + `<path d="M118 176h70v9h-70z" fill="#a96f38"/><path d="M112 185h84v15h-84z" fill="#a6d8a8"/>` + person('tom', { x: 56, y: 112, s: .98, pose: 'hold' }) + at(56, 158, 1.12, tee(C.red, '#ae1420')) + `<circle cx="22" cy="140" r="10" fill="#f3c39a"/><circle cx="90" cy="140" r="10" fill="#f3c39a"/>`],
  'size': ['#d9b8ee', () => [['S', 27, 134, .5], ['M', 77, 121, .74], ['L', 143, 104, 1.1]].map(([l, x, y, k]) => at(x, y, k, tee('#157a6e', '#0e5c53', words(l, 0, 20, 34, '#fff')))).join('')],
  'trousers': ['#ffe07a', () => thing('trousers', 100, 98, 1.75)],
  'fit': ['#8fd3e8', () => `<path d="M12 70h70v24a18 18 0 1 0 0 34v32H12z" fill="#157a6e"/><path d="M98 70h50v90H98v-26a18 18 0 1 1 0-44z" fill="${C.gold}"/>` + arrow(122, 40, .62, 180) + `<circle cx="164" cy="150" r="32" fill="#fff"/>` + tick(163, 151, 1)],
  'new': ['#8fd3e8', () => thing('bag', 96, 110, 1.45) + star(166, 44, 1.35) + star(34, 40, 1) + star(178, 104, .8) + `<path d="M128 78L150 98" stroke="${C.ink}" stroke-width="3"/>` + tag(152, 128, .72, words('NEW', -12, 8, 23, C.red)).replace('scale(', 'rotate(40) scale(')],
  'old': ['#d3c9b4', () => at(100, 112, 1.45, `<path d="M-24-22q0-30 24-30q12 0 18 8" fill="none" stroke="#7d6a52" stroke-width="9"/><path d="M-42-24h84l8 66q0 6-6 6h-88q-6 0-6-6z" fill="#a78c6c"/><path d="M-42-24h84l3 26q-45 16-90 0z" fill="#8f7658"/><path d="M12 14h24v22H12z" fill="#7f9a86"/><path d="M-38 22l20-6l6 18l-20 6z" fill="#b8695c"/><path d="M12 14h24v22H12zM-38 22l20-6l6 18l-20 6z" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="4 4"/><path d="M-20-24l6 14l-9 8l7 10" fill="none" stroke="#4a3c2c" stroke-width="4" stroke-linejoin="round"/>`) + `<path d="M150 30h.1M168 46h.1M158 62h.1M36 48h.1M26 66h.1" stroke="#8f7658" stroke-width="7" stroke-linecap="round"/>`],
  'broken': ['#ff9d5c', () => `<g transform="rotate(-9 100 100)"><path d="M66 12h68a12 12 0 0 1 12 12v152a12 12 0 0 1-12 12H66a12 12 0 0 1-12-12V24a12 12 0 0 1 12-12z" fill="${C.ink}"/><path d="M62 28h76v136H62z" fill="#3b415c"/><path d="M96 78L62 52M96 78L84 28M96 78L122 28M96 78L138 64M96 78L138 112M96 78L108 164M96 78L72 150M96 78L62 104M78 65L88 45L112 48L126 68L120 95L102 112L84 112L76 92z" fill="none" stroke="#e4e9f2" stroke-width="3.500" stroke-linejoin="round"/></g>`],
  'exchange': ['#a6d8a8', () => at(48, 104, .8, tee(C.red, '#ae1420')) + at(148, 104, 1.05, tee('#2450b8', '#193a8c')) + `<path d="M48 54Q96 14 138 40" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M150 52l-26 2l14-26z" fill="#fff"/><path d="M148 166Q100 198 58 168" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M46 154l27 1l-16 23z" fill="#fff"/>`],
  'shop': ['#8fd3e8', () => `<path d="M0 172h200v28H0z" fill="#c9cfd8"/><path d="M24 34h152v142H24z" fill="#fff"/><path d="M24 34h152v26H24z" fill="${C.ink}"/>` + words('SHOP', 100, 55, 23, '#fff') + `<path d="M36 92h82v56H36z" fill="#c4e7f1"/><path d="M36 146h82v8H36z" fill="#a96f38"/>` + at(56, 124, .42, tee(C.red, '#ae1420')) + thing('hat', 94, 134, .3) + `<path d="M128 92h36v84h-36z" fill="#a96f38"/><path d="M134 100h24v36h-24z" fill="#c4e7f1"/>` + awning(16, 60, 168, C.red, 7)],
  'today': ['#ffe07a', () => `<circle cx="100" cy="33" r="14" fill="#ff8a1c"/><path d="M100 11V5M77 33h-7M123 33h7M83 17l-4-4M117 17l4-4" stroke="#ff8a1c" stroke-width="6" stroke-linecap="round"/><path d="M28 56h144v130H28z" fill="#fff"/><path d="M28 56h144v26H28z" fill="${C.red}"/><path d="M56 46v20M144 46v20" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${41 + (i % 4) * 34} ${94 + (i / 4 | 0) * 31}h18v18H${41 + (i % 4) * 34}z" fill="${i === 6 ? C.red : '#c9cfdf'}"/>`).join('')}<circle cx="118" cy="134" r="20" fill="none" stroke="${C.red}" stroke-width="6"/>`],
  'left': ways('left'), 'right': ways('right'), 'straight': ways('straight'),
  'turn': ['#a6d8a8', () => `<path d="M62 200V120q0-54 54-54h84" fill="none" stroke="#9aa3b5" stroke-width="66"/><path d="M62 200v-14M62 168v-16M62 134v-14M72 92l10-12M104 67h14M136 66h16M170 66h16" stroke="#e4e9f2" stroke-width="5"/><path d="M62 178V122q0-56 56-56h24" fill="none" stroke="${C.gold}" stroke-width="16"/><path d="M138 34l42 32l-42 32z" fill="${C.gold}"/>`],
  'arrive': ['#8fd3e8', () => `<path d="M0 172h200v28H0z" fill="#5fb4cf"/><path d="M10 38h26M4 58h20" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` + pin(112, 186, .95) + person('nok', { x: 164, y: 78, s: .55, legs: 'stand', pose: 'lift', mouth: 'happy' }) + person('tom', { x: 62, y: 78, s: .55, legs: 'walk', pose: 'swing', mouth: 'happy' }) + at(18, 140, .5, CASE)],
  'go-back': ['#ff9d5c', () => `<path d="M0 172h200v28H0z" fill="#e07c3a"/><path d="M40 60h88q30 0 30 26t-30 26h-12" fill="none" stroke="#fff" stroke-width="15"/><path d="M40 60h88q30 0 30 26t-30 26h-12" fill="none" stroke="#fff" stroke-width="15"/><path d="M124 86v52l-34-26z" fill="#fff"/>` + person('tom', { x: 50, y: 98, s: .42, legs: 'walk', pose: 'swing', flip: true })],
  'near': ['#a6d8a8', () => `<path d="M0 74q50-22 100-8t100-6v140H0z" fill="#7fbf83"/><path d="M60 200h70Q188 172 170 132Q156 104 172 74h-7Q142 104 148 132Q156 160 60 200z" fill="#e4e9f2"/><g transform="translate(168 76) scale(.4)"><path d="M0 0C-8-18-24-26-24-44a24 24 0 0 1 48 0C24-26 8-18 0 0z" fill="#fff"/></g>` + person('tom', { x: 40, y: 92, s: .5, legs: 'stand' }) + pin(112, 190, 1.25) + `<path d="M46 36h60" stroke="${C.ink}" stroke-width="7"/><path d="M52 22L34 36l18 14zM100 22l18 14l-18 14z" fill="${C.ink}"/>`],
  'behind': ['#a6d8a8', () => ball(134, 74, 30) + box(92, 88)],
  'next-to': ['#8fd3e8', () => `<path d="M0 160h200v40H0z" fill="#5fb4cf"/>` + box(68, 96) + ball(150, 138, 30)],
  'road': ['#8fd3e8', () => `<path d="M0 76q50-18 100-6t100-4v134H0z" fill="#7dbb3c"/><path d="M92 74h16l78 126H14z" fill="#7e889c"/><path d="M98.500 80h3l1 12h-5zM97 100h6l1.500 18h-9zM95 128h10l2.500 24h-15zM91.500 164h17l4 36h-25z" fill="#fff"/>`],
  'soi': ['#8fd3e8', () => `<path d="M0 60h72v84H0z" fill="#fff"/><path d="M-10 62L36 22l42 40z" fill="${C.red}"/><path d="M128 60h72v84h-72z" fill="#fff"/><path d="M122 62l42-40l46 40z" fill="#2b4aa0"/><path d="M10 78h20v22H10zM42 78h20v22H42zM138 78h20v22h-20zM170 78h20v22h-20z" fill="#5cb8e6"/><path d="M72 62h56v82H72z" fill="#7dbb3c"/><path d="M95 66h10l23 80H72z" fill="${C.gold}"/><path d="M0 144h200v56H0z" fill="#7e889c"/><path d="M6 174h30M54 174h30M116 174h30M164 174h30" stroke="#fff" stroke-width="6"/><path d="M93 188v-62h14v62z" fill="${C.ink}"/><path d="M76 130l24-34l24 34z" fill="${C.ink}"/>`],
  'traffic-light': ['#8fd3e8', () => `<path d="M94 150h12v50H94z" fill="#56607f"/><path d="M72 10h56q14 0 14 14v116q0 14-14 14H72q-14 0-14-14V24q0-14 14-14z" fill="${C.ink}"/><circle cx="100" cy="42" r="20" fill="#ff3b3b"/><circle cx="100" cy="84" r="17" fill="#4a5377"/><circle cx="100" cy="126" r="17" fill="#4a5377"/><path d="M66 30L44 18M66 48H40M134 30l22-12M134 48h26" stroke="#ff3b3b" stroke-width="7" stroke-linecap="round"/>`],
  'lost': ['#ffe07a', () => person('tom', { x: 100, y: 122, s: 1, pose: 'hold', mouth: 'sad' }) + `<path d="M46 138l36-10l36 10l36-10v56l-36 10l-36-10l-36 10z" fill="#fff"/><path d="M82 128v56M118 138v56" stroke="#c9cfdf" stroke-width="4"/><path d="M54 176q22-30 44-14t46-22" fill="none" stroke="${C.red}" stroke-width="5" stroke-dasharray="9 7"/><circle cx="46" cy="158" r="10" fill="#f3c39a"/><circle cx="154" cy="152" r="10" fill="#f3c39a"/>` + q(36, 52, .95) + q(166, 48, .95)],
  'home': ['#8fd3e8', () => `<path d="M0 166h200v34H0z" fill="#7dbb3c"/><path d="M168 120h10v52h-10z" fill="#8a5628"/><circle cx="173" cy="104" r="24" fill="#4fa79a"/><path d="M118 34h18v40h-18z" fill="#8a5628"/><path d="M34 88h112v88H34z" fill="#fff"/><path d="M90 22L164 94H16z" fill="${C.red}"/><path d="M50 116h32v60H50z" fill="#a96f38"/><circle cx="75" cy="148" r="4" fill="${C.gold}"/><path d="M98 114h34v32H98z" fill="#5cb8e6"/><path d="M113 114h4v32h-4zM98 128h34v4H98z" fill="#fff"/>`],
  'temple': ['#8fd3e8', () => `<path d="M0 172h200v28H0z" fill="#7dbb3c"/><path d="M42 118h116v44H42z" fill="#fff"/><path d="M52 122h9v40h-9zM76 122h9v40h-9zM115 122h9v40h-9zM139 122h9v40h-9z" fill="${C.gold}"/><path d="M92 128h16v34H92z" fill="${C.red}"/><path d="M34 162h132v8H34zM24 170h152v10H24z" fill="#e4e9f2"/><path d="M100 60L176 122l8-6l-6 12H22l-6-12l8 6z" fill="${C.gold}"/><path d="M100 70L160 120H40z" fill="${C.red}"/><path d="M100 34L150 82l8-5l-6 11H48l-6-11l8 5z" fill="${C.gold}"/><path d="M100 44L138 81H62z" fill="#157a6e"/><path d="M97 40L100 4L103 40z" fill="${C.gold}" stroke="${C.gold}" stroke-width="3"/>`],
  'help': ['#8fd3e8', () => person('tom', { x: 88, y: 112, s: .95, pose: 'lift', mouth: 'open' }) + `<path d="M0 142q12-12 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0V200H0z" fill="#2b7fb8"/><path d="M0 168q12-10 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0" fill="none" stroke="#8fd3f0" stroke-width="5"/><circle cx="162" cy="142" r="22" fill="none" stroke="#fff" stroke-width="15"/><path d="M178 126l5-5M146 126l-5-5M178 158l5 5M146 158l-5 5" stroke="${C.red}" stroke-width="15"/><path d="M160 20v26M160 62h.1" stroke="${C.red}" stroke-width="12" stroke-linecap="round"/>`],
  'hungry': ['#ff9d5c', () => person('tom', { x: 70, y: 100, s: .95, pose: 'belly', mouth: 'sad' }) + `<circle cx="112" cy="76" r="5" fill="#fff"/><circle cx="122" cy="62" r="8" fill="#fff"/><ellipse cx="152" cy="42" rx="42" ry="34" fill="#fff"/>` + thing('bowl', 152, 46, .82)],
  'rice': ['#a6d8a8', () => steam(98, 62) + `<path d="M46 108q4-22 22-26q14-18 34-14q26-2 32 16q18 6 20 24z" fill="#fff"/><path d="M70 96l7-4M92 82l8 2M112 94l7-5M128 100l6 3M86 102l6 3M106 80l5 3" stroke="#d6dbe6" stroke-width="4" stroke-linecap="round"/><path d="M32 106h136q-6 70-52 72H84Q38 176 32 106z" fill="#2b4aa0"/><path d="M34 118h132l-3 14H37z" fill="#fff"/>`],
  'noodles': ['#8fd3e8', () => `<path d="M88 34v86M100 34v88M112 34v88M124 34v86" stroke="#ffd94a" stroke-width="7" stroke-linecap="round"/><path d="M30 24L150 44M34 10L156 32" stroke="#8a5628" stroke-width="7" stroke-linecap="round"/><path d="M40 116q10-20 26-10q8-14 22-6q14-10 26 0q14-8 22 6q18-6 24 10z" fill="#ffd94a"/><path d="M52 112q12-12 24-2t24-2t24 2t22 2" fill="none" stroke="#e0a21a" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="106" r="7" fill="#7dbb3c"/><circle cx="142" cy="106" r="7" fill="#d81e2c"/><path d="M28 114h144q-6 66-54 68H82q-48-2-54-68z" fill="${C.red}"/><path d="M30 126h140l-3 12H33z" fill="#fff"/>`],
  'chicken': ['#ffe07a', () => plate(`<path d="M88 138v18M106 138v18" stroke="#ff8a1c" stroke-width="6" stroke-linecap="round"/><path d="M36 66q-2 22 10 34q-6 40 42 44q48 0 52-40l4-46q0-22-20-22q-18 0-20 22q-2 24-24 22Q46 82 36 66z" fill="#fff"/><path d="M36 66q-2 22 10 34q-6 40 42 44q48 0 52-40l4-46q0-22-20-22q-18 0-20 22q-2 24-24 22Q46 82 36 66z" fill="none" stroke="#c9cfdf" stroke-width="4" stroke-linejoin="round"/><path d="M62 104q18 24 44 4q-4 24-24 24q-18-4-20-28z" fill="#e4e9f2"/><path d="M110 38q-2-16 8-14q4-12 12-2q12-2 10 14q-14-6-30 2z" fill="${C.red}"/><path d="M143 56l20 8l-20 8z" fill="#ff8a1c"/><path d="M138 72q8 14 0 18q-8-6 0-18z" fill="${C.red}"/><circle cx="130" cy="56" r="4" fill="${C.ink}"/>`)],
  'pork': ['#a6d8a8', () => plate(`<path d="M52 122v32M74 128v28M112 128v28M132 122v32" stroke="#e07f97" stroke-width="13" stroke-linecap="round"/><path d="M34 88q-14-4-10-16t14-4" fill="none" stroke="#e07f97" stroke-width="5" stroke-linecap="round"/><ellipse cx="88" cy="100" rx="56" ry="38" fill="#f7a8bd"/><path d="M120 58l4-20l18 14zM150 54l14-14l4 22z" fill="#e07f97"/><circle cx="142" cy="82" r="31" fill="#f7a8bd"/><ellipse cx="156" cy="90" rx="14" ry="11" fill="#e07f97"/><circle cx="151" cy="90" r="2.800" fill="#7d1822"/><circle cx="161" cy="90" r="2.800" fill="#7d1822"/><circle cx="134" cy="72" r="4" fill="${C.ink}"/><circle cx="154" cy="70" r="4" fill="${C.ink}"/>`)],
  'fish': ['#ffe07a', () => plate(`<path d="M52 106L18 78q4 28 0 56z" fill="#2b7fb8"/><path d="M88 74q20-26 42-8l-8 14zM92 138q12 18 30 12l-2-18z" fill="#2b7fb8"/><path d="M44 106q44-44 92-28q34 10 44 28q-10 18-44 28q-48 14-92-28z" fill="#5cb8e6"/><path d="M134 82q-14 24 0 48" fill="none" stroke="#2b7fb8" stroke-width="5" stroke-linecap="round"/><path d="M80 96q8 9 0 18M98 90q9 15 0 32M116 96q8 9 0 18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="154" cy="98" r="6" fill="#fff"/><circle cx="155" cy="98" r="3" fill="${C.ink}"/>`)],
  'shrimp': ['#8fd3e8', () => plate(`<path d="M138 60Q176 40 186 14M136 56Q158 34 156 8" fill="none" stroke="#d9581a" stroke-width="4" stroke-linecap="round"/><path d="M72 128l-8 18M88 134l-4 18M104 134l2 18M118 126l8 16" stroke="#d9581a" stroke-width="5" stroke-linecap="round"/><path d="M152 70Q150 40 112 42Q58 44 50 92Q48 118 66 134L40 158Q34 120 34 96Q42 24 112 26Q168 28 168 70z" fill="#ff8a4c"/><path d="M152 72Q148 44 112 46Q66 48 62 92Q62 124 92 128Q126 128 130 100Q128 88 112 90Q104 104 94 98Q88 84 104 76Q126 66 152 72z" fill="#ff8a4c"/><path d="M66 134L36 142L46 168z" fill="#d9581a"/><path d="M66 68l24 14M56 96l28 2M66 122l22-12M96 48l6 26M128 46l-4 24" stroke="#d9581a" stroke-width="5" stroke-linecap="round"/><circle cx="144" cy="56" r="5" fill="${C.ink}"/>`)],
  'beef': ['#f7a8bd', () => plate(`<path d="M50 116v38M70 122v34M108 122v34M128 116v38" stroke="#6b3a1c" stroke-width="13" stroke-linecap="round"/><path d="M34 78q-14 20-8 42" fill="none" stroke="#6b3a1c" stroke-width="6" stroke-linecap="round"/><path d="M30 78q0-14 18-14h52q14-14 34-14v62q-4 20-22 20H50q-20 0-20-20z" fill="#94592f"/><path d="M52 66q22-6 28 10t-12 20t-16-30zM98 100q18-6 20 12t-18 18t-2-30z" fill="#fff"/><path d="M122 44q-12-4-10-20M166 44q12-4 10-20" fill="none" stroke="#fff3c4" stroke-width="8" stroke-linecap="round"/><path d="M118 56l-18-4l12 18zM170 56l18-4l-12 18z" fill="#6b3a1c"/><path d="M120 42h48l-4 46q-2 16-20 16t-20-16z" fill="#b5743f"/><ellipse cx="144" cy="92" rx="20" ry="14" fill="#f3c39a"/><circle cx="137" cy="91" r="3" fill="#6b3a1c"/><circle cx="151" cy="91" r="3" fill="#6b3a1c"/><circle cx="133" cy="62" r="4" fill="${C.ink}"/><circle cx="155" cy="62" r="4" fill="${C.ink}"/>`)],
  'stir-fried': ['#a6d8a8', () => flame(66, 200, .95) + flame(100, 202, 1.1) + flame(134, 200, .95) + `<path d="M150 108L198 86" stroke="#8a5628" stroke-width="13" stroke-linecap="round"/><path d="M20 98h140q-6 56-52 58H72Q26 154 20 98z" fill="${C.ink}"/><path d="M34 98q16-16 32-6q12-12 28-2q16-10 28 2q12-4 22 6z" fill="#ffd94a"/>${[[40, 60, C.red], [66, 34, '#7dbb3c'], [96, 56, '#ff8a4c'], [122, 26, C.red], [144, 58, '#7dbb3c'], [92, 16, C.gold]].map(([x, y, c], i) => `<path transform="translate(${x} ${y}) rotate(${i * 50})" d="M-11-6h22v12h-22z" fill="${c}"/>`).join('')}<path d="M28 78q-6-24 10-44M160 76q12-20 2-44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`],
  'deep-fried': ['#8fd3e8', () => flame(74, 202, .8) + flame(126, 202, .8) + `<path d="M6 106h28v15H6zM166 106h28v15h-28z" fill="#3b415c"/><path d="M26 92h148v58q0 16-16 16H42q-16 0-16-16z" fill="#56607f"/><ellipse cx="100" cy="92" rx="74" ry="28" fill="#7e889c"/><ellipse cx="100" cy="94" rx="64" ry="21" fill="#ffb01f"/>${[[74, 92, -62], [128, 90, -115]].map(([x, y, t]) => `<g transform="translate(${x} ${y}) rotate(${t})"><path d="M14 0h34" stroke="#fff3c4" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="-5" r="6" fill="#fff3c4"/><circle cx="50" cy="5" r="6" fill="#fff3c4"/><ellipse cx="4" cy="0" rx="22" ry="16" fill="#a4561a"/></g>`).join('')}<path d="M40 98q30 18 60 17t60-17q-14 17-60 17t-60-17z" fill="#ffb01f"/>${[[50, 92, 5], [100, 92, 8], [100, 108, 5], [84, 108, 4], [150, 92, 5], [116, 110, 5], [66, 106, 4], [138, 106, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe89a"/>`).join('')}<path d="M36 58l-9-13M100 60V42M164 58l9-13" stroke="#ff8a1c" stroke-width="7" stroke-linecap="round"/>`],
  'grilled': ['#ffe07a', () => `<path d="M60 48q-8-10 0-18t0-18M100 44q-8-10 0-18t0-18M140 48q-8-10 0-18t0-18" fill="none" stroke="#c9b98a" stroke-width="6" stroke-linecap="round"/><path d="M14 124h172l-16 50H30z" fill="#56607f"/><path d="M42 172l-8 28M158 172l8 28" stroke="#56607f" stroke-width="10"/>${[34, 62, 90, 118, 146, 170].map((x, i) => `<circle cx="${x}" cy="126" r="14" fill="${i % 2 ? '#ff5a1c' : '#d81e2c'}"/>`).join('')}<path d="M10 106h180" stroke="${C.ink}" stroke-width="6"/>${[44, 100, 156].map(x => `<path d="M${x} 52v88" stroke="#c98b4e" stroke-width="6" stroke-linecap="round"/><path d="M${x - 15} 60h30v20h-30zM${x - 15} 84h30v20h-30z" fill="#a4561a"/><path d="M${x - 10} 64l20 12M${x - 10} 88l20 12" stroke="#5a2f0f" stroke-width="5"/>`).join('')}`],
  'delicious': ['#f7a8bd', () => person('nok', { x: 92, y: 112, s: 1.15, pose: 'eat', mouth: 'yum' }) + thing('bowl', 96, 178, 1.3) + heart(166, 46, .75) + star(30, 40, 1) + star(172, 108, .7)],
  'food': ['#c98b4e', () => `${[[54, 54, 40], [146, 52, 38], [52, 148, 38], [148, 146, 42]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r - 9}" fill="#eef1f7"/>`).join('')}<path d="M34 54q4-20 22-20t20 20t-20 18t-22-18z" fill="#fff"/><circle cx="46" cy="50" r="6" fill="${C.red}"/><circle cx="62" cy="58" r="6" fill="#7dbb3c"/><circle cx="60" cy="42" r="5" fill="${C.gold}"/><circle cx="146" cy="52" r="27" fill="#e4521b"/><path d="M134 46q10-10 22 0M136 60q10 8 20 0" fill="none" stroke="#ffd94a" stroke-width="6" stroke-linecap="round"/><path d="M28 148q18-22 36-8l12-10v32l-12-8q-18 12-36-6z" fill="#5cb8e6"/><circle cx="38" cy="145" r="3" fill="${C.ink}"/><path d="M126 140q0-16 14-12q8-12 18 0q16 0 12 14q6 16-10 16q-10 10-20 0q-18 0-14-18z" fill="#7dbb3c"/><circle cx="140" cy="144" r="6" fill="${C.red}"/><circle cx="156" cy="150" r="6" fill="${C.gold}"/><circle cx="100" cy="100" r="17" fill="${C.ink}"/><circle cx="100" cy="100" r="11" fill="#ff8a1c"/>`],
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
const PLACES = { street, eatery, home, shop, road, market, lobby, station };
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
// A small shop: shelves full of things, a counter in front.
function shop(front, things = []) {
  const colours = [C.red, C.teal, C.gold, '#2b4aa0', '#7dbb3c', C.pink, '#ff8a1c'];
  const shelf = y => `<path d="M-2400 ${y}h5200v10h-5200z" fill="#a96f38"/>${Array.from({ length: 40 }, (_, i) => { const x = -560 + i * 38, h = 26 + (i * 7 + y) % 3 * 9; return `<rect x="${x}" y="${y - h}" width="${24 + (i + y) % 2 * 6}" height="${h}" fill="${colours[(i * 3 + y) % 7]}"/>`; }).join('')}`;
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#f6e4bd"/>${[72, 142, 212, 282].map(shelf).join('')}
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#157a6e"/><rect x="-2400" y="372" width="5200" height="28" fill="#4fa79a"/>${things.map(t => thing(...t)).join('')}</svg>`;
}
// Beside a road: houses, trees, a vehicle behind the people, a low wall in front.
function road(front, things = []) {
  const house = (x, w, h, c) => `<path d="M${x} ${250 - h}h${w}v${h}h-${w}z" fill="${c}"/>${Array.from({ length: (w / 34 | 0) * (h / 40 | 0) }, (_, i) => `<path d="M${x + 10 + (i % (w / 34 | 0)) * 34} ${262 - h + (i / (w / 34 | 0) | 0) * 40}h16v20h-16z" fill="#c4e7f1"/>`).join('')}`;
  const tree = x => `<path d="M${x - 5} 200h10v56h-10z" fill="#8a5628"/><circle cx="${x}" cy="186" r="34" fill="#4fa79a"/>`;
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#8fd3e8"/><circle cx="60" cy="56" r="28" fill="#fff3c4"/>
  ${house(-420, 140, 160, '#fff')}${house(-250, 110, 110, '#f7a8bd')}${house(-110, 110, 170, '#ffe07a')}${house(18, 104, 120, '#fff')}${house(150, 110, 190, '#f7a8bd')}${house(286, 104, 140, '#ffe07a')}${house(420, 140, 180, '#fff')}${house(590, 110, 120, '#f7a8bd')}${[-270, -130, 4, 138, 274, 406, 576].map(tree).join('')}
  <rect x="-2400" y="248" width="5200" height="200" fill="#9aa3b5"/><rect x="-2400" y="248" width="5200" height="12" fill="#e4e9f2"/>
  ${things.map(t => thing(...t)).join('')}${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#d9b48a"/><rect x="-2400" y="378" width="5200" height="16" fill="#f3dcbc"/></svg>`;
}
// A market stall with clothes: a striped roof, shirts on a rail, hats and shoes on the table in front.
function market(front, things = []) {
  const c = [[C.red, '#ae1420'], ['#157a6e', '#0e5c53'], ['#ffc629', '#d99e10'], ['#2450b8', '#193a8c'], ['#fff', '#d3d9e6'], ['#7dbb3c', '#5f9a26']];
  const row = (n, x0, step, f) => Array.from({ length: n }, (_, i) => f(x0 + i * step, i)).join('');
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#ffe9c2"/><rect x="-2400" y="250" width="5200" height="200" fill="#ecc98f"/>
  <path d="M-2400 84h5200v7h-5200z" fill="#8a5628"/>${row(24, -780, 82, (x, i) => `<path d="M${x} 90v12" stroke="#8a5628" stroke-width="4"/>` + at(x, 150, 1.02, tee(...c[i % 6])))}
  <path d="M-2400-300h5200V20h-5200z" fill="${C.red}"/>${awning(-1020, 14, 2440, C.red, 61)}
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#694190"/><rect x="-2400" y="376" width="5200" height="24" fill="#8557b0"/>${row(16, -760, 120, (x, i) => i % 2 ? thing('shoe', x + 20, 364, .62) : thing('hat', x, 362, .6))}${things.map(t => thing(...t)).join('')}</svg>`;
}
// A hotel reception: a board with keys, a clock, plants, a counter with a bell.
function lobby(front, things = []) {
  const keys = Array.from({ length: 12 }, (_, i) => { const x = 128 + (i % 4) * 48, y = 62 + (i / 4 | 0) * 46; return `<path d="M${x - 18} ${y - 18}h36v38h-36z" fill="#8a5628"/>${i % 5 === 3 ? '' : `<circle cx="${x}" cy="${y - 7}" r="6" fill="none" stroke="${C.gold}" stroke-width="4"/><path d="M${x} ${y - 1}v15M${x} ${y + 12}h6M${x} ${y + 6}h5" stroke="${C.gold}" stroke-width="4"/>`}`; }).join('');
  const plant = x => `<path d="M${x} 190q-34-26-30-66q22 14 28 46q-6-52 14-80q18 32 2 82q8-28 30-42q2 40-28 60z" fill="${C.teal}"/><path d="M${x - 24} 186h50l-8 60h-34z" fill="#e0a566"/>`;
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#f7dfc4"/><rect x="-2400" y="246" width="5200" height="200" fill="#e3bd92"/>
  <path d="M100 32h200v148H100z" fill="#a96f38"/>${keys}<circle cx="44" cy="70" r="28" fill="${C.ink}"/><circle cx="44" cy="70" r="22" fill="#fff"/><path d="M44 70V54M44 70l11 7" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
  ${[-330, -120, 356, 560, 760].map(plant).join('')}${[-240, 460, 660].map(x => `<path d="M${x} 50h84v70h-84z" fill="#a96f38"/><path d="M${x + 7} 57h70v56h-70z" fill="#8fd3e8"/><path d="M${x + 7} 95q30-24 70 0v18h-70z" fill="#7dbb3c"/>`).join('')}
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#8a5628"/><rect x="-2400" y="372" width="5200" height="28" fill="#c98b4e"/><path d="M30 368a22 20 0 0 1 44 0z" fill="${C.gold}"/><path d="M26 366h52v7H26z" fill="#8a5628"/><circle cx="52" cy="345" r="4" fill="#8a5628"/>${things.map(t => thing(...t)).join('')}</svg>`;
}
// A railway station: a train at the platform, a roof on posts, a clock, the ticket counter in front.
function station(front, things = []) {
  return `<svg class="street" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect x="-2400" y="-300" width="5200" height="740" fill="#8fd3e8"/><path d="M-2400 210Q-900 120 100 190T2800 170V300H-2400z" fill="#4fa79a"/>
  <path d="M-2400 128h5200v116h-5200z" fill="#d81e2c"/><path d="M-2400 196h5200v14h-5200z" fill="#fff"/>${Array.from({ length: 24 }, (_, i) => `<path d="M${-780 + i * 72} 144h50v38h-50z" fill="#c4e7f1"/>`).join('')}${[-352, 98, 548].map(x => `<path d="M${x} 128h12v116h-12z" fill="#ae1420"/>`).join('')}
  <rect x="-2400" y="244" width="5200" height="200" fill="#c9cfd8"/><rect x="-2400" y="244" width="5200" height="9" fill="${C.gold}"/>
  ${[-420, -180, 28, 360, 600, 840].map(x => `<path d="M${x} 40h12v214h-12z" fill="#56607f"/>`).join('')}<path d="M-2400-300h5200V44h-5200z" fill="#157a6e"/><path d="M-2400 36h5200v14h-5200z" fill="#0e5c53"/>
  <path d="M196 48h8v14h-8z" fill="${C.ink}"/><circle cx="200" cy="88" r="28" fill="${C.ink}"/><circle cx="200" cy="88" r="22" fill="#fff"/><path d="M200 88V73M200 88l-10 8" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
  ${front}
  <rect x="-2400" y="392" width="5200" height="60" fill="#1f3780"/><rect x="-2400" y="374" width="5200" height="26" fill="#2b4aa0"/>${things.map(t => thing(...t)).join('')}</svg>`;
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
