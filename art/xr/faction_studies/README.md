# Kenney-Studien für Österreich und Deutschland

Die vier Low-Poly-Studien zeigen erste Einheiten- und Gebäudefamilien für Battle Drones. Im [lokalen 3D-Modellbetrachter unter Studien](http://127.0.0.1:5173/models.html#studies) lassen sie sich drehen, zoomen und als GLB herunterladen. Beide Fahrzeugstudien sind unbewaffnet. Die Hallen sind fiktive Spielgebäude.

| Studie | Form und Materialien | Dreiecke | Datei |
| --- | --- | ---: | --- |
| Alpen-Transporter | Pinzgauer-inspirierte Kabine und Plane auf Kenney-Rover-Unterbau | 6.208 | [GLB](../../../public/assets/xr/faction-studies/aut/aut-alpen-transporter.glb) |
| Alpine Logistikhalle | Kenney-Hallenkörper mit Lärchengiebel, Schieferdach und Schneeflächen | 2.816 | [GLB](../../../public/assets/xr/faction-studies/aut/aut-alpen-logistikhalle.glb) |
| Geschützter Transporter | Dingo-inspirierte Silhouette mit hoher Kabine und Kenney-Roverteilen | 5.259 | [GLB](../../../public/assets/xr/faction-studies/deu/geschuetzter-transport.glb) |
| Fahrzeugwartungshalle | Zwei Werkstatttore, modulare Kenney-Wände und ein flaches Hallendach | 2.788 | [GLB](../../../public/assets/xr/faction-studies/deu/fahrzeugwartungshalle.glb) |

[Österreichische Vorschau](aut/aut-preview.png) · [Blender-Datei und Exportanleitung Österreich](aut/README.md) · [Deutsche Vorschauen und Blender-Generator](deu/README.md)

Für Österreich dient der öffentlich dokumentierte Pinzgauer als historischer Formbezug. Für Deutschland stammt der Formbezug aus der amtlichen Dingo-Vorstellung. Der Kenney-Unterbau ist CC0. [Bundesheer-Gerätekatalog](https://www.bundesheer.at/unser-heer/waffen-und-geraet) · [Bundeswehr Dingo](https://www.bundeswehr.de/de/ausruestung-technik-bundeswehr/landsysteme-bundeswehr/atf-dingo) · [Kenney Space Kit](https://kenney.nl/assets/space-kit)

## Prüfung und Arbeitsschritte

Alle vier GLBs wurden im Browser geladen, gedreht und über die Download-Links im Betrachter erreichbar gemacht. Die bestehenden Modellreiter für Einheiten und Gebäude wurden ebenfalls geöffnet und geprüft. Der Betrachter ist die erste Abnahme der Geometrie, Materialien und Silhouetten. Als Nächstes steht der Vergleich in einer Tiroler Spielszene auf dem Headset an.

Messstand 25. November 2026, 12:07:48 Uhr (Wien). Die Zahlen folgen den Phasen im Codex-Protokoll des Koordinationschats. Im Cache enthaltene Eingabetokens werden bereits in der Eingabe mitgezählt. Die Teilagenten liefen parallel. Ihre separaten Tokenzähler waren im Koordinationschat nicht verfügbar.

| Schritt | Modell oder Werkzeug | Eingabetokens (davon Cache) | Ausgabetokens | Dauer |
| --- | --- | ---: | ---: | ---: |
| Studien definieren, Recherche und Subagenten koordinieren | GPT‑6.2 Sol, mittel | 4.432.210 (4.379.264) | 6.600 | 3:10 min |
| 3D-Betrachter anbinden, Browserprüfung und Abschlusschecks | GPT‑6.2 Sol, mittel | 5.667.482 (5.648.640) | 8.236 | 3:27 min |
| Österreichische Modelle und Bilder exportieren | Blender 5.3, Teilagent GPT‑6.2 Sol mittel | – | – | 4,52 s für den letzten Blender-Lauf |
| Deutsche Modelle und Bilder exportieren | Blender 5.3, Teilagent GPT‑6.2 Sol hoch | – | – | 4,0 s Fahrzeug und 3,8 s Halle im protokollierten Prüflauf |
