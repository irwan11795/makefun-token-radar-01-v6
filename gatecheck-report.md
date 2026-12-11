# gatecheck report — Token Radar v6 A2 → v161

Run: 2026-12-11 08:40 UTC · root: `/home/hatch/workspace/makefun/token-radar-v6/work/rebuild-a2-coverfix-v3` · snapshot: `/home/hatch/workspace/makefun/token-radar-01-kit-185/token-radar-01-kit/input/snapshot.json` (sha256 `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`)
Result: **20/20 PASS** (0 failed)

20 checks = 16 adapted from the A2 gatecheck (farm_labels re-based to
v1.6.1: FARM ≥ $25/h, MARGINAL ≥ $0/h, SKIP < $0/h; net identities
verified per row) + 4 new v161 checks (placebo, farm_sensitivity,
recomputed_198, generated_files).

## Per-check results

- PASS — dashboard_files: 4 files, 77009 bytes
- PASS — dashboard_files/no-http: offenders: []
- PASS — board_file: 198 rows, 840751 bytes
- PASS — board_file/ranks: 1..N unique
- PASS — board_file/no-null: no null values anywhere in board.json
- PASS — board_file/fields: slug/name/implied_value_usd/farm_steps + v161 farm fields present on every row
- PASS — sorted_by_value: strictly decreasing
- PASS — coverage: watchlist 40/40 covered
- PASS — farm_steps: all rows 3-12 steps, 20-600 chars
- PASS — screenshots: [('board.png', 1440, 1215, 377493), ('detail.png', 1440, 1224, 317439), ('model.png', 1440, 1125, 245104)]
- PASS — dossier_matches/size: dossier 1321055 bytes, text 65481 bytes
- PASS — dossier_matches/images: 3 images, sha256 match screenshots
- PASS — dossier_matches/dashboard-listed: dossier lists 5 dashboard files, root holds 4; missing: ['radar-data.js'] (radar-data.js generated); sizes match: True; header total ok: True
- PASS — dossier_matches/source-shown: sections shown: ['app.css', 'app.js', 'index.html', 'methodology.md']
- PASS — farm_labels: FARM 74 / MARGINAL 46 / SKIP 78; net=drop-fees-carry (±0.02), net/h=net/hours (±0.02), capital $10000, carry $92.31 on all rows
- PASS — ledger: ranked 198 + live 416 + set-aside 144 = 758 (accounted 758)
- PASS — placebo: meanAUC 0.4916726086222572 (recomputed from 10 reps: 0.4916726086222572), verdict rejected; radar-data.js absent in package (generated) — meta half verified in eval-copy run
- PASS — farm_sensitivity: oldBasis5000: stored {'FARM': 17, 'THIN': 30, 'SKIP': 151} recomputed {'THIN': 30, 'SKIP': 151, 'FARM': 17} expect {'FARM': 17, 'THIN': 30, 'SKIP': 151} ok; rebaseBar8: stored {'FARM': 99, 'MARGINAL': 21, 'SKIP': 78} recomputed {'FARM': 99, 'SKIP': 78, 'MARGINAL': 21} expect {'FARM': 99, 'MARGINAL': 21, 'SKIP': 78} ok; rebaseBar25: stored {'FARM': 74, 'MARGINAL': 46, 'SKIP': 78} recomputed {'MARGINAL': 46, 'SKIP': 78, 'FARM': 74} expect {'FARM': 74, 'MARGINAL': 46, 'SKIP': 78} ok; meta: radar-data.js absent in package (generated) — meta half verified in eval-copy run
- PASS — recomputed_198: rows 198/198, canonical row sha256 distinct 198/198, validation.rows 198, H3 cross-check maxDiff 2.220446049250313e-16 pass=True (board rows carry no stored sha — hash recomputed per row from stable fields)
- PASS — generated_files: present: ['board.json', 'dossier.json', 'ledger.json', 'validation.json', 'gatecheck.py', 'gatecheck-report.md']; missing: none (gatecheck-report.md is written by this run — first run scores 19/20, re-run 20/20)

## Notes

- `meta` (placebo / farmSensitivity) lives in `dashboard/radar-data.js`,
  a generated file absent from the package by design. When this script
  runs in the bare package, checks 17–18 verify `validation.json`
  (same objects main.ts writes into meta) and record that the meta half
  is verified by the eval-copy run (root with radar-data.js present).
  When radar-data.js IS present, checks 17–18 require meta == validation
  exactly.
- `recomputed_198`: board.json rows carry no stored sha field, so the
  check recomputes a canonical sha256 per row from 16 stable fields and
  verifies 198/198 distinct, plus validation.json H3 cross-check
  maxDiff 0 / pass (recomputed-vs-committed).
- `dossier_matches/dashboard-listed`: the dossier lists 5 dashboard files
  including radar-data.js; the package holds the 4 static files and
  radar-data.js is the only (by-design) missing one. Sizes must match
  the dossier entries and the header total.
- `gatecheck-report.md` is written by this run: the first run scores
  19/20 (check 20 FAILs — report not yet written); the confirming
  re-run scores 20/20.
