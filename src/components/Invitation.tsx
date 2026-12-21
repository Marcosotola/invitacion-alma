"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Lang, texts, wedding } from "@/config/wedding";
import { Guest } from "@/lib/guests";
import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import { Blossom } from "./Envelope";

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (el.classList.add("in"), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`reveal px-6 py-16 text-center ${className}`}>
      {children}
    </section>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <Blossom className="mx-auto mb-2 h-6 w-6 text-dusty-dark" />
      <h2 className="font-script text-4xl">{children}</h2>
    </div>
  );
}

function Petals() {
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${(i * 7.3) % 100}%`,
              animationDuration: `${9 + (i % 5) * 2}s`,
              animationDelay: `${(i * 1.3) % 10}s`,
              "--drift": `${(i % 2 ? 1 : -1) * (30 + i * 4)}px`,
              transform: `scale(${0.6 + (i % 4) * 0.15})`,
            } as React.CSSProperties
          }
        />
      ))}
    </>
  );
}

export default function Invitation({ guest, lang }: { guest?: Guest | null; lang: Lang }) {
  const w = wedding;
  const t = texts[lang];
  return (
    <>
    <main className="paper mx-auto min-h-dvh max-w-xl overflow-hidden shadow-sm">
      <Petals />

      {/* Portada */}
      <header className="relative">
        <Image
          src="/img/paisaje.jpg"
          alt=""
          width={1129}
          height={1393}
          priority
          className="h-[78dvh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/90 via-ivory/40 to-ivory" />
        <div className="absolute inset-x-0 top-14 px-6 text-center">
          <p className="caps text-sm">{t.together}</p>
          <h1 className="caps mt-5 text-4xl font-normal leading-tight">{w.bride}</h1>
          <p className="font-script my-1 text-4xl">{t.and}</p>
          <h1 className="caps text-4xl font-normal leading-tight">{w.groom}</h1>
          <p className="caps mt-6 text-sm">{t.inviteYou}</p>
        </div>
      </header>

      <Section>
        <p className="caps text-sm text-ink/90">{t.saveTheDate}</p>
        <p className="mt-2 text-2xl">{t.dateText}</p>
        <p className="text-lg">{t.timeText}</p>
        <div className="mt-8">
          <Countdown to={w.date} labels={t.countdown} />
        </div>
      </Section>

      {t.quote && (
        <Section>
          <p className="text-xl italic leading-relaxed">“{t.quote}”</p>
        </Section>
      )}

      <Section>
        <Title>{t.where}</Title>
        <p className="caps">{w.location.name || t.locationTba}</p>
        {w.location.address && <p className="mt-1 text-ink/90">{w.location.address}</p>}
        {w.location.mapsUrl && (
          <a
            href={w.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="caps mt-4 inline-block border border-ink/40 px-6 py-2 text-xs"
          >
            {t.viewMap}
          </a>
        )}
      </Section>

      <Section>
        <Title>{t.schedule}</Title>
        <ul className="mx-auto max-w-xs space-y-3">
          {w.schedule.map((s) => (
            <li key={s.es} className="flex justify-between border-b border-ink/10 pb-2">
              <span className="tabular-nums lining-nums">{s.time[lang]}</span>
              <span className="caps text-sm">{s[lang]}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Title>{t.dressCodeTitle}</Title>
        <p className="caps">{t.dressCode}</p>
      </Section>

      <Section>
        <Title>{t.giftsTitle}</Title>
        <p className="caps text-sm">{t.giftsSubtitle}</p>
        <p className="mx-auto mt-2 max-w-sm">{t.giftsText}</p>
      </Section>

      <Section className="bg-dusty/15">
        <Title>{t.rsvpTitle}</Title>
        <p className="mb-6 text-ink/90">{t.rsvpBefore}</p>
        {guest ? (
          <RsvpForm guest={guest} t={t} />
        ) : (
          <p className="text-ink/90">{t.rsvpNoLink}</p>
        )}
      </Section>

      <footer className="relative px-6 pb-10 pt-6 text-center">
        <p className="font-script text-4xl">{w.shortNames}</p>
        {/* acceso discreto al panel */}
        <Link href="/admin" aria-label="Panel" className="absolute bottom-3 right-3 opacity-20 hover:opacity-60">
          <Blossom className="h-4 w-4" />
        </Link>
      </footer>
    </main>

    {/* Pie de página fuera de la tarjeta */}
    {w.musicCredit && (
      <div className="mx-auto max-w-xl px-6 pb-10 pt-[60vh] text-center">
        <p className="text-[9px] text-ink/20">{t.music}: {w.musicCredit}</p>
      </div>
    )}
    </>
  );
}
