// Marco ovalado de encaje, dibujado en SVG. El contenido va centrado en el óvalo
// y su letra escala con el ancho del marco (cqw), así nunca pisa el encaje.
const W = 340;
const H = 640;
const r1 = (n: number) => Number(n.toFixed(1)); // redondeo: mismo resultado en servidor y navegador

// n puntos equidistantes sobre una elipse centrada en el marco
function ring(rx: number, ry: number, n: number) {
  const STEPS = 1440;
  const pts = Array.from({ length: STEPS + 1 }, (_, i) => {
    const a = (i / STEPS) * Math.PI * 2;
    return [W / 2 + rx * Math.cos(a), H / 2 + ry * Math.sin(a)];
  });
  const acc = [0];
  for (let i = 1; i <= STEPS; i++)
    acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const out: { x: number; y: number }[] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    while (acc[j] < (k / n) * acc[STEPS]) j++;
    out.push({ x: r1(pts[j][0]), y: r1(pts[j][1]) });
  }
  return out;
}

const scallops = ring(154, 304, 60);
const eyelets = ring(147, 297, 110);
const flowers = ring(139, 289, 52);
const beads = ring(132, 282, 130);

export default function Lace({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[400px]" style={{ containerType: "inline-size", aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0 h-full w-full drop-shadow-md">
        {/* puntilla exterior */}
        {scallops.map((p, i) => (
          <g key={i} fill="none" stroke="#fff">
            <circle cx={p.x} cy={p.y} r="13" fill="#fff" fillOpacity="0.35" strokeWidth="2" />
            <circle cx={p.x} cy={p.y} r="9.5" strokeWidth="1.2" strokeDasharray="2 2" />
          </g>
        ))}
        <ellipse cx={W / 2} cy={H / 2} rx="151" ry="301" fill="#fff" />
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
        <ellipse cx={W / 2} cy={H / 2} rx="129" ry="279" className="fill-ivory" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[17%] text-center text-[4.7cqw]">
        {children}
      </div>
    </div>
  );
}
