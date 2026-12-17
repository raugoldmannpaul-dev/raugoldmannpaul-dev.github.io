/* Die Prüfregeln.

   Diese Datei weiß nichts von der Seite. Ein Fall geht hinein,
   das Ergebnis der Prüfung kommt heraus. */


// Liest ein Datum und gibt es immer in der Form 2025-03-11 zurück.
// Versteht 11.03.2025, 11/03/2025, 7.10.25 und 2025-04-22. Bei allem anderen kommt null zurück.
function leseDatum(text) {
  const tagZuerst = text.match(/^(\d{1,2})[./](\d{1,2})[./]([12]\d{3}|\d{2})$/);
  const jahrZuerst = text.match(/^([12]\d{3})-(\d{1,2})-(\d{1,2})$/);
  let tag, monat, jahr;

  if (tagZuerst) {
    tag = Number(tagZuerst[1]);
    monat = Number(tagZuerst[2]);
    jahr = Number(tagZuerst[3]);
    if (jahr < 100) jahr = jahr + 2000;
  } else if (jahrZuerst) {
    jahr = Number(jahrZuerst[1]);
    monat = Number(jahrZuerst[2]);
    tag = Number(jahrZuerst[3]);
  } else {
    return null;
  }

  // JavaScript macht aus dem 31. Februar den 3. März.
  // Kommt ein anderer Tag oder Monat heraus, gibt es das Datum also nicht.
  const probe = new Date(jahr, monat - 1, tag);
  if (probe.getDate() !== tag || probe.getMonth() !== monat - 1) return null;

  return jahr + "-" + String(monat).padStart(2, "0") + "-" + String(tag).padStart(2, "0");
}


// Das heutige Datum in derselben Form. Weil das Jahr vorn steht, kann man zwei Daten
// direkt vergleichen: "2025-12-31" ist kleiner als "2026-01-01".
function heute() {
  const jetzt = new Date();
  return leseDatum(jetzt.getDate() + "." + (jetzt.getMonth() + 1) + "." + jetzt.getFullYear());
}


// Liest einen Betrag und gibt ihn als Zahl zurück.
// Versteht die deutsche Schreibweise 1.480,50 € und die englische €1,480.50.
// Verwechseln kann man sie nicht: Bei den Cent stehen höchstens zwei Ziffern, zwischen den
// Tausendern immer drei. Bei "ca. 900" fehlt eine genaue Zahl, dann kommt null zurück.
// Die Währung darf vorn oder hinten stehen, als €, Euro oder EUR.
function leseBetrag(text) {
  const zahl = text.replace(/^(€|EUR)|(€|euros?|EUR)$/i, "").trim();
  const deutsch = /^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/;
  const englisch = /^(\d{1,3}(,\d{3})+|\d+)(\.\d{1,2})?$/;

  // JavaScript trennt die Cent mit einem Punkt ab und kennt keine Tausenderzeichen.
  if (deutsch.test(zahl)) return Number(zahl.replaceAll(".", "").replace(",", "."));
  if (englisch.test(zahl)) return Number(zahl.replaceAll(",", ""));
  return null;
}


// Welche Art ist gemeint? Aus "LKW 07" oder "lkw 7" wird "LKW", auf der englischen Seite auch aus "Truck 07".
function fahrzeugArt(name) {
  const klein = name.toLowerCase();
  return ARTEN.find(function (art) {
    return klein.startsWith(WORT.arten[art].toLowerCase()) || klein.startsWith(art.toLowerCase());
  });
}


// Prüft einen ganzen Fall. In der Liste "fehler" steht, was fehlt oder unklar ist.
// Ist sie leer, darf der Fall in die Datenbank.
function pruefeFall(fall) {
  const datum = leseDatum(fall.datum);
  const schaden = leseBetrag(fall.schaden);
  const fehler = [];

  if (fall.datum === "") {
    fehler.push({ feld: "datum", grund: WORT.datumFehlt });
  } else if (datum === null) {
    fehler.push({ feld: "datum", grund: WORT.datumUngueltig });
  } else if (datum > heute()) {
    fehler.push({ feld: "datum", grund: WORT.datumZukunft });
  }
  if (fall.fahrer === "") fehler.push({ feld: "fahrer", grund: WORT.fahrerFehlt });
  if (fall.fahrzeug === "") fehler.push({ feld: "fahrzeug", grund: WORT.fahrzeugFehlt });
  if (fall.schuld === "") fehler.push({ feld: "schuld", grund: WORT.schuldFehlt });
  if (fall.schaden === "") {
    fehler.push({ feld: "schaden", grund: WORT.schadenFehlt });
  } else if (schaden === null) {
    fehler.push({ feld: "schaden", grund: WORT.schadenUnklar });
  }

  return {
    datum: datum,
    fahrer: fall.fahrer,
    fahrzeug: fall.fahrzeug,
    schuld: fall.schuld,
    schaden: schaden,
    fehler: fehler
  };
}


// Ein Fall ist doppelt, wenn Datum, Fahrer und Fahrzeug schon einmal zusammen gespeichert sind.
// Ob jemand "LKW 07" oder "lkw 07" schreibt, ist dabei egal.
function istDoppelt(fall, datenbank) {
  return datenbank.some(function (alt) { return schluessel(alt) === schluessel(fall); });
}

function schluessel(fall) {
  return [fall.datum, fall.fahrer, fall.fahrzeug].join("|").toLowerCase();
}
