#!/bin/bash
# Startet den Test der Ansichten im laufenden Emulator und holt die Bilder ab.
set -e
cd "$(dirname "$0")"
P=io.github.h0lzh0lz.trafficreceiver
# Erst weitermachen, wenn das System nach dem Start zur Ruhe gekommen ist
sleep 30; adb wait-for-device
# Meldungen wie „Pixel Launcher reagiert nicht“ unterdrücken, sie verdecken sonst die Bilder
adb shell settings put global hide_error_dialogs 1
# Der Startbildschirm ist auf dem GitHub-Rechner überlastet und meldet sich trotzdem, also abschalten
adb shell am force-stop com.google.android.apps.nexuslauncher || true
adb shell pm disable-user --user 0 com.google.android.apps.nexuslauncher || true
# Darauf startet die Oberfläche von Android einmal neu, das würde den ersten Test stören
sleep 45
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb install -r app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk
adb shell am instrument -w $P.test/androidx.test.runner.AndroidJUnitRunner | tee ergebnis.txt || true
mkdir -p ../bilder
adb pull /sdcard/Android/data/$P/files/. ../bilder/ || true
adb logcat -d -b crash > ../bilder/absturz.txt || true
# Bilder zusätzlich ins Protokoll, damit man sie auch ohne Download ansehen kann
echo BILDER-ANFANG; (cd ../bilder && tar cz $(find . -name '*.jpg')) | base64 -w 200; echo BILDER-ENDE
head -60 ../bilder/absturz.txt
grep -q '^OK (' ergebnis.txt
