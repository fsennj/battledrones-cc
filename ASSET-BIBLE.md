# Asset-Bible für den Tirol-Spieltisch

Für jedes Ländermodell gilt der [Qualitätsstandard mit österreichischen Vergleichsmodellen und Abnahmeverfahren](art/xr/quality/KATALOG-QUALITAET.md). The [country model quality standard](art/xr/quality/KATALOG-QUALITAET.md#english) defines the Austrian visual benchmarks and the acceptance procedure.

## Hauptgebäude und Anbau

Lege zuerst die Bauweise des Ensembles fest. Anbau und Hauptgebäude können unterschiedliche Höhen und Funktionen haben und trotzdem zusammengehören. Dachneigung, Firstrichtung, Traufdetail, Sockel und Fensterrahmen sind dafür die wichtigsten Merkmale. Ein anderer Dachtyp braucht einen am Modell erkennbaren Grund, beispielsweise eine spätere Erweiterung oder einen verglasten Gang zwischen zwei älteren Häusern.

Die Voralpen-Rettungswache und die Einsatzleitung haben auf beiden Baukörpern Flachdächer mit einer niedrigen Attika. Die Unterkunft hat zwei parallele Ziegelsatteldächer mit jeweils 21° Neigung. Ihr 1,95 m langer, verglaster Verbindungsgang trägt eine niedrige Blechabdeckung. Der gemeinsame Steinsockel setzt sich an beiden Enden fort. Türen, Tor, Fenster und Balkone richten sich nach der Nutzung. Das Eingangsvordach stammt aus Kenneys *City Kit – Commercial*, die Gebäude und Anschlüsse sind Eigenmodelle. [Vorher und nachher](art/xr/quality/voralpen-gebaeude-vergleich.png)

Für den gezielten Neu-Export in Blender `KENNEY_MODELS` auf `fr-rettungswache,fr-einsatzleitung,fr-unterkunft` setzen und `art/xr/quality/build_country_series.py` als Python-Skript starten. Die Katalogmaße werden mitgeschrieben. Die Modelltests lesen die Dachgeometrie und die Überdeckung des Verbindungsgangs direkt aus den GLBs. [Exportskript](art/xr/quality/build_country_series.py) · [Geometrietests](tests/kenney-country-series.test.ts)

## Maßstab und Modellkarte

Der Modellkatalog startet im **Größenvergleich**. Neben der Auswahl stehen eine erwachsene Person (1,75 m), ein Pkw (4,50 m Länge) und ein Wohnhaus (10 × 8 × 7,20 m einschließlich Dach). „Nur Modell“ fokussiert das einzelne Objekt. Die Einstellung gilt auch beim Landwechsel und bleibt beim nächsten Aufruf erhalten. Nach dem Umschalten lassen sich beide Ansichten frei drehen und zoomen. [Modelle nach Land](models.html#land-at)

Die 60 Länder-GLBs übernehmen beim Größenvergleich ihre gespeicherten Metermaße. Für die vier älteren Fahrzeugstudien, beide Hallen und das Krafthaus gelten die Entwurfsmaße der Jenbach-Szene. Bei der Schiffsminiatur kalibriert die Länge der MS Tirol von 46,70 m die übrigen Modellproportionen. Für die Züge legen 1.000 bzw. 760 mm Spurweite die Skalierung fest. Die Karten benennen Vergleichsannahmen für die fiktiven RTS-Modelle (4 m je Spielfeld) und die frei gestalteten älteren Städtebilder (10 m je Modelleinh.). Die Person eignet sich in der Nahansicht zum Prüfen von Türen, das Haus und der Pkw bereits in der Übersicht. [Flottendaten der Achenseeschifffahrt](https://achenseeschifffahrt.at/ueber-uns/) · [Spurweiten im Betreiberfahrplan](https://www.zillertalbahn.at/data.cfm?vpath=ma-wartbare-inhalte%2Fma-downloadfiles%2Fzvb_zb_ab_plakat_dampfzugkombi_2026_a1_scr)

Ein Meter am Vorbild entspricht einer Einheit im Quellmodell. Beim Import auf den XR-Tisch werden Meter in das Koordinatensystem der jeweiligen Karte umgerechnet. Länge, Breite und Höhe bleiben gesondert nachvollziehbar. Als Referenz aus der Jenbacher Szene dienen ein 4,18 m langer Jeep, eine 1,75 m hohe Figur und die Logistikhalle mit 14 × 28 m Grundriss. Eine vergrößerte Übungsdarstellung hat eine eigene Kennzeichnung. Die im Konzept erwogene pauschale Vergrößerung um 1,5 ist keine Freigabe für die maßstäbliche Ansicht. [Messungen](tools/tirol/OPTIK-QS.md) · [Modellkatalog](models.html)

| Eintrag pro Modell | Was einzutragen ist |
| --- | --- |
| Identität und Zweck | ID, Land/Region, Familie, Spielrolle und Silhouette. Historische Variante oder fiktive Ableitung benennen. |
| Abmessungen | Vorbildquelle und Messkonvention, Länge × Breite × Höhe in Metern, Achsen, Bodenpunkt, exportierte Bounding Box und Abweichung. Varianten mit Anbauten gesondert messen. |
| Gestaltung | Farbpalette samt Farbcodes, markante Form, Markierungen, Uniform- oder Dachvariante, verwendete Kenney-Bauteile und eigene Ergänzungen. |
| Nachweis | Urheber, Quelle, Lizenz und Stand je Bestandteil, Attribution, bearbeitete Teile, verwendetes KI-Werkzeug und Exportdatei. Ein öffentlich sichtbares Foto kann reine Betrachtungsreferenz sein. |
| Leistung und Abnahme | GLB-Größe, Dreiecke je Detailstufe, Texturgröße, Materialien, Instanzen und gemessene Kosten auf Desktop bzw. Quest. Screenshot mit Mensch, Fahrzeug, Gebäude und Straße aus gleicher Kamera. |

Für wiederkehrende Bauteile Instanzierung und Texturatlanten erproben. Draco oder Meshopt anhand von Download, Dekodierzeit und Wirkung auf die tatsächlich ausgelieferte Szene vergleichen. Konkrete Budgets pro Klasse werden an der Referenzszene gemessen. Der bestehende Generator und sein Modellverzeichnis liefern Bauteile und Außenmaße. Offen sind einheitliche Skalierung auf Zielmaße und ein automatischer Abweichungsbericht über alle Familien. [Kenney-Generator](art/xr/quality/build_country_series.py) · [Modellverzeichnis](src/catalog/country-series.json) · [AT/DE-Studien](art/xr/faction_studies/README.md)

## Motiv- und Ortsverzeichnis

| Gruppe | Arbeitsvorrat |
| --- | --- |
| Österreichische Fahrzeugformen | Leopard 2A4, Ulan, Pandur Evolution, Puch G, Dingo 2, Bv206/BvS10 und Lkw. |
| Luftfahrzeugformen | Black Hawk, Alouette III, AW169, Eurofighter, PC-7 sowie Hercules/C-390 als getrennte Referenzvarianten. Typenliste aus dem Entwurf, Einsatzzeitraum vor Beschriftung prüfen. |
| Figuren | Gebirgsjäger, Pioniere, Sanität, Miliz und Jagdkommando. Uniformfamilie, Helm, Ausrüstung, Rang und Abzeichen als lesbare Silhouetten und Farbflächen. |
| Gebäude | Bauhof, Garagen, Werkstätten, Wachgebäude, Hangars und Kasernenarchitektur als fiktive Baukästen. Unterschiede über Dach, Tore, Fassaden und Material ablesbar machen. |
| Länder | Österreich und seine acht Nachbarländer sowie weitere Länder aus dem Projektziel. Niederlande ergänzen. Liechtenstein erhält zivile Motive. Dieselben Maß- und Quellenfelder für alle Länder verwenden. |
| Stadtmotive | Kufstein mit Festung, Inn und Altstadt. Hall mit Münzerturm. Innsbruck mit Goldenem Dachl, Stadtturm, Bergisel und Nordkette. Schwaz mit Pfarrkirche und Bergbau. Wörgl mit Bahnhof und Inntal. |

Für Stadtflächen vorhandene amtliche Tirol-Layer und GIP verwenden. OSM-Grundrisse und weitere offene Höhendaten sind mögliche Ergänzungen mit dokumentierter Herkunft, Bezugssystem und Lizenz. Ein späterer Importer soll eine bearbeitbare Szenenvorlage aus Grundrissen und Kenney-Modulen erzeugen. Wahrzeichen erhalten gezielt mehr Detail. Bestandsgebäude für das RTS benötigen einzeln adressierbare Grundrisse und Zustände. Die Darstellung kann identische Teile instanzieren. Reale Firmen im Spiel erhalten erfundene Namen. Für Kraftwerke, Kasernen und andere Anlagen genügt typische Baugestalt. Öffentliche Ansichten, auch Street View, dienen als Sichtreferenz. [Quellenmatrix](RECHERCHE-MATRIX.md) · [Grafikstudien](XR-GRAFIK.md) · [Länderrecherche](RECHERCHE-ALPENRAUM.md)
