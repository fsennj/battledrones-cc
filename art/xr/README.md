# Wasp für den Riverlands-VR-Tisch

Der Wasp basiert auf `craft_speederA.glb` aus dem [Kenney Space Kit](https://kenney.nl/assets/space-kit), CC0. An den gepfeilten Flügeln sitzen Wartungsdeckel, versenkte Griffe und Positionslichter. Die Cockpithaube trägt einen Rahmen, die beiden Triebwerksgondeln haben Lüftungslamellen und eingefasste Leuchtaustritte. Eine kurze, zurückgeneigte Antenne sitzt an der Flügelwurzel.

Der Export hat 2.704 Dreiecke, ein Mesh und vier Materialien. Die Modellhülle misst 1,55 × 1,3125 × 0,5 m (Breite × Länge × Höhe). Three.js färbt `TeamPaint` je nach Fraktion ein.

- [wasp.blend](wasp.blend) enthält die bearbeitbaren Einzelteile.
- [wasp.glb](../../public/assets/xr/wasp.glb) ist der Export für das Spiel.
- [build_xr_wasp.py](../build_xr_wasp.py) erzeugt beide Dateien aus dem Kenney-Original in einer frischen Blender-Szene. Der erste Export lief in Blender 5.3 über das lokal vorhandene [MCP for Blender](https://github.com/ahujasid/mcp-for-blender).

Für einen erneuten Export eine frische Szene verwenden. Das Skript ersetzt die Szenenobjekte und schreibt die beiden vorhandenen Zieldateien neu. Beispiel in PowerShell aus dem Projektordner.

```powershell
$env:WASP_SOURCE = 'M:\Entwicklung\XR\AssetBibliothek\Kenney\Einzelkits\Space Kit\Models\GLTF format\craft_speederA.glb'
$env:WASP_OUTPUT_ROOT = (Get-Location).Path
& 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe' --background --factory-startup --python art/build_xr_wasp.py
```
