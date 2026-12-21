import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Lang } from "@/config/wedding";

export type Rsvp = "pending" | "yes" | "no";

export interface Guest {
  id: string;
  name: string; // "Familia Martínez" / "Juan y Ana"
  seats: number; // lugares reservados
  lang?: Lang; // idioma de su invitación (por defecto "es")
  phone?: string;
  notes?: string; // nota interna, solo la ve Alma
  rsvp: Rsvp;
  attending: number; // cuántos confirmaron
  message?: string; // mensaje del invitado
  respondedAt?: Timestamp | null;
  createdAt?: Timestamp;
}

const col = collection(db, "guests");

// ---- Invitado (público) ----
export async function getGuest(id: string): Promise<Guest | null> {
  const snap = await getDoc(doc(db, "guests", id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Guest) : null;
}

export async function submitRsvp(
  id: string,
  rsvp: "yes" | "no",
  attending: number,
  message: string
) {
  await updateDoc(doc(db, "guests", id), {
    rsvp,
    attending: rsvp === "yes" ? attending : 0,
    message: message.slice(0, 500),
    respondedAt: serverTimestamp(),
  });
}

// ---- Admin ----
export function watchGuests(cb: (g: Guest[]) => void, onError?: (e: Error) => void) {
  return onSnapshot(
    query(col, orderBy("createdAt", "desc")),
    (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Guest)),
    onError
  );
}

export function addGuest(data: { name: string; seats: number; lang: Lang; phone?: string; notes?: string }) {
  return addDoc(col, {
    ...data,
    rsvp: "pending",
    attending: 0,
    message: "",
    respondedAt: null,
    createdAt: serverTimestamp(),
  });
}

export function updateGuest(id: string, data: Partial<Omit<Guest, "id">>) {
  return updateDoc(doc(db, "guests", id), data);
}

export function removeGuest(id: string) {
  return deleteDoc(doc(db, "guests", id));
}
