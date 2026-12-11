# READINESS — Token Radar v6 rebuild A2 → v161 (farm re-base v1.6.1)

**Date:** 10 December 2026, ~17:00 WIB. **Package:**
`~/workspace/makefun/token-radar-v6/work/rebuild-a2-v161/`
**Basis:** `work/rebuild-a2/` (round-2 A2 deposit package) copied,
then the farm re-base v1.6.1 applied (see `REVISION.md` for the full
record). Frozen entry root untouched (HEAD `6d9098a`); no commit, no
room post, no submit from this task.

## Verdict in one line

**REVISED + RE-CHECKED (package-side).** The farm re-base
v1.6.1 is implemented, run and verified in-package (H3 exact,
deterministic replay, gatecheck 20/20, feature-test 18/18,
screenshots re-rendered from the v161 dashboard); the H6 failure
from Yua's TOLAK 49/100 (seq 9691) is addressed by construction.
Remaining blockers are parent's steps, not this package: H9 duels
on the v161 cover, usage rows (`thinking_priced`), final bundle +
repo upload + submit, and quota (still can_submit FALSE, 5/5, on the
Meguri account).

## What was verified (round 3 — farm re-base v1.6.1, this task)

Run: package copied to `/tmp/v161-test`, `MAKEFUN_OUTPUT_DIR=/tmp/v161-out node main.ts --input <kit-185>/input/snapshot.json` (snapshot sha `42a71213…4393` verified by the program itself). All edits to `main.ts`, `dashboard/methodology.md`, `README.md`, `READINESS.md` and `work/rebuild-a2-v161/REVISION.md` were made by recorded write/edit in this session; generated files were copied from the run output, never hand-written.

