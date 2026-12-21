"use client";

import { useState } from "react";
import type { Texts } from "@/config/wedding";

// Sobre azul con sello de lacre. Al tocar "Abrir" se levanta la solapa y se llama onOpen.
export default function Envelope({
  guestName,
  seats,
  t,
  onStart,
  onOpen,
}: {
  t: Texts;
  guestName?: string;
  seats?: number;
  onStart?: () => void; // se llama en el mismo toque (para poder arrancar la música)
  onOpen: () => void;
}) {
  const [opening, setOpening] = useState(false);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onStart?.();
    setTimeout(onOpen, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 flex touch-none items-center justify-center overscroll-none bg-paper px-6">
      <div
        className={`relative w-full max-w-sm transition-all duration-700 ${
          opening ? "scale-95 opacity-0 delay-500" : ""
        }`}
      >
        {/* cuerpo del sobre */}
        <div className="relative aspect-[4/3] rounded-sm bg-dusty shadow-xl" style={{ perspective: 800 }}>
          {/* solapa */}
          <div
            className="absolute inset-x-0 top-0 h-[62%] origin-top bg-dusty-dark transition-transform duration-700"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transform: opening ? "rotateX(180deg)" : "none",
            }}
          />
          {/* sello */}
          <button
            onClick={open}
            aria-label="Abrir invitación"
            className={`absolute left-1/2 top-[62%] z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-seal shadow-md ring-4 ring-seal/60 transition-opacity duration-300 ${
              opening ? "opacity-0" : ""
            }`}
          >
            <Blossom className="h-10 w-10 text-[#a99f8c]" />
          </button>
        </div>

        {/* tarjeta */}
        <div className="paper relative -mt-10 mx-4 rounded-sm px-6 py-8 text-center shadow-lg">
          <p className="font-script text-2xl text-ink/90">{t.reserved}</p>
          {guestName && <p className="mt-3 text-2xl">{guestName}</p>}
          {seats ? (
            <p className="mt-1 text-lg text-ink/90">
              {seats} {seats === 1 ? t.person : t.people}
            </p>
          ) : null}
          <button
            onClick={open}
            className="caps mt-6 w-full border border-ink/40 py-3 text-sm hover:bg-ink hover:text-ivory transition-colors"
          >
            {t.open}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Blossom({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      {[0, 72, 144, 216, 288].map((r) => (
        <path
          key={r}
          d="M20 20 C14 14 14 6 20 4 C26 6 26 14 20 20Z"
          transform={`rotate(${r} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  );
}
