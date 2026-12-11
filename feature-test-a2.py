"""16-feature checklist test for the A2 dashboard (Yuko seq 9473/9476,
binding at verdict per Yua seq 9560). Real browser interactions only —
no claims without an exercised control. Writes
evidence/feature-test-report.json (+ tab screenshots).
"""
import json
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = Path.home() / ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
# Rebuild A2 paths. TR_DASH / TR_BOARD / TR_EV override: the packaged repo
# dashboard has no radar-data.js by design (main.ts regenerates it into
# /output), so the test runs against the GENERATED dashboard + board in
# the run output dir, and writes its report outside the package.
BASE = Path(os.environ.get("TR_BASE", str(Path.home() / "workspace/makefun/token-radar-v6/work/rebuild-a2-coverfix-v3")))
DASH = Path(os.environ.get("TR_DASH", str(BASE / "dashboard" / "index.html")))
EV = Path(os.environ.get("TR_EV", str(BASE / "evidence" / "feature-test")))
EV.mkdir(parents=True, exist_ok=True)
BOARD = json.loads(Path(os.environ.get("TR_BOARD", str(BASE / "board.json"))).read_text())
ROWS = BOARD["rows"]

results = []


def check(name, ok, detail=""):
    results.append({"feature": name, "pass": bool(ok), "detail": detail})
    print(("PASS " if ok else "FAIL ") + name + "  " + detail)


def row_count(pg):
    return pg.locator("#rows tr").count()


def count_label(pg):
    return (pg.text_content("#count") or "").strip()


