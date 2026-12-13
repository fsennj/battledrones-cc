# Länderkataloge · Country catalogues

[Deutsch](#deutsch) · [English](#english) · [Offline-Länderauswahl / Offline country index](../../../../Laenderkatalog.html)

## Deutsch

Der Europa-Ausbau ergänzt 1.107 Modelle in 47 Länderkatalogen. Alle 51 europäischen Kataloge der bestehenden Länderauswahl enthalten mindestens 45 Modelle. Die Zusammensetzung berücksichtigt Binnenländer, Kleinstaaten und historische Vorbilder. Der [Qualitätsstandard](../KATALOG-QUALITAET.md) gilt auch für ältere Modelle.

Die 34 zusätzlichen Sammlungen enthalten zusammen 1.530 Außenmodelle. Alle 27 EU-Mitglieder sind im Gesamtkatalog vertreten. Unter „Übriges Europa“ sind auch Kosovo, Russland, die Türkei, Georgien, Armenien, Aserbaidschan und Kasachstan einsortiert. China und die USA sind ebenfalls über die Länderauswahl erreichbar. Die Auswahl beschreibt den Umfang dieser Sammlung.

Norwegen, die Türkei und China umfassen jeweils 45 Modelle. Wie Griechenland zeigt jedes Land sechs Wasserfahrzeuge, neun Landfahrzeuge, acht Fluggeräte, sieben Figuren, acht Gebäude und sieben Geräte. Beispiele sind die norwegische Fram und die Stabkirche Borgund, das türkische Rettungsschiff Alemdar und der Uhrturm von İzmir sowie Chinas Forschungstauchboot Jiaolong und ein Tulou-Rundbau aus Fujian. [Norwegen](norwegen-katalog.jpg) · [Türkei](tuerkei-katalog.jpg) · [China](china-katalog.jpg)

Bei den Kleinstaaten greifen die Studien lokale Dienste und Sammlungen auf, etwa die Feuerwehr Andorras, den Triebwagen AB-03 in San Marino und die historischen Fahrzeuge der Vatikanischen Museen. Vorbildbezogene Außenmodelle stehen neben fiktiven Funktionsbauten. Katalogmaße sind die gemessenen Außenhüllen der Spielmodelle. In den Inventaren stehen Entwurfsmaße und gerundete Vorbildmaße.

Die GLBs liegen in [public/assets/xr/laender](../../../../public/assets/xr/laender). Der Onlinekatalog öffnet ein Land über `models.html#land-no`, die lokale Länderauswahl über die jeweilige HTML-Datei. Der Maßstabsvergleich mit Person, Auto und Haus funktioniert offline. Die 166 optionalen Originalbilder werden erst beim Fotovergleich online angefordert. [Inventare und Vorbilder](../../../../src/catalog/ausbau) · [Gemessene Modellmaße](../../../../src/catalog/ausbau-masse) · [Bildnachweise](../../../../tools/bundesheer-katalog/ausbau-fotos.json)

## English

The European expansion adds 1,107 models across 47 catalogues. All 51 European collections in the existing country index now contain at least 45 models. Their mix reflects landlocked countries, microstates and historical subjects. The [quality standard](../KATALOG-QUALITAET.md#english) also applies to older models.

The 34 additional collections contain 1,530 exterior models. The complete catalogue covers all 27 EU members. Its “Other European countries” filter includes Kosovo, Russia, Türkiye, Georgia, Armenia, Azerbaijan and Kazakhstan. China and the United States are also available in the country index. These groups describe the scope of this collection.

Norway, Türkiye and China each contain 45 models. Each collection matches Greece with six watercraft, nine ground vehicles, eight aircraft, seven figures, eight buildings and seven pieces of equipment. Examples include Norway’s Fram and Borgund Stave Church, Türkiye’s rescue ship Alemdar and İzmir Clock Tower, and China’s research submersible Jiaolong and a circular Fujian tulou. [Norway](norwegen-katalog.jpg) · [Türkiye](tuerkei-katalog.jpg) · [China](china-katalog.jpg)

The microstate collections feature local services and museum objects, including Andorra’s fire brigade, San Marino’s AB-03 railcar and the historic vehicles of the Vatican Museums. Exterior models of specific vehicles sit alongside fictional service buildings. Displayed dimensions are the measured bounds of the game models. Source inventories contain design dimensions and rounded prototype measurements.

The downloadable GLBs live in [public/assets/xr/laender](../../../../public/assets/xr/laender). In the web gallery, use a country link such as `models.html#land-no`. In the offline index, choose a local HTML file. The person, car and house are embedded for offline scale comparison. The 166 optional original images load online when photo comparison is selected. [Inventories and references](../../../../src/catalog/ausbau) · [Measured model dimensions](../../../../src/catalog/ausbau-masse) · [Photo credits](../../../../tools/bundesheer-katalog/ausbau-fotos.json)

## Fotovergleiche / Photo comparisons

Für jedes der drei erweiterten Länder sind 21 Vergleichsfotos mit Quellen und Bildnachweisen hinterlegt. Jedes Bild lässt sich im jeweiligen Offline-Katalog auf Wunsch online einblenden. Each expanded country has 21 credited reference photographs that can be displayed online in the corresponding offline catalogue.

[Norwegen / Norway](../../../../tools/bundesheer-katalog/norwegen-plus-fotos.json) · [Türkei / Türkiye](../../../../tools/bundesheer-katalog/tuerkei-plus-fotos.json) · [China](../../../../tools/bundesheer-katalog/china-plus-fotos.json) · [Frühere Referenzen / Previous references](../../../../tools/bundesheer-katalog/ausbau-fotos.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/laenderausbau/export.mjs
node tools/bundesheer-katalog/build-laender.mjs
node tools/bundesheer-katalog/test-laender.mjs
```

`export.mjs norwegen` aktualisiert das gesamte norwegische Inventar. Build und Browserprüfung akzeptieren einzelne Ländercodes wie `NO TR CN`. Der Browsertest schreibt die gerenderten Vergleichsansichten nach `node_modules/.cache/laender-qs/`.

`export.mjs norwegen` refreshes the full Norwegian inventory. The builder and browser tests accept individual country codes such as `NO TR CN`. The browser test writes rendered comparison sheets to `node_modules/.cache/laender-qs/`.

## Vorbildvergleich / Visual comparisons

[West- und Südeuropa / Western and southern Europe](europa-west45-abgleich.md) · [Osteuropa und Kaukasus / Eastern Europe and the Caucasus](europa-ost45-abgleich.md) · [Kleinstaaten und Inseln / Smaller states and islands](europa-klein45-abgleich.md) · [Ältere Kataloge / Established catalogues](europa-bestand45-abgleich.md)
