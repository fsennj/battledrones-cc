import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";

// Keep the reviewed artwork playable alongside the game's evolving renderer.
// Pass a checkout of the reviewed revision with its locked dependencies installed.
const revision = "edb0cc60e243a62348d70ccea8da5b403e970488";
assert(process.argv[2], "Pass the checked-out catalogue revision");
const root = path.resolve(process.argv[2]);
assert.equal(execFileSync("git", ["-C", root, "rev-parse", "HEAD"], {encoding:"utf8"}).trim(), revision);
const {build} = createRequire(path.join(root, "package.json"))("esbuild");
const read = file => readFile(path.join(root, file), "utf8");
const raw = {name:"reference-text", setup(builder) {
  builder.onLoad({filter:/.*/}, async args => args.suffix === "?raw"
    ? {loader:"text", contents:await readFile(args.path,"utf8")} : undefined);
}};
const settings = {absWorkingDir:root, bundle:true, write:false, plugins:[raw]};
const gallery = await build({...settings, entryPoints:["src/models.ts"], outfile:"gallery.js",
  minify:true, format:"iife", target:"es2022", legalComments:"inline", sourcemap:"external", metafile:true,
  define:{"import.meta.env.BASE_URL":JSON.stringify("./")}});
const output = extension => gallery.outputFiles.find(f => f.path.endsWith(extension)).text;
const map = JSON.parse(output("gallery.js.map"));
const report = await read("art/xr/quality/katalog-modellnoten.html");
const {rows} = JSON.parse(report.match(/<script id="report" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const sources = {};
for (const file of [...new Set(rows.flatMap(r => r.files ?? []))].sort()) {
  const index = map.sources.indexOf(file);
  assert(Object.hasOwn(gallery.metafile.inputs, file), "Missing renderer source: " + file);
  sources[file] = await read(file);
  // A fully inlined constant can have no surviving source-map segment.
  if (index >= 0) assert.equal(map.sourcesContent[index], sources[file], file);
}
const inventory = await build({...settings, platform:"node", format:"esm", stdin:{resolveDir:root,
  contents:`import {GROUPS,BUILDING_GROUPS} from "./src/unit-info";
    import {studies} from "./src/catalog/studies";
    export default [...GROUPS,...BUILDING_GROUPS].flatMap(g=>g.kinds).concat(Object.keys(studies).filter(id=>!studies[id].file));` }});
const {default:ids} = await import("data:text/javascript;base64," + Buffer.from(inventory.outputFiles[0].contents).toString("base64"));
const evidence = JSON.stringify({revision, ids, sources}).replaceAll("<", "\\u003c");
const license = await read("node_modules/three/LICENSE");
const html = (await read("models.html"))
  .replace("</head>", () => "<style>" + output("gallery.css") + "</style>\n</head>")
  .replace('<script type="module" src="/src/models.ts"></script>', () =>
    "<!-- " + license + " -->\n" + '<script type="application/json" id="catalogue-sources">' + evidence +
    "</script>\n<script>" + output("gallery.js").replace(/<\/script/gi,"<\\/script") + "</script>");
assert(html.includes('id="catalogue-sources"'));
await writeFile(fileURLToPath(new URL("../../public/katalogstand-2026-12-13.html",import.meta.url)),html);
