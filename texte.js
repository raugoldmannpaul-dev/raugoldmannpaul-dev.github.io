/* Alles, was das Programm selbst schreibt, einmal deutsch und einmal englisch.

   Die festen Texte stehen in index.html (deutsch) und english.html (englisch).
   Ganz oben steht dort auch die Sprache: <html lang="de"> oder <html lang="en">.
   Wörter in geschweiften Klammern ersetzt das Programm, zum Beispiel {offen} durch 3. */

const TEXTE = {
  de: {
    // Schreibweisen
    zahlen: "de-DE",
    betrag: "{zahl} €",
    datumstrenner: ".",
    monate: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    arten: { LKW: "LKW", Bus: "Bus", PKW: "PKW" },
    einFall: "1 Fall",
    mehrereFaelle: "{zahl} Fälle",

    // Schild an der Prüfung
    pruefung: "Prüfung",
    inOrdnung: "In Ordnung",
    doppeltSchild: "Doppelt",

    // letzte Spalte der Tabelle
    unterwegs: "unterwegs",
    gespeichert: "gespeichert",
    doppelt: "doppelt",
    nachfragen: "Nachfragen",
    vonIhnen: "Sie",

    // Gründe, warum ein Fall warten muss
    datumFehlt: "Datum fehlt",
    datumUngueltig: "Datum ungültig",
    datumZukunft: "Datum in der Zukunft",
    fahrerFehlt: "Fahrer fehlt",
    fahrzeugFehlt: "Fahrzeug fehlt",
    schuldFehlt: "Schuld fehlt",
    schadenFehlt: "Schaden fehlt",
    schadenUnklar: "Schaden unklar",

    // Meldungen neben dem großen Knopf
    importLaeuft: "Die Fälle fahren zur Prüfung.",
    bilanz: "Gespeichert: {gespeichert}, doppelt: {doppelt}, ungeklärt: {offen}. Klicken Sie in der Tabelle auf „Nachfragen“.",
    allesGeklaert: "Alle Fälle aus dem Eingang sind geklärt. Der Schaden für 2025 steht jetzt vollständig im Diagramm.",
    nochEinmal: "Noch einmal",

    // Antworten auf den eigenen Fall
    eigenerFaehrt: "Ihr Fall fährt zur Prüfung.",
    eigenerGespeichert: "Ihr Fall ist gespeichert und zählt in der Auswertung mit.",
    eigenerDoppelt: "Diesen Fall gibt es schon, mit demselben Datum, Fahrer und Fahrzeug.",
    eigenerWartet: "Ihr Fall wartet auf dem Parkplatz. Grund: {grund}. Ändern Sie ihn und prüfen Sie noch einmal."
  },

  en: {
    zahlen: "en-GB",
    betrag: "€{zahl}",
    datumstrenner: "/",
    monate: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    arten: { LKW: "Truck", Bus: "Bus", PKW: "Car" },
    einFall: "1 case",
    mehrereFaelle: "{zahl} cases",

    pruefung: "Check",
    inOrdnung: "All good",
    doppeltSchild: "Duplicate",

    unterwegs: "on the road",
    gespeichert: "saved",
    doppelt: "duplicate",
    nachfragen: "Ask",
    vonIhnen: "You",

    datumFehlt: "Date missing",
    datumUngueltig: "Date invalid",
    datumZukunft: "Date in the future",
    fahrerFehlt: "Driver missing",
    fahrzeugFehlt: "Vehicle missing",
    schuldFehlt: "Fault missing",
    schadenFehlt: "Damage missing",
    schadenUnklar: "Damage unclear",

    importLaeuft: "The cases are on their way to the check.",
    bilanz: "Saved: {gespeichert}, duplicate: {doppelt}, unclear: {offen}. Click “Ask” in the table.",
    allesGeklaert: "All the new cases are sorted out. The chart now shows the full damage for 2025.",
    nochEinmal: "Run it again",

    eigenerFaehrt: "Your case is on its way to the check.",
    eigenerGespeichert: "Your case is saved and now counts in the charts.",
    eigenerDoppelt: "This case is already there, with the same date, driver and vehicle.",
    eigenerWartet: "Your case is waiting in the car park. Reason: {grund}. Change it and check it again."
  }
};

const SPRACHE = document.documentElement.lang;
const WORT = TEXTE[SPRACHE];
