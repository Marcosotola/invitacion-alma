"use client";

import { useEffect, useState } from "react";
import InvitationGate from "@/components/InvitationGate";
import { Guest, getGuest } from "@/lib/guests";
import { Lang, texts } from "@/config/wedding";

export default function GuestInvitation({ id, lang }: { id: string; lang: Lang }) {
  const [guest, setGuest] = useState<Guest | null | undefined>(undefined);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    getGuest(id)
      .then((g) => {
        setPreview(new URLSearchParams(window.location.search).has("preview"));
        setGuest(g);
      })
      .catch(() => setGuest(null));
  }, [id]);

  if (guest === undefined) {
    return <div className="flex min-h-dvh items-center justify-center font-script text-3xl">{texts[lang].loading}</div>;
  }
  return <InvitationGate guest={guest} lang={lang} preview={preview} />;
}
