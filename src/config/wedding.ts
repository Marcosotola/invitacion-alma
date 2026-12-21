// Datos de la boda. Todo el texto de la invitación sale de acá, en español e inglés.

export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

export const wedding = {
  bride: "Alma Lucero",
  groom: "Lucas Barrientos Fujikata",
  shortNames: "Alma & Lucas",
  // Fecha y hora local del evento (ISO con offset).
  date: "2027-07-09T16:00:00-06:00",
  location: {
    name: "The Vista at Cedar Hills Golf Club", // vacío = "Lugar a confirmar" / "Location to be announced"
    address: "10640 N Clubhouse Dr, Cedar Hills, UT 84062, USA",
    mapsUrl: "https://maps.app.goo.gl/jR6M6qkVohMd7pTF6",
  },
  schedule: [
    { time: { es: "16:00", en: "4:00 PM" }, es: "Ceremonia", en: "Ceremony" },
    { time: { es: "17:00", en: "5:00 PM" }, es: "Recepción", en: "Reception" },
  ],
  // Archivo de música en public/audio/. Si no existe, el botón no aparece.
  music: "/audio/musica.mp3",
};

const es = {
  htmlTitle: "Nuestra boda",
  ogDescription: "Viernes 9 de julio de 2027. Te esperamos.",
  // Sobre
  reserved: "Invitación reservada",
  person: "persona",
  people: "personas",
  open: "Abrir",
  // Portada
  together: "Junto a sus familias",
  and: "y",
  inviteYou: "te invitan a celebrar su boda",
  // Fecha
  saveTheDate: "Reservá la fecha",
  dateText: "Viernes 9 de julio de 2027",
  timeText: "16:00 hs",
  countdown: { days: "días", hours: "horas", min: "min", sec: "seg" },
  // Secciones
  where: "Dónde",
  locationTba: "Lugar a confirmar",
  viewMap: "Ver mapa",
  schedule: "Itinerario",
  dressCodeTitle: "Dress code",
  dressCode: "Formal de verano",
  kidsTitle: "Niños",
  kidsText: "¡Los niños son bienvenidos! Nos encantará que celebren este día con nosotros.",
  giftsTitle: "Regalos",
  giftsSubtitle: "Lluvia de sobres",
  giftsText:
    "El mejor regalo es compartir este día con ustedes. Si desean hacernos un obsequio, habrá una lluvia de sobres que recibiremos con mucho cariño.",
  quote: "",
  // Confirmación
  rsvpTitle: "Confirmá tu asistencia",
  rsvpBefore: "Antes del 20 de mayo de 2027",
  rsvpNoLink: "Usá el enlace personal que te enviamos para confirmar.",
  yes: "Asistiré",
  no: "No podré",
  howMany: "¿Cuántos asisten?",
  of: "de",
  messageLabel: "Mensaje para los novios (opcional)",
  confirm: "Confirmar",
  sending: "Enviando…",
  sendError: "No se pudo enviar. Probá de nuevo.",
  thanks: "¡Gracias!",
  confirmedSeats: (n: number) => `Confirmaste ${n} ${n === 1 ? "lugar" : "lugares"}. ¡Nos vemos!`,
  declined: "Lamentamos que no puedas venir. Gracias por avisarnos.",
  changeAnswer: "Cambiar respuesta",
  loading: "Cargando…",
  // WhatsApp desde el panel
  whatsapp: (name: string, link: string) =>
    `¡Hola ${name}! Queremos invitarte a nuestra boda 💍\n${link}`,
};

const en: typeof es = {
  htmlTitle: "Our wedding",
  ogDescription: "Friday, July 9, 2027. We hope to see you there.",
  reserved: "Reserved invitation",
  person: "guest",
  people: "guests",
  open: "Open",
  together: "Together with their families",
  and: "and",
  inviteYou: "invite you to celebrate their wedding",
  saveTheDate: "Save the date",
  dateText: "Friday, July 9, 2027",
  timeText: "4:00 PM",
  countdown: { days: "days", hours: "hours", min: "min", sec: "sec" },
  where: "Where",
  locationTba: "Location to be announced",
  viewMap: "View map",
  schedule: "Schedule",
  dressCodeTitle: "Dress code",
  dressCode: "Formal summer",
  kidsTitle: "Children",
  kidsText: "Children are welcome! We would love for them to celebrate this day with us.",
  giftsTitle: "Gifts",
  giftsSubtitle: "Envelope shower",
  giftsText:
    "Your presence is the greatest gift. If you wish to give us something, there will be an envelope box at the celebration, and we will receive it with much love.",
  quote: "",
  rsvpTitle: "Kindly RSVP",
  rsvpBefore: "By May 20, 2027",
  rsvpNoLink: "Please use the personal link we sent you to RSVP.",
  yes: "Joyfully accept",
  no: "Regretfully decline",
  howMany: "How many will attend?",
  of: "of",
  messageLabel: "A note for the couple (optional)",
  confirm: "Send RSVP",
  sending: "Sending…",
  sendError: "Something went wrong. Please try again.",
  thanks: "Thank you!",
  confirmedSeats: (n: number) => `You confirmed ${n} ${n === 1 ? "seat" : "seats"}. See you there!`,
  declined: "We're sorry you can't make it. Thank you for letting us know.",
  changeAnswer: "Change answer",
  loading: "Loading…",
  whatsapp: (name: string, link: string) =>
    `Hi ${name}! We would love for you to join us at our wedding 💍\n${link}`,
};

export const texts = { es, en };
export type Texts = typeof es;

// Rutas: español en /i/[id] y /, inglés en /en/i/[id] y /en
export const guestPath = (lang: Lang, id: string) => (lang === "en" ? `/en/i/${id}` : `/i/${id}`);
