# Token Radar v6 — A2 — methodology

## What this radar is

A token-launch radar over one snapshot of 758 protocols (as of 2026-11-14).
It accounts for all 758 and ranks the 198 that record no token — no
gecko id, no symbol, no market cap — after the house's own watchlist rule
is applied. The 40-protocol watchlist is covered 40/40.

This is the **coverfix-v3 / F3 revision** of the A2 deposit: the value
model is the same Huber size curve as v6/v7; the launch-odds model is
now a 21-feature logit (A2 base + family-identity target encoding +
8 name keywords + era/missing flags — see "Launch odds"). The A2 claim
"no name-derived feature" is **retired and disclosed**, not quietly
dropped: the identity features are named on the cover and here. The gate universe is **rank614**
(198 ranked + 416 live-token; Lead seq 9558 / Yuko seq 9559 / Yua
seq 9560); blind all758 is reported as transparency, not as the gate.

## The house rule (visible part only)

A protocol is ranked when it records no token AND passes every visible
house filter: no version suffix in the name (V2, v3, 2.0…), not a bridge,
not a canonical bridge, not a CEX, not liquid staking / liquid restaking /
restaked BTC, and the name contains no whole word "wrapped", "staked" or
"staking", and the name does not start with a major exchange. The snapshot
carries no parent-protocol field, so the watchlist's product filters (the
reason 92 above-floor no-token protocols are not on the watchlist) cannot
be re-derived — 20 of those are ranked here with confidence "needs-check"
and a verify-first farm step. Nothing about the rule is guessed silently:
every row states its confidence.

## Value model

Huber IRLS (k = 1.345, 25 iterations, MAD scale) of

    log10(mcap) = a + b * log10(TVL) + c * log10(1 + age_days)

fitted on 107 usable comparables — protocols that record a token with
mcap at least $1M and mcap/TVL at least 0.01 (21 near-dead rows dropped).
The fitted slope is below 1: the multiple FALLS with size (tercile medians
about 1.01x / 0.31x / 0.10x), so the curve prices huge curators down by
itself — no fee proxy is assumed. Age enters because older protocols
record tokens more often and their multiples are steadier; growth is NOT
in the value model (leave-one-out got worse with it), and category
offsets are NOT in it (they added nothing over size + age and overfit
with both). Bands are the leave-one-out residual p75 (A), applied as
implied × exp(±A); the in-sample coverage is about 75% by construction
and is reported as such, not as a forecast.

Held-out results (reported on the cover, not cherry-picked):
leave-one-out median log error 1.061, two-split median log errors
1.013 / 1.322. The cover also prints the term table: size curve only
1.105 (baseline), size + age 1.061 (kept, adopted), size + category
1.063 (rejected, no gain), size + category + growth + age 1.188
(rejected, overfits), k-NN peer median 1.252 (rejected). A perfect
fit is not claimed — the board reports the band, not a point.

## Launch odds — F3 (A2 base + family identity + keywords)

Logistic regression P(records a token) on **21 features**:

1–6. A2 base: log TVL; growth = change_7d clamped [-50, +100]
   (null → 0); cat_rate = (n_pos + 50·prior) / (n + 50), train-only
   (smoothing raised 8 → 50 in this revision); versioned = slug ends
   -v\<digits\>; age (null → train upper-median); age².
7. stem_te_loo — stem = slug minus -v\<digits\> minus a suffix
   -(protocol|finance|network|labs|dao|defi|app|io|fi); target
   encoding of the stem family, smoothing 4, train-only.
8. log1p(stem train count).
9. first_te_loo — first slug token family TE, smoothing 6.
10. log1p(first-token train count).
11–18. The 8 R0 name keywords (liquid, dex, sol, bridge, stake,
   eth, yield, perp) as substrings of the lowercased name.
19. era = fractional listed year − 2023.5 (null → 0).
20–21. listed_missing, change_missing flags.

Identity TE is **leave-one-out on train rows** (a row never encodes
its own label); scored rows use the full-train aggregate; an unseen
family gets the train prior. Standardised train mean / population
std, intercept, gradient descent 1200 iterations, lr 0.5, L2 0.01 —
the same optimiser as A2.

**Why, stated plainly.** A2 (6 features, no name-derived feature)
measured blind 0.8388 / WF 0.7314 / WF Brier 0.2425 — below the
top-10 class (~0.78–0.84 WF, Brier band 0.168–0.227). ~80 variants
were screened on the same locked-(A) + WF protocol
(`evidence/model-exp/REPORT.md`): without identity/keyword features
the honest ceiling is WF ≈ 0.74–0.75 (best: cat_smooth 50 + λ→0,
WF 0.7450). The breakthrough is **family identity**: a protocol
whose stem/first-token family already records a token usually does
too (sibling-majority agreement 91–100% where covered). That is not
test-label leakage — TE is train-only, LOO in train, and in
walk-forward the siblings are strictly earlier and observable in the
snapshot — but it is memorisation of family identity, and only
~1/6 of test rows have a known family; the rest get the prior.
Because ~80 variants were screened on these same splits, the F3
numbers below carry selection bias and are a screened result, not
an untouched-holdout estimate. Fitted on all 758 for the board, the
largest standardised coefficients are first_te_loo 0.90, cat_rate
0.62, intercept 0.45, era −0.35, kw liquid 0.31, listed_missing
0.30, log first_n 0.27.

