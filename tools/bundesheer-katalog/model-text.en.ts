type StudyText = {
  id: string;
  name: string;
  description: string;
  category: string;
  sourceLabel: string;
};

const categories: Record<string, string> = {
  Radfahrzeuge: "Wheeled vehicles", Kettenfahrzeuge: "Tracked vehicles",
  Flugzeuge: "Aircraft", Hubschrauber: "Helicopters", Figuren: "Figures",
  Gebäude: "Buildings", Wasserfahrzeuge: "Watercraft", "Unbemannte Luftfahrzeuge": "Uncrewed aircraft"
};

const references: Record<string, string> = {
  "Original beim Bundesheer": "Original at the Austrian Armed Forces",
  "Vergleichstyp beim Bundesheer · BvS10": "Related vehicle at the Austrian Armed Forces · BvS10",
  "Kontext des freien Entwurfs · Logistik": "Background for this fictional design · logistics",
  "Gestaltungsreferenz · Uniformen und Abzeichen": "Design reference · uniforms and insignia",
  "Gestaltungsreferenz · Pinzgauer": "Design reference · Pinzgauer"
};

// Manufacturer and type designations such as MAN 14.280 and Pandur are proper names.
const names: Record<string, string> = {
  hx2: "HX2 recovery vehicle", "pandur-san": "Pandur armoured ambulance", bv206: "Bv 206 · comparison vehicle",
  m88: "M-88 armoured recovery vehicle", greif: "Greif armoured recovery vehicle",
  pionierpanzer: "Armoured engineering vehicle", "m109-rechenstelle": "M-109 fire direction vehicle",
  m109: "M-109 A5Ö self-propelled howitzer", m346: "M-346 FA · on order", c390: "C-390 · on order",
  alouette: "Alouette III · historical", gebirgsjaeger: "Mountain infantry soldier", pionier: "Combat engineer",
  sanitaet: "Combat medic", miliz: "Reserve soldier", jagdkommando: "Jagdkommando special forces soldier",
  pilotin: "Pilot", besatzung: "Vehicle crew member", kaserne: "Barracks accommodation", wache: "Guardhouse",
  hangar: "Aircraft hangar", werkstatt: "Army workshop", "san-station": "Medical station", magazin: "Equipment store",
  flachwasserboot: "Assault and shallow-water boat", transportboot: "Work and transport boat",
  hakenlader: "MAN 38.440 hooklift truck", faltstrasse: "Truck-mounted folding roadway",
  tracker: "Tracker · small UAV", mv4: "MV-4 clearance vehicle", mv10: "MV-10 clearance vehicle",
  "alpen-transporter": "Alpine transport truck", "alpine-logistikhalle": "Alpine logistics hall"
};

const armyDimensions = "Overall dimensions from the Austrian Armed Forces.";
const rotorDimensions = "Fuselage length and rotor diameter follow separate Austrian Armed Forces measurements.";
const standardDescription = "Approximate model dimensions based on the vehicle’s silhouette.";
const descriptions: Record<string, string> = {
  "steyr": "Width 2.50 m, length 6.36 m. Height with the canvas cover is a model estimate.",
  "pandur-evo": "Length 6.70 m and width 2.60 m. Overall height with the roof fitting is estimated.",
  "gebirgsjaeger": "Role study with a rolled mat above the helmet. Its overall height including the pack is 1.82 m.",
  "miliz": "Role study with a grey-green jacket, patterned trousers and a thigh pocket. Height with helmet is 1.82 m.",
  "kaserne": "Fictional three-storey timber building with a shallow gable roof, inspired by Feldbach. Dimensions follow the game’s building scale.",
  "werkstatt": "Fictional vehicle workshop with three bays, an open central door and clerestory glazing. Dimensions are design values.",
  "magazin": "Fictional store with concrete piers, two bay doors and a shallow metal roof. Dimensions are design values.",
  husar: "Short-wheelbase Husar with four vertical grille recesses, round headlamps and open wheel arches. " + armyDimensions,
  dingo: "Long cab with two large windows on each side and a short, sloping rear body. Approximate model dimensions.",
  "dingo-ac": "Short cab and long, square-sided equipment body with a small side window. " + armyDimensions,
  mammut: "Four-axle module carrier. Width excludes mirrors. Height includes the crane.",
  hx2: "10.80 m long and 2.60 m wide. The model shows the stowed boom at the lower end of the Austrian Armed Forces’ published height range of 3.80 to 4.00 m.",
  bvs10: "Two articulated body sections. " + armyDimensions,
  bv206: "Lighter comparison vehicle from the project’s asset guide.",
  ulan: armyDimensions,
  ef2000: "Wingspan, length and height from the Austrian Armed Forces.",
  hercules: "Four turboprop engines. " + armyDimensions,
  pc6: "Strut-braced high-wing aircraft. " + armyDimensions,
  pc7: "Low-wing aircraft with a tandem canopy. " + armyDimensions,
  da40: "Instrument flight trainer. Height is a model estimate.",
  m346: "M-346 FA with a 10.14 m wingspan according to Leonardo. The reference shows a demonstration aircraft.",
  c390: "Aircraft on order with a T-tail. Approximate model dimensions.",
  s70: "Length includes the rotor. The model shows the blades at rest.",
  aw169: "Five-blade rotor. Rotor diameter, overall length and height from the Austrian Armed Forces.",
  ab212: rotorDimensions, oh58: rotorDimensions,
  alouette: "Historical variant retired in 2024. Approximate model dimensions.",
  flachwasserboot: "Length and beam from the Austrian Armed Forces. Height and superstructure are estimated.",
  transportboot: "Length and beam from the Austrian Armed Forces. Height and superstructure are estimated.",
  hakenlader: "8×8 chassis. " + armyDimensions,
  faltstrasse: "Shown in transport configuration. Dimensions are estimates for the game model.",
  tracker: "Static exterior model with a twin-boom tail. Approximate model dimensions.",
  hydrema: "Shown in transport configuration. Length and width from the Austrian Armed Forces. Height is estimated.",
  pionierpanzer: "Excavator boom raised. The model dimensions include the arm and bucket in this pose.",
  mv4: "Photographed variant with a grab above the hull and projecting tines on the front plate. Approximate model dimensions.",
  mv10: "Sand-coloured photographed variant with a raised hood and visible chains on the transverse drum. Approximate model dimensions.",
  "alpen-transporter": "Original Kenney-based truck design. Its forward-control cab, canvas cover and paint scheme draw on the Pinzgauer.",
  "alpine-logistikhalle": "Original Kenney-based hall with a timber-clad gable, two bay doors and a snow-covered roof."
};
const figureDescription = "Including headgear, this figure is 4% taller than the 1.75 m reference person.";
const buildingDescription = "Fictional building designed for the game. Model dimensions include the roof.";

