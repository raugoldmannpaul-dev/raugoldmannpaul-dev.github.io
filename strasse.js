/* Der Verkehr auf der Karte.

   Die Straßen sind unsichtbare Linien in index.html, zum Beispiel "quer_excel".
   Der Browser kann für jede Linie sagen, wo man nach 100 oder 200 Pixeln steht.
   Genau das nutzt die Funktion stelleHin. */

const TEMPO = 330;            // Pixel pro Sekunde
const ABSTAND_PARKPLATZ = 22; // Pixel zwischen zwei Parkbuchten
const SCHMAL = window.matchMedia("(max-width: 899px)"); // dieselbe Grenze wie in stil.css


// Auf schmalen Bildschirmen gilt die Karte, die von oben nach unten läuft.
function aktuelleKarte() {
  return SCHMAL.matches ? "hoch" : "quer";
}


// Setzt ein Fahrzeug auf die Karte, die man gerade sieht.
function setzeAufKarte(fahrzeug) {
  fahrzeug.karte = aktuelleKarte();
  document.getElementById(fahrzeug.karte + "_verkehr").append(fahrzeug);
}


// Baut ein Fahrzeug. Aus "LKW 07" wird ein LKW, Unbekanntes wird ein PKW.
function baueFahrzeug(name) {
  const fahrzeug = document.createElementNS("http://www.w3.org/2000/svg", "use");
  fahrzeug.setAttribute("href", "#" + (fahrzeugArt(name) || "PKW"));
  fahrzeug.classList.add("fahrzeug");
  setzeAufKarte(fahrzeug);
  return fahrzeug;
}


// Stellt ein Fahrzeug an eine Stelle der Straße. Bei "anteil" ist 0 der Anfang und 1 das Ende.
// "bucht" ist die Nummer der Parkbucht. Bei 0 bleibt es in der Mitte der Straße.
function stelleHin(fahrzeug, strasse, anteil, bucht) {
  const linie = document.getElementById(fahrzeug.karte + "_" + strasse);
  const laenge = linie.getTotalLength();
  const hier = linie.getPointAtLength(laenge * anteil);

  // Aus einem Punkt kurz davor und einem kurz danach ergibt sich, wohin das Fahrzeug zeigt.
  const davor = linie.getPointAtLength(Math.max(laenge * anteil - 1, 0));
  const danach = linie.getPointAtLength(Math.min(laenge * anteil + 1, laenge));
  const winkel = Math.atan2(danach.y - davor.y, danach.x - davor.x) * 180 / Math.PI;

  // Zum Parken schert es auf dem letzten Viertel aus, beim Losfahren auf dem ersten wieder ein.
  let seitlich = 0;
  if (strasse === "ungeklaert") seitlich = Math.max(0, anteil * 4 - 3);
  if (strasse === "weiter") seitlich = Math.max(0, 1 - anteil * 4);
  const versatz = seitlich * bucht * ABSTAND_PARKPLATZ;
  const x = fahrzeug.karte === "hoch" ? hier.x + versatz : hier.x;
  const y = fahrzeug.karte === "hoch" ? hier.y : hier.y + versatz;

  fahrzeug.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + winkel + ")");
}


// Fährt ein Fahrzeug eine Straße entlang und meldet sich, wenn es angekommen ist.
function fahre(fahrzeug, strasse, bucht = 0) {
  const laenge = document.getElementById(fahrzeug.karte + "_" + strasse).getTotalLength();
  const dauer = laenge / TEMPO * 1000;
  const beginn = performance.now();

  return new Promise(function (angekommen) {
    // Ohne Fahrt geht es direkt ans Ziel, wenn jemand im Betriebssystem wenig Bewegung eingestellt
    // hat oder gerade ein anderer Tab offen ist. Dort zeichnet der Browser keine Bilder.
    const ohneBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ohneBewegung || document.hidden) {
      stelleHin(fahrzeug, strasse, 1, bucht);
      angekommen();
      return;
    }

    function naechstesBild(jetzt) {
      const anteil = Math.min(Math.max(jetzt - beginn, 0) / dauer, 1);
      stelleHin(fahrzeug, strasse, anteil, bucht);
      if (anteil < 1) requestAnimationFrame(naechstesBild);
      else angekommen();
    }
    requestAnimationFrame(naechstesBild);
  });
}
