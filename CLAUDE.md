# CLAUDE.md – esp32-traffic-receiver

V2X-Empfänger (ITS-G5, 5,9 GHz) für ESP32-C5-Boards im XIAO-Format. Portierung von `pit711/v2x2map` (Stand `c143be5`).

## Stand
- Firmware umgestellt, **noch nicht am Board getestet**. Nie „am Gerät getestet“ schreiben, bevor der Nutzer es bestätigt hat.
- Nach dem Test: Hinweis in beiden READMEs entfernen, `firmware/version.txt` auf 2.x (baut auf einem fremden Projekt auf).
- Board des Nutzers: Seeed Studio XIAO ESP32-C5 (bestellt am 29.12.2026), Antenne Bingfu über IPEX-SMA-Kabel. Chip-Revision noch offen, muss 1.0 bis 1.99 sein.

## Regeln
- Antworten, Kommentare und Commits auf Deutsch, README in Deutsch und Englisch gleich halten.
- Übernommene Dateien möglichst wenig ändern, damit sich Neuerungen aus dem Original nachziehen lassen. Der erste Commit nach dem Anlegen ist die unveränderte Firmware des Originals.
- Die App (`android/`) sieht aus wie die Projektseiten: Raleway, Karten, Ecken 4 dp, Farben nur in `colors.xml`. Akzent dieses Projekts ist Grau (Wunsch des Nutzers), nur die eigene Route auf der Karte ist blau. Texte immer in `values` (Englisch) und `values-de`.
- Das Protokoll über USB und Bluetooth nicht ändern, sonst passt die Android-App nicht mehr.
- Version in `firmware/version.txt` von Hand pflegen.

## Wissenswertes
- Board: LED GPIO 27 (LOW = an), BOOT GPIO 28, USB direkt am Chip, Konsole auf GPIO 11/12 (D6/D7), 8 MB Flash. PSRAM ist vorhanden, wird aber nicht benutzt.
- Empfang über undokumentierte Funktionen (`phy_11p_set`, `phy_change_channel`), daher ESP-IDF fest auf 6.1.
- `mqtt.c` startet im Original nur über LAN. Ohne LAN läuft es nie an, auch nicht im WLAN-Modus.
- Eigener Code: `led.c`, `led_muster.h`, `usb_vorrang.h`, `konsole.*`, `konsole_lesen.h`, `tests/`. Alles andere in `firmware/main` stammt aus dem Original.
- `.github/workflows/projekt.yml` baut bei jedem Push Firmware (`espressif/idf:v6.1`), App und Projektseite und prüft sie. Veröffentlicht wird erst, wenn das Repository öffentlich ist und unter Settings → Pages als Quelle „GitHub Actions“ steht.
- Drei Wege auf den Chip wie in allen Projekten: Browser, Arduino IDE, PlatformIO. Die letzten beiden bauen über `tools/make_arduino.py` einen Sketch aus `firmware/main` für den Arduino-Core 3.3.12 (ESP-IDF 5.5). Ersatzdateien dafür in `arduino/`. Dort fehlen Konsole und Protokoll, weil der Arduino-Core beides auch über USB ausgibt und so den Datenstrom zur App stören würde.
- Gesliced wurde mit Bambu Studio 2.9.2: `*.gcode.3mf` in `gehaeuse/`, 0,2 mm, 3 Wände, 25 %. ASA auf 100,5 % skaliert, rechte Düse des H2D. Ändert sich das Gehäuse, neu slicen.
- Projektseite: `web/site.html`, zusammengestellt von `tools/build_site.py`, geprüft von `tests/test_site.js`. Bilder in `docs/img/`.
- Beispieltelegramm der Projektseite: `tests/cam.hex` (nachgebaute CAM). `TelegrammTest.kt` prüft es mit dem Decoder der App, `test_site.js` den Abdruck auf der Seite.
- Decoder für DENM und SPATEM am 30.12.2026 nach EN 302 637-3 und TS 103 301 neu geschrieben, die Fassung aus V2X2MAP zählte Bits falsch. Testnachrichten: `tools/make_nachrichten.py` nach `tests/nachrichten.txt`. Eine Ampelfarbe zeigt die App nur, wenn sie für alle Signalgruppen gilt. **Nie eine Farbe raten.**
- Kreuzungen auf der Karte: `MapemParser.kt` liest den Plan, `KreuzungLayer.kt` zeichnet ihn ab Zoom 17, `Uper.kt` ist der gemeinsame Leser. Ampelfarben gelten 5 Sekunden, danach grau. Testdaten und Beispielkreuzung: `tools/make_kreuzung.py`.
- ETSI-Normen nur verlinken, nie ins Repository legen: Vervielfältigen ist ohne Genehmigung verboten.
- App-Konsole: Vorschlag-Chips und Übersicht aus `Befehle.kt` (kennt Empfänger- und Sender-Befehle, Test in `TelegrammTest`). - Konsole: `konsole_lesen.h` zerlegt Befehle (Test `tests/test_konsole.c`), `konsole.c` führt sie aus. Antwortsprache am Befehlswort (deutsch/englisch), `de`/`en` davor geht vor. Die App-Konsole ist ein neutrales Terminal (sendet verbatim), spricht also auch mit dem Testsender. Über Bluetooth (Characteristic …0005) nur Lesen und `zyklus`, dort gibt es kein Passwort. Das Funkteil stellt nur `coex_window_task` um. Kein Sendebefehl: Das Board empfängt nur. Sender-Befehle (senden/nachricht/liste/stopp und EN) erkennt die Konsole und lehnt sie freundlich ab (BEFEHL_SENDER). **Am Board noch prüfen.**
- 3D-Ansicht auf der Seite: Quelle `web/modell/`, gebündelt nach `web/modell.js` (Befehl steht oben in `modell.js`). Ändert sich das Gehäuse, `daten.js` aus den STL neu erzeugen.
- Liest über USB ein Programm mit, pausiert Bluetooth (`coex_window_task`, `usb_vorrang.h`). Erkannt wird das daran, dass die Gegenstelle ein Leerzeichen abholt. Texte über USB nur mit `usb_stream_write_text` schreiben, sonst landen sie mitten in einer Nachricht. **Am Board noch prüfen.**
- Gehäuse: Druckdateien in `gehaeuse/`, bearbeitbares Modell: https://claude.ai/artifact/GxVfM6XRbuhAnMU3nrsoAM. Maße des Boards stammen aus dem KiCad-Projekt von Seeed (V1.1): USB-Buchse steht 2,32 mm über, Tasten 4,24 mm neben der Mitte. Noch nicht gedruckt.
- Im Emulator-Test landen die Bilder zusätzlich als base64 im Protokoll, weil Artefakte aus der Claude-Umgebung nicht ladbar sind.
