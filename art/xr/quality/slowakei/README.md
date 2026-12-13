# Slowakei · Slovakia

[Offline-Katalog / Standalone catalogue](../../../../Slowakei-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie unter `models.html#land-sk` und der Offline-Katalog zeigen fünf Kettenfahrzeuge, zehn Radfahrzeuge, acht Flugzeuge, vier Hubschrauber, sechs Figuren und acht Gebäude. Die Auswahl verbindet dokumentierte Fahrzeuge mehrerer Zeiträume mit ausdrücklich gekennzeichneten Entwurfsstudien.

**Varianten vergleichen.** Beim Tatrapan teilen sich ZASA und AMB die Kabine und die ungewöhnliche Achsanordnung. Sie unterscheiden sich am hinteren Aufbau, an den Dachluken und den Sanitätszeichen. Beim L-410FG sind vor der Pilotenscheibe die Fenster des Beobachterplatzes modelliert. F-16C und F-16D unterscheiden sich an Haubenlänge und Haubenrahmen. Beim Patria ist die Ambulanz als ausgelieferte Ausführung belegt. Die Schützenpanzervariante ist eine Studie zur Bestellung. [Patria](https://www.patriagroup.com/newsroom/news/2026/patria-completes-deliveries-of-patria-amv-xp-8x8-ambulance-vehicles-to-slovakia)

**Maßstab.** Alle GLBs verwenden Meter. Die Karten zeigen gemessene Hüllmaße des Exports, bei Hubschraubern mit der dargestellten Rotorstellung. Das Modell der Božena 5 mit Frontgerät misst 3,35 × 7,32 × 2,40 m. Für Aligátor, Aktis, Tatra 813 ohne Plane, Zuzana 2 und L-410FG liegen ebenfalls veröffentlichte Außenmaße zugrunde. Weitere Modellmaße sind Richtwerte. Die acht Gebäude sind fiktive Entwürfe, die Figuren freie Uniformstudien. [Božena 5](https://www.bozena.eu/portfolio/bozena-5/?lang=en) · [Fahrzeuge und individuelle Quellen](../../../../src/catalog/slowakei.json) · [Gemessene Modellmaße](../../../../src/catalog/slowakei-masse.json)

## English

The gallery at `models.html#land-sk` and the standalone catalogue include five tracked and ten wheeled vehicles, eight aeroplanes, four helicopters, six figures and eight buildings. The selection spans several periods and labels design studies separately.

**Comparing variants.** The Tatrapan ZASA and AMB share a cab and axle layout. Their rear modules, roof hatches and medical markings distinguish them. The L-410FG has a glazed observation station ahead of the flight deck. The F-16C and F-16D differ in canopy length and framing. The Patria ambulance represents a delivered variant. The infantry carrier is a design study of the ordered variant. [Patria](https://www.patriagroup.com/newsroom/news/2026/patria-completes-deliveries-of-patria-amv-xp-8x8-ambulance-vehicles-to-slovakia)

**Scale.** GLBs use metres. The cards show measured export bounds, including the displayed rotor position on helicopters. The Božena 5 with its front attachment measures 3.35 × 7.32 × 2.40 m. The Aligátor, Aktis, uncovered Tatra 813, Zuzana 2 and L-410FG also use published exterior dimensions. Other dimensions are approximate. The eight buildings are fictional designs and the figures are interpretations of uniforms. [Božena 5](https://www.bozena.eu/portfolio/bozena-5/?lang=en) · [Inventory and individual sources](../../../../src/catalog/slowakei.json) · [Measured model dimensions](../../../../src/catalog/slowakei-masse.json)

## Fotos und Modellquellen / Photographs and model sources

Sechs unveränderte Online-Fotos sind über die Vergleichsansicht zuschaltbar. Die 3D-Geometrie und die drei Größenreferenzen sind im Offline-Katalog eingebettet. Six optional online photographs are available in the comparison view. The standalone catalogue embeds all 3D geometry and the three scale references. [Fotoverzeichnis mit Urhebern und Lizenzen / Photo credits and licences](../../../../tools/bundesheer-katalog/slowakei-fotos.json)

- L-410FG mit Beobachterkanzel / L-410FG observation nose. [Slowakisches Verteidigungsministerium / Slovak Ministry of Defence](https://www.mosr.sk/data/att/107162.pdf)
- Ehrenwache und Uniform / Honour guard and ceremonial dress. [Prezident Slovenskej republiky](https://www.prezident.sk/cestna-straz/)
- Kasernenarchitektur / Barracks architecture. [Vojenský historický ústav](https://www.vhu.sk/8670-sk/architektura-historickych-kasarni-na-slovensku-historicko-spolocensky-a-architektonicky-vyvoj-do-roku-1918/)

## Export und Prüfung / Export and verification

Im Git-Checkout ausführen. Run from the repository root.

```sh
node art/xr/quality/slowakei/export.mjs
node tools/bundesheer-katalog/build.mjs --sk
node tools/bundesheer-katalog/test.mjs --sk
```
