#!/usr/bin/env python3
"""Stellt die Projektseite im Ordner site/ zusammen: Seite, Installer, Firmware, App und Gehäuse.

    python3 tools/build_site.py <Ordner mit der Firmware> <TrafficReceiver.apk>

Bootloader, Partitionen, ota_data und Firmware bleiben einzelne Dateien. So überschreibt ein Update
die gespeicherten Einstellungen nicht, sie liegen dazwischen im Bereich nvs (0x9000).
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site"


def main():
    firmware, apk = Path(sys.argv[1]), Path(sys.argv[2])
    version = (ROOT / "firmware/version.txt").read_text().strip()
    commit = os.environ.get("GITHUB_SHA", "")[:7] or subprocess.run(
        ["git", "rev-parse", "--short=7", "HEAD"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip()
    shutil.rmtree(OUT, ignore_errors=True)
    (OUT / "firmware").mkdir(parents=True)
    for name in ("bootloader", "partition-table", "ota_data_initial", "firmware"):
        shutil.copy(firmware / f"{name}.bin", OUT / "firmware")
    shutil.copy(apk, OUT / "TrafficReceiver.apk")
    for src, dst, text in (("web/site.html", "index.html", version), ("web/manifest.json", "manifest.json", f"{version} ({commit})")):
        (OUT / dst).write_text((ROOT / src).read_text(encoding="utf-8").replace("__VERSION__", text), encoding="utf-8")
    for src, dst in (("web/ewt", "ewt"), ("docs/img", "img"), ("gehaeuse", "gehaeuse")):
        shutil.copytree(ROOT / src, OUT / dst)
    subprocess.run([sys.executable, str(ROOT / "tools/make_arduino.py"), str(OUT / "arduino")], check=True)
    shutil.rmtree(OUT / "arduino/TrafficReceiver")
    for name in ("font.woff2", "font-OFL.txt", "modell.js"):
        shutil.copy(ROOT / "web" / name, OUT)
    (OUT / ".nojekyll").touch()
    size = sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file())
    print(f"site/: Version {version} ({commit}), {size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
