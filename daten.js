/* Die Daten für den Nachbau.

   Alle Fälle sind erfunden. Statt Namen und Kennzeichen stehen hier nur Nummern,
   denn echte Unfalldaten gehören nicht ins Netz. */


// So heißen die Fahrzeugarten im Programm und bei den Zeichnungen in index.html.
const ARTEN = ["LKW", "Bus", "PKW"];


// Diese neun Fälle liegen im Eingang, so unordentlich wie in echten Listen.
// "antwort" ist das, was die Disposition sagt, wenn man nachfragt.
const EINGANG_DEUTSCH = [
  { quelle: "Excel", datum: "11.03.2025", fahrer: "Fahrer 12", fahrzeug: "LKW 07", schuld: "eigen", schaden: "1.480,50 €" },
  { quelle: "Word",  datum: "9.5.25",     fahrer: "Fahrer 19", fahrzeug: "LKW 03", schuld: "fremd", schaden: "1.120,80 Euro" },
  { quelle: "Excel", datum: "",           fahrer: "Fahrer 08", fahrzeug: "LKW 15", schuld: "eigen", schaden: "2.310,00 €",
    antwort: { datum: "05.08.2025" } },
  { quelle: "Excel", datum: "2025-04-22", fahrer: "Fahrer 31", fahrzeug: "Bus 02", schuld: "fremd", schaden: "640" },
  { quelle: "Excel", datum: "11.03.2025", fahrer: "Fahrer 12", fahrzeug: "LKW 07", schuld: "eigen", schaden: "1.480,50 €" },
  { quelle: "Excel", datum: "7.10.25",    fahrer: "",          fahrzeug: "LKW 11", schuld: "fremd", schaden: "5200",
    antwort: { fahrer: "Fahrer 22" } },
  { quelle: "Word",  datum: "19.06.2025", fahrer: "Fahrer 31", fahrzeug: "PKW 04", schuld: "eigen", schaden: "385,90 €" },
  { quelle: "Excel", datum: "14.11.2025", fahrer: "Fahrer 25", fahrzeug: "Bus 05", schuld: "eigen", schaden: "ca. 900",
    antwort: { schaden: "912,40 €" } },
  { quelle: "Excel", datum: "02.09.2025", fahrer: "Fahrer 17", fahrzeug: "LKW 09", schuld: "fremd", schaden: "760,00 €" }
];

// Dieselben neun Fälle für die englische Seite, mit englischer Schreibweise
const EINGANG_ENGLISCH = [
  { quelle: "Excel", datum: "11/03/2025", fahrer: "Driver 12", fahrzeug: "Truck 07", schuld: "own",   schaden: "€1,480.50" },
  { quelle: "Word",  datum: "9/5/25",     fahrer: "Driver 19", fahrzeug: "Truck 03", schuld: "other", schaden: "1,120.80 euros" },
  { quelle: "Excel", datum: "",           fahrer: "Driver 08", fahrzeug: "Truck 15", schuld: "own",   schaden: "€2,310.00",
    antwort: { datum: "05/08/2025" } },
  { quelle: "Excel", datum: "2025-04-22", fahrer: "Driver 31", fahrzeug: "Bus 02",   schuld: "other", schaden: "640" },
  { quelle: "Excel", datum: "11/03/2025", fahrer: "Driver 12", fahrzeug: "Truck 07", schuld: "own",   schaden: "€1,480.50" },
  { quelle: "Excel", datum: "7/10/25",    fahrer: "",          fahrzeug: "Truck 11", schuld: "other", schaden: "5200",
    antwort: { fahrer: "Driver 22" } },
  { quelle: "Word",  datum: "19/06/2025", fahrer: "Driver 31", fahrzeug: "Car 04",   schuld: "own",   schaden: "€385.90" },
  { quelle: "Excel", datum: "14/11/2025", fahrer: "Driver 25", fahrzeug: "Bus 05",   schuld: "own",   schaden: "about 900",
    antwort: { schaden: "€912.40" } },
  { quelle: "Excel", datum: "02/09/2025", fahrer: "Driver 17", fahrzeug: "Truck 09", schuld: "other", schaden: "€760.00" }
];

const EINGANG = SPRACHE === "en" ? EINGANG_ENGLISCH : EINGANG_DEUTSCH;


// Diese Fälle stehen schon in der Datenbank. Für die Diagramme reichen drei Angaben.
const GESPEICHERT = [
  { datum: "2023-01-17", fahrzeug: "LKW 04", schaden: 1240.00 },
  { datum: "2023-01-30", fahrzeug: "LKW 11", schaden: 2875.50 },
  { datum: "2023-02-21", fahrzeug: "PKW 02", schaden: 690.00 },
  { datum: "2023-03-08", fahrzeug: "LKW 15", schaden: 3410.20 },
  { datum: "2023-05-16", fahrzeug: "PKW 06", schaden: 455.00 },
  { datum: "2023-06-27", fahrzeug: "Bus 03", schaden: 1980.00 },
  { datum: "2023-08-09", fahrzeug: "PKW 02", schaden: 820.40 },
  { datum: "2023-10-12", fahrzeug: "LKW 07", schaden: 2260.00 },
  { datum: "2023-11-06", fahrzeug: "Bus 01", schaden: 1575.00 },
  { datum: "2023-11-23", fahrzeug: "PKW 04", schaden: 930.00 },
  { datum: "2023-12-14", fahrzeug: "LKW 09", schaden: 3120.00 },

  { datum: "2024-01-09", fahrzeug: "LKW 03", schaden: 2045.00 },
  { datum: "2024-01-25", fahrzeug: "Bus 02", schaden: 1310.75 },
  { datum: "2024-01-31", fahrzeug: "PKW 06", schaden: 780.00 },
  { datum: "2024-02-19", fahrzeug: "LKW 12", schaden: 4150.00 },
  { datum: "2024-03-05", fahrzeug: "PKW 01", schaden: 620.00 },
  { datum: "2024-03-28", fahrzeug: "LKW 08", schaden: 1895.00 },
  { datum: "2024-04-17", fahrzeug: "PKW 04", schaden: 540.00 },
  { datum: "2024-06-11", fahrzeug: "LKW 15", schaden: 2730.00 },
  { datum: "2024-07-24", fahrzeug: "Bus 05", schaden: 990.30 },
  { datum: "2024-09-18", fahrzeug: "LKW 02", schaden: 1460.00 },
  { datum: "2024-10-02", fahrzeug: "LKW 11", schaden: 3385.00 },
  { datum: "2024-10-29", fahrzeug: "PKW 02", schaden: 710.00 },
  { datum: "2024-12-05", fahrzeug: "LKW 07", schaden: 2190.00 },
  { datum: "2024-12-19", fahrzeug: "Bus 03", schaden: 1640.00 },

  { datum: "2025-01-14", fahrzeug: "LKW 05", schaden: 1890.00 },
  { datum: "2025-01-22", fahrzeug: "LKW 10", schaden: 1305.00 },
  { datum: "2025-02-13", fahrzeug: "PKW 01", schaden: 725.00 }
];
