import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const greece = process.argv.includes("--gr");
const albania = process.argv.includes("--al");
const montenegro = process.argv.includes("--me");
const serbia = process.argv.includes("--rs");
const bosnia = process.argv.includes("--ba");
const croatia = process.argv.includes("--hr");
const liechtenstein = process.argv.includes("--li");
const slovenia = process.argv.includes("--si");
const hungary = process.argv.includes("--hu");
const slovak=process.argv.includes("--sk");
const czech=process.argv.includes("--cz");
const swiss=process.argv.includes("--ch");
const usa=process.argv.includes("--us");
const poland=process.argv.includes("--pl");
const britain=process.argv.includes("--gb");
const france=process.argv.includes("--fr");
const italy=process.argv.includes("--it");
const germany=process.argv.includes("--de");
const url = new URL(greece?"../../Griechenland-Designstudien.html":albania?"../../Albanien-Designstudien.html":montenegro?"../../Montenegro-Designstudien.html":serbia?"../../Serbien-Designstudien.html":bosnia?"../../Bosnien-Herzegowina-Designstudien.html":croatia?"../../Kroatien-Designstudien.html":liechtenstein?"../../Liechtenstein-Designstudien.html":slovenia?"../../Slowenien-Designstudien.html":hungary?"../../Ungarn-Designstudien.html":slovak?"../../Slowakei-Designstudien.html":czech?"../../Tschechien-Designstudien.html":swiss?"../../Schweiz-Designstudien.html":usa?"../../USA-Designstudien.html":poland?"../../Polen-Designstudien.html":britain?"../../Grossbritannien-Designstudien.html":france?"../../Frankreich-Designstudien.html":italy?"../../Italien-Designstudien.html":germany?"../../Bundeswehr-Designstudien.html":"../../Bundesheer-Designstudien.html", import.meta.url);
const inventoryName=new URL(url).pathname.split("/").pop().split("-Designstudien")[0].toLowerCase();
const originalRows=JSON.parse(await readFile(new URL("../../src/catalog/"+inventoryName+".json",import.meta.url),"utf8"));
const extensionSources=new Map(originalRows.filter(row=>row.exhibit||czech||swiss).map(row=>[row.id,row.source]));
const browser = await chromium.launch({
  channel: "chrome", executablePath: process.env.CHROME_PATH || undefined,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
});
async function testCatalogue() {
  const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const errors = [], remote = [];
  page.on("pageerror", err => errors.push(err.message));
  page.on("request", request => { if (/^https?:/.test(request.url())) remote.push(request.url()); });
  await page.goto(url.href);
  const model = page.locator("#model"), stage = page.locator("#stage");
  const choices = await model.locator("option").evaluateAll(options => options.map(option => option.value));
  assert.equal(choices.length, usa?41:inventoryName==="bundesheer"?56:45);
  const loaded = id => page.waitForFunction(id => document.querySelector("#stage").dataset.loaded === id, id);
  for (const id of choices) {
    await model.selectOption(id);
    await loaded(id);
    const source = new URL(await page.locator("#source").getAttribute("href"));
    const hosts=greece?["hellenicnavy.gr","averof.hellenicnavy.gr","stelexi.army.gr","army.gr","www.mod.mil.gr","www.haf.gr","www.presidency.gr","yf.hellenicnavy.gr"]:albania?["www.mod.gov.al","www.muzeu-fa.gov.al"]:montenegro?["www.gov.me","wapi.gov.me","portomontenegro.com","news.bellflight.com"]:serbia?["www.vs.rs","www.mod.gov.rs"]:bosnia?["www.mod.gov.ba","mod.gov.ba","www.eeas.europa.eu","www.muzejvazduhoplovstva.mod.gov.rs","news.bellflight.com","os.mod.gov.ba","generalniinspektorat.mod.gov.ba","fpi.ec.europa.eu"]:croatia?["www.morh.hr"]:liechtenstein?["feuerwehr-schaan.li","feuerwehr-triesenberg.li","www.vaduz.li","www.svlu.li","stiftung-ap3.li","www.air-ambulance.ch","www.bergrettung.li","www.gemeindeschutz.li","www.llv.li"]:slovenia?["www.slovenskavojska.si","www.gov.si","www.slovenia.info"]:hungary?["www.aero.cz","honvedelem.hu","www.rheinmetall.com","www.ffg-flensburg.de","www.hajoregiszter.hu","commons.wikimedia.org","www.airbus.com","militaria.hu"]:slovak?["www.mil.sk","cvd.mil.sk","sov.mil.sk","1mb.mil.sk","www.bozena.eu","kotadef.sk","www.patriagroup.com","www.mod.gov.sk","vbrbz.mil.sk","22mprmi.mil.sk","www.vhu.sk","www.mosr.sk","imad26.mil.sk","commons.wikimedia.org","bvrps.mil.sk","mp.mil.sk","www.prezident.sk"]:czech?["www.army.cz","acr.mo.gov.cz","acr.army.cz","urosksoj.army.cz","maa-cze.mo.gov.cz","doarmady.mo.gov.cz","www.hrad.cz","www.vhu.cz"]:swiss?["www.newsd.admin.ch","www.armee.ch","www.vtg.admin.ch","www.ar.admin.ch","www.swisstopo.admin.ch","militaerfahrzeuge.ch","commons.wikimedia.org"]:usa?["www.armyupress.army.mil","www.airpac.navy.mil","www.afmc.af.mil","www.army.mil","www.af.mil","www.amc.af.mil","www.navair.navy.mil","www.marines.mil","www.nps.gov","irma.nps.gov","www.amgeneral.com","aec.army.mil","odin.t2com.army.mil","achh.army.mil","api.army.mil","oshkoshdefense.com","kenney.nl"]:poland?["www.wojsko-polskie.pl","www.gov.pl","commons.wikimedia.org","www.bbn.gov.pl","jelcz.com.pl","pzlmielec.pl","zabytek.pl","muzeumlotnictwa.pl","kenney.nl"]:britain?["www.army.mod.uk","www.raf.mod.uk","www.royalnavy.mod.uk","www.gov.uk","jobs.army.mod.uk","historicengland.org.uk","memorials.iwm.org.uk","kenney.nl"]:france?["www.dvidshub.net","www.army.mod.uk","commons.wikimedia.org","www.defense.gouv.fr","www.terre.defense.gouv.fr","www.airbus.com","www.dassault-aviation.com","www.legion-etrangere.com","www.cheminsdememoire.gouv.fr","imagesdefense.gouv.fr","kenney.nl"]:italy?["www.esercito.difesa.it","www.aeronautica.difesa.it"]:germany?["www.bundeswehr.de","kenney.nl"]:["www.bundesheer.at","www.bmlv.gv.at"];
    const extension=extensionSources.get(id.slice(id.indexOf("-")+1));
    if(extension)assert.equal(source.href,new URL(extension).href);else assert.ok(hosts.includes(source.hostname));
    assert.ok(await page.locator("#dimensions").textContent());
    if(greece||albania||montenegro||serbia||bosnia||croatia||germany||italy||france||britain||poland||usa||swiss||czech||slovak||hungary||slovenia||liechtenstein){
      await page.locator("#compare").click();
      assert(await page.locator("#references").isVisible());
      await page.locator("#compare").click();
    }
  }
  if(greece||albania||montenegro||serbia||bosnia||croatia||italy||france||britain||poland||usa||swiss||czech||slovak||hungary||slovenia||liechtenstein){
    await page.locator("#language").selectOption("en");
    const pilot=greece?"gr-pilot":albania?"al-pilot":montenegro?"me-pilot":serbia?"rs-pilot":bosnia?"ba-pilot":croatia?"hr-pilot":liechtenstein?"li-atemschutz":slovenia?"si-pilot":hungary?"hu-pilot":slovak?"sk-pilot":czech?"cz-pilot":swiss?"ch-pilot":usa?"us-pilot":poland?"pl-pilot":britain?"gb-pilot":france?"fr-pilote":"it-pilota", photo=greece?"gr-evzone":albania?"al-iliria":montenegro?"me-bell505":serbia?"rs-milos":bosnia?"ba-vp":croatia?"hr-omis":liechtenstein?"li-tlf":slovenia?"si-usp":hungary?"hu-leo7":slovak?"sk-l410fg":czech?"cz-gripenc":swiss?"ch-pc7":usa?"us-f16":poland?"pl-f16":britain?"gb-typhoon":france?"fr-rafale":"it-ariete";
    await model.selectOption(pilot);
    await loaded(pilot);
    assert.match(await page.locator("#description").textContent(),czech?/chest patches/:albania||montenegro||bosnia?/boom microphone/:liechtenstein?/air cylinder/:greece||serbia||croatia||slovenia||hungary||slovak||swiss||usa||poland||france||britain?/oxygen mask/:/flotation collar/);
    assert.deepEqual(remote,[]);
    await model.selectOption(photo);
    await loaded(photo);
    await page.locator("#layout").selectOption("pair");
    assert.match(await page.locator("#original").getAttribute("src"),greece||albania?/^https:\/\/upload\.wikimedia\.org\//:montenegro?/^https:\/\/d21buns5ku92am\.cloudfront\.net\//:serbia?/^https:\/\/www\.mod\.gov\.rs\/multimedia\//:bosnia?/^https:\/\/mod\.gov\.ba\/afoto2016\//:croatia?/^https:\/\/www\.morh\.hr\/wp-content\/uploads\//:liechtenstein?/^https:\/\/feuerwehr-schaan\.li\/wp-content\/uploads\//:slovenia?/^https:\/\/www\.slovenskavojska\.si\/fileadmin\//:/upload\.wikimedia\.org/);
    await page.locator("#category").selectOption("Figuren");
    assert.equal(await model.locator("option").count(),greece||albania||montenegro||serbia||bosnia||croatia?7:liechtenstein||italy?8:6);
    assert.deepEqual(errors,[]);
    console.log(choices.length+" models passed offline checks.");
    return;
  }
  if(germany){
    await model.selectOption("bw-boxer-fahrschule");
    await loaded("bw-boxer-fahrschule");
    await page.locator("#language").selectOption("en");
    assert.match(await page.locator("#title").textContent(),/driver trainer/);
    await model.selectOption("bw-a400m");
    await loaded("bw-a400m");
    assert.deepEqual(remote,[]);
    await page.locator("#layout").selectOption("pair");
    assert.match(await page.locator("#original").getAttribute("src"),/bundeswehr\.de/);
    await page.locator("#category").selectOption("Figuren");
    assert.equal(await model.locator("option").count(),5);
    assert.deepEqual(errors,[]);
    console.log(choices.length+" deutsche Modelle offline einzeln und im Maßstabsvergleich geladen. Sprachwechsel und Fotowahl geprüft.");
    return;
  }
  await model.selectOption("heer-husar");
  await loaded("heer-husar");
  const start = await stage.screenshot();
  const box = await stage.boundingBox();
  const x = box.x + box.width * .5, y = box.y + box.height * .5;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(x + 100,y + 20, {steps: 8});
  await page.mouse.up();
  assert.ok(!start.equals(await stage.screenshot()), "Drehen verändert die Ansicht");
  await page.locator("#reset").click();
  const initial = await stage.screenshot();
  await page.mouse.move(x,y);
  await page.mouse.wheel(0,-160);
  await page.waitForFunction(() => !document.querySelector("#status").textContent);
  assert.ok(!initial.equals(await stage.screenshot()), "Zoom verändert die Ansicht");
  await page.locator("#compare").click();
  assert.equal(await page.locator("#references").isVisible(), true);
  assert.ok(!initial.equals(await stage.screenshot()), "Referenzen erscheinen im Bild");
  if (process.env.CATALOG_SCREENSHOT) await page.screenshot({ path: process.env.CATALOG_SCREENSHOT });
  await page.locator("#category").selectOption("Gebäude");
  assert.equal(await model.locator("option").count(), 7);
  await model.selectOption("alpine-logistikhalle");
  await loaded("alpine-logistikhalle");
  await page.reload();
  await loaded("alpine-logistikhalle");
  assert.deepEqual(errors, []);
  assert.deepEqual(remote, []);
  await page.locator("#category").selectOption("Gebäude");
  await model.selectOption("alpine-logistikhalle");
  await page.locator("#next").click();
  assert.equal(await model.evaluate(select => select.selectedIndex), 0);
  await page.keyboard.press("ArrowLeft");
  await loaded("alpine-logistikhalle");
  assert.equal(await page.locator("#layout").isDisabled(), true);

  await page.locator("#category").selectOption("");
  await model.selectOption("heer-steyr");
  await page.locator("#next").click();
  await loaded("heer-man");
  await page.locator("#layout").selectOption("pair");
  await page.waitForFunction(() => document.querySelector("#original").dataset.failed === "true");
  assert.equal(await page.locator("#photo-state").isVisible(), true);
  const paneWidths = await page.evaluate(() => ["#stage", "#model-pane", "#photo-pane"].map(s => document.querySelector(s).getBoundingClientRect().width));
  assert.ok(Math.abs(paneWidths[0] / 2 - paneWidths[1]) < 2 && Math.abs(paneWidths[1] - paneWidths[2]) < 2);
  await page.locator("#layout").selectOption("wipe");
  const split = page.locator("#split");
  await split.focus();
  await page.keyboard.press("End");
  assert.equal(await split.inputValue(), "100");
  assert.equal(await model.inputValue(), "heer-man");
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowRight");
  assert.equal(await split.inputValue(), "1");
  await page.locator("#previous").click();
  await loaded("heer-steyr");
  assert.match(await page.locator("#original").getAttribute("src"), /Steyr/);
  assert.equal(await page.locator("#layout").inputValue(), "wipe");
  await model.selectOption("heer-bv206");
  assert.equal(await page.locator("#photo-pane").isVisible(), false);
  await model.selectOption("heer-husar");
  assert.equal(await page.locator("#layout").inputValue(), "wipe");
  assert.match(await page.locator("#original").getAttribute("src"), /Husar/);
  const handle = await page.locator("#seam").boundingBox();
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * .65, box.y + box.height / 2, {steps: 6});
  await page.mouse.up();
  assert.ok(Math.abs(Number(await split.inputValue()) - 65) <= 1);
  assert.deepEqual(errors, []);

  await model.selectOption("heer-man");
  await loaded("heer-man");
  const position = await split.inputValue();
  await page.locator("#language").selectOption("en");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator("#layout").inputValue(), "wipe");
  assert.equal(await split.inputValue(), position);
  assert.match(await page.locator("#dimensions").textContent(), /Model dimensions/);
  assert.match(await page.locator("#original").getAttribute("alt"), /MAN 14.280 off-road truck/);
  const langPicker = page.getByRole("combobox", {name:"Language"});
  await page.locator("#category").selectOption({label:"Wheeled vehicles"});
  await model.selectOption({label:"Pandur armoured ambulance"});
  await loaded("heer-pandur-san");
  await langPicker.selectOption("de");
  assert.equal(await model.inputValue(), "heer-pandur-san");
  assert.equal(await page.locator("#category").inputValue(), "Radfahrzeuge");
  assert.equal(await page.locator("#title").textContent(), "Sanitätspanzer Pandur");
  await page.goto(url.href + "?lang=en&view=wipe#heer-man");
  await loaded("heer-man");
  assert.equal(await page.locator("#layout").inputValue(), "wipe");
  assert.equal(await page.locator("#language").inputValue(), "en");
  assert.equal(await page.locator("#split").inputValue(), "50");
  assert.deepEqual(errors, []);

  if (process.env.CATALOG_PHOTOS_LIVE) {
    await context.setOffline(false);
    await page.locator("#layout").selectOption("solo");
    await page.locator("#layout").selectOption("pair");
    const ids = JSON.parse(await (await import("node:fs/promises")).readFile(new URL("./fotos.json", import.meta.url), "utf8"));
    for (const [id, photo] of Object.entries(ids)) {
      await model.selectOption(id);
      await page.waitForFunction(src => {
        const image = document.querySelector("#original");
        return image.src === src && image.complete && image.naturalWidth > 0 && document.querySelector("#photo-state").hidden;
      }, photo.url, { timeout: 15000 });
    }
    console.log(Object.keys(ids).length + " Originalfotos direkt von den Bildquellen im Browser dekodiert.");
  }

  console.log(choices.length + " Modelle von der lokalen HTML-Datei geladen. Drehen, Zoomen, Vergleich, Filter und Direktwahl geprüft.");
}
try {
  await testCatalogue();
} finally {
  await browser.close();
}
