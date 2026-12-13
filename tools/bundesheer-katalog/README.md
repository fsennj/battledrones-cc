# Bundesheer-Designstudien / Austrian Armed Forces design studies

[Deutsch](#deutsch) · [English](#english)

## Deutsch

Auf `main` zeigt `/models.html` die Modelle mit der aktuellen Spielgrafik. Der Link „Bewerteter Modellstand vom 13. Dezember“ öffnet die damalige Galerie einschließlich der Abwurfzone. Die Modellnoten gehören zu diesem archivierten Renderer. Sein HTML enthält die geprüften Geometriequellen. Die Länder-GLBs kommen in beiden Galerien aus demselben Asset-Verzeichnis.

Nach dem Klonen lässt sich [Laenderkatalog.html](../../Laenderkatalog.html) direkt im Browser öffnen. Die 53 Länderansichten enthalten ihre 3D-Modelle auch offline. Für die gemeinsame Galerie einschließlich der prozeduralen Spielmodelle im Projektverzeichnis `npm ci` und `npm run dev` ausführen und `/models.html` öffnen. Mit `node tools/bundesheer-katalog/pruefe-modellnoten.mjs` lassen sich alle 2.409 GLB-Dateien und die Geometriequellen der 34 prozeduralen Modelle gegen die gespeicherten SHA-256-Werte prüfen.

Der [Deutschland-Katalog](../../Bundeswehr-Designstudien.html) enthält 45 Modelle, darunter neun maritime Ergänzungen. 10 Originalfotos sind online zuschaltbar. Der Leuchtturm Roter Sand ist eine Bauwerksstudie nach historischem Vorbild. Die Maße im Betrachter sind die Außenmaße der gezeigten Miniatur einschließlich Anbauteilen und Rotorstellung. [Übersicht](../../art/xr/quality/bundeswehr/katalog.jpg) · [Maßvorbild C-130J-30](https://www.bundeswehr.de/de/technische-daten-5353766)

Die [HTML-Datei](../../Bundesheer-Designstudien.html) enthält alle 56 Modelle und funktioniert nach dem Herunterladen offline. 40 Originalfotos können beim Vergleich online von der jeweiligen offiziellen Seite geladen werden. Mit ← und → oder den Pfeilschaltflächen innerhalb der gewählten Kategorie blättern. Der Schieberegler selbst lässt sich ebenfalls mit den Pfeiltasten bedienen, wenn er den Tastaturfokus hat.

Beim MAN 14.280 ist die Vergleichskamera auf den vordersten Lkw im 1920 × 1280 Pixel großen Bundesheer-Foto eingestellt. Vordere Reifenaufstandspunkte, Kabinendach und hintere Planenkante bestimmen die Perspektive. Modellmaße und Unterschiede in der Kontur bleiben erkennbar. „Ansicht zurücksetzen“ stellt die Fotoperspektive im Modell-Foto-Vergleich wieder her. Der Maßstabsvergleich hat eine eigene Kameraposition. Direkteinstieg am Entwicklungsserver über `/Bundesheer-Designstudien.html?lang=de&view=wipe#heer-man`. [Originalfoto und Fahrzeug](https://www.bundesheer.at/unser-heer/waffen-und-geraet/gelaendegaengiger-lastkraftwagen-man-14280)

Der Sprachwechsel erhält Modell, Kategorie und Bildteiler. Bedienoberfläche, Maße, Beschreibungen und Alternativtexte stehen auf Deutsch und Englisch zur Verfügung. Neue Texte in beiden Sprachen ergänzen und den Sprachwechsel im Browser prüfen.

## English

On `main`, `/models.html` uses the current game renderer. “Reviewed models from 13 December” opens the preserved gallery, including the Supply Drop Zone. The model ratings apply to this archived renderer. Its HTML includes the reviewed geometry sources. Both galleries load country GLBs from the same asset directory.

After cloning, open [Laenderkatalog.html](../../Laenderkatalog.html) directly in a browser. All 53 country pages include their 3D models for offline use. For the shared gallery, including the procedural game models, run `npm ci` and `npm run dev` from the project directory and open `/models.html`. Run `node tools/bundesheer-katalog/pruefe-modellnoten.mjs` to check all 2,409 GLBs and the geometry sources of the 34 procedural models against their recorded SHA-256 hashes.

The [German catalogue](../../Bundeswehr-Designstudien.html) includes 45 models, including nine maritime additions. 10 reference photographs are available online. The Roter Sand lighthouse is a study of a historical building. The viewer measures the displayed miniature including its exterior fittings and parked rotor position. [Contact sheet](../../art/xr/quality/bundeswehr/katalog.jpg) · [C-130J-30 dimensions](https://www.bundeswehr.de/de/technische-daten-5353766)

The [standalone HTML file](../../Bundesheer-Designstudien.html) includes all 56 models and works offline after download. When comparing, the viewer can load 40 reference photos from their official sources. Use the arrow buttons or the left and right keys to browse the current category. When the divider has keyboard focus, the arrow keys adjust its position.

The MAN 14.280 comparison camera is matched to the lead truck in the 1920 × 1280 Austrian Armed Forces photo. Front tyre contact points, the cab roof and the rear edge of the canvas determine the perspective. Model dimensions and differences in silhouette remain visible. In photo comparison mode, “Reset view” restores the matched perspective. Scale comparison has its own framing. Direct link on a running development server: `/Bundesheer-Designstudien.html?lang=en&view=wipe#heer-man`. [Reference photo and vehicle](https://www.bundesheer.at/unser-heer/waffen-und-geraet/gelaendegaengiger-lastkraftwagen-man-14280)

Switching language preserves the model, category and divider position. Controls, dimensions, descriptions and alternative text are available in German and English. Add new copy in both languages and verify the switch in the browser.

## Build & Test

Für einen Neuaufbau des Archivs den Katalog-Commit `edb0cc60e243a62348d70ccea8da5b403e970488` separat auschecken, dort `npm ci` ausführen und auf `main` `node tools/bundesheer-katalog/build-reviewed-gallery.mjs <Checkout>` aufrufen. / To reproduce the archive, check out that catalogue commit separately, install its dependencies with `npm ci`, then run the same command from `main` with the checkout path.

```sh
node tools/bundesheer-katalog/build.mjs
node tools/bundesheer-katalog/test.mjs
node art/xr/quality/bundeswehr/export.mjs
node tools/bundesheer-katalog/build.mjs --de
node tools/bundesheer-katalog/test.mjs --de
npx vitest run tests/bundesheer-modelle.test.ts tests/man-fotoansicht.test.ts
```

Optionaler Online-Fototest / Optional online photo check: `CATALOG_PHOTOS_LIVE=1`.
