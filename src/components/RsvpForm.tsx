"use client";

import { useState } from "react";
import { Guest, submitRsvp } from "@/lib/guests";

export default function RsvpForm({ guest }: { guest: Guest }) {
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
        <p className="font-script text-3xl">¡Gracias!</p>
        <p className="mt-2">
          {rsvp === "yes"
            ? `Confirmaste ${attending} ${attending === 1 ? "lugar" : "lugares"}. ¡Nos vemos!`
            : "Lamentamos que no puedas venir. Gracias por avisarnos."}
        </p>
        <button onClick={() => setStatus("idle")} className="caps mt-4 text-xs underline text-ink/85">
          Cambiar respuesta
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
            {v === "yes" ? "Asistiré" : "No podré"}
          </button>
        ))}
      </div>

      {rsvp === "yes" && guest.seats > 1 && (
        <label className="block text-left">
          <span className="caps text-xs text-ink/85">¿Cuántos asisten?</span>
          <select
            value={attending}
            onChange={(e) => setAttending(Number(e.target.value))}
            className="mt-1 w-full border border-ink/30 bg-transparent p-2"
          >
            {Array.from({ length: guest.seats }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} de {guest.seats}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="block text-left">
        <span className="caps text-xs text-ink/85">Mensaje para los novios (opcional)</span>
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
        {status === "saving" ? "Enviando…" : "Confirmar"}
      </button>
      {status === "error" && <p className="text-sm text-red-700">No se pudo enviar. Probá de nuevo.</p>}
    </div>
  );
}
