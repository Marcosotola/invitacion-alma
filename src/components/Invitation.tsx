"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Lang, photos, texts, wedding } from "@/config/wedding";
import { Guest } from "@/lib/guests";
import Countdown from "./Countdown";
import DressCode from "./DressCode";
import Faq from "./Faq";
import Lace from "./Lace";
import Photo from "./Photo";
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

function Title({ children, iconClass = "text-dusty-dark" }: { children: React.ReactNode; iconClass?: string }) {
  return (
    <div className="mb-6">
      <Blossom className={`mx-auto mb-2 h-6 w-6 ${iconClass}`} />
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

export default function Invitation({ guest, lang, preview = false }: { guest?: Guest | null; lang: Lang; preview?: boolean }) {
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
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/90 via-ivory/40 to-ivory" />
        <div className="relative px-6 pb-12 pt-14 text-center">
          <div className="hero-text">
          <p className="caps text-base font-semibold">{t.together}</p>
          <h1 className="caps mt-5 text-4xl font-semibold leading-tight">{w.bride}</h1>
          <p className="font-script my-1 text-4xl">{t.and}</p>
          <h1 className="caps text-4xl font-semibold leading-tight">{w.groom}</h1>
          <p className="caps mt-6 text-base font-semibold">{t.inviteYou}</p>
          </div>
          <div className="mt-8">
            <Lace photo>
              <Photo src={photos.cover} label={t.photoCover} sizes="230px" top />
            </Lace>
          </div>
        </div>
      </header>

      <Section>
        <p className="caps text-sm font-semibold">{t.saveTheDate}</p>
        <p className="mt-2 text-2xl">{t.dateText}</p>
        <p className="text-lg">{t.timeText}</p>
        <div className="mt-8">
          <Countdown to={w.date} labels={t.countdown} />
        </div>
      </Section>

      <Section className="bg-dusty max-sm:px-3">
        <Title iconClass="text-ink">{t.storyTitle}</Title>
        <Lace>
          <div className="space-y-[0.7em] leading-snug [&>p:first-child]:px-[10%]">
            {t.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-[0.7em] italic">{t.storySign}</p>
          <p className="font-script text-[1.75em]">{w.shortNames}</p>
          <p aria-hidden>🤍</p>
        </Lace>
        <div className="mt-10 flex items-start justify-center">
          {photos.story.map((src, i) => (
            <div
              key={i}
              className={`w-[46%] max-w-44 bg-white p-2 pb-9 shadow-lg ${i % 2 ? "-ml-4 mt-12 rotate-6" : "-rotate-6"}`}
            >
              <div className="relative aspect-[4/5]">
                <Photo src={src} label={`${t.photo} ${i + 1}`} sizes="176px" />
              </div>
            </div>
          ))}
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
        <DressCode lang={lang} t={t} />
      </Section>

      <Section>
        <Title>{t.kidsTitle}</Title>
        <p className="mx-auto max-w-sm">{t.kidsText}</p>
      </Section>

      <Section>
        <Title>{t.giftsTitle}</Title>
        <p className="caps text-sm">{t.giftsSubtitle}</p>
        <p className="mx-auto mt-2 max-w-sm">{t.giftsText}</p>
        {w.registryUrl && (
          <div className="mx-auto mt-10 max-w-xs -rotate-2 rounded-sm bg-white px-6 pb-8 pt-4 shadow-lg">
            <div aria-hidden className="mb-4 flex justify-center gap-6">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-4 w-4 rounded-full bg-paper shadow-inner" />
              ))}
            </div>
            <h3 className="font-script text-3xl">{t.registryTitle}</h3>
            <p className="mt-2">{t.registryText}</p>
            <a
              href={w.registryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="caps mt-5 inline-block bg-ink px-5 py-3 text-xs text-ivory"
            >
              {t.registryButton}
            </a>
          </div>
        )}
        {w.venmo.url && (
          <div className="mx-auto mt-10 max-w-xs rotate-1 rounded-sm bg-white px-6 pb-8 pt-6 shadow-lg">
            <h3 className="font-script text-3xl">{t.transferTitle}</h3>
            <p className="mt-2">{t.transferText}</p>
            <Image
              src={w.venmo.qr}
              alt={`${t.transferQr} ${w.venmo.name}`}
              width={600}
              height={600}
              unoptimized
              className="mx-auto mt-3 w-56"
            />
            <p className="mt-2 text-lg">{w.venmo.name}</p>
            <p className="text-ink/90">{w.venmo.user}</p>
            <a
              href={w.venmo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="caps mt-5 inline-block bg-ink px-5 py-3 text-xs text-ivory"
            >
              {t.transferButton}
            </a>
          </div>
        )}
      </Section>

      <Section>
        <Title>{t.galleryTitle}</Title>
        <div className="relative aspect-[3/2] border-2 border-dusty-dark">
          <Photo src={photos.galleryMain} label={`${t.photo} 1`} sizes="(max-width: 576px) 100vw, 576px" />
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {photos.gallery.map((src, i) => (
            <li key={i} className="relative aspect-[3/4] border-2 border-dusty-dark">
              <Photo src={src} label={`${t.photo} ${i + 2}`} sizes="(max-width: 576px) 33vw, 180px" />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Title>{t.faqTitle}</Title>
        <Faq items={t.faq} />
      </Section>

      <Section className="bg-dusty/15">
        <Title>{t.rsvpTitle}</Title>
        <p className="mb-6 text-ink/90">{t.rsvpBefore}</p>
        {guest ? (
          <RsvpForm guest={guest} t={t} preview={preview} />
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

    </>
  );
}
