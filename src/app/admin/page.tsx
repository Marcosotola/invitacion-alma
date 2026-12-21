"use client";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Guest, addGuest, removeGuest, updateGuest, watchGuests } from "@/lib/guests";
import { Lang, guestPath, texts, wedding } from "@/config/wedding";

export default function AdminPage() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) return <Center>Cargando…</Center>;
  if (!user) return <Login />;
  return <Panel user={user} />;
}

function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-dvh items-center justify-center p-6">{children}</div>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch {
      setErr("Email o contraseña incorrectos");
    }
  };
  return (
    <Center>
      <div className="w-full max-w-xs">
      <form onSubmit={submit} className="paper w-full max-w-xs space-y-3 p-6 shadow">
        <h1 className="font-script text-center text-4xl">{wedding.shortNames}</h1>
        <p className="caps text-center text-xs text-ink/85">Panel de invitados</p>
        <input className="w-full border border-ink/30 bg-transparent p-2" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full border border-ink/30 bg-transparent p-2" type="password" placeholder="Contraseña" value={pass} onChange={(e) => setPass(e.target.value)} required />
        {err && <p className="text-sm text-red-700">{err}</p>}
        <button className="caps w-full bg-ink py-2 text-sm text-ivory">Entrar</button>
      </form>
      <InstallHelp />
      </div>
    </Center>
  );
}

const STATUS = { pending: "Pendiente", yes: "Confirmado", no: "No asiste" } as const;
type Filter = "all" | keyof typeof STATUS;

function Panel({ user }: { user: User }) {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Guest | null>(null);

  useEffect(() => watchGuests(setGuests, () => setError("Sin permiso para ver invitados. ¿Está tu email en las reglas?")), []);

  const stats = useMemo(() => {
    const s = { invited: 0, confirmed: 0, declined: 0, pending: 0 };
    for (const g of guests) {
      s.invited += g.seats;
      if (g.rsvp === "yes") s.confirmed += g.attending;
      if (g.rsvp === "no") s.declined += g.seats;
      if (g.rsvp === "pending") s.pending += g.seats;
    }
    return s;
  }, [guests]);

  const list = guests.filter(
    (g) => (filter === "all" || g.rsvp === filter) && g.name.toLowerCase().includes(search.toLowerCase())
  );

  const link = (g: Guest) => `${window.location.origin}${guestPath(g.lang ?? "es", g.id)}`;
  const [toast, setToast] = useState("");
  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 2000);
  };
  const copy = async (g: Guest) => {
    await navigator.clipboard.writeText(link(g));
    flash("Link copiado");
  };
  const preview = (g: Guest) => window.open(`${link(g)}?preview=1`, "_blank");
  const whatsapp = (g: Guest) => {
    const text = texts[g.lang ?? "es"].whatsapp(g.name, link(g));
    const phone = (g.phone ?? "").replace(/\D/g, "");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const exportCsv = () => {
    const rows = [["Nombre", "Idioma", "Lugares", "Estado", "Asisten", "Teléfono", "Mensaje", "Notas"]];
    guests.forEach((g) => rows.push([g.name, (g.lang ?? "es").toUpperCase(), String(g.seats), STATUS[g.rsvp], String(g.attending), g.phone ?? "", g.message ?? "", g.notes ?? ""]));
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    a.download = "invitados.csv";
    a.click();
  };

  return (
    <div className="mx-auto max-w-3xl p-4 pb-24">
      <header className="flex items-center justify-between py-4">
        <h1 className="font-script text-4xl">{wedding.shortNames}</h1>
        <button onClick={() => signOut(auth)} className="text-sm underline text-ink/85">
          Salir ({user.email})
        </button>
      </header>

      <InstallHelp />

      {toast && (
        <div className="fixed inset-x-0 bottom-6 z-50 mx-auto w-fit bg-ink px-4 py-2 text-sm text-ivory shadow-lg">{toast}</div>
      )}

      {error && <p className="mb-4 bg-red-50 p-3 text-sm text-red-800">{error}</p>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Invitados", stats.invited],
          ["Confirmados", stats.confirmed],
          ["Pendientes", stats.pending],
          ["No asisten", stats.declined],
        ].map(([l, v]) => (
          <div key={l} className="paper p-3 text-center shadow-sm">
            <div className="text-3xl tabular-nums lining-nums">{v}</div>
            <div className="caps text-[10px] text-ink/85">{l}</div>
          </div>
        ))}
      </div>

      <GuestForm key={editing?.id ?? "new"} guest={editing} onDone={() => setEditing(null)} />

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <input placeholder="Buscar…" value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 border border-ink/30 bg-transparent p-2" />
        <select value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className="border border-ink/30 bg-transparent p-2">
          <option value="all">Todos</option>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button onClick={exportCsv} className="border border-ink/30 p-2 text-sm">Exportar CSV</button>
      </div>

      <ul className="mt-4 space-y-2">
        {list.map((g) => (
          <li key={g.id} className="paper p-3 shadow-sm">
            <div>
              <div className="break-words">
                <p className="text-lg">
                  {g.name}{" "}
                  <span className="ml-1 border border-ink/30 px-1 align-middle text-[10px]">{(g.lang ?? "es").toUpperCase()}</span>
                </p>
                <p className="text-sm text-ink/85">
                  {g.seats} {g.seats === 1 ? "lugar" : "lugares"} ·{" "}
                  <span className={g.rsvp === "yes" ? "text-green-700" : g.rsvp === "no" ? "text-red-700" : ""}>
                    {STATUS[g.rsvp]}{g.rsvp === "yes" ? ` (${g.attending})` : ""}
                  </span>
                </p>
                {g.message && <p className="mt-1 text-sm italic">“{g.message}”</p>}
                {g.notes && <p className="mt-1 text-xs text-ink/75">Nota: {g.notes}</p>}
              </div>
              <div className="mt-3 grid grid-cols-6 gap-2 text-sm sm:flex sm:justify-end">
                <button onClick={() => preview(g)} className="col-span-2 border px-1 py-2 sm:px-3">Vista previa</button>
                <button onClick={() => copy(g)} className="col-span-2 border px-1 py-2 sm:px-3">Copiar link</button>
                <button onClick={() => whatsapp(g)} className="col-span-2 border px-1 py-2 sm:px-3">WhatsApp</button>
                <button onClick={() => setEditing(g)} className="col-span-3 border px-1 py-2 sm:px-3">Editar</button>
                <button
                  onClick={() => confirm(`¿Eliminar a ${g.name}?`) && removeGuest(g.id)}
                  className="col-span-3 border border-red-300 px-1 py-2 text-red-700 sm:px-3"
                >
                  Borrar
                </button>
              </div>
            </div>
          </li>
        ))}
        {!list.length && <p className="py-8 text-center text-ink/75">No hay invitados todavía.</p>}
      </ul>
    </div>
  );
}

