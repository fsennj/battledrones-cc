# Tschechien · Czechia

[Modellkatalog / Catalogue](../../../../Tschechien-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

45 drehbare Außenmodelle in Metern. Das Paket enthält vier Ketten- und zehn Radfahrzeuge, acht Flugzeuge, fünf Hubschrauber, sechs Figuren und acht Gebäude sowie vier historische Sammlungsmodelle. Die auf der Modellkarte angezeigten Maße sind die gemessenen Außenmaße des fertigen GLB. Die Kalibrierung nutzt gerundete Richtwerte. Bei Hubschraubern hängt die Ausdehnung in der Draufsicht auch von der Stellung der Rotorblätter ab.

**Vergleiche im Katalog.** Beim Pandur II stehen der flache KBVP-Dachaufbau und die höhere Funkkabine des KOVS nebeneinander zur Wahl. Beim Gripen C und D unterscheidet sich die Länge der Cockpithaube. Beim Tatra 815-7 lassen sich überplante Doppelkabinen-Variante und Tankfahrzeug aus derselben Ansicht vergleichen. Die Online-Fotos sind optional. Urheber, Lizenz und Dateiseite stehen im [Fotoverzeichnis](../../../../tools/bundesheer-katalog/tschechien-fotos.json).

Die Figuren sind freie Uniformstudien. Die Gebäude sind fiktive Entwürfe mit böhmischen Architekturmerkmalen. Historische Fahrzeuge und Luftfahrzeuge sind in der Auswahl gekennzeichnet. Das Paket bildet eine Auswahl über mehrere Zeiträume ab.

## English

45 rotatable exterior models in metres, covering four tracked and ten wheeled vehicles, eight aeroplanes, five helicopters, six figures and eight buildings, plus four historic exhibits. Each card reports the bounding dimensions measured from the exported GLB. Calibration uses approximate design dimensions. The helicopter footprint also depends on the angle of the rotor blades.

**Catalogue comparisons.** Compare the compact roof station of the KBVP against the higher radio compartment of the Pandur II KOVS, the canopy lengths of the Gripen C and D, or the canvas-covered double cab and tanker variants of the Tatra 815-7. Optional photographs link to their authors, licences and file pages in the [photo index](../../../../tools/bundesheer-katalog/tschechien-fotos.json).

The figures are uniform studies. The fictional buildings interpret Bohemian architectural forms. The catalogue spans several periods and labels historical exhibits.

[Sichtabnahme der 33 Nacharbeiten / Visual review of the 33 revisions](sichtabnahme-nacharbeit6.md)

## Quellen / Sources

- Fahrzeugtypen und äußere Proportionen / Vehicle types and exterior proportions. [Fahrzeugkatalog / Vehicle catalogue](https://www.army.cz/assets/files/9368/Katalog_kolov__a_p_sov__techniky.pdf)
- Flugzeug- und Hubschraubervarianten / Aircraft designations. [Tschechische Militärluftfahrtbehörde / Czech military aviation authority](https://maa-cze.mo.gov.cz/sites/maa-cze/files/2024-03/Technicky_bulletin%202_2024.pdf)
- Feldbekleidung und Baretts / Field dress and berets. [Oděv vzor 95](https://doarmady.mo.gov.cz/o-armade/armypedia/vystroj/odev-vz-95) · [Barety](https://doarmady.mo.gov.cz/o-armade/armypedia/vystroj/barety)
- Architekturkontext / Architectural context. [Vojenský historický ústav Praha · Kbely](https://www.vhu.cz/muzea/zakladni-informace-o-lm-kbely/)

## Export und Prüfung / Export and verification

Im Git-Checkout ausführen. Run from the repository root.

```sh
node art/xr/quality/tschechien/export.mjs
node tools/bundesheer-katalog/build.mjs --cz
node tools/bundesheer-katalog/test.mjs --cz
```

[Inventar und Einzelquellen / Inventory and per-model sources](../../../../src/catalog/tschechien.json) · [Exportmaße / Measured dimensions](../../../../src/catalog/tschechien-masse.json)
