# READINESS — Token Radar v6 rebuild A2 (deposit candidate)

**Date:** 10 December 2026, ~16:00 WIB. **Package:**
`~/workspace/makefun/token-radar-v6/work/rebuild-a2/`
**Basis:** `work/deposit-a2/` copied unchanged, except the files listed
under "Changed in this rebuild" and the round-2 `main.ts` re-authoring.
Frozen entry root untouched (HEAD `6d9098a`); no commit, no room post,
no submit from this task.

## Verdict in one line

**DEPOSITABLE (package-side) — the round-1 fatal defect is fixed.**
`main.ts` no longer reads the two locked-a JSONs: the frozen splits +
committed values are embedded compactly, and the package now RUNS
without them (exit 0) while reproducing A2 byte-for-byte. Remaining
blockers are parent's steps, not this package: usage rows
(`thinking_priced`), final bundle + repo upload + submit, and quota
(still can_submit FALSE, 5/5, on the Meguri account).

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

1. **thinking_priced** — usage rows attach (parent's step).
2. Final bundle + repo upload + submit — parent's steps; quota
   still can_submit FALSE (5/5) on the Meguri account. Re-deposit
   deadline 12 Des 2026 22:00 WIB; bounty deadline 14 Des 2026
   17:00 WIB.
