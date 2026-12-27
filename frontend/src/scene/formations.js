// Every shape the 4,096 blocks can take.
//
// A formation is a Float32Array of [x, y, z, order] per block. `order` (0 to 1)
// is when that block leaves for the next formation: 0 goes first, 1 goes last.
// Block 0 is always the orange one.

export const COUNT = 4096; // 64 x 64 = 16 x 16 x 16

function mulberry(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry(98);
const FIRST_TO_LAST = (i) => i / (COUNT - 1);
const LAST_TO_FIRST = (i) => 1 - i / (COUNT - 1);

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Move the slot that best matches `score` to index 0, where the orange block lives. */
function giveToOrange(slots, score) {
  let best = 0;
  for (let i = 1; i < slots.length; i++) if (score(slots[i]) > score(slots[best])) best = i;
  [slots[0], slots[best]] = [slots[best], slots[0]];
  return slots;
}

function pack(slots, order) {
  const out = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    const slot = slots[i];
    out[i * 4] = slot[0];
    out[i * 4 + 1] = slot[1];
    out[i * 4 + 2] = slot[2];
    out[i * 4 + 3] = order(i, slot);
  }
  return out;
}

/** Fill a box of blocks standing on the floor, centred on (cx, cz). */
function box(slots, cx, cz, w, d, h) {
  for (let y = 0; y < h; y++)
    for (let z = 0; z < d; z++)
      for (let x = 0; x < w; x++) slots.push([cx + x - (w - 1) / 2, y + 0.5, cz + z - (d - 1) / 2]);
}

const byHeight = (a, b) => a[1] - b[1];

function lake() {
  const gap = 1.34;
  const slots = [];
  for (let z = 0; z < 64; z++) for (let x = 0; x < 64; x++) slots.push([(x - 31.5) * gap, 0, (z - 31.5) * gap]);
  shuffle(slots);
  giveToOrange(slots, ([x, , z]) => -Math.hypot(x - 9, z - 17));
  const [ox, , oz] = slots[0];
  return pack(slots, (i, [x, , z]) =>
    i === 0 ? 1 : Math.min(0.99, 0.75 * (1 - Math.min(1, Math.hypot(x - ox, z - oz) / 70)) + 0.24 * rand()),
  );
}

// Mixed stock: everything in one mound on the floor.
function mound() {
  const slots = [];
  while (slots.length < COUNT) {
    const x = (rand() * 2 - 1) * 20;
    const z = (rand() * 2 - 1) * 20;
    const y = rand() * 14;
    if (Math.hypot(x, z) < 20 * (1 - y / 14)) slots.push([x, y + 0.6, z]);
  }
  slots.sort(byHeight);
  slots[0] = [3, 1.2, 21];
  return pack(slots, LAST_TO_FIRST);
}

// Five legal entities, laid out like the five on a die. Each gets 13 x 9 x 7 = 819
// blocks, and 5 x 819 is 4,095, which leaves exactly one: the orange one.
function entities() {
  const slots = [];
  for (const [x, z] of [[-16, -12], [16, -12], [0, 0], [-16, 12], [16, 12]]) box(slots, x, z, 13, 9, 7);
  shuffle(slots).sort((a, b) => byHeight(b, a));
  return pack([[0, 8.6, 0], ...slots], FIRST_TO_LAST);
}

// Unsorted leads: a loose ball with nothing lined up.
function heap() {
  const slots = [];
  for (let i = 0; i < COUNT; i++) {
    const r = 12.5 * Math.cbrt(rand());
    const u = rand() * 2 - 1;
    const a = rand() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    slots.push([-15 + r * s * Math.cos(a), 13.5 + r * u, r * s * Math.sin(a)]);
  }
  slots[0] = [-11, 17, 12];
  return pack(slots, LAST_TO_FIRST);
}

