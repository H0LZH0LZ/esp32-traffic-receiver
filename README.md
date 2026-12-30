# ESP32 Traffic Receiver

[English](README.en.md)

Empfängt mit einem kleinen **ESP32-C5-Board im XIAO-Format** die Funknachrichten, die Autos, Ampeln und Baustellen auf 5,9 GHz senden (V2X / ITS-G5), und schickt sie per USB oder Bluetooth an eine Android-App. Firmware und App bauen auf [V2X2MAP](https://github.com/pit711/v2x2map) auf.

> **Noch nicht am Board getestet.** Die Firmware wird automatisch gebaut, der Empfang ist noch nicht bestätigt.

## Hardware

- ESP32-C5 im XIAO-Format mit 8 MB Flash, z. B. Seeed Studio XIAO ESP32-C5 oder der Nachbau von diymore. Die Chip-Revision muss **1.0 bis 1.99** sein.
- Antenne für 5 GHz, am besten bis 5,9 GHz, an der IPEX-Buchse. Antenne nur anstecken, wenn das Board stromlos ist.
- Android-Handy mit USB-OTG oder Bluetooth LE.

Die Belegung stammt vom Seeed XIAO ESP32-C5. Dass der Nachbau dieselbe hat, ist wahrscheinlich, aber nicht geprüft. Betroffen wäre nur die LED.

## Installation

1. Auf GitHub unter **Actions** den neuesten grünen Lauf von **Projekt** öffnen, unten **firmware-xiao-esp32c5** laden und entpacken.
2. Board per USB-C anschließen und im entpackten Ordner:

```
pip install esptool
esptool --chip esp32c5 chip-id
esptool --chip esp32c5 erase-flash
esptool --chip esp32c5 write-flash 0x2000 bootloader.bin 0x8000 partition-table.bin 0x1e000 ota_data_initial.bin 0x20000 firmware.bin
```

`chip-id` zeigt die Revision. `erase-flash` ist nur beim ersten Mal nötig und löscht alle Einstellungen. Findet `esptool` das Board nicht: **B** halten, **R** kurz drücken, **B** loslassen.

3. Die Android-App installieren: im selben Lauf **TrafficReceiver-App** laden, entpacken und `TrafficReceiver.apk` auf dem Handy öffnen. Dann per USB oder Bluetooth verbinden (Name: `ITS-G5-RX`). Meldet Android bei einem Update einen Konflikt, die alte Version vorher deinstallieren.

Den Windows-Installer von V2X2MAP hier nicht benutzen, er spielt die Firmware für das Waveshare-Board auf.

## Gehäuse

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-vorne-weiss.png"><img src="docs/img/gehaeuse-vorne-schwarz.png" width="49%" alt="Gehäuse mit Antenne"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-hinten-weiss.png"><img src="docs/img/gehaeuse-hinten-schwarz.png" width="49%" alt="Gehäuse mit Antenne"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-offen-weiss.png"><img src="docs/img/gehaeuse-offen-schwarz.png" width="49%" alt="Gehäuse mit Antenne"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-antenne-weiss.png"><img src="docs/img/gehaeuse-antenne-schwarz.png" width="49%" alt="Gehäuse mit Antenne"></picture>

In [`gehaeuse/`](gehaeuse/) liegen die Druckdateien: fertig gesliced für den Bambu Lab A1 mini (PLA Galaxy) und den H2D (ASA), dazu 3MF und STL. **Entwurf, noch nicht gedruckt**, also zuerst einen Testdruck machen: PLA, 0,2 mm Schichthöhe, 3 Wände, 25 % Füllung, ohne Stützen. Fürs Auto besser ASA, dafür auf 100,5 % skalieren.

## LED

| Anzeige | Bedeutung |
|---|---|
| dreimal kurz nach dem Einschalten | Firmware startet |
| alle 3 Sekunden einmal kurz | Empfang läuft, wartet auf Nachrichten |
| alle 3 Sekunden zweimal kurz | zusätzlich ist ein Handy über Bluetooth verbunden |
| Aufblitzen zwischendurch | Nachricht empfangen |
| langsames Dauerblinken | Empfang läuft nicht |

Etwa 3 Sekunden nach dem Start beginnt der Empfang, bis dahin blinkt die LED langsam. Bei jedem Start schickt das Board außerdem eine Testnachricht (`DEADBEEF…`) über USB. Kommt sie in der App an, funktionieren Board und Verbindung.

## Konsole

Das Board versteht Textbefehle: in der App unter **Einstellungen → Konsole** oder am PC über USB, zum Beispiel mit `pio device monitor --echo` oder dem seriellen Monitor der Arduino IDE (115200 Baud, „Neue Zeile“).

| Befehl | Wirkung | Über Bluetooth |
|---|---|---|
| `hilfe` | alle Befehle zeigen | ja |
| `status` | Version, Chip, Kanal, Empfang, Zahl der Nachrichten | ja |
| `kanal 5900` | Frequenz setzen: 5860, 5870, 5880, 5890 oder 5900 MHz | nur USB |
| `analle an` | nur Nachrichten an alle durchlassen, `aus` lässt jede durch | nur USB |
| `led aus` | Status-LED aus- oder einschalten | nur USB |
| `zyklus 1000 1000 500 400` | Wechsel zwischen Empfang und Bluetooth in ms | ja |
| `neustart` | Board neu starten | nur USB |

## Was gegenüber V2X2MAP geändert ist

- LED: einfarbig an GPIO 27, leuchtet bei LOW, statt WS2812
- Flash: Aufteilung für 8 MB statt 4 MB
- Entfernt, weil auf dem Board nicht vorhanden: LAN (W5500), SD-Karte, Temperatursensor
- App: Aussehen der anderen Projekte, Erklärungen zu Fachbegriffen, Sprachwahl, dunkle Karte ohne fremden Anbieter
- Die App zeichnet Kreuzungen mit Fahrspuren und Ampelfarben auf die Karte, Warnungen und Ampeln liest sie nach der Norm aus
- Bluetooth pausiert, solange die App oder ein PC über USB mitliest, das Board empfängt dann ohne Lücken
- Unverändert: Empfang, USB- und Bluetooth-Protokoll

Ohne LAN schickt das Board selbst nichts ins Internet. Ob Daten weitergegeben werden, stellst du in der App ein.

## Selbst bauen

**Arduino IDE:** `python3 tools/make_arduino.py build/arduino` erzeugt `TrafficReceiver.zip`, auf der Projektseite liegt es fertig. Im Boardverwalter „esp32 by Espressif“ installieren (geprüft mit 3.3.12), Board **XIAO_ESP32C5** wählen, **USB CDC On Boot** auf „Disabled“ stellen, hochladen.

**PlatformIO:**

```
pio run -t upload
```

**[ESP-IDF 6.1](https://docs.espressif.com/projects/esp-idf/en/v6.1/esp32c5/get-started/index.html)**, damit ist die fertige Firmware gebaut:

```
tests/run.sh
cd firmware
idf.py build
idf.py flash
```

## Recht

Für Empfang und Weitergabe dieser Funkdaten können Fernmelde- und Datenschutzrecht gelten. Nutzung auf eigene Verantwortung.

## Herkunft und Lizenzen

- Firmware und Android-App: [pit711/v2x2map](https://github.com/pit711/v2x2map) (MIT), Stand `c143be5`
- Diese baut auf [opentrafficmap/its-g5-receiver-firmware](https://codeberg.org/opentrafficmap/its-g5-receiver-firmware) auf
- Pinbelegung: Board-Dateien von [arduino-esp32](https://github.com/espressif/arduino-esp32/tree/master/variants/XIAO_ESP32C5) und [Zephyr](https://docs.zephyrproject.org/latest/boards/seeed/xiao_esp32c5/doc/index.html)

Lizenz: [MIT](LICENSE)
