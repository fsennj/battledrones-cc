# Slowenien · Slovenia

[Offline-Katalog / Standalone catalogue](../../../../Slowenien-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-si` und der Offline-Katalog enthalten 41 Außenmodelle. Die Auswahl umfasst sechs Kettenfahrzeuge, acht Radfahrzeuge, sieben Flugzeuge, drei Hubschrauber, den Nurflügel Belin, zwei Schiffe, sechs Figuren und acht Gebäude. Im Fotomodus lassen sich für 23 Modelle Aufnahmen aus dem öffentlichen Inventar der Slovenska vojska zuschalten. Die Fotos werden online vom jeweiligen Herausgeber geladen. [Modelle und Einzelquellen](../../../../src/catalog/slowenien.json) · [Fotoverweise](../../../../tools/bundesheer-katalog/slowenien-fotos.json)

Im Größenvergleich stehen die Modelle neben demselben Wohnhaus, Fahrzeug und Menschen. Die Maßkarte gibt die gemessene Außenhülle der GLB-Datei in Metern an. Für die beiden Schiffe sind Länge und Breite amtlich belegt. Bei den Hubschraubern beeinflusst die geparkte Rotorstellung die Außenhülle. Ergänzte Höhen, Figuren und fiktive Gebäude sind gestalterische Richtmaße. Der M-55 S und der M-80A sind historische Studien. Die Triglav zeigt die ältere Außenansicht aus dem Bildinventar vor ihrer Modernisierung. [Luftfahrt](https://www.slovenskavojska.si/en/weapons-and-equipment/aviation) · [Schiffe](https://www.slovenskavojska.si/oborozitev-in-oprema/pomorstvo/) · [Triglav nach dem Umbau](https://www.slovenskavojska.si/medijsko-sredisce/novica/vecnamenska-ladja-triglav-znova-v-domacem-pristaniscu/) · [Gemessene Exportmaße](../../../../src/catalog/slowenien-masse.json)

## English

The country gallery at `models.html#land-si` and the standalone catalogue contain 41 exterior studies. The selection covers six tracked and eight wheeled vehicles, seven fixed-wing aircraft, three helicopters, the Belin flying wing, two naval vessels, six figures and eight buildings. An optional comparison loads photographs for 23 models directly from the Slovenian Armed Forces’ public inventory. The geometry and scale references work offline. [Models and individual sources](../../../../src/catalog/slowenien.json) · [Photo references](../../../../tools/bundesheer-katalog/slowenien-fotos.json)

Scale mode places each model beside the same house, vehicle and person. Catalogue dimensions are measured across the exported geometry in metres. Both ships use documented length and beam. Parked rotor position affects helicopter bounds. Supplementary heights, figures and fictional buildings use approximate design dimensions. The M-55 S and M-80A are historical studies. Triglav follows the earlier exterior in the photographic inventory, before modernisation. [Aviation](https://www.slovenskavojska.si/en/weapons-and-equipment/aviation) · [Ships](https://www.slovenskavojska.si/oborozitev-in-oprema/pomorstvo/) · [Triglav after modernisation](https://www.slovenskavojska.si/medijsko-sredisce/novica/vecnamenska-ladja-triglav-znova-v-domacem-pristaniscu/) · [Measured export bounds](../../../../src/catalog/slowenien-masse.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/slowenien/export.mjs
node tools/bundesheer-katalog/build.mjs --si
node tools/bundesheer-katalog/test.mjs --si
```
