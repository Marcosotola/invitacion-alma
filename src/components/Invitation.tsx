"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { wedding } from "@/config/wedding";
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

export default function Invitation({ guest }: { guest?: Guest | null }) {
  const w = wedding;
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
          <p className="caps text-sm">Junto a sus familias</p>
          <h1 className="caps mt-5 text-4xl font-normal leading-tight">{w.bride}</h1>
          <p className="font-script my-1 text-4xl">y</p>
          <h1 className="caps text-4xl font-normal leading-tight">{w.groom}</h1>
          <p className="caps mt-6 text-sm">te invitan a celebrar su boda</p>
        </div>
      </header>

      <Section>
        <p className="caps text-sm text-ink/90">Save the date</p>
        <p className="mt-2 text-2xl">{w.dateText}</p>
        <p className="text-lg">{w.timeText}</p>
        <div className="mt-8">
          <Countdown to={w.date} />
        </div>
      </Section>

      {w.quote && (
        <Section>
          <p className="text-xl italic leading-relaxed">“{w.quote}”</p>
        </Section>
      )}

      <Section>
        <Title>Dónde</Title>
        <p className="caps">{w.location.name}</p>
        {w.location.address && <p className="mt-1 text-ink/90">{w.location.address}</p>}
        {w.location.mapsUrl && (
          <a
            href={w.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="caps mt-4 inline-block border border-ink/40 px-6 py-2 text-xs"
          >
            Ver mapa
          </a>
        )}
      </Section>

      <Section>
        <Title>Itinerario</Title>
        <ul className="mx-auto max-w-xs space-y-3">
          {w.schedule.map((s) => (
            <li key={s.label} className="flex justify-between border-b border-ink/10 pb-2">
              <span className="tabular-nums">{s.time}</span>
              <span className="caps text-sm">{s.label}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Title>Dress code</Title>
        <p className="caps">{w.dressCode}</p>
      </Section>

      <Section>
        <Title>Regalos</Title>
        <p className="caps text-sm">{w.gifts.title}</p>
        <p className="mx-auto mt-2 max-w-sm">{w.gifts.text}</p>
      </Section>

      <Section className="bg-dusty/15">
        <Title>Confirmá tu asistencia</Title>
        <p className="mb-6 text-ink/90">Antes del {w.rsvpDeadlineText}</p>
        {guest ? (
          <RsvpForm guest={guest} />
        ) : (
          <p className="text-ink/90">Usá el enlace personal que te enviamos para confirmar.</p>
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
      <div className="mx-auto max-w-xl px-6 pb-24 pt-10 text-center">
        <div className="mx-auto mb-4 h-px w-16 bg-ink/20" />
        <p className="text-xs text-ink/75">{w.musicCredit}</p>
      </div>
    )}
    </>
  );
}
