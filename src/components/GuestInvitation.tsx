"use client";

import { useEffect, useState } from "react";
import InvitationGate from "@/components/InvitationGate";
import { Guest, getGuest } from "@/lib/guests";

export default function GuestInvitation({ id }: { id: string }) {
  const [guest, setGuest] = useState<Guest | null | undefined>(undefined);

  useEffect(() => {
    getGuest(id).then(setGuest).catch(() => setGuest(null));
  }, [id]);

  if (guest === undefined) {
    return <div className="flex min-h-dvh items-center justify-center font-script text-3xl">Cargando…</div>;
  }
  return <InvitationGate guest={guest} />;
}
