const roles: Record<string,string> = {
  harvester:"Sammelt Schrott und Kristalle und liefert sie beim Hauptquartier oder beim nächsten Depot ab.",
  scout:"Schnelle, unbewaffnete Aufklärungsdrohne mit großer Sichtweite.",
  stinger:"Schneller leichter Panzer für Bodenziele.", "flak-crawler":"Fahrzeug zur Abwehr von Flugeinheiten.",
  mortar:"Artillerie mit hoher Reichweite und Flächenschaden.", mastodon:"Schwerer Panzer mit hoher Trefferpunktzahl.",
  lancer:"Schwebepanzer für Boden- und Luftziele. Kann Gewässer überqueren.",
  wasp:"Flugdrohne für Angriffe auf Bodenziele.", raptor:"Abfangdrohne für den Luftkampf.",
  hornet:"Schwerer Bomber gegen Bodeneinheiten und Gebäude.", mender:"Reparaturdrohne für verbündete Einheiten und Gebäude.",
  trooper:"Günstiger Infanterietrupp aus fünf Robotern.", "rocket-squad":"Infanterietrupp aus drei Raketenrobotern.",
  sniper:"Zweierteam mit großer Reichweite gegen Infanterie.", condor:"Unbewaffnetes Transportschiff für zwei Infanterietrupps.",
  goliath:"Großer Laufroboter und mobile Basis. Im verankerten Zustand dient er als Außenposten.",
  hq:"Kommandozentrale und erste Abgabestelle für Schrott. Produziert Harvester.",
  "fab-plant":"Fahrzeugfabrik für die Produktion von Bodeneinheiten.", airpad:"Flugfeld für die Drohnenproduktion.",
  "assembly-bay":"Montagehalle für Roboterinfanterie.", "tech-lab":"Forschungslabor für die Freischaltung fortgeschrittener Einheiten.",
  gantry:"Montageportal für den Bau des Goliath.", depot:"Abgabestelle nahe den Schrott- und Kristallfeldern.",
  turret:"Stationäre Verteidigung für Boden- und Luftziele.", "sam-site":"Stationäre Luftabwehr mit hoher Reichweite.",
  radar:"Radarstation zur Aufklärung des umliegenden Geländes.", uplink:"Einnehmbares Relais für Sicht, Schrott und Befehlsenergie.",
  "supply-crate":"Versorgungskiste, die per Fallschirm auf der Karte landet."
};
const labels: Record<string,string> = {
  Scrap:"Schrott", HP:"TP", Speed:"Tempo", Sight:"Sichtweite", "Heal/s":"Reparatur/s", DPS:"Schaden/s",
  Range:"Reichweite", Hits:"Ziele", Build:"Bauzeit", "Ground + air":"Boden und Luft", Ground:"Boden", Air:"Luft",
  Unarmed:"Unbewaffnet", First:"Erste Lieferung", Every:"Intervall", Warning:"Vorwarnung", Lasts:"Dauer",
  Capture:"Einnahmezeit", Zone:"Radius", Hover:"Schwebeeinheit", Infantry:"Infanterie",
  "light armour":"Leicht gepanzert", "medium armour":"Mittel gepanzert", "heavy armour":"Schwer gepanzert",
  "⚗ Needs Tech Lab":"⚗ Forschungslabor erforderlich", "Scrap drop-off":"Schrottannahme", "One per side":"Einmal pro Partei",
  "Always visible":"Stets sichtbar", Capturable:"Einnehmbar", "Announced to both sides":"Für beide Seiten angekündigt",
  "Strong against":"Stark gegen", "Weak against":"Schwach gegen", Builds:"Produziert", Unlocks:"Schaltet frei", Needs:"Voraussetzungen",
  "Fab Plant":"Fahrzeugfabrik", Airpad:"Flugfeld", "Assembly Bay":"Montagehalle", Gantry:"Montageportal", "Tech Lab":"Forschungslabor",
  HQ:"Hauptquartier", Turret:"Geschützturm", "SAM Site":"Luftabwehrstellung", "Uplink relay":"Funkrelais", "Supply crate":"Versorgungskiste"
};
function tag(text:string) {
  if (labels[text]) return labels[text];
  const squad = /^squad of (\d+)$/.exec(text);
  if (squad) return "Trupp mit " + squad[1] + " Robotern";
  const carries = /^Carries (\d+) squads$/.exec(text);
  if (carries) return "Platz für " + carries[1] + " Trupps";
  if (text.startsWith("Needs ")) return "Benötigt " + text.slice(6).split(/ (or|and) /).map(s => s==="or" ? "oder" : s==="and" ? "und" : labels[s] ?? s).join(" ");
  return text;
}
// Keep the original game's detailed feature and weapon notes available, including balances calculated at runtime.
export function localizeGameCards() {
  for (const row of document.querySelectorAll<HTMLElement>("#tab-units .row, #tab-buildings .row")) {
    const role=row.querySelector<HTMLElement>(".role");
    if (role && roles[row.id]) role.textContent=roles[row.id]!;
    for (const el of row.querySelectorAll(".stats span,.stats b,.tags .tag,.matchups h4,.matchups a")) {
      el.textContent=tag(el.textContent ?? "");
    }
    const notes=row.querySelectorAll(".weapon,.features");
    if (notes.length) {
      const details=document.createElement("details"), summary=document.createElement("summary");
      details.className="source-notes";
      summary.textContent="Spielmechanik im Original (Englisch)";
      notes[0]!.before(details);
      details.append(summary);
      for (const note of notes) { note.setAttribute("lang","en"); details.append(note); }
    }
  }
}
