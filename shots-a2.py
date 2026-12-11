"""Render the generated dashboard (file://) and take 3 screenshots.

Coverfix v3 frame rules (Yua/Yuko revision): every frame ends CLEAN —
no half-cut row or table at the bottom edge.
  1. board.png  — ends exactly after ranking row 12 (row 13 not shown).
  2. detail.png — ends after the detail card grid with clear margin
     below the card borders, so the Nearest Comparables table (all
     8 rows) and the Value card formula ("...expected = implied x
     odds") are whole and the Farm steps card below is not half-shown
     (Yuko seq 10558: VALUE panel read as cut at the bottom edge).
  3. model.png  — ends after the Token Odds table (whole), before the
     next heading.
Heights are MEASURED from the rendered layout at 1440px wide (start
from a tall 1440x1440 viewport, measure the target bottom, shrink the
viewport to it, then shoot) — width never changes, so nothing reflows.
Fails on any console error / page error, on a missing Aura band, on
unformatted $10001-style money in the detail, or if a frame would
exceed the dossier limits (PNG <=512 KiB, long side <=1440, short
side >=800).
"""
import json
import math
import os
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = Path.home() / ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
# TR_DASH / TR_OUT override: the packaged repo dashboard has no
# radar-data.js by design (main.ts regenerates it into /output), so
# screenshots are taken from the GENERATED dashboard in the run output.
BASE = Path(os.environ.get("TR_BASE", str(Path.home() / "workspace/makefun/token-radar-v6/work/rebuild-a2-coverfix-v3")))
DASH = Path(os.environ.get("TR_DASH", str(BASE / "dashboard" / "index.html")))
OUT = Path(os.environ.get("TR_OUT", str(BASE / "screenshots")))
OUT.mkdir(parents=True, exist_ok=True)

errors: list[str] = []


def shoot(page, name: str, height: int) -> None:
    assert 800 <= height <= 1440, f"{name}: height {height} outside 800..1440"
    page.set_viewport_size({"width": 1440, "height": height})
    page.wait_for_timeout(250)
    page.screenshot(path=str(OUT / name))
    print(f"{name}: 1440x{height}")


