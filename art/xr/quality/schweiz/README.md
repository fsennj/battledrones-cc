# Schweiz · Modellkatalog

[Offline-Katalog / Standalone catalogue](../../../../Schweiz-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-ch` und die eigenständige HTML-Datei enthalten dieselben 41 Außenstudien. Dazu gehören vier Kettenfahrzeuge, zehn Radfahrzeuge, acht Flugzeuge, vier Hubschrauber, ein Patrouillenboot, sechs Figuren und acht Gebäude. In den Größenvergleich lassen sich ein Wohnhaus, ein Auto und eine erwachsene Person einblenden. Die angezeigten Maße sind die Außenmaße der Miniatur in Metern. Bei Hubschraubern schließt die gemessene Hülle die dargestellte Rotorstellung ein.

Beim Sanitätspiranha 6×6 lassen sich drei Achsen zählen, bei den drei anderen Piranha-Studien vier. Piranha IIIC und IV unterscheiden sich am geschlossenen Führungsaufbau beziehungsweise am Schild und abgelegten Arbeitsarm. Die F/A-18C und D zeigen unterschiedliche Kanzeln für einen und zwei Sitze. Der Heckrotor der EC635 sitzt in einer durchbrochenen Heckflosse. Mirage IIIS und Alouette III sind historische Studien. Die Twin Otter vertritt den Vermessungsflugdienst. Die Gebäude sind fiktive Entwürfe nach Schweizer Bautypen. Sechs Studien bieten ein online geladenes Vergleichsfoto mit Urheber und Lizenz.

## English

The country gallery at `models.html#land-ch` and the standalone HTML file contain the same 41 exterior studies. The collection includes four tracked vehicles, ten wheeled vehicles, eight aeroplanes, four helicopters, one patrol boat, six figures and eight buildings. Enable the house, car and adult figure for a scale comparison. Dimensions are the outside measurements of the miniature in metres, including the illustrated rotor orientation for helicopters.

The medical Piranha 6×6 has three axles. The other three Piranha studies have four. Compare the enclosed command body on the IIIC with the blade and folded engineering arm on the IV. The F/A-18C and D have different canopies for one and two seats. The EC635 tail rotor sits in an opening through the tail fin. The Mirage IIIS and Alouette III represent historic types. The Twin Otter represents the survey flight service. Buildings are fictional designs inspired by Swiss architecture. Six entries include an optional online comparison photograph with individual attribution and licence.

## Quellen und Export / Sources and export

[Inventar und Vorbilder / Inventory and sources](../../../../src/catalog/schweiz.json) · [Gemessene Hüllmaße / Measured mesh bounds](../../../../src/catalog/schweiz-masse.json) · [Fotografien und Lizenzen / Photographs and licences](../../../../tools/bundesheer-katalog/schweiz-fotos.json)

```sh
node art/xr/quality/schweiz/export.mjs
node tools/bundesheer-katalog/build.mjs --ch
node tools/bundesheer-katalog/test.mjs --ch
```
