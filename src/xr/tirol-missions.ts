export type TirolRegion = "achensee" | "inntal" | "zillertal" | "reutte";

type TirolMission = {
  readonly title: string;
  readonly summary: string;
  readonly objectives: readonly { readonly place: string; readonly title: string }[];
};

export const TIROL_MISSIONS = {
  reutte: {
    title: "Akte Reutte · Das Echo aus dem Außerfern",
    summary: "Im Jahr 2186 fehlt Reutte im Bordatlas. Drei Fundstücke verraten, weshalb der Ort verschwunden scheint und wer den Funkspruch gesendet hat.",
    objectives: [
      { place: "Lechaschau", title: "Die nasse Karte bergen" },
      { place: "Reutte", title: "Das Stadtregister vergleichen" },
      { place: "Pflach", title: "Die Archivkapsel lesen" },
    ],
  },
  achensee: {
    title: "Ufervermessung am Achensee",
    summary: "Fliege drei Messpunkte an, um die Uferkarte zu aktualisieren.",
    objectives: [
      { place: "Achenkirch", title: "Messreihe starten" },
      { place: "Pertisau", title: "Uferlinie erfassen" },
      { place: "Maurach", title: "Messreihe abschließen" },
    ],
  },
  inntal: {
    title: "Uferwege im Inntal",
    summary: "Prüfe nach einem Hochwasser drei Abschnitte entlang des Inns aus der Luft.",
    objectives: [
      { place: "Völs", title: "Uferweg sichten" },
      { place: "Innsbruck", title: "Überflutete Stellen erfassen" },
      { place: "Hall in Tirol", title: "Zufahrt prüfen" },
    ],
  },
  zillertal: {
    title: "Funkcheck im Zillertal",
    summary: "Prüfe drei Funkstationen für die nächste Bergrettungsübung.",
    objectives: [
      { place: "Mayrhofen", title: "Testsignal senden" },
      { place: "Zell am Ziller", title: "Empfang prüfen" },
      { place: "Kaltenbach", title: "Funkcheck bestätigen" },
    ],
  },
} as const satisfies Record<TirolRegion, TirolMission>;
