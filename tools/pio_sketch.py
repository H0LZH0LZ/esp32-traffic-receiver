"""Vor jedem Bau mit PlatformIO: Sketch aus firmware/main erzeugen."""
import subprocess
import sys

Import("env")  # noqa: F821  von PlatformIO
root = env["PROJECT_DIR"]  # noqa: F821
subprocess.run([sys.executable, f"{root}/tools/make_arduino.py", f"{root}/build/pio"], check=True)
