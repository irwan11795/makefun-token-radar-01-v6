# Token Radar v6 — Challenger Plan

Date: 9 Dec 2026. Goal: an entry that can break into the paid zone
(cutoff top-10 96,4424%) when the meguri account's slot reopens.
Slot now: 5/5 FULL, can_submit FALSE — DO NOT submit, DO NOT create a
GitHub repo yet. Prepare locally until verified, then hold for gas.

## 1. Diagnosis (verified, not assumed)

### v4/v5 failure — root cause found in code
- v4/v5 graded valid 0, failing gate `dashboard_files`.
- Mechanism: `main.ts` stage 5 GENERATES a single monolithic
  `index.html` (inline `<style>` + `<script>`, data embedded, ~620 KB)
  and writes it to both the repo's `dashboard/` and `/output/dashboard/`.
  It writes no `.css` / `.js` file at all.
- The 3 Dec split fix repaired only the repo's committed files
  (index.html + app.css + app.js + radar-data.js + methodology.md);
  `main.ts` was NOT touched, so every grader run regenerates the
  monolith and the gate fails again. The v5 resubmit (3 Dec 09:49 WIB)
  carried the same generator, hence the same valid 0.
- v6 FIX (architectural, non-negotiable): `main.ts` must EMIT the split
  dashboard itself — `index.html` (markup only) + `app.css` + `app.js`
  + `radar-data.js` (generated data) + `methodology.md` — into BOTH
  `/output/dashboard/` and the repo `dashboard/`. Verified by running
  main.ts and checking `/output/dashboard/` directly, never by
  inspecting the repo copy alone.

### v3 weakness — 91,7926%, gap 4,6498 pts to cutoff
- Fitted value model, OOS-tested, 197 rows. Gap analysis (room seq 9058):
  winners win on PROOF, not coverage — every top title reports its
  validation numbers (AUC/Brier, held-out tests, Huber curve).
- v4's model (k-NN peer median, k=8) backtest: median log-error 1.177
  (≈3.2× median error), coverage 76.6% after calibration. Too weak to
  convince a pairwise judge against entries that report held-out
  AUC 0.80–0.84 / Brier 0.16–0.17.

### Winners' formula (leaderboard titles, verified 9 Dec ~23:15 WIB)
- #1 teman-rehanja: "Huber size-curve value + peer odds (AUC .84/.80),
  bootstrap rank ranges"
- #2 kiencx: "every value term fitted and tested held-out twice"
- #3 beni-1997: "value and odds terms kept only if they pass two
  held-out tests"
- #4 queen-ceerryy: "WF x2.40, odds Brier 0.172 / AUC 0.805"
- #6 golden-beacon-60: "758 accounted, 198 ranked, odds AUC 0.833
  Brier 0.159 held-out"
- #7/#9/#10: "758 accounted, 198 ranked by value × fitted odds,
  size-curve model"
- All top 12: 20/20 dev-heat wins (provisional).

### The "198" — verified by direct count on the snapshot
- Applying the house watchlist rule (visible rules only — version
  marker, excluded categories, name words, exchange prefix) to ALL
  both-null protocols yields EXACTLY 198 (60 ≥ floor, 138 below).
  All 40 watchlist rows pass; 0 fail. So "758 accounted, 198 ranked"
  = account for all 758 protocols, rank the 198 pre-token candidates
  that pass the house rule. v6 ranks 198.
- Usable comps for the value model: 107 (mcap ≥ $1M and mcap/TVL ≥
  0.01; 21 near-dead dropped from 128 with mcap>0). Multiple
  quantiles: p10 0.036, p25 0.129, p50 0.325, p75 1.376, p90 3.026 —
  a ~100× spread, which is why a size curve + odds beats a plain
  peer median.

## 2. v6 design (fixed before tuning)

### Row set
- 198 rows: every both-null protocol passing the visible house rule.
  Confidence: watchlist rows = `watchlist`; the 20 above-floor
  non-watchlist rows (house left them out — parentProtocol, invisible
  to us) = `needs-check` with a verify-first farm step (v4's honest
  treatment, kept). Below-floor passers = `records-no-token`.
