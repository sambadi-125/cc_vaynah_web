// Tiny drawing kit: turns centre lines with a varying width into filled SVG paths.
type Pt = [number, number];
const f = (n: number) => n.toFixed(2);

function brush(pts: Pt[], width: (t: number) => number) {
  const left: string[] = [], right: string[] = [];
  pts.forEach(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const w = width(i / (pts.length - 1)) / 2;
    const nx = (-(b[1] - a[1]) / len) * w, ny = ((b[0] - a[0]) / len) * w;
    left.push(`${f(x + nx)} ${f(y + ny)}`);
    right.unshift(`${f(x - nx)} ${f(y - ny)}`);
  });
  return `M${[...left, ...right].join("L")}Z`;
}

const bezier = (a: Pt, b: Pt, c: Pt, d: Pt, n = 18): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    const at = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    return [at(0), at(1)];
  });

export const circle = (x: number, y: number, r: number) =>
  `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;

/** Stroke that leaves a stem and rolls up into a spiral. Angles in degrees, dir 1 is clockwise on screen. */
export function volute(o: { from: Pt; c1: Pt; c2: Pt; center: Pt; r: number; start: number; turns: number; dir: 1 | -1; w: number }) {
  const [cx, cy] = o.center, n = 40;
  const spiral: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, a = (o.start * Math.PI) / 180 + o.dir * t * o.turns * 2 * Math.PI, r = o.r * (1 - 0.72 * t);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const end = spiral[n];
  const lead = bezier(o.from, o.c1, o.c2, spiral[0], 12).slice(0, -1);
  return brush([...lead, ...spiral], (t) => o.w * (1 - 0.55 * t)) + circle(end[0], end[1], o.w * 0.5);
}

/** Curved stroke that tapers to a point. */
export const hook = (a: Pt, b: Pt, c: Pt, d: Pt, w: number) => brush(bezier(a, b, c, d), (t) => w * (1 - t * t) + 0.3);

/** Upward opening crescent. */
export const crescent = (x: number, y: number, r: number, w: number) =>
  brush(Array.from({ length: 21 }, (_, i): Pt => {
    const a = ((-25 + i * 11.5) * Math.PI) / 180;
    return [x + r * Math.cos(a), y - r * 0.6 + r * Math.sin(a)];
  }), (t) => w * Math.sin(Math.PI * t) + 0.3);

export const bar = (x1: number, y1: number, x2: number, y2: number, w: number) => brush([[x1, y1], [x2, y2]], () => w);

/** Leaf shape from one point to another. */
export const drop = (x1: number, y1: number, x2: number, y2: number, w: number) =>
  brush(Array.from({ length: 13 }, (_, i): Pt => [x1 + ((x2 - x1) * i) / 12, y1 + ((y2 - y1) * i) / 12]), (t) => 2 * w * Math.sin(Math.PI * Math.pow(t, 0.8)) + 0.2);

/** Clover: pointed top leaf, two round side leaves, small foot. Grows upward from (x, y). */
export const trefoil = (x: number, y: number, s: number) =>
  drop(x, y - s * 0.4, x, y - s * 2, s * 0.44) + circle(x - s * 0.72, y - s * 0.62, s * 0.46) + circle(x + s * 0.72, y - s * 0.62, s * 0.46) +
  circle(x, y - s * 0.6, s * 0.34) + bar(x, y - s * 0.5, x, y + s * 0.2, s * 0.3) + bar(x - s * 0.4, y + s * 0.2, x + s * 0.4, y + s * 0.2, s * 0.22);

/** Eight pointed star around the origin. */
export const STAR = (r: number) =>
  `M${Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8, q = i % 2 ? r * 0.55 : r;
    return `${f(q * Math.sin(a))} ${f(-q * Math.cos(a))}`;
  }).join("L")}Z`;
