// Datos de la boda. Todo el texto de la invitación sale de acá.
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
    title: "Lluvia de sobres",
    text: "El mejor regalo es compartir este día con ustedes. Si desean hacernos un obsequio, habrá una lluvia de sobres que recibiremos con mucho cariño.",
  },
  quote: "",
  // Archivo de música en public/audio/. Si no existe, el botón no aparece.
  music: "/audio/musica.mp3",
  musicCredit: "Música: “Forever Yours” · Stock Music Links (CC BY 4.0)",
};
