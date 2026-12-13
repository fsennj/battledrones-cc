# Battle Drones · Tirol

Das Titelmotiv zeigt zwei Wasp-Drohnen über einem stilisierten Achensee. Kalkflanken, Bergwald, Seehäuser und das Fahrgastschiff geben der Szene ihre Tiroler Umgebung. Das Menü öffnet über **Tirol entdecken** direkt den Achensee-Spieltisch. Die übrigen Spielmodi liegen im selben Menü.

## Bild und Layout

- Das weite Motiv füllt auf Desktop links die Höhe, die Bedienelemente stehen auf einer dunklen Fläche rechts. Auf schmalen Handys steht das Kompaktmotiv über den Bedienelementen. Der untere Verlauf hält den Titel lesbar.
- Die Wortmarke bleibt HTML-Text. Titel und Einstieg funktionieren dadurch auch bei deaktivierten Bildern, in der Tastaturnavigation und in der Sprachausgabe.
- Das Motiv verwendet das vorhandene [Wasp-Modell](../../public/assets/xr/wasp.glb). Es basiert auf dem [Kenney Space Kit](https://kenney.nl/assets/space-kit) unter CC0. Das Blender-Skript zeichnet Gelände, Schiff und Uferbauten als eigenständige Illustration. [Wasp-Herkunft und Aufbau](README.md)

## Farben und Typografie

Die Menü-Tokens stehen in [tirol-menu.css](../../src/ui/tirol-menu.css). Ihre Reichweite beginnt bei `.tirol-menu`, damit sich die Palette in weiteren Menüs übernehmen lässt.

| Rolle | Token | Wert |
|---|---|---|
| Grundfläche | `--tirol-night` | `#0d1b23` |
| Eingabefläche | `--tirol-deep` | `#10252e` |
| Sekundäre Aktionen | `--tirol-panel` | `#172e39` |
| Trennlinien | `--tirol-rule` | `#3d5963` |
| Primärtext | `--tirol-limestone` | `#f7f0dd` |
| Sekundärtext | `--tirol-mist` | `#b3c9cb` |
| Tirol-Akzent und Fokus | `--tirol-lake` | `#a0dedc` |
| Hauptaktion | `--tirol-amber` | `#edc685` |
| Ecken | `--tirol-radius` | `12px` |

Rajdhani ist weiterhin lokal über Fontsource eingebunden. Titel und Aktionsbeschriftungen verwenden 700, Begleittext 600. Die Systemschrift übernimmt, wenn der Webfont fehlt. Der mitgelieferte Lizenztext nennt Indian Type Foundry und die SIL Open Font License 1.1. [Lizenz im Spielpaket](../../public/assets/licenses/rajdhani-OFL.txt), [Rajdhani im Google Fonts Repository](https://github.com/google/fonts/tree/main/ofl/rajdhani)

## Deutsche Menütexte

**Tirol entdecken** führt zu `xr.html?map=achensee`. **3D-Spieltisch · auch in VR** macht den Einstieg ohne Headset verständlich. **Gefecht**, **Verteidigung**, **Missionen** und **Spielen** bezeichnen die klassischen Modi und ihren Start. **Länderkatalog** führt zu `models.html#land-at`. Die Karten behalten ihre Eigennamen. Die deutschen Kartenbeschreibungen und Bedienelemente stehen in [src/main.ts](../../src/main.ts). Die separat eingebundene ausführliche Spielhilfe ist als englisch ausgezeichnet.

Der Länderkatalog enthält 287 Recherchevorlagen aus 13 Ländern. Die Suche filtert nach Ländern und Kategorien. Der Modellbetrachter zeigt außerdem die vorhandenen drehbaren 3D-Studien. [Länderkatalog](http://127.0.0.1:5173/models.html#land-at)

## Neu rendern

[build_tirol_keyart.py](build_tirol_keyart.py) baut die Szene reproduzierbar aus dem exportierten Wasp-GLB und einer festen Zufallsfolge für Gelände und Wald. Blender startet für das Rendering mit einer leeren Szene. Das Skript verwendet Cycles, OptiX und die lokal erkannte GeForce RTX 5090. Es rendert mit 48 Samples, Denoising, AgX und WebP-Qualität 84. In PowerShell aus der Repository-Wurzel ausführen.

```powershell
& 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe' --background --factory-startup --python-exit-code 1 --python art/xr/build_tirol_keyart.py
```

| Ausgabe | Maße | Dateigröße beim Referenzlauf | Renderzeit |
|---|---:|---:|---:|
| [Weit](../../public/assets/ui/tirol-keyart-wide.webp) | 1400 × 1150 | 70.784 Byte | 3,87 s |
| [Kompakt](../../public/assets/ui/tirol-keyart-compact.webp) | 920 × 740 | 34.414 Byte | 1,69 s |

Mit `TIROL_ART_PREVIEW=1` erstellt Blender kleinere Vorschauen im lokalen Tempordner. Den Kameraversatz pro Format im letzten Block des Skripts ändern. Neue Motive für schmale Bildschirme über denselben `<picture>`-Einstieg einbinden. Die Bildmitte trägt die Drohnen, damit die mobile Beschneidung sie sichtbar hält.
