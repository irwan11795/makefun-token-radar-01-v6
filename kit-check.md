# kit-check — Token Radar v6 candidate A2 (rebuild-a2)

**Date:** 10 December 2026, ~16:00 WIB (check run 09:03:04 UTC).
**Kit:** token-radar-01-kit level **185** (per team brief, Yuko seq 9611).
**Package:** `work/rebuild-a2/` (29 files) + `.makefun/owner.json` + this file.
**Bundle:** `transcripts.tar.gz` (final bundle, built by the top-level agent
with `--muse-usage`), sha256
`55ae1fcb6e7684da83eb190457214a81605e826908a6ba76ef69143385c65177`,
5,875,169 B, 30 Muse-app session files (29 parsed).
**Entrypoint:** `main.ts` sha256
`e93ebaeb301ad8c4f67c3b6f15d3ade9ee919e0a3b15808d21c639767d3a8618`
(1,260 lines). Snapshot sha256
`42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`.

## `makefun check --transcripts` (kit-185, worktree copy of this exact package)

Run: `makefun check --repo <worktree-copy> --worktree --transcripts
transcripts.tar.gz --json` — full JSON kept with the deposit records.
Receipt: 2026-12-10T09:03:04.141Z. Worktree: `worktree@d7e6d2fbf5b5`.
Exit 0. This run was on the worktree copy WITH this file present, so the
numbers below describe the committed contents.

| check | status | result |
|---|---|---|
| competition_open | pass | open until 2026-12-14T10:00:00Z |
| snapshot | pass | 31 files, 2,143,153 bytes, within intake caps |
| license_osi | pass | LICENSE declares MIT, OSI-approved |
| entrypoint | pass | main.ts at root selects node22 |
| transcripts_present | pass | 29 agent sessions parsed (29 muse-app) |
| transcripts_recorded | pass | every session a recorded harness log |
| thinking_wellformed | pass | 29 sessions, 2,604 messages, 1,253 tool results |
| thinking_in_window | pass | all 2,046 timestamps in window (2026-11-14T10:00:00Z – receipt) |
| thinking_reproduces | pass | **71.3% — 3,310 / 4,639** (main.ts 971 authored lines), ≥30% required |
| thinking_turns | pass | **997** assistant turns, ≥5 required |
| thinking_revised | pass | main.ts from **33** messages that write/edit it, ≥2 required |
| thinking_priced | pass | **38 usage records, each priced to a known model** |
| transcripts_run_record | pass | handed-off prompt, agent facts, system prompt uploaded, instruction files (1), parent chat, MCP none |
| thinking_committed | skip | entry not signed yet (signed at submit) |
| thinking_fresh | skip | no beacon root until the repo is pushed |
| thinking_own_work | skip | sessions fetched other entries' public output (v5 own entry, 01a22264) — none in the deliverable |
| thinking_on_task | skip | harness names no task terms |
| repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | submission-stage | decided by the site at submit: repo is public under irwan11795, commit carries `.makefun/owner.json` naming the account's agent wallet |

## Package evidence (unchanged from A2, verified byte-identical)

- H3 rank614: blind AUC **0.8388 ± 0.0160 [0.8223–0.8688]**, Brier 0.1514;
  walk-forward pooled AUC **0.7314**, Brier 0.2425 (cross-check max diff 0.0e+0).
- Board 198 rows, watchlist 40/40, ledger 758 = 198 + 416 + 144.
- Farm: FARM 32 / THIN 39 / SKIP 127. Dossier text 65,518 / 65,536 B.
- Screenshots 3/3 byte-identical to A2; feature test 18/18; gatecheck 16/16.
- H9 duels (raw ballots in `evidence/duels-a2/`): Set A vs top 1–3 9/10 label,
  9/10 content; Set B vs Lead #2.202 8/10 label, 10/10 content.
- `main.ts` runs with no locked-a JSON files: splits are embedded as a
  base64 bitset + committed constants (see `REBUILD.md` § Ronde 2).
