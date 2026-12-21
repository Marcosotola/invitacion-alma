"use client";

import { useState } from "react";
import { Guest, submitRsvp } from "@/lib/guests";
import type { Texts } from "@/config/wedding";

export default function RsvpForm({ guest, t, preview = false }: { guest: Guest; t: Texts; preview?: boolean }) {
  const [rsvp, setRsvp] = useState<"yes" | "no" | null>(
    guest.rsvp === "pending" ? null : guest.rsvp
  );
  const [attending, setAttending] = useState(guest.attending || guest.seats);
  const [message, setMessage] = useState(guest.message ?? "");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    guest.rsvp === "pending" ? "idle" : "done"
  );

  const send = async () => {
    if (!rsvp) return;
    if (preview) {
      alert("Vista previa: la respuesta no se guarda.");
      return;
    }
    setStatus("saving");
    try {
      await submitRsvp(guest.id, rsvp, attending, message);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="text-center">
        <p className="font-script text-3xl">{t.thanks}</p>
        <p className="mt-2">
          {rsvp === "yes" ? t.confirmedSeats(attending) : t.declined}
        </p>
        <button onClick={() => setStatus("idle")} className="caps mt-4 text-xs underline text-ink/85">
          {t.changeAnswer}
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xs space-y-5">
      <div className="grid grid-cols-2 gap-3">
        {(["yes", "no"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setRsvp(v)}
            className={`border py-3 transition-colors ${
              rsvp === v ? "bg-ink text-ivory border-ink" : "border-ink/30"
            }`}
          >
            {v === "yes" ? t.yes : t.no}
          </button>
        ))}
      </div>

      {rsvp === "yes" && guest.seats > 1 && (
        <label className="block text-left">
          <span className="caps text-xs text-ink/85">{t.howMany}</span>
          <select
            value={attending}
            onChange={(e) => setAttending(Number(e.target.value))}
            className="mt-1 w-full border border-ink/30 bg-transparent p-2"
          >
            {Array.from({ length: guest.seats }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {t.of} {guest.seats}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="block text-left">
        <span className="caps text-xs text-ink/85">{t.messageLabel}</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          rows={3}
          className="mt-1 w-full border border-ink/30 bg-transparent p-2"
        />
      </label>

      <button
        onClick={send}
        disabled={!rsvp || status === "saving"}
        className="caps w-full bg-ink py-3 text-sm text-ivory disabled:opacity-40"
      >
        {status === "saving" ? t.sending : t.confirm}
      </button>
      {status === "error" && <p className="text-sm text-red-700">{t.sendError}</p>}
    </div>
  );
}