const photoDescriptions: Record<string, string> = {
  husar: "Husar protected utility vehicle in service", dingo: "Dingo 2 protected vehicle",
  "dingo-ac": "Dingo vehicle of the chemical, biological and radiological defence unit",
  mammut: "Mammut decontamination vehicle", steyr: "A driving school truck on rough terrain",
  man: "MAN 14.280 off-road truck", hx2: "HX2 heavy protected recovery vehicle",
  puch: "A Jagdkommando Sandviper vehicle", unimog: "Austrian Armed Forces Unimog U4000",
  pandur: "A Pandur armoured vehicle on the move", "pandur-evo": "Pandur Evolution personnel carrier at the Allentsteig training area",
  "pandur-san": "Pandur armoured ambulance", bvs10: "A Hägglunds all-terrain vehicle moving across rough ground",
  leopard: "Leopard 2A4 tank during training at Allentsteig", ulan: "Ulan infantry fighting vehicle at a training area",
  m88: "M-88 armoured recovery vehicle during training", greif: "Greif armoured recovery vehicle",
  pionierpanzer: "An armoured engineering vehicle moving a car during a demonstration",
  "m109-rechenstelle": "M-109 fire direction vehicle at a training area",
  m109: "M-109 A5Ö self-propelled howitzers at a training area", ef2000: "A Eurofighter in flight",
  hercules: "C-130 Hercules in flight", pc6: "Three Pilatus PC-6 Turbo Porters preparing for the AirPower air show",
  pc7: "Two Pilatus PC-7 Turbo Trainers in flight", da40: "Diamond DA40 NG trainer at its handover",
  m346: "Leonardo M-346 FA at the AirPower air show", c390: "Embraer C-390 transport aircraft",
  s70: "S-70 Black Hawk helicopter", aw169: "AW169 Lion helicopter", ab212: "Agusta Bell 212 helicopter",
  oh58: "Two Bell OH-58 Kiowas in flight, one with a special paint scheme", alouette: "An Alouette III landing in Aigen im Ennstal",
  flachwasserboot: "Engineers from Villach training in an assault and shallow-water boat",
  transportboot: "Engineers aboard a work and transport boat", hakenlader: "Unarmoured hooklift truck",
  faltstrasse: "Folding roadway on its carrier", tracker: "Presentation of the Tracker small UAV",
  hydrema: "Hydrema 910MCV-2 clearance vehicle", mv4: "MV-4 clearance vehicle", mv10: "MV-10 clearance vehicle"
};

export function englishStudy(model: StudyText) {
  const id = model.id.replace(/^heer-/, "");
  const name = names[id] ?? model.name;
  let description = descriptions[id] ?? standardDescription;
  if (model.category === "Figuren" && !descriptions[id]) description = figureDescription;
  if (model.category === "Gebäude" && !descriptions[id]) description = buildingDescription;
  return {
    name, description, category: categories[model.category] ?? "Other studies",
    sourceLabel: references[model.sourceLabel] ?? "Austrian Armed Forces reference", photoAlt: photoDescriptions[id] ?? name
  };
}
