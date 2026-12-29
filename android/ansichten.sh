#!/bin/bash
# Startet den Test der Ansichten im laufenden Emulator und holt die Bilder ab.
set -e
cd "$(dirname "$0")"
P=io.github.h0lzh0lz.trafficreceiver
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb install -r app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk
adb shell am instrument -w $P.test/androidx.test.runner.AndroidJUnitRunner | tee ergebnis.txt || true
mkdir -p ../bilder
adb pull /sdcard/Android/data/$P/files/. ../bilder/ || true
adb logcat -d -b crash > ../bilder/absturz.txt || true
# Bilder zusätzlich ins Protokoll, damit man sie auch ohne Download ansehen kann
echo BILDER-ANFANG; (cd ../bilder && tar cz $(find . -name '*.jpg')) | base64 -w 200; echo BILDER-ENDE
cat ../bilder/absturz.txt | head -60
grep -q '^OK (' ergebnis.txt
