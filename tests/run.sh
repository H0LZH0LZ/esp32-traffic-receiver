#!/bin/sh
# Prüfungen am PC, ohne ESP-IDF und ohne Board
set -e
cd "$(dirname "$0")"
mkdir -p build
cc -std=c11 -Wall -Wextra -Werror -o build/test_led test_led.c
./build/test_led
cc -std=c11 -Wall -Wextra -Werror -o build/test_usb_vorrang test_usb_vorrang.c
./build/test_usb_vorrang
cc -std=c11 -Wall -Wextra -Werror -o build/test_konsole test_konsole.c
./build/test_konsole
python3 test_config.py
