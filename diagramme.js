/* Die drei Diagramme. Sie rechnen jedes Mal neu aus, was in der Datenbank steht. */

let jahre = []; // die Jahre, für die es gerade Zeilen gibt


// Aus 1480.5 wird "1.480,50 €", auf der englischen Seite "€1,480.50".
function alsEuro(zahl, nachkomma = 2) {
  const text = zahl.toLocaleString(WORT.zahlen, { minimumFractionDigits: nachkomma, maximumFractionDigits: nachkomma });
  return WORT.betrag.replace("{zahl}", text);
}


// Zählt den Schaden einer Liste von Fällen zusammen.
function summe(faelle) {
  let ergebnis = 0;
  for (const fall of faelle) ergebnis = ergebnis + fall.schaden;
  return ergebnis;
}


// Welche Jahre kommen vor? Ein Set behält jeden Wert nur einmal.
function alleJahre(faelle) {
  const liste = faelle.map(function (fall) { return fall.datum.slice(0, 4); });
  return [...new Set(liste)].sort();
}


// Legt die leeren Diagramme an: eine Zeile je Jahr und einen Balken je Fahrzeugart.
function legeDiagrammeAn() {
  let zeilen = "<tr><td></td>";
  for (const monat of WORT.monate) zeilen += "<th title='" + monat + "'>" + monat[0] + "</th>";
  zeilen += "</tr>";
  for (const jahr of jahre) {
    zeilen += "<tr><th>" + jahr + "</th>";
    for (let monat = 1; monat <= 12; monat++) {
      zeilen += "<td data-monat='" + jahr + "-" + String(monat).padStart(2, "0") + "'></td>";
    }
    zeilen += "</tr>";
  }
  document.getElementById("monate").innerHTML = zeilen;

  document.getElementById("jahre").innerHTML = jahre.map(leererBalken).join("");
  document.getElementById("arten").innerHTML = Object.values(WORT.arten).map(leererBalken).join("");
}

function leererBalken(name) {
  return "<li><span>" + name + "</span><i></i><b></b></li>";
}


// Setzt Länge und Beschriftung der Balken. Die ganze Breite steht für "voll".
// Ist ein Wert noch größer, bekommt er die ganze Breite.
function setzeBalken(id, werte, voll) {
  const groesster = Math.max(voll, ...werte);
  document.querySelectorAll("#" + id + " li").forEach(function (zeile, nummer) {
    zeile.style.setProperty("--laenge", werte[nummer] / groesster);
    zeile.querySelector("b").textContent = alsEuro(werte[nummer], 0);
  });
}


function zeichneDiagramme(faelle) {
  // Kommt ein neues Jahr dazu, braucht es eine neue Zeile.
  const vorhandene = alleJahre(faelle);
  if (vorhandene.join() !== jahre.join()) {
    jahre = vorhandene;
    legeDiagrammeAn();
  }

  // Unfälle je Monat: je mehr, desto dunkler das Feld
  for (const feld of document.querySelectorAll("#monate [data-monat]")) {
    const anzahl = faelle.filter(function (fall) { return fall.datum.startsWith(feld.dataset.monat); }).length;
    feld.textContent = anzahl || "";
    feld.dataset.stufe = Math.min(anzahl, 4);
  }

  // Schaden je Jahr: alles zusammenzählen
  const summen = jahre.map(function (jahr) {
    return summe(faelle.filter(function (fall) { return fall.datum.startsWith(jahr); }));
  });
  setzeBalken("jahre", summen, 25000);

  // Schaden im Schnitt: zusammenzählen und durch die Anzahl teilen
  const schnitte = ARTEN.map(function (art) {
    const passende = faelle.filter(function (fall) { return fahrzeugArt(fall.fahrzeug) === art; });
    return summe(passende) / passende.length;
  });
  setzeBalken("arten", schnitte, 2500);
}
