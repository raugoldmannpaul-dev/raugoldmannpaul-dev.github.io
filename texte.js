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
    importLaeuft: "Die Fälle werden geprüft.",
    bilanz: "Gespeichert: {gespeichert}, doppelt: {doppelt}, ungeklärt: {offen}. Wählen Sie in der Tabelle „Nachfragen“, um die fehlenden Angaben zu ergänzen.",
    allesGeklaert: "Alle Fälle aus dem Eingang sind geklärt. Das Diagramm zeigt nun den gesamten Schaden für 2025.",
    nochEinmal: "Erneut starten",

    // Antworten auf den eigenen Fall
    eigenerFaehrt: "Ihr Fall wird geprüft.",
    eigenerGespeichert: "Ihr Fall wurde gespeichert und ist in der Auswertung enthalten.",
    eigenerDoppelt: "Ein Fall mit demselben Datum, Fahrer und Fahrzeug ist bereits vorhanden.",
    eigenerWartet: "Ihr Fall wurde nicht gespeichert und wartet auf dem Parkplatz. Grund: {grund}. Bitte korrigieren Sie die Angaben und prüfen Sie den Fall erneut."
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
    inOrdnung: "Passed",
    doppeltSchild: "Duplicate",

    unterwegs: "in transit",
    gespeichert: "saved",
    doppelt: "duplicate",
    nachfragen: "Request",
    vonIhnen: "You",

    datumFehlt: "Date missing",
    datumUngueltig: "Invalid date",
    datumZukunft: "Date in the future",
    fahrerFehlt: "Driver missing",
    fahrzeugFehlt: "Vehicle missing",
    schuldFehlt: "Fault missing",
    schadenFehlt: "Damage missing",
    schadenUnklar: "Damage unclear",

    importLaeuft: "The cases are being checked.",
    bilanz: "Saved: {gespeichert}, duplicates: {doppelt}, pending: {offen}. Select “Request” in the table to add the missing details.",
    allesGeklaert: "All new cases have been resolved. The chart now shows the total damage for 2025.",
    nochEinmal: "Start again",

    eigenerFaehrt: "Your case is being checked.",
    eigenerGespeichert: "Your case has been saved and is included in the charts.",
    eigenerDoppelt: "A case with the same date, driver and vehicle already exists.",
    eigenerWartet: "Your case has not been saved and is waiting in the car park. Reason: {grund}. Please correct the details and check the case again."
  }
};

const SPRACHE = document.documentElement.lang;
const WORT = TEXTE[SPRACHE];
