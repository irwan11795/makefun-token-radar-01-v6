# REPRODUCE — A2 gate numbers (condition (b) of Yua seq 9556)

How to reproduce the A2 locked-(A) numbers from this package alone,
with no room attachment and no trust in the reporter.

## The claim

| Test | Universe | Number | Bar | Result |
|---|---|---|---|---|
| Blind (A) mean AUC | rank614 | **0.8388** ± 0.0160 [0.8223–0.8688], Brier 0.1514 | ≥ 0.83 | PASS (+0.0088) |
| Walk-forward (A)/Lucy pooled AUC | rank614 | **0.7314**, Brier 0.2425 | ≥ 0.70 | PASS (+0.0314) |
| Blind (A) mean AUC | all758 (transparency) | 0.7555, Brier 0.2000 | — | — |
| Walk-forward (A)/Lucy pooled AUC | all758 (transparency) | 0.6831, Brier 0.2380 | — | — |

Gate universe rank614 (Lead seq 9558 / Yuko seq 9559 / Yua seq 9560).
Both gates must pass in the SAME universe; all758 is transparency only.

## Frozen inputs (verify the shas first)

The two locked-a JSONs are NOT shipped in this package (round-2
rebuild: together ~9,273 counted lines, and the graded run must not
depend on them). They are kept as evidence in
`work/deposit-a2/evidence/locked-a/` (also `work/locked-split/`):

```sh
sha256sum work/deposit-a2/evidence/locked-a/blind-splits.json
# 239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e
sha256sum work/deposit-a2/evidence/locked-a/comps14-ablation-results.json
# c5330d161aaf399749cc6d6d1f5661a4413e504c65ed27be35c299f112bf24c8
sha256sum <snapshot.json>   # the kit input snapshot
# 42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393
```

The frozen assignment is embedded in `main.ts` as a bitset
(`LOCKED_A_SPLITS_B64`, 950 bytes) + committed values
(`LOCKED_A_COMMITTED`); decoding it rebuilds the 10 reps exactly
— verified offline, see `REBUILD.md` § Ronde 2. At runtime `main.ts`
checks the blob sha (`LOCKED_A_BLOB_SHA`), the snapshot sha, and
cross-checks its recomputed numbers against the committed values.

The snapshot is the sealed kit input (`token-radar-01-kit/input/snapshot.json`,
as of 2026-11-14, DefiLlama fetched 2026-11-14T01:18:33.201Z). No other
snapshot reproduces these numbers.

## Method 1 — re-run main.ts (fastest, self-checking)

```sh
cd <this package>
MAKEFUN_OUTPUT_DIR=/tmp/a2-repro node main.ts --input <snapshot.json>
```

`main.ts` recomputes the locked-(A) blind + WF (A)/Lucy numbers itself
(`oddsLockedA`) from the splits EMBEDDED in `main.ts`
(`LOCKED_A_SPLITS_B64` bitset, decoded by `decodeLockedASplits`) and
the snapshot, verifies the blob sha + snapshot sha, cross-checks its
numbers against the committed values embedded alongside
(`LOCKED_A_COMMITTED`), and **refuses to run**
if the max diff exceeds 1e-3. Expected stdout lines:

```
odds locked-(A) rank614: blind AUC 0.8388 ± 0.0160 [0.8223–0.8688] Brier 0.1514 | WF pooled 0.7314 Brier 0.2425 (cross-check max diff 0.0e+0)
odds locked-(A) all758 (transparency): blind AUC 0.7555 Brier 0.2000 | WF pooled 0.6831 Brier 0.2380
```

The full per-rep / per-fold tables are in the generated
`dashboard/radar-data.js` under `meta.oddsLockedA` (also in
`work/validation.json`), and the per-rep AUCs are:
0.8223, 0.8242, 0.8270, 0.8285, 0.8363, 0.8289, 0.8431, 0.8668,
0.8422, 0.8688. WF folds rank614: F1 0.7114 (train 147, test 109),
F2 undefined (test n = 1), F3 0.6943 (train 259, test 259).

Two runs are byte-identical (`diff -r` over the output dirs is empty).

## Method 2 — re-run the committed ablation harness

```sh
node evidence/locked-a/comps14-ablation.mjs
```

It prints the blind (A) and WF (A)/Lucy tables for R0/A1/A2/A3 in both
universes, and writes its results file. Compare its `A2 C1 no-keywords`
rows with `work/comps14-ablation-results.json` (the harness reads the
frozen splits from `work/locked-split/blind-splits.json`, not from this
package — see the absolute paths at the top of the script):

- `blind.rank614['A2 C1 no-keywords']`: meanAUC 0.8388158728461473,
  sdPopAUC 0.0159652231196997, meanBrier 0.1513815436979765.
- `wf.rank614['A2 C1 no-keywords']`: pooledAUC 0.7314253779634096,
  pooledBrier 0.24251061757858908, pooledN 369.
- `blind.all758['A2 C1 no-keywords']`: meanAUC 0.7554878576209243.
- `wf.all758['A2 C1 no-keywords']`: pooledAUC 0.6830765753889035.

The harness's own run logs are committed as
`evidence/locked-a/comps14-ablation-run1.log` and `-run2.log`
(byte-identical, sha256 `3959650c…` for the log; results sha256
`c5330d161aaf399749cc6d6d1f5661a4413e504c65ed27be35c299f112bf24c8`).

## What A2 is (condition (e) of Yua seq 9556)

The A2 feature list is the whole model — see `A2_FEATURES` in `main.ts`
and `dashboard/methodology.md` § "Launch odds — A2". Six features:
log TVL, 7d growth clamp (-50, +100, null → 0), cat_rate
((n_pos + 8·prior)/(n + 8), train-only), versioned (slug ends -v\<digits\>),
age (years, null → train median, upper median), age². Standardised
train mean / population-std. fitLogit λ = 0.01, 1200 iters, lr 0.5.
**No name keyword appears anywhere in the fit.** The 8 keywords of the
reference model R0 (liquid, dex, sol, bridge, stake, eth, yield, perp)
were removed by the ablation; dropping them costs 0.0008 blind AUC and
0.0111 WF AUC against R0 (blind 0.8396 / WF 0.7425). R0 is attached as
the ablation reference (`work/comps14-ablation-results.json`, R0 rows)
— it is not the deposited model.

## Protocol (so a recount cannot drift)

- Blind (A): repeated stratified 60/40 ×10, seeds 20261210–20261219,
  stratification label × listing era, group-aware strip `-v<digits>`,
  train ~455 / test ~303 per rep on all758 (test ~242–251 on rank614).
- WF (A)/Lucy: expanding window, cutoffs 2023-12-31 / 2024-12-31,
  boundary train to 2025-01-13 / test from 2025-01-23, embargo 10 days.
- No tuning on (A): the A2 feature list was fixed by the ablation
  declaration (room seq 9548) before any number was seen.
