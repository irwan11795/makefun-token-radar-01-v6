# Self-check — reproducible gate evidence (H5)

This log is the output of the independent gate self-check on the
package as built. It reads only the generated output (never main.ts's
claims) and verifies every gate the grader lists, plus the two
revision checks (farm labels, ledger). Reproduce it with:

```sh
node main.ts --input <snapshot.json> --output /tmp/trv7-out
python3 work/gatecheck.py /tmp/trv7-out <snapshot.json>
```

`work/gatecheck.py` is in this repo. The snapshot is the kit's sealed
`input/snapshot.json` (as_of 2026-11-14, 758 protocols).

```
PASS  dashboard_files  5 files, 896859 bytes
PASS  dashboard_files/no-http  offenders: []
PASS  board_file  198 rows, 650916 bytes
PASS  board_file/ranks  1..N unique
PASS  board_file/no-null  no null values anywhere in board.json
PASS  board_file/fields  slug/name/implied_value_usd/farm_steps present on every row
PASS  sorted_by_value  strictly decreasing
PASS  coverage  watchlist 40/40 covered
PASS  farm_steps  all rows 3-12 steps, 20-600 chars
PASS  screenshots  [('board.png', 1440, 900, 164925), ('detail.png', 1440, 900, 202824), ('filtered.png', 1440, 900, 205688)]
PASS  dossier_matches/size  dossier 834577 bytes, text 65356 bytes
PASS  dossier_matches/images  3 images, sha256 match screenshots
PASS  dossier_matches/dashboard-listed  dossier lists 5 dashboard files, dir holds 5
PASS  dossier_matches/source-shown  sections shown: ['app.css', 'app.js', 'index.html', 'methodology.md', 'radar-data.js']
PASS  farm_labels  FARM 19 / THIN 51 / SKIP 128
PASS  ledger  ranked 198 + live 416 + set-aside 144 = 758 (accounted 758)

16 passed, 0 failed
```

Two runs of `main.ts` into fresh directories are byte-identical
(including board.json, dossier.json, ledger.json). The walk-forward
test is computed inside main.ts (see `oddsWalkForward`) and reported
in the dossier meta: blind two-split AUC 0.769 / 0.795, Brier 0.193 /
0.186 (in the winner target band); walk-forward rolling-origin mean
AUC 0.687, pooled 0.746 — below target, reported honestly in
`dashboard/methodology.md` (see the "Launch odds" section). The
walk-forward bar needs a team decision; it is a known gap, not a
hidden one.

## Redesign round (r2, 10 December 2026 ~01:45 WIB) — cover density

The dashboard cover was redesigned for density (see SUMMARY.md):
compact 2-line rows (11 rows visible in frame 1, was ~5), 6 stat
cards, term-level held-out tables on the cover (value terms + odds
terms + range honesty), a ledger + integrity strip, farm filter
pills, and a per-row Net-of-fees column with live plan-cap /
drop-share controls (default $1,000 plan × 10% drop share; Net =
implied × cap / TVL × share − gas − $5 slippage). The model, board
and rank order are unchanged (blind odds 0.769/0.795, walk-forward
0.687/0.746, FARM 19 / THIN 51 / SKIP 128, ledger 198+416+144=758).
Reproduce with the same commands; the current output is:

```
PASS  dashboard_files  5 files, 926915 bytes
PASS  dashboard_files/no-http  offenders: []
PASS  board_file  198 rows, 663640 bytes
PASS  board_file/ranks  1..N unique
PASS  board_file/no-null  no null values anywhere in board.json
PASS  board_file/fields  slug/name/implied_value_usd/farm_steps present on every row
PASS  sorted_by_value  strictly decreasing
PASS  coverage  watchlist 40/40 covered
PASS  farm_steps  all rows 3-12 steps, 20-600 chars
PASS  screenshots  [('board.png', 1440, 900, 289029), ('detail.png', 1440, 900, 268717), ('filtered.png', 1440, 900, 289189)]
PASS  dossier_matches/size  dossier 1198914 bytes, text 65529 bytes
PASS  dossier_matches/images  3 images, sha256 match screenshots
PASS  dossier_matches/dashboard-listed  dossier lists 5 dashboard files, dir holds 5
PASS  dossier_matches/source-shown  sections shown: ['app.css', 'app.js', 'index.html', 'methodology.md', 'radar-data.js']
PASS  farm_labels  FARM 19 / THIN 51 / SKIP 128
PASS  ledger  ranked 198 + live 416 + set-aside 144 = 758 (accounted 758)

16 passed, 0 failed
```

Dossier text is 65,529 bytes — under the 65,536 cap (buildDossier
truncates radar-data.js to fit, so it cannot exceed it). Two fresh
`main.ts` runs are byte-identical. Screenshots are 1440×900, each
≤512 KiB, zero console errors.

## kit-check (official kit, 10 December 2026 ~01:50 WIB)

`makefun check --kit <token-radar-01-kit-new> --repo . --worktree`
on this working tree. Raw output is in `kit-check.md`. Summary:
`competition_open` PASS, `snapshot` PASS, `license_osi` PASS,
`entrypoint` PASS; the only FAIL is `transcripts_present` (expected —
the recorded-session rebuild is LAST and has not been done yet).
4 passed, 1 failed, 15 skipped, 5 checked at submission.
Note: this kit copy is level 63 and the site is at level 181; the
check itself reports the gap. `competition_open` passes on this kit,
so the old-kit-artifact fail does not apply here, but the bundle
step will need the newer kit — the parent decides the download.
