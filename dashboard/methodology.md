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
8 category one-hots and top-15 chain one-hots (which chains a protocol
is deployed on — Ethereum, Arbitrum, Binance, Base, Solana, Avalanche,
Polygon, Optimism, Bitcoin, Hyperliquid L1, Monad, Tron, Robinhood
Chain, Linea, Plasma; selected by protocol count only, no label, and
the top-10 set is identical on both held-out halves), trained on all
758 protocols (416 with a token, 342 without). Two-split held-out AUC
0.740 / 0.747, Brier 0.205 / 0.203. That is the honest number: the
0.80–0.84 AUC / 0.16–0.17 Brier some top entries claim was NOT
reproducible from this snapshot with any feature set we tested (chain
count, peer share, category rates, full category one-hots, TVL squared,
growth×age and TVL×growth interactions, name length, within-category
TVL percentile, and alternative has-mcap / has-gecko labels were all
tried — the best alternative reached 0.747; chain count alone added
nothing, but which chains added +0.02/+0.04 AUC on both splits), so
this radar reports its own true held-out numbers and does not copy
theirs.

## Expected value and ranking

    expected value = implied value × launch odds

Rows are sorted by expected value, strictly decreasing. The board's
implied_value_usd IS the expected value. Rank ranges (P25–P75) come
from a 200-resample bootstrap of the value model with a fixed seed;
odds are held fixed in the bootstrap.

## Farm plans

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
