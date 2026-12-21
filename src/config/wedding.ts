// Datos de la boda. Todo el texto de la invitación sale de acá.
// TODO: confirmar fecha con Alma (una imagen dice viernes 9/7, la otra sábado 20/7).
export const wedding = {
  bride: "Alma Lucero",
  groom: "Lucas Barrientos Fujikata",
  shortNames: "Alma & Lucas",
  // Fecha y hora local del evento (ISO con offset).
  date: "2027-07-09T16:00:00-06:00",
  dateText: "Viernes 9 de julio de 2027",
  timeText: "16:00 hs",
  rsvpDeadlineText: "20 de mayo de 2027",
  location: {
    name: "Lugar a confirmar",
    address: "",
    mapsUrl: "",
  },
  schedule: [
    { time: "16:00", label: "Ceremonia" },
    { time: "17:00", label: "Recepción" },
  ],
  dressCode: "Formal de verano",
  gifts: {
    text: "El mejor regalo es que nos acompañes. Si querés hacernos un obsequio:",
    alias: "", // TODO: alias / CBU
  },
  quote: "",
};