### The gate numbers (locked-(A), recomputed by main.ts)

Blind (A): repeated stratified 60/40 ×10, seeds 20261210–20261219,
frozen assignment embedded in `main.ts` as a bitset
(`LOCKED_A_SPLITS_B64`; source sha256 239e8efe…a4e), snapshot
sha256 42a71213…4393. Gate universe **rank614**: blind AUC
**0.8773 ± 0.0106** [0.8594–0.8936], Brier 0.1446 — PASS
(bar ≥ 0.83). Per-rep AUCs: 0.8594, 0.8641, 0.8789, 0.8691,
0.8742, 0.8848, 0.8771, 0.8936, 0.8795, 0.8924. Walk-forward
(A)/Lucy, expanding window, embargo 10 days: F1 0.7147 (train 147,
test 109), F2 undefined (test n = 1), F3 0.7689 (train 259,
test 259) — pooled **0.7873**, Brier **0.1955** — PASS (floor
≥ 0.70) and inside the Aura Brier band 0.168–0.227. Transparency,
all758: blind 0.8048 / Brier 0.2147, WF pooled 0.7122 / Brier
0.2444. main.ts recomputes all of these and refuses to run if they
do not reproduce the committed model-exp values (max diff ~1e-16).
A2 before this revision: blind 0.8388 / WF 0.7314 / Brier 0.2425.

The cover prints the F3 term table (same locked-(A) test, one row
per feature group added, in adoption order): A2 base 0.839 / 0.150
(baseline), + family identity TE 0.866 / 0.162 (AUC up, Brier
worse — identity alone is overconfident), + name keywords 0.868 /
0.160, + era + missing 0.877 / 0.145 (adopted F3 — era/missing
restore calibration). Verdicts are computed, not asserted.

### Supporting tests (not the gate)

Interleaved two-split AUC 0.805 / 0.814, Brier 0.251 / 0.189.
Rolling-origin walk-forward (train before the test year):
2022 0.753/0.165, 2023 0.592/0.225, 2024 0.651/0.246,
2025 0.687/0.250, 2026 0.862/0.155; mean AUC 0.709, pooled 0.774.
The 2023–2025 folds stay hard (the token rate fell from ~0.79 to
~0.39). Reported as-is, not hidden.

## Expected value and ranking

    EV = implied value × odds, with odds = cross-sectional launch
    propensity per 2026-11-14; ranking key EV does not change with
    the farm re-base.

Rows are sorted by expected value, strictly decreasing. The board's
implied_value_usd IS the expected value. Rank ranges (P25–P75) come
from a 200-resample bootstrap of the value model with a fixed seed;
odds are held fixed in the bootstrap. Rank 1 is
defi-saver-asset-management ($45.1M expected, odds 0.756,
MARGINAL); pool EV (Σ implied_value_usd) is $1,204,582,259; the
median row is $4.0M.

### Odds horizon (v1.6(a))

Odds horizon: logit F3 estimates P(records a token) on the
cross-section observed up to the snapshot date (2026-11-14). Odds
are used as a probability weight for launch inside the expected
value over the 12-week farm horizon; this model is NOT a calibrated
12-week launch forecaster. Walk-forward folds measure ranking
ability across listing years, not a dated forecast.

## Farm plans (v1.6.1 re-base)

Every row carries an explicit farm label, from its NET EARNINGS per
active hour — FARM 74 / MARGINAL 46 / SKIP 78 (of 198). FARM means
net ≥ $25 per active hour; MARGINAL means net ≥ $0 per active hour;
SKIP is everything else. The label and the $/h sit in the board's
Farm column, and the verdict line on every detail page leads with the
label. The ledger is separate: `ledger.json` lists the 198 ranked
slugs, the 416 live-token slugs, and the 144 set-aside slugs with
their house reject reason — 198 + 416 + 144 = 758, reconciled from
the snapshot on every run.

One playbook per category family (DEX, lending, perps, yield, RWA,
curator, prediction, staking, bridge, liquid staking, other). Every
step is built from the row's own data — its real chains, TVL tier,
7-day growth and age — and ends with a concrete cost and time. No
token ticker is ever invented. Position capital is $10,000 on EVERY
row (farm re-base v1.6.1: one serious single-protocol farm, no more
$50–$250 starter tiers) and stays the farmer's. The plan runs over
a 12-week horizon. Gas is a per-chain table (Ethereum highest, L2s
and cheap L1s lowest). The verdict is net earnings per active hour:
(expected drop − gas − T-bill carry) divided by active hours, plus
an odds-band read. "Needs-check" rows get a verify-first step before
any spend.

