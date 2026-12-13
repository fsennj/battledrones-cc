# Kroatien · Croatia

[Offline-Katalog / Standalone catalogue](../../../../Kroatien-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-hr` und die Offline-Datei enthalten 42 Außenmodelle mit Einzelansicht und Größenvergleich. Die beiden Patria-Ausführungen teilen sich das Fahrgestell. Die Dachaufbauten unterscheiden sich in Breite und Silhouette. Beim Air Tractor stehen sich die Landversion mit Spornrad und der Fire Boss mit zwei Schwimmern gegenüber. Die acht Gebäude sind fiktive Entwürfe für den Spielmaßstab. Die Maßkarten geben die gemessenen Außenmaße der exportierten Modelle an. Fahrzeugproportionen und Gebäudehöhen sind angenähert. [Modellliste und Einzelquellen](../../../../src/catalog/kroatien.json) · [Maßkarten](../../../../src/catalog/kroatien-masse.json)

Für 15 Studien lädt die Vergleichsansicht auf Wunsch ein Foto aus einem öffentlichen Bildbeitrag des kroatischen Verteidigungsministeriums. Gruppenbilder und Detailaufnahmen geben den jeweiligen Aufnahmeausschnitt wieder. Alle Modell- und Maßstabsansichten funktionieren offline. [Fotoliste und Bildquellen](../../../../tools/bundesheer-katalog/kroatien-fotos.json)

## English

The country gallery at `models.html#land-hr` and the standalone file include 42 exterior models in individual and scale views. Both Patria variants share a chassis and have distinct roof silhouettes. The two Air Tractors show the difference between tailwheel landing gear and the Fire Boss amphibious floats. The eight buildings are fictional designs for the game. Dimension cards show measured bounds of the exported meshes. Vehicle proportions and building heights are approximate. [Models and individual sources](../../../../src/catalog/kroatien.json) · [Measured bounds](../../../../src/catalog/kroatien-masse.json)

An optional comparison for 15 models loads a photograph from a Croatian Ministry of Defence publication. Some show a group or a detail. All model and scale views work offline. [Photos and original publications](../../../../tools/bundesheer-katalog/kroatien-fotos.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/kroatien/export.mjs
node tools/bundesheer-katalog/build.mjs --hr
node tools/bundesheer-katalog/test.mjs --hr
```
