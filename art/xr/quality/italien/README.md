# Italien · Modellkatalog

[Offline-Katalog / Offline catalogue](../../../../Italien-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Serie umfasst neun Landfahrzeuge, sechs Flugzeuge, drei Hubschrauber, sechs Figuren und sieben Gebäude. Die italienischen Namen bleiben beim Sprachwechsel erhalten. Im laufenden Spielprojekt öffnet `models.html#land-it` die Länderansicht. Der separate HTML-Katalog enthält sämtliche Modellgeometrien und funktioniert auch ohne Server. Sieben zuschaltbare Vergleichsfotos werden online geladen. Beim Alpino zeigt das Referenzfoto den Hut.

Die Außenmaße sind Modellrichtwerte in Metern. Bei Figuren behält das Gepäck seine Proportionen. Bei Hubschraubern bestimmt die dargestellte Rotorstellung die gemessene Breite und Tiefe. Haus, Auto und Person im Größenvergleich verwenden denselben Maßstab wie die Modelle. Die sieben Gebäude sind fiktive Standortentwürfe. Die Einträge zeigen Außenmodelle für den Katalog. Die Auswahl umfasst auch bekannte ältere Muster wie den MB-339PAN.

## English

The series contains nine ground vehicles, six aircraft, three helicopters, six figures and seven buildings. Italian names remain visible in both languages. Open `models.html#land-it` in the running project for the country gallery. The standalone HTML catalogue embeds all geometry and works without a server. Seven optional comparison photographs load online. The Alpino reference photograph shows the hat.

Overall dimensions are approximate modelling targets in metres. Figure equipment keeps its proportions. Helicopter width and depth reflect the depicted rotor azimuth. The comparison house, car and person use the same scale as the model. The seven buildings are fictional site designs. The entries are exterior catalogue models. The selection includes familiar older types such as the MB-339PAN.

## Quellen und Reproduktion / Sources and reproduction

[Modellliste und Quellen je Studie / Inventory and per-study references](../../../../src/catalog/italien.json) · [Bildnachweise und Lizenzen / Photo credits and licences](../../../../tools/bundesheer-katalog/italien-fotos.json) · [Gemessene GLB-Maße / Measured GLB bounds](../../../../src/catalog/italien-masse.json)

```sh
node art/xr/quality/italien/export.mjs
node tools/bundesheer-katalog/build.mjs --it
node tools/bundesheer-katalog/test.mjs --it
```
