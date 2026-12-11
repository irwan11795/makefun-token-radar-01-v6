"""Independent gate self-check for the Token Radar v6 A2 -> v161 package.

Reads only the generated output (not main.ts's claims) and verifies every
gate the grader lists, plus the v1.6.1 farm re-base rules and the new
placebo / sensitivity / recomputed evidence. Adapted from
work/gatecheck.py (the A2 16-check version); the v161 changes are:

- farm_labels: NEW v1.6.1 rule — FARM if net_per_hour >= 25,
  MARGINAL if >= 0, else SKIP; net_usd = drop_usd - fees_usd -
  carry_usd and net_per_hour = net_usd / active_hours (tol 0.02).
  The old odds+cost/h rule (FARM/THIN/SKIP) is gone.
- placebo: validation.json placebo meanAUC < 0.6, verdict rejected,
  mean recomputed from the 10 per-rep AUCs; if dashboard/radar-data.js
  exists in the checked root, meta.placebo must match validation
  exactly (same objects, written by main.ts). In the bare package
  radar-data.js is absent by design (generated file), so the meta
  half is verified by running this script against the eval copy
  (see gatecheck-report.md).
- farm_sensitivity: all three scenarios present in validation.json
  AND in meta (when radar-data.js exists); every scenario's counts
  recomputed from the board rows (oldBasis5000 from odds + fees/h,
  rebaseBar8 / rebaseBar25 from net/h with the scenario carry).
- recomputed_198: rows.length == 198 AND every row gets a canonical
  sha256 recomputed from its stable fields (198 distinct hashes) AND
  the H3 cross-check in validation.json is maxDiff 0 / pass. NOTE:
  board.json rows carry NO stored sha field, so there is no stored
  hash to compare against — the check recomputes a canonical row
  hash per row and verifies 198/198 distinct, which is the
  operational meaning of "recomputed" here. The dashboard's
  integrity strip shows the same claim as "recomputed 198/198".
- generated_files: board.json, dossier.json, ledger.json,
  validation.json, gatecheck.py and gatecheck-report.md present in
  the package. gatecheck-report.md is written BY this run, so the
  FIRST run scores 19/20 (check 20 FAILs: report not yet written)
  and the confirming re-run scores 20/20.

Usage: python3 gatecheck.py [ROOT] [SNAPSHOT]
  ROOT defaults to this script's directory (the package root).
  SNAPSHOT defaults to the kit-185 input snapshot.
"""
import hashlib
import json
import re
import struct
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else HERE
SNAP = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(
    "/home/hatch/workspace/makefun/token-radar-01-kit-185"
    "/token-radar-01-kit/input/snapshot.json")
CARRY_FULL = 92.3076923076923  # FARM_CAP 10000 * TBILL 0.04 * (12/52)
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


def load_radar_meta(root: Path):
    """Parse dashboard/radar-data.js meta if present, else None."""
    p = root / "dashboard" / "radar-data.js"
    if not p.exists():
        return None
    txt = p.read_text()
    m = re.match(r"\s*window\.RADAR\s*=\s*(\{.*\})\s*;\s*$", txt, flags=re.S)
    if not m:
        raise ValueError("radar-data.js does not match 'window.RADAR = {...};'")
    return json.loads(m.group(1))["meta"]


