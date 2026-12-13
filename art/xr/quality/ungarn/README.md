# Ungarn · Hungary

[Offline-Katalog / Standalone catalogue](../../../../Ungarn-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-hu` und der Offline-Katalog zeigen 41 Modelle. Die Auswahl umfasst sieben Kettenfahrzeuge, sieben Radfahrzeuge, ein Donauschiff, acht Flugzeuge, vier Hubschrauber, sechs Figuren und acht Gebäude. Bei den Gripen sind die unterschiedlich langen Kanzeln der C- und D-Version sichtbar. H145M und H225M unterscheiden sich unter anderem an Heckrotor, Fahrwerk und Kabinenform. [Inventar und Einzelquellen](../../../../src/catalog/ungarn.json)

Der Maßstabsvergleich stellt jedes Modell neben Wohnhaus, Fahrzeug und Person. Die Maßkarte zeigt die gemessene Außenhülle in Metern einschließlich Anbauteilen und der dargestellten Rotorstellung. Die AM-31 Dunaújváros hat die belegte Länge von 27 m und Breite von 6,5 m. Viele andere Außenmaße sind gerundete Richtwerte. Die Figuren interpretieren Uniformen, die Gebäude sind fiktive Architekturstudien. [Schiffsregister](https://www.hajoregiszter.hu/hajoadatlap/am-31_dunaujvaros/2025?nyelv=en) · [Exportmaße](../../../../src/catalog/ungarn-masse.json)

## English

The country gallery at `models.html#land-hu` and the standalone catalogue contain 41 models. There are seven tracked vehicles, seven wheeled vehicles, one Danube vessel, eight fixed-wing aircraft, four helicopters, six figures and eight buildings. The Gripen C and D have different canopy lengths. The H145M and H225M have distinct tail rotors, landing gear and cabin profiles. [Inventory and individual sources](../../../../src/catalog/ungarn.json)

The scale view places each model beside a house, a vehicle and a person. Dimensions are measured in metres across the exported geometry, including external fittings and the displayed rotor position. The AM-31 Dunaújváros uses its documented length of 27 m and beam of 6.5 m. Many other exterior dimensions are approximate. The figures interpret uniforms, and the buildings are fictional architectural studies. [Vessel registry](https://www.hajoregiszter.hu/hajoadatlap/am-31_dunaujvaros/2025?nyelv=en) · [Export dimensions](../../../../src/catalog/ungarn-masse.json)

## Fotos und Export / Photography and export

Die sechs zuschaltbaren Originalfotos werden online geladen. Die 3D-Modelle und Größenreferenzen sind für die Offline-Ansicht eingebettet. The six optional original photographs are loaded online. All models and scale references are embedded for offline viewing. [Bildnachweise und Lizenzen / Photo credits and licences](../../../../tools/bundesheer-katalog/ungarn-fotos.json)

```sh
node art/xr/quality/ungarn/export.mjs
node tools/bundesheer-katalog/build.mjs --hu
node tools/bundesheer-katalog/test.mjs --hu
```
