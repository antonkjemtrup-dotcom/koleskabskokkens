import { memo, type ReactNode } from 'react';
import type { Recipe, Vessel } from '../data/types';

/*
 * Appens ansigt: hver ret tegnes af kode ud fra fad, form og fire egne farver.
 * Ingen billedfiler. Samme opskrift giver altid samme tegning.
 */

type Rng = (min: number, max: number) => number;

const seeded = (text: string): Rng => {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (min, max) => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return min + ((h >>> 0) / 4294967296) * (max - min);
  };
};

const times = <T,>(n: number, f: (n: number) => T): T[] => Array.from({ length: n }, (_, x) => f(x));
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Punkter fordelt jævnt i en ellipse (solsikkemønster med lidt uro). */
const spread = (n: number, rx: number, ry: number, rnd: Rng) => times(n, (k) => {
  const d = Math.sqrt((k + 0.5) / n);
  const a = k * 2.4 + rnd(-0.3, 0.3);
  return { x: r1(50 + Math.cos(a) * d * rx), y: r1(50 + Math.sin(a) * d * ry), turn: Math.round(rnd(0, 180)) };
});

const Leaf = ({ x, y, turn, fill, size = 1 }: { x: number; y: number; turn: number; fill: string; size?: number }) => (
  <path transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} d="M-5 0Q0 -4.5 5 0Q0 4.5 -5 0Z" fill={fill} />
);

interface FoodProps { base: string; a: string; b: string; rx: number; ry: number; rnd: Rng }

