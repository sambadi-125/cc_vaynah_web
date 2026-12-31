/* All ornaments are vector, drawn from one motif: a running scroll with a leaf in each curl. */

const petal = "M0 -6C-9 -16 -8 -27 0 -38C8 -27 9 -16 0 -6Z";
const curl = "M4 -10C16 -14 25 -22 20 -30C16 -35 9 -30 13 -25";

/** Eight-fold gold rosette, used on the banner. */
export function Rosette({ size = 96 }: { size?: number }) {
  return (
    <svg className="rosette" width={size} height={size} viewBox="-50 -50 100 100" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      {[0, 90, 180, 270].map((r) => (
        <g key={r} transform={`rotate(${r})`}>
          <path d={petal} /><path d="M0 -14V-26" />
          <path d={curl} /><path d={curl} transform="scale(-1 1)" />
          <path d="M-5 -41Q0 -44 0 -49Q0 -44 5 -41" />
        </g>
      ))}
      <circle r="3.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Small wide flourish that sits beside headings. */
export function Flourish({ size = 58 }: { size?: number }) {
  return (
    <svg className="flourish" width={size} height={size * 0.62} viewBox="-50 -31 100 62" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M0 -4C-9 -12 -8 -20 0 -28C8 -20 9 -12 0 -4ZM0 4C-9 12 -8 20 0 28C8 20 9 12 0 4Z" />
      {[1, -1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d="M5 0C14 -13 28 -13 46 0C28 13 14 13 5 0Z" /><path d="M16 0H29" />
          <path d="M9 -10C15 -21 25 -20 23 -13M9 10C15 21 25 20 23 13" />
        </g>
      ))}
    </svg>
  );
}

/** One period (80 x 40) of the running scroll. */
function ScrollUnit() {
  return (
    <>
      <path d="M0 20C10 4 30 4 40 20S70 36 80 20" />
      <path d="M8 11C16 14 28 16 27 24C26 31 15 30 17 23" />
      <path d="M48 29C56 26 68 24 67 16C66 9 55 10 57 17" />
      <path d="M33 11C37 5 43 5 47 8C43 13 38 14 33 11ZM73 29C77 35 83 35 87 32C83 27 78 26 73 29ZM-7 29C-3 35 3 35 7 32C3 27 -2 26 -7 29Z" fill="currentColor" stroke="none" />
    </>
  );
}

/** Faded vertical border at the left page edge. */
export function SideBorder() {
  return (
    <svg className="side-border" aria-hidden="true">
      <defs>
        <pattern id="side" width="40" height="80" patternUnits="userSpaceOnUse">
          <g transform="translate(40 0) rotate(90)" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round"><ScrollUnit /></g>
          <path d="M1 0V80M39 0V80" stroke="currentColor" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="40" height="100%" fill="url(#side)" />
    </svg>
  );
}

/** Large lace scroll for photo corners. */
export function CornerLace() {
  return (
    <svg className="corner-lace" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
      <path d="M20 0C30 45 80 30 90 62S150 90 150 130S185 165 200 160" />
      <path d="M60 0C52 26 84 34 92 14M110 0C104 40 150 40 146 12M200 60C160 50 150 100 184 104C204 104 200 80 186 84M200 128C176 122 168 148 188 152M100 66C128 74 140 50 122 44" />
    </svg>
  );
}

/**
 * Footer band. On the left it is a gold running scroll. Towards the middle the
 * curls die away, two more threads join the stem, and the three are braided and
 * gradually dyed black, yellow and red: the Belgian colours grow out of the
 * ornament instead of being pasted next to it.
 */
const P = 96; // period of scroll and braid
const threads = ["black", "yellow", "red"] as const;

function threadPath(k: number, from: number, to: number) {
  let d = "";
  for (let i = 0; i <= 10; i++) {
    const x = from + ((to - from) * i) / 10;
    const y = 30 + 15 * Math.sin((2 * Math.PI * x) / P + (k * 2 * Math.PI) / 3);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(2)}`;
  }
  return d;
}

export function WovenBand() {
  return (
    <>
      <Band id="wide" periods={20} />
      <Band id="narrow" periods={9} />
    </>
  );
}

function Band({ id, periods: N }: { id: string; periods: number }) {
  const W = P * N;
  const step = P / 6; // exactly one crossing per cell
  const cells = Array.from({ length: N * 6 }, (_, c) => {
    const mid = (c + 0.5) * step;
    const order = threads
      .map((name, k) => ({ name, k, slope: Math.cos((2 * Math.PI * mid) / P + (k * 2 * Math.PI) / 3) }))
      .sort((a, b) => (c % 2 ? a.slope - b.slope : b.slope - a.slope)); // alternate over and under
    return { mid, order };
  });
  const curls = Array.from({ length: N * 2 }, (_, i) => {
    const x = P / 4 + (i * P) / 2;
    const scale = Math.min(1, Math.max(0, (0.43 - x / W) / 0.1));
    return { x, scale, up: i % 2 === 0 };
  }).filter((c) => c.scale > 0.15);

  return (
    <svg className={`woven ${id}`} viewBox={`0 0 ${W} 60`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        {threads.map((t, k) => (
          <linearGradient key={t} id={`${id}-${t}`} gradientUnits="userSpaceOnUse" x1="0" x2={W} y1="0" y2="0">
            {k > 0 && <stop offset="0.39" className="dye-gold" stopOpacity="0" />}
            <stop offset="0.45" className="dye-gold" />
            <stop offset="0.72" className={`dye-${t}`} />
          </linearGradient>
        ))}
        <linearGradient id={`${id}-gap`} gradientUnits="userSpaceOnUse" x1="0" x2={W} y1="0" y2="0">
          <stop offset="0.39" className="dye-paper" stopOpacity="0" /><stop offset="0.45" className="dye-paper" />
        </linearGradient>
      </defs>
      {curls.map(({ x, scale, up }) => (
        <g key={x} transform={`translate(${x} ${up ? 24 : 36}) rotate(${up ? 0 : 180}) scale(${scale.toFixed(2)})`} className="curl">
          <path d="M-22 7C-24 -17 15 -20 15 -1C15 11 -5 11 -5 0C-5 -6 4 -7 5 -1" />
          <path d="M16 -15C20 -21 27 -21 32 -17C27 -10 20 -10 16 -15Z" className="leaf" />
        </g>
      ))}
      {cells.map(({ mid, order }) => (
        <g key={mid}>
          {order.map(({ name, k }) => {
            const d = threadPath(k, mid - step / 2 - 0.4, mid + step / 2 + 0.4);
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
