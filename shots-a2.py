"""Render the generated A2 dashboard (file://) and take 3 screenshots.

Board, detail (#/protocol/bittensor-dtao, the A2 rank 1), filtered
(category select). Fails on any console error / page error. PNGs must
be <=512 KiB, long side <=1440, short side >=800.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = Path.home() / ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
# Rebuild A2 paths. TR_DASH / TR_OUT override: the packaged repo dashboard
# has no radar-data.js by design (main.ts regenerates it into /output),
# so screenshots are taken from the GENERATED dashboard in the run output.
BASE = Path(os.environ.get("TR_BASE", str(Path.home() / "workspace/makefun/token-radar-v6/work/rebuild-a2")))
DASH = Path(os.environ.get("TR_DASH", str(BASE / "dashboard" / "index.html")))
OUT = Path(os.environ.get("TR_OUT", str(BASE / "screenshots")))
OUT.mkdir(parents=True, exist_ok=True)

errors: list[str] = []


def main() -> int:
    if not CHROME.exists():
        print(f"no chrome at {CHROME}")
        return 2
    if not DASH.exists():
        print(f"no dashboard at {DASH}")
        return 2
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=str(CHROME), args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))

        # 1. board
        page.goto(DASH.as_uri())
        page.wait_for_selector("#rows tr")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "board.png"))

        # 2. detail — A2 rank 1
        page.goto(DASH.as_uri() + "#/protocol/bittensor-dtao")
        page.wait_for_selector("#detail h2")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "detail.png"))

        # 3. filtered — category Risk Curators
        page.goto(DASH.as_uri())
        page.wait_for_selector("#rows tr")
        page.select_option("#cat", "Risk Curators")
        page.wait_for_timeout(400)
        count = page.text_content("#count") or ""
        print("filtered count label:", count)
        page.screenshot(path=str(OUT / "filtered.png"))

        browser.close()

    for name in ("board.png", "detail.png", "filtered.png"):
        p = OUT / name
        size = p.stat().st_size
        print(f"{name}: {size} bytes")
        assert size <= 512 * 1024, f"{name} over 512 KiB"
    if errors:
        print("CONSOLE/PAGE ERRORS:")
        for e in errors:
            print(" ", e)
        return 1
    print("screenshots OK, zero console errors")
    return 0


if __name__ == "__main__":
    sys.exit(main())
