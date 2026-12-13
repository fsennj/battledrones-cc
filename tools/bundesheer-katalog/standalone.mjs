import { access, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = new URL("../../", import.meta.url);
const file = path => new URL(path, root);
const assetBase = process.env.XR_CATALOGUE_ASSET_BASE;
const outputDir = process.env.XR_CATALOGUE_OUTPUT;
export const catalogueOutput = filename => outputDir ? resolve(outputDir, filename) : file(filename);
export async function writeCatalogue(filename,files,template,plugins=[]){
  const models = {};
  for (const name of files) {
    const source = file("public/assets/xr/" + name);
    if (assetBase) {
      await access(source);
      models[name] = new URL(name.split("/").map(encodeURIComponent).join("/"), assetBase).href;
    } else {
      models[name] = (await readFile(source)).toString("base64");
    }
  }
  if (assetBase && !template.includes('href="Laenderkatalog.html"')) {
    template = template.replace('<header class="catalog-header">', '<a href="Laenderkatalog.html" data-en="Country catalogues">Länderkataloge</a><header class="catalog-header">');
  }
  const bundle = await build({
    entryPoints: [fileURLToPath(file("tools/bundesheer-katalog/viewer.ts"))],
    bundle: true, write: false, format: "iife", minify: true, legalComments: "inline", target: "es2022",
    plugins
  });
  const license = await readFile(file("node_modules/three/LICENSE"), "utf8");
  const html = template
    .replace("<!--THREE_LICENSE-->", () => "<!--\n" + license + "\n-->")
    .replace("<!--MODELS-->", () => '<script type="application/json" id="models"' + (assetBase ? ' data-source="remote"' : "") + '>' + JSON.stringify(models) + '</script>')
    .replace("<!--VIEWER-->", () => "<script>" + bundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script") + "</script>");
  await writeFile(catalogueOutput(filename),html);
  console.log(filename,files.length+" Modelle, "+Buffer.byteLength(html)+" Bytes");
}