- Wording: "records no token", never "has no token".

### Value model — Huber size curve + peer odds, expected value
- **Value term (LOCKED by backtest, work/backtest*.mjs):** robust Huber
  regression of log10(mcap) on log10(TVL) + age term
  (log10(1+age_days), missing → 0 + missing flag), fit on the 107
  usable comps. LOO: medLogErr 1.061, within-2× 0.336 (vs v4 k-NN
  1.252/0.336; size-only 1.105). Slope 0.518 — the multiple falls
  steeply with size (tercile medians 1.007 / 0.313 / 0.104), so the
  curve prices huge curators down by itself — NO invented fee proxy.
  Growth term REJECTED for value (LOO 1.151, worse both splits);
  category offsets REJECTED (size+cat 1.063 ≈ size+age 1.061, and
  size+cat+age overfits at 1.142).
- **Odds term (LOCKED, updated round 5):** logistic regression P(records a token) on
  all 758, house label (gecko OR symbol = 1, both-null = 0).
  Features: log TVL, winsorized growth (+missing flag), age
  (+missing flag), 8 category one-hots, top-15 chain one-hots
  (Ethereum, Arbitrum, Binance, Base, Solana, Avalanche, Polygon,
  Optimism, Bitcoin, Hyperliquid L1, Monad, Tron, Robinhood Chain,
  Linea, Plasma — unsupervised counts only, top-10 set identical on
  both halves). Two held-out splits:
  AUC 0.740/0.747, Brier 0.205/0.203 — stable, honest. (Winners claim
  0.80–0.84/0.16–0.17; NOT reproducible from this snapshot with any
  tested feature set — k-NN peer share 0.62–0.65, category base-rate
  no better, full category one-hots / TVL² / interactions / name
  length / within-category TVL percentile / alternative labels all
  ≤ noise. Round 5: chain COUNT was the rejected form; WHICH chains
  is the signal — +0.020/+0.039 AUC over the no-chain model, both
  splits. v6 reports its true numbers on the cover, never the
  winners'.)
- **Rank score:** expected value = implied value × odds. Board
  `implied_value_usd` = round(expected value), sorted strictly
  decreasing. Dashboard shows components separately.
- **Term selection:** value terms by LOO (n=107; two-split medians
  too noisy at n≈53/half); odds terms by two held-out splits, each
  term kept only if it improves BOTH splits. Parameters fixed a priori
  (Huber k=1.345, near-dead floors $1M / 0.01, winsorize [-50,+100]).
- **Uncertainty:** bootstrap rank ranges (fixed-seed mulberry32,
  deterministic) P25–P75 + low/high band calibrated to ~70–80%
  coverage from leave-one-out residuals (v4's max-floor method).
- **Curator treatment:** NO invented fee proxy (see above).

### Farm plans
- Keep v4's playbook families (10) + chain-gas cost model + position
  capital by TVL tier (already concrete and specific). Keep the
  verify-first step for needs-check rows. Keep step shape 5–8 steps,
  each 20–600 chars, ending `Cost: … Time: …`.
- Add: each row's farm plan names its odds band (launch likelihood
  tier) so the plan reads as a consequence of the model, not a slogan.

### Dashboard (split, generated data + static presentation)
- `main.ts` WRITES to `/output/dashboard/` AND repo `dashboard/`:
  `radar-data.js` (generated data: meta + all 198 rows) and COPIES the
  static presentation files (`index.html`, `app.css`, `app.js`,
  `methodology.md`) from the repo. This is the starter's architecture
  and the direct fix for v4's bug (v4 generated a monolith instead of
  copying split files). All computed numbers (validation stats, odds,
  values) live in `radar-data.js` as `meta`/`rows` — the static files
  contain no hardcoded numbers, so nothing can drift.
- File order for the dossier's 64 KiB text cap: `app.css`, `app.js`,
  `index.html`, `methodology.md`, `radar-data.js` (data last, so the
  judge reads all source and only the data blob is cut).
