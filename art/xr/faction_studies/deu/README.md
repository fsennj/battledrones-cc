# Deutsche Low-Poly-Studien

| Studie | Breite × Länge bzw. Tiefe × Höhe | Dreiecke | Dateien |
| --- | --- | ---: | --- |
| Geschützter Transport | 2,84 × 5,94 × 2,78 Spielmeter | 5.259 | [GLB](../../../../public/assets/xr/faction-studies/deu/geschuetzter-transport.glb) · [PNG](geschuetzter-transport.png) |
| Fahrzeugwartungshalle | 12,69 × 10,35 × 6,01 Spielmeter | 2.788 | [GLB](../../../../public/assets/xr/faction-studies/deu/fahrzeugwartungshalle.glb) · [PNG](fahrzeugwartungshalle.png) |

Der unbewaffnete Transport hat eine kantige Haube, eine hohe Kabine und eine geteilte Frontscheibe. Die sichtbare Silhouette des Dingo 2 war die Referenz für die Proportionen. Räder und Chassiseinsatz stammen aus Kenneys `rover.glb`. Die Karosserie ist eine eigenständige Interpretation in Olivgrün und Graphit. [Dingo 2 – Bundeswehr](https://www.bundeswehr.de/de/ausruestung-technik-bundeswehr/landsysteme-bundeswehr/atf-dingo), [Space Kit – Kenney](https://kenney.nl/assets/space-kit)

Die fiktive Wartungshalle kombiniert zwei Servicebuchten, ein Giebeldach, seitliche Lichtbänder und eine Werkbank. Torportale, Wände und Werkstattkiste stammen aus Kenneys Factory Kit. Die Giebeldachsegmente kommen aus Modular Buildings, der Materialschrank aus City Kit Industrial. Die importierten Teile wurden skaliert, umgebaut und eingefärbt. [Factory Kit](https://kenney.nl/assets/factory-kit), [Modular Buildings](https://kenney.nl/assets/modular-buildings), [City Kit Industrial](https://kenney.nl/assets/city-kit-industrial)

Die verwendeten Kenney-Kits sind laut den beiliegenden `License.txt`-Dateien CC0. Die Maße in der Tabelle sind Konventionen für die Spielszene. In beiden GLBs ist Y oben, der Boden liegt auf Y = 0 und die Vorderseite zeigt in Richtung +Z.

## Export

Der Quellcode setzt die Studien in zwei frischen Blender-Szenen auf. Blender 5.3.0 brauchte beim geprüften Lauf rund 4,0 Sekunden für den Transport und 3,8 Sekunden für die Halle, jeweils einschließlich GLB und 840 × 630 Pixel großem PNG. Der Three.js-GLTFLoader hat beide GLBs geladen. Die Tabelle gibt die gemessenen Exportmaße und Dreieckzahlen an.

```powershell
$env:KENNEY_KITS = 'M:\Entwicklung\XR\AssetBibliothek\Kenney\Einzelkits'
& 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe' --background --factory-startup --python-exit-code 1 --python art/xr/faction_studies/deu/build.py
```
