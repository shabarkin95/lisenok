"""Reconstruct an exact game snapshot in a new directory. No network or Git needed."""
from pathlib import Path
import argparse, shutil
here = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("version", choices=["05bd484", "6df49e6", "0bafc42", "33c379c"])
parser.add_argument("destination", type=Path)
opts = parser.parse_args()
version = here / "history" / opts.version
opts.destination.mkdir(parents=True, exist_ok=False)
names = (version / "files.txt").read_text(encoding="utf-8").splitlines()
for name in names:
    rel = Path(name)
    if rel.is_absolute() or ".." in rel.parts:
        raise ValueError(name)
    original = version / rel
    if not original.is_file():
        original = here.parent / rel
    target = opts.destination / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(original, target)
print(opts.destination / "index.html", len(names))
