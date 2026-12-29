#!/bin/sh
# Prüfungen am PC, ohne ESP-IDF und ohne Board
set -e
cd "$(dirname "$0")"
mkdir -p build
cc -std=c11 -Wall -Wextra -Werror -o build/test_led test_led.c
./build/test_led
python3 test_config.py
