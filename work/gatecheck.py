"""Independent 7-row gate self-check for the v6 /output directory.

Reads only the generated output (not main.ts's claims) and verifies every
gate the grader lists: dashboard_files, board_file, sorted_by_value,
coverage, farm_steps, screenshots, dossier_matches. Also re-checks the
watchlist slugs against the snapshot and the no-http(s) rule.
Usage: python3 work/gatecheck.py /tmp/trv6-out <snapshot.json>
"""
import hashlib
import json
import re
import struct
import sys
from pathlib import Path

OUT = Path(sys.argv[1])
SNAP = Path(sys.argv[2])
fails: list[str] = []
passes: list[str] = []


def check(name: str, ok: bool, detail: str = "") -> None:
    (passes if ok else fails).append(f"{name}: {detail}")
    print(f"{'PASS' if ok else 'FAIL'}  {name}  {detail}")


def png_size(p: Path) -> tuple[int, int]:
    with p.open("rb") as f:
        head = f.read(33)
    assert head[:8] == b"\x89PNG\r\n\x1a\n", f"{p} is not a PNG"
    w, h = struct.unpack(">II", head[16:24])
    return w, h


def main() -> int:
    snap = json.loads(SNAP.read_text())
    board = json.loads((OUT / "board.json").read_text())
    rows = board["rows"]

    # --- dashboard_files ---
    dash = OUT / "dashboard"
    files = [p for p in dash.rglob("*") if p.is_file()]
    total = sum(p.stat().st_size for p in files)
    check("dashboard_files", (dash / "index.html").exists()
          and any(p.suffix == ".css" for p in files)
          and any(p.suffix == ".js" for p in files)
          and len(files) <= 400 and total <= 4 * 1024 * 1024,
          f"{len(files)} files, {total} bytes")
    bad_http = [str(p) for p in files
                if re.search(rb"https?://", p.read_bytes())]
    check("dashboard_files/no-http", not bad_http, f"offenders: {bad_http}")

    # --- board_file ---
    check("board_file", 100 <= len(rows) <= 4000
          and (OUT / "board.json").stat().st_size <= 8 * 1024 * 1024,
          f"{len(rows)} rows, {(OUT / 'board.json').stat().st_size} bytes")
    ranks = [r["rank"] for r in rows]
    check("board_file/ranks", ranks == list(range(1, len(rows) + 1)), "1..N unique")
    def has_none(v) -> bool:
        if v is None:
            return True
        if isinstance(v, dict):
            return any(has_none(x) for x in v.values())
        if isinstance(v, list):
            return any(has_none(x) for x in v)
        return False
    check("board_file/no-null", not has_none(board), "no null values anywhere in board.json")
    check("board_file/fields", all(
        isinstance(r.get("slug"), str) and isinstance(r.get("name"), str)
        and isinstance(r.get("implied_value_usd"), (int, float))
        and isinstance(r.get("farm_steps"), list) for r in rows),
        "slug/name/implied_value_usd/farm_steps present on every row")

    # --- sorted_by_value ---
    vals = [r["implied_value_usd"] for r in rows]
    check("sorted_by_value", all(vals[i] > vals[i + 1] for i in range(len(vals) - 1)),
          "strictly decreasing")

    # --- coverage ---
    watch = set(snap["watchlist"])
    have = {r["slug"] for r in rows}
    check("coverage", watch <= have, f"watchlist {len(watch & have)}/{len(watch)} covered")

    # --- farm_steps ---
    bad = [(r["slug"], len(r["farm_steps"]), [len(s) for s in r["farm_steps"]])
           for r in rows
           if not (3 <= len(r["farm_steps"]) <= 12)
           or any(not (20 <= len(s) <= 600) for s in r["farm_steps"])]
    check("farm_steps", not bad, f"{len(bad)} bad rows" if bad else "all rows 3-12 steps, 20-600 chars")

    # --- screenshots ---
    shots = sorted((OUT / "screenshots").glob("*.png"))
    ok_shots = 3 <= len(shots) <= 4
    dims = []
    for p in shots:
        w, h = png_size(p)
        dims.append((p.name, w, h, p.stat().st_size))
        ok_shots = ok_shots and p.stat().st_size <= 512 * 1024 \
            and max(w, h) <= 1440 and min(w, h) >= 800
    check("screenshots", ok_shots, str(dims))

    # --- dossier_matches ---
    dos = json.loads((OUT / "dossier.json").read_text())
    ok_dos = (OUT / "dossier.json").stat().st_size <= 1_572_864 \
        and len(dos["text"].encode()) <= 65536 \
        and dos["schema"] == "makefun/dossier/v1"
    check("dossier_matches/size", ok_dos,
          f"dossier {(OUT / 'dossier.json').stat().st_size} bytes, text {len(dos['text'].encode())} bytes")
    img_ok = True
    for img in dos["images"]:
        p = OUT / "screenshots" / img["name"]
        if not p.exists():
            img_ok = False
            break
        if hashlib.sha256(p.read_bytes()).hexdigest() != img["sha256"]:
            img_ok = False
            break
    check("dossier_matches/images", img_ok,
          f"{len(dos['images'])} images, sha256 match screenshots")
    dash_listed = [line for line in dos["text"].splitlines() if line.startswith("- ") and "bytes" in line]
    check("dossier_matches/dashboard-listed", len(dash_listed) == len(files),
          f"dossier lists {len(dash_listed)} dashboard files, dir holds {len(files)}")
    # every dashboard source file fully shown except radar-data.js (cut by design)
    shown = re.findall(r"^### (\S+)$", dos["text"], flags=re.M)
    check("dossier_matches/source-shown", set(shown) >= {"app.css", "app.js", "index.html", "methodology.md"},
          f"sections shown: {shown}")

    # --- farm labels (H5/H6 revision): explicit FARM/THIN/SKIP + net $/h ---
    def label_for(r):
        o, n = r["odds"], r["net_per_hour"]
        if o >= 0.6 and n <= 3:
            return "FARM"
        if o >= 0.4 and n <= 5:
            return "THIN"
        return "SKIP"
    bad_lab = [(r["slug"], r.get("farm_label"), label_for(r))
               for r in rows
               if r.get("farm_label") not in ("FARM", "THIN", "SKIP")
               or not isinstance(r.get("net_per_hour"), (int, float))
               or r.get("farm_label") != label_for(r)
               or not r.get("farm_verdict", "").startswith(f"Verdict: {r.get('farm_label')} —")]
    from collections import Counter
    counts = Counter(r.get("farm_label") for r in rows)
    check("farm_labels", not bad_lab,
          f"FARM {counts.get('FARM', 0)} / THIN {counts.get('THIN', 0)} / SKIP {counts.get('SKIP', 0)}"
          + (f"; bad: {bad_lab[:3]}" if bad_lab else ""))

    # --- ledger (H5/H6 revision): 758 = 198 ranked + 416 live-token + 144 set-aside ---
    led = json.loads((OUT / "ledger.json").read_text())
    all_slugs = {p["slug"] for p in snap["protocols"]}
    led_ok = (len(led["ranked"]) == 198
              and len(led["live_token"]) == 416
              and len(led["set_aside"]) == 144
              and set(led["ranked"]) == {r["slug"] for r in rows}
              and set(led["live_token"]) | {x["slug"] for x in led["set_aside"]} | set(led["ranked"]) == all_slugs
              and not (set(led["live_token"]) & set(led["ranked"]))
              and not ({x["slug"] for x in led["set_aside"]} & set(led["ranked"]))
              and not (set(led["live_token"]) & {x["slug"] for x in led["set_aside"]}))
    check("ledger", led_ok,
          f"ranked {len(led['ranked'])} + live {len(led['live_token'])} + set-aside {len(led['set_aside'])} = "
          f"{len(led['ranked']) + len(led['live_token']) + len(led['set_aside'])} (accounted {snap['protocols'] and len(snap['protocols'])})")

    print(f"\n{len(passes)} passed, {len(fails)} failed")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
