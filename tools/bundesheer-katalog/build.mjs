import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import {writeCatalogue} from "./standalone.mjs";

const root = new URL("../../", import.meta.url);
const file = path => new URL(path, root);
const greece = process.argv.includes("--gr");
const albania = process.argv.includes("--al");
const montenegro = process.argv.includes("--me");
const serbia = process.argv.includes("--rs");
const bosnia = process.argv.includes("--ba");
const croatia = process.argv.includes("--hr");
const liechtenstein = process.argv.includes("--li");
const slovenia = process.argv.includes("--si");
const hungary = process.argv.includes("--hu");
const slovak = process.argv.includes("--sk");
const czech = process.argv.includes("--cz");
const swiss = process.argv.includes("--ch");
const usa = process.argv.includes("--us");
const poland = process.argv.includes("--pl");
const britain = process.argv.includes("--gb");
const france = process.argv.includes("--fr");
const italy = process.argv.includes("--it");
const germany = process.argv.includes("--de");
const readRows = async name => JSON.parse(await readFile(file("src/catalog/" + name + ".json"), "utf8"));
const seriesCountry=greece?"GR":albania?"AL":montenegro?"ME":serbia?"RS":bosnia?"BA":croatia?"HR":liechtenstein?"LI":slovenia?"SI":hungary?"HU":slovak?"SK":czech?"CZ":swiss?"CH":usa?"US":poland?"PL":britain?"GB":"FR";
const seriesDirectory=greece?"griechenland":albania?"albanien":montenegro?"montenegro":serbia?"serbien":bosnia?"bosnien-herzegowina":croatia?"kroatien":liechtenstein?"liechtenstein":slovenia?"slowenien":hungary?"ungarn":slovak?"slowakei":czech?"tschechien":swiss?"schweiz":usa?"usa":poland?"polen":britain?"grossbritannien":"frankreich";
const countrySeries=greece || albania || montenegro || serbia || bosnia || croatia || liechtenstein || slovenia || hungary || slovak || czech || swiss || usa || poland || britain || france;
const extraPhotos=JSON.parse(await readFile(file("tools/bundesheer-katalog/europa-bestand45-fotos.json"),"utf8"));
const files = countrySeries ? [
  ...(await readRows(seriesDirectory)).map(row => seriesDirectory+"/" + row.id + ".glb"),
  ...(await readRows("country-series")).filter(row => row.country===seriesCountry).map(row => row.file)
] : italy ? (await readRows("italien")).map(row => "italien/" + row.id + ".glb") : germany ? [
  ...(await readRows("bundeswehr")).map(row => "bundeswehr/" + row.id + ".glb"),
  ...(await readRows("country-series")).filter(row => row.country==="DE").map(row => row.file),
  "faction-studies/deu/geschuetzter-transport.glb","faction-studies/deu/fahrzeugwartungshalle.glb"
] : [...(await readRows("bundesheer")).map(entry => entry.file), "faction-studies/aut/aut-alpen-transporter.glb", "faction-studies/aut/aut-alpen-logistikhalle.glb"];
const plugins=germany || italy || countrySeries ? [{name:"country-inventory",setup(builder){
    const module=(countrySeries?seriesDirectory:italy?"italien":"deutschland")+"-data";
    const prefix=(germany?"bw":italy?"it":seriesCountry.toLowerCase())+"-";
    const photos=Object.fromEntries(Object.entries(extraPhotos).filter(([id])=>id.startsWith(prefix)).map(([id,photo])=>[id,{...photo,owner:""}]));
    builder.onResolve({filter:/^\.\/catalogue-data$/},()=>({path:"country-exhibits",namespace:"catalogue"}));
    builder.onLoad({filter:/.*/,namespace:"catalogue"},()=>({
      resolveDir:fileURLToPath(new URL("./",import.meta.url)),
      contents:`
        import * as original from "./${module}";
        import {t} from "./catalog-language";
        export {studies,frontPositiveZ,photoOwner} from "./${module}";
        const extra=${JSON.stringify(photos)};
        export const photoInventory={...original.photoInventory,...extra};
        export function localized(model){
          const text=original.localized(model),photo=extra[model.id];
          return photo?{...text,photoAlt:t(photo.alt,photo.altEn)}:text;
        }`
    }));
  }}] : [];
