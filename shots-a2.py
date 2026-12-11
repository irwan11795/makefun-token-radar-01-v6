"""Render the generated v161 dashboard (file://) and take 3 screenshots.

Board, detail (#/protocol/bittensor-dtao, the rank 1), model tab.
Board shot uses a 1440x1060 viewport (visual-fix, Yuri seq 9748-9751);
detail and model keep 1440x900. Fails on any console error / page
error. PNGs must be <=512 KiB, long side <=1440, short side >=800.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = Path.home() / ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
# Rebuild v161 paths. TR_DASH / TR_OUT override: the packaged repo
# dashboard has no radar-data.js by design (main.ts regenerates it into
# /output), so screenshots are taken from the GENERATED dashboard in
# the run output.
BASE = Path(os.environ.get("TR_BASE", str(Path.home() / "workspace/makefun/token-radar-v6/work/rebuild-a2-v161")))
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
        page = browser.new_page(viewport={"width": 1440, "height": 1060})
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))

        # 1. board (1440x1060 viewport — visual-fix)
        page.goto(DASH.as_uri())
        page.wait_for_selector("#rows tr")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "board.png"))

        # 2. detail — rank 1 (back to 1440x900)
        page.set_viewport_size({"width": 1440, "height": 900})
        page.goto(DASH.as_uri() + "#/protocol/bittensor-dtao")
        page.wait_for_selector("#detail h2")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "detail.png"))

        # 3. model tab
        page.goto(DASH.as_uri())
        page.wait_for_selector("#rows tr")
        page.click('.tab[data-tab="model"]')
        page.wait_for_timeout(400)
        model_txt = page.text_content("#model-view") or ""
        print("model tab contains 0.8388:", "0.8388" in model_txt)
        page.screenshot(path=str(OUT / "model.png"))

        browser.close()

    for name in ("board.png", "detail.png", "model.png"):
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