def main() -> int:
    if not CHROME.exists():
        print(f"no chrome at {CHROME}")
        return 2
    if not DASH.exists():
        print(f"no dashboard at {DASH}")
        return 2
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=str(CHROME), args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1440, "height": 1440})
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))

        # 1. board — crop exactly at the bottom of ranking row 12.
        page.goto(DASH.as_uri())
        page.wait_for_selector("#rows tr")
        page.wait_for_timeout(400)
        board = page.evaluate("""() => {
          const rows = document.querySelectorAll('#rows tr');
          const r12 = rows[11].getBoundingClientRect();
          const r13 = rows[12].getBoundingClientRect();
          const aura = document.getElementById('auraband');
          return {
            row12Bottom: r12.bottom + window.scrollY,
            row13Top: r13.top + window.scrollY,
            auraText: aura ? aura.textContent : '',
            auraBottom: aura ? aura.getBoundingClientRect().bottom + window.scrollY : -1,
            scrollWidth: document.documentElement.scrollWidth,
            searchPlaceholder: document.getElementById('q').placeholder,
            searchWidth: document.getElementById('q').clientWidth,
          };
        }""")
        # Our numbers are read from the package board/validation (not
        # typed here), so a model swap does not stale this check; only
        # the external Aura band literals are fixed strings.
        board_rows = json.loads((BASE / "board.json").read_text())["rows"]
        val = json.loads((BASE / "validation.json").read_text())
        pool = sum(r["implied_value_usd"] for r in board_rows)
        miss = math.exp(val["valueLOO"]["medLogErr"])
        wf = val["oddsLockedA"]["rank614"]["wf"]
        # Band verdicts computed from the numbers, mirroring app.js:
        # miss x2.89 stays OUTSIDE (above); F3 WF Brier/AUC are inside.
        miss_v = "OUTSIDE (above)" if miss > 2.81 else "inside the band"
        brier_v = "above the band" if wf["pooledBrier"] > 0.227 else "inside the band"
        wf_v = "inside the class" if wf["pooledAUC"] >= 0.78 else "below the class"
        for needle in ("Aura top-10 band", "×2.08–×2.81", "0.168–0.227",
                       f"${pool:,}", f"×{miss:.2f}", miss_v,
                       f"{wf['pooledBrier']:.4f}", brier_v,
                       f"{wf['pooledAUC']:.4f}", "~0.78–0.84", wf_v):
            assert needle in board["auraText"], f"auraband missing {needle!r}: {board['auraText']!r}"
        height = math.ceil(board["row12Bottom"])
        assert board["auraBottom"] < height, "auraband not inside frame 1"
        assert board["scrollWidth"] <= 1440, f"horizontal overflow: scrollWidth {board['scrollWidth']}"
        # Yuko seq 10558: "Search name or slug…" rendered as "Search nam"
        # in the 85px input — placeholder shortened so it fits whole.
        assert board["searchPlaceholder"] == "Search", \
            f"search placeholder {board['searchPlaceholder']!r} would clip in {board['searchWidth']}px input"
        print(f"board row12 bottom {board['row12Bottom']:.1f}, row13 top {board['row13Top']:.1f}")
        shoot(page, "board.png", height)

        # 2. detail — rank 1; crop after the card grid (comparables whole).
        page.set_viewport_size({"width": 1440, "height": 1440})
        page.goto(DASH.as_uri() + "#/protocol/defi-saver-asset-management")
        page.wait_for_selector("#detail h2")
        page.wait_for_timeout(400)
        detail = page.evaluate("""() => {
          const grid = document.querySelector('#detail .grid');
          const steps = document.querySelector('#detail > .card');
          const valueCard = document.querySelector('#detail .grid .card');
          const valuePs = valueCard.querySelectorAll('p');
          const valueLastP = valuePs[valuePs.length - 1];
          let tornadoBottom = -1;
          const compRows = document.querySelectorAll('#detail .grid table tbody tr');
          if (compRows.length) {
            tornadoBottom = compRows[compRows.length - 1].getBoundingClientRect().bottom + window.scrollY;
          }
          return {
            gridBottom: grid.getBoundingClientRect().bottom + window.scrollY,
            stepsTop: steps ? steps.getBoundingClientRect().top + window.scrollY : -1,
            tornadoBottom,
            valueCardBottom: valueCard.getBoundingClientRect().bottom + window.scrollY,
            valueFormulaBottom: valueLastP.getBoundingClientRect().bottom + window.scrollY,
            text: document.getElementById('detail').textContent,
          };
        }""")
        assert "$10,010–$10,045" in detail["text"], "detail cost_range not thousands-formatted"
        assert "$10010" not in detail["text"] and "$10000" not in detail["text"], \
            "detail still shows unformatted $10010/$10000"
        # Yuko seq 10558: VALUE formula must end whole ("...expected =
        # implied x odds") inside its card, with clear margin below the
        # card border — not flush against the frame's bottom edge.
        assert "expected = implied x odds" in detail["text"], \
            "detail VALUE formula does not end 'expected = implied x odds'"
        assert detail["valueFormulaBottom"] < detail["valueCardBottom"], \
            "VALUE formula overflows its card"
        height = math.ceil(detail["gridBottom"]) + 14
        assert height - detail["valueCardBottom"] >= 12, \
            "detail frame margin below card border under 12px"
        assert 0 < detail["tornadoBottom"] < height, "last comparables row not whole in frame 2"
        assert detail["stepsTop"] >= height, "farm steps card half-shown in frame 2"
        print(f"detail grid bottom {detail['gridBottom']:.1f}, tornado bottom "
              f"{detail['tornadoBottom']:.1f}, steps top {detail['stepsTop']:.1f}, "
              f"value formula bottom {detail['valueFormulaBottom']:.1f}, "
              f"value card bottom {detail['valueCardBottom']:.1f}, frame height {height}")
        shoot(page, "detail.png", height)

        # 3. model tab — crop after the Token Odds table (whole).
        page.set_viewport_size({"width": 1440, "height": 1440})
        page.goto(DASH.as_uri())
        page.wait_for_selector("#rows tr")
        page.click('.tab[data-tab="model"]')
        page.wait_for_timeout(400)
        model = page.evaluate("""() => {
          const heads = [...document.querySelectorAll('#model-view h3')];
          const oddsHead = heads.find(h => h.textContent.startsWith('Token odds'));
          const table = oddsHead.nextElementSibling;
          const nextHead = heads[heads.indexOf(oddsHead) + 1];
          return {
            tableBottom: table.getBoundingClientRect().bottom + window.scrollY,
            tableRows: table.querySelectorAll('tbody tr').length,
            nextHeadTop: nextHead.getBoundingClientRect().top + window.scrollY,
            text: document.getElementById('model-view').textContent,
          };
        }""")
        print("model tab contains 0.8773:", "0.8773" in model["text"])
        assert model["tableRows"] == 4, f"token odds rows {model['tableRows']} != 4"
        height = math.ceil(model["tableBottom"]) + 10
        assert model["nextHeadTop"] >= height, "next model heading half-shown in frame 3"
        print(f"model token-odds table bottom {model['tableBottom']:.1f}, "
              f"next heading top {model['nextHeadTop']:.1f}")
        shoot(page, "model.png", height)

        browser.close()

    # Lossless PNG re-encode (ffmpeg, filter none, max compression):
    # Chromium's PNG filter choice inflates these flat dark frames past
    # the 512 KiB cap; pred=none is pixel-identical (verified by frame
    # MD5) and deterministic across re-renders.
    for name in ("board.png", "detail.png", "model.png"):
        p = OUT / name
        tmp = OUT / (name + ".opt.png")
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(p),
             "-compression_level", "9", "-pred", "none", str(tmp)],
            check=True)
        tmp.replace(p)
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
