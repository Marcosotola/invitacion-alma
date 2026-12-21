"use client";

import { useEffect, useRef, useState } from "react";
import { Lang, texts, wedding } from "@/config/wedding";
import { Guest } from "@/lib/guests";
import Envelope from "./Envelope";
import Invitation from "./Invitation";
import MusicPlayer, { MusicHandle } from "./MusicPlayer";

export default function InvitationGate({
  guest,
  lang = "es",
  preview = false,
}: {
  guest?: Guest | null;
  lang?: Lang;
  preview?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const music = useRef<MusicHandle>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Con el sobre cerrado no se puede scrollear la tarjeta de atrás.
  useEffect(() => {
    if (open) return;
    const html = document.documentElement;
    const prev = { overflow: html.style.overflow, body: document.body.style.overflow };
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev.overflow;
      document.body.style.overflow = prev.body;
    };
  }, [open]);

  const handleOpen = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpen(true);
  };

  return (
    <>
      <MusicPlayer ref={music} src={wedding.music} visible={open} />
      {preview && (
        <div className="fixed inset-x-0 top-0 z-[60] bg-ink px-4 py-2 text-center text-sm text-ivory">
          Vista previa · así lo verá {guest?.name ?? "el invitado"}. No se guarda nada.
        </div>
      )}
      <Invitation guest={guest} lang={lang} preview={preview} />
      {!open && <Envelope t={texts[lang]} guestName={guest?.name} seats={guest?.seats} onStart={() => music.current?.play()} onOpen={handleOpen} />}
    </>
  );
}