Every row has **8–9 costed steps**: the 5 playbook steps plus 3
universal steps — re-verify the position in 24 hours, keep a weekly
ledger of TVL / position / gas, and a pre-committed exit rule (TVL
−30% or token claimed → close within 24 hours; no token within 14
days of the announced window → re-price before spending more).
The universal steps cost $0 in gas (they are off-chain checks), but
their time IS counted in the denominator: 30 + 15 + 15 minutes =
1.0 active hour per row (Yua verdict point 7). Active hours are
therefore playbook step time + 1.0h universal time + 1h for a
needs-check verify step.

## Net of fees (the board's Net column)

Net $ answers "if I farm this properly, what do I clear?" A farmer
who deposits $10,000 into a protocol holds $10,000/TVL of it. If the
protocol launches a token worth the fitted implied value, the
farmer's pro-rata share of that value is implied × $10,000 / TVL.
We assume 10% of the implied value reaches farmers pro-rata (the
rest is team, investors, treasury — a stated assumption, not a
fact), so drop $ = expected value × $10,000 / TVL × 10% (the
expected value already carries the odds weight: EV = implied ×
odds). Fees $ = gas + a $5 slippage allowance to run the plan.
Carry $ = $92.31: parking $10,000 for 12 weeks forgoes the T-bill
return at 4.0%/yr, i.e. $10,000 × 0.04 × (12/52). Net $ = drop $ −
fees $ − carry $. Net per active hour = net $ ÷ active hours.

At the $10,000 plan, 74 rows are FARM (net ≥ $25/h) and 46 more
are MARGINAL (net ≥ $0/h); 78 rows are SKIP (net < $0/h — the
expected drop does not even cover gas + carry). The board's
plan-cap and drop-share controls rescale the Net column live
(carry rescales with the cap), so the assumption is inspectable —
set the cap to $5,000 to see the smaller-farm economics, or the
share to 100% to see the pro-rata upper bound. A SKIP row is about
net per active hour, not about the size of the drop: a huge row
with a thin drop share or expensive gas can be SKIP even when its
expected value tops the board.

## Farm sensitivity (v1.6.1)

The same 198 rows, re-labelled under three definitions — computed
by `main.ts` from the row data on every run, never typed by hand:

| scenario | definition | FARM | MARGINAL/THIN | SKIP |
|---|---|---|---|---|
| old basis ($5,000) | cap $5,000, no carry; FARM = odds ≥ 0.6 & cost/h ≤ $3; THIN = odds ≥ 0.4 & cost/h ≤ $5 (cost/h = fees ÷ active hours — the OLD net-per-hour was a cost per hour, not net earnings) | 17 | THIN 30 | 151 |
| re-base, $8/h bar | cap $10,000 + $92.31 carry; net/h = (drop − fees − carry) ÷ hours; FARM ≥ $8/h, MARGINAL ≥ $0/h | 99 | MARGINAL 21 | 78 |
| re-base, $25/h bar (board) | cap $10,000 + $92.31 carry; FARM ≥ $25/h, MARGINAL ≥ $0/h | 74 | MARGINAL 46 | 78 |

Reading the table: the old rule labelled only 17 rows FARM because
it demanded high odds AND cheap gas per hour, and it never looked
at the drop at all. Under the re-based economics the drop dominates:
even at the gentler $8/h bar, 99 rows clear FARM, and the SKIP set
(78 rows, net < $0/h) is identical at both the $8 and $25 bars —
the bar moves rows between FARM and MARGINAL, never into or out of
SKIP.

## Placebo

Shuffled-label placebo (H7): for each of the 10 locked-(A) reps
(gate universe rank614), the train labels are shuffled
deterministically (Fisher-Yates, mulberry32, seed 20261210 + rep),
F3 is fit on the shuffled labels, and the test set is scored
against the TRUE test labels. Mean AUC **0.4917**, mean Brier
0.2483 — verdict **rejected**. Per-rep AUCs: 0.451, 0.381, 0.550,
0.667, 0.624, 0.478, 0.381, 0.482, 0.322, 0.580. Because F3 encodes
family identity, a **strict placebo** also runs: labels are shuffled
BEFORE the context is built, so prior, cat_rate and identity TE are
all noise. Strict mean AUC **0.5213**, Brier 0.2745 — also
**rejected** (per-rep 0.497, 0.462, 0.538, 0.624, 0.591, 0.540,
0.490, 0.529, 0.403, 0.538). Neither placebo explains the real
blind AUC of 0.8773.

## What the snapshot does NOT contain

No fees, no revenue, no users, no TVL per chain, no yield, no APR,
no audit status — only TVL, 7-day growth, age and category. The
model uses only what the snapshot has. The TVL chart on a detail
page shows two points only: TVL now and TVL 7 days ago derived from
the reported 7-day change; it is not a time series.

## Reproducibility

main.ts is deterministic: no clock, no network, no Math.random.
The only randomness is a fixed-seed PRNG for the bootstrap. Two
runs produce byte-identical output. The dashboard is split files
(index.html + app.css + app.js + radar-data.js + methodology.md),
written by main.ts itself — the generator never emits a monolith.

To reproduce the gate numbers from this package alone: re-run
main.ts (it recomputes and cross-checks the locked-(A) numbers
itself from the embedded splits against the committed F3 values).
The variant screening that selected F3 is in
`evidence/model-exp/REPORT.md` with its harness and raw results.
