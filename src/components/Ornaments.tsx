/* Vector ornaments drawn for this site: tapered scrolls, clovers, crescents and a star. */
import { bar, crescent, drop, hook, STAR, trefoil, volute } from "@/lib/brush";

/** Large upright motif. One quarter is drawn and mirrored. */
const QUARTER = [
  hook([0, -52], [8, -86], [58, -92], [50, -40], 7.5),
  volute({ from: [0, -44], c1: [10, -60], c2: [20, -36], center: [33, -47], r: 11, start: 90, turns: 1.35, dir: -1, w: 5 }),
  volute({ from: [42, 0], c1: [40, -3], c2: [36, -5], center: [27, -18], r: 13.5, start: 80, turns: 1.55, dir: 1, w: 5 }),
  hook([0, -34], [3, -30], [15, -32], [18, -21], 6),
].join("");
const AXES = bar(0, -88, 0, 88, 4.4) + bar(-50, 0, 50, 0, 3.4);
const TIP = crescent(0, -91, 11, 5) + drop(0, -86, 0, -106, 4.6);
const SIDE_TIP = crescent(0, -47, 7, 3.4) + drop(0, -44, 0, -58, 3.2);

export function Medallion({ className = "" }: { className?: string }) {
  return (
    <svg className={`medallion ${className}`} viewBox="-62 -108 124 216" fill="currentColor" aria-hidden="true">
      <path d={AXES} /><path d={STAR(12)} />
      {["1 1", "-1 1", "1 -1", "-1 -1"].map((s) => <path key={s} d={QUARTER} transform={`scale(${s})`} />)}
      <path d={TIP} /><path d={TIP} transform="scale(1 -1)" />
      <path d={SIDE_TIP} transform="rotate(90)" /><path d={SIDE_TIP} transform="rotate(-90)" />
    </svg>
  );
}

/** Paired scrolls with a clover: beside headings, and the repeat in the first part of the footer band. */
const PAIR = volute({ from: [2, 0], c1: [8, -1], c2: [11, -8], center: [24, -15], r: 12.5, start: 180, turns: 1.5, dir: 1, w: 4.2 });
const CLOVER = bar(0, 0, 0, -20, 2.6) + trefoil(0, -19, 7);

export function Flourish({ size = 62 }: { size?: number }) {
  return (
    <svg className="flourish" width={size} height={size * 0.6} viewBox="-42 -38 84 50" fill="currentColor" aria-hidden="true">
      <path d={PAIR} /><path d={PAIR} transform="scale(-1 1)" />
      <path d={CLOVER} transform="translate(0 -4) scale(1.1)" />
      <path d={bar(-38, 4, 38, 4, 2.6) + drop(-36, 4, -42, 4, 2.4) + drop(36, 4, 42, 4, 2.4)} />
      <path d={STAR(5)} transform="translate(0 4)" />
    </svg>
  );
}

/** Row of small clovers, a quiet divider. */
export function CloverRow() {
  return (
    <svg className="clover-row" viewBox="0 0 220 20" fill="currentColor" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={i === 3 ? STAR(8) : trefoil(0, 4, 6.5)} transform={`translate(${20 + i * 30} 10)`} />
      ))}
    </svg>
  );
}

/** Vertical border at the left page edge: a waving stem with a clover in every bend. */
export function SideBorder() {
  let wave = "";
  for (let i = 0; i <= 32; i++) wave += `${i ? "L" : "M"}${(20 + 12 * Math.sin((i / 32) * 2 * Math.PI)).toFixed(1)} ${(i * 2.5).toFixed(1)}`;
  return (
    <svg className="side-border" aria-hidden="true">
      <defs>
        <pattern id="side" width="40" height="80" patternUnits="userSpaceOnUse">
          <path d={wave} fill="none" stroke="currentColor" strokeWidth="4" />
          <g fill="currentColor">
            <path d={trefoil(0, 0, 8)} transform="translate(20 20) rotate(-90)" />
            <path d={trefoil(0, 0, 8)} transform="translate(20 60) rotate(90)" />
            <path d="M20 -7L25 0L20 7L15 0ZM20 33L25 40L20 47L15 40ZM20 73L25 80L20 87L15 80Z" />
          </g>
        </pattern>
      </defs>
      <rect width="40" height="100%" fill="url(#side)" />
    </svg>
  );
}

/**
 * Footer band, one continuous line in three parts:
 * 1. a straight stem carrying traditional paired scrolls, clovers and stars
 * 2. the stem starts to wave and becomes a vine with curls and leaves
 * 3. two more threads join, and the braid is dyed black, yellow and red
 */
const P = 96; // period of every part
const MID = 42;
const threads = ["black", "yellow", "red"] as const;
const ramp = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function WovenBand() {
  return (
    <>
      <Band id="wide" motifs={6} vine={5} braid={9} />
      <Band id="narrow" motifs={3} vine={2} braid={5} />
    </>
  );
}

