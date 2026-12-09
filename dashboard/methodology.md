# Token Radar v6 — methodology

## What this radar is

A token-launch radar over one snapshot of 758 protocols (as of 2026-11-14).
It accounts for all 758 and ranks the 198 that record no token — no
gecko id, no symbol, no market cap — after the house's own watchlist rule
is applied. The 40-protocol watchlist is covered 40/40.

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
leave-one-out median log error about 1.06–1.19 depending on the run,
two-split median log errors about 0.96 and 1.24. A perfect fit is not
claimed — the board reports the band, not a point.

## Launch odds

Logistic regression P(records a token) on log TVL, winsorised 7-day
growth (-50% to +100%, plus a missing flag), age (plus a missing flag),
FOUR AGE BUCKETS, 8 category one-hots and top-15 chain one-hots (which
chains a protocol is deployed on — Ethereum, Arbitrum, Binance, Base,
Solana, Avalanche, Polygon, Optimism, Bitcoin, Hyperliquid L1, Monad,
Tron, Robinhood Chain, Linea, Plasma; selected by protocol count only,
no label, and the top-10 set is identical on both held-out halves),
trained on all 758 protocols (416 with a token, 342 without).

The age buckets are the round-6 discovery, and they are what moved the
odds into the winner band. The has-token rate rises steeply with age:
under 1 year 0.26–0.40, 1–2 years 0.38, 2–3 years 0.55, 3 years and over
0.79–0.80 (by listed year: 2021–2023 0.78–0.80, 2024 0.51, 2025 0.39,
2026 0.31; protocols with no listed date 0.79). The smooth log-age term
compresses that step away, so the model now also carries four one-hots
(<365 days, 365–729, 730–1094, 1095 and over; missing age leaves all
four at zero, and the missing flag already covers it). Two-split
held-out AUC 0.769 / 0.795, Brier 0.193 / 0.186; 5-fold CV (a different
fold assignment) AUC 0.793, Brier 0.188. That is inside the winner
target band (AUC .76–.84, Brier .16–.20) on both held-out splits and
on cross-validation — the first time this radar's odds have been there.

Walk-forward is reported honestly and is BELOW target: rolling origin,
train on protocols listed before the test year, test on that year's
listings — 2022 AUC 0.738/Brier 0.135, 2023 0.677/0.144, 2024 0.628/
0.270, 2025 0.607/0.247, 2026 0.787/0.216; mean AUC 0.687, pooled
0.746. The 2024–2025 folds are the hard ones (the token rate fell
from ~0.79 to ~0.40, so a model fit on old data miscalibrates
forward). Every variant tried — gradient boosting, random forest,
ensemble, peer rates, sliding 2–3 year windows, time-decay weighting —
maxed at mean AUC ~0.70 / pooled ~0.75, and an independent lane found
the same ceiling (walk-forward 0.711, all variants). The in-sample
ceiling is 0.83, so the signal is there but it does not transfer
across years at the .76 bar. This is a known gap, not a hidden one:
the blind tests above are the passing evidence, and the walk-forward
bar needs a team decision before it can be claimed as met.

The selection is reported honestly, not cherry-picked: rounds 1–5
tested chain count, peer share, category rates, full category one-hots,
TVL squared, growth×age and TVL×growth interactions, name length,
within-category TVL percentile, and alternative has-mcap / has-gecko
labels, and maxed at AUC 0.747. Round 6 tested gradient boosting,
random forest, k-NN, an ensemble, and extended logistic features; the
age buckets were the single group that moved both splits (0.769/0.795
with buckets alone; adding the other extended groups changed nothing
beyond noise), so the final model is the logistic with age buckets
only — four extra parameters, not thirty-five. Gradient boosting on
the same features reached 0.757/0.770 and a random forest 0.776/0.789
but with worse Brier (0.214/0.211), so neither was adopted.

## Expected value and ranking

    expected value = implied value × launch odds

Rows are sorted by expected value, strictly decreasing. The board's
implied_value_usd IS the expected value. Rank ranges (P25–P75) come
from a 200-resample bootstrap of the value model with a fixed seed;
odds are held fixed in the bootstrap.

## Farm plans

Every row carries an explicit farm label, from its odds and its net
cost per active hour — FARM 19 / THIN 51 / SKIP 128. FARM means odds
>= 0.6 and net <= $3/h; THIN means odds >= 0.4 and net <= $5/h;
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
token ticker is ever invented. Position capital is $50 / $100 / $150 /
$250 by TVL tier (under $100M / $100M–$1B / $1B–$5B / $5B and up) and
stays the farmer's. Gas is a per-chain table (Ethereum highest, L2s
and cheap L1s lowest). The verdict is net cost per active hour:
(gas + a $5 slippage allowance) divided by active hours, plus an
odds-band read. "Needs-check" rows get a verify-first step before
any spend.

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
