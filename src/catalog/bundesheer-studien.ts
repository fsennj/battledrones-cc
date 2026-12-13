import inventory from "./bundesheer.json";

const logistics = "https://www.bundesheer.at/logistik";
const carrier = inventory.find(model => model.id === "heer-bvs10")!;

function reference(model: typeof inventory[number]) {
  if (model.id === "heer-bv206") return { source: carrier.source, sourceLabel: "Vergleichstyp beim Bundesheer · BvS10" };
  if (model.category === "Gebäude") return { source: logistics, sourceLabel: "Kontext des freien Entwurfs · Logistik" };
  if (model.category === "Figuren") return { source: "https://www.bundesheer.at/unser-heer/uniformen-und-abzeichen", sourceLabel: "Gestaltungsreferenz · Uniformen und Abzeichen" };
  return { source: model.source, sourceLabel: "Original beim Bundesheer" };
}

export const bundesheerStudies = [
  ...inventory.map(model => ({ ...model, ...reference(model), fit: false })),
  { id: "alpen-transporter", name: "Alpen-Transporter", category: "Radfahrzeuge",
    file: "faction-studies/aut/aut-alpen-transporter.glb", dimensions: [2.32, 6.2, 2.65], fit: true,
    description: "Frei entworfener Kenney-Transporter. Stirnkabine, Plane und Farbgebung greifen den Pinzgauer auf.",
    source: "https://www.bundesheer.at/aktuelles/2024/grundwehrdiener-zeigen-ihr-koennen", sourceLabel: "Gestaltungsreferenz · Pinzgauer" },
  { id: "alpine-logistikhalle", name: "Alpine Logistikhalle", category: "Gebäude",
    file: "faction-studies/aut/aut-alpen-logistikhalle.glb", dimensions: [14, 28, 8.2], fit: true,
    description: "Frei entworfene Kenney-Halle mit Holzgiebel, zwei Toren und verschneitem Dach.",
    source: logistics, sourceLabel: "Kontext des freien Entwurfs · Logistik" }
];
