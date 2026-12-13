import {build} from "esbuild";
import {fileURLToPath} from "node:url";

const directory=fileURLToPath(new URL("./",import.meta.url));
const legacy={
  AT:["Bundesheer","catalogue"],DE:["Bundeswehr","deutschland"],FR:["Frankreich","frankreich"],GB:["Grossbritannien","grossbritannien"],
  PL:["Polen","polen"],IT:["Italien","italien"],GR:["Griechenland","griechenland"],CH:["Schweiz","schweiz"],US:["USA","usa"],
  LI:["Liechtenstein","liechtenstein"],AL:["Albanien","albanien"],BA:["Bosnien-Herzegowina","bosnien-herzegowina"],RS:["Serbien","serbien"],
  ME:["Montenegro","montenegro"],HR:["Kroatien","kroatien"],HU:["Ungarn","ungarn"],SI:["Slowenien","slowenien"],CZ:["Tschechien","tschechien"],SK:["Slowakei","slowakei"]
};
export const legacyCountries=Object.keys(legacy);
export async function olderCatalogue(code){
  const [page,module]=legacy[code];
  // Use the original catalogue adapter. This also covers fitted Blender studies and the
  // cross-country Kenney series, whose IDs and asset directories predate the expansion.
  const output=await build({stdin:{contents:
    'import {studies,localized} from "./'+module+'-data"; export default studies.map(item=>({...item,...localized(item)}));',
    resolveDir:directory,loader:"ts"},bundle:true,write:false,format:"esm",platform:"node",minify:true,logLevel:"silent"});
  const url="data:text/javascript;base64,"+Buffer.from(output.outputFiles[0].contents).toString("base64");
  const localized=async lang=>{
    const old=globalThis.location;
    try{globalThis.location=new URL("file:///catalogue?lang="+lang);return (await import(url+"#"+lang)).default;}
    finally{if(old===undefined)delete globalThis.location;else globalThis.location=old;}
  };
  const de=await localized("de"),en=new Map((await localized("en")).map(row=>[row.id,row]));
  const rows=de.map(row=>({...row,country:code,key:row.id,path:row.file,nameEn:en.get(row.id).name,descriptionEn:en.get(row.id).description}));
  return {page:page+"-Designstudien.html",rows};
}
