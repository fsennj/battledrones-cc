# Rettungsdienste Liechtenstein

[Offline-Katalog / Standalone catalogue](../../../../Liechtenstein-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-li` und die eigenständige HTML-Datei enthalten 42 Modelle. Die acht Schaaner Fahrzeuge lassen sich der Nummer nach vergleichen. Der Volvo trägt einen hohen Abrollbehälter, der kompaktere Renault einen gelb gerahmten Aufbau. In der Bergrettung zeigen Sommer- und Winterteam ihre unterschiedliche Ausrüstung. Zur Auswahl gehören auch die Gebirgstrage mit Einrad, der Akja, der Hubretter aus Vaduz sowie der gelb-blaue Rettungshubschrauber aus Balzers. [Feuerwehr Schaan](https://feuerwehr-schaan.li/feuerwehr/ausruestung/) · [Feuerwehr Triesenberg](https://feuerwehr-triesenberg.li/ueber-die-fw-tbg/) · [Bergrettung](https://www.bergrettung.li/) · [AP3](https://stiftung-ap3.li/)

Für 15 Studien kann man im Offline-Katalog ein Foto vom jeweiligen Herausgeber online zuschalten. Die Modelle, ihre Beschreibungen und die Vergleichsobjekte für den Maßstab sind eingebettet. Die Maße auf den Karten geben die Außenhülle der exportierten Miniatur in Metern an. Fahrzeugproportionen sind angenähert. Die acht Gebäude sind fiktive Architekturentwürfe. Die Tafel am Gemeindehaus greift das dokumentierte orange-blaue Zeichen des Notfalltreffpunkts auf. [Einzelquellen und Modellrichtmaße](../../../../src/catalog/liechtenstein.json) · [Gemessene Außenmaße](../../../../src/catalog/liechtenstein-masse.json) · [Fotoverweise](../../../../tools/bundesheer-katalog/liechtenstein-fotos.json) · [Notfalltreffpunkt der Gemeinde Ruggell](https://www.ruggell.li/files/attachments/Flyer-Gemeindeschutz-Ruggell.pdf)

## English

The country gallery at `models.html#land-li` and the standalone catalogue contain 15 road vehicles, one helicopter, eight rescue and support personnel, ten equipment models and eight buildings. Schaan's numbered vehicles, the Vaduz aerial platform and the Balzers helicopter are based on documented subjects. The equipment and role studies depict representative examples. All eight buildings are fictional designs. [Inventory and individual references](../../../../src/catalog/liechtenstein.json)

All geometry and scale references work offline. Optional photo comparison loads images for 15 models from the original publishers. The catalogue gives the measured outer dimensions of the exported meshes in metres. Vehicle proportions are approximate. [Measured dimensions](../../../../src/catalog/liechtenstein-masse.json) · [Photo references](../../../../tools/bundesheer-katalog/liechtenstein-fotos.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/liechtenstein/export.mjs
node tools/bundesheer-katalog/build.mjs --li
node tools/bundesheer-katalog/test.mjs --li
```
