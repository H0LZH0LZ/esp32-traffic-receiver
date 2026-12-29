# Traffic Receiver – Android-App

Zeigt die Nachrichten des Empfängers auf einer Karte und in einer Liste. Angepasste Fassung der App aus [pit711/v2x2map](https://github.com/pit711/v2x2map) (MIT): Aussehen wie die anderen Projekte, Sprache und Darstellung wählbar, Hinweise passend zum XIAO ESP32-C5.

- **Aussehen:** Farben in `app/src/main/res/values/colors.xml` (hell) und `values-night/colors.xml` (dunkel), alles andere in `values/themes.xml`. Schrift Raleway (SIL OFL 1.1, `Raleway-OFL.txt`).
- **Bauen:** `./gradlew assembleDebug`, braucht JDK 17 und das Android-SDK 34.
- **Prüfen:** `ansichten.sh` öffnet im Emulator alle Ansichten in beiden Sprachen, hell und dunkel, und speichert Bilder. Die Nachrichten darauf sind erfunden.
- **Kennung:** `io.github.h0lzh0lz.trafficreceiver`, die App lässt sich also neben dem Original installieren.
