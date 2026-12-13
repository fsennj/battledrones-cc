# Griechenland · Greece

[Offline-Katalog / Offline catalogue](../../../../Griechenland-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Ländergalerie (`models.html#land-gr`) und der Offline-Katalog enthalten dieselben 45 Außenmodelle. Unter den sechs Schiffen lassen sich die Fregatten Hydra und Kimon am offenen Gittermast beziehungsweise am geschlossenen Mast unterscheiden. Die Olympias zeigt die moderne Rekonstruktion einer athenischen Triere mit eingeholten Riemen. [Modellliste und Quellen](../../../../src/catalog/griechenland.json)

Neun Landfahrzeuge, acht Fluggeräte, sieben Figuren, sieben Geräte und acht fiktive Gebäude ergänzen die Schiffe. Beim Evzonen bilden einzeln modellierte Falten den weißen Rock. Leuchtturm, Marineschule und Bootshaus greifen die Bauformen griechischer Küstenorte auf. Die Katalogmaße beschreiben die exportierten Außenhüllen in Metern. Die Breite und Länge der Hubschrauber hängen von der dargestellten Rotorstellung ab. [Gemessene Modellmaße](../../../../src/catalog/griechenland-masse.json)

Der Größenvergleich mit Person, Auto und Haus funktioniert offline. Bei 21 Modellen kann ein Originalfoto als Online-Vergleich eingeblendet werden. [Fotos und Bildnachweise](../../../../tools/bundesheer-katalog/griechenland-fotos.json)

## English

The country gallery (`models.html#land-gr`) and offline catalogue contain the same 45 exterior models. Among the six vessels, the frigates Hydra and Kimon are identifiable by their open lattice mast and enclosed mast respectively. Olympias depicts the modern reconstruction of an Athenian trireme with its oars shipped. [Model list and sources](../../../../src/catalog/griechenland.json)

Nine ground vehicles, eight aircraft, seven figures, seven pieces of support equipment and eight fictional buildings accompany the ships. Individual folds form the Evzone's white skirt. The lighthouse, naval school and boathouse draw on Greek coastal architecture. The catalogue lists the exterior bounds of the exported models in metres. Helicopter width and length depend on the illustrated rotor positions. [Measured dimensions](../../../../src/catalog/griechenland-masse.json)

The person, car and house are included for offline scale comparison. An optional online photograph is available for 21 models. [Photographs and credits](../../../../tools/bundesheer-katalog/griechenland-fotos.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/griechenland/export.mjs
node tools/bundesheer-katalog/build.mjs --gr
node tools/bundesheer-katalog/test.mjs --gr
```