const FOOD: Record<Recipe['art']['food'], (p: FoodProps) => ReactNode> = {
  pasta: ({ base, a, b, rx, ry, rnd }) => (
    <>
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={base} />
      {times(7, (k) => {
        const s = 1 - k * 0.12;
        const [w, h] = [r1(rx * s * 0.92), r1(ry * s * 0.88)];
        return (
          <ellipse key={k} cx={50} cy={50} rx={w} ry={h} fill="none" stroke={k % 2 ? '#fff' : '#000'} strokeOpacity={k % 2 ? 0.45 : 0.12}
            strokeWidth="2" strokeDasharray={`${r1(rnd(16, 30))} ${r1(rnd(3, 9))}`} transform={`rotate(${Math.round(rnd(-40, 40))} 50 50)`} />
        );
      })}
      {spread(7, rx * 0.72, ry * 0.7, rnd).map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={r1(rnd(2.6, 4.4))} fill={a} />)}
      {spread(5, rx * 0.6, ry * 0.6, rnd).map((p, k) => <Leaf key={k} {...p} x={101 - p.x} fill={b} size={0.9} />)}
    </>
  ),
  ris: ({ base, a, b, rx, ry, rnd }) => (
    <>
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={base} />
      {spread(46, rx * 0.93, ry * 0.92, rnd).map((p, k) => (
        <ellipse key={k} cx={p.x} cy={p.y} rx="2.3" ry="1" fill="#fff" opacity=".75" transform={`rotate(${p.turn} ${p.x} ${p.y})`} />
      ))}
      {spread(9, rx * 0.75, ry * 0.75, rnd).map((p, k) => (
        k % 3 ? <circle key={k} cx={p.x} cy={p.y} r={r1(rnd(2.6, 4.2))} fill={a} /> : <Leaf key={k} {...p} fill={b} size={1.1} />
      ))}
    </>
  ),
  suppe: ({ base, a, b, rx, ry, rnd }) => (
    <>
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={base} />
      <path d={`M${50 - rx * 0.55} 53q8 -15 ${r1(rx * 0.6)} -5t${r1(rx * 0.52)} -6`} fill="none" stroke={a} strokeWidth="4.5" strokeLinecap="round" />
      <path d={`M${50 - rx * 0.35} 62q9 -8 ${r1(rx * 0.45)} -2t${r1(rx * 0.35)} -5`} fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" opacity=".7" />
      {spread(6, rx * 0.7, ry * 0.7, rnd).map((p, k) => <Leaf key={k} {...p} fill={b} size={r1(rnd(0.7, 1.15))} />)}
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="2" />
    </>
  ),
  stykker: ({ base, a, b, rx, ry, rnd }) => (
    <>
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={b} opacity=".28" />
      {spread(13, rx * 0.8, ry * 0.8, rnd).map((p, k) => {
        const s = r1(rnd(7.5, 10.5));
        return (
          <g key={k} transform={`translate(${p.x} ${p.y}) rotate(${p.turn})`}>
            <rect x={-s / 2} y={-s / 2.6} width={s} height={r1(s / 1.3)} rx="3" fill={[base, a, base, b][k % 4]} />
            <rect x={-s / 2 + 1.5} y={-s / 2.6 + 1.2} width={r1(s * 0.45)} height="1.6" rx=".8" fill="#fff" opacity=".4" />
          </g>
        );
      })}
    </>
  ),
  skiver: ({ base, a, b, rx, ry, rnd }) => times(3, (k) => {
    const w = r1(rx * 0.86);
    const h = r1(ry * 1.45);
    return (
      <g key={k} transform={`translate(${r1(50 + (k - 1) * rx * 0.62)} 50) rotate(${Math.round(rnd(-9, 9))})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="5" fill={base} stroke="#000" strokeOpacity=".12" />
        <rect x={-w / 2 + 2.5} y={-h / 2 + 3} width={w - 5} height={h - 6} rx="4" fill={a} />
        {times(3, (n) => <Leaf key={n} x={r1(rnd(-w / 5, w / 5))} y={r1((n - 1) * h * 0.26)} turn={Math.round(rnd(0, 180))} fill={b} size={0.8} />)}
      </g>
    );
  }),
  rund: ({ base, a, b, rx, ry, rnd }) => (
    <>
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={base} />
      <ellipse cx="50" cy="50" rx={rx - 2} ry={ry - 2} fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" />
      {times(4, (k) => {
        const t = k * 1.571 + rnd(0.4, 0.9);
        const [x, y] = [r1(50 + Math.cos(t) * rx * 0.5), r1(50 + Math.sin(t) * ry * 0.5)];
        return <g key={k}><circle cx={x} cy={y} r="6.6" fill={a} /><circle cx={x - 2} cy={y - 2} r="1.7" fill="#fff" opacity=".6" /></g>;
      })}
      {spread(8, rx * 0.85, ry * 0.85, rnd).map((p, k) => <Leaf key={k} {...p} fill={b} size={0.8} />)}
    </>
  ),
  rulle: ({ base, a, b, rx, ry, rnd }) => times(3, (k) => (
    <g key={k} transform={`translate(50 ${r1(50 + (k - 1) * ry * 0.64)}) rotate(${Math.round(rnd(-7, 3))})`}>
      <rect x={-rx * 0.88} y="-6.5" width={rx * 1.76} height="13" rx="6.5" fill={base} stroke="#000" strokeOpacity=".12" />
      {times(4, (n) => <path key={n} d={`M${r1(-rx * 0.55 + n * rx * 0.34)} -5.5l4 11`} stroke={a} strokeWidth="2.6" strokeLinecap="round" opacity=".75" />)}
      <circle cx={r1(rx * 0.8)} cy="0" r="5" fill={b} /><circle cx={r1(rx * 0.8)} cy="0" r="2.2" fill={a} />
    </g>
  )),
  drys: ({ base, a, b, rx, ry, rnd }) => (
    <>
      <ellipse cx="50" cy="50" rx={rx} ry={ry} fill={base} />
      {spread(30, rx * 0.9, ry * 0.9, rnd).map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={r1(rnd(1.6, 3.4))} fill={[a, b, a][k % 3]} opacity={k % 4 ? 1 : 0.7} />)}
    </>
  ),
};

/** [tegning af fadet, plads til maden] */
const VESSEL: Record<Vessel, { draw: ReactNode; rx: number; ry: number }> = {
  tallerken: {
    rx: 25, ry: 25,
    draw: <><circle cx="50" cy="50" r="37" fill="#fff" /><circle cx="50" cy="50" r="28.5" fill="none" stroke="#2b2d42" strokeOpacity=".1" strokeWidth="1.4" /></>,
  },
  skål: {
    rx: 28, ry: 28,
    draw: <><circle cx="50" cy="50" r="35" fill="#fff" /><circle cx="50" cy="50" r="30.5" fill="#2b2d42" opacity=".13" /></>,
  },
  pande: {
    rx: 27, ry: 27,
    draw: (
      <>
        <path d="M71 71L95 95" stroke="#2b2d42" strokeWidth="9" strokeLinecap="round" />
        <circle cx="50" cy="50" r="34" fill="#2b2d42" /><circle cx="50" cy="50" r="30" fill="#43465e" />
      </>
    ),
  },
  bræt: {
    rx: 29, ry: 21,
    draw: (
      <>
        <rect x="11" y="22" width="78" height="56" rx="9" fill="#d8ac7b" />
        <path d="M18 34h52M24 66h58M16 50h30" stroke="#9a6a3c" strokeOpacity=".28" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="82.500" cy="29" r="2.6" fill="#9a6a3c" opacity=".55" />
      </>
    ),
  },
  fad: {
    rx: 31, ry: 21,
    draw: (
      <>
        <rect x="5" y="41" width="90" height="18" rx="8" fill="#fff" />
        <rect x="11" y="21" width="78" height="58" rx="14" fill="#fff" /><rect x="16" y="26" width="68" height="48" rx="10" fill="#2b2d42" opacity=".1" />
      </>
    ),
  },
};

export const PlateArt = memo(({ recipe, wide }: { recipe: Recipe; wide?: boolean }) => {
  const { vessel, food, colors: [bg, base, a, b] } = recipe.art;
  const { draw, rx, ry } = VESSEL[vessel];
  return (
    <svg className="plate" viewBox={wide ? '0 10 100 80' : '0 0 100 100'} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-100" y="-50" width="300" height="200" fill={bg} />
      <ellipse cx="53" cy="56" rx={vessel === 'bræt' || vessel === 'fad' ? 40 : 37} ry={vessel === 'bræt' || vessel === 'fad' ? 29 : 37} fill="#2b2d42" opacity=".1" />
      {draw}
      {FOOD[food]({ base, a, b, rx, ry, rnd: seeded(recipe.id) })}
    </svg>
  );
});
