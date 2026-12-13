# Montenegro · Crna Gora

[Deutsch](#deutsch) · [English](#english) · [Offline-Katalog / Standalone catalogue](../../../../Montenegro-Designstudien.html) · [Bildübersicht / Contact sheet](katalog.jpg)

## Deutsch

Die Galerie unter `models.html#land-me` enthält 43 Außenmodelle. Die sechs Schiffe reichen von der dreimastigen „Jadran“ mit geborgenen Segeln bis zum Museums-U-Boot „Heroj“ in Tivat. Der lange Arbeitsbereich achtern, die niedrige Kabine und der umlaufende Kragen unterscheiden das kleine Küstenboot von der hochbordigen OPV-60M-Neubaustudie. Die Modellkarte der „Petar I Njegoš“ bezieht sich auf den dokumentierten Stapellauf. Der Küstenboot-Entwurf folgt der vom Hersteller beschriebenen Rumpfform mit zwei Wasserstrahlauslässen. [Modelle und Einzelquellen](../../../../src/catalog/montenegro.json) · [Silver Ships, CFRB](https://www.silverships.com/wp-content/uploads/2024/05/SilverShips_CostalFastResponseBoatDelivery_PressRelease_Final.pdf)

Neun Fahrzeuge, sechs Fluggeräte, sieben Figuren, sieben Geräte und acht fiktive Gebäude ergänzen die Marine. Die Bell 412 EPI ist mit geöffneter Kabinentür im Löschflugeinsatz dargestellt. Beim AT-802 lassen sich Radfahrwerk und Schwimmervariante gegenüberstellen. Die drei 2023 übergebenen Logistikfahrzeuge sind Typstudien ihrer jeweiligen Aufbauten. Die Maßkarten verwenden die Außenmaße der fertigen Spielmodelle in Metern, einschließlich Rahen, Rotorstellung und Ausrüstung. Sieben Modelle bieten einen optionalen Online-Fotovergleich. Einzelansicht und Größenvergleich funktionieren vollständig offline. [Exportmaße](../../../../src/catalog/montenegro-masse.json) · [Bildnachweise](../../../../tools/bundesheer-katalog/montenegro-fotos.json)

## English

The gallery at `models.html#land-me` contains 43 exterior models. Six vessels range from the three-masted training ship Jadran with furled sails to the preserved submarine Heroj in Tivat. The small coastal response boat has a collar, an enclosed wheelhouse and twin waterjet outlets. The Petar I Njegoš card identifies the documented launch of the OPV 60M newbuild. [Models and individual sources](../../../../src/catalog/montenegro.json) · [Silver Ships CFRB description](https://www.silverships.com/wp-content/uploads/2024/05/SilverShips_CostalFastResponseBoatDelivery_PressRelease_Final.pdf)

The catalogue also includes nine vehicles, six aircraft, seven figures, seven items of equipment and eight fictional buildings. The Bell 412 EPI represents the firefighting role with an open cabin door. The Air Tractor landplane and historical Fire Boss study show wheeled and float undercarriages side by side. The three logistics trucks represent the body styles delivered in 2023. Dimension cards give measured model bounds in metres, including yards, rotor position and external fittings. Seven models link to optional online reference photographs. Both the single-model view and the physical scale comparison work offline. [Measured dimensions](../../../../src/catalog/montenegro-masse.json) · [Photo credits](../../../../tools/bundesheer-katalog/montenegro-fotos.json)

## Export und Prüfung / Export and checks

```sh
node art/xr/quality/montenegro/export.mjs
node tools/bundesheer-katalog/build.mjs --me
node tools/bundesheer-katalog/test.mjs --me
```
