# Stimmen und Einzelsounds für Battle Drones XR

Der [Sprachkatalog](catalog.json) enthält 21 Originalzeilen für Wasp, Condor, Funkstation und Einsatzleitung. Jede Zeile hat eine stabile ID aus Sprache, Rolle und Spielereignis. Am XR-Tisch lassen sich Sprache und Stimmton einstellen. Der Kartenname entscheidet über die Atmosphäre. Die 18 Auswahl-, Auftrags-, Funk- und Abschlusszeilen werden im Spiel verwendet. Die drei Crew-Nebenzeilen sind für spätere szenische Auslöser vorgesehen.

## Wortwahl und Register

| Profil | Belegter Wortgebrauch und Umsetzung im Spiel |
| --- | --- |
| **Österreichisch `de-AT`** | Beim Bundesheer sind *Gefreiter*, *Wachtmeister*, *Hauptmann* und *Oberst* passende Ränge. *Meldung*, *Funküberprüfung*, *Einrücken* und *Abrüsten* stammen aus dem Dienstwortschatz. Die Wasp-Crew ist nordtirolerisch gefärbt und führt mit „Iatz leg i los“ oder „Heint blast’s gscheit da heroben“ kurze, mündliche Formen. Funkstation und Einsatzleitung verwenden österreichisches Standarddeutsch. Die Dienstvorgabe behandelt förmliche Anrede und Kraftausdrücke ausdrücklich. [Dienstgrade](https://www.bundesheer.at/unser-heer/uniformen-und-abzeichen/dienstgrade-farben) · [Soldat 2023, S. 63 und 315](https://www.bundesheer.at/fileadmin/Bilder/Service/Info-Werbematerial/soldat_2023.pdf) · [Abrüsten](https://miliz.bundesheer.at/faq) · [Tiroler Dialektarchiv](https://www.uibk.ac.at/archive/ipoint/news/2015/madl-gitsche-oder-diandl.html.de) · [Tiroler Wortbeispiele](https://www.tirol.at/reiseservice/typisch-tirol/dialekt) |
| **Schweizerdeutsch `gsw-CH`** | *Tenü* meint die Bekleidung, *Einrücken* und *Abtreten* den Beginn und das Ende eines Dienstabschnitts. *Retablierung* stellt die Bereitschaft wieder her. Die Crew spricht zürichnah, etwa „Guet, ich flüüge los“ oder „Mir flüüged“. Für die mehrsprachige Leitstelle ist Schweizer Standarddeutsch vorgesehen. Die Schweizer Armee nennt die Hochsprache ausdrücklich für gemischtsprachige Verbände. [Dienstreglement](https://www.vtg.admin.ch/dam/de/sd-web/9CEvA15DWzzw/220101%20Dienstreglement%20der%20Armee%20%28DRA%29_d.pdf) · [Tenü](https://www.vtg.admin.ch/de/sparmassnahmen) · [Sprachen in der Armee](https://www.vtg.admin.ch/de/sprache) · [Dialektgrammatik der UZH](https://www.linguistik.uzh.ch/de/easyling/faq/glaser-wieviele-dialekte.html) · [Sprachbeispiele der UZH und ETH](https://www.sprachenzentrum.uzh.ch/dam/jcr%3A2237d0a9-1f9c-4c5d-9421-9c217594c285/SOS_Schweizerdeutsch.pdf) |
| **Italienisch `it-IT`** | *Soldato*, *Sergente*, *Capitano* und *Colonnello* entsprechen den italienischen Dienstgraden. *Adunata* bezeichnet das Antreten, *alzabandiera* das Flaggenhissen und *collegamento* die Verbindung im Kontext der *Trasmissioni*. Die Wasp-Crew spricht direktes, norditalienisch gefärbtes Italienisch. „Eccomi, dimmi pure“ ist eine spontane Antwort, „Accidenti“ bleibt der Crew-Nebenzeile vorbehalten. Die Funkstation wechselt zu einer knappen Dienstmeldung, die Einsatzleitung zu förmlicher Aussprache. [Dienstgrade](https://www.esercito.difesa.it/equipaggiamenti/militaria/gradi/su-tubolare-e-pettorale-adesivo/200323.html) · [Unteroffiziersschule](https://www.esercito.difesa.it/concorsi-e-arruolamenti/marescialli/Documents/Vademecum-sintetico-AAM-Conc-Interno.pdf) · [Collegamenti](https://www.esercito.difesa.it/comunicazione/Bandi-di-gara-Esercito/Comando-Artiglieria/Documents/AA_1377_Signed.pdf) · [Treccani zu Accidenti](https://www.treccani.it/vocabolario/accidenti/) |

Für die Rollenzeichnung sind Mannschaften kurz, regionaler und im Crewkanal auch mal rau. Unteroffiziere sprechen knapp und praktisch. Der Hauptmann bestätigt präzise. Der Oberst spricht gemessener, mit förmlicher Wortwahl und klaren Pausen. Die Abstufung ist Regie für fiktive Personen. Tempo, Betonung, regionale Lautung und Pausen sind einzeln beschrieben. Die Aussprachevorbilder für Tirol und Zürich beziehen sich auf die Herkunft der Crew.

## Sprachproduktion

Der [Renderer](render.py) nutzt lokal **Qwen3-TTS 12Hz 1.7B VoiceDesign**. Das Modell unterstützt Deutsch und Italienisch. Tiroler und Schweizerdeutsch werden als Dialekttext mit Regieanweisung an das deutsche Modell gegeben. Dialektaussprache und Wiedererkennbarkeit einer Figur über mehrere Takes sind Kriterien der Hörabnahme. Die Stimmen entstehen aus Rollenbeschreibungen. Die Pipeline verwendet keine Sprachaufnahmen realer Personen. [Modellkarte und Lizenz](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)

```powershell
$tts = 'M:/Programme/TTS/qwen-venv/Scripts/python.exe'
$model = 'M:/KI-Modelle/08_Sprache/Qwen3-TTS/VoiceDesign-1.7B'
$env:PYTHONIOENCODING = 'utf-8'

# Nur passende Zeilen anzeigen, ohne das Modell zu laden
& $tts art/xr/sound/voices/render.py --locale gsw-CH --unit wasp --list

# Eine Zeile oder mehrere --id-Argumente rendern
& $tts art/xr/sound/voices/render.py --model $model --output _test/xr-voices --id gsw-CH.wasp.move
```

Alternativ lassen sich `--locale`, `--unit` und `--event` als Filter kombinieren. Ohne Filter rendert das Werkzeug den ganzen Katalog. Es schreibt pro Zeile eine 16-Bit-WAV mit stabiler ID im Dateinamen und überspringt bereits vorhandene Dateien. Für die Takes kürzt der Renderer lange Stille an den Rändern und erhält die Pausen innerhalb der Zeile. Mit `--seed` und einem eigenen Ausgabeordner lassen sich alternative Darbietungen desselben Textes erzeugen. Bei einem beschränkten Arbeitsverzeichnis können `TEMP`, `TMP` und `NUMBA_CACHE_DIR` auf denselben beschreibbaren Projektcache zeigen. Die Synthese läuft offline.

Für einen weiteren Sprachsatz einen Locale-Block mit Modell-Sprache, Rollen, Dienstgraden, Regieanweisungen und Ereignistexten anlegen. Die IDs der Ereignisse möglichst gleich halten, damit Varianten später je Spielereignis abrufbar bleiben.

### Gerenderte Sprachproben

| Profil | Crew oder Unteroffizier | Offizier |
| --- | --- | --- |
| Tiroler Färbung | [Wasp, Gefreiter · Auswahl](samples/de-AT.wasp.select.wav) · [Wasp · Crew-Nebenzeile](samples/de-AT.wasp.banter.wav) | [Funkstation, Hauptmann · Funküberprüfung](samples/de-AT.relay.radio.wav) · [Einsatzleitung, Oberst · Abschluss](samples/de-AT.command.complete.wav) |
| Schweizer Profil | [Wasp, Soldat · Bewegung](samples/gsw-CH.wasp.move.wav) · [Condor, Wachtmeister · Bereitmeldung](samples/gsw-CH.condor.ready.wav) | [Einsatzleitung, Oberst · Abschluss auf Schweizer Standarddeutsch](samples/gsw-CH.command.complete.wav) |
| Italienisch | [Wasp, Soldato · Auswahl](samples/it-IT.wasp.select.wav) · [Condor, Sergente · Bereitmeldung](samples/it-IT.condor.ready.wav) | [Einsatzleitung, Colonnello · Abschluss](samples/it-IT.command.complete.wav) |

Die zehn neuen Takes wurden auf der RTX 5090 gerendert. Für die Tiroler Wasp-Auswahl und die Schweizer Condor-Bereitmeldung fiel die Wahl auf die kürzeren von jeweils zwei Darbietungen (1,55 statt 2,13 s und 3,00 statt 4,78 s nach dem Schnitt). Die bevorzugten Seeds stehen im Katalog. Chrome 158 dekodierte alle zehn Dateien als Mono-PCM mit 24 kHz und 16 Bit. Die Clips sind 1,20 bis 5,71 s lang und beginnen und enden bei Nullpegel. Eine Hörprüfung mit Sprecherinnen oder Sprechern der jeweiligen Region steht aus.

## Vier-Sterne-Abnahme

Der [technische Check](quality.py) prüft Format, Pegel und Clipping, Clipgrenzen, lange Sprachlücken und Dauer im Verhältnis zur Textlänge. Das Minimum ist 4/5 mit gültigem Format und Pegel. Der Renderer prüft standardmäßig bis zu drei Seeds pro Zeile. Er stoppt bei 5/5 und übernimmt andernfalls den besten technisch zulässigen Take. Neun fehlende Laufzeitzeilen wurden ergänzt. Bei der schweizerdeutschen Condor-Bewegungszeile blieben drei alternative Takes bei 4/5. Die ursprüngliche Aufnahme erreichte nach abgestimmtem Ausklang-Schnitt 5/5. Der abschließende Test ergab 18 von 18 technisch bestandene Takes mit 5/5.

Die Hörfreigabe fordert pro Datei mindestens vier von fünf Sternen für **Verständlichkeit**, **regionale Aussprache**, **Rollenregister** und **Darbietung**. Für 4 Sterne muss der Solltext klar erkennbar sein, der Akzent zur gewählten Region passen, der Sprechstil der Rolle entsprechen und der Take ohne störende Betonung, Wiederholungen oder künstliche Pausen auskommen. Die Bewertung ist an den SHA-256-Hash der WAV gebunden. Eine neue Datei braucht eine neue Wertung. Die nummerischen Signalprüfungen bewerten die Akzenttreue nicht. Aktuell sind die Hörwerte offen.

### Hörabnahme im Browser

Im Projektordner starten und [Hörabnahme öffnen](http://127.0.0.1:5192/).

```powershell
node tools/xr-voice-review.mjs
```

Die Liste enthält alle 18 Laufzeitclips. Jeder Clip zeigt Solltext, Rolle, die aktuelle Aufnahme und eine regionale Hörreferenz. Bei formellen Zeilen gibt es zusätzlich einen Quellenlink für das entsprechende Sprachregister. Die Referenzplayer greifen auf die Originalanbieter zu. Wenn ein Anbieter die Einbettung blockiert oder offline ist, kann eine eigene Datei direkt im Browser als Referenz gewählt werden. Diese Datei wird nicht hochgeladen.

Bewertung und optionale Regieanmerkung werden lokal gespeichert. Ein Merkmal unter vier Sternen stellt einen Renderauftrag ein. Der Renderer versucht einen anderen Seed und bekommt Hinweise zu den beanstandeten Merkmalen. Der fertige Take erscheint ohne Neuladen in der Auswahl. Die bisherige Spielfassung lässt sich zum Vergleich anhören. Der neue Take startet ohne Sterne. Dieser Ablauf lässt sich wiederholen, bis jedes Merkmal mindestens vier Sterne hat.

Mit **Freigegebenen Take ins Spiel übernehmen** ersetzt nur der ausdrücklich ausgewählte Take die Spielfassung. **Wertungen exportieren** liefert die mit `quality.py --reviews` kompatible JSON-Datei für freigegebene Spielfassungen. Der Dienst hört ausschließlich auf `127.0.0.1`. Bewertungen und vorläufige Takes liegen im lokalen Ordner `.xr-voice-review/` und werden beim Neustart wieder geladen. Wartende Renderaufträge setzen nach einem Neustart fort. Die Optionen `--python`, `--model` und `--device` erlauben eine andere lokale TTS-Installation.

Die Nordtirol-Referenz stammt aus dem Innsbrucker Tirolexikon, die Zürich-Referenz aus SwissDial und die norditalienische Referenz aus einer Lesung mit Mailänder Färbung. Die Aufnahmen sind Hörvergleiche für regionale Lautung. [Life Radio Tirol](https://www.liferadio.tirol/das-life-radio-tirolexikon/) · [SwissDial](https://mtc.ethz.ch/publications/open-source/swiss-dial.html) · [Mailänder Lesung, Broc, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Itwiki-Lombardia.ogg)

### Kommandozeilenprüfung

```powershell
& $tts art/xr/sound/voices/quality.py
& $tts art/xr/sound/voices/quality.py --template _test/xr-voice-reviews.json
# Nach Eintrag der Hörwertungen liefert dieser Lauf den Freigabestatus:
& $tts art/xr/sound/voices/quality.py --reviews _test/xr-voice-reviews.json
```

### Referenzen und Training

| Profil | Geeignete Referenz |
| --- | --- |
| Nordtirol | Das Dialektarchiv der Universität Innsbruck und der österreichische DiÖ-Korpus sind Referenzen für Lautung und regionale Varianten. Audiozugang und Nutzungsrechte sind je Sammlung zu prüfen, bevor Aufnahmen in eine Trainingsmenge übernommen werden. [Tiroler Dialektarchiv](https://www.uibk.ac.at/de/forschung/forschungsprofil/archive-sammlungen/tiroler-dialektarchiv/) · [ÖAW-Korpus](https://www.oeaw.ac.at/de/acdh/forschung/sprachwissenschaft/ressourcen/korpora/dioe-korpus) |
| Zürich | Die ETH veröffentlicht SwissDial-Hörbeispiele einschließlich Zürich. Der Korpus ist für Forschung verfügbar und laut SwissCoco kommerziell beschränkt. STT4SG-350 bietet einen eigenen Lizenzweg bei kommerziellem Einsatz. [Hörbeispiele](https://gitlab.inf.ethz.ch/ou-mtc-public/swiss-dial-samples) · [Lizenzübersicht](https://swissnlp.org/swiss-corpora-collection/) · [STT4SG-350](https://swissnlp.org/home/activities/datasets/) |
| Italien | Mozilla Common Voice bietet italienische Lesesprache unter CC0. Die Datenkarte untersagt das erneute Hosten des Datensatzes und die Identifizierung von Sprechenden. Die Beispiele dienen zur Orientierung für Aussprache, während für die Crew-Regie kurze Gesprächstakes geeigneter sind. [Datenkarte](https://mozilladatacollective.com/datasets/cmu5xagm300dyo1075qdhf20m) |

Für den festen Bestand von 18 Zeilen sind freigegebene Einzelaufnahmen regionaler Sprecherinnen und Sprecher ein direkter Weg zur Hörfreigabe. Wenn mehrere unabhängige Zeilen denselben Laut oder die Rollenmelodie verfehlen, lohnt sich ein Vergleich mit einer regionalen Stimme und anschließend ein kleiner Versuch mit Qwen3-TTS Base. Die offizielle Anleitung unterstützt Fine-Tuning pro Stimme. Einen LoRA-Adapter würde ich erst gegen diese Basis testen und nur übernehmen, wenn blinde Hörbewertungen an unbenutzten Zeilen besser ausfallen. Bei den vorhandenen Clips wurden keine externen Stimmen geklont und keine fremden Aufnahmen eingebaut. Das Training wurde nicht gestartet. [Offizielle Fine-Tuning-Anleitung](https://github.com/QwenLM/Qwen3-TTS/tree/main/finetuning)

## Einzelsounds

Der prozedurale [WAV-Renderer](../preview.mjs) kann Auswahl, Zielbestätigung, Wasp-Flug, Condor-Rotor, Funkstation und das regionale Umgebungsbett einzeln ausgeben. Der Wasp summt heller und gleichmässiger als der Condor mit seinem langsameren, tieferen Rotorpuls. Der Funkclip kombiniert zwei absteigende Töne mit gefiltertem Rauschen. Die Effekte lassen sich mit jeder Sprachfassung kombinieren.

```powershell
node art/xr/sound/preview.mjs zillertal condor-rotor.wav condor-rotor
node art/xr/sound/preview.mjs zillertal wasp-flight.wav wasp-flight
node art/xr/sound/preview.mjs zillertal relay-radio.wav relay-radio
node art/xr/sound/preview.mjs achensee ufer.wav atmosphere
```

Weitere Exportnamen sind `selection`, `destination` und `demo`. Alle sechs Einzelexporte wurden auf WAV-Header, Länge, Signalpegel und Stille an den Grenzen geprüft. Die frühere Zillertal-Gesamtprobe blieb bytegleich. Der Einbau und die Browserabnahme stehen im [XR-Sounddesign](../../../../XR-SOUNDDESIGN.md).

### Nordtirol-Versuch mit Hörtexten

Die sechs Takes für die Nachprüfung wurden mit [Chatterbox Multilingual](https://github.com/resemble-ai/chatterbox) gerendert. Das Modell erhält Audiotokens aus einem echten Hörtext. Sprecher-Embedding und Decoder verwenden die bestehende synthetische Rolle. Die Solltexte stammen aus dem Sprachkatalog. Die Originalaufnahmen sind im Lehrmaterialpaket von Frauen aus allen Ländern verlinkt. Der Katalog weist CC BY aus. [Materialeintrag](https://www.alphabetisierung.at/lernmaterial/authentische-materialien-verkehr-dialekt-und-hoertexte-fuer-tirol/) · [Padlet mit Originalaufnahmen](https://padlet.com/faal/authentische-materialien-und-hortexte-taldgb5gzljbbn6)

| Rolle | Hörtext | Ausschnitt |
| --- | --- | --- |
| Wasp | Steffi Dialekt | 6,00–12,00 s |
| Condor | Hanna Dialekt | 19,50–25,50 s |
| Funkstation und Einsatzleitung | Marie Dialekt | 40,00–46,00 s |

Die Originaldateien `steffi.mp3`, `hanna.mp3` und `marie.mp3` liegen lokal unter `node_modules/.cache/xr-voice/tirol-cc-by/`. `render_tirol.py --help` zeigt die Optionen für Modellpfad, Referenzen und Ausgabeverzeichnis. Der Renderer schreibt die SHA-256-Hashes und verwendeten Ausschnitte in `provenance.json`. Nach einer Wertung unter vier Sternen probiert der lokale Dienst einen weiteren Ausschnitt aus dem gleichen Hörtext. Dafür benötigt er die lokale Chatterbox-Installation und die drei Referenzdateien. Schriftliche Regieanmerkungen werden beim bewerteten Take gespeichert. Chatterbox steuert die nächste Darbietung über Audioausschnitt und Syntheseparameter.

Eine LoRA lohnt sich als Vergleich, wenn sich dieselben Aussprachefehler über viele unterschiedliche Zeilen wiederholen. Dafür eignen sich saubere, transkribierte Aufnahmen mehrerer Sprecherinnen und Sprecher aus der gewünschten Region mit dokumentierter Trainingsfreigabe. Geprüft werden eigene, beim Training unbenutzte Sätze im Blindvergleich mit den referenzkonditionierten Takes. Radiomaterial kommt bei geklärten Nutzungsrechten infrage. [Offizielle Anleitung für Qwen3-TTS-Fine-Tuning](https://github.com/QwenLM/Qwen3-TTS/tree/main/finetuning)

### Lokaler Dialekt-LoRA-Pilot

[Nordtirol A/B](http://127.0.0.1:5192/tirol-ab) enthält sechs Vergleiche der bisherigen Chatterbox-Takes mit derselben Modellbasis plus LoRA. [Training und Abnahme](../../../../XR-SOUNDDESIGN.md#blinder-ab-vergleich-für-den-dialektadapter)

`prepare_tirol_lora.py` wählt aus lokalen `*-asr.json`-Dateien (`start`, `end`, `text`, `logprob`, `words` je Whisper-Segment) die Passagen für Training und Auswertung aus. `train_tirol_lora.py` speichert Adapter und Messwerte als `adapter.safetensors` und `training.json`. `render_tirol.py --adapter ... --match-provenance ...` bevorzugt beim Rendern die bereits verwendete CFG und den dazugehörigen Seed. `prepare_tirol_ab.py` gleicht danach die aktiven Sprachpegel paarweise an. Mit `node tools/xr-voice-review.mjs --tirol-ab <Vergleichsordner>` wird die Runde einmalig angelegt. Spätere Starts laden sie samt Wertungen aus `.xr-voice-review/tirol-ab/`.
