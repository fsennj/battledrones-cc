import {additionalCountries} from "./ausbau";
import { catalogLanguage, categoryName, displayStudy, tr } from "./catalog-language";
import { countryReferences } from "./country-references";
import { studies } from "./studies";
import "./country-gallery.css";

const germanRegions = new Intl.DisplayNames(["de-AT"], {type:"region"});
const countries: Record<string, string> = {
  AT: "Österreich", DE: "Deutschland", CH: "Schweiz", IT: "Italien", LI: "Liechtenstein", HR: "Kroatien", BA: "Bosnien und Herzegowina", RS: "Serbien", ME: "Montenegro", AL: "Albanien", GR: "Griechenland",
  SK: "Slowakei", SI: "Slowenien", CZ: "Tschechien", HU: "Ungarn", FR: "Frankreich",
  GB: "Vereinigtes Königreich", PL: "Polen", US: "USA", ...Object.fromEntries(additionalCountries.map(code => [code,germanRegions.of(code)!])), BD: "Battle Drones · Spielwelt"
};

const austrianNotes: Record<string, string> = {
  Husar:"Protected wheeled vehicle.", "Dingo 2":"Protected wheeled vehicle.", "Pandur Evolution":"Compact 6×6 with an enclosed body.",
  Ulan:"Tracked infantry fighting vehicle.", "Leopard 2A4":"Heavy tracked vehicle.", "BvS10 Hägglunds":"Distinctive two-part silhouette.",
  "Unimog U4000-ÖBH":"High cab.", "Steyr 12M18":"Truck with a cargo bed.", "Eurofighter EF 2000":"Delta wings and canards.",
  "C-130 Hercules":"High-wing aircraft with four turboprop engines.", "Pilatus PC-7 Turbo Trainer":"Compact propeller trainer.",
  "M-346 FA":"On order. The cited report anticipated introduction from 2028.", "C-390":"The cited delivery plan scheduled the first Austrian aircraft for May 2028.",
  "S-70 Black Hawk":"Wide transport cabin with sliding side doors.", "AW169 Lion":"Compact cabin, wide cockpit glazing and a rounded nose.",
  "AB 212":"Official references include forest firefighting deployments in 2026.", "OH-58 Kiowa":"Listed in the official Austrian Armed Forces equipment catalog.",
  Dienstgrade:"The Austrian rank system distinguishes recruits, junior enlisted ranks, non-commissioned officers and officers. The official guide illustrates insignia on collars, field uniforms and peaked caps.",
  "Uniformen und Abzeichen":"The older solid-colour field uniform and the newer multicolour camouflage uniform represent different periods. The grey service dress is the formal variant. Berets and mountain caps offer further visual references."
};
const sloveneEquipment:Record<string,string>={Valuk:"si-valuk",Svarun:"si-svarun","PC-9M":"si-pc9","C-27J Spartan":"si-spartan","Bell 412":"si-bell412","AS532 Cougar":"si-cougar"};
const hungarianEquipment:Record<string,string>={"Leopard 2A7HU":"hu-leo7","KF41 Lynx":"hu-lynx","JAS 39 Gripen":"hu-gripenc","L-39NG Skyfox":"hu-skyfox","KC-390 Millennium":"hu-kc390","H145M":"hu-h145","H225M":"hu-h225"};
const slovakEquipment:Record<string,string>={"Leopard 2A4":"sk-leo","Patria AMV XP":"sk-patria","F-16 Block 70":"sk-f16c","UH-60M Black Hawk":"sk-hawk"};
const czechEquipment:Record<string,string>={"KBVP Pandur II":"cz-pandur","JAS 39 Gripen":"cz-gripenc","UH-1Y Venom":"cz-venom","AH-1Z Viper":"cz-viper"};
const swissEquipment:Record<string,string>={"Panzer 87 Leopard WE":"ch-leo","Piranha IIIC":"ch-fuehrung","Piranha IV":"ch-sappeur","PC-7":"ch-pc7","PC-21":"ch-pc21","F/A-18":"ch-hornetc",Cougar:"ch-cougar","Super Puma":"ch-superpuma"};
const usEquipment:Record<string,string>={"M1A2 Abrams SEPv3 (M1A2C)":"us-abrams","M1126 Stryker Infantry Carrier Vehicle":"us-stryker","F-16C/D Fighting Falcon":"us-f16","C-130J Super Hercules":"us-hercules","UH-60M Black Hawk":"us-blackhawk","CH-47F Chinook":"us-chinook"};
const polishEquipment:Record<string,string>={K2:"pl-k2","KTO Rosomak":"pl-rosomak","F-16 Jastrząb":"pl-f16","CASA C-295M":"pl-c295",AW149:"pl-aw149","S-70i Black Hawk":"pl-blackhawk"};
const britishEquipment:Record<string,string>={"Challenger 2":"gb-challenger","Challenger 3":"gb-challenger3",Foxhound:"gb-foxhound","Typhoon FGR4":"gb-typhoon","Atlas C1 (A400M)":"gb-atlas","Apache AH-64E":"gb-apache","Wildcat Mk1":"gb-wildcatarmy"};
const frenchEquipment:Record<string,string>={"VBMR Griffon":"fr-griffon",Rafale:"fr-rafale","A400M Atlas":"fr-atlas","NH90 Caïman TTH":"fr-nh90",Tigre:"fr-tigre"};
const frenchNotes:Record<string,string>={
  "Leclerc XLR":"Modernisation of the Leclerc. The references distinguish delivered vehicles from orders.",
  "VBMR Griffon":"Three-axle multi-role vehicle with a tall enclosed body; the first vehicle delivered under SCORPION.",
  Rafale:"French Air and Space Force land variants with a delta wing, close-coupled canards and a single fin.",
  "A400M Atlas":"High-wing transport with four propellers and a T-tail.",
  "NH90 Caïman TTH":"French Army transport helicopter with broad sliding doors. The DGA reported delivery of the last aircraft in this batch in February 2025.",
  Tigre:"Attack helicopter with a narrow fuselage and two seats in tandem.",
  Rangstruktur:"Examples include caporal, sergent, adjudant, lieutenant, capitaine and colonel. The Army guide illustrates insignia on chest or shoulder.",
  Uniformgestaltung:"Issue of the six-colour BME field uniform began in late 2024. The four-colour Centre-Europe pattern remains a reference for earlier uniforms."
};
function referenceText(ref: typeof countryReferences[number]) {
  if (catalogLanguage === "en" && ref.modelId) {
    const model = displayStudy(ref.modelId);
    return {name:model.name, detail:model.description, lang:"en"};
  }
  if(catalogLanguage==="en" && (ref.country==="SI" || ref.country==="HU" || ref.country==="CZ" || ref.country==="SK")){
    const id=(ref.country==="SI" ? sloveneEquipment : ref.country==="HU" ? hungarianEquipment : ref.country==="SK" ? slovakEquipment : czechEquipment)[ref.name];
    if(id)return {name:ref.name,detail:displayStudy(id).description,lang:"en"};
  }
  if(catalogLanguage==="en" && ref.country==="CH"){
    const id=swissEquipment[ref.name];
    if(id)return {name:ref.name,detail:displayStudy(id).description,lang:"en"};
    if(ref.name==="Dienstgrade und Uniform")return {name:"Ranks and uniforms",detail:"The Swiss Army illustrates insignia, grey service dress and camouflage field clothing in its uniform guides.",lang:"en"};
  }
  if(catalogLanguage==="en" && ref.country==="US"){
    const id=usEquipment[ref.name];
    if(id)return {name:ref.name,detail:displayStudy(id).description,lang:"en"};
    if(ref.name==="Rangstruktur")return {name:"Rank structure",detail:"The Army groups ranks into enlisted personnel, warrant officers and commissioned officers.",lang:"en"};
    if(ref.name==="Uniformgestaltung")return {name:"Uniform design",detail:"The Army guide illustrates OCP field clothing and the separate Army Green Service Uniform.",lang:"en"};
  }
  if(catalogLanguage==="en" && ref.country==="PL"){
    const id=polishEquipment[ref.name];
    if(id)return {name:ref.name,detail:displayStudy(id).description,lang:"en"};
    if(ref.name==="K2PL")return {name:ref.name,detail:"Separately ordered variant. The cited delivery schedule covers 2028–2030.",lang:"en"};
    if(ref.name==="Rangstruktur")return {name:"Rank structure",detail:"Polish law distinguishes enlisted personnel, non-commissioned officers and commissioned officers.",lang:"en"};
    if(ref.name==="Uniformgestaltung")return {name:"Uniform design",detail:"The illustrated guide shows field dress in Pantera camouflage with irregular green, brown and dark patches.",lang:"en"};
  }
  if(catalogLanguage==="en" && ref.country==="GB"){
    const id=britishEquipment[ref.name];
    if(id)return {name:ref.name,detail:displayStudy(id).description,lang:"en"};
    if(ref.name==="Rangstruktur")return {name:"Rank structure",detail:"The Army guide illustrates ranks from Private to Warrant Officer Class One and commissioned officers’ insignia.",lang:"en"};
    if(ref.name==="Uniformgestaltung")return {name:"Uniform design",detail:"Multi-Terrain Pattern combines soft-edged green, brown and sand colours. The uniform references show the field jacket and trousers.",lang:"en"};
  }
  if(catalogLanguage==="en" && ref.country==="FR" && frenchNotes[ref.name]){
    const name=ref.name==="Rangstruktur"?"Rank structure":ref.name==="Uniformgestaltung"?"Uniform design":ref.name;
    return {name,detail:frenchNotes[ref.name]!,lang:"en"};
  }
  if (catalogLanguage === "en" && ref.country === "AT" && austrianNotes[ref.name]) {
    const name = ref.name === "Uniformen und Abzeichen" ? "Uniforms and insignia" : ref.name === "Dienstgrade" ? "Ranks" : ref.name;
    return { name, detail: austrianNotes[ref.name]!, lang:"en" };
  }
  if(catalogLanguage==="en" && ref.country==="IT"){
    const detail:Record<string,string>={Ariete:"Heavy tracked vehicle.",Freccia:"Eight-wheel armoured vehicle.",Lince:"High-clearance protected 4×4.",Eurofighter:"Delta-wing aircraft in the Italian Air Force inventory.","F-35A":"Italian Air Force single-engine jet.",NH90:"Army transport helicopter.","HH-139A/B":"Rounded nose and large windows on the search-and-rescue helicopter."};
    if(detail[ref.name])return {name:ref.name,detail:detail[ref.name]!,lang:"en"};
  }
  return { name:ref.name, detail:ref.detail, lang:"de" };
}

