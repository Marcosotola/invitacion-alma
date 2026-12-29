import type { FaqIcon, Texts } from "@/config/wedding";

const icons: Record<FaqIcon, React.ReactNode> = {
  clock: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 13 V24 L31 28 M24 7 V9 M24 39 V41 M7 24 H9 M39 24 H41" />
    </>
  ),
  car: (
    <>
      <path d="M7 36 V26 C7 23 9 22 11 21 L15 13 C16 11 17 11 19 11 H29 C31 11 32 11 33 13 L37 21 C39 22 41 23 41 26 V36 Z M11 21 H37" />
      <path d="M10 36 V39 H15 V36 M33 36 V39 H38 V36 M19 30 H29" />
      <circle cx="13" cy="28" r="2.2" />
      <circle cx="35" cy="28" r="2.2" />
    </>
  ),
  plate: (
    <>
      <circle cx="24" cy="24" r="12" />
      <circle cx="24" cy="24" r="7.5" />
      <path d="M6 9 V39 M3 9 V16 C3 19 9 19 9 16 V9 M42 39 V9 C38 12 38 20 39 25 H42" />
    </>
  ),
  guests: (
    <>
      <circle cx="16" cy="21" r="5" />
      <circle cx="32" cy="21" r="5" />
      <path d="M7 41 V35 C7 30 11 28 16 28 C21 28 24 30 24 35 V41 Z M24 35 C24 30 27 28 32 28 C37 28 41 30 41 35 V41 H24" />
      <path d="M24 14 C18 10 20 5 24 8 C28 5 30 10 24 14 Z" fill="currentColor" />
    </>
  ),
  camera: (
    <>
      <path d="M6 15 H15 L18 10 H30 L33 15 H42 V38 H6 Z" />
      <circle cx="24" cy="26" r="8" />
      <circle cx="24" cy="26" r="4" />
      <path d="M36 20 H38" />
    </>
  ),
};

// Ramita a cada lado del ícono
const sprig = (
  <path d="M10 44 C5 34 4 22 7 8 M7 36 C2 36 0 32 0 29 C4 29 6 32 7 36 M5 25 C1 24 -1 21 0 17 C4 18 5 21 5 25 M7 32 C11 31 13 28 13 25 C9 25 7 28 7 32 M5 21 C9 20 11 17 11 14 C7 14 5 17 5 21 M7 8 C5 5 6 2 8 0 C10 3 10 6 7 8" />
);

export default function Faq({ items }: { items: Texts["faq"] }) {
  return (
    <dl className="mx-auto max-w-sm space-y-12">
      {items.map((f) => (
        <div key={f.icon}>
          <dt>
            <svg
              viewBox="-26 -1 100 48"
              aria-hidden
              className="mx-auto h-16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {icons[f.icon]}
              <g className="text-dusty-dark" stroke="currentColor" strokeWidth="1.2">
                <g transform="translate(-20 1)">{sprig}</g>
                <g transform="translate(68 1) scale(-1 1)">{sprig}</g>
              </g>
            </svg>
            <span className="caps mt-4 block text-sm font-semibold leading-relaxed">{f.q}</span>
          </dt>
          <dd className="mt-2">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
