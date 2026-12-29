"""Prüft, ob Einstellungen und Partitionen zum XIAO-Board mit 8 MB Flash passen."""
import re
from pathlib import Path

fw = Path(__file__).parent.parent / "firmware"
sdk = (fw / "sdkconfig").read_text()

for zeile in (
    'CONFIG_IDF_TARGET="esp32c5"',
    'CONFIG_ESPTOOLPY_FLASHSIZE="8MB"',
    'CONFIG_PARTITION_TABLE_CUSTOM_FILENAME="partitions_8M.csv"',
    "CONFIG_ESP32C5_REV_MIN_FULL=100",
    "CONFIG_BT_NIMBLE_ENABLED=y",
):
    assert re.search("^" + re.escape(zeile) + "$", sdk, re.M), zeile

ende = 0x9000
for zeile in (fw / "partitions_8M.csv").read_text().splitlines():
    if not zeile.strip() or zeile.startswith("#"):
        continue
    name, typ, _, start, groesse = [t.strip() for t in zeile.split(",")[:5]]
    start, groesse = int(start, 16), int(groesse, 16)
    assert start >= ende, f"{name} überlappt"
    assert typ != "app" or start % 0x10000 == 0, f"{name} nicht ausgerichtet"
    ende = start + groesse
assert ende <= 8 * 1024 * 1024, "größer als der Flash"

# Bausteine, die es auf dem Board nicht gibt, dürfen nicht zurückkommen
quellen = "\n".join(p.read_text() for p in (fw / "main").glob("*.[ch]"))
for wort in ("ethernet_init", "led_strip", "lm75", "sdspi", "spi_bus_initialize"):
    assert wort not in quellen, wort
print("Einstellungen: ok")
