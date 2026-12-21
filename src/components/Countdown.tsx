"use client";

import { useEffect, useState } from "react";

export default function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const first = setTimeout(() => setNow(Date.now()), 0);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);

  const diff = Math.max(0, target - (now ?? target));
  const parts = [
    { v: Math.floor(diff / 86400000), l: "días" },
    { v: Math.floor(diff / 3600000) % 24, l: "horas" },
    { v: Math.floor(diff / 60000) % 60, l: "min" },
    { v: Math.floor(diff / 1000) % 60, l: "seg" },
  ];

  return (
    <div className="flex justify-center gap-5">
      {parts.map((p) => (
        <div key={p.l} className="text-center">
          <div className="text-4xl font-light tabular-nums lining-nums">{now === null ? "–" : p.v}</div>
          <div className="caps text-xs text-ink/85">{p.l}</div>
        </div>
      ))}
    </div>
  );
}
