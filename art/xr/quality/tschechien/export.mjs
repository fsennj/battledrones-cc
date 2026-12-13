import {readFileSync,writeFileSync} from "node:fs";
import {exportModels} from "../katalog-export.mjs";
import {buildCzech} from "./katalogmodell.mjs";

const catalogue=new URL("../../../../src/catalog/",import.meta.url);
const entries=JSON.parse(readFileSync(new URL("tschechien.json",catalogue),"utf8"));
const requested=new Set(process.argv.slice(2));
const selected=requested.size?entries.filter(row=>requested.has(row.id)):entries;
if(requested.size&&selected.length!==requested.size)throw Error("Unknown Czech catalogue ID");
const file=new URL("tschechien-masse.json",catalogue);
const bounds=requested.size?JSON.parse(readFileSync(file,"utf8")):{};
Object.assign(bounds,await exportModels("tschechien",selected,buildCzech));
writeFileSync(file,JSON.stringify(bounds,null,2)+"\n");
console.log(selected.length+" GLBs · tschechien");
