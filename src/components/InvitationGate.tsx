"use client";

import { useEffect, useState } from "react";
import { Guest } from "@/lib/guests";
import Envelope from "./Envelope";
import Invitation from "./Invitation";

export default function InvitationGate({ guest }: { guest?: Guest | null }) {
  const [open, setOpen] = useState(false);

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
      <Invitation guest={guest} />
      {!open && <Envelope guestName={guest?.name} seats={guest?.seats} onOpen={handleOpen} />}
    </>
  );
}
