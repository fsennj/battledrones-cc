import { spawnSync } from "node:child_process";
import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [revision, destination] = process.argv.slice(2);
if (!/^[a-f0-9]{40}$/.test(revision ?? "") || !destination) {
  throw new Error("Usage: node tools/bundesheer-katalog/build-online.mjs <full GitHub asset commit> <output directory>");
}
const output = resolve(destination);
await mkdir(output, { recursive: true });
const env = {
  ...process.env,
  XR_CATALOGUE_OUTPUT: output,
  XR_CATALOGUE_ASSET_BASE: `https://raw.githubusercontent.com/fsennj/battledrones-cc/${revision}/public/assets/xr/`,
};

function run(script, ...args) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), ...args], {
    env,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Catalogue build failed: ${script} ${args.join(" ")}`);
}

const countries = "at de gb ba us al ch cz fr gr hr hu it li me pl rs si sk".split(" ");
for (const country of countries) {
  run("build.mjs", ...(country === "at" ? [] : ["--" + country]));
}
run("build-laender.mjs");
await copyFile(resolve(output, "Laenderkatalog.html"), resolve(output, "index.html"));
