#!/usr/bin/env python3
"""Baut aus firmware/main einen Sketch für Arduino IDE und PlatformIO.

    python3 tools/make_arduino.py <Zielordner>     # TrafficReceiver/ und TrafficReceiver.zip

Beide benutzen den Arduino-Core. Der bringt fertige Bibliotheken mit, darum stehen die Werte aus
Kconfig hier in projekt_config.h. Alles andere bleibt die Firmware aus firmware/main.
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAIN = ROOT / "firmware/main"

WERTE = ("HW_VARIANT", "LED_PIN", "LED_ACTIVE_LOW", "SNIFFER_STORE_HISTORY", "SNIFFER_WORK_QUEUE_LEN",
         "SNIFFER_TASK_STACK_SIZE", "SNIFFER_TASK_PRIORITY")


def kconfig():
    """Vorgaben aus Kconfig.projbuild, überschrieben durch sdkconfig"""
    werte = {}
    for name, block in re.findall(r"^\s*config (\w+)\n(.*?)(?=^\s*(?:config|choice|endmenu|if|endif|endchoice)\b)",
                                  (MAIN / "Kconfig.projbuild").read_text(), re.S | re.M):
        if m := re.search(r"^\s*default (.+)$", block, re.M):
            werte[name] = m[1]
    werte.update(re.findall(r"^CONFIG_(\w+)=(.+)$", (ROOT / "firmware/sdkconfig").read_text(), re.M))
    return {k: "1" if werte[k] == "y" else werte[k] for k in WERTE}


def ersetze(text, alt, neu):
    if text.count(alt) != 1:
        sys.exit(f"make_arduino.py: „{alt}“ kommt {text.count(alt)}-mal vor, erwartet einmal")
    return text.replace(alt, neu)


def main():
    ziel = Path(sys.argv[1]).resolve()
    out = ziel / "TrafficReceiver"
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)
    for f in sorted(MAIN.glob("*.[ch]")):
        text = f.read_text()
        if f.name == "main.c":
            text = ersetze(text, "void app_main(void)", "void traffic_receiver_start(void)")
            # Der Arduino-Core gibt die Konsole auch über USB aus, dort läuft aber der Datenstrom zur App
            text = ersetze(text, "    config_init();\n", '    esp_log_level_set("*", ESP_LOG_NONE);\n    config_init();\n')
            text = ersetze(text, "    console_init();\n", "    (void)console_init;   /* siehe oben */\n")
            text = ersetze(text, "    ESP_ERROR_CHECK(esp_console_start_repl(repl));\n", "")
        text = re.sub(r'#include "sdkconfig\.h"', '#include "projekt_config.h"', text)
        (out / f.name).write_text(text)
    for f in (ROOT / "arduino").iterdir():
        if f.name != "platformio.ini":
            shutil.copy(f, out)
    version = (ROOT / "firmware/version.txt").read_text().strip()
    (out / "projekt_config.h").write_text(
        "#pragma once\n\n/* Erzeugt von tools/make_arduino.py */\n#include \"sdkconfig.h\"\n\n"
        + "".join(f"#define CONFIG_{k} {v}\n" for k, v in kconfig().items())
        + f'#define PROJEKT_VERSION "{version}"\n'
        + "\n/* Gibt es erst ab ESP-IDF 6 */\n#define esp_timer_stop_blocking(timer, wartezeit) esp_timer_stop(timer)\n")
    shutil.copy(ROOT / "firmware/partitions_8M.csv", out / "partitions.csv")
    shutil.copy(ROOT / "LICENSE", out)
    shutil.make_archive(str(ziel / "TrafficReceiver"), "zip", ziel, "TrafficReceiver")
    print(f"{ziel}/TrafficReceiver.zip")


if __name__ == "__main__":
    main()
