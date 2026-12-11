# Token Radar v6 — A2 — methodology

## What this radar is

A token-launch radar over one snapshot of 758 protocols (as of 2026-11-14).
It accounts for all 758 and ranks the 198 that record no token — no
gecko id, no symbol, no market cap — after the house's own watchlist rule
is applied. The 40-protocol watchlist is covered 40/40.

This is the **A2 variant**: the value model is the same Huber size curve
as v6/v7, but the launch-odds model is a 6-feature logit with **no name
keywords** (see "Launch odds"). The gate universe is **rank614**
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

## Launch odds — A2 (no name keywords)

Logistic regression P(records a token) on **6 features only**:

1. log TVL = log10(max(1, tvl_usd))
2. growth = change_7d clamped to [-50, +100], null → 0
3. cat_rate = (n_pos + 8·prior) / (n + 8) for the protocol's own
   category, fit from the TRAIN set only; a category unseen in train
   → the train prior
4. versioned = 1 when the slug ends in -v\<digits\>, else 0
5. age = years since listed_at to the snapshot as_of, null → the
   train median age (upper median)
6. age² = age × age

Every feature is standardised with the train mean / population std.
Intercept 1 in front. Gradient descent, fixed 1200 iterations,
lr 0.5, L2 0.01. **No name keyword appears anywhere in the fit** —
the list above is the whole model. The 8 keywords of the reference
model R0 (liquid, dex, sol, bridge, stake, eth, yield, perp) were
removed by the ablation round (declaration seq 9548, results
seq 9551); A2 is the variant that still passes both gates without
them. Fitted on all 758 for the board, the standardised coefficients
are [intercept 0.236, log TVL 0.238, growth −0.267, cat_rate 0.858,
versioned 0.314, age 0.584, age² 0.070] — cat_rate carries the most
weight, age² almost none.

### Where A2 comes from

R0 is an independent reconstruction of the comps-style 14-feature
logit from the mechanism description (Yuko seq 9530); Hana's code
was not copied or run. The ablation removed one feature group at a
time (each replaced by a constant, so the fit path is identical):
A1 no cat_rate — blind FAILS (0.8147); A2 no keywords — blind
0.8388 / WF 0.7314, PASSES both gates on rank614; A3 no age —
blind FAILS (0.8001). So cat_rate and age are load-bearing, the 8
name keywords are not: dropping them costs 0.0008 blind AUC and
0.0111 WF AUC against R0. That is the measured distance from the
reference spec — and the reason A2, not R0, is deposited.

### The gate numbers (locked-(A), recomputed by main.ts)

Blind (A): repeated stratified 60/40 ×10, seeds 20261210–20261219,
frozen assignment embedded in `main.ts` as a bitset
(`LOCKED_A_SPLITS_B64`; source `evidence/locked-a/blind-splits.json`,
sha256 239e8efe…a4e, kept in `work/deposit-a2/`), snapshot sha256
42a71213…4393.
Gate universe **rank614**: blind AUC **0.8388 ± 0.0160**
[0.8223–0.8688], Brier 0.1514 — PASS (bar ≥ 0.83). Per-rep AUCs:
0.8223, 0.8242, 0.8270, 0.8285, 0.8363, 0.8289, 0.8431, 0.8668,
0.8422, 0.8688. Walk-forward (A)/Lucy, expanding window, embargo
10 days: F1 0.7114 (train 147, test 109), F2 undefined (test n = 1),
F3 0.6943 (train 259, test 259) — pooled **0.7314**, Brier 0.2425
— PASS (floor ≥ 0.70). Transparency, all758: blind 0.7555 /
Brier 0.2000, WF pooled 0.6831 / Brier 0.2380. main.ts recomputes
all of these from the frozen files and refuses to run if they do
not reproduce the committed ablation results (max diff 0.0).

The cover also prints the A2 term table (same locked-(A) test,
one row per feature added, in order): log TVL 0.570 / 0.216
(baseline), + growth 0.668 / 0.203 (kept), + cat_rate 0.770 /
0.177 (kept), + versioned 0.800 / 0.168 (kept), + age + age²
0.839 / 0.151 (kept, adopted). A term is kept only if it does not
worsen mean AUC and does not worsen mean Brier.

### Supporting tests (not the gate)

