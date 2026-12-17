/* Hier kommt alles zusammen: Knöpfe, Tabelle, Verkehr und Diagramme.

   Der Weg eines Falls steht in der Funktion schickeLos.
   Die Regeln stehen in pruefung.js, die Daten in daten.js und alle Wörter in texte.js. */

const FELDER = ["quelle", "datum", "fahrer", "fahrzeug", "schuld", "schaden"];
const PAUSE = 560; // Millisekunden zwischen zwei Fahrzeugen

const tabelle = document.querySelector("#faelle tbody");
const meldung = document.getElementById("meldung");
const startKnopf = document.getElementById("start_knopf");
const formular = document.getElementById("eigener_fall");
const pruefKnopf = formular.querySelector("button");
const antwort = document.getElementById("antwort");
const ersterHinweis = antwort.textContent;

let datenbank = [];      // alle gespeicherten Fälle
let unterwegs = [];      // geprüfte Fälle, die gerade zur Datenbank fahren
let wartende = [];       // ungeklärte Fälle auf dem Parkplatz
let zaehler = {};        // die Zahlen auf den Schildern
let fahrten = 0;         // wie viele Fahrten gerade laufen
let importiert = false;  // ist der Import schon einmal gelaufen?
let eigeneZeile = null;  // die Tabellenzeile des zuletzt selbst eingetippten Falls


/* ---------- Anzeige ---------- */

function warte(millisekunden) {
  return new Promise(function (weiter) { setTimeout(weiter, millisekunden); });
}


// Schreibt eine Zahl auf die Schilder der Karte, zum Beispiel "3 Fälle".
function setzeZahl(schild, zahl) {
  zaehler[schild] = zahl;
  for (const text of document.querySelectorAll("[data-zahl='" + schild + "']")) {
    text.textContent = zahl === 1 ? WORT.einFall : WORT.mehrereFaelle.replace("{zahl}", zahl);
  }
}


function beschriftePruefschild(text, art) {
  for (const schild of document.querySelectorAll(".pruefschild")) {
    schild.dataset.art = art;
    schild.querySelector("text").textContent = text;
  }
}


// Zeigt am Prüfschild das Ergebnis und stellt es danach wieder zurück.
// Kommt vorher schon das nächste Ergebnis, wird der alte Wecker abgestellt.
let wecker = 0;
function zeigeUrteil(text, art) {
  clearTimeout(wecker);
  beschriftePruefschild(text, art);
  wecker = setTimeout(function () { beschriftePruefschild(WORT.pruefung, ""); }, PAUSE - 60);
}


// Baut für einen Fall eine Zeile in der Tabelle.
function baueZeile(fall) {
  const zeile = document.createElement("tr");
  for (const feld of FELDER.concat("ergebnis")) {
    const zelle = document.createElement("td");
    zelle.dataset.feld = feld;
    zelle.textContent = fall[feld] || "";
    zeile.append(zelle);
  }
  tabelle.append(zeile);
  return zeile;
}


function zelleVon(zeile, feld) {
  return zeile.querySelector("[data-feld='" + feld + "']");
}


// Schreibt in die letzte Spalte, was mit dem Fall passiert. "art" bestimmt die Farbe.
function zeigeErgebnis(zeile, art, text) {
  zeile.dataset.art = art;
  zelleVon(zeile, "ergebnis").textContent = text;
}


// Schreibt einen neuen Wert in ein Feld und markiert ihn gelb, wenn er vorher anders war.
function trageEin(zeile, feld, wert) {
  const zelle = zelleVon(zeile, feld);
  if (zelle.textContent === wert) return;
  const marke = document.createElement("mark");
  marke.textContent = wert;
  zelle.replaceChildren(marke);
  zelle.classList.remove("fehlt");
}


// Nach der Prüfung sehen alle Daten und Beträge gleich aus: 09.05.2025 und 1.120,80 €.
function zeigeSaubereWerte(zeile, geprueft) {
  trageEin(zeile, "datum", geprueft.datum.split("-").reverse().join(WORT.datumstrenner));
  trageEin(zeile, "schaden", alsEuro(geprueft.schaden));
}


// Zählt mit, wie viele Fahrten laufen. Solange es welche gibt, sind die großen Knöpfe gesperrt.
function zaehleFahrten(aenderung) {
  fahrten = fahrten + aenderung;
  startKnopf.setAttribute("aria-disabled", fahrten > 0);
  pruefKnopf.setAttribute("aria-disabled", fahrten > 0);
  if (fahrten === 0 && importiert) ziehBilanz();
}


function ziehBilanz() {
  const offen = wartende.some(function (wartender) { return wartender.fall.antwort; }); // noch jemand zum Nachfragen?
  const gespeichert = datenbank.length - GESPEICHERT.length;
  if (offen) {
    meldung.textContent = WORT.bilanz
      .replace("{gespeichert}", gespeichert)
      .replace("{doppelt}", zaehler.doppelt)
      .replace("{offen}", wartende.length);
  } else {
    meldung.textContent = WORT.allesGeklaert;
  }
}


