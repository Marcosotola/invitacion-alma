"use client";

import { useState } from "react";
import { dressCode, Lang, photos, Texts } from "@/config/wedding";
import Photo from "./Photo";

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
      {/* camisa y pantalón */}
      <path d="M152 14 L138 20 C131 23 128 29 127 38 L121 96 L132 98 L138 50 L139 92 H185 L186 50 L192 98 L203 96 L197 38 C196 29 193 23 186 20 L172 14" />
      <path d="M122 88 L133 90 M202 88 L191 90" />
      <path d="M152 14 C157 18 167 18 172 14 M152 14 L149 22 L156 29 L162 20 L168 29 L175 22 L172 14" />
      <path d="M162 20 V92" strokeWidth="1" />
      {[34, 48, 62, 76].map((y) => (
        <circle key={y} cx="165" cy={y} r="1" fill="currentColor" strokeWidth="0.5" />
      ))}
      <path d="M139 92 V98 H185 V92 M158 92 H166 V98 H158 Z" />
      <path d="M139 98 C137 135 139 175 141 214 L157 214 L162 122 L167 214 L183 214 C185 175 187 135 185 98 M162 98 V122 M145 101 L141 113 M179 101 L183 113" />
      <path d="M150 108 L149 208 M174 108 L175 208" strokeWidth="1" />
    </svg>
  );
}

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <li className="w-20">
      <span
        className="relative mx-auto block h-12 w-12 rounded-full border border-ink/15"
        style={{ background: color }}
      >
        <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0" stroke="#c0474a" strokeWidth="2" strokeLinecap="round">
          <path d="M16 16 L32 32 M32 16 L16 32" stroke="#fff" strokeWidth="5" />
          <path d="M16 16 L32 32 M32 16 L16 32" />
        </svg>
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

      <h3 className="caps mt-12 text-sm font-semibold">{t.colorsNo}</h3>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-2 gap-y-5">
        {d.avoid.map((c) => (
          <Swatch key={c.es} color={c.color} label={c[lang]} />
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
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.looks.map((src, i) => (
            <li key={i} className="relative aspect-[2/3]">
              <Photo src={src} alt={`${t.photoLook} ${i + 1}`} label={`${t.photoLook} ${i + 1}`} sizes="(max-width: 640px) 45vw, 180px" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
