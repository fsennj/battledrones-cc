import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile, readdir} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {build} from "esbuild";

const root = new URL("../../", import.meta.url);
const exportsDir = new URL("public/assets/xr/", root);
const report = await readFile(new URL("art/xr/quality/katalog-modellnoten.html", root), "utf8");
const data = report.match(/<script id="report" type="application\/json">([\s\S]*?)<\/script>/);
assert(data, "Embedded rating data missing");
const {rows} = JSON.parse(data[1]);
const expected = new Set((await readdir(exportsDir, {recursive:true}))
  .filter(name => name.endsWith(".glb"))
  .map(name => "public/assets/xr/" + name.replaceAll("\\", "/")));
const exportedCount = expected.size;
const bundle = await build({
  stdin: {
    contents: `import {GROUPS, BUILDING_GROUPS} from "./src/unit-info";
      import {studies} from "./src/catalog/studies";
      export default [...GROUPS,...BUILDING_GROUPS].flatMap(group=>group.kinds)
        .concat(Object.keys(studies).filter(id=>!studies[id].file));`,
    resolveDir: fileURLToPath(root)
  },
  bundle:true, format:"esm", platform:"node", write:false,
  plugins:[{name:"catalogue-raw",setup(builder){
    builder.onLoad({filter:/.*/},async args=>args.suffix === "?raw"
      ? {contents:await readFile(args.path,"utf8"),loader:"text"} : undefined);
  }}]
});
const moduleUrl = "data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].contents).toString("base64");
const procedural = new Set((await import(moduleUrl)).default);
const proceduralCount = procedural.size;
const ids = new Set();
for (const row of rows) {
  assert(!ids.has(row.id), "Duplicate model: " + row.id);
  ids.add(row.id);
  const hash = createHash("sha256");
  if (row.files) {
    assert(procedural.delete(row.id), "Unexpected procedural model: " + row.id);
    assert(row.files.length > 0, "Missing geometry sources: " + row.id);
    for (const path of [...row.files].sort()) {
      assert(/^src\/[\w./-]+$/.test(path) && !path.includes(".."), path);
      hash.update(path).update("\0").update(await readFile(new URL(path,root))).update("\0");
    }
  } else {
    assert(expected.delete(row.file), "Unknown or duplicate file: " + row.file);
    hash.update(await readFile(new URL(row.file,root)));
  }
  assert.equal(hash.digest("hex"), row.sha256, row.id);
  for (const reviewer of ["codex", "claude"]) {
    const rating = row[reviewer];
    assert(Number.isInteger(rating?.score) && rating.score >= 1 && rating.score <= 5, row.id + " " + reviewer);
    assert(typeof rating.reason === "string" && rating.reason.trim(), row.id + " " + reviewer);
  }
}
assert.equal(expected.size, 0, "Missing ratings: " + [...expected].join(", "));
assert.equal(procedural.size, 0, "Missing procedural ratings: " + [...procedural].join(", "));
console.log(exportedCount + " GLBs and " + proceduralCount + " procedural models checked against both ratings and current hashes.");