/* ---------- Der Weg eines Falls ---------- */

// Erst zur Prüfung fahren, dann prüfen, dann die richtige Abfahrt nehmen.
async function schickeLos(fall, zeile) {
  zaehleFahrten(1);
  zeigeErgebnis(zeile, "unterwegs", WORT.unterwegs);
  const fahrzeug = baueFahrzeug(fall.fahrzeug);
  await fahre(fahrzeug, fall.quelle === "Word" ? "word" : "excel");

  const geprueft = pruefeFall(fall);
  if (geprueft.fehler.length > 0) {
    await stelleAufParkplatz(fall, zeile, fahrzeug, geprueft.fehler);
  } else if (istDoppelt(geprueft, datenbank.concat(unterwegs))) {
    await sortiereAus(zeile, fahrzeug);
  } else {
    zeigeUrteil(WORT.inOrdnung, "gut");
    zeigeSaubereWerte(zeile, geprueft);
    await bringeInDieDatenbank(geprueft, zeile, fahrzeug, "speichern", 0);
  }
  zaehleFahrten(-1);
}


async function bringeInDieDatenbank(geprueft, zeile, fahrzeug, strasse, bucht) {
  unterwegs.push(geprueft);
  fahrzeug.dataset.art = "gut";
  await fahre(fahrzeug, strasse, bucht);
  fahrzeug.remove();
  unterwegs = unterwegs.filter(function (anderer) { return anderer !== geprueft; });

  datenbank.push(geprueft);
  setzeZahl("datenbank", datenbank.length);
  zeigeErgebnis(zeile, "gut", WORT.gespeichert);
  zeichneDiagramme(datenbank);
}


async function sortiereAus(zeile, fahrzeug) {
  zeigeUrteil(WORT.doppeltSchild, "doppelt");
  zeigeErgebnis(zeile, "doppelt", WORT.doppelt);
  fahrzeug.dataset.art = "doppelt";
  await fahre(fahrzeug, "doppelt", 0);
  fahrzeug.remove();
  setzeZahl("doppelt", zaehler.doppelt + 1);
}


// Ein Fall mit Lücken wird nicht gelöscht und nicht geraten. Er wartet, bis jemand nachfragt.
async function stelleAufParkplatz(fall, zeile, fahrzeug, fehler) {
  const gruende = fehler.map(function (einer) { return einer.grund; });
  zeigeUrteil(gruende[0], "offen");
  zeigeErgebnis(zeile, "offen", gruende.join(", "));
  for (const einer of fehler) zelleVon(zeile, einer.feld).classList.add("fehlt");

  // die erste freie Bucht suchen
  let bucht = 0;
  while (wartende.some(function (anderer) { return anderer.bucht === bucht; })) bucht++;
  const wartender = { fall: fall, zeile: zeile, fahrzeug: fahrzeug, bucht: bucht };
  wartende.push(wartender);

  fahrzeug.dataset.art = "offen";
  await fahre(fahrzeug, "ungeklaert", bucht);
  setzeZahl("ungeklaert", wartende.length);

  if (fall.antwort) {
    const knopf = document.createElement("button");
    knopf.type = "button";
    knopf.textContent = WORT.nachfragen;
    knopf.addEventListener("click", function () { klaere(wartender); });
    zelleVon(zeile, "ergebnis").append(knopf);
  }
}


function verlasseParkplatz(wartender) {
  wartende = wartende.filter(function (anderer) { return anderer !== wartender; });
  setzeZahl("ungeklaert", wartende.length);
}


// Trägt die Antwort der Disposition ein, prüft noch einmal und lässt den Fall weiterfahren.
async function klaere(wartender) {
  const fall = Object.assign({}, wartender.fall, wartender.fall.antwort);
  const zeile = wartender.zeile;
  zaehleFahrten(1);
  verlasseParkplatz(wartender);

  for (const feld in wartender.fall.antwort) trageEin(zeile, feld, fall[feld]);
  const geprueft = pruefeFall(fall);
  zeigeSaubereWerte(zeile, geprueft);
  zeigeErgebnis(zeile, "unterwegs", WORT.unterwegs);

  // Der geklickte Knopf ist jetzt weg. Für die Tastatur geht es beim nächsten weiter.
  (tabelle.querySelector("button") || pruefKnopf).focus({ preventScroll: true });

  // Erst mit der Antwort ist der Fall vollständig. Vielleicht gibt es ihn schon.
  if (istDoppelt(geprueft, datenbank.concat(unterwegs))) {
    wartender.fahrzeug.remove();
    zeigeErgebnis(zeile, "doppelt", WORT.doppelt);
    setzeZahl("doppelt", zaehler.doppelt + 1);
  } else {
    await bringeInDieDatenbank(geprueft, zeile, wartender.fahrzeug, "weiter", wartender.bucht);
  }
  zaehleFahrten(-1);
}


/* ---------- Die beiden großen Knöpfe ---------- */