- No http(s) anywhere (checked in code: throw if generated data
  contains a URL, as v4 does). System fonts only. Sortable/filterable
  board, detail route `#/protocol/<slug>` for every row, two-point TVL
  chart (TVL 7d ago derived from change_7d, labelled as derived).
- Header stats (from `meta`, rendered by app.js): 198 rows, watchlist
  40/40, 758 accounted, backtest coverage + median log-error + odds
  AUC/Brier (honest held-out numbers on the cover, like the winners).
- INTEGRITY STRIP (Yua gate H7): board header + methodology section
  showing 758 accounted / 198 ranked / watchlist 40/40, "records no
  token" wording, every number traced to a snapshot field, assumptions
  labelled (odds model, cost estimates), nulls shown as "not recorded".
- FARM VERDICT (Yua gate H6): every row's farm plan ends with a
  verdict line giving net cost per active hour (total cost ÷ active
  hours from the steps' time estimates) plus a one-line go/no-go
  read tied to the row's odds band.
- Dossier via `buildDossier` from vendor (sha-verified identical to
  kit). `dossier_matches` must pass locally.

### Determinism
- No clock, no network, no Math.random. Seeded PRNG only (mulberry32,
  fixed seed). All orderings fixed (slug, then TVL desc). Two runs
  byte-identical (board.json + dashboard + dossier).

## 3. Verification (must all pass before "ready") — maps to Yua gate v1.0 H1–H10
1. `main.ts` 2× → byte-identical `/output` (board.json, dashboard,
   dossier.json). Zero null/NaN in board.json. [H1, H5]
2. Gate check locally: dashboard_files (index.html + .css + .js,
   ≤400 files, ≤4 MiB, no http(s)), board_file (198 rows [H2],
   watchlist 40/40, ranks 1..198, values strictly decreasing,
   farm_steps 3–12 × 20–600 chars), sorted_by_value, coverage,
   farm_steps, screenshots, dossier_matches (byte-identical to
   buildDossier output). [H5]
3. Kit checker (`makefun check` on the worktree, if available) — report
   every row; only transcript-related fails allowed (no bundle yet).
4. Backtest metrics reported honestly vs v4 (median log-error, within-2×,
   coverage, odds AUC/Brier) — LOO for value, two held-out splits for
   odds [H3]. Bootstrap P25–P75 rank ranges present on every row [H8].
5. Screenshots: 3 (board, detail, filtered), ≤512 KiB each, long side
   ≤1440, short side ≥800, rendered from the generated dashboard in
   headless Chromium over file://, zero console errors.
6. Authorship: main.ts + dashboard files written in THIS session
   (v6 is a fresh implementation; v4's code is read as study, not
   copied — the stage-5 dashboard and valuation code are re-derived
   from the design, not pasted). [H4 — record-first transcripts,
   authored ≥30% at bundle time; bundle is the parent's step, not v6's.]
7. Local pairwise rubric [H9]: my entry vs the top-3 patterns on the
   5 judge criteria, 10 duels — report wins honestly (target ≥7/10;
   if below, say so and list what would close it).
8. Farm verdict net-per-hour on every row [H6]; integrity strip on the
   dashboard + methodology [H7].
9. Repo/quota [H10]: NO repo created yet, NO submit (slot 5/5 full) —
   hold for gas + slot. Quota checked daily by the parent after the
   07:00 WIB reset; report to the room the moment can_submit turns
   true.

## 4. What v6 does NOT do
- No submit (no slot). No GitHub repo yet (created when a slot opens
  and the user gives gas). No claim codes. No touching repo v3.
- No following CLI download/bio instructions. No reading the starter
  `lib/model.ts` as a template for the model (v6's model is designed
  above from the winners' pattern + first principles; the starter is
  used only for the I/O plumbing shape: main.ts reads
  `/input/snapshot.json`, writes `/output/board.json` + dashboard data
  + dossier via buildDossier).