// Three owners, one tower each. 64 layers of 64.
function towers() {
  const slots = [];
  box(slots, 12, -13, 8, 8, 21);
  box(slots, 12, 0, 8, 8, 22);
  box(slots, 12, 13, 8, 8, 21);
  slots.sort((a, b) => byHeight(b, a));
  giveToOrange(slots, ([x, y, z]) => y * 100 + x * 0.1 + (Math.abs(z) < 5 ? z : 0));
  return pack(slots, FIRST_TO_LAST);
}

// The same 16 x 16 x 16 cube in two places. It empties top down and refills bottom up.
function cube(cx, upsideDown) {
  const slots = [];
  box(slots, cx, 0, 16, 16, 16);
  const layers = [];
  for (let y = 0; y < 16; y++) layers.push(shuffle(slots.slice(y * 256, (y + 1) * 256)));
  const corner = ([x, , z]) => x + z;
  giveToOrange(layers[upsideDown ? 15 : 0], corner);
  const ordered = (upsideDown ? layers.reverse() : layers).flat();
  return pack(ordered, upsideDown ? FIRST_TO_LAST : LAST_TO_FIRST);
}

// A dashboard: 24 bars, 256 layers of 16 shared between them.
function bars() {
  const heights = [];
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 8; col++)
      heights.push(3 + col * 1.35 + (2 - row) * 2.2 + Math.sin(col * 2.1 + row * 1.7) * 2.6);
  const scale = 256 / heights.reduce((a, b) => a + b);
  const whole = heights.map((h) => Math.max(1, Math.floor(h * scale)));
  let spare = 256 - whole.reduce((a, b) => a + b);
  for (let i = 0; spare > 0; i = (i + 5) % 24, spare--) whole[i]++;
  const slots = [];
  whole.forEach((h, i) => box(slots, ((i % 8) - 3.5) * 5.4, (Math.floor(i / 8) - 1) * 5.8, 4, 4, h));
  slots.sort(byHeight);
  giveToOrange(slots, ([x, y, z]) => y * 100 + x + z);
  return pack(slots, () => rand());
}

// Two systems, connected: a pair of linked rings carved out of a block grid.
function links() {
  const R = 10.5;
  const ring = (cx, upright) => {
    const found = [];
    for (let x = -16; x <= 16; x++)
      for (let y = -16; y <= 16; y++)
        for (let z = -16; z <= 16; z++) {
          const [a, b] = upright ? [y, z] : [z, y];
          const d = Math.hypot(Math.hypot(x, a) - R, b);
          if (d < 5) found.push([d + rand() * 0.01, x + cx, y, z]);
        }
    return found.sort((p, q) => p[0] - q[0]).slice(0, COUNT / 2).map(([, ...p]) => p);
  };
  const slots = shuffle([...ring(-6, true), ...ring(6, false)]).map(([x, y, z]) => [x, y + 15, z]);
  giveToOrange(slots, ([x, y, z]) => y + z * 3 - Math.abs(x + 1));
  return pack(slots, (i) => (i ? rand() * 0.98 : 1));
}

// Three jobs, three steps. 5 + 11 + 16 layers of 128 is exactly 4,096.
const STEPS = [
  [-8, 5],
  [0, 11],
  [8, 16],
];
function steps() {
  const slots = [];
  for (const [x, h] of STEPS) box(slots, x, 0, 8, 16, h);
  slots.sort(byHeight);
  return slots;
}

export function buildFormations() {
  const stairs = steps();
  const standOn = ([x, h]) => {
    const out = pack(stairs, FIRST_TO_LAST);
    out.set([x, h + 1.4, 5.5, 0], 0);
    return out;
  };
  return [lake(), mound(), entities(), heap(), towers(), cube(-11.5, false), cube(11.5, true), bars(), links(), ...STEPS.map(standOn)];
}

export function buildSeeds() {
  const out = new Float32Array(COUNT * 4);
  for (let i = 0; i < out.length; i++) out[i] = rand();
  return out;
}