// "Import starten"
async function importiere() {
  if (fahrten > 0) return;
  stelleZurueck();
  importiert = true;
  zaehleFahrten(1); // steht für den ganzen Import, damit die Knöpfe bis zum Ende gesperrt bleiben
  meldung.textContent = WORT.importLaeuft;

  // Auf dem Handy liegt die Karte zum Teil unter dem Bildschirmrand, dann rückt sie ins Bild.
  document.querySelector(".karte." + aktuelleKarte()).scrollIntoView({ block: "nearest" });

  const zeilen = tabelle.querySelectorAll("tr");
  const laufende = [];
  for (let i = 0; i < EINGANG.length; i++) {
    const schild = EINGANG[i].quelle === "Word" ? "word" : "excel";
    setzeZahl(schild, zaehler[schild] - 1);
    laufende.push(schickeLos(EINGANG[i], zeilen[i])); // nicht warten, das nächste fährt hinterher
    await warte(PAUSE);
  }
  await Promise.all(laufende); // erst hier warten, bis alle angekommen sind

  startKnopf.textContent = WORT.nochEinmal;
  startKnopf.classList.add("leise");
  zaehleFahrten(-1);
}


// "Prüfen" schickt den eingetippten Fall auf die Straße.
async function pruefeEigenenFall(ereignis) {
  ereignis.preventDefault(); // sonst würde der Browser die Seite neu laden
  if (fahrten > 0) return;
  raeumeEigenenFallWeg();

  const fall = { quelle: WORT.vonIhnen };
  for (const feld of FELDER.slice(1)) fall[feld] = formular.elements[feld].value.trim();
  eigeneZeile = baueZeile(fall);
  antwort.textContent = WORT.eigenerFaehrt;
  await schickeLos(fall, eigeneZeile);

  if (eigeneZeile.dataset.art === "gut") {
    antwort.textContent = WORT.eigenerGespeichert;
  } else if (eigeneZeile.dataset.art === "doppelt") {
    antwort.textContent = WORT.eigenerDoppelt;
  } else {
    antwort.textContent = WORT.eigenerWartet.replace("{grund}", zelleVon(eigeneZeile, "ergebnis").textContent);
  }
}


// Wurde der letzte eigene Fall nicht gespeichert, macht er Platz für den nächsten Versuch.
function raeumeEigenenFallWeg() {
  if (eigeneZeile === null || eigeneZeile.dataset.art === "gut") return;
  const wartender = wartende.find(function (einer) { return einer.zeile === eigeneZeile; });
  if (wartender) {
    wartender.fahrzeug.remove();
    verlasseParkplatz(wartender);
  }
  eigeneZeile.remove();
}


// Alles auf Anfang: Tabelle wie im Eingang, Datenbank wie vor dem Import.
function stelleZurueck() {
  datenbank = GESPEICHERT.slice();
  wartende = [];
  eigeneZeile = null;
  antwort.textContent = ersterHinweis;
  tabelle.replaceChildren();
  EINGANG.forEach(baueZeile);
  for (const fahrzeug of document.querySelectorAll(".fahrzeug")) fahrzeug.remove();

  const ausWord = EINGANG.filter(function (fall) { return fall.quelle === "Word"; }).length;
  setzeZahl("word", ausWord);
  setzeZahl("excel", EINGANG.length - ausWord);
  setzeZahl("doppelt", 0);
  setzeZahl("ungeklaert", 0);
  setzeZahl("datenbank", datenbank.length);
  beschriftePruefschild(WORT.pruefung, "");
  zeichneDiagramme(datenbank);
}


// Wird ein Tablet gedreht, gilt die andere Karte. Alle Fahrzeuge ziehen mit um.
// Wer gerade fährt, bekommt seinen Platz beim nächsten Bild von selbst.
function ziehUm() {
  for (const fahrzeug of document.querySelectorAll(".fahrzeug")) setzeAufKarte(fahrzeug);
  for (const wartender of wartende) stelleHin(wartender.fahrzeug, "ungeklaert", 1, wartender.bucht);
}


/* ---------- Die Laster mit den Angaben eines Falls ---------- */

// Der Laster mit dem Datum fährt erst in die Lücke, wenn die Straße auf dem Bildschirm zu sehen ist.
// Bis dahin trägt die Kolonne die Klasse "wartet". Damit schiebt stil.css den Laster aus dem Bild.
const kolonne = document.querySelector(".kolonne");
if ("IntersectionObserver" in window) { // sehr alte Browser kennen ihn nicht, dort steht der Laster gleich in der Lücke
  kolonne.classList.add("wartet");
  const beobachter = new IntersectionObserver(function (meldungen) {
    const zuSehen = meldungen.some(function (eine) { return eine.isIntersecting; });
    if (!zuSehen) return;
    kolonne.classList.remove("wartet");
    beobachter.disconnect(); // einmal genügt
  }, { threshold: 0.6 }); // es zählt, sobald 60 Prozent der Straße im Bild sind
  beobachter.observe(kolonne);
}


/* ---------- Start ---------- */

stelleZurueck();
startKnopf.addEventListener("click", importiere);
formular.addEventListener("submit", pruefeEigenenFall);
SCHMAL.addEventListener("change", ziehUm);