function GuestForm({ guest, onDone }: { guest: Guest | null; onDone: () => void }) {
  const [name, setName] = useState(guest?.name ?? "");
  const [seats, setSeats] = useState(Math.max(1, guest?.seats ?? 2));
  const [lang, setLang] = useState<Lang>(guest?.lang ?? "es");
  const [phone, setPhone] = useState(guest?.phone ?? "");
  const [notes, setNotes] = useState(guest?.notes ?? "");
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const data = { name: name.trim(), seats, lang, phone: phone.trim(), notes: notes.trim() };
    if (guest) await updateGuest(guest.id, data);
    else await addGuest(data);
    setSaving(false);
    setName(""); setSeats(2); setLang("es"); setPhone(""); setNotes("");
    onDone();
  };

  return (
    <form onSubmit={save} className="paper mt-6 space-y-2 p-4 shadow-sm">
      <p className="caps text-xs text-ink/85">{guest ? "Editar invitado" : "Nuevo invitado"}</p>
      <input placeholder='Nombre (ej. "Familia Pérez")' value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-ink/30 bg-transparent p-2" required />
      <div className="flex items-center justify-between gap-3 border border-ink/30 p-2">
        <span>Cantidad de personas</span>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setSeats((n) => Math.max(1, n - 1))} className="h-9 w-9 border border-ink/30 text-xl leading-none" aria-label="Menos">−</button>
          <span className="w-6 text-center text-xl tabular-nums lining-nums">{seats}</span>
          <button type="button" onClick={() => setSeats((n) => Math.min(20, n + 1))} className="h-9 w-9 border border-ink/30 text-xl leading-none" aria-label="Más">+</button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border border-ink/30 p-2">
        <span>Idioma de la invitación</span>
        <div className="flex">
          {(["es", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`h-9 w-24 border border-ink/30 text-sm ${lang === l ? "bg-ink text-ivory" : ""}`}
            >
              {l === "es" ? "Español" : "English"}
            </button>
          ))}
        </div>
      </div>
      <input placeholder="WhatsApp con código de país (ej. 5493511234567)" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-ink/30 bg-transparent p-2" />
      <input placeholder="Nota interna (opcional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full border border-ink/30 bg-transparent p-2" />
      <div className="flex gap-2">
        <button disabled={saving} className="caps flex-1 bg-ink py-2 text-sm text-ivory disabled:opacity-50">
          {guest ? "Guardar" : "Agregar"}
        </button>
        {guest && <button type="button" onClick={onDone} className="border px-4 text-sm">Cancelar</button>}
      </div>
    </form>
  );
}

