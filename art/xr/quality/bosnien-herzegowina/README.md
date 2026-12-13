# Bosnien und Herzegowina · Bosnia and Herzegovina

[Deutsch](#deutsch) · [English](#english) · [Offline-Katalog / Standalone catalogue](../../../../Bosnien-Herzegowina-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Galerie unter `models.html#land-ba` zeigt 42 Modelle. Die Fotos der Übergaben in Rajlovac und der Huey-II-Lieferung dienen als Vorbilder für Karosserie, Verglasung und Lackierung. Gruppenbilder zeigen auch das Umfeld der jeweiligen Übergabe. Bei elf Einträgen lässt sich das Foto online neben dem drehbaren Modell öffnen. Die Modellansicht und der Maßstabsvergleich funktionieren offline. [Fotoliste und Bildnachweise](../../../../tools/bundesheer-katalog/bosnien-herzegowina-fotos.json)

Die Soko G-2 Galeb und J-21 Jastreb stehen für den historischen Flugzeugbau in Mostar. Die Karten kennzeichnen historische Muster, Typstudien für dokumentierte Aufgaben und die acht fiktiven Gebäude. Maße und Proportionen sind angenähert. Die Maßkarten geben die Abmessungen des exportierten Modells einschließlich Ausrüstung und sichtbarer Rotorstellung wieder. [Modellliste mit Einzelquellen](../../../../src/catalog/bosnien-herzegowina.json) · [Gemessene Außenmaße](../../../../src/catalog/bosnien-herzegowina-masse.json)

## English

The gallery at `models.html#land-ba` contains 42 models. Photographs of the Rajlovac handovers and Bell's Huey II delivery informed the bodywork, glazing and paintwork. Group photographs also show the presentation setting. Eleven entries have an optional online photo comparison. All 3D views and scale comparisons work offline. [Photographs and credits](../../../../tools/bundesheer-katalog/bosnien-herzegowina-fotos.json)

The Soko G-2 Galeb and J-21 Jastreb represent historical aircraft production in Mostar. The catalogue identifies historical aircraft, representative studies of documented roles and eight fictional buildings. Dimensions and proportions are approximate. Dimension cards report the bounds of each exported model, including visible equipment and the rotor position shown. [Models and individual sources](../../../../src/catalog/bosnien-herzegowina.json) · [Measured dimensions](../../../../src/catalog/bosnien-herzegowina-masse.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/bosnien-herzegowina/export.mjs
node tools/bundesheer-katalog/build.mjs --ba
node tools/bundesheer-katalog/test.mjs --ba
```
