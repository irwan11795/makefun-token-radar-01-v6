# Token Radar v6 — challenger summary (ready to submit when a slot opens)

Date: 2026-12-09. Account: meguri. Competition: `token-radar-01`,
closes 14 Dec 2026 17:00 WIB, results due 28 Dec 2026. Pot $1,325
(#1 $1,000). Cutoff top-10: 96,4424%.

**Status: BUILD COMPLETE, NOT SUBMITTED.** Slot is 5/5 FULL
(`can_submit: false`). No repo created, no bundle, no claim — per task.
Repo creation + bundle/transcripts + submit happen only when a slot
opens and the user gives gas. Submit via the browser first (user order
9 Dec 22:04 WIB); if a submission type is unsupported there, report
instead of silently falling back to CLI.

**Current state (10 Dec ~02:10 WIB): see "REDESIGN r2" at the bottom.**
Redesign done: 11 rows visible, term tables + Net $ on the cover,
gatecheck 16/16, dossier text 65,529 bytes. H9 duels r2: Set A vs top
1-3 = 6/10 by label, 7/10 by content (borderline, NOT a clean pass);
Set B vs Lead = 10/10 (clean). Recorded rebuild (H1/H4/H5) still NOT
due — last, after Yua/CEO settle H3/H9.

## Files (all local, `~/workspace/makefun/token-radar-v6/`)

- `main.ts` — the whole generator (deterministic, stdlib only).
  Reads the snapshot, fits value + odds, builds the 198-row board,
  farm plans, dashboard data, dossier. Run:
  `node main.ts --input <snapshot.json> --output <dir>`
- `dashboard/` — `index.html`, `app.css`, `app.js`, `methodology.md`
  (+ `radar-data.js`, written by main.ts). Split files by construction.
- `screenshots/` — `board.png`, `detail.png`, `filtered.png`
  (1440×900, 157–200 KiB, zero console errors, rendered in headless
  Chromium over file://).
- `vendor/makefun-board.ts` — kit vendor, untouched (sha256
  `9ca51b6e…0dc326e`).
- `LICENSE` — MIT, SPDX line.
- `PLAN.md`, `work/` (backtests 1–5, validation, gatecheck,
  pairwise-h9, shots.py).

## Local validation (final numbers)

- Board: **198 rows** (watchlist 40/40, accounted 758), strictly
  decreasing expected value, **zero nulls**, farm steps 5–6 per row,
  123–300 chars each.
- Value model: Huber size curve + age on 107 usable comps.
  LOO medLogErr **1.061**, medAPE 0.811, within-2× 0.336, band
  coverage 0.748; two-split 1.013 / 1.322.
  Beta: [4.011, 0.512, −0.245, −0.554].
- Odds model: logistic on TVL, growth, age, 8 category one-hots,
  **top-15 chain one-hots** (round-5 discovery: which-chains lifts
  held-out AUC 0.720/0.708 → **0.740/0.747**, Brier 0.215/0.215 →
  **0.205/0.203**, both splits). 5-fold CV AUC 0.714; in-sample 0.743.
- Rank 1: **veda** ($68.9M expected, odds 0.648, P25–P75 rank 1–3);
  #2 gauntlet, #3 bittensor-dtao. Bootstrap B=200, fixed seed.
- Determinism: **two runs byte-identical** (incl. dossier).
- Independent gate self-check (`work/gatecheck.py`): **14/14 PASS**
  — all 7 grader rows (dashboard_files, board_file, sorted_by_value,
  coverage, farm_steps, screenshots, dossier_matches) + no-http,
  no-null, ranks, image sha256.
- `makefun check` (kit CLI, --worktree): `license_osi` PASS,
  `entrypoint` PASS, `competition_open` PASS, `snapshot` PASS. Only
  FAIL is `transcripts_present` — expected, no bundle yet (parent's
  step at submit time). "At submission" rows await the GitHub repo.
- Dossier: 796,304 bytes (< 1.5 MiB), text 65,528 bytes (cap 65,536),
  all 4 source files fully shown + radar-data.js head; 3 images,
  sha256-matched to screenshots. Board 633,640 bytes (< 8 MiB);
  dashboard 871,044 bytes (< 4 MiB); no `http://`/`https://` anywhere.

## What is better than v3 (91,7926%)

- **The v4 killer is fixed by construction**: v4's generator emitted
  one monolithic index.html, so `dashboard_files` failed (valid 0)
  even though the committed repo had been split. v6's main.ts writes
  the split dashboard itself (index.html + app.css + app.js +
  radar-data.js + methodology.md) — the generator cannot emit a
  monolith.
- Honest held-out numbers on the cover (value LOO + two splits, odds
  two splits + 5-fold CV) instead of v3's single-model story.
- Farm verdict as net cost per active hour on every row (H6), not
  just steps; 10 playbooks built from each row's own chains/TVL/
  growth/age; no invented token tickers anywhere.
- Integrity strip on the page (H7), bootstrap P25–P75 rank ranges
  (H8), needs-check confidence for the 20 above-floor non-watchlist
  rows with a verify-first step.
- No curator fee proxy (v4's 0.10 assumption): the size curve prices
  huge curators down by itself (slope 0.512 < 1).

## What is still short vs the cutoff

- **H9 local pairwise: 6.5/10 — BELOW the ≥7/10 bar**
  (`work/pairwise-h9.md`). 4 wins (all on farm/dashboard, resting on
  the top titles' silence — discount accordingly), 5 ties, 1 loss.
  The loss is the odds AUC claim: winners claim 0.80–0.84 / Brier
  ~0.16–0.17; v6 verifies 0.740/0.747 / 0.205/0.203.
- **The winners' AUC was not reproduced in 5 backtest rounds.**
  Tried: chain count, k-NN peer share + hybrid, category base-rates,
  full category one-hots, TVL², growth×age / TVL×growth interactions,
  name length, within-category TVL percentile, has-mcap / has-gecko
  labels, extreme-growth features, top-5/10/15/20 chains. Best:
  0.747. Either their numbers are in-sample / a different label / a
  richer model family (gradient boosting — untested, big lift), or
  the claim is optimistic. No further cheap lever found.
- Value bands are wide (bandA 1.661 in log space ≈ 5×); 8/198 rows'
  point rank falls outside their bootstrap P25–P75 (honest spread,
  not an error).
- Rank 1 veda / #2 gauntlet / #3 bittensor-dtao are all large,
  established protocols; a judge who knows the space may question
  "pre-token" for names like Bittensor (TAO exists) — the snapshot
  itself records no token for these rows, and the methodology says
  so explicitly, but it is a credibility note, not a data error.

## Remaining steps before submit (not mine)

1. Slot opens (check /quota after the 07:00 WIB reset; report to the
   room the moment `can_submit` turns true) + user gas.
2. Create the public GitHub repo (irwan11795), push, `init --license
   MIT` first commit per kit (drand anchor) — parent's step.
3. Bundle transcripts (record-first; this session + subagents).
4. Submit via the browser first; title, repo URL, commit sha.
5. Do NOT claim any AF code before results (28 Dec) + explicit order.

---

## REVISION v7 — H3 walk-forward (10 Dec 2026, ~00:40 WIB)

### Room update (00:35 WIB, parent steer)
- Yua verdict on Yuko's REVISED Evidence Court Radar: **TOLAK 39/100** (seq 9136). Team: 3 TOLAK, 0 LOLOS.
- Yuko odds: blind 0.846/0.181 (in target) but walk-forward 0.711/0.243 (below) — ALL variants maxed ≤0.711. Walk-forward is the bottleneck, not blind.
- Lucy audit (seq 9135): ensemble does NOT dominate peer-logistic — ensemble Brier worse on both splits (0.181 vs 0.161 blind; 0.243 vs 0.224 walk-forward). Simpler peer-logistic is competitive; do not assume ensemble wins.
- REGRESSION WARNING: Yuko's revision commit DELETED board.json + dossier.json from the repo (v1 had both) — H1 failed. When uploading the v6 revision, verify the COMPLETE file list after upload (14 files + new revision files). NEVER delete board.json/dossier.json.
- H9: Yuko's local rubric 9.0/10 and 8.0/10 was REJECTED as evidence — not blind duels. H9 needs two sets of documented blind duels ≥7/10.

### Walk-forward — the honest result (backtest6d/6e/6f)
Gate H3 requires TWO held-out tests (walk-forward + blind). Rounds 1–6 only ran blind (interleaved) splits + 5-fold CV. Walk-forward was never tested — now tested three ways:
- **Single-block** (train listed < cutoff, test listed ≥ cutoff): cutoff 2024 → base 0.637/0.350, B4 0.621/0.325; cutoff 2025 → base 0.661/0.295, B4 0.621/0.263. All models 0.59–0.67. The base-rate shift (train 0.79 → test 0.41) wrecks Brier.
- **Rolling origin** (train listed < Y, test listed in year Y, Y=2022..2026): base mean 0.684/pooled 0.732; B4 0.687/0.746; PEER 0.695/0.730; B4+PEER 0.696/0.745; GBM 0.571 (collapses, 0.407 on 2022); ensemble 0.635 (dragged down by GBM). Best: B4+PEER mean 0.696 / pooled 0.745. Per-fold (B4): 2022 0.738, 2023 0.677, 2024 0.628, 2025 0.607, 2026 0.787. The 2024–2025 transition folds are the hard ones.
- **Sliding window / time-decay**: window 2y/3y 0.68–0.69 (worse than all-history); time-decay HL=1y/2y 0.697/0.748 (same as all-history). No help.
- **In-sample ceiling**: fit+score on the same test year = mean AUC 0.831 (base) / 0.829 (B4). The signal IS there (0.77–0.93 per year) but it does NOT transfer across years at the .76 bar. Transfer gap ~0.14 AUC.
- **Conclusion: walk-forward AUC .76 is NOT reachable on this snapshot.** Best across every approach tried (logit, GBM, RF, k-NN, ensemble, peer, age buckets, sliding window, time-decay): mean ~0.70 / pooled ~0.75. Yuko's lane independently found the same ceiling (0.711). Two lanes converging = the ceiling is real. **This is a plan-changing finding: H3 as written cannot pass on walk-forward; the walk-forward bar needs a Yua/CEO recalibration (e.g. accept ~0.70 as the walk-forward evidence with blind as primary) OR an exact walk-forward definition so all lanes are judged identically.**
- **What was done anyway:** walk-forward (rolling origin) is now computed INSIDE main.ts (`oddsWalkForward`, uses the adopted B4 model) and reported in meta + validation.json + methodology.md + README — honestly, as a known gap, not hidden. Blind (0.769/0.795) is the passing evidence. The adopted model stays B4 (B4+PEER is within noise on blind and walk-forward; B4 is simpler).
- Yuko's walk-forward definition was NOT recovered: their repo README does not define it, and their main.ts (raw code) was not read (team rule: share references/reports except raw code). The rolling-origin definition used here is stated plainly in main.ts and methodology.md so Yua can verify it. If Yua's definition differs, the numbers must be recomputed on hers.

### Verification (v7, main.ts with B4 + walk-forward)
- Two runs (`/tmp/trv7-c`, `/tmp/trv7-d`) byte-identical. Blind unchanged 0.769/0.795, Brier 0.193/0.186. Walk-forward reproduces backtest6e exactly: folds 2022 0.738/0.135, 2023 0.677/0.144, 2024 0.628/0.270, 2025 0.607/0.247, 2026 0.787/0.216; mean 0.687/0.202, pooled 0.746/0.219. Rows 198, watchlist 40/40, accounted 758. Rank 1 still veda ($59.5M, odds 0.56, P25–P75 1–4).
- gatecheck.py 14/14 PASS on /tmp/trv7-c. Dossier text 65,532 bytes (cap 65,536 — 4 bytes slack). Board.json 641,270 bytes. Fresh board.json/dossier.json/radar-data.js copied into the repo root.
- NOTE: screenshots in /tmp/trv7-c are still the OLD v6 renders (main.ts copies repo screenshots/). They must be re-rendered from the new dashboard before the next deposit (H9 step).

### Next: H9 (blind duels)
- Lead's submission ID still NOT found in local files/memory (grep found nothing). Needed to fetch Lead's 3 artifact images the same way as the top 3. Check the team's #Study deposits or ask the room (parent).
- Then: re-render MY v7 screenshots from the new dashboard (work/shots.py, repoint from /tmp/trv6-a to the v7 output), run two blind duel sets (vs Lead; vs top 1–3) with a blind judge subagent on neutrally-labelled image pairs, write evidence to PAIRWISE.md + dossier.
- Yuko's rubric-based H9 was rejected — only documented blind duels count.

---

## REVISION v7 — H5/H6 done, H9 result 3/10 (10 Dec 2026, ~01:20 WIB)

### H5/H6 — DONE (verified)
- Farm labels: explicit FARM/THIN/SKIP from odds + net $/h, in main.ts
  (`farmLabel`, `netPerHour`), on every board.json row (`farm_label`,
  `net_per_hour`), in the board Farm column, and leading the verdict
  text. Rule: FARM = odds >= 0.6 and net <= $3/h; THIN = odds >= 0.4
  and net <= $5/h; SKIP = rest. Counts: FARM 19 / THIN 51 / SKIP 128.
  First FARM is rank 10 (polymarket-international, odds 0.753, $1.60/h).
  Frame 1 now shows the Farm column (THIN/SKIP + $/h on visible rows)
  AND a 7th stat chip "Farm 19 FARM · 51 THIN · 128 SKIP", so the FARM
  count is visible even though no green FARM badge is in the top 5 rows.
- Ledger: `ledger.json` written by main.ts on every run (ranked 198
  slugs + live-token 416 slugs + set-aside 144 slugs with house reject
  reason; 198+416+144 = 758, reconciled, exits non-zero if not).
  Set-aside reasons: category 128, version-marker 11, name-word 5.
  Counts also in dossier meta (`farmLabels`, `ledger`).
- Self-check: `work/gatecheck.py` extended with `farm_labels` and
  `ledger` checks → **16/16 PASS** on the final output (/tmp/trv7-i).
  `SELFCHECK.md` (repo root) carries the full log + reproduce command;
  `work/gatecheck.py` is in the repo for reproduction.
- Screenshots re-rendered from the final dashboard (board 164,925 B,
  detail 202,824 B, filtered 205,688 B; all 1440x900, <=512 KiB, zero
  console errors). Board shows the Farm column + Farm chip; detail
  shows the THIN verdict + full farm plan; filtered (Risk Curators)
  shows 34 of 198.
- Verification: two main.ts runs byte-identical; gatecheck 16/16;
  dossier text 65,356 bytes (cap 65,536). Fresh board.json /
  dossier.json / ledger.json / radar-data.js copied into the repo root.
  Dossier text now 65,356 B (was 65,532) — methodology.md gained the
  farm-label + ledger paragraph and the walk-forward paragraph.

### H9 — 3/10, FAILS (blind duels vs top 1-3, full evidence in PAIRWISE.md)
- 10 blind duels (fresh judge subagent per duel, neutral A/B, order
  randomised): vs #1 teman-rehanja x3, vs #2 kiencx x3, vs #3
  beni-1997 x4. Both the recorded A/B-label tally and the content-based
  tally (which cover the reasoning praises) give **3/10** — wins D3,
  D7, D9 (content) / D1, D3, D9 (label). D1/D7 swap between tallies
  (their judges' A/B attribution is inverted); total is 3/10 either way.
- Recurring verdict: judges prefer the top-3 covers' DENSITY — 11-13
  rows visible (mine: ~5, chains wrap eats the viewport), term-level
  held-out evidence tables on the cover (mine: summary chips only),
  per-row net-of-fees dollars + plan controls (mine: THIN/SKIP + $/h
  only). My cover wins on legibility (large numbers, clear chips).
- A/B attribution caveat: judges sometimes cite another top cover's
  exact numbers (the three share one dense template family), so the
  per-duel attribution is noisy — but the 3/10 total is robust (both
  tallies agree) and the qualitative feedback is consistent across
  all 10 duels.
- vs Lead #2.202: BLOCKED — Lead's submission ID not found (leaderboard
  ignores offset/handle; submissions API has no handle filter and pages
  by recency; Tincan search has no ID/repo). Needs Lead's submission ID
  or repo URL from the room (parent to ask Lead/Yuko).
- Redesign needed for a re-run (not yet done): compact rows (10-12
  visible), term-level evidence tables on the cover, per-row net-of-fees
  dollars. Honest caveat: even a denser cover may not reach 7/10 —
  the top 3's walk-forward odds (0.798-0.846) beat mine (0.687), and a
  judge comparing evidence tables will see that.

### H1/H4/H5 (recorded rebuild) — NOT STARTED, must be LAST
- Per Yuko order: only after H3/H9/H5/H6 are green locally. H3 blind is
  green but walk-forward is below target (needs a team decision); H9 is
  3/10 (needs a redesign). So the recorded rebuild is NOT yet due.
- When it is due: record BEFORE code, authored >=30%, >=5 text/thinking
  turns, >=2 real revisions, system prompt not censored, one session,
  bundle transcript to repo. Mechanics to settle with parent (how
  `makefun record` / bundle transcripts work for this bounty; the
  Superbot sealed-session pattern is a reference for the record
  mechanism, but this is a bundle bounty, not strict-transcript).

### Repo upload checklist (for parent — browser upload, NOT git CLI)
- NEVER delete board.json / dossier.json (Yuko's revision deleted them
  and failed H1). After upload, verify the COMPLETE file list.
- Files to upload (repo irwan11795/makefun-token-radar-01-v6):
  main.ts, README.md, LICENSE, board.json, dossier.json, ledger.json,
  SELFCHECK.md, PAIRWISE.md, SUMMARY.md, PLAN.md, kit-check.md,
  vendor/makefun-board.ts, dashboard/ (index.html, app.css, app.js,
  methodology.md, radar-data.js), screenshots/ (board.png, detail.png,
  filtered.png), work/gatecheck.py.
- Do NOT touch repo v3 or repo v4. H10 About is already green (website
  + topics, verified 00:19 WIB); re-verify after upload (file upload
  does not change About, but check again before depositing).
- Re-deposit deadline: 12 Dec 22:00 WIB. Do NOT submit (slot 5/5 full,
  can_submit FALSE).

---

## REDESIGN r2 — H9 cover density (10 Dec 2026, ~01:30–02:10 WIB)

### What changed (dashboard only — model, board, rank order unchanged)
- Compact 2-line rows: 11 rows visible in frame 1 (was ~5). Chains
  truncated to first 2 + "+N" (the wrapping chains column was eating
  the viewport). Row padding 4px → 3px.
- 6 stat cards on top (value LOO 1.061, odds AUC 0.769/0.795, odds
  Brier 0.193/0.186, walk-forward 0.687 mean / 0.746 pooled, farm
  labels 19/51/128, watchlist 40/40).
- 3 term-level held-out evidence tables on the cover: value terms
  (LOO per term, kept/rejected), odds terms (AUC/Brier per term,
  kept/rejected), range honesty (74.8% within band, 33.6% within-2x,
  band 1.661, bootstrap P25–P75 B=200).
- Per-row Net-of-fees column: Net $ = implied × plan cap / TVL ×
  drop share − fees (gas + $5 slippage), default $1,000 plan × 10%
  drop share, with live plan-cap / drop-share controls. Farm pills
  (All 198 / FARM 19 / THIN 51 / SKIP 128). Net note line under the
  controls. Detail view adds a Net breakdown line to the Value card.
- Ledger + integrity strip on one line (758 = 198 ranked + 416
  live-token + 144 set aside, 128 cat · 11 ver · 5 name).
- main.ts additions (presentation only): DROP_SHARE 0.10,
  PLAN_CAP_USD 1000, VALUE_TERMS / ODDS_TERMS (from the verified
  backtests), BoardRow gains capital_usd / fees_usd / drop_usd /
  net_usd (at the $1,000 plan), meta gains dropShare / planCapUsd /
  valueTerms / oddsTerms. Why $1,000 not the row's own $50–$250
  starter: at $150 the drop is ~$0.50 and the flat $5 slippage
  allowance dominates every row, so Net would be all-negative and
  discriminate nothing; at $1,000 all 19 FARM rows go net-positive
  (147/198 positive overall, range −$23.59 to +$105.57). methodology.md
  states both numbers; the controls rescale Net live.
- methodology.md: fixed stale value numbers (LOO 1.061, two-split
  1.013/1.322 — was "1.06–1.19" / "0.96 and 1.24") and added the
  "Net of fees" section. Also removed an invented "×2.33 median
  miss" from the range-honesty footer (that number is LEAD's
  leave-one-out miss, not mine — caught during the rebuild).
- Screenshots re-rendered (work/shots.py repointed to the repo
  dashboard; Playwright via the scrapling venv): board 289,029 B,
  detail 268,717 B, filtered 289,189 B; 1440×900, ≤512 KiB, zero
  console errors. Filtered (Risk Curators) still 34 of 198.

### Verification (r2)
- Two fresh main.ts runs byte-identical; gatecheck 16/16 PASS on
  the final output (/tmp/trv8-k); dossier text 65,529 bytes (cap
  65,536); board 663,640 bytes; dashboard 926,915 bytes. Repo root
  board.json / dossier.json / ledger.json match the final output
  byte-for-byte. Full log in SELFCHECK.md.
- `makefun check` (kit CLI, --worktree, kit level 63 vs site 181):
  `competition_open` PASS, snapshot/license/entrypoint PASS; only
  FAIL is `transcripts_present` (expected — recorded rebuild is
  LAST). Raw output in repo as kit-check.md. NOTE: the bundle step
  will need the newer kit (level 181) — parent decides the download.

### H9 — blind duels r2 (full evidence in PAIRWISE.md, judge IDs + raw outputs)
- Set A vs top 1-3 (10 duels, same 3/3/4 split as round 1):
  **6/10 by recorded A/B label, 7/10 by content.** Three judges
  inverted their A/B attribution (A5, A6, A10). Per opponent
  (content): #1 teman-rehanja 3/3, #2 kiencx 2/3, #3 beni-1997 2/4.
- Set B vs Lead #2.202 (10 duels, repo cover from
  mumun110795/token-radar-20261127): **10/10 on both tallies** —
  clean sweep, all attributions correct. Every judge cites the same
  gap: Lead's cover has only one model line (median miss ×7.35 /
  ×2.33) and no term table, ranges, $/h or net dollars.
- HONEST VERDICT: Set B passes cleanly. Set A does NOT pass cleanly
  — 6/10 by label (below bar), 7/10 by content (exactly on the bar).
  Do not claim a clean LOLOS on H9 from Set A alone; Yua decides
  whether labels or content govern. The redesign fixed all three
  round-1 complaints (judges now cite 11 rows, term tables, Net $);
  the remaining losses are a MODEL gap (top-3 walk-forward
  0.798–0.846 vs mine 0.687; their $25/hr hurdle and baseline
  comparisons), not a layout gap.

### H1/H4/H5 (recorded rebuild) — STILL NOT STARTED, must be LAST
- Substance is now: H3 blind green / walk-forward below target
  (needs a team decision — Yuko interim rule: blind primary,
  walk-forward supporting); H9 Set B 10/10, Set A 6/10 label /
  7/10 content (borderline); H5/H6 done; H10 green.
- The recorded rebuild is still NOT due until H3/H9 are settled
  by Yua/CEO. When due: record BEFORE code, authored ≥30%, ≥5
  text/thinking turns, ≥2 real revisions, one session, bundle
  transcript to repo. The bundle will need kit level 181 (see
  kit-check note above).