function Band({ id, motifs, vine, braid }: { id: string; motifs: number; vine: number; braid: number }) {
  const N = motifs + vine + braid;
  const W = P * N;
  const v0 = motifs * P; // vine starts
  const b0 = (motifs + vine) * P; // braid starts
  const pct = (x: number) => (x / W).toFixed(4);

  const path = (k: number, from: number, to: number) => {
    let d = "";
    for (let i = 0; i <= 10; i++) {
      const x = from + ((to - from) * i) / 10;
      const y = MID + 15 * ramp(v0 - P * 0.25, v0 + P * 0.5, x) * Math.sin((2 * Math.PI * x) / P + (k * 2 * Math.PI) / 3);
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(2)}`;
    }
    return d;
  };

  const step = P / 6; // exactly one crossing per cell
  const cells = Array.from({ length: (N - motifs - vine + 1) * 6 }, (_, i) => {
    const c = i + (motifs + vine - 1) * 6;
    const mid = (c + 0.5) * step;
    const order = threads
      .map((name, k) => ({ name, k, slope: Math.cos((2 * Math.PI * mid) / P + (k * 2 * Math.PI) / 3) }))
      .sort((a, b) => (c % 2 ? a.slope - b.slope : b.slope - a.slope)); // alternate over and under
    return { mid, order };
  });
  const curls = Array.from({ length: vine * 2 - 2 }, (_, i) => ({ x: v0 + P * 0.75 + (i * P) / 2, up: i % 2 === 1 }));

  return (
    <svg className={`woven ${id}`} viewBox={`0 0 ${W} 84`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        {threads.map((t, k) => (
          <linearGradient key={t} id={`${id}-${t}`} gradientUnits="userSpaceOnUse" x1="0" x2={W} y1="0" y2="0">
            {k > 0 && <stop offset={pct(b0 - P * 0.4)} className="dye-gold" stopOpacity="0" />}
            <stop offset={pct(b0)} className="dye-gold" />
            <stop offset={pct(b0 + (W - b0) * 0.5)} className={`dye-${t}`} />
          </linearGradient>
        ))}
        <linearGradient id={`${id}-gap`} gradientUnits="userSpaceOnUse" x1="0" x2={W} y1="0" y2="0">
          <stop offset={pct(b0 - P * 0.4)} className="dye-paper" stopOpacity="0" /><stop offset={pct(b0)} className="dye-paper" />
        </linearGradient>
      </defs>
      <path d={path(0, 0, v0 - P / 2)} className="thread gold" />
      {Array.from({ length: (vine + 1) * 4 }, (_, i) => v0 - P / 2 + (i * P) / 4)
        .filter((x) => x < b0 - P)
        .map((x) => <path key={x} d={path(0, x - 0.4, x + P / 4 + 0.4)} className="thread gold" />)}
      {Array.from({ length: motifs }, (_, i) => (
        <g key={i} transform={`translate(${(i + 0.5) * P} ${MID})`} className="motif">
          {["1 1", "-1 1", "1 -1", "-1 -1"].map((s) => <path key={s} d={PAIR} transform={`scale(${s})`} />)}
          <path d={CLOVER} /><path d={CLOVER} transform="scale(1 -1)" />
          <path d={STAR(9)} />
          {i > 0 && <path d={trefoil(0, -3, 6.5)} transform={`translate(${-P / 2} 0)`} />}
          {i > 0 && <path d={trefoil(0, -3, 6.5)} transform={`translate(${-P / 2} 0) scale(1 -1)`} />}
        </g>
      ))}
      {curls.map(({ x, up }) => (
        <g key={x} transform={`translate(${x} ${up ? MID - 6 : MID + 6}) rotate(${up ? 0 : 180})`} className="curl">
          <path d="M-22 7C-24 -17 15 -20 15 -1C15 11 -5 11 -5 0C-5 -6 4 -7 5 -1" />
          <path d="M16 -15C20 -21 27 -21 32 -17C27 -10 20 -10 16 -15Z" className="leaf" />
        </g>
      ))}
      {cells.map(({ mid, order }) => (
        <g key={mid}>
          {order.map(({ name, k }) => {
            const d = path(k, mid - step / 2 - 0.4, mid + step / 2 + 0.4);
            return (
              <g key={name}>
                <path d={d} className="thread-gap" stroke={`url(#${id}-gap)`} />
                <path d={d} className="thread" stroke={`url(#${id}-${name})`} />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

/** Draped ribbon on the left of the green banner. */
export function Drape() {
  return (
    <svg className="drape" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">
      <path className="f-red" d="M0 0H92C40 62 92 128 30 200H0Z" />
      <path className="f-yellow" d="M0 0H66C22 62 68 128 19 200H0Z" />
      <path className="f-black" d="M0 0H40C6 62 44 128 8 200H0Z" />
      <path className="drape-edge" d="M92 0C40 62 92 128 30 200" />
    </svg>
  );
}

/** Hero ribbon: the Belgian colours taper into one gold thread under the photo. Coordinates follow the mockup. */
export function HeroRibbon() {
  return (
    <svg className="hero-ribbon" viewBox="0 88 836 424" preserveAspectRatio="none" aria-hidden="true">
      <path className="f-black" d="M0 433C70 440 140 466 262 484C150 470 60 452 0 459Z" />
      <path className="f-yellow" d="M0 458C60 451 150 469 262 484C150 473 70 468 0 486Z" />
      <path className="f-red" d="M0 485C70 467 150 472 262 484C150 474 70 478 0 506Z" />
      <path className="hero-thread" d="M225 479.500C310 490 370 494 440 494C560 494 700 455 836 388" />
      <path className="hero-thread faint" d="M440 496C570 500 710 470 836 412" />
    </svg>
  );
}
