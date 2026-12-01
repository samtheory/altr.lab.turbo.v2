"""Inject cache-busted favicon <link> tags into public/diagrams/*.html."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "public" / "diagrams"
NEEDLE = '<meta charset="UTF-8">'
LINKS = """  <link rel="icon" href="/favicon.ico?v=3" sizes="any" />
  <link rel="icon" href="/favicon-32.png?v=3" type="image/png" sizes="32x32" />
  <link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml" />
  <link rel="shortcut icon" href="/favicon.ico?v=3" />
  <link rel="apple-touch-icon" href="/diagrams-apple-icon.png?v=3" />
"""


def main() -> None:
    for path in sorted(ROOT.glob("*.html")):
        text = path.read_text(encoding="utf-8")
        text = re.sub(r"\n?\s*<link rel=\"(?:shortcut )?icon\"[^>]*>", "", text)
        text = re.sub(r"\n?\s*<link rel=\"apple-touch-icon\"[^>]*>", "", text)
        if NEEDLE not in text:
            print("NO CHARSET", path.name)
            continue
        if 'favicon.ico?v=3' in text:
            print("skip", path.name)
            continue
        text = text.replace(NEEDLE, NEEDLE + "\n" + LINKS.rstrip("\n"), 1)
        path.write_text(text, encoding="utf-8")
        print("patched", path.name)


if __name__ == "__main__":
    main()
