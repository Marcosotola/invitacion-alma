"use client";

import Image from "next/image";
import { useState } from "react";
import { dressCode, Lang, Texts } from "@/config/wedding";

function Outfits() {
  return (
    <svg
      viewBox="0 0 220 230"
      aria-hidden
      className="mx-auto h-60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* vestido */}
      <path d="M44 14 C43 24 41 32 38 40 C46 41 52 47 56 56 C60 47 66 41 74 40 C71 32 69 24 68 14" />
      <path d="M38 40 C37 54 41 66 43 78 M74 40 C75 54 71 66 69 78" />
      <path d="M43 78 C51 82 61 82 69 78 L70 86 C61 90 51 90 42 86 Z" />
      <path d="M42 86 C36 118 30 165 10 212 C38 222 78 222 102 212 C82 165 76 118 70 86" />
      <path d="M52 90 C49 130 42 175 34 215 M60 90 C63 130 70 175 78 215 M56 100 C56 140 56 180 56 218" strokeWidth="1" />
      {/* traje */}
      <path d="M150 20 L134 27 C127 31 124 38 123 48 L118 112 L130 114 L134 66" />
      <path d="M174 20 L190 27 C197 31 200 38 201 48 L206 112 L194 114 L190 66" />
      <path d="M134 66 L132 122 L156 124 L162 104 L168 124 L192 122 L190 66" />
      <path d="M150 20 L143 34 L149 40 L146 45 L162 84 L178 45 L175 40 L181 34 L174 20" />
      <path d="M150 20 L162 30 L174 20 M162 30 L158 35 L162 40 L166 35 Z M160 39 L157 66 L162 73 L167 66 L164 39" />
      <path d="M162 84 L162 104 M138 96 L151 98 M173 98 L186 96" />
      <circle cx="162" cy="91" r="1.4" fill="currentColor" />
      <path d="M135 122 L138 214 L157 214 L162 134 L167 214 L186 214 L189 122" />
    </svg>
  );
}

function Swatch({ color, label, avoid = false }: { color: string; label: string; avoid?: boolean }) {
  return (
    <li className="w-20">
      <span
        className="relative mx-auto block h-12 w-12 rounded-full border border-ink/15"
        style={{ background: color }}
      >
        {avoid && (
          <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0" stroke="#c0474a" strokeWidth="2" strokeLinecap="round">
            <path d="M16 16 L32 32 M32 16 L16 32" stroke="#fff" strokeWidth="5" />
            <path d="M16 16 L32 32 M32 16 L16 32" />
          </svg>
        )}
      </span>
      <span className="mt-2 block text-sm leading-tight">{label}</span>
    </li>
  );
}

export default function DressCode({ lang, t }: { lang: Lang; t: Texts }) {
  const [open, setOpen] = useState(false);
  const d = dressCode;
  return (
    <>
      <p className="caps">{t.dressCode}</p>
      <p className="mx-auto mt-3 max-w-sm">{t.dressIntro}</p>
      <div className="my-8">
        <Outfits />
      </div>

      <div className="mx-auto grid max-w-md grid-cols-2 gap-4 text-left">
        {([["✓", t.dressYes, d.wear], ["✕", t.dressNo, d.skip]] as const).map(([mark, title, items]) => (
          <div key={mark}>
            <h3 className="caps mb-2 text-xs font-semibold">{title}</h3>
            <ul className="space-y-1">
              {items.map((i) => (
                <li key={i.es} className="flex gap-2 leading-snug">
                  <span aria-hidden>{mark}</span>
                  {i[lang]}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="caps mt-12 text-sm font-semibold">{t.colorsYes}</h3>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-2 gap-y-5">
        {d.colors.map((c) => (
          <Swatch key={c.es} color={c.color} label={c[lang]} />
        ))}
      </ul>

      <h3 className="caps mt-12 text-sm font-semibold">{t.colorsNo}</h3>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-2 gap-y-5">
        {d.avoid.map((c) => (
          <Swatch key={c.es} color={c.color} label={c[lang]} avoid />
        ))}
      </ul>
      <p className="mt-6">{t.colorsReserved}</p>

      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="looks"
        className="caps mt-10 bg-ink px-6 py-3 text-xs text-ivory"
      >
        {open ? t.hideLooks : t.showLooks}
      </button>
      <div id="looks" hidden={!open} className="mt-6">
        <Image src="/img/looks/grupo.jpg" alt={t.looksAlt} width={900} height={366} className="w-full" />
        <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {Array.from({ length: d.looks }, (_, i) => (
            <li key={i}>
              <Image
                src={`/img/looks/look-${String(i + 1).padStart(2, "0")}.jpg`}
                alt=""
                width={104}
                height={296}
                className="w-full"
              />
            </li>
          ))}
        </ul>
        {d.pinterestUrl && (
          <>
            <p className="mx-auto mt-8 max-w-sm">{t.pinterestText}</p>
            <a
              href={d.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="caps mt-4 inline-block border border-ink/40 px-6 py-3 text-xs"
            >
              {t.pinterestButton}
            </a>
          </>
        )}
      </div>
    </>
  );
}
