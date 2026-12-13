# Großbritannien · Modellkatalog

[Offline-Katalog / Standalone catalogue](../../../../Grossbritannien-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Unter `models.html#land-gb` stehen 31 neue britische Außenstudien und die zehn vorhandenen Kenney-Modelle der Pennines-Serie. Insgesamt gibt es zwölf Landfahrzeuge, sechs Flugzeuge, fünf Hubschrauber, ein Sea Boat, sechs Figuren und elf Gebäude. Die Außenmodelle lassen sich als GLB herunterladen. Der separate Katalog enthält alle 41 Geometrien und funktioniert ohne Server.

Die 3D-Studien orientieren sich an den verlinkten Außenansichten. Der Challenger 3 ist als Vorserienmodell bezeichnet. Beim Wildcat AH1 und beim HMA2 unterscheidet sich insbesondere die Form unter dem Bug. Nissen Hut, Watch Office und Drill Hall sind fiktive Entwürfe nach britischen Bautypen. Die angezeigten Modellmaße in Metern schließen Anbauteile und die dargestellte Rotorstellung ein. Haus, Auto und Person im Maßstabsvergleich verwenden denselben Metermaßstab.

Zehn Originalfotos lassen sich für die jeweilige Studie zuschalten. Beim Fotomodus lädt der Browser die Aufnahme online. Bildnachweis und Herkunft sind im Viewer verlinkt.

## English

Open `models.html#land-gb` for 31 new British exterior studies and the ten existing Kenney Pennines models. The selection includes twelve ground vehicles, six planes, five helicopters, one sea boat, six figures and eleven buildings. GLBs are available for download. The standalone catalogue embeds all 41 models and works without a server.

The exterior studies are based on the linked references. The Challenger 3 represents a pre-production vehicle. The Army Wildcat AH1 and naval HMA2 have distinct nose profiles. The Nissen hut, watch office and drill hall are fictional designs based on British building types. Displayed dimensions are approximate model dimensions in metres, including protruding parts and the depicted rotor azimuth. House, car and adult figure use the same metre scale in comparison mode.

Ten original photographs can be selected alongside their corresponding studies. The browser loads these photographs online. The viewer links to their credits and source pages.

## Quellen und Export / Sources and export

[Modelle und Vorbilder / Inventory and references](../../../../src/catalog/grossbritannien.json) · [Gemessene Modellmaße / Measured bounds](../../../../src/catalog/grossbritannien-masse.json) · [Fotos und Lizenzen / Photo credits and licences](../../../../tools/bundesheer-katalog/grossbritannien-fotos.json)

```sh
node art/xr/quality/grossbritannien/export.mjs
node tools/bundesheer-katalog/build.mjs --gb
node tools/bundesheer-katalog/test.mjs --gb
```