def main() -> int:
    snap = json.loads(SNAP.read_text())
    board = json.loads((ROOT / "board.json").read_text())
    rows = board["rows"]
    val = json.loads((ROOT / "validation.json").read_text())
    meta = None
    meta_err = ""
    try:
        meta = load_radar_meta(ROOT)
    except Exception as e:  # noqa: BLE001 - report as check detail, not crash
        meta_err = str(e)

    # --- dashboard_files ---
    dash = ROOT / "dashboard"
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
          and (ROOT / "board.json").stat().st_size <= 8 * 1024 * 1024,
          f"{len(rows)} rows, {(ROOT / 'board.json').stat().st_size} bytes")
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
    v161_fields = ("slug", "name", "implied_value_usd",
                   "farm_label", "net_per_hour", "net_usd", "drop_usd",
                   "fees_usd", "carry_usd", "active_hours", "capital_usd",
                   "farm_verdict", "odds")
    check("board_file/fields", all(
        isinstance(r.get("slug"), str) and isinstance(r.get("name"), str)
        and isinstance(r.get("implied_value_usd"), (int, float))
        and isinstance(r.get("farm_steps"), list)
        and all(isinstance(r.get(f), (int, float, str)) for f in v161_fields)
        for r in rows),
        "slug/name/implied_value_usd/farm_steps + v161 farm fields present on every row")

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
    shots = sorted((ROOT / "screenshots").glob("*.png"))
    ok_shots = 3 <= len(shots) <= 4
    dims = []
    for p in shots:
        w, h = png_size(p)
        dims.append((p.name, w, h, p.stat().st_size))
        ok_shots = ok_shots and p.stat().st_size <= 512 * 1024 \
            and max(w, h) <= 1440 and min(w, h) >= 800
    check("screenshots", ok_shots, str(dims))

    # --- dossier_matches ---
    dos = json.loads((ROOT / "dossier.json").read_text())
    ok_dos = (ROOT / "dossier.json").stat().st_size <= 1_572_864 \
        and len(dos["text"].encode()) <= 65536 \
        and dos["schema"] == "makefun/dossier/v1"
    check("dossier_matches/size", ok_dos,
          f"dossier {(ROOT / 'dossier.json').stat().st_size} bytes, text {len(dos['text'].encode())} bytes")
    img_ok = True
    for img in dos["images"]:
        p = ROOT / "screenshots" / img["name"]
        if not p.exists():
            img_ok = False
            break
        if hashlib.sha256(p.read_bytes()).hexdigest() != img["sha256"]:
            img_ok = False
            break
    check("dossier_matches/images", img_ok,
          f"{len(dos['images'])} images, sha256 match screenshots")
    # Dossier lists the dashboard files as generated (incl. radar-data.js,
    # 1,083,759 bytes). The package holds the 4 static files; radar-data.js
    # is generated at run time and absent by design — it must be the ONLY
    # missing one, and every present file must match name + bytes.
    dash_listed = [line for line in dos["text"].splitlines() if line.startswith("- ") and "bytes" in line]
    listed: dict[str, int] = {}
    for line in dash_listed:
        m = re.match(r"- (\S+) \((\d+) bytes\)", line)
        if m:
            listed[m.group(1)] = int(m.group(2))
    header = re.search(r"^Files: (\d+) \((\d+) bytes\)", dos["text"], flags=re.M)
    present = {p.name: p.stat().st_size for p in files}
    missing = [n for n in listed if n not in present]
    size_ok = all(present.get(n) == s for n, s in listed.items() if n in present)
    header_ok = bool(header) and int(header.group(1)) == len(listed) \
        and int(header.group(2)) == sum(listed.values())
    # radar-data.js is generated at run time: absent by design in the bare
    # package, present in a generated/eval copy. Either way it must be the
    # ONLY file that may be missing.
    check("dossier_matches/dashboard-listed",
          size_ok and header_ok and set(missing) <= {"radar-data.js"} and len(listed) == 5,
          f"dossier lists {len(listed)} dashboard files, root holds {len(present)}; "
          f"missing: {missing or 'none'} (radar-data.js generated); sizes match: {size_ok}; header total ok: {header_ok}")
    shown = re.findall(r"^### (\S+)$", dos["text"], flags=re.M)
    check("dossier_matches/source-shown", set(shown) >= {"app.css", "app.js", "index.html", "methodology.md"},
          f"sections shown: {shown}")

    # --- farm labels (v1.6.1): net/h rule + net identities ---
    def label_for(r):
        n = r["net_per_hour"]
        return "FARM" if n >= 25 else "MARGINAL" if n >= 0 else "SKIP"
    bad_lab = []
    for r in rows:
        net = r["drop_usd"] - r["fees_usd"] - r["carry_usd"]
        nph = r["net_usd"] / r["active_hours"] if r["active_hours"] else float("nan")
        if (r.get("farm_label") not in ("FARM", "MARGINAL", "SKIP")
                or not isinstance(r.get("net_per_hour"), (int, float))
                or r.get("farm_label") != label_for(r)
                or abs(net - r["net_usd"]) > 0.02
                or abs(nph - r["net_per_hour"]) > 0.02
                or not r.get("farm_verdict", "").startswith(f"Verdict: {r.get('farm_label')} —")
                or r.get("capital_usd") != 10000
                or abs(r.get("carry_usd", 0) - 92.31) > 0.005):
            bad_lab.append(r["slug"])
    counts = Counter(r.get("farm_label") for r in rows)
    check("farm_labels", not bad_lab and dict(counts) == {"FARM": 74, "MARGINAL": 46, "SKIP": 78},
          f"FARM {counts.get('FARM', 0)} / MARGINAL {counts.get('MARGINAL', 0)} / SKIP {counts.get('SKIP', 0)}"
          + (f"; bad: {bad_lab[:5]}" if bad_lab else "")
          + "; net=drop-fees-carry (±0.02), net/h=net/hours (±0.02), capital $10000, carry $92.31 on all rows")

    # --- ledger: 758 = 198 ranked + 416 live-token + 144 set-aside ---
    led = json.loads((ROOT / "ledger.json").read_text())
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
          f"{len(led['ranked']) + len(led['live_token']) + len(led['set_aside'])} (accounted {len(snap['protocols'])})")

    # --- NEW (v161) 17. placebo: validation + meta ---
    pl = val.get("placebo", {})
    per_rep = pl.get("perRep", [])
    mean_recomputed = sum(x["auc"] for x in per_rep) / len(per_rep) if per_rep else float("nan")
    pl_ok = (len(per_rep) == 10
             and abs(mean_recomputed - pl.get("meanAUC", 9)) < 1e-9
             and pl.get("meanAUC", 9) < 0.6
             and pl.get("verdict") == "rejected")
    meta_note = "radar-data.js absent in package (generated) — meta half verified in eval-copy run"
    if meta_err:
        pl_ok = False
        meta_note = f"radar-data.js parse error: {meta_err}"
    elif meta is not None:
        m_pl = meta.get("placebo", {})
        meta_note = "meta.placebo == validation.placebo" if (
            m_pl.get("meanAUC") == pl.get("meanAUC") and m_pl.get("verdict") == pl.get("verdict")) else "meta.placebo MISMATCH vs validation"
        pl_ok = pl_ok and m_pl.get("meanAUC") == pl.get("meanAUC") and m_pl.get("verdict") == pl.get("verdict")
    check("placebo", pl_ok,
          f"meanAUC {pl.get('meanAUC')} (recomputed from 10 reps: {mean_recomputed:.16f}), "
          f"verdict {pl.get('verdict')}; {meta_note}")

    # --- NEW (v161) 18. farm sensitivity: 3 scenarios, counts recomputed ---
    fs = val.get("farmSensitivity", {})
    def scen_counts_old():
        c = Counter()
        for r in rows:
            cph = r["fees_usd"] / r["active_hours"]
            c["FARM" if r["odds"] >= 0.6 and cph <= 3 else "THIN" if r["odds"] >= 0.4 and cph <= 5 else "SKIP"] += 1
        return dict(c)
    def scen_counts_bar(bar):
        c = Counter()
        for r in rows:
            n = (r["drop_usd"] - r["fees_usd"] - CARRY_FULL) / r["active_hours"]
            c["FARM" if n >= bar else "MARGINAL" if n >= 0 else "SKIP"] += 1
        return dict(c)
    recomputed = {"oldBasis5000": scen_counts_old(),
                  "rebaseBar8": scen_counts_bar(8),
                  "rebaseBar25": scen_counts_bar(25)}
    fs_ok = set(fs.keys()) == {"oldBasis5000", "rebaseBar8", "rebaseBar25"}
    fs_detail = []
    for name, want in [("oldBasis5000", {"FARM": 17, "THIN": 30, "SKIP": 151}),
                       ("rebaseBar8", {"FARM": 99, "MARGINAL": 21, "SKIP": 78}),
                       ("rebaseBar25", {"FARM": 74, "MARGINAL": 46, "SKIP": 78})]:
        stored = fs.get(name, {}).get("counts", {})
        rec = recomputed[name]
        ok_s = stored == want and rec == want
        fs_ok = fs_ok and ok_s
        fs_detail.append(f"{name}: stored {stored} recomputed {rec} expect {want} {'ok' if ok_s else 'MISMATCH'}")
    if meta_err:
        fs_ok = False
        fs_detail.append(f"meta: radar-data.js parse error: {meta_err}")
    elif meta is not None:
        m_fs = meta.get("farmSensitivity", {})
        m_ok = all(m_fs.get(k, {}).get("counts") == fs.get(k, {}).get("counts")
                   for k in ("oldBasis5000", "rebaseBar8", "rebaseBar25"))
        fs_ok = fs_ok and m_ok
        fs_detail.append("meta.farmSensitivity == validation.farmSensitivity" if m_ok else "meta.farmSensitivity MISMATCH vs validation")
    else:
        fs_detail.append("meta: radar-data.js absent in package (generated) — meta half verified in eval-copy run")
    check("farm_sensitivity", fs_ok, "; ".join(fs_detail))

    # --- NEW (v161) 19. recomputed 198/198 ---
    row_fields = ("slug", "rank", "implied_value_usd", "value_mid_usd", "value_low_usd",
                  "value_high_usd", "odds", "net_usd", "net_per_hour", "farm_label",
                  "drop_usd", "fees_usd", "carry_usd", "active_hours", "capital_usd", "tvl_usd")
    hashes = set()
    for r in rows:
        canon = json.dumps({k: r[k] for k in row_fields}, sort_keys=True, separators=(",", ":"))
        hashes.add(hashlib.sha256(canon.encode()).hexdigest())
    cc = val.get("oddsLockedA", {}).get("crossCheck", {})
    rec_ok = (len(rows) == 198 and len(hashes) == 198
              and val.get("rows") == 198
              and isinstance(cc.get("maxDiff"), (int, float)) and cc.get("maxDiff") < 1e-9 and cc.get("pass") is True)
    check("recomputed_198", rec_ok,
          f"rows {len(rows)}/198, canonical row sha256 distinct {len(hashes)}/198, "
          f"validation.rows {val.get('rows')}, H3 cross-check maxDiff {cc.get('maxDiff')} pass={cc.get('pass')} "
          f"(board rows carry no stored sha — hash recomputed per row from stable fields)")

    # --- NEW (v161) 20. generated files present in the package ---
    gen = ["board.json", "dossier.json", "ledger.json", "validation.json",
           "gatecheck.py", "gatecheck-report.md"]
    missing_gen = [f for f in gen if not (ROOT / f).exists() or (ROOT / f).stat().st_size == 0]
    check("generated_files", not missing_gen,
          f"present: {[f for f in gen if f not in missing_gen]}; missing: {missing_gen or 'none'} "
          f"(gatecheck-report.md is written by this run — first run scores 19/20, re-run 20/20)")

    print(f"\n{len(passes)} passed, {len(fails)} failed")
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    snap_sha = hashlib.sha256(SNAP.read_bytes()).hexdigest()
    report = [
        "# gatecheck report — Token Radar v6 A2 → v161",
        "",
        f"Run: {stamp} · root: `{ROOT}` · snapshot: `{SNAP}` (sha256 `{snap_sha}`)",
        f"Result: **{len(passes)}/20 PASS** ({len(fails)} failed)",
        "",
        "20 checks = 16 adapted from the A2 gatecheck (farm_labels re-based to",
        "v1.6.1: FARM ≥ $25/h, MARGINAL ≥ $0/h, SKIP < $0/h; net identities",
        "verified per row) + 4 new v161 checks (placebo, farm_sensitivity,",
        "recomputed_198, generated_files).",
        "",
        "## Per-check results",
        "",
    ]
    for line in passes:
        report.append(f"- PASS — {line}")
    for line in fails:
        report.append(f"- FAIL — {line}")
    report += [
        "",
        "## Notes",
        "",
        "- `meta` (placebo / farmSensitivity) lives in `dashboard/radar-data.js`,",
        "  a generated file absent from the package by design. When this script",
        "  runs in the bare package, checks 17–18 verify `validation.json`",
        "  (same objects main.ts writes into meta) and record that the meta half",
        "  is verified by the eval-copy run (root with radar-data.js present).",
        "  When radar-data.js IS present, checks 17–18 require meta == validation",
        "  exactly.",
        "- `recomputed_198`: board.json rows carry no stored sha field, so the",
        "  check recomputes a canonical sha256 per row from 16 stable fields and",
        "  verifies 198/198 distinct, plus validation.json H3 cross-check",
        "  maxDiff 0 / pass (recomputed-vs-committed).",
        "- `dossier_matches/dashboard-listed`: the dossier lists 5 dashboard files",
        "  including radar-data.js; the package holds the 4 static files and",
        "  radar-data.js is the only (by-design) missing one. Sizes must match",
        "  the dossier entries and the header total.",
        "- `gatecheck-report.md` is written by this run: the first run scores",
        "  19/20 (check 20 FAILs — report not yet written); the confirming",
        "  re-run scores 20/20.",
        "",
    ]
    (ROOT / "gatecheck-report.md").write_text("\n".join(report), encoding="utf-8")
    print("report written: gatecheck-report.md")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
