// Datos de la boda. Todo el texto de la invitación sale de acá, en español e inglés.

export type Lang = "es" | "en";
export type FaqIcon = "clock" | "car" | "plate" | "guests" | "camera";
export const LANGS: Lang[] = ["es", "en"];

export const wedding = {
  bride: "Alma Lucero",
  groom: "Lucas Barrientos Fujikata",
  shortNames: "Alma & Lucas",
  // Fecha y hora local del evento (ISO con offset).
  date: "2027-07-09T16:30:00-06:00",
  location: {
    name: "The Vista at Cedar Hills Golf Club", // vacío = "Lugar a confirmar" / "Location to be announced"
    address: "10640 N Clubhouse Dr, Cedar Hills, UT 84062, USA",
    mapsUrl: "https://maps.app.goo.gl/jR6M6qkVohMd7pTF6",
  },
  schedule: [
    { time: { es: "16:30", en: "4:30 PM" }, es: "Ceremonia", en: "Ceremony" },
    { time: { es: "17:00", en: "5:00 PM" }, es: "Recepción", en: "Reception" },
  ],
  // Archivo de música en public/audio/. Si no existe, el botón no aparece.
  music: "/audio/musica.mp3",
  // Mesa de regalos. Vacío = no aparece el botón.
  registryUrl: "https://www.amazon.com/hz/wishlist/ls/24SYRT3HZPMBL",
  // Transferencias por Venmo (el link es el mismo que contiene el QR). url vacío = no aparece.
  venmo: {
    url: "https://venmo.com/code?user_id=3167892195508224720",
    qr: "/img/venmo-qr.png",
    name: "Alma Lucero",
    user: "@Alma-Lucero-6",
  },
};

export const dressCode = {
  wear: [
    { es: "Vestido largo", en: "Long dress" },
    { es: "Tacones", en: "Heels" },
    { es: "Zapatos formales", en: "Dress shoes" },
    { es: "Traje sastre", en: "Suit" },
    { es: "Camisa de manga larga", en: "Long-sleeved shirt" },
    { es: "Corbata, moño o tirantes", en: "Tie, bow tie or suspenders" },
  ],
  skip: [
    { es: "Vestido corto", en: "Short dress" },
    { es: "Sandalias y tenis", en: "Sandals and sneakers" },
    { es: "Playeras", en: "T-shirts" },
    { es: "Camisa de manga corta", en: "Short-sleeved shirt" },
    { es: "Mezclilla", en: "Denim" },
    { es: "Chamarras", en: "Casual jackets" },
  ],
  avoid: [
    { color: "#FFFFFF", es: "Blanco", en: "White" },
    { color: "#F8E9DD", es: "Marfil", en: "Ivory" },
    { color: "#E3CBB0", es: "Beige", en: "Beige" },
    { color: "#1B1B1B", es: "Negro", en: "Black" },
    { color: "#AE2B3A", es: "Rojos y borgoñas", en: "Reds and burgundies" },
    { color: "linear-gradient(90deg, #1C2E50 50%, #1F4529 50%)", es: "Colores muy oscuros", en: "Very dark colors" },
    { color: "linear-gradient(135deg, #FFFFFF, #D5D2CD)", es: "Tonos que en foto se vean blancos", en: "Shades that look white in photos" },
  ],
};