// Ayuda para instalar el panel como app.
// - Android/Chrome con instalación disponible: botón "Instalar app".
// - iPhone: pasos de Safari (Compartir → Agregar a inicio).
// - Otros navegadores de Android (Brave, etc.): pasos desde el menú ⋮.
type InstallEvent = Event & { prompt: () => Promise<void> };

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-ivory">{n}</span>
      <span>{children}</span>
    </li>
  );
}

function InstallHelp() {
  const [mode, setMode] = useState<"none" | "ios" | "android">("none");
  const [evt, setEvt] = useState<InstallEvent | null>(null);

  useEffect(() => {
    navigator.serviceWorker?.register("/sw.js", { scope: "/admin" }).catch(() => {});
    const ua = navigator.userAgent;
    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem("install-hint-dismissed") === "1";
    } catch {}
    const m = installed || dismissed ? "none" : /iphone|ipad|ipod/i.test(ua) ? "ios" : /android/i.test(ua) ? "android" : "none";
    const t = setTimeout(() => setMode(m), 0);

    const h = (e: Event) => {
      e.preventDefault();
      setEvt(e as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", h);
    return () => {
      clearTimeout(t);
      window.removeEventListener("beforeinstallprompt", h);
    };
  }, []);

  if (mode === "none") return null;
  const close = () => {
    try {
      localStorage.setItem("install-hint-dismissed", "1");
    } catch {}
    setMode("none");
  };

  return (
    <div className="paper relative mt-4 border border-dusty p-4 text-left text-[15px] shadow-sm">
      <button onClick={close} aria-label="Cerrar" className="absolute right-2 top-1 text-xl text-ink/75">
        ×
      </button>
      <p className="caps mb-3 text-xs">Instalá la app en tu celular</p>

      {mode === "android" && evt ? (
        <button
          onClick={() => {
            evt.prompt();
            setEvt(null);
          }}
          className="caps w-full bg-ink py-3 text-sm text-ivory"
        >
          Instalar app
        </button>
      ) : mode === "android" ? (
        <ol className="space-y-3">
          <Step n={1}>
            Tocá el menú <b>⋮</b> del navegador (arriba o abajo a la derecha).
          </Step>
          <Step n={2}>
            Elegí <b>Instalar app</b> o <b>Agregar a pantalla de inicio</b>.
          </Step>
          <Step n={3}>
            Confirmá. Te queda el ícono <b>Invitados A&amp;L</b> en el celular.
          </Step>
        </ol>
      ) : (
        <ol className="space-y-3">
          <Step n={1}>
            Abrí esta página en <b>Safari</b> (no desde WhatsApp ni Chrome).
          </Step>
          <Step n={2}>
            Tocá el botón <b>Compartir</b>{" "}
            <svg viewBox="0 0 24 24" className="inline h-5 w-5 -translate-y-0.5 text-[#0a84ff]" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 15V3M8 7l4-4 4 4" />
              <path d="M7 10H5v11h14V10h-2" />
            </svg>{" "}
            (abajo en el centro, o arriba a la derecha según el modelo). Si no lo ves, tocá los <b>tres puntitos ⋯</b>.
          </Step>
          <Step n={3}>
            Bajá y elegí <b>Agregar a inicio</b>{" "}
            <svg viewBox="0 0 24 24" className="inline h-5 w-5 -translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M12 8v8M8 12h8" />
            </svg>
            .
          </Step>
          <Step n={4}>
            Tocá <b>Agregar</b>. Te queda el ícono <b>Invitados A&amp;L</b> en la pantalla de inicio.
          </Step>
        </ol>
      )}

      <button onClick={close} className="mt-4 w-full border border-ink/30 py-2 text-sm">
        Ya la instalé
      </button>
    </div>
  );
}
