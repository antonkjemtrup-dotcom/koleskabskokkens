import type { Recipe } from '../data/types';

/** Farverig tallerken tegnet af kode. Samme opskrift giver altid samme tegning. */
export const PlateArt = ({ recipe, wide }: { recipe: Recipe; wide?: boolean }) => {
  const [bg, base, a, b] = recipe.art.colors;
  let s = recipe.id.length * 7;
  const dots = Array.from({ length: 9 }, (_, n) => {
    s = (s * 37 + 11) % 101;
    const ang = n * 0.7 + s / 30;
    const rad = 8 + (s % 14);
    return <circle key={n} cx={50 + Math.cos(ang) * rad} cy={50 + Math.sin(ang) * rad} r={3 + (s % 4)} fill={n % 2 ? b : a} />;
  });
  return (
    <svg className="plate" viewBox={wide ? '0 12 100 76' : '0 0 100 100'} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-60" width="220" height="100" fill={bg} />
      <circle cx="52" cy="54" r="36" fill="#000" opacity=".07" />
      <circle cx="50" cy="50" r="36" fill="#fff" />
      <circle cx="50" cy="50" r="28" fill={base} />
      {dots}
    </svg>
  );
};
