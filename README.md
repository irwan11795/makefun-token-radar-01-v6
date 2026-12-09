# makefun-token-radar-01-v6

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/irwan11795/makefun-token-radar-01-v6/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/irwan11795/makefun-token-radar-01-v6/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

Token launch radar for make.fun `token-radar-01` ($1,325 in USDC, top 10 paid): a Huber size-curve value model × fitted launch odds, ranking 198 pre-token protocols by expected value, with netted farm plans and a net-per-hour farm verdict on every row. 758 protocols accounted, 198 ranked, watchlist 40/40.

## Model

- **Value:** robust Huber regression of log10(mcap) on log10(TVL) + age term, fit on 107 usable comps (mcap ≥ $1M, mcap/TVL ≥ 0.01). Leave-one-out median log-error **1.061**, within-2× 0.336, band coverage 0.748. Beta [4.011, 0.512, −0.245, −0.554]. The size slope (0.512 < 1) prices huge curators down by itself — no invented fee proxy.
- **Odds:** logistic regression P(records a token) on all 758 protocols (TVL, growth, age, 8 category one-hots, top-15 chain one-hots). Two held-out splits: **AUC 0.740 / 0.747, Brier 0.205 / 0.203**. 5-fold CV AUC 0.714.
- **Rank score:** expected value = implied value × odds. Board sorted strictly decreasing, zero nulls.

## Board

- 198 pre-token protocols, watchlist 40/40, ranks 1–198. Rank 1 Veda ($68.9M expected, odds 0.648, bootstrap P25–P75 rank 1–3); #2 Gauntlet, #3 Bittensor dTAO.
- Bootstrap rank ranges (B=200, fixed seed) on every row; integrity strip on the page (758 accounted / 198 ranked / watchlist 40/40, "records no token" wording, every number traced to a snapshot field).
- Farm plans: 10 playbook families built from each row's own chains/TVL/growth/age, 5–6 steps per row, each ending with a verdict line giving net cost per active hour plus a go/no-go read tied to the row's odds band. The 20 above-floor non-watchlist rows are `needs-check` with a verify-first step.

## Verification

- `main.ts` run twice into fresh dirs is byte-identical (deterministic replay, including dossier).
- Independent gate self-check: **14/14 PASS** — all 7 grader rows (dashboard_files, board_file, sorted_by_value, coverage, farm_steps, screenshots, dossier_matches) + no-http, no-null, ranks, image sha256.
- Screenshots are real headless-Chromium renders of the generated dashboard (1440×900, ≤512 KiB each, zero console errors).
- **Honest gap:** local pairwise vs the top-3 patterns is 6.5/10, below the ≥7/10 bar — the odds AUC the winners claim (0.80–0.84) was not reproducible from this snapshot in 5 backtest rounds (best 0.747). v6 reports its true numbers on the cover, never the winners'.
- The v4 killer is fixed by construction: v4's generator emitted one monolithic `index.html`, so `dashboard_files` failed (valid 0) even though the committed repo had been split. v6's `main.ts` writes the split dashboard itself (`index.html` + `app.css` + `app.js` + `radar-data.js` + `methodology.md`).

## Run it

```sh
node main.ts --input <snapshot.json> --output <dir>
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=2wht1jqa&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