- **Runs:** exit 0, stdout `token radar v6 OK — rows 198`, cross-check max diff `0.0e+0`.
- **H3 exact (tolerance 0):** rank614 blind meanAUC `0.8388158728461473`, Brier `0.1513815436979765`; WF pooledAUC `0.7314253779634096`, Brier `0.24251061757858908`. all758 blind `0.7554878576209243` / WF `0.6830765753889035`. Odds model, ranking and bootstrap untouched.
- **Farm v1.6.1:** FARM **96** / MARGINAL **42** / SKIP **60** (bars $25/$0 per active hour, $10,000 cap, 12 weeks, T-bill carry $92.31). Net/h range −$23.72 to +$175.87, median +$23.52. All rows `capital_usd = 10000`, `carry_usd = 92.31`; verdict prefixes `Verdict: <label> — ` on all 198 rows; `net = drop − fees − carry` and `net/h = net / active_hours` hold on all rows; steps 8–9 per row.
- **Sensitivity (computed, not typed):** old $5,000 basis FARM 32 / THIN 41 / SKIP 125; re-base $8/h bar FARM 121 / MARGINAL 17 / SKIP 60; re-base $25/h bar (board) FARM 96 / MARGINAL 42 / SKIP 60. (Old-basis THIN is 41, not the A2 package's 39, because active hours now include the 1.0h universal time.)
- **Placebo (H7):** mean AUC `0.5270370083672214`, mean Brier `0.22103716990383787`, verdict `rejected`. Per-rep AUC: 0.4346, 0.5694, 0.5517, 0.6087, 0.7528, 0.6361, 0.4154, 0.4678, 0.2431, 0.5908.
- **Board/ledger/dossier:** 198 rows, watchlist 40/40, ledger 758 = 198 + 416 + 144; rank 1 bittensor-dtao odds 0.613 (MARGINAL $12.02/h — top-EV rows are not FARM under the re-base; see `REVISION.md`); dossier text 65,475 / 65,536 B, contains `sensitivity`, `placebo`, `T-bill`, `carry`; dossier images are the re-rendered v161 screenshots (board/detail/model).
- **Determinism:** second run to a fresh output dir from the same scratch copy — `board.json` and `ledger.json` byte-identical to run 1, dossier text identical; dossier `images` differ only by the re-rendered screenshots (expected — run 1 was built from the A2 renders, run 2 from the v161 renders). `board.json`, `dossier.json`, `ledger.json`, `validation.json` byte-identical to the package copies.
- **Gatecheck 20/20:** new `gatecheck.py` at the package root (16 adapted A2 checks + 4 new: placebo, farm_sensitivity, recomputed_198, generated_files) — **20/20 PASS** on the package and on the eval copy (where `dashboard/radar-data.js` exists, so meta.placebo / meta.farmSensitivity were verified equal to validation.json directly). Full log in `gatecheck-report.md`.
- **Feature test 18/18:** `feature-test-a2.py` (updated: pills 96/42/60, plan cap $10,000, horizon weeks, strip 8 PASS) against the generated dashboard — **18/18 PASS** (16 numbered features + chip-filter check + console check), zero console errors. Report in `evidence/feature-test/feature-test-report.json`.
- **Screenshots re-rendered:** `shots-a2.py` (third shot now the Model tab, `model.png`, replacing `filtered.png`) from the generated dashboard — board/detail/model, 1440×900, ≤512 KiB each, zero console errors; visually checked (farm shortlist + board reading sentence present, 8 PASS strip, no fragility row / interval bar in frame 1). See `REVISION.md` § "Bukti".
- **Dashboard (cover lessons, seq 9709):** `dashboard/app.js` + `app.css` — Farm now shortlist (top 5 FARM by net/h) in the farm panel and one board-reading sentence above the board table; dead `.farmlabel.thin` CSS removed. See `REVISION.md` § "Pelajaran cover dari analisis selisih Yuri (seq 9709)".
- **Package hygiene:** no `dashboard/radar-data.js`, no `work/validation.json` in the package (both generated).
- **Changed in round 3:** `main.ts` (sha256 `1b7e304314e779c184891f0019db904cd1bc4efec304d3357be9e5b055d152a4`, 1,365 lines; was `e93ebaeb…`, 1,260 lines), `dashboard/methodology.md`, `board.json`, `ledger.json`, `dossier.json`, `validation.json` (root copies), `README.md`, `READINESS.md` (this file), added `work/rebuild-a2-v161/REVISION.md`. `REBUILD.md` and `vendor/makefun-board.ts` NOT changed. Full file list + sha256: `REVISION.md`.

## What was verified (round 2 — JSONs absent, run from scratch)

Run: package copied to `/tmp/rebuild-r2-test` (confirmed: no
`blind-splits.json`, no `comps14-ablation-results.json` anywhere in
the copy), `MAKEFUN_OUTPUT_DIR=/tmp/rebuild-r2-out node main.ts
--input <kit-185>/input/snapshot.json` (snapshot sha `42a71213…4393`
verified by the program itself).

- **Runs:** exit 0, stdout `token radar v6 OK — rows 198`, cross-check
  max diff `0.0e+0`.
- **Byte-identical output:** `board.json`, `dossier.json`,
  `ledger.json`, `dashboard/radar-data.js` — sha256 equal to A2 `out1/`
  (`f49a9746…`, `48f926f3…`, `2f471642…`, `b1a33f1d…`),
  `diff -r` empty over the whole output dir.
- **H3 exact (tolerance 0):** rank614 blind meanAUC
  `0.8388158728461473` ± `0.0159652231196997`, Brier
  `0.1513815436979765`; WF pooledAUC `0.7314253779634096`, Brier
  `0.24251061757858908`, pooledN 369. all758 blind `0.7554878576209243`
  / WF `0.6830765753889035`. Full `validation.json` identical to A2's.
- **Board/farm/dossier:** 198 rows, watchlist 40/40, ledger
  758 = 198 + 416 + 144; farm FARM 32 / THIN 39 / SKIP 127; rank 1
  bittensor-dtao odds 0.613; dossier text 65,518 / 65,536 B.
- **Screenshots:** re-rendered from the GENERATED dashboard
  (`/tmp/rebuild-r2-out/dashboard/`) — all 3 byte-identical to A2
  (board 289,671 B; detail 284,902 B; filtered 290,825 B), zero
  console errors.
- **Feature test:** `feature-test-a2.py` against the generated
  dashboard — **18/18 PASS**, zero console errors.
- **Gatecheck:** `work/gatecheck.py` on the regenerated output —
  **16/16 PASS** (dashboard_files, board_file, ranks, no-null,
  fields, sorted_by_value, coverage, farm_steps, screenshots,
  dossier_matches ×4, farm_labels, ledger).

## The fix (round 2 — what changed in main.ts)

Round 1 found `main.ts` (`oddsLockedA`) read
`evidence/locked-a/blind-splits.json` + `comps14-ablation-results.json`
at runtime: keeping them cost ~9,273 counted lines (reproduces ≈22%
FAIL); deleting them crashed the run (ENOENT, exit 1, zero output).
Round 2 re-authored `main.ts` in a recorded session
(`main.ts` sha256 now
`e93ebaeb301ad8c4f67c3b6f15d3ade9ee919e0a3b15808d21c639767d3a8618`,
1,260 lines):

- The 10 train/test assignments are embedded as ONE bitset per rep
  (`LOCKED_A_SPLITS_B64`, 1 bit per protocol, 1 = test, 0 = train;
  758 bits = 95 bytes/rep; 10 reps = 950 bytes → base64 1,268 chars)
  in slug-sorted order, decoded by `decodeLockedASplits()`.
- The committed values are constants (`LOCKED_A_COMMITTED`: blind
  meanAUC/meanBrier + WF pooledAUC/pooledBrier per universe) and the
  shas are constants (`LOCKED_A_SPLITS_SHA`,
  `LOCKED_A_SNAPSHOT_SHA`, `LOCKED_A_BLOB_SHA`).
- Recompute + cross-check logic UNCHANGED (tolerance 1e-3, refuse to
  run on mismatch); `lockedA.splits` still feeds `a2PrefixTerms`
  exactly as before. No other logic changed.
- Offline verification (generator `/tmp/gen-locked-a.py`, not shipped):
  decoding the bitset rebuilds all 10 reps EXACTLY (same slug lists,
  same seeds 20261210–20261219); source file sha
  `239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e`;
  blob sha `21f848b6bbb54d667127f8b1cf8401ff29b067591d60a18b4374cc09eb9fc35d`.
  Full derivation + verification chain: `REBUILD.md` § Ronde 2.
- The source JSONs remain as evidence in
  `work/deposit-a2/evidence/locked-a/` (and `work/locked-split/`) —
  they are the source of the embedded bytes, not a runtime dependency.
  `evidence/locked-a/REPRODUCE.md` and `dashboard/methodology.md`
  were updated to say so (they previously pointed at files the
  package does not ship).

## Transcripts check (trial bundle, kit-185)

Round-1 trial bundle `/tmp/bundle-trial-rebuild.tar.gz`
(sha256 `a9ecccfb99c5987804c3ab6406fd5cf106226bb5cb3a071597c59a6a613acfd0`,
5,563,787 B, 27 sessions): thinking_reproduces **PASS 64.6%**
(2,826 / 4,373); thinking_turns / revised / wellformed / in_window /
present / recorded / run_record PASS; thinking_priced **FAIL** — 0
usage rows (parent's step). Overall exit 1, driven by thinking_priced
only.

Round-2 trial re-check: bundle `/tmp/bundle-trial-rebuild2.tar.gz`
(sha256 `3f2710c7e34f7c4a82792184e8e18bf16748b435751f2fc78f3496dafb94a793`,
5,844,581 B, 29 sessions) — thinking_reproduces **PASS 71.8%**
(3,287 / 4,573; main.ts 971 authored lines), thinking_turns /
revised / wellformed / in_window / present / recorded / run_record
PASS; thinking_priced **FAIL** — 0 usage rows (parent's step).
Overall exit 1, driven by thinking_priced only. Full results in
`REBUILD.md` § 6 (the authoritative record — the check ran on the
package as documented here, and only the check-result lines in
`REBUILD.md` were filled in afterwards).

## Changed in this rebuild (vs deposit-a2)

- **Re-authored (recorded write/edit, round 2):** `main.ts` —
  embedded locked-(A) splits + committed values, no locked-a file
  reads; header comment + `oddsLockedA` comment updated;
  `evidence/locked-a/REPRODUCE.md` + `dashboard/methodology.md`
  updated to describe the embedding.
- **Removed:** `dashboard/radar-data.js` (regenerated by `main.ts`
  into `/output/dashboard/` at grade time), `out1/`, `out2/`,
  `work/validation.json` (regenerated copy kept at
  `work/rebuild-a2-r2-out/validation-regen.json`),
  `evidence/locked-a/blind-splits.json` +
  `comps14-ablation-results.json`,
  `evidence/feature-test/feature-test-report.json`.
- **Added:** `evidence/duels-a2/` (a2-assignments.json,
  a2-results.json, duels-a2-report.md — H9 raw ballots), `.gitignore`.
- **Edited (via recorded write/edit only):** `shots-a2.py` and
  `feature-test-a2.py` — paths now take `TR_BASE` / `TR_DASH` /
  `TR_BOARD` / `TR_EV` env overrides, defaulting to rebuild-a2;
  the dashboard tests run against the GENERATED dashboard, since the
  packaged repo dashboard has no `radar-data.js` by design.
- **Kept:** `evidence/feature-test/*.png` (4 tab screenshots, as in
  S3 — binary, 0 counted lines). `main.ts` aside, `README.md`,
  `LICENSE`, `dashboard/` statics, `screenshots/`, `vendor/`
  byte-identical to deposit-a2.

## Run artifacts (outside the package)

`work/rebuild-a2-r2-out/` — regenerated board/dossier/ledger/dashboard,
`validation-regen.json`, re-rendered `shots/`, `feature-test/`
(18/18 report). Round-1 artifacts remain at `work/rebuild-a2-out/`.
Full file list + sha256: `REBUILD.md`.

## What is still missing

1. **H9 duels on the v161 cover** — not run (parent/coordinator step); the A2 cover's H9 evidence does not transfer after the farm re-base.
2. **Gatecheck re-run** — DONE in this task: `gatecheck.py` **20/20 PASS** (package + eval copy); log in `gatecheck-report.md`.
3. **Feature test re-run** — DONE in this task: `feature-test-a2.py` **18/18 PASS**, zero console errors; report in `evidence/feature-test/feature-test-report.json`.
4. **Screenshots re-render** — DONE in this task: `shots-a2.py` re-rendered board/detail/model from the v161 dashboard; visually checked (see `REVISION.md` § "Bukti").
5. **thinking_priced** — usage rows attach (parent's step).
6. Final bundle + repo upload + submit — parent's steps; quota still can_submit FALSE (5/5) on the Meguri account. Re-deposit deadline 12 Des 2026 22:00 WIB; bounty deadline 14 Des 2026 17:00 WIB.
