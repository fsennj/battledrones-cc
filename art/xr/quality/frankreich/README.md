# Frankreich · Modellkatalog

[Offline-Katalog / Standalone catalogue](../../../../Frankreich-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Unter `models.html#land-fr` stehen 37 Modelle bereit. 27 neue Außenstudien ergänzen die zehn vorhandenen Kenney-Modelle der Voralpen-Serie. Die vollständige Auswahl umfasst elf Landfahrzeuge, fünf Flugzeuge, vier Hubschrauber, sechs Figuren und elf Gebäude. Alle drei neuen Gebäude sind fiktive Entwürfe.

Der Leclerc stellt die Grundversion dar. Die Recherchekarte zum XLR beschreibt einen anderen Ausrüstungsstand. Die französischen Außenmodelle sind in Metern angelegt. Die angezeigten Maße beziehen sich auf das Modell einschließlich Anbauteilen. Bei Hubschraubern bestimmt auch die Stellung der Rotorblätter den dargestellten Umriss. Figuren, Auto und Wohnhaus verwenden im Größenvergleich denselben Maßstab. Neun Originalfotos sind online zuschaltbar. Die Geometrie ist in der Offline-Datei eingebettet.

## English

Open `models.html#land-fr` for the 37 French models. There are 27 new exterior studies and ten existing Kenney Foothills models. The full selection comprises eleven ground vehicles, five planes, four helicopters, six figures and eleven buildings. All three new buildings are fictional designs.

The Leclerc depicts the original series. The XLR research card documents a different configuration. The models use metres. Displayed dimensions describe the model including protruding parts. Helicopter outlines also depend on blade azimuth. Figures, car and house share the same scale in comparison mode. Nine optional reference photographs load online. The standalone file embeds all geometry.

## Quellen und Export / Sources and export

[Modellliste und Vorbilder / Model inventory and references](../../../../src/catalog/frankreich.json) · [Gemessene Außenmaße / Measured bounds](../../../../src/catalog/frankreich-masse.json) · [Bildnachweise und Lizenzen / Photo credits and licences](../../../../tools/bundesheer-katalog/frankreich-fotos.json)

```sh
node art/xr/quality/frankreich/export.mjs
node tools/bundesheer-katalog/build.mjs --fr
node tools/bundesheer-katalog/test.mjs --fr
```
