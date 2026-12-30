"""Creates dist/pyrostudio-bridge-<version>.zip, ready for the Chrome Web Store.

Run it with: python scripts/pack.py

The "key" of manifest.json only gives the unpacked extension the ID it has in the store,
which already knows it: it is left out of the package.
"""

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FOLDERS = ("icons", "_locales")

manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
manifest.pop("key", None)

target = ROOT / "dist" / f"pyrostudio-bridge-{manifest['version']}.zip"
target.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as package:
    package.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
    package.write(ROOT / "background.js", "background.js")
    for folder in FOLDERS:
        for file in sorted((ROOT / folder).rglob("*")):
            if file.is_file():
                package.write(file, file.relative_to(ROOT).as_posix())
print(target)
