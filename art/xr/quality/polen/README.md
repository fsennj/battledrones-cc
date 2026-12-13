# Polen · Modellkatalog

[Offline-Katalog / Standalone catalogue](../../../../Polen-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Unter `models.html#land-pl` stehen 31 polnische Außenstudien und zehn vorhandene Beskiden-Modelle mit Kenney-Bauteilen. Der Offline-Katalog enthält alle 41 Geometrien. Im Größenvergleich stehen Haus, Auto und Person mit dem ausgewählten Modell auf einer gemeinsamen Bodenebene. Die Maße beschreiben die dargestellte Außenhülle, einschließlich Spiegeln, Dachaufbauten und der gewählten Rotorstellung.

Die Sammlung umfasst 13 Bodenfahrzeuge, sieben Flugzeuge, vier Hubschrauber, sechs Figuren und elf Gebäude. Die Rosomak-Wanne gibt es mit Hitfist-Turm, als WEM mit erhöhtem Sanitätsraum und als Rak mit höherem Turm. Die Bryza hat vor den beiden Seitenleitwerken ein abgestrebtes Hochdeckertragwerk. Die Anakonda trägt Schwimmkörper, Winde und orangefarbene Bugverkleidung. Kaserne, Flugzeughangar und Kavalleriestall sind freie Entwürfe nach historischen polnischen Bautypen. Sechs Modelle haben im Offline-Katalog ein optionales, online geladenes Vergleichsfoto mit Urheber- und Lizenzangabe.

## English

Open `models.html#land-pl` for 31 Polish exterior studies and ten existing Beskids models built with Kenney parts. The standalone catalogue embeds all 41 meshes. Compare any model with a house, car and adult on a shared ground plane. Dimensions describe the model envelope, including mirrors, superstructures and the depicted rotor position.

The collection comprises 13 ground vehicles, seven aeroplanes, four helicopters, six figures and eleven buildings. Three Rosomak variants share the hull and differ above the deck. They carry a low Hitfist turret, a raised medical cabin on the WEM or a taller turret on the Rak. The Bryza has a strut-braced high wing and twin fins. The Anakonda carries flotation packs, a hoist and an orange nose. The barracks, hangar and cavalry stable are fictional interpretations of Polish architectural types. Six models have optional online comparison photos with individual attribution and licensing.

## Quellen und Export / Sources and export

[Modellinventar mit Vorbildern / Inventory and references](../../../../src/catalog/polen.json) · [Gemessene Hüllmaße / Measured bounds](../../../../src/catalog/polen-masse.json) · [Fotografien und Lizenzen / Photographs and licences](../../../../tools/bundesheer-katalog/polen-fotos.json)

```sh
node art/xr/quality/polen/export.mjs
node tools/bundesheer-katalog/build.mjs --pl
node tools/bundesheer-katalog/test.mjs --pl
```
