# Österreichisch inspirierte Logistikstudien

Der **Alpen-Transporter** ist ein fiktiver leichter 4×4 für Materialtransport. Die kurze Stirnkabine, geteilte Windschutzscheibe, Olive und schlichte Plane greifen den Pinzgauer als historische Bundesheer-Referenz auf. Das rot-weiß-rote Detail verbindet ihn optisch mit der Halle. [Bundesheer, historische Nennung des Pinzgauer 710](https://www.bundesheer.at/php_docs/download_file.php?adresse=%2Fsk%2Flask%2Fbrigaden%2Fjgbrig7%2Fbaon%2Fpdf%2Fjgb17_derpanther_022014.pdf) · [Bundesheer, Beispiel aus 2024](https://www.bundesheer.at/aktuelles/2024/grundwehrdiener-zeigen-ihr-koennen)

Die **Alpen-Logistikhalle** ist ein frei entworfenes Spielgebäude mit holzverkleidetem Giebel, Schnee am Schieferdach und zwei optisch geschlossenen Toren. Als gestalterischer Bezug dient die Materiallogistik des Bundesheeres. Der Entwurf bildet keine reale Anlage ab. [Bundesheer, Logistik](https://www.bundesheer.at/logistik)

| Datei | Verwendung | Exportgröße | Dreiecke |
| --- | --- | ---: | ---: |
| `public/assets/xr/faction-studies/aut/aut-alpen-transporter.glb` | Eigenständiges Fahrzeug | 376.804 Bytes | 6.208 |
| `public/assets/xr/faction-studies/aut/aut-alpen-logistikhalle.glb` | Eigenständige Halle mit Frachtkisten | 268.324 Bytes | 2.816 |
| `aut-studies.blend` | Bearbeitbare Blender-Szene mit drei benannten Sammlungen |  |  |
| `aut-preview.png` | Gemeinsame Vorschau mit 1.240 × 880 Pixeln |  |  |

Der Exportlauf mit Vorschau benötigte 4,52 Sekunden in Blender 5.3.0. Der separate Blender-Rückimport bestätigte die Dreieckzahlen und bodennahe Ausrichtung. Die GLBs stehen separat um ihren jeweiligen Ursprung auf Bodenniveau und zeigen mit der Front in Blender nach −Y. Beide Spielmodelle sind statisch. Die Blender-Datei stellt sie gemeinsam für das Vorschaubild auf und enthält die Kenney-Textur eingebettet.

## Kenney-Quellen und erneuter Export

- Der Fahrzeugunterbau verwendet `Space Kit/Models/GLTF format/rover.glb` in gekürzter und neu eingefärbter Form. Kabine, Plane, Räder und Details sind eigene Low-Poly-Bauteile. [Kenney Space Kit, CC0](https://kenney.nl/assets/space-kit)
- Der Hallenkörper und die ursprünglichen Torrahmen verwenden `Space Kit/Models/GLTF format/hangar_largeB.glb`. Die Frachtkisten verwenden `Factory Kit/Models/GLB format/box-large.glb` und `box-long.glb`. Dach, Holzverkleidung und neue Torfronten sind eigene Low-Poly-Bauteile. [Kenney Space Kit, CC0](https://kenney.nl/assets/space-kit) · [Kenney Factory Kit, CC0](https://kenney.nl/assets/factory-kit)

Im Projektordner startet der folgende PowerShell-Befehl den Export in einer separaten Blender-Instanz. Mit `--kenney <Pfad>` hinter dem alleinstehenden `--` lässt sich der Bibliothekspfad anpassen. Für einen Lauf ohne PNG kann `--preview` entfallen.

```powershell
& 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe' --background --factory-startup --python-exit-code 3 --python '.\art\xr\faction_studies\aut\build_studies.py' -- --preview
```
