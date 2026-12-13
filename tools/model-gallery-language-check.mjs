import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const server = await createServer({configFile:false, server:{host:"127.0.0.1",port:0}, logLevel:"silent"});
await server.listen();
const browser = await chromium.launch({channel:"chrome", executablePath:process.env.CHROME_PATH || undefined,
  args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const page = await browser.newPage({viewport:{width:1250,height:850}});
  const errors = [];
  page.on("pageerror",e => errors.push(e.message));
  const ready = lang => page.waitForFunction(expected => document.documentElement.lang === expected
    && document.querySelector("#catalog-country").options.length > 8, lang);
  await page.goto(server.resolvedUrls.local[0] + "models.html?lang=de#land-at");
  await ready("de");
  assert.equal(await page.locator("h1").textContent(),"Battle Drones – 3D-Modelle");
  await page.locator("#catalog-category").selectOption("Radfahrzeuge");
  await page.locator("#catalog-search").fill("Pandur");
  assert.equal(await page.locator("#heer-pandur").isVisible(),true);

  await page.locator("#catalog-language").selectOption("en");
  await ready("en");
  assert.match(page.url(),/#land-at$/);
  assert.equal(await page.locator("#catalog-category").inputValue(),"Radfahrzeuge");
  assert.equal(await page.locator("#catalog-search").inputValue(),"Pandur");
  assert.equal(await page.locator("#catalog-category option:checked").textContent(),"Wheeled vehicles");
  assert.equal(await page.locator("#heer-pandur-san h3").textContent(),"Pandur armoured ambulance");
  assert.equal(await page.locator("#heer-pandur-san a").last().textContent(),"Download GLB");
  await page.locator("#heer-pandur").scrollIntoViewIfNeeded();
  await page.locator("#heer-pandur .scale-caption").waitFor();
  assert.match(await page.locator("#heer-pandur .scale-caption").textContent(),/Model W × D × H/);
  await page.locator("#catalog-category").selectOption("");
  await page.locator("#catalog-search").fill("");
  assert.match(await page.locator("#catalog-sources").textContent(),/Protected wheeled vehicle/);
  await page.locator("#catalog-country").selectOption("DE");
  await page.waitForFunction(() => location.hash === "#land-de" && document.querySelector("#catalog-country").value === "DE");
  assert.equal(await page.locator("#catalog-country option:checked").textContent(),"Germany");
  assert.match(await page.locator("#catalog-sources > p").textContent(),/Official references/);
  assert.ok(await page.locator('#catalog-sources a[href*="bundeswehr.de"]').count() > 0);
  await page.locator("[data-tab=studies]").click();
  assert.match(await page.locator("#at-bauhof h3").textContent(),/Municipal works yard/);
  assert.match(await page.locator("#at-bauhof article p").first().textContent(),/Timber cladding/);

  await page.locator("#catalog-language").selectOption("de");
  await ready("de");
  await page.locator("[data-tab=buildings]").click();
  assert.match(await page.locator("#hq .role").textContent(),/Kommandozentrale/);
  assert.match(await page.locator("#hq .stats").textContent(),/Bauzeit/);
  await page.locator("[data-tab=units]").click();
  await page.locator("#juggernaut").scrollIntoViewIfNeeded();
  await page.locator("#juggernaut .scale-caption").waitFor();
  await page.locator("[data-tab=buildings]").click();
  await page.locator("#wall").scrollIntoViewIfNeeded();
  await page.locator("#wall .scale-caption").waitFor();
  await page.locator('#tab-buildings a[href$="#supply-zone"]').click();
  await page.locator("#supply-zone").scrollIntoViewIfNeeded();
  await page.locator("#supply-zone .scale-caption").waitFor();
  assert.deepEqual(errors,[]);
  console.log("DE/EN country catalog: filters, references, cards, scales, downloads and language switching passed.");
} finally {
  await browser.close();
  await server.close();
}