def main() -> int:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=str(CHROME), args=["--no-sandbox"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
        pg = ctx.new_page()
        errors = []
        pg.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        pg.goto(DASH.as_uri())
        pg.wait_for_selector("#rows tr")
        pg.wait_for_timeout(300)

        # 1. Tabs — all four openable, each shows its own content
        tab_ok = True
        tab_detail = []
        for tab, probe in [("ledger", "758"), ("live", "416"), ("model", "0.8773"), ("board", "Bittensor dTAO")]:
            pg.click(f'.tab[data-tab="{tab}"]')
            pg.wait_for_timeout(200)
            body = pg.text_content("main") or ""
            ok = probe.lower() in body.lower()
            tab_ok = tab_ok and ok
            tab_detail.append(f"{tab}:{'ok' if ok else 'MISSING ' + probe}")
            pg.screenshot(path=str(EV / f"tab-{tab}.png"))
        check("1 tabs", tab_ok, "; ".join(tab_detail))
        pg.click('.tab[data-tab="board"]')
        pg.wait_for_timeout(200)

        # 2. Verdict chips — All / Farm now / Marginal / Skip, correct counts
        pills = [t.strip() for t in pg.locator("#farmpills .pill").all_text_contents()]
        exp = ["All 198", "74 Farm now", "46 Marginal", "78 Skip"]
        check("2 verdict chips", pills == exp, f"pills={pills}")
        pg.click("#farmpills .pill:nth-child(2)")
        pg.wait_for_timeout(200)
        check("2b chip filters", count_label(pg) == "74 of 198 shown" and row_count(pg) == 20,
              f"count={count_label(pg)} rows_on_page={row_count(pg)}")
        pg.click("#farmpills .pill:nth-child(1)")
        pg.wait_for_timeout(200)

        # 3. Tier filter works
        pg.select_option("#tier", "T2")
        pg.wait_for_timeout(200)
        exp_t2 = sum(1 for r in ROWS if 1e8 <= r["tvl_usd"] < 1e9)
        check("3 tier filter", exp_t2 > 0 and count_label(pg) == f"{exp_t2} of 198 shown", f"count={count_label(pg)} expected={exp_t2}")
        pg.select_option("#tier", "")

        # 4. Plan cap works (Net $ rescales live)
        net_before = pg.locator("#rows tr").first.locator("td").nth(7).text_content()
        pg.select_option("#plancap", "150")
        pg.wait_for_timeout(200)
        net_after = pg.locator("#rows tr").first.locator("td").nth(7).text_content()
        check("4 plan cap", net_before != net_after, f"net $10000={net_before.strip()!r} -> $150={net_after.strip()!r}")
        pg.select_option("#plancap", "10000")

        # 5. Drop-share + horizon slider recompute live
        net_before = pg.locator("#rows tr").first.locator("td").nth(7).text_content()
        pg.select_option("#dropshare", "0.25")
        pg.wait_for_timeout(200)
        net_after = pg.locator("#rows tr").first.locator("td").nth(7).text_content()
        share_ok = net_before != net_after
        mo_before = net_after
        pg.fill("#horizon", "6")
        pg.dispatch_event("#horizon", "input")
        pg.wait_for_timeout(200)
        mo_after = pg.locator("#rows tr").first.locator("td").nth(7).text_content()
        check("5 drop-share + horizon", share_ok and mo_before != mo_after,
              f"share 10%->{net_before.strip()!r} 25%->{net_after.strip()!r}; horizon 12wk->{mo_before.strip()!r} 6wk->{mo_after.strip()!r}")
        pg.select_option("#dropshare", "0.1")
        pg.fill("#horizon", "12")
        pg.dispatch_event("#horizon", "input")

        # 6. Search works
        pg.fill("#q", "bittensor")
        pg.wait_for_timeout(200)
        check("6 search", count_label(pg) == "1 of 198 shown", f"count={count_label(pg)}")
        pg.fill("#q", "")

        # 7. Category filter works
        pg.select_option("#cat", "Risk Curators")
        pg.wait_for_timeout(200)
        exp_cat = sum(1 for r in ROWS if r["category"] == "Risk Curators")
        check("7 category filter", count_label(pg) == f"{exp_cat} of 198 shown", f"count={count_label(pg)} expected={exp_cat}")
        pg.select_option("#cat", "")

        # 8. CHAIN filter works (one chain filters; All chains returns all)
        pg.select_option("#chain", "Ethereum")
        pg.wait_for_timeout(200)
        exp_ch = sum(1 for r in ROWS if "Ethereum" in (r["chains"] or []))
        chain_ok = count_label(pg) == f"{exp_ch} of 198 shown"
        pg.select_option("#chain", "")
        pg.wait_for_timeout(200)
        all_ok = count_label(pg) == "198 of 198 shown"
        check("8 CHAIN filter", chain_ok and all_ok, f"Ethereum count={exp_ch}; All chains -> {count_label(pg)}")

        # 9. List + sort works
        pg.select_option("#sort", "odds")
        pg.wait_for_timeout(200)
        first_odds = pg.locator("#rows tr").first.locator("td").nth(6).text_content()
        max_odds = max(r["odds"] for r in ROWS)
        check("9 sort", first_odds is not None and f"{round(max_odds * 100)}%" in first_odds,
              f"first row odds={first_odds.strip()!r} max={max_odds}")
        pg.select_option("#sort", "rank")

        # 10. Reset returns all filters to start
        pg.fill("#q", "veda")
        pg.select_option("#cat", "Dexs")
        pg.select_option("#sort", "tvl")
        pg.wait_for_timeout(200)
        pg.click("#reset")
        pg.wait_for_timeout(200)
        reset_ok = (pg.input_value("#q") == "" and pg.input_value("#cat") == ""
                    and pg.input_value("#sort") == "rank" and count_label(pg) == "198 of 198 shown")
        check("10 reset", reset_ok, f"q={pg.input_value('#q')!r} cat={pg.input_value('#cat')!r} sort={pg.input_value('#sort')!r} count={count_label(pg)}")

        # 11. CSV + JSON export contain the FULL filtered set
        pg.select_option("#cat", "Risk Curators")
        pg.wait_for_timeout(200)
        exp_cat = sum(1 for r in ROWS if r["category"] == "Risk Curators")
        with pg.expect_download() as dl:
            pg.click("#exportcsv")
        csv_path = dl.value.path()
        csv_lines = Path(csv_path).read_text().splitlines()
        csv_ok = len(csv_lines) == exp_cat + 1 and csv_lines[0].startswith("rank,slug,name")
        with pg.expect_download() as dl2:
            pg.click("#exportjson")
        js = json.loads(Path(dl2.value.path()).read_text())
        json_ok = len(js["rows"]) == exp_cat
        check("11 CSV + JSON export", csv_ok and json_ok,
              f"csv lines={len(csv_lines)} (expect {exp_cat + 1}); json rows={len(js['rows'])} (expect {exp_cat})")
        pg.select_option("#cat", "")

        # 12. Pagination: 20/page, Previous/Next + Page X of Y above+below, row range; filter resets to page 1
        pg.wait_for_timeout(200)
        top = (pg.text_content("#pager-top") or "").strip()
        bot = (pg.text_content("#pager-bottom") or "").strip()
        pg_ok = ("Page 1 of 10" in top and "showing 1–20 of 198" in top
                 and "Page 1 of 10" in bot and "showing 1–20 of 198" in bot
                 and row_count(pg) == 20)
        pg.click("#pager-bottom button[data-pg='next']")
        pg.wait_for_timeout(200)
        top2 = (pg.text_content("#pager-top") or "").strip()
        pg2_ok = "Page 2 of 10" in top2 and "showing 21–40 of 198" in top2 and row_count(pg) == 20
        pg.click("#pager-top button[data-pg='prev']")
        pg.wait_for_timeout(200)
        # filter change returns to page 1
        pg.click("#pager-bottom button[data-pg='next']")
        pg.wait_for_timeout(200)
        pg.fill("#q", "usdd")
        pg.wait_for_timeout(200)
        back1 = "Page 1 of 1" in (pg.text_content("#pager-top") or "")
        pg.fill("#q", "")
        check("12 pagination", pg_ok and pg2_ok and back1,
              f"top={top!r}; p2={top2!r}; filter->page1={back1}")

        # 13. Five concise panels above the board; board visible in frame 1
        heads = [t.strip() for t in pg.locator(".evpanel h3").all_text_contents()]
        exp_heads = ["Farm panel", "Board reading", "Value model", "Token odds — F3 (identity + keywords)", "Range honesty"]
        board_box = pg.locator("#board").bounding_box()
        board_visible = board_box is not None and board_box["y"] < 900
        check("13 five panels", heads == exp_heads and board_visible,
              f"panels={heads}; board top y={board_box['y'] if board_box else None}")

        # 14. Segmented accounting (strip + Ledger tab)
        strip = (pg.text_content("#integrity") or "")
        strip_ok = ("758 = 198 ranked + 416 live-token + 144 set aside" in strip
                    and "158 ranked-not-watchlist" in strip)
        pg.click('.tab[data-tab="ledger"]')
        pg.wait_for_timeout(200)
        led = pg.text_content("#ledger-view") or ""
        led_ok = ("198" in led and "416" in led and "144" in led and "Set-aside reasons" in led)
        check("14 accounting", strip_ok and led_ok, f"strip_ok={strip_ok} ledger_ok={led_ok}")
        pg.click('.tab[data-tab="board"]')

        # 15. Integrity strip — all checks PASS
        strip_ok15 = strip.count("PASS") == 8 and "FAIL" not in strip
        check("15 integrity strip", strip_ok15, f"PASS count={strip.count('PASS')} FAIL present={'FAIL' in strip}")

        # 16. Protocol detail openable, with scenario/why-this-rank + farm steps
        pg.goto(DASH.as_uri() + "#/protocol/bittensor-dtao")
        pg.wait_for_selector("#detail h2")
        pg.wait_for_timeout(300)
        det = pg.text_content("#detail") or ""
        steps = pg.locator("#detail ol li").count()
        det_ok = ("Bittensor dTAO" in det and "Farm steps (8)" in det and steps == 8
                  and "records no token" in det)
        check("16 protocol detail", det_ok, f"steps={steps}; why-present={'records no token' in det}")

        check("0 console errors", not errors, "; ".join(errors) if errors else "none")
        browser.close()

    report = {"dashboard": "Token Radar v6 — A2", "features": results,
              "passed": sum(1 for r in results if r["pass"]), "total": len(results)}
    (EV / "feature-test-report.json").write_text(json.dumps(report, indent=2))
    print(f"\nFEATURE TEST: {report['passed']}/{report['total']} PASS")
    return 0 if report["passed"] == report["total"] else 1


if __name__ == "__main__":
    sys.exit(main())