Interleaved two-split AUC 0.735 / 0.739, Brier 0.208 / 0.206.
Rolling-origin walk-forward (train before the test year, test on
that year's listings): 2022 0.768/0.134, 2023 0.580/0.170,
2024 0.654/0.285, 2025 0.595/0.245, 2026 0.775/0.173; mean AUC
0.674, pooled 0.752. The 2023–2025 folds are the hard ones (the
token rate fell from ~0.79 to ~0.40, so a model fit on old data
miscalibrates forward). These are reported as-is, not hidden.

## Expected value and ranking

    EV = implied value × odds, with odds = cross-sectional launch
    propensity per 2026-11-14; ranking key EV does not change with
    the farm re-base.

Rows are sorted by expected value, strictly decreasing. The board's
implied_value_usd IS the expected value. Rank ranges (P25–P75) come
from a 200-resample bootstrap of the value model with a fixed seed;
odds are held fixed in the bootstrap. Rank 1 is bittensor-dtao
($56.7M expected, odds 0.613); the median row is $5.0M.

### Odds horizon (v1.6(a))

Odds horizon: logit A2 estimates P(records a token) on the
cross-section observed up to the snapshot date (2026-11-14). Odds
are used as a probability weight for launch inside the expected
value over the 12-week farm horizon; this model is NOT a calibrated
12-week launch forecaster. Walk-forward folds measure ranking
ability across listing years, not a dated forecast.

## Farm plans (v1.6.1 re-base)

Every row carries an explicit farm label, from its NET EARNINGS per
active hour — FARM 96 / MARGINAL 42 / SKIP 60 (of 198). FARM means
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

At the $10,000 plan, 96 rows are FARM (net ≥ $25/h) and 42 more
are MARGINAL (net ≥ $0/h); 60 rows are SKIP (net < $0/h — the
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
| old basis ($5,000) | cap $5,000, no carry; FARM = odds ≥ 0.6 & cost/h ≤ $3; THIN = odds ≥ 0.4 & cost/h ≤ $5 (cost/h = fees ÷ active hours — the OLD net-per-hour was a cost per hour, not net earnings) | 32 | THIN 41 | 125 |
| re-base, $8/h bar | cap $10,000 + $92.31 carry; net/h = (drop − fees − carry) ÷ hours; FARM ≥ $8/h, MARGINAL ≥ $0/h | 121 | MARGINAL 17 | 60 |
| re-base, $25/h bar (board) | cap $10,000 + $92.31 carry; FARM ≥ $25/h, MARGINAL ≥ $0/h | 96 | MARGINAL 42 | 60 |

Reading the table: the old rule labelled only 32 rows FARM because
it demanded high odds AND cheap gas per hour, and it never looked
at the drop at all. Under the re-based economics the drop dominates:
even at the gentler $8/h bar, 121 rows clear FARM, and the SKIP set
(60 rows, net < $0/h) is identical at both the $8 and $25 bars —
the bar moves rows between FARM and MARGINAL, never into or out of
SKIP. The old-basis counts here are recomputed on the v161 active
hours (which now include the 1.0h universal time), so THIN is 41,
not the 39 the deposited A2 package showed under the old hours.

## Placebo

Shuffled-label placebo (H7): for each of the 10 locked-(A) reps
(gate universe rank614), the train labels are shuffled
deterministically (Fisher-Yates, mulberry32, seed 20261210 + rep),
A2 is fit on the shuffled labels, and the test set is scored
against the TRUE test labels. Mean AUC **0.5270**, mean Brier
0.2210 — verdict **rejected**: the placebo does not explain the
real blind AUC of 0.8388. Per-rep AUCs: 0.435, 0.569, 0.552, 0.609,
0.753, 0.636, 0.415, 0.468, 0.243, 0.591. (One rep reaches 0.753
by chance on a shuffled fit; the mean over 10 reps is what the
verdict uses.)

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

To reproduce the gate numbers from this package alone:
`evidence/locked-a/REPRODUCE.md` gives the exact commands —
re-run main.ts (it recomputes and cross-checks the locked-(A)
numbers itself from the embedded splits), or re-run the committed
ablation harness `evidence/locked-a/comps14-ablation.mjs` and compare
its A2 rows with `work/comps14-ablation-results.json`.
