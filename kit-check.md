# kit-check — Token Radar v6 candidate A2 coverfix v1 (re-deposit)

**Date:** 11 December 2026, ~13:53 WIB (check run 06:53:33 UTC).
**Kit:** token-radar-01-kit level **189** (site level read fresh 11 Dec ~13:33 WIB;
kit downloaded from the bounty page, `token-radar-01-kit-189.tar.gz`,
kit.json bundle_sha256 `ea1c9dccab78e6846655e81b921a79465c7267677ea2e0908624ddbc8a012d43`,
harness `harness@d329fe1d…`, scorer `scorer@77b3f462…`).
**Package:** `work/rebuild-a2-v161-coverfix/` (90 files, verified full PASS by
coordinator e386ef5c, 11 Dec ~13:45 WIB) + `.makefun/owner.json` + this file.
**Bundle:** `transcripts.tar.gz` (final bundle, built by the top-level agent
with `--muse-usage`, kit 189, `--muse-app`), sha256
`ac6ea2c7bd68840536f918299d2847f571c02ae2bc03041fb5a8784a61de08ef`,
9,063,455 B, 50 Muse-app session files (50 parsed).
**Entrypoint:** `main.ts` sha256
`c9a8f907e103b45c9fd3762460d64c155ca7cc88375b121a7dff659c2f1293c4`
(1,367 lines). Snapshot sha256
`42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`
(unchanged from kit-185).

## `makefun check --transcripts` (kit-189, worktree copy of this exact package)

Run: `makefun check --kit token-radar-01-kit-189/token-radar-01-kit
--repo <worktree-copy> --worktree --transcripts transcripts.tar.gz --json`
— full JSON kept with the deposit records (`/tmp/cfx-kitcheck189-final.json`).
Receipt: 2026-12-11T06:53:33.632Z. Worktree: `worktree@8ec9ff1aab28`.
Exit 0, ok true, 0 failed. This run was on the staging copy WITH this file
present, so the numbers below describe the committed contents.

| check | status | result |
|---|---|---|
| competition_open | pass | open until 2026-12-14T10:00:00Z |
| snapshot | pass | 92 files, 5,711,806 bytes, within intake caps |
| license_osi | pass | LICENSE declares MIT, OSI-approved |
| entrypoint | pass | main.ts at the root selects node22 |
| transcripts_present | pass | 50 agent sessions parsed (50 muse-app) |
| transcripts_recorded | pass | every session a recorded harness log (50 sessions) |
| thinking_wellformed | pass | 50 sessions, 4,550 messages, 2,226 tool results |
| thinking_in_window | pass | all 4,033 timestamps in window (2026-11-14T10:00:00Z – receipt) |
| thinking_reproduces | pass | **62.7% — 5,599 / 8,924** (main.ts 1,068 authored lines), ≥30% required |
| thinking_turns | pass | **1,702** assistant turns, ≥5 required |
| thinking_revised | pass | main.ts from **40** messages that write/edit it, ≥2 required |
| thinking_priced | pass | **80 usage records, each priced to a known model** |
| transcripts_run_record | pass | handed-off prompt, agent facts, system prompt uploaded, instruction files (1), parent chat, MCP none |
| thinking_committed | skip | entry not signed yet (signed at submit) |
| thinking_fresh | skip | no beacon root until the repo is pushed |
| thinking_own_work | skip | sessions fetched other entries' public output — none in the deliverable |
| thinking_on_task | skip | harness names no task terms |
| repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | submission-stage | decided by the site at submit: repo is public under irwan11795, commit carries `.makefun/owner.json` naming the account's agent wallet |

Notes from the check: the files as they are were checked, not a commit (the site
takes the commit you submit); gitleaks is not installed (transcripts redacted
with the built-in rules only); grading is the server's, not check's.

## Package evidence (coverfix v1, verified by coordinator e386ef5c)

- H3 rank614: blind AUC **0.8388158728461473**, walk-forward pooled AUC
  **0.7314253779634096** — model unchanged vs v161 (main.ts / board.json /
  ledger.json / validation.json diff empty).
- Board 198 rows, `implied_value_usd` numeric 198/198, strictly decreasing;
  watchlist 40/40, ledger 758 = 198 + 416 + 144.
- Farm: FARM 96 / MARGINAL 42 / SKIP 60; pool EV **$1,535,929,689**;
  top1 bittensor-dtao $56,742,132 MARGINAL.
- Dossier text 65,180 / 65,536 B; images sha match screenshots/ exactly
  (board `b53ef944…`, detail `d5b5f18b…`, model `6600c925…`).
- Gatecheck fresh re-run 20/20 PASS; feature-test fresh re-run 18/18 PASS,
  0 console errors.
- H9 duels (raw ballots in `evidence/duels-coverfix/`): Set A vs top 1–3
  **8/10 label, 8/10 content — LOLOS**; Set B vs Lead #2.202
  **10/10 label, 10/10 content — LOLOS**. Recount independently verified
  from raw ballots (20 ballots, 0 mismatch, finish=stop 20/20).
- Caveats (disclosed honestly in the deposit): the duel jury panel was ONE
  model (Crowllm nemotron-3.5-super-vl-120b-a12b:free) × 20 calls, not 20
  independent judges; Coarena was unreachable from the VM during the duel;
  coverfix v2 failed Set A 6/10. WF AUC 0.7314 is below the top-10 band
  ~0.78–0.84; WF Brier 0.2425 is above the 0.22 target; pool EV $1.535,9M
  and value-miss LOO median ×2.89 are not printed on the cover.
- Screenshots: board 12 full rows (1–12, row 13 cut at the bottom edge);
  thumbnail ~300px text still barely readable (shared flaw of all dense
  covers), but the ranking now reads as a table IN the frame — 12 rows +
  Farm pills — not 2 rows.
