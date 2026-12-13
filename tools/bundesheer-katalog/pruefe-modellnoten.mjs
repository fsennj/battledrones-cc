import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile, readdir} from "node:fs/promises";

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
const archive = await readFile(new URL("public/katalogstand-2026-12-13.html",root));
const manifest = await readFile(new URL("asset-snapshot-sha256.txt",root),"utf8");
const verified = new Map();
for (const line of manifest.trimEnd().split(/\r?\n/)) {
  const entry = /^([a-f0-9]{64})  (.+)$/.exec(line);
  assert(entry, "Invalid asset manifest entry");
  const [, digest, file] = entry;
  assert(!verified.has(file) && !file.split("/").includes(".."), file);
  const bytes = await readFile(new URL(file, root));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), digest, file);
  verified.set(file, digest);
}
assert(verified.has("public/katalogstand-2026-12-13.html"), "Reviewed gallery missing from asset manifest");
const embedded = archive.toString("utf8").match(/<script type="application\/json" id="catalogue-sources">([\s\S]*?)<\/script>/);
assert(embedded, "Missing source inventory for the reviewed renderer");
const snapshot = JSON.parse(embedded[1]);
const procedural = new Set(snapshot.ids);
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
      assert.equal(typeof snapshot.sources[path], "string", path);
      hash.update(path).update("\0").update(snapshot.sources[path]).update("\0");
    }
  } else {
    assert(expected.delete(row.file), "Unknown or duplicate file: " + row.file);
    assert.equal(verified.get(row.file), row.sha256, row.id);
  }
  if (row.files) assert.equal(hash.digest("hex"), row.sha256, row.id);
  for (const reviewer of ["codex", "claude"]) {
    const rating = row[reviewer];
    assert(Number.isInteger(rating?.score) && rating.score >= 1 && rating.score <= 5, row.id + " " + reviewer);
    assert(typeof rating.reason === "string" && rating.reason.trim(), row.id + " " + reviewer);
  }
}
assert.equal(expected.size, 0, "Missing ratings: " + [...expected].join(", "));
assert.equal(procedural.size, 0, "Missing procedural ratings: " + [...procedural].join(", "));
console.log(verified.size + " asset hashes matched; " + exportedCount + " catalogue GLBs and " + proceduralCount + " archived procedural models verified.");
