"use client";

import { useState } from "react";
import { Guest } from "@/lib/guests";
import Envelope from "./Envelope";
import Invitation from "./Invitation";

export default function InvitationGate({ guest }: { guest?: Guest | null }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Invitation guest={guest} />
      {!open && <Envelope guestName={guest?.name} seats={guest?.seats} onOpen={() => setOpen(true)} />}
    </>
  );
}
