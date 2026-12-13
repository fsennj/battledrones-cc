# Battle Drones · XR-Modelle und Assets / XR models and assets

[Deutsch](#deutsch) · [English](#english) · [Wasp-Export / Wasp export](WASP.md)

## Deutsch

Im [Online-Länderkatalog](https://battledrones-laenderkatalog.innotec-ster-5927.chatgpt.site/) kannst du 2.392 Modelle aus 53 Ländern in Chrome drehen, zoomen und im Maßstab vergleichen. Melde dich mit einem freigeschalteten ChatGPT-Konto an. Jedes ausgewählte Modell wird aus dem veröffentlichten [GitHub-Assetstand](https://github.com/fsennj/battledrones-cc/tree/a4d6039764630e108a4a5f8ffd51167f49cd725b/public/assets/xr) geladen.

Dieser Branch enthält den Arbeitsstand der XR-Assets aus dem lokalen Projekt vom 13. Dezember 2026. Die GLBs lassen sich in Blender oder einem glTF-Betrachter öffnen. Der Offline-Länderkatalog dient zum Drehen, Messen und Vergleichen der Modelle.

| Pfad | Verwendung |
| --- | --- |
| [`public/assets/xr/`](../../public/assets/xr) | 2.409 GLB-Exporte für die Modellkataloge und XR-Szenen. Die Unterordner enthalten Länderstudien, Kenney-Serien und Fraktionsstudien. Direkt im XR-Ordner liegen unter anderem der Wasp und Tiroler Miniaturen. |
| [`art/xr/faction_studies/`](faction_studies) und [`art/xr/quality/`](quality) | Bearbeitbare Blender-Dateien, Generatoren, Modellansichten und dokumentierte Sichtprüfungen. Auch die Wasp-Quelle liegt als [Blender-Datei](wasp.blend) vor. |
| [`src/catalog/`](../../src/catalog) und [`tools/bundesheer-katalog/`](../../tools/bundesheer-katalog) | Modell-IDs, gemessene Exportmaße, Vorbildlinks, Bildnachweise sowie Build und Tests für die zweisprachigen Offline-Kataloge. |
| [Österreich-Icons](../../public/assets/icons/austria), [Versorgungszonen-Symbol](../../public/assets/icons/supply-zone.webp) und [Tirol-Keyart](../../public/assets/ui/tirol-keyart-wide.webp) | Einheiten- und Gebäude-Porträts, Markierung für Versorgungszonen und Titelgrafik. Die schmale Keyart-Variante ist für kompakte Ansichten. |
| [XR-Sound](sound) und [Stimmen](sound/voices) | Prozedurale Soundproben, synthetische Sprachclips und separat gekennzeichnete Dialekt-Hörreferenzen. Stahltrieb-Musik und fertige Nachtkonvoi-Testszene stehen im Audio-Branch. [Audio-README](https://github.com/fsennj/battledrones-cc/blob/audio/stahltrieb-hoerabnahme/art/xr/sound/music/README.md) |

### So entstanden die Modelle

- **Länderkataloge.** Die Node.js-Generatoren bauen Außenmodelle aus eigener Geometrie in Three.js und exportieren binäres glTF. Die Modelldateien verwenden Meter. Die Generatoren schreiben Abmessungen der fertigen Außenhülle für den Katalog. Amtliche Seiten, Museen und Fotos dienen als Vorbilder für Kontur, Baugruppen und Details. Die optionalen Originalfotos lädt der Katalog bei Bedarf vom jeweiligen Anbieter. [Beispiel Bundesheer](quality/bundesheer/export.mjs) · [Länderausbau](quality/laenderausbau/README.md)
- **Wasp, Fraktionsstudien und ausgewählte Länder- und Tirol-Miniaturen.** Blender-Python-Skripte erzeugen oder ergänzen Geometrie und Materialien, setzen Maße und exportieren GLB. Ausgewählte Modelle verwenden Kenney-Bauteile unter CC0. Der erste Wasp-Export lief lokal mit Blender 5.3 über MCP for Blender. Für die AT/DE-Fraktionsstudien ist Codex mit GPT‑6.2 Sol bei Entwurf und Skriptarbeit dokumentiert. Eine durchgängige Modell- oder Token-Zuordnung für jede Datei liegt nicht vor. [Wasp](WASP.md) · [Fraktionsstudien und Messdaten](faction_studies/README.md) · [Kenney-Generator](quality/build_country_series.py) · [Asset-Bible](../../ASSET-BIBLE.md)
- **Weitere Assets.** Die Tirol-Keyart stammt aus einem Blender-Render des Projektmotivs. Die Sprachdokumentation nennt die lokalen TTS-Modelle und unterscheidet synthetische Takes von den gekürzten CC-BY-Hörreferenzen. Deren Quellen und Credits stehen in der [Referenzliste](sound/voices/tirol-references.json). [Keyart-Skript](build_tirol_keyart.py) · [Sprachproduktion](sound/voices/README.md)

### Lokal ansehen und prüfen

Für den Hosting-Build die vollständige GitHub-Commit-ID des veröffentlichten Modellstands verwenden. / To build the hosted edition, use the full GitHub commit ID of the published model snapshot.

```sh
node tools/bundesheer-katalog/build-online.mjs a4d6039764630e108a4a5f8ffd51167f49cd725b dist/laenderkatalog
```

Im Projektordner mit Node.js ausführen. Öffne anschließend `Bundesheer-Designstudien.html` oder `FI-Designstudien.html` direkt im Browser. Die GLBs werden beim Build in die HTML-Datei eingebettet. Der Katalog funktioniert für die Modellansicht offline.

```sh
npm ci
node tools/bundesheer-katalog/build.mjs
node tools/bundesheer-katalog/build-laender.mjs FI
```

Der [Qualitätsstandard](quality/KATALOG-QUALITAET.md) erklärt Einzelansichten, Bodenpunkt und Größenvergleich sowie den Unterschied zwischen technischem Test und Vorbildabnahme. Die datierten Sichtbefunde gelten für die jeweils geprüften Exporte. Die generierten Länder-HTMLs und die Bilder der privaten Salzburg-Vorschau bleiben außerhalb dieses Branches.

## English

In the [online country catalogue](https://battledrones-laenderkatalog.innotec-ster-5927.chatgpt.site/?lang=en) you can rotate, zoom and compare the scale of 2,392 models from 53 countries in Chrome. Sign in with an authorized ChatGPT account. The selected model loads from the published [GitHub asset snapshot](https://github.com/fsennj/battledrones-cc/tree/a4d6039764630e108a4a5f8ffd51167f49cd725b/public/assets/xr).

This branch contains the XR asset snapshot from the local project on 13 December 2026. Open GLBs in Blender or a glTF viewer. The offline catalogues let you rotate, measure and compare the models.

| Path | Purpose |
| --- | --- |
| [`public/assets/xr/`](../../public/assets/xr) | 2,409 game-ready GLB exports for model catalogues and XR scenes, including country studies, Kenney series, faction studies, the Wasp and Tyrolean miniatures. |
| [`art/xr/faction_studies/`](faction_studies) and [`art/xr/quality/`](quality) | Editable Blender scenes, generators, model renders and visual review records. The [Wasp Blender source](wasp.blend) is also included. |
| [`src/catalog/`](../../src/catalog) and [`tools/bundesheer-katalog/`](../../tools/bundesheer-katalog) | Model IDs, measured bounds, visual references, image credits, and bilingual offline catalogue build and test tools. |
| [Austrian icons](../../public/assets/icons/austria), [supply zone icon](../../public/assets/icons/supply-zone.webp) and [Tyrol key art](../../public/assets/ui/tirol-keyart-wide.webp) | Unit and building portraits, a supply zone marker and title artwork. A narrow key art variant supports compact layouts. |
| [XR audio](sound) and [voices](sound/voices) | Procedural sound samples, synthetic voice clips and separately credited dialect references. The Stahltrieb music and complete Nachtkonvoi preview are on the audio branch. [Audio README](https://github.com/fsennj/battledrones-cc/blob/audio/stahltrieb-hoerabnahme/art/xr/sound/music/README.md#english) |

### Production

- **Country studies.** Node.js generators assemble original geometry in Three.js and export binary glTF. The models use metres. The generators record finished model bounds for the catalogues. Official pages, museums and photographs inform silhouettes and details. Optional original photographs load from their providers when requested. [Austrian export example](quality/bundesheer/export.mjs) · [Country expansion](quality/laenderausbau/README.md#english)
- **Wasp, faction studies and selected country and Tyrolean miniatures.** Blender Python generates or refines geometry and materials, sets dimensions and exports GLB. Selected models incorporate CC0 Kenney components. The first Wasp export ran locally in Blender 5.3 via MCP for Blender. Codex with GPT‑6.2 Sol is documented for design and scripting on the Austrian and German faction studies. Per-file model and token attribution is incomplete. [Wasp](WASP.md) · [Faction studies and measurements](faction_studies/README.md) · [Kenney generator](quality/build_country_series.py) · [Asset Bible](../../ASSET-BIBLE.md)
- **Other assets.** The Tyrol key art was rendered in Blender. The voice notes identify the local TTS models and distinguish synthetic takes from the trimmed CC BY listening references. Sources and credits are in the [reference list](sound/voices/tirol-references.json). [Key art script](build_tirol_keyart.py) · [Voice production](sound/voices/README.md)

Run the three commands in the [local viewing section](#lokal-ansehen-und-prüfen), then open `Bundesheer-Designstudien.html` or `FI-Designstudien.html`. The builds embed the GLBs for offline viewing. The [quality standard](quality/KATALOG-QUALITAET.md#english) covers model views, ground contact, scale comparison and visual acceptance. Dated review records apply to the export they identify. Generated catalogue HTML files and images from the private Salzburg preview are stored outside this branch.
