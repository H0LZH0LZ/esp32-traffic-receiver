# ESP32 Traffic Receiver

[Deutsch](README.md)

Uses a small **ESP32-C5 board in XIAO format** to receive the radio messages that cars, traffic lights and road works send on 5.9 GHz (V2X / ITS-G5), and passes them over USB or Bluetooth to an Android app. Firmware and app are based on [V2X2MAP](https://github.com/pit711/v2x2map).

> **Not yet tested on a board.** The firmware is built automatically, reception is not confirmed yet.

## Hardware

- ESP32-C5 in XIAO format with 8 MB flash, e.g. Seeed Studio XIAO ESP32-C5 or the diymore clone. The chip revision must be **1.0 to 1.99**.
- 5 GHz antenna, ideally rated up to 5.9 GHz, on the IPEX socket. Only attach it while the board is unpowered.
- Android phone with USB OTG or Bluetooth LE.

The pinout is that of the Seeed XIAO ESP32-C5. The clone probably matches, but this is unverified. Only the LED would be affected.

## Installation

1. On GitHub, open the latest green run of **Projekt** under **Actions**, download **firmware-xiao-esp32c5** at the bottom and unzip it.
2. Connect the board via USB-C and run in the unzipped folder:

```
pip install esptool
esptool --chip esp32c5 chip-id
esptool --chip esp32c5 erase-flash
esptool --chip esp32c5 write-flash 0x2000 bootloader.bin 0x8000 partition-table.bin 0x1e000 ota_data_initial.bin 0x20000 firmware.bin
```

`chip-id` shows the revision. `erase-flash` is only needed the first time and deletes all settings. If `esptool` does not find the board: hold **B**, press **R** briefly, release **B**.

3. Install the Android app: in the same run, download **TrafficReceiver-App**, unzip it and open `TrafficReceiver.apk` on the phone. Then connect via USB or Bluetooth (name: `ITS-G5-RX`). If Android reports a conflict when updating, uninstall the old version first.

Do not use the V2X2MAP Windows installer here, it writes the firmware for the Waveshare board.

## Case

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-vorne-weiss.png"><img src="docs/img/gehaeuse-vorne-schwarz.png" width="49%" alt="Case with antenna"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-hinten-weiss.png"><img src="docs/img/gehaeuse-hinten-schwarz.png" width="49%" alt="Case with antenna"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-offen-weiss.png"><img src="docs/img/gehaeuse-offen-schwarz.png" width="49%" alt="Case with antenna"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/gehaeuse-antenne-weiss.png"><img src="docs/img/gehaeuse-antenne-schwarz.png" width="49%" alt="Case with antenna"></picture>

The print files are in [`gehaeuse/`](gehaeuse/): ready sliced for the Bambu Lab A1 mini (PLA Galaxy) and the H2D (ASA), plus 3MF and STL. **Draft, not printed yet**, so make a test print first: PLA, 0.2 mm layers, 3 walls, 25 % infill, no supports. ASA is better for the car, scaled to 100.5 %.

## LED

| Signal | Meaning |
|---|---|
| three short blinks after power-on | firmware is starting |
| one short blink every 3 seconds | receiving, waiting for messages |
| two short blinks every 3 seconds | a phone is also connected via Bluetooth |
| flash in between | message received |
| slow continuous blinking | not receiving |

Reception starts about 3 seconds after power-on, until then the LED blinks slowly. On every start the board also sends a test message (`DEADBEEF…`) over USB. If the app shows it, board and connection work.

## Console

The board understands text commands: in the app under **Settings → Console** or on a PC via USB, for example with `pio device monitor --echo` or the serial monitor of the Arduino IDE (115200 baud, “newline”). On a PC, put `en` in front for replies in English.

| Command | Effect | Via Bluetooth |
|---|---|---|
| `help` | list all commands | yes |
| `status` | version, chip, channel, reception, number of messages | yes |
| `channel 5900` | set the frequency: 5860, 5870, 5880, 5890 or 5900 MHz | USB only |
| `broadcast on` | only pass messages to everyone, `off` passes all of them | USB only |
| `led off` | switch the status LED off or on | USB only |
| `cycle 1000 1000 500 400` | reception and Bluetooth cycle in ms | yes |
| `reboot` | restart the board | USB only |

## Changes from V2X2MAP

- LED: single colour on GPIO 27, active low, instead of WS2812
- Flash: layout for 8 MB instead of 4 MB
- Removed because the board does not have them: Ethernet (W5500), SD card, temperature sensor
- App: look of the other projects, explanations of technical terms, language selection, dark map without a third-party provider
- The app draws intersections with lanes and traffic light colours on the map and reads warnings and traffic lights according to the standard
- Bluetooth pauses while the app or a PC reads via USB, the board then receives without gaps
- Unchanged: reception, USB and Bluetooth protocol

Without Ethernet the board itself sends nothing to the internet. Whether data is shared is set in the app.

## Building

**Arduino IDE:** `python3 tools/make_arduino.py build/arduino` creates `TrafficReceiver.zip`, the project page has it ready-made. In the Boards Manager install “esp32 by Espressif” (checked with 3.3.12), select the board **XIAO_ESP32C5**, set **USB CDC On Boot** to “Disabled” and upload.

**PlatformIO:**

```
pio run -t upload
```

**[ESP-IDF 6.1](https://docs.espressif.com/projects/esp-idf/en/v6.1/esp32c5/get-started/index.html)**, which the ready-made firmware is built with:

```
tests/run.sh
cd firmware
idf.py build
idf.py flash
```

## Legal

Receiving and sharing this radio data may be subject to telecommunications and data protection law. Use at your own risk.

## Origin and licences

- Firmware and Android app: [pit711/v2x2map](https://github.com/pit711/v2x2map) (MIT), as of `c143be5`
- which is based on [opentrafficmap/its-g5-receiver-firmware](https://codeberg.org/opentrafficmap/its-g5-receiver-firmware)
- Pinout: board files from [arduino-esp32](https://github.com/espressif/arduino-esp32/tree/master/variants/XIAO_ESP32C5) and [Zephyr](https://docs.zephyrproject.org/latest/boards/seeed/xiao_esp32c5/doc/index.html)

Licence: [MIT](LICENSE)