// Fotos. Guardar el archivo en public/img/fotos/ y poner acá la ruta, por ejemplo "/img/fotos/portada.jpg".
// Mientras esté vacío ("") se ve el espacio reservado.
export const photos = {
  cover: "/img/fotos/portada.jpg", // portada, vertical
  share: { url: "/img/fotos/compartir.jpg", width: 1024, height: 1024 }, // vista previa al compartir el link (WhatsApp)
  story: ["/img/fotos/historia-1.jpg", "/img/fotos/historia-2.jpg"], // polaroids de "Nuestra historia"
  galleryMain: "/img/fotos/galeria-principal.jpg", // galería: foto grande, horizontal
  gallery: [1, 2, 3, 4, 5, 6].map((n) => `/img/fotos/galeria-${n}.jpg`), // galería: verticales
  looks: [1, 2, 3, 4, 5, 6].map((n) => `/img/fotos/look-${n}.jpg`), // ejemplos de dress code, verticales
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
  saveTheDate: "Reserva la fecha",
  dateText: "Viernes 9 de julio de 2027",
  timeText: "16:30 hrs",
  countdown: { days: "días", hours: "horas", min: "min", sec: "seg" },
  // Historia
  storyTitle: "Nuestra historia",
  story: [
    "Con mucho amor, queremos compartir con ustedes uno de los días más especiales de nuestras vidas.",
    "Nuestra historia nos ha unido de una manera única, y hoy nos llena de felicidad poder celebrar nuestro amor rodeados de las personas que forman parte de ella.",
    "Gracias por acompañarnos y ser parte de este nuevo capítulo.",
  ],
  storySign: "Con cariño,",
  // Secciones
  where: "Dónde",
  locationTba: "Lugar a confirmar",
  viewMap: "Ver mapa",
  schedule: "Itinerario",
  dressCodeTitle: "Dress code",
  dressCode: "Formal",
  dressIntro:
    "Te invitamos a lucir tus mejores galas para celebrar con nosotros.",
  dressYes: "Sí",
  dressNo: "Evitar",
  colorsNo: "Colores que pedimos evitar",
  colorsReserved: "Nos reservamos el dorado y el amarillo.",
  showLooks: "Mira algunos ejemplos",
  hideLooks: "Ocultar ejemplos",
  galleryTitle: "Galería",
  photoCover: "Foto de portada",
  photo: "Foto",
  photoLook: "Ejemplo",
  kidsTitle: "Niños",
  kidsText: "¡Los niños son bienvenidos! Nos encantará que celebren este día con nosotros.",
  giftsTitle: "Regalos",
  giftsSubtitle: "Lluvia de sobres",
  giftsText:
    "El mejor regalo es compartir este día con ustedes. Si desean hacernos un obsequio, habrá una lluvia de sobres que recibiremos con mucho cariño.",
  registryTitle: "Mesa de regalos",
  registryText: "Si prefieren elegir algo, también les compartimos nuestra lista en Amazon.",
  registryButton: "Ver mesa de regalos",
  transferTitle: "Transferencia",
  transferText: "Si prefieren hacernos una transferencia, pueden escanear este código o abrir Venmo desde el celular.",
  transferQr: "Código QR de Venmo de",
  transferButton: "Abrir Venmo",
  quote: "",
  // Preguntas frecuentes
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      icon: "clock",
      q: "¿Con cuánta anticipación conviene llegar?",
      a: "Recomendamos llegar entre 15 y 20 minutos antes de la ceremonia para que puedan encontrar su lugar y acomodarse con tranquilidad. ¡Queremos comenzar puntualmente!",
    },
    {
      icon: "car",
      q: "¿Hay estacionamiento en el lugar?",
      a: "¡Sí! Hay estacionamiento disponible justo al frente del salón para que nuestros invitados puedan estacionar cómodamente.",
    },
    {
      icon: "plate",
      q: "¿Va a haber cena y bebidas?",
      a: "¡Por supuesto! Tendremos una cena estilo buffet para compartir una linda velada con todos nuestros invitados. También habrá bebidas durante la celebración.",
    },
    {
      icon: "guests",
      q: "¿Puedo llevar acompañante?",
      a: "Debido a la organización y capacidad del lugar, solo podremos recibir a las personas que figuran en cada invitación. Si tienes alguna duda sobre tus acompañantes, no dudes en consultarnos.",
    },
    {
      icon: "camera",
      q: "¿Puedo tomar fotos durante la ceremonia?",
      a: "Nos encantaría que disfruten cada momento con nosotros. Durante la ceremonia les pedimos que mantengan sus celulares guardados y permitan que nuestro fotógrafo capture esos momentos especiales. Después de la ceremonia, ¡son bienvenidos a tomar todas las fotos que quieran!",
    },
  ] as { icon: FaqIcon; q: string; a: string }[],
  // Confirmación
  rsvpTitle: "Confirma tu asistencia",
  rsvpBefore: "Antes del 20 de mayo de 2027",
  rsvpNoLink: "Usa el enlace personal que te enviamos para confirmar.",
  yes: "Asistiré",
  no: "No podré",
  howMany: "¿Cuántos asisten?",
  of: "de",
  messageLabel: "Mensaje para los novios (opcional)",
  confirm: "Confirmar",
  sending: "Enviando…",
  sendError: "No se pudo enviar. Intenta de nuevo.",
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
  timeText: "4:30 PM",
  countdown: { days: "days", hours: "hours", min: "min", sec: "sec" },
  storyTitle: "Our story",
  story: [
    "With so much love, we want to share with you one of the most special days of our lives.",
    "Our story has brought us together in a unique way, and today we are filled with joy to celebrate our love surrounded by the people who are part of it.",
    "Thank you for joining us and being part of this new chapter.",
  ],
  storySign: "With love,",
  where: "Where",
  locationTba: "Location to be announced",
  viewMap: "View map",
  schedule: "Schedule",
  dressCodeTitle: "Dress code",
  dressCode: "Formal",
  dressIntro: "We invite you to dress in your finest to celebrate with us.",
  dressYes: "Yes",
  dressNo: "Please avoid",
  colorsNo: "Colors to avoid",
  colorsReserved: "Gold and yellow are reserved for us.",
  showLooks: "See some examples",
  hideLooks: "Hide examples",
  galleryTitle: "Gallery",
  photoCover: "Cover photo",
  photo: "Photo",
  photoLook: "Example",
  kidsTitle: "Children",
  kidsText: "Children are welcome! We would love for them to celebrate this day with us.",
  giftsTitle: "Gifts",
  giftsSubtitle: "Envelope shower",
  giftsText:
    "Your presence is the greatest gift. If you wish to give us something, there will be an envelope box at the celebration, and we will receive it with much love.",
  registryTitle: "Gift registry",
  registryText: "If you would rather choose something, we are also sharing our Amazon list.",
  registryButton: "View gift registry",
  transferTitle: "Venmo",
  transferText: "If you prefer to send a gift by transfer, you can scan this code or open Venmo on your phone.",
  transferQr: "Venmo QR code for",
  transferButton: "Open Venmo",
  quote: "",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      icon: "clock",
      q: "How early should I arrive?",
      a: "We recommend arriving 15 to 20 minutes before the ceremony so you can find your seat and settle in comfortably. We want to start right on time!",
    },
    {
      icon: "car",
      q: "Is parking available at the venue?",
      a: "Yes! Parking is available right in front of the venue so our guests can park comfortably.",
    },
    {
      icon: "plate",
      q: "Will food and drinks be provided?",
      a: "Of course! We will have a buffet-style dinner to share a lovely evening with all our guests. Drinks will also be served during the celebration.",
    },
    {
      icon: "guests",
      q: "Can I bring a plus-one?",
      a: "Due to planning and venue capacity, we can only welcome the people included on each invitation. If you have any questions about your guests, please don't hesitate to ask us.",
    },
    {
      icon: "camera",
      q: "Can I take photos during the ceremony?",
      a: "We would love for you to enjoy every moment with us. During the ceremony, we ask that you keep your phones away and let our photographer capture those special moments. After the ceremony, you are welcome to take all the photos you want!",
    },
  ],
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
