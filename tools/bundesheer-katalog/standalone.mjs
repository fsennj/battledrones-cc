import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = new URL("../../", import.meta.url);
const file = path => new URL(path, root);
export async function writeCatalogue(filename,files,template,plugins=[]){
  const binaries = {};
  for (const name of files) binaries[name] = (await readFile(file("public/assets/xr/" + name))).toString("base64");
  const bundle = await build({
    entryPoints: [fileURLToPath(file("tools/bundesheer-katalog/viewer.ts"))],
    bundle: true, write: false, format: "iife", minify: true, legalComments: "inline", target: "es2022",
    plugins
  });
  const license = await readFile(file("node_modules/three/LICENSE"), "utf8");
  const html = template
    .replace("<!--THREE_LICENSE-->", () => "<!--\n" + license + "\n-->")
    .replace("<!--MODELS-->", () => '<script type="application/json" id="models">' + JSON.stringify(binaries) + '</script>')
    .replace("<!--VIEWER-->", () => "<script>" + bundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script") + "</script>");
  await writeFile(file(filename),html);
  console.log(filename,files.length+" Modelle, "+Buffer.byteLength(html)+" Bytes");
}