let template = await readFile(file("tools/bundesheer-katalog/index.html"), "utf8");
if(germany)template=template.replaceAll("Bundesheer","Bundeswehr").replaceAll("Austrian Armed Forces","German Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="German design studies and fictional Kenney buildings and vehicles. Kit parts by Kenney (CC0). Viewer built with Three.js.">Deutsche Designstudien und fiktive Kenney-Gebäude und -Fahrzeuge. Bauteile von Kenney (CC0). Modellbetrachter mit Three.js.</footer>');
if(italy) template=template.replaceAll("Bundesheer","Italien").replaceAll("Austrian Armed Forces","Italian Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Exterior studies at model scale. Buildings are fictional designs. Viewer built with Three.js.">Außenmodelle in Metern. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(france) template=template.replaceAll("Bundesheer","Frankreich").replaceAll("Austrian Armed Forces","French Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="French exterior studies and fictional buildings. Foothills series with Kenney parts (CC0). Viewer built with Three.js.">Französische Außenmodelle und fiktive Gebäude. Voralpen-Serie mit Bauteilen von Kenney (CC0). Modellbetrachter mit Three.js.</footer>');
if(britain) template=template.replaceAll("Bundesheer","Großbritannien").replaceAll("Austrian Armed Forces","British Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="British exterior studies and fictional buildings. Pennines series with Kenney parts (CC0). Viewer built with Three.js.">Britische Außenmodelle und fiktive Gebäude. Pennines-Serie mit Bauteilen von Kenney (CC0). Modellbetrachter mit Three.js.</footer>');
if(poland) template=template.replaceAll("Bundesheer","Polen").replaceAll("Austrian Armed Forces","Polish Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Polish exterior studies and fictional buildings. Beskids series with Kenney parts (CC0). Viewer built with Three.js.">Polnische Außenmodelle und fiktive Gebäude. Beskiden-Serie mit Bauteilen von Kenney (CC0). Modellbetrachter mit Three.js.</footer>');
if(usa) template=template.replaceAll("Bundesheer","USA").replaceAll("Austrian Armed Forces","U.S. Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="U.S. exterior studies and fictional buildings. Rockies series with Kenney parts (CC0). Viewer built with Three.js.">US-Außenmodelle und fiktive Gebäude. Rockies-Serie mit Bauteilen von Kenney (CC0). Modellbetrachter mit Three.js.</footer>');
if(greece || albania || montenegro || serbia || bosnia) template=template.replaceAll("Bundesheer-Designstudien",greece?"Griechenland · Designstudien":albania?"Albanien · Designstudien":montenegro?"Montenegro · Designstudien":serbia?"Serbien · Designstudien":"Bosnien und Herzegowina · Designstudien").replaceAll("Bundesheer",greece?"Griechenland":albania?"Albanien":montenegro?"Montenegro":serbia?"Serbien":"Bosnien und Herzegowina").replaceAll("Austrian Armed Forces",greece?"Greece":albania?"Albania":montenegro?"Montenegro":serbia?"Serbia":"Bosnia and Herzegovina")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Exterior models at metre scale. Buildings are fictional designs. Viewer built with Three.js.">Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(croatia) template=template.replaceAll("Bundesheer","Kroatien").replaceAll("Austrian Armed Forces","Croatian Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Croatian exterior models at metre scale. Buildings are fictional designs. Viewer built with Three.js.">Kroatische Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(liechtenstein) template=template.replaceAll("Bundesheer-Designstudien","Rettungsdienste Liechtenstein").replaceAll("Bundesheer","Rettungsdienste Liechtenstein").replaceAll("Austrian Armed Forces","Liechtenstein rescue services")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Fire, mountain rescue and civil protection models in metres. Buildings are fictional designs. Viewer built with Three.js.">Feuerwehr, Bergrettung und Bevölkerungsschutz im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(slovenia) template=template.replaceAll("Bundesheer","Slowenien").replaceAll("Austrian Armed Forces","Slovenian Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Slovenian exterior studies at model scale. Buildings are fictional designs. Viewer built with Three.js.">Slowenische Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(hungary) template=template.replaceAll("Bundesheer","Ungarn").replaceAll("Austrian Armed Forces","Hungarian Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Hungarian exterior studies at model scale. Buildings are fictional designs. Viewer built with Three.js.">Ungarische Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(slovak) template=template.replaceAll("Bundesheer","Slowakei").replaceAll("Austrian Armed Forces","Slovak Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Slovak exterior studies at model scale. Buildings are fictional designs. Viewer built with Three.js.">Slowakische Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(czech) template=template.replaceAll("Bundesheer","Tschechien").replaceAll("Austrian Armed Forces","Czech Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Czech exterior studies at model scale. Buildings are fictional designs. Viewer built with Three.js.">Tschechische Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(swiss) template=template.replaceAll("Bundesheer","Schweiz").replaceAll("Austrian Armed Forces","Swiss Armed Forces")
  .replace(/<footer .*?<\/footer>/,'<footer data-en="Swiss exterior studies at model scale. Buildings are fictional designs. Viewer built with Three.js.">Schweizer Außenmodelle im Metermaßstab. Die Gebäude sind fiktive Entwürfe. Modellbetrachter mit Three.js.</footer>');
if(!greece&&!usa&&(germany||italy||countrySeries)){
  template=template.replace(/<footer .*?<\/footer>/,'<footer data-en="Exterior studies in metres. The collection includes historical exhibits and architectural interpretations. Kenney parts (CC0) where credited. Three.js viewer.">Außenmodelle in Metern, darunter historische Exponate und Architekturstudien. Ausgewiesene Kenney-Bauteile unter CC0. Modellbetrachter mit Three.js.</footer>');
}
await writeCatalogue(greece?"Griechenland-Designstudien.html":albania?"Albanien-Designstudien.html":montenegro?"Montenegro-Designstudien.html":serbia?"Serbien-Designstudien.html":bosnia?"Bosnien-Herzegowina-Designstudien.html":croatia?"Kroatien-Designstudien.html":liechtenstein?"Liechtenstein-Designstudien.html":slovenia?"Slowenien-Designstudien.html":hungary?"Ungarn-Designstudien.html":slovak?"Slowakei-Designstudien.html":czech?"Tschechien-Designstudien.html":swiss?"Schweiz-Designstudien.html":usa?"USA-Designstudien.html":poland?"Polen-Designstudien.html":britain?"Grossbritannien-Designstudien.html":france?"Frankreich-Designstudien.html":italy?"Italien-Designstudien.html":germany?"Bundeswehr-Designstudien.html":"Bundesheer-Designstudien.html",files,template,plugins);