export function installCountryGallery() {
  const panel = document.getElementById("country-catalog")!;
  const sources = document.getElementById("catalog-sources")!;
  const country = panel.querySelector<HTMLSelectElement>("#catalog-country")!;
  const category = panel.querySelector<HTMLSelectElement>("#catalog-category")!;
  const query = panel.querySelector<HTMLInputElement>("#catalog-search")!;
  const english = new Intl.DisplayNames(["en-GB"], {type:"region"});
  const countryName = (code:string) => tr(countries[code]!, code === "BD" ? "Battle Drones · game world" : english.of(code)!);
  for (const code of Object.keys(countries)) country.add(new Option(countryName(code), code));
  query.placeholder = tr("Modell oder Vorbild", "Model or reference");
  const initial = new URLSearchParams(location.search);
  const models = [...document.querySelectorAll<HTMLElement>(".rows > .row")].map(row => {
    const study = studies[row.id] ? displayStudy(row.id) : undefined;
    const title = row.querySelector("h3")?.textContent ?? row.id;
    return { row, country: study?.country ?? "BD", name: study?.name ?? title, description: study?.description ?? "",
      category: study?.category ?? (row.closest("#tab-buildings") ? "Gebäude" : "Einheiten") };
  });
  const germanEquipment=new Map<string,string[]>();
  for(const [id,model] of Object.entries(studies)){
    if(!id.startsWith("bw-") || !model.source || ["Gebäude","Figuren"].includes(model.category))continue;
    const ids=germanEquipment.get(model.source) ?? [];
    ids.push(id);
    germanEquipment.set(model.source,ids);
  }
  const italianEquipment:Record<string,string>={Ariete:"ariete",Freccia:"freccia",Lince:"lince",Eurofighter:"f2000","F-35A":"f35",NH90:"nh90","HH-139A/B":"hh139"};
  const sourceIntro=sources.querySelector("p")!;
  let active = false;
  const normal = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("de").replaceAll("ß", "ss");
  const refresh = () => {
    const code = country.value, search = normal(query.value.trim());
    const matches = (group: string, title: string) => (!category.value || category.value === group) && normal(title).includes(search);
    let visible = 0;
    for (const model of models) {
      model.row.hidden = model.country !== code || !matches(model.category, model.name + " " + model.description);
      if (!model.row.hidden) visible++;
    }
    const refs = countryReferences.filter(ref => ref.country === code).map(ref => ({...ref, ...referenceText(ref)})).filter(ref => matches(ref.category, ref.name + " " + ref.detail));
    sourceIntro.textContent=code==="LI" ? tr("Vorbilder der örtlichen Rettungsorganisationen und Gemeinden.", "References from local rescue organisations and municipalities.") : code==="DE"||code==="IT"||code==="FR"||code==="GB"||code==="PL"||code==="US"||code==="CH"||code==="SI"||code==="HR"||code==="BA"||code==="RS"||code==="ME"||code==="AL"||code==="GR"||additionalCountries.includes(code)
      ? tr("Amtliche Vorbilder. Verfügbare Außenmodelle sind beim jeweiligen Gerät verlinkt.",
        "Official references. Available exterior models are linked under the corresponding equipment.")
      : tr(sourceIntro.dataset.de!,code==="AT"?"Reference notes for future models. Links retain their original titles.":sourceIntro.dataset.en!);
    const list = sources.querySelector("ul")!;
    list.replaceChildren(...refs.map(ref => {
      const item = document.createElement("li"), name = document.createElement("strong");
      const kind = document.createElement("small"), detail = document.createElement("p");
      name.textContent = ref.name;
      kind.textContent = categoryName(ref.category);
      name.lang = detail.lang = ref.lang;
      detail.textContent = ref.detail;
      item.append(name, kind, detail);
      const linked=new Set<string>();
      for (const source of ref.sources) {
        const a = document.createElement("a");
        a.lang = "de"; a.href = source.url; a.textContent = source.label; a.target = "_blank"; a.rel = "noopener";
        item.append(a);
        const related=ref.modelId ?? (code==="SI" ? sloveneEquipment[ref.name] : code==="HU" ? hungarianEquipment[ref.name] : code==="SK" ? slovakEquipment[ref.name] : code==="CZ" ? czechEquipment[ref.name] : code==="CH" ? swissEquipment[ref.name] : code==="US" ? usEquipment[ref.name] : code==="PL" ? polishEquipment[ref.name] : code==="GB" ? britishEquipment[ref.name] : code==="FR" && frenchEquipment[ref.name]);
        const ids=related ? [related] : code==="DE" ? germanEquipment.get(source.url) : code==="IT" && italianEquipment[ref.name] ? ["it-"+italianEquipment[ref.name]] : [];
        for(const id of ids ?? []){
          if(linked.has(id))continue;
          linked.add(id);
          const modelLink=document.createElement("a");
          modelLink.href="#"+id;
          modelLink.textContent=tr("3D-Modell · ","3D model · ")+displayStudy(id).name;
          item.append(modelLink);
        }
      }
      return item;
    }));
    sources.hidden = refs.length === 0;
    panel.querySelector("#catalog-count")!.textContent = visible || refs.length
      ? tr(`${visible} drehbare 3D-Modelle · ${refs.length} Recherchevorlagen`, `${visible} interactive 3D models · ${refs.length} research references`) : tr("Keine Treffer für diese Auswahl.","No matches for this selection.");
    for (const tab of document.querySelectorAll<HTMLElement>("#tab-units, #tab-buildings, #tab-studies")) {
      tab.hidden = !tab.querySelector(".row:not([hidden])");
    }
  };
  function setCountry(code: string) {
    country.value = code;
    const groups = new Set([...models, ...countryReferences].filter(x => x.country === code).map(x => x.category));
    category.replaceChildren(new Option(tr("Alle Kategorien","All categories"), ""), ...[...groups].sort((a,b) => categoryName(a).localeCompare(categoryName(b),catalogLanguage)).map(x => new Option(categoryName(x), x)));
    const saved = initial.get("category");
    if (saved && groups.has(saved)) category.value = saved;
    query.value = initial.get("q") ?? "";
    initial.delete("category"); initial.delete("q");
    refresh();
  }
  country.onchange = () => { location.hash = "land-" + country.value.toLowerCase(); };
  category.onchange = refresh;
  query.oninput = refresh;
  return (hash: string): boolean => {
    const match = /^#land-([a-z]{2})$/i.exec(hash);
    const code = match?.[1]?.toUpperCase();
    const open = !!code && Object.hasOwn(countries, code);
    if (active && !open) {
      for (const m of models) m.row.hidden = false;
      sources.hidden = true;
    }
    active = open;
    document.body.classList.toggle("country-open", open);
    panel.hidden = !open;
    if (open) setCountry(code!);
    return open;
  };
}
