// Marco ovalado de encaje, dibujado en SVG.
// - Con texto: va centrado en el óvalo y su letra escala con el ancho del marco (cqw), así nunca pisa el encaje.
// - Con "photo": el contenido llena el óvalo.
const W = 340;
const r1 = (n: number) => Number(n.toFixed(1)); // redondeo: mismo resultado en servidor y navegador

// puntos equidistantes (cada "gap" aprox.) sobre una elipse centrada en un marco de alto h
function ring(h: number, inset: number, gap: number) {
  const STEPS = 1440;
  const pts = Array.from({ length: STEPS + 1 }, (_, i) => {
    const a = (i / STEPS) * Math.PI * 2;
    return [W / 2 + (W / 2 - inset) * Math.cos(a), h / 2 + (h / 2 - inset) * Math.sin(a)];
  });
  const acc = [0];
  for (let i = 1; i <= STEPS; i++)
    acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const n = Math.round(acc[STEPS] / gap);
  const out: { x: number; y: number }[] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    while (acc[j] < (k / n) * acc[STEPS]) j++;
    out.push({ x: r1(pts[j][0]), y: r1(pts[j][1]) });
  }
  return out;
}

const lace = (h: number) => ({
  h,
  scallops: ring(h, 16, 24.6),
  eyelets: ring(h, 23, 13),
  flowers: ring(h, 31, 27),
  beads: ring(h, 38, 10.4),
});
const TEXT = lace(640);
const PHOTO = lace(440);

export default function Lace({ children, photo = false }: { children: React.ReactNode; photo?: boolean }) {
  const { h: H, scallops, eyelets, flowers, beads } = photo ? PHOTO : TEXT;
  return (
    <div className={`relative mx-auto w-full ${photo ? "max-w-[230px]" : "max-w-[400px]"}`} style={{ containerType: "inline-size", aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0 h-full w-full drop-shadow-md">
        {/* puntilla exterior */}
        {scallops.map((p, i) => (
          <g key={i} fill="none" stroke="#fff">
            <circle cx={p.x} cy={p.y} r="13" fill="#fff" fillOpacity="0.35" strokeWidth="2" />
            <circle cx={p.x} cy={p.y} r="9.5" strokeWidth="1.2" strokeDasharray="2 2" />
          </g>
        ))}
        <ellipse cx={W / 2} cy={H / 2} rx="151" ry={H / 2 - 19} fill="#fff" />
        {/* calados */}
        <g className="fill-dusty">
          {eyelets.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="2" />
          ))}
          {flowers.map((p, i) => (
            <g key={i}>
              {[0, 1, 2, 3, 4].map((k) => {
                const a = (k * 2 * Math.PI) / 5;
                return <circle key={k} cx={r1(p.x + 4.2 * Math.cos(a))} cy={r1(p.y + 4.2 * Math.sin(a))} r="1.9" />;
              })}
            </g>
          ))}
          {beads.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="1.1" />
          ))}
        </g>
        <ellipse cx={W / 2} cy={H / 2} rx="129" ry={H / 2 - 41} className="fill-ivory" />
      </svg>
      {photo ? (
        <div className="absolute overflow-hidden rounded-[50%]" style={{ inset: `${(41 / H) * 100}% ${(41 / W) * 100}%` }}>
          {children}
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[17%] text-center text-[4.7cqw]">
          {children}
        </div>
      )}
    </div>
  );
}
