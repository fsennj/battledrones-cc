# Serbien · Serbia

[Deutsch](#deutsch) · [English](#english) · [Offline-Katalog / Standalone catalogue](../../../../Serbien-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-rs` und der Offline-Katalog enthalten 43 Außenmodelle. Lazar 3 und Miloš lassen sich an Achszahl, Front und Fensterreihe unterscheiden. Den Soko G-4 mit Tandemhaube und einem Auslass kann man dem einsitzigen J-22 mit zwei Auslässen gegenüberstellen. Bei der Donauflottille bilden das Mehrzweckschiff Typ 331 und das Landungsboot Typ 411 zwei unterschiedliche Decksformen ab. [Modellliste und Einzelquellen](../../../../src/catalog/serbien.json)

17 Modelle haben einen optionalen Fotovergleich mit Aufnahmen des Verteidigungsministeriums und der serbischen Streitkräfte. Die Links laden die Originalbilder online. Alle Modelle und die Referenzen für den Größenvergleich sind in der HTML-Datei enthalten. Die acht Gebäude sind fiktive Entwürfe. Figuren, Unterstützungsgerät und Fahrzeugdetails sind für den Modellmaßstab vereinfacht. Maßkarten geben die tatsächlichen Außenmaße des Exports einschließlich sichtbarer Ausrüstung und Rotorstellung an. [Bildnachweise](../../../../tools/bundesheer-katalog/serbien-fotos.json) · [Maßkarten](../../../../src/catalog/serbien-masse.json)

## English

The gallery at `models.html#land-rs` and the standalone catalogue contain 43 exterior models. Axle count, nose shape and side windows distinguish the Lazar 3 from the Miloš. The tandem-seat, single-exhaust Soko G-4 can be compared with the single-seat, twin-exhaust J-22. The Type 331 multipurpose vessel and Type 411 landing craft illustrate two different deck arrangements of the River Flotilla. [Models and individual sources](../../../../src/catalog/serbien.json)

Seventeen models have an optional photo comparison with material from the Ministry of Defence and the Serbian Armed Forces. Original photographs load online. All models and physical scale references are embedded in the standalone HTML file. The eight buildings are fictional designs. Figures, support equipment and vehicle details are simplified for model scale. Dimension cards give measured bounds of the exports, including visible equipment and rotor position. [Photographs and credits](../../../../tools/bundesheer-katalog/serbien-fotos.json) · [Measured dimensions](../../../../src/catalog/serbien-masse.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/serbien/export.mjs
node tools/bundesheer-katalog/build.mjs --rs
node tools/bundesheer-katalog/test.mjs --rs
```
