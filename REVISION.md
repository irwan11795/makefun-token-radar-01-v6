# REVISION — Token Radar v6 A2 → v161 (farm re-base v1.6.1)

**Date:** 10 December 2026, ~17:00 WIB (INTI + dashboard) and
~17:15–17:30 WIB (evidence pass 2b: gatecheck, feature-test,
screenshots, consolidation). Final evidence pass (subagen bukti
2c): ~18:10–18:35 WIB — regenerate + gatecheck + feature-test +
screenshots + thumbnail + this consolidation (1d–1h). **Package:**
`~/workspace/makefun/token-radar-v6/work/rebuild-a2-v161/`
**Basis:** `work/rebuild-a2/` (A2 deposit package, repo
irwan11795/makefun-token-radar-01-v6 @ abd43dec) copied, then the
farm re-base below applied by recorded write/edit in this session.
No commit, no room post, no upload, no submit, no bundle from this
task (bundle is the parent's step). `work/rebuild-a2/` and the v3/v4
repos were not touched. Kit level 63 was not used; the run used kit
185 (`~/workspace/makefun/token-radar-01-kit-185/token-radar-01-kit/`,
snapshot sha `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`).

## Why this revision exists

The formal A2 deposit was judged by Yua **TOLAK 49/100** (verdict
#grading-revisi seq 9691): hard gate H6 failed because the farm was
still the old definition, not gate v1.6.1. Gate v1.6.1 (applies to
ALL lanes): farm bar **Farm now ≥ $25/hour** and **Marginal ≥ $0/hour**,
capital **$10,000**, horizon **12 weeks**, T-bill carry **4.0%/yr**
on deployed capital.

## What did NOT change (still standing)

- **H3 rank614:** blind meanAUC `0.8388158728461473`, WF pooledAUC
  `0.7314253779634096` — reproduced EXACTLY (see verification).
- Splits/sha chain: splits sha `239e8efe…`, blob sha `21f848b6…`,
  snapshot sha `42a71213…`.
- **H8 bootstrap** (B=200, seed 20261209) and the **A2 odds model**
  (6 features, no name keywords) — untouched. `fitA2` gained only an
  optional `y` parameter for the placebo; its default path
  (`train.map(hasToken)`) is unchanged, so `oddsLockedA` and the
  cross-check are byte-identical logic.
- Ranking: board still sorted by EV (implied × odds), 198 rows,
  ledger 758 = 198 + 416 + 144, watchlist 40/40.

## Farm re-base design (v1.6.1)

Constants in `main.ts` (computed in code, never a hardcoded result):

- `FARM_CAP_USD = 10000`, `FARM_HORIZON_WEEKS = 12`,
  `TBILL_RATE = 0.04`
- `CARRY_USD = FARM_CAP_USD * TBILL_RATE * (FARM_HORIZON_WEEKS / 52)`
  = `92.3076923076923…` (displayed `$92.31`)
- `DROP_SHARE = 0.10` (unchanged)

Per-row formulas (`buildFarmPlan`, all in `main.ts`):

- `capital_usd = 10000` on EVERY row — the old `capitalFor()` tier
  function ($50/$100/$150/$250 by TVL) is DELETED. Step text shows
  `{capital}` = `$10000`; `cost_range` is now
  `about $10,0XX–$10,0XX all-in ($10000 position capital plus gas)`.
- `drop_usd = expected_value × (10000 / TVL) × 0.10`, where
  expected_value is the board's displayed `rank_score` (implied × odds).
- `fees_usd = gasTx × gas mid + $5` (unchanged gas model).
- `carry_usd = 92.307692…` (full precision in `meta.carryUsd` and
  `validation.json`; `$92.31` in board rows and verdict text).
- `net_usd = drop_usd − fees_usd − carry_usd`.
- `active_hours` = playbook step time (1h / 0.5h / 0.25h per step
  text, as before) + **1.0h for the 3 universal steps**
  (30 + 15 + 15 min — previously NOT counted; Yua verdict point 7)
  + 1h if needs-check. Universal steps still cost $0 gas (off-chain
  checks); only their TIME now enters the denominator.
- `net_per_hour = net_usd / active_hours` — NET EARNINGS per active
  hour. This is the key change: the old definition showed
  `gasNet / activeHours`, i.e. the COST per hour, which is why the
  old FARM bar was $3/h.
- Labels: `FARM` if net_per_hour ≥ 25; `MARGINAL` if ≥ 0; else
  `SKIP`. **THIN is deleted** everywhere (BoardRow, farmLabelCounts,
  `meta.farmLabels`).
- Verdict text starts exactly `Verdict: FARM — ` /
  `Verdict: MARGINAL — ` / `Verdict: SKIP — ` (gatecheck verifies
  the prefix), then
  `about $X.XX net per active hour (expected drop $… − gas $… −
  T-bill carry $92.31 on $10,000 over 12 weeks; your $10,000
  position capital stays yours). ` + the existing odds-band read.
- `BoardRow` gains `active_hours` (number) and `carry_usd`
  (number); `capital_usd` = 10000 on all rows.
- `meta`: `planCapUsd = 10000`, plus `farmCapitalUsd: 10000`,
  `farmHorizonWeeks: 12`, `tbillRate: 0.04`, `carryUsd` (full
  precision), `farmLabels: {FARM, MARGINAL, SKIP}`,
  `farmSensitivity`, `placebo`. The header comment in `main.ts`
  (old lines ~58–84) was rewritten to the new definition.

## New farm counts (this run)

| label | rows |
|---|---|
| FARM (net ≥ $25/h) | **96** |
| MARGINAL (net ≥ $0/h) | **42** |
| SKIP (net < $0/h) | **60** |
| total | 198 |

Net-per-hour range: min `−$23.72/h`, max `+$175.87/h`, median
`+$23.52/h`. FARM rows span `$25.52–$175.87/h`.

Honest note, not a defect: the top-EV rows are NOT FARM under the
re-base — rank 1 bittensor-dtao is MARGINAL ($12.02/h; drop $150.90
− gas $7.50 − carry $92.31 = net $51.09 over 4.25h), rank 2 USDD
and rank 3 Veda are SKIP (−$13.35/h and −$17.30/h). Huge-TVL rows
earn only a small pro-rata drop on $10,000 while paying the full
$92.31 carry, so the carry punishes them hardest. The farm verdict
and the EV ranking measure different things by design (see
`dashboard/app.js`: "A top-EV row can be Skip").

## Farm sensitivity (computed by main.ts from the row data)

| scenario | definition | FARM | MARGINAL/THIN | SKIP |
|---|---|---|---|---|
| oldBasis5000 | cap $5,000, no carry; FARM = odds ≥ 0.6 & cost/h ≤ $3; THIN = odds ≥ 0.4 & cost/h ≤ $5 (cost/h = fees ÷ active hours) | 32 | THIN 41 | 125 |
| rebaseBar8 | cap $10,000 + carry $92.31; net/h = (drop − fees − carry) ÷ hours; FARM ≥ $8/h, MARGINAL ≥ $0/h | 121 | MARGINAL 17 | 60 |
| rebaseBar25 (board) | cap $10,000 + carry $92.31; FARM ≥ $25/h, MARGINAL ≥ $0/h | 96 | MARGINAL 42 | 60 |

Reading: the old rule never looked at the drop at all (odds + gas
cost only), so it labelled just 32 FARM. Under re-based economics
the drop dominates: even at the gentler $8/h bar, 121 rows clear
FARM. The SKIP set (60 rows, net < $0/h) is identical at the $8
and $25 bars — the bar moves rows between FARM and MARGINAL, never
into or out of SKIP. The old-basis counts here are recomputed on
the v161 active hours (which now include the 1.0h universal time),
so THIN is 41, not the 39 the deposited A2 package showed under
the old hours. Stored in `meta.farmSensitivity` and
`validation.json` (`farmSensitivity`); table also in
`dashboard/methodology.md`.

## Placebo (H7)

`oddsPlacebo(all, rank614Set, asOf, splits)`: for each of the 10
locked-(A) reps (rank614), train labels shuffled deterministically
(Fisher-Yates with the existing `mulberry32`, seed `20261210 + rep`,
rep 1–10), A2 fit on the shuffled labels via the new optional `y`
parameter of `fitA2`, test scored against the TRUE test labels.

- **meanAUC 0.5270370083672214, meanBrier 0.22103716990383787,
  verdict `rejected`** (meanAUC < 0.83).
- Per-rep AUC: rep 1 `0.4346`, rep 2 `0.5694`, rep 3 `0.5517`,
  rep 4 `0.6087`, rep 5 `0.7528`, rep 6 `0.6361`, rep 7 `0.4154`,
  rep 8 `0.4678`, rep 9 `0.2431`, rep 10 `0.5908`.
- Per-rep Brier: `0.2283, 0.2134, 0.2137, 0.2170, 0.2102, 0.2106,
  0.2261, 0.2206, 0.2507, 0.2197`.
- Mean ≈ 0.5 as expected (Yuri v1.7 reported 0.5153). One rep
  reaches 0.7528 by chance on a shuffled fit; the verdict uses the
  mean over 10 reps. Stored in `meta.placebo` and
  `validation.json` (`placebo`); described in `methodology.md`.

## Methodology.md (rewritten sections)

- "Farm plans" → v1.6.1 rules ($10,000 every row, 12 weeks,
  carry $92.31, bars $25/$0, universal-step time counted).
- "Net of fees" → net = drop − gas − carry; net/h = net ÷ hours.
- New: "Farm sensitivity (v1.6.1)" (table above, with run numbers),
  "Placebo" (numbers above), "Odds horizon (v1.6(a))" with the exact
  required wording: odds are the cross-sectional launch propensity
  per 2026-11-14 used as a probability weight over the 12-week farm
  horizon; the model is NOT a calibrated 12-week launch forecaster;
  walk-forward folds measure ranking ability across listing years,
  not a dated forecast.
- "Expected value and ranking" → explicit EV definition:
  `EV = implied value × odds, with odds = cross-sectional launch
  propensity per 2026-11-14; ranking key EV does not change with
  the farm re-base.`
- All traces of the old definition removed from the live text
  ($1,000 plan, $3/$5 per hour, THIN as a label). THIN survives
  only inside the historical old-basis sensitivity row and the note
  explaining 41 vs 39.

## Verification (this session)

Run from a scratch copy (package untouched during the run):
`cp -r <package> /tmp/v161-test && cd /tmp/v161-test &&
MAKEFUN_OUTPUT_DIR=/tmp/v161-out node main.ts --input
<kit-185>/input/snapshot.json` — **exit 0**.

- **H3 exact:** rank614 blind meanAUC `0.8388158728461473`,
  WF pooledAUC `0.7314253779634096`; all758 blind
  `0.7554878576209243` / WF `0.6830765753889035`; cross-check max
  diff `0.0e+0` (pass). Value LOO medLogErr 1.061; odds two-split
  AUC 0.735/0.739.
- **Board/ledger:** 198 rows, watchlist 40/40, ledger
  758 = 198 + 416 + 144. Steps 8–9 per row, all step lengths
  20–600 chars. All rows `capital_usd = 10000`,
  `carry_usd = 92.31`; every verdict starts with
  `Verdict: <label> — `; `net_usd = drop − fees − carry` and
  `net_per_hour = net / active_hours` hold on all 198 rows (±0.02
  rounding); label rule holds on all 198 rows.
- **Dossier (FINAL, subagen bukti 2c):** text `65,505 / 65,536` B
  (was `65,475` in the 2b pass and `65,527` at 1d — the text shifts
  as `app.js`/`app.css` change, because the dashboard sources are
  embedded in the dossier text up to the 65,536-byte truncation
  point; the 1d–1h dashboard edits moved it to 65,505 B);
  contains `sensitivity`, `placebo`, `T-bill`, `carry`
  (methodology.md appears in full in the dossier text;
  `radar-data.js` is truncated by the cap, as expected).
  Dossier `images` are the FINAL re-rendered screenshots
  (board 1440×1060, detail/model 1440×900) with matching sha256.
  Dossier file: 1,351,242 B.
- **Determinism (final evidence pass 2c):** three runs from the
  same scratch copy (`/tmp/v161-final` → `/tmp/v161-out-final`,
  `/tmp/v161-out-final2`, `/tmp/v161-out-final3`): run 2 vs run 3
  `diff -r` EMPTY (byte-identical, all four outputs incl.
  dossier). Run 1 → run 2 differ ONLY in `dossier.json` images
  (run 2 embeds the re-rendered screenshots — expected, not
  nondeterminism). All four generated files (`board.json`,
  `dossier.json`, `ledger.json`, `validation.json`) in the package
  are byte-identical to the run-2 outputs (`cmp` clean).
- **Package hygiene:** package contains NO `dashboard/radar-data.js`
  and NO `work/validation.json` (both generated; `.gitignore` covers
  them, but kit-check counts files in the directory — verified absent).

## Package files + sha256

Recomputed in the FINAL evidence pass 2c (`sha256sum`, all package
files except this file itself — its own hash changes when this list
is written; `evidence/duels-v161/__pycache__` excluded as
bytecode). NOTE: the 2b list below was stale for several files
(`main.ts` listed `1b7e3043…` vs actual `c9a8f907…`,
`board.json` listed `d26c05ec…` vs actual `45ecd9e4…`) — the
hashes below are the fresh recompute and self-check clean (see
below). Unchanged since the 2b list: `.gitignore`, `LICENSE`,
`READINESS.md`, `README.md`, `REBUILD.md`, `ledger.json`,
`validation.json`, `dashboard/index.html`,
`dashboard/methodology.md`, `evidence/locked-a/*`,
`feature-test-a2.py`, `gatecheck.py`, `vendor/makefun-board.ts`.
Changed in 1d–1h / final pass: `main.ts` (c9a8f907…, 1d
+rank_p10/p90 — the hash the task states), `board.json`
(+rank_p10/p90), `dossier.json` (text 65,505 B, new screenshots),
`dashboard/app.css` + `dashboard/app.js` (1d–1h),
`gatecheck-report.md` (final 20/20 run), `feature-test-report.json`
+ 4 tab PNGs (final 18/18 run), `screenshots/*.png`
(re-rendered: board 1440×1060), `shots-a2.py` (1g board
viewport 1440×1060). `evidence/duels-v161/*` (HOLD-note,
assignments, judge-runner, raw A1 attempts, run-summary) is now
listed — it was present but unlisted in the 2b list.

```
779725ce0e92e471f085d0d49d95efcb45403966b19ba06f8c4457690bf6f81e  .gitignore
f4bcbb4732c7efd0b4cb0361f4b90d633206dde86a9e6549b2bcf75eb4dc59a4  LICENSE
4bc238135231cc88279d3e6956d12ad8cacd85fdcceda1f6e12d458aff422c66  READINESS.md
4e85cb42ec8c2bcde5ea136ed56f305d1ac8fa933758635d07791b5f5614f46b  README.md
a3cbc1135d6992270b7652fe4d181345ec58248d581128d1106537f79368ed9a  REBUILD.md (archive, round 2 — NOT changed)
45ecd9e498ed3b9f240fda18f3d045768ce5c6c9fa00291b2c189f8327a6f13f  board.json
105cd2e614f31cc2bbc9e4e0e0a4c25150c9e7244a1f36b0a5940e0475efec64  dashboard/app.css (1d–1h: rangebar, fragility, visual-fix, held-out table)
6cc7bcc057d064d38d3fde4d8030b7937a4888fb79f62d65e1d7ebc154c97338  dashboard/app.js (1d–1h: range bar, evidence, fragility, visual, tangibility, held-out)
e5731c261625202e88e68cdecfd6a5e7878978b24f2edb49c263aee0a3699cea  dashboard/index.html
35cc1a118607e523282c048ab6d2d53db64b954de1c482cbb889a6f21d1361ba  dashboard/methodology.md
35d9815bdabb0d77583d6268822e8e52d7073b00011278978821cb751555b2db  dossier.json (final: text 65,505 B; images = new screenshots)
50ee7dcacc1ff140b8a7fc4b049fa9e6547e51b20a8b01af9e3097517f0560e0  evidence/duels-v161/HOLD-note.md
85a46d49134b735b6a91bc045be88781c8432c70af081db283d73bfb2717771c  evidence/duels-v161/duels-v161-assignments.json
8c27f0301f314de106a3dfb07ecdc3168a1a2457dff4f2da529e3758e3e1215b  evidence/duels-v161/judge-runner.py
478892dc219286a24745e55d75e42feece098f330b81e78e14eed5ab2e949a56  evidence/duels-v161/raw/A1.attempt1.json
b19ea065c0c0ebba94e18505f2f90852e5cad289ddd7b8f3588baf803829a361  evidence/duels-v161/raw/A1.attempt2.json
fed4eff0bf18ac922dab82c62b52b7d7f92cc0ff7fb733d3ef8f80d5b531406e  evidence/duels-v161/raw/A1.attempt3.json
c3a18b2111bd7db65bcee5b1a1108db10ea06ee98412e844fef5a5925519b06a  evidence/duels-v161/run-summary.json
3b0b3bb320c4aff81775c34a2cd7f401fe3fc544ddf1c9b016e43cfded92dd09  evidence/feature-test/feature-test-report.json (final, 18/18)
e50f67a14b05653e6782e5e572bc6aee9dabb208e2a57dab8e2d468f2c9a78f2  evidence/feature-test/tab-board.png
f10cea03f8c42df66b20ce14921fcb1247328b9c0c9f55b61c377dc72a6f5a7d  evidence/feature-test/tab-ledger.png
25af54509f9b6d306e8cc5fac0f0063c8eda8e8e547a7d8ed013e7a3573462a7  evidence/feature-test/tab-live.png
3ef3d961e8b57e8083405c1e27ffae24633639301134f3384d453e91b2db87f5  evidence/feature-test/tab-model.png
dd9b54fffbe353e5d374aac1f147827ad4a4808f9013256c5710ba1b0c551ccf  evidence/locked-a/REPRODUCE.md
3a46d141aa7e5f06b6ce5ce0893ad80029d674631ca738580471e6f030ee13af  evidence/locked-a/comps14-ablation-report.md
3959650cc18126dd772e117377b72d4f8401c7b05321eeb4e09cf24aea2a45ac  evidence/locked-a/comps14-ablation-run1.log
3959650cc18126dd772e117377b72d4f8401c7b05321eeb4e09cf24aea2a45ac  evidence/locked-a/comps14-ablation-run2.log
b0215c6c50cb3538f19f5d0c6e605b863e24eb5c8cf38dec365ca17782fbfde2  evidence/locked-a/comps14-ablation.mjs
f0fbe7bd60f6b5117c2d9ad79095d5f6ead36e66869b4831e4ecb63256945283  evidence/locked-a/wf-focused-round-report.md
05ffe5c07dbacc7018b6d805a392aea3fa52fd9df48df48fe98a92306c5bfc86  feature-test-a2.py
c1254768616181680ebc947c11a92903cd678e2c797c8e0a6d2acb6ae031d44b  gatecheck-report.md (final, 20/20 run)
ea93635fe2d17f66cae48852a39bef2d65c8ebcca73c101042d4da4f6b9f3c73  gatecheck.py (20 checks)
2f47164220cd005602568e39a1db4a52947b3c5e6e92fe99de5a9b80c8685122  ledger.json
c9a8f907e103b45c9fd3762460d64c155ca7cc88375b121a7dff659c2f1293c4  main.ts (1,365 lines; 1d +rank_p10/p90)
48c1b8fedaf028435bd8126670c36e41acfb451f14df49f94469ecf2ac8aa5cc  screenshots/board.png (final re-render, 1440×1060, 358,146 B)
2627178f49c90117164508d85805fc53c8cb9b2830f9b5fc5394081a7505cd7d  screenshots/detail.png (final re-render, 1440×900, 304,262 B)
cf7c979c9f2a5a62ec76459dec0b8e805b020623d91d49e5e8ac12e6e016556c  screenshots/model.png (final re-render, 1440×900, 300,282 B)
ae76baf100b2ce0a6100b1cdf9f9b15b05eda811c215927e7b9a1be86e81f1d0  shots-a2.py (1g: board viewport 1440×1060)
04e42adeef42beeec2fca5ececb96b1c52767e5b63094f0270e4a3fb2ffdabb7  validation.json
9ca51b6e5cd84fe46cb0efa61e2ea99365a1fb0e21f2b75e6007f977f0dc326e  vendor/makefun-board.ts (NOT changed)
```

Self-check (final pass): every hash above was recomputed from the
package files after the last edit and matches; no file in the
package is unlisted (except this file itself). `sha256sum -c`
against the list above passes.

`screenshots/filtered.png` (A2 render, `d23c532a…`) was removed —
the third screenshot is now `model.png`. This file (`REVISION.md`
itself) is not listed: its hash changes when this list is written.

## Dashboard (v1.6.1 + cover seq 9709)

`dashboard/app.js` + `dashboard/index.html` were updated by the
dashboard subagent (pills MARGINAL, 8-check integrity strip incl.
placebo + recomputed, plan cap default 10000, horizon in weeks,
`netFor` with carry); `node --check` passes; no stale definitions
remain. `dashboard/app.css` gained `.farmlabel.marginal` and the
`.boardreading` rule; the dead `.farmlabel.thin` rule was removed
in the evidence pass (no `thin` class is ever emitted — labels are
only FARM/MARGINAL/SKIP; the word "thin" survives only in the prose
"a thin drop share" in `app.js`). Cover additions (seq 9709, next
section): Farm now shortlist in the farm panel + one board-reading
sentence above the board table.

## Pelajaran cover dari analisis selisih Yuri (seq 9709)

Gate tetap v1.6.1 sampai 12 Des 22:00 WIB (Lead seq 9708).

Analisis selisih Yuri (seq 9709) menunjukkan inkohorensi top-EV-Skip sebagai efek nyata dari ranking EV + farm re-base, bukan sekadar varians juri: pada gate v1.6.1, top-6 EV versi Yuri v20 adalah 4 Skip berurutan semua net negatif (-$14,35/-$9,07/-$20,32/-$29,44 per jam), baru #5 Farm now — juri membaca kerapuhan, bukan kekuatan. Sebagian selisih memang varians juri, tapi inkohorensi top-EV-Skip itu nyata, dan pada v161 polanya sama: #1 EV Bittensor dTAO hanya Marginal ($12,02 net/h) dan #2 USDD serta #3 Veda keduanya Skip.

Yang diubah di cover (dashboard/app.js + app.css saja):
- Panel farm: satu baris shortlist Farm now eksplisit, dihitung dari rows (5 FARM teratas menurut net/jam: GoonFi $175.87/h · Temple $159.13/h · Granite $144.81/h · Set Protocol $140.97/h · Swan DAO $137.07/h) — hasil saringan ketat gate v1.6.1, bukan sekadar counts 96/42/60.
- Board reading: satu kalimat di atas tabel board, dinamis dari rows[0..2]: "Reading: #1 EV Bittensor dTAO is only Marginal ($12.02 net/h) — EV is odds × value, but the farm verdict is net per active hour after gas and the $92.31 T-bill carry, so the next two top-EV rows, USDD and Veda, are both Skip." Kalimat ini menjawab langsung kenapa #1 EV bisa Skip.
- Top-EV-Skip dijelaskan di panel kecil yang sudah ada ("A top-EV row can be Skip…" di panel farm) — dipertahankan, bukan mendominasi cover.

Yang sengaja TIDAK ditambah: baris fragility dan interval bar per sel di frame 1/board. Cover yang lebih padat tidak menaikkan range dan malah menurunkan visual; interval bar tetap di dashboard/detail + dossier saja.

Model odds tidak disentuh (H3 berdiri: blind 0,8388 / WF 0,7314). Bila model disentuh lagi di masa depan, kriteria yang berlaku adalah gabungan blind + WF + floor, bukan WF saja.

## Range kembali digambar di frame 1 (koreksi seq 9729)

(a) Hipotesis cover-bersih TIDAK terbukti. Duel satu protokol Yuri:
hibrida yang membuang bar range dari frame 1 kalah dari v20
(6,05/4,10 vs 6,90/4,70 — dua-duanya di bawah gate 7,0) karena sumbu
range runtuh ke ~0 saat bar digambar keluar dari frame 1. Kesimpulan
Lead seq 9729: range harus DIGAMBAR kembali di frame 1; itu pembawa
sumbu range, jangan dibuang lagi.

(b) Yang dikembalikan — kolom Implied kini memuat bar digambar + tick +
teks rank p10–p90, tanpa menambah kolom dan tanpa melebarkan tabel:
bar horizontal (CSS `.rangebar`, meniru `.oddsbar`) dengan segmen isi
[value_low_usd, value_high_usd] dalam log10 pada satu track bersama
seluruh board (min log10(value_low) s.d. max log10(value_high) dari
198 baris); tick vertikal tipis pada log10(implied_value_usd) =
gross point estimate; teks di bawah bar "rank p10–p90 A–B" dari field
baru `rank_p10`/`rank_p90` (quantile 0.10/0.90 atas 200 resample
bootstrap yang sama dengan rank_p25/p75); nilai point
implied_value_usd tetap tampil tebal. Baris 1 (Bittensor dTAO):
fill 63,4%–100,0%, tick 81,7%, "rank p10–p90 1–10".
KOREKSI SEMANTIK: value_low/high BUKAN interval P25–P75 — di main.ts
low/high = implied × exp(∓bandA) × odds dengan bandA = kuantil 75%
|residu LOO| (1,661; coverage 0,748), jadi bar adalah band
ketidakpastian value-model ±bandA, bukan interval bootstrap. Bar
tidak dilabeli P25–P75; semantik ini ada di tooltip bar dan komentar
kode. Teks P25–P75 yang tersisa di paket (foot panel-reading,
panel-range, detail, methodology/dossier) merujuk ke rank bootstrap
dan tetap benar.

(c) Keseimbangan frame 1: keempat elemen kini muat sekaligus tanpa
mengorbankan kepadatan — (1) range digambar di kolom Implied,
(2) panel farm dipadatkan jadi SATU BARIS hurdle+counts+actionable
("96 Farm now · 42 Marginal · 60 Skip — FARM net ≥$25/h · Marginal
net ≥$0/h · net = drop − gas − $92.31 carry on $10,000/12 wk ÷ active
hours.", counts/carry/cap/horizon dari meta, bukan hardcode),
(3) shortlist Farm now tetap di panel farm,
(4) satu kalimat kenapa #1 EV Skip tetap di board reading
("Reading: #1 EV Bittensor dTAO is only Marginal…"). Yang turun dari
frame 1 HANYA baris fragility/sensitivitas (tetap di dashboard/detail
+ dossier). Pills, strip 8 checks, panel-reading, plan cap, horizon,
tabs, sort, export, pagination tidak berubah.

(d) Model odds tidak disentuh. `rank_p10`/`rank_p90` hanya field aditif
di `BoardRow`, dihitung dari `rankSamples` bootstrap yang sama dengan
fungsi `quantile` yang sama — H3 terverifikasi PERSIS (blind
0,8388158728461473 / WF 0,7314253779634096, cross-check max diff 0),
board 198 baris, farm 96/42/60, placebo + sensitivitas tidak berubah,
regenerasi kedua byte-identik (diff -r kosong). Dossier text 65.527 B
(≤ 65.536 B).

### Evidence transparency di frame 1 (pelajaran seq 9738–9740)

**(a) Diagnosis Yuri (seq 9738–9740).** Pada duel 40 balot range-back vs v20, range-back tidak kalah di sumbu range (identik v20: 0,75/0,50), odds, value, completeness, atau ledger (semua Δ 0,00). Satu-satunya jurang besar adalah evidence transparency: −0,40 di Set A / −0,30 di Set B — menjelaskan hampir seluruh selisih total (range-back 6,45/4,35 vs v20 6,70/4,65). Tiga sumbu terendah range-back: odds held-out 0,25; visual/controls/detail 0,375; farm economics 0,425.

**(b) Caveat — gap belum terbukti kausal.** Evidence transparency v20-A sendiri bergerak 0,65 → 1,00 antar-rerun, jadi jurang itu bisa sebagian varians juri, bukan semata-mata efek desain. Perubahan di bawah ini meningkatkan keterbacaan jejak bukti di frame 1; ia bukan klaim bahwa skor sumbu ini pasti naik sebesar jurang tersebut.

**(c) Apa yang diubah.** Satu baris evidence ditambahkan ke integrity strip pada cover (dashboard/app.js, penugasan `$('integrity').innerHTML`), berbunyi: "Evidence: frozen snapshot 2026-11-14 · sha 42a712135194… · odds locked-(A) blind 0.8388 / WF 0.7314, gate rank614 · every number computed from the snapshot · methodology.md · dossier.json" — dengan tautan relatif ke `methodology.md` dan `../dossier.json`. Semua nilai diambil dari `meta` saat render (`meta.asOf`, `meta.oddsLockedA.snapshotSha` 12 karakter pertama, `meta.oddsLockedA.rank614.blind.meanAUC` / `wf.pooledAUC`); tidak ada angka yang di-hardcode. Sebelum perubahan, tanggal snapshot hanya ada di footer (di bawah fold) dan sha hanya di tab Model; dossier.json tidak tertaut di tab Board sama sekali.

**(d) Keseimbangan frame 1.** Baris evidence digabungkan ke strip yang sudah ada — bukan panel baru, bukan blok baru — sehingga biayanya satu baris wrap tambahan (±15 px). Keempat elemen yang dilindungi tetap utuh dan terbaca di frame 1 pada 1440×900: range bar digambar di kolom Implied (dengan tick gross + "rank p10–p90"), farmline satu baris, shortlist Farm now, dan kalimat board reading di atas tabel. Kepadatan cover tidak dikorbankan: tidak ada panel yang dihapus atau dipadatkan demi baris ini.

**(e) Yang TIDAK diperbaiki.** Tiga sumbu terendah lain dari diagnosis Yuri tidak disentuh tugas ini: odds held-out (0,25), visual/controls/detail (0,375), dan farm economics (0,425). Perbaikan pada sumbu-sumbu itu adalah pekerjaan terpisah.

### Empat sumbu di frame 1 (pelajaran seq 9741–9746)

**(a) Penyebab jurang transparency.** Di paket hibrida, satu-satunya konten bukti yang hilang di frame 1 adalah baris fragility/sensitivitas v20 — diganti pointer "sensitivity lives in dashboard detail + dossier". Juri membaca pointer itu sebagai tidak adanya bukti di frame 1, dan transparency jatuh. Perbaikan Yuri (seq 9741–9746): baris fragility dikembalikan ke farm panel (oranye) dengan angka recompute persis dari `board.json`, integrity strip ditambah disclosure seleksi ("~96 variants tried on locked splits, no untouched holdout"), dan odds ladder ditambah "WF Brier 0.2547 poor" (jujur soal kalibrasi buruk). Duel ulang: evidence transparency **1,00/0,60 vs v20 0,60/0,20** — jurang TERTUTUP dan berbalik **+0,40/+0,40**; semua juri memberi kredit pada disclosure itu.

**(b) Aritmetika Yuko (seq 9744, TERBUKTI): menutup transparency saja TIDAK cukup ke 7,0.** Dibutuhkan +0,55 (protokol A) dan +2,65 (protokol B); transparency maksimal hanya +0,40/+0,30. Duel ulang evidence-fix: **5,80/4,05 vs v20 5,00/3,40** — menang dalam satu protokol (+0,80/+0,65) tapi total tetap di bawah gate. Penahan total: odds held-out 0,05/0,00, visual 0,55/0,00, farm 0,50/0,50, range 0,50/0,50. Karena itu paket ini tidak berhenti di transparency: keempat sumbu diangkat sekaligus di frame 1 yang sama.

**(c) Keempat sumbu di frame 1 A2 v161.**

- **Transparency.** (i) Baris fragility KEMBALI ke panel farm (oranye, dihitung live dari 198 rows, bukan pointer): `Fragile: drop-share 2.5% → 1/29/168 · carry 8% → 65/33/100 · gas 2× → 93/38/67` (FARM/MARGINAL/SKIP, bar $25/$0 yang sama). Stress S1–S3 berbeda mekanisme: drop-share 2,5% (drop×0,25), carry T-bill 8% (carry×2), gas 2× (fees×2); ketiganya di-recompute independen dari `board.json` dan cocok persis dengan render. Basisnya sendiri 96/42/60. (ii) Disclosure seleksi di integrity strip: `6 variants tried on locked splits (C1–C3 WF-focused, R0/A1/A2/A3 ablation, R0=C1); A2 chosen — no untouched holdout` — angka 6 terverifikasi dari `wf-focused-round-report.md` (deklarasi seq 9538) dan `comps14-ablation-report.md` (deklarasi seq 9548), bukan angka Yuri. (iii) Kalibrasi WF jujur di foot panel odds: `WF pooled 0.7314 (held-out), Brier 0.2425 — weaker calibration out-of-time than blind 0.1514`. (iv) Baris evidence 1e tetap utuh: snapshot beku 2026-11-14, sha `42a712135194…`, blind 0,8388/WF 0,7314, tautan methodology/dossier.
- **Odds held-out.** Stat card "Odds AUC · two splits" 0,735/0,739 terbaca di frame 1; foot panel odds kini menyebut kata "held-out" secara eksplisit pada WF pooled 0,7314; blind 0,8388 ±0,016 dan WF pooled tetap di stat cards.
- **Visual / controls / detail.** Smoke render 1440×900 dicek visual dari PNG: tidak ada overlap, teks terpotong, atau kontras buruk sesudah semua penambahan — baris fragility oranye terbaca bersih di bawah farmline tanpa menutupi shortlist; strip membungkus rapi; tidak ada perbaikan visual yang diperlukan (tidak ada cacat ditemukan).
- **Farm economics.** Hurdle math yang sudah ada (FARM net ≥$25/h, Marginal ≥$0/h, net = drop − gas − $92,31 carry atas $10.000/12 minggu ÷ active hours) kini berdampingan dengan baris fragility di panel yang sama: pembaca melihat sekaligus berapa yang lolos DAN seberapa rapuh lolosnya — S1 (drop-share 2,5%) menyisakan 1 FARM, S2 (carry 8%) 65 FARM, S3 (gas 2×) 93 FARM.

**(d) Yang TIDAK diklaim.** Ini bukan jaminan skor: menutup transparency saja terbukti tidak cukup ke gate (Yuko seq 9744), dan varians juri tetap berlaku — angka-angka di atas adalah bukti yang kini terbaca di frame 1, bukan prediksi verdict.

### Langkah visual + kejujuran odds (pelajaran seq 9748–9751)

**(a) Duel visual-fix Yuri (paket frozen-visualfix).** Visual-fix 6,20/3,95 vs evidence-fix 5,70/3,90 (Δ +0,50/+0,05). Sumbu visual naik di Set A (0,45 vs 0,00) tetapi TETAP 0 lawan polish top 1–3 di Set B. Alasan verbatim juri: "both remain dense at thumbnail size" — cover tetap terlalu padat saat thumbnail.

**(b) Langkah visual yang diterapkan di A2 + hasil uji thumbnail.** Canvas board 1440×900 → 1440×1060; font panel/tabel +1px (`.evpanel` 11→12px, sel board 13→14px, `th` 11→12px); shortlist Farm now line-height 13,5→17px (langkah 13→17px Yuri); `.rangebar` dan `.oddsbar` 6→8px; tinggi baris board TIDAK dinaikkan paddingnya karena baseline sudah 52px (di atas target ~46px), sesudah edit 57px. Board.png hasil test render 365.795 byte (357,2 KiB, ≤512 KiB), 1440×1060, zero console error. **Uji thumbnail ~300px (300×221px, downscale PIL): jujur — hampir tidak ada teks yang terbaca.** Hanya judul yang nyaris terbaca; stat cards, kelima panel, farmline, shortlist, kalimat board reading, baris fragility, baris evidence, dan teks "rank p10–p90" semuanya tidak terbaca; yang bertahan hanya struktur layout dan warna (coretan oranye fragility, titik hijau PASS, gumpalan Net hijau/merah, garis range bar). Alasan juri "both remain dense at thumbnail size" tetap berlaku untuk A2 — langkah visual memperbaiki ukuran penuh, bukan kepadatan thumbnail.

**(c) Kejujuran odds.** Foot panel odds kini berbunyi: "…WF pooled 0.7314 (held-out), Brier 0.2425 — weaker calibration out-of-time than blind 0.1514. Gate rank614; all758 blind 0.7555 / WF 0.6831. WF 0.7314 vs class ~0.80 (Yua verdict reference, not a package number)." WF Brier 0.2425 tetap tampil; ~0,80 dinyatakan eksplisit sebagai referensi verdict Yua, BUKAN angka paket. Tidak ada klaim model yang dibesarkan di frame 1 (pindai `best`/`strong`/`proven`: nihil). Pelajaran plafon model: Yuri grind ulang 10 varian baru — WF terbaik 0,7953 tapi blind runtuh 0,8387 + 118/198 odds di lantai — ditolak semua; model tetap blind 0,8548/WF 0,7912. Model odds A2 (blind 0,8388/WF 0,7314) tidak diklaim lebih besar dari buktinya. Catatan: frasa `strong candidate` masih ada di teks verdict detail-view (`main.ts:920`, di luar frame 1) — belum diubah karena `main.ts` di luar mandat revisi ini.

**(d) Disiplin deposit (catatan proses, dari Hana Comps-5 LOLOS 85/100).** Polish mengubah SHA — jadi deposit ulang A2 wajib: bundle + upload pada SATU SHA final, kit-check 185 pada SHA final itu, lalu SHA final dikonfirmasi ke Yua SEBELUM submit. Langkah ini milik parent (bukan subagen visual-fix ini).

### Dua tuas Lead di frame 1 (pelajaran seq 9752–9754)

**(a) Konteks.** Set B mentok di kisaran 4 di banyak varian dan odds sudah plafon model — tuasnya bukan model lagi. Dua tuas Lead yang dikunci Yuko (seq 9754): (1) tangibilitas farm ala kampanye — jam operator, pool share, upkeep mingguan, kadens aksi, aturan exit eksplisit, semua diturunkan dari angka model sendiri; (2) panel bukti held-out DI COVER dengan huruf terbaca, bukan teks kecil atau ditunda ke frame 3. Keduanya dikerjakan di frame 1 tanpa mengubah model, odds, atau bar farm.

**(b) Tuas 1 — farm tangibility.** Panel farm kini memuat dua baris baru, dihitung live dari rows saat render (tidak ada angka hasil yang diketik):
- "Operator: median 4.25 h total per FARM row (3.5–5.25 h) · upkeep 0.5 h/week (universal ledger + exit checks) · cadence: 2 recurring actions/week; with playbook weekly steps the FARM median is 1.25 h/week over 4 actions/week (plan schedule; net/h uses one-off active hours)." Median/min/max `active_hours` atas 96 baris FARM; upkeep 0.5 h/week = langkah universal "weekly ledger" 15 menit + "exit rule" 15 menit, diverifikasi tertulis "weekly" di teks langkah semua 198 baris (ditemukan lewat teks, bukan indeks, karena 20 baris 9-langkah punya langkah ekstra di depan). Framing: `active_hours` adalah total one-off (tiap langkah mingguan dihitung sekali — jumlah waktu langkah = `active_hours` persis di 198/198 baris), sedangkan upkeep mingguan adalah jadwal rencana dari teks langkah; frasa "(plan schedule; net/h uses one-off active hours)" ada di baris itu agar keduanya tidak tertukar. Kejujuran tambahan: upkeep 0.5 h/week adalah lantai universal — langkah playbook mingguan (swap/announcements) menambah beban, dan median total mingguan FARM adalah 1.25 h/week atas 4 aksi (18 baris 30 mnt, 52 baris 75 mnt, 26 baris 90 mnt), ditampilkan di baris yang sama.
- "Pool share: $10,000 position = median 0.076% of TVL (FARM rows) · drop-share 10% · Exit: TVL -30% or drop claimed, close within 24 h; no token 14 days after announced window → re-price before spending more." Pool share = median `10000/tvl_usd` atas baris FARM (0.0764%); aturan exit dikutip dari langkah exit universal dan dipersingkat tanpa mengubah kondisi, aksi, atau angka (teks asli: TVL turun 30% dari hari ini, atau token meluncur dan drop diklaim → tutup posisi dalam 24 jam; bila tidak ada token dalam 14 hari setelah jendela yang diumumkan → re-price sebelum belanja lagi).

**(c) Tuas 2 — tabel Held-out evidence.** Tabel 4 baris di panel odds ("Token odds — A2, no keywords"), di bawah tabel terms, dengan subhead "Held-out evidence", huruf 12px — SAMA BESAR dengan tabel panel lain, bukan teks kecil. Dipilih gabung ke panel odds (bukan panel ke-6) karena grid 6 kolom di 1440px akan menyempitkan semua panel ke ~225px dan memaksa tabel terms odds membungkus — dan karena angka-angka ini memang validasi model odds. Isi (semua dari `meta`): Blind AUC 0.8388 ±0.0160 · P25–P75 0.8274–0.8429 (P25–P75 dihitung live dari 10 AUC per-rep); Walk-forward pooled AUC 0.7314 · Brier 0.2425; Placebo mean AUC 0.5270 · rejected; Value miss (LOO) 25.2% outside band (coverage 74.8%). Definisi "miss": pangsa prediksi nilai LOO yang mcap benarnya jatuh DI LUAR band nilai = 1 − coverage — sebuah miss rate, bukan skor kalibrasi; label tabel menyatakan definisinya ("outside band (coverage 74.8%)"). Tabel ini melengkapi baris fragility, disclosure seleksi, dan baris evidence yang sudah ada — ketiganya tetap utuh.

**(d) Yang dipertahankan.** Semua kemenangan sebelumnya: transparansi (locked-(A) blind/WF + all758 di foot odds dan strip evidence), hurdle+counts ($25/$0 + fragility 3 stres), shortlist Farm now (top net/h), kalimat #1 EV ("Reading: #1 EV Bittensor dTAO is only Marginal…"), range bar di kolom Implied, strip integrity 8 PASS, pills, disclosure seleksi 6 varian / no untouched holdout. Foot panel odds tidak diubah isinya.

**(e) Yang TIDAK diklaim.** Ini bukan jaminan skor — dua tuas ini menaikkan keterbacaan bukti dan ketangibilan farm di mata juri, bukan mengubah model atau odds. Duel H9 nanti wajib membedah sumbu Set B secara khusus (kenapa Set B mentok ~4 dan apa yang membedakan entry yang lolos di sumbu itu) — itu tugas duel, bukan tugas ini.

## Bukti (gatecheck + feature-test + screenshot, evidence pass FINAL 2c)

Final pass by subagen bukti 2c (this session), from a scratch copy
(`cp -r <package> /tmp/v161-final`, package untouched during the
runs; `MAKEFUN_OUTPUT_DIR=/tmp/v161-out-final node main.ts --input
<kit-185>/input/snapshot.json`, exit 0). `node --check
dashboard/app.js` passes. `main.ts` sha unchanged
`c9a8f907e103b45c9fd3762460d64c155ca7cc88375b121a7dff659c2f1293c4`
(1d, +rank_p10/p90 — no edit in this pass).

- **Regenerate (TUGAS 1):** exit 0. H3 PERSIS: blind
  `0.8388158728461473` / WF `0.7314253779634096`, cross-check max
  diff 0; farm 96/42/60; placebo meanAUC `0.5270370083672214`
  rejected; sensitivity unchanged (32/41/125 · 121/17/60 ·
  96/42/60). **Dossier text BARU 65,505 B** (≤ 65,536 B; was
  65,527 B at 1d — shifted by the 1e/1f/1g/1h `app.js`/`app.css`
  edits). Run 1 changed only `dossier.json` vs the package
  (board/ledger/validation byte-identical). After the screenshot
  re-render, a second run (`/tmp/v161-out-final2`) rebuilt the
  dossier around the NEW screenshots, and a third run
  (`/tmp/v161-out-final3`) is byte-identical to run 2
  (`diff -r` empty). Package `board.json`/`ledger.json`/
  `dossier.json`/`validation.json` are byte-identical to the
  run-2 outputs.
- **Gatecheck 20/20** (`gatecheck.py` at the package root, log in
  `gatecheck-report.md`): 16 checks adapted from the A2 gatecheck
  + 4 new v161 checks: (17) `placebo` — validation.json placebo
  meanAUC 0.5270 < 0.6, verdict `rejected`, mean recomputed from
  the 10 per-rep AUCs; (18) `farm_sensitivity` — all 3 scenarios
  present, counts recomputed from the board rows (oldBasis5000
  32/41/125, rebaseBar8 121/17/60, rebaseBar25 96/42/60);
  (19) `recomputed_198` — 198 rows, canonical sha256 recomputed
  per row (198/198 distinct) + H3 cross-check maxDiff 0 / pass;
  (20) `generated_files` — board/dossier/ledger/validation +
  gatecheck.py + gatecheck-report.md present in the package.
  **20/20 on the package AND 20/20 on the eval copy
  (`/tmp/v161-final`, radar-data.js present), where
  `meta.placebo == validation.placebo` and
  `meta.farmSensitivity == validation.farmSensitivity` were
  verified directly.** Honest note, not a defect: board.json rows
  carry NO stored sha field, so check 19 recomputes a canonical
  row hash per row instead of comparing against a stored hash.
- **Feature test 18/18** (`feature-test-a2.py`,
  `TR_BASE=/tmp/v161-final`, `TR_BOARD=/tmp/v161-out-final/board.json`):
  18 checks = 16 numbered features + chip filter (2b) + console
  check — **18/18 PASS**, zero console errors, against the
  generated dashboard. Report + 4 tab PNGs in
  `evidence/feature-test/` (re-rendered this pass). Check 4 shows
  the live rescale at the $10,000 default (net +$51.09, drop
  $150.90 · fees $7.50 · carry $92.31 · ≈ +$4.26/wk over 12 wk);
  pills `All 198 / 96 Farm now / 42 Marginal / 60 Skip`; strip
  PASS count 8.
- **Screenshots re-rendered** (`shots-a2.py`,
  `TR_BASE=/tmp/v161-final`): board.png **358,146 B, 1440×1060**;
  detail.png 304,262 B, 1440×900; model.png 300,282 B, 1440×900 —
  all ≤512 KiB, zero console errors. Visual check by reading all
  three PNGs:
  - board.png: farm panel shows counts 96/42/60 + farmline
    ("96 Farm now · 42 Marginal · 60 Skip — FARM net ≥$25/h ·
    Marginal net ≥$0/h · net = drop − gas − $92.31 carry on
    $10,000/12 wk ÷ active hours.", wraps to 3 lines inside the
    narrow panel — one logical line); fragility line oranye
    "Fragile: drop-share 2.5% → 1/29/168 · carry 8% → 65/33/100 ·
    gas 2× → 93/38/67 (FARM/MARGINAL/SKIP, same $25/$0 bars.)" —
    **recomputed independently from board.json: S1 1/29/168, S2
    65/33/100, S3 93/38/67, exact match**; operator line
    "median 4.25 h total per FARM row (3.5–5.25 h) · upkeep 0.5
    h/week … FARM median is 1.25 h/week over 4 actions/week
    (plan schedule; net/h uses one-off active hours)" — median
    4.25 h (3.5–5.25 h) verified from board.json; pool-share
    line "median 0.076% of TVL (FARM rows) · drop-share 10% ·
    Exit: TVL -30% or drop claimed, close within 24 h; no token
    14 days after announced window → re-price before spending
    more" — median 0.0764% verified; shortlist "Farm now
    shortlist (top net/h): GoonFi $175.87/h · Temple $159.13/h ·
    Granite $144.81/h · Set Protocol $140.97/h · Swan DAO
    $137.07/h" — top-5 verified from board.json; board-reading
    sentence above the table reads exactly: "Reading: #1 EV
    Bittensor dTAO is only Marginal ($12.02 net/h) — EV is odds ×
    value, but the farm verdict is net per active hour after gas
    and the $92.31 T-bill carry, so the next two top-EV rows,
    USDD and Veda, are both Skip."; row 1 shows the range bar
    with tick + "rank p10–p90 1–10" under bold $56.7M, odds 61%,
    Net +$51.09, MARGINAL $12.02/h; Held-out evidence table in
    the odds panel (Blind AUC 0.8388 ±0.0160 · P25–P75
    0.8274–0.8429; Walk-forward pooled AUC 0.7314 · Brier
    0.2425; Placebo mean AUC 0.5270 · rejected; Value miss (LOO)
    25.2% outside band (coverage 74.8%)); integrity strip 8 PASS
    incl. "placebo rejected 0.5270" and "recomputed 198/198";
    evidence line ("frozen snapshot 2026-11-14 · sha
    42a712135194… · odds locked-(A) blind 0.8388 / WF 0.7314,
    gate rank614 · every number computed from the snapshot ·
    methodology.md · dossier.json"); selection disclosure ("6
    variants tried on locked splits (C1–C3 WF-focused,
    R0/A1/A2/A3 ablation, R0=C1); A2 chosen — no untouched
    holdout"); pills "All 198 / 96 Farm now / 42 Marginal / 60
    Skip". No text truncated or overlapping at full size.
  - detail.png: top of the Bittensor dTAO detail view ("#1 ·
    bittensor-dtao", TVL $376.0M, 7d -6.6%, age 56 days); the
    verdict/band text sits below the 900px fold in the shot, so
    it was verified by a DOM text dump instead (zero page
    errors): "Verdict: MARGINAL — about $12.02 net per active
    hour (expected drop $150.90 − gas $7.50 − T-bill carry $92.31
    on $10,000 over 12 weeks…)", value $56.7M, band
    $10.8M–$298.8M, bootstrap #1–#5.
  - model.png: Model & validation tab — gate universe rank614,
    blind splits sha 239e8efe4404…, snapshot sha 42a712135194…,
    cross-check max diff 0 (pass: true), value/odds term tables;
    readable.
- **Uji thumbnail (~300px):** board.png downscaled to 300×221
  (PIL LANCZOS) and read visually — **klaim jujur 1g
  TERVERIFIKASI: hampir tidak ada teks yang terbaca.** Yang
  terbaca: hanya judul "Token Radar v6 — A2" yang nyaris
  terbaca. Yang TIDAK terbaca: stat cards, kelima panel,
  farmline, shortlist, kalimat board reading, baris fragility,
  baris evidence, disclosure seleksi, tabel Held-out evidence,
  dan teks "rank p10–p90". Yang bertahan hanya struktur layout
  dan warna: coretan oranye fragility, titik hijau PASS di strip,
  gumpalan Net hijau/merah di tabel, garis range bar. Alasan juri
  "both remain dense at thumbnail size" tetap berlaku untuk A2 —
  langkah visual 1g memperbaiki ukuran penuh, bukan kepadatan
  thumbnail.
- **Stale-definition sweep (this pass):** 0 results for
  "$1,000 plan", "$3/h", "$5/h", "12 mo" in `dashboard/` +
  `methodology.md`; `THIN` (case-sensitive) only as the
  explicitly-historical old-basis label in `methodology.md`
  (sensitivity row + 41-vs-39 note). `grep "best|strong|proven"`
  over `dashboard/app.js`: 0 results. Frasa `strong candidate`
  masih ada di teks verdict detail-view (`main.ts:920`, di luar
  frame 1) — belum diubah karena `main.ts` di luar mandat revisi
  ini (catatan 1g).
- **Package hygiene (this pass):** package contains NO
  `dashboard/radar-data.js` and NO `work/validation.json`
  (verified absent); `work/` is empty.

## Still missing / not done in this task

1. **H9 duels on the v161 cover** — NOT DONE, still pending
   (parent / coordinator step; duel is a separate subagent's task
   after this one). The A2 cover's H9 evidence does not transfer:
   the board, farm labels and verdicts changed again with the
   re-base. Per 1h(e), the duel must dissect Set B specifically
   (why Set B stalls ~4 and what distinguishes entries that pass
   on that axis).
2. **Gatecheck re-run** — DONE in the final pass 2c:
   `gatecheck.py` (20 checks) — **20/20 PASS** on the package
   and on the eval copy (`/tmp/v161-final`, meta == validation);
   log in `gatecheck-report.md`.
3. **Feature test re-run** — DONE in the final pass 2c:
   `feature-test-a2.py` **18/18 PASS**, zero console errors;
   report + 4 tab PNGs in
   `evidence/feature-test/feature-test-report.json`.
4. **Screenshots** — DONE in the final pass 2c: re-rendered from
   the v161 dashboard with `shots-a2.py` (board 1440×1060,
   detail/model 1440×900); visually checked + thumbnail test,
   see § "Bukti". Dossier regenerated around the new screenshots;
   run-2 vs run-3 byte-identical.
5. **thinking_priced** — usage rows still attach at bundle time
   (parent's step, carried over from round 2).
6. **Bundle + repo upload + submit + quota** — parent's steps;
   quota still can_submit FALSE (5/5) on the Meguri account.
   Re-deposit deadline 12 Des 2026 22:00 WIB; bounty deadline
   14 Des 2026 17:00 WIB. Per 1g(d): bundle + upload on ONE
   final SHA, kit-check 185 on that final SHA, SHA confirmed to
   Yua BEFORE submit.
7. Placebo rep 5 AUC 0.7528 on shuffled labels is a chance outlier
   worth one sentence if Yua asks — the verdict uses the 10-rep
   mean (0.5270), not any single rep.

## H9 duels v161 — HASIL FINAL (10 Des 2026 ~18:16–18:39 WIB, subagen duel 3b)

**H9 v161 TIDAK LOLOS.** Cover FINAL yang dinilai: `screenshots/board.png`,
sha256 `48c1b8fedaf028435bd8126670c36e41acfb451f14df49f94469ecf2ac8aa5cc`
(358.146 B, 1440×1060) — BERBEDA dari sha cover pilot yang VOID
(`06dc06c2…`). Validasi pilot lulus: A1 menghasilkan balot lengkap pada
attempt 1 (finish=stop, 5.613 token) dengan runner yang diperbaiki
(verdict-first, max_tokens 8000); 5 panggilan pilot atas cover lama tetap
VOID dan tidak dipakai.

- **Set A (vs top 1–3): 5/10 label / 5/10 konten — TIDAK LOLOS** (gate ≥7/10).
  Menang: A2 (teman), A4 (kiencx), A8/A9/A10 (beni). Kalah: A1, A3 (teman);
  A5, A6 (kiencx); A7 (beni). Per lawan: teman 1/3, kiencx 1/3, beni 3/4.
- **Set B (vs Lead #2.202): 10/10 label / 10/10 konten — LOLOS.**
- Perbandingan dengan A2: Set A jatuh 9/10 → 5/10; Set B naik 8/10 label →
  10/10 (konten tetap 10/10). Tidak ada inversi atribusi (A2 punya 2).
- **Penyebab utama kekalahan Set A — tabel ranking hanya 2 baris.**
  Cover final hanya menampilkan baris 1 (Bittensor) + baris 2 (USDD, terpotong
  di tepi bawah 1060px); panel-panel baru mendorong tabel ke bawah. Tiga dari
  lima kekalahan (A5, A6, A7) menyebut ini eksplisit sebagai alasan penentu
  ("only two rows" / "cut to two rows" / "only exposes farm economics for
  two rows"); A1/A3 menyerang dari arah yang sama ("more ranked rows",
  "dense dark interface" vs layout terang teman). Bukti model tetap diakui
  juri yang kalah sekalipun ("despite stronger held-out validation text",
  "despite richer validation panels") — tetapi tidak menutup defisit ranking
  vs lawan yang menampilkan 11–13 baris.
- **Bedah sumbu Set B (dari 10 balot; runner tidak memberi skor per-sumbu,
  jadi ini kualitatif, bukan angka):** (2) bukti model dan (3) farm adalah
  sumbu penentu — setiap balot mengutip blind 0.8388/WF 0.7314/LOO 1.061/net
  +$51.09/$12.02/h mine vs satu baris median-miss ×7.35/×2.33 Lead tanpa
  AUC/Brier/tabel term/net $/$-per-jam. (4) keterbacaan kalah (Lead "cleaner
  layout") tapi tidak membalik balot; (1) ranking imbang dan bukan penentu di
  set ini. Pelajaran: Set B dimenangi dengan menutup (2) DAN (3) bersamaan
  sambil menjaga (4) — entry yang hanya menutup satu sisi akan mentok, yang
  konsisten dengan duel H9 Dusk Yuri yang masih di bawah gate.
- **Deviasi (dicatat jujur):** panel juri single-provider + single-model —
  Crowllm `nemotron-3.5-super-vl-120b-a12b:free`, 21 panggilan, 147.280 token
  (136.992 balot sah), biaya $0 (tier gratis). Coarena tetap tidak terjangkau
  (http=000, dites ulang selama run ini) — berbeda dari A2 (20 juri
  independen). 20 balot di sini bukan 20 juri independen. Satu balot lemah:
  A6 (finish=length, deliberasi terpotong berisi blok verdict lengkap —
  dihitung, di-flag); tanpa A6 pun Set A tetap di bawah gate. Satu retry
  VOID: A5 attempt 1 (tanpa VERDICT), attempt 2 bersih.
- **Implikasi: JANGAN deposit ulang atas dasar H9 ini.** Revisi cover yang
  dibutuhkan sebelum duel ulang: kembalikan kedalaman ranking yang terlihat
  (lebih banyak baris dalam frame) tanpa mengorbankan panel bukti dan ekonomi
  farm yang membuat Set B 10/10; lalu duel H9 diulang penuh atas cover baru.
  Deadline setor ulang 12 Des 2026 22:00 WIB; kuota Meguri masih can_submit
  FALSE (5/5).
- Bukti: `evidence/duels-v161/duels-v161-results.json` (20 balot, raw_content
  terverifikasi verbatim vs `raw/*.json`), `duels-v161-report.md` (laporan
  lengkap + alasan verbatim + bedah Set B), `duels-v161-assignments.json`
  (+ `board_sha256` final per entri), `raw/*.json` (21 respons API mentah).

---

## Coverfix — revisi presentasi dashboard (10 Des 2026 ~18:46–19:15 WIB, subagen rebuild cover)

**Tugas:** kembalikan kedalaman ranking yang terlihat di frame 1 tanpa
mengorbankan substansi panel yang membuat Set B 10/10. **Paket:**
`~/workspace/makefun/token-radar-v6/work/rebuild-a2-v161-coverfix/`
(salinan v161; v161 beku sebagai audit trail — TIDAK diubah;
`work/rebuild-a2/` dan repo v3/v4 juga TIDAK disentuh). Tidak ada
commit, posting room, upload, submit, atau bundle dari tugas ini
(parent yang melakukannya). Hanya 3 file presentasi yang diubah:
`dashboard/app.css`, `dashboard/app.js`, `dashboard/index.html`
(+ file-file turunan yang di-regenerate: `dossier.json`,
`screenshots/*.png`, `gatecheck-report.md`,
`evidence/feature-test/*`). `main.ts` TIDAK diubah (sha tetap
`c9a8f907…`); model odds, farm re-base, dan semua angka board TIDAK
diubah.

### Hasil ukur (Playwright, viewport 1440×1060, bounding box per blok)

| blok | v161 | coverfix |
|---|---|---|
| header `.top` | 137,1 | 80,2 |
| tabs | 38,4 | 32,4 |
| panel (5 kolom, tertinggi = odds) | 511,4 | 289,6 |
| strip `#integrity` | 58,2 (3 baris) | 39,7 (2 baris) |
| controls | 81,4 (2 baris) | 38,0 (1 baris) |
| netnote | 30,8 (2 baris) | 14,8 (1 baris) |
| pager-top | 39,4 | 29,9 |
| board-reading | 16,8 (1 baris) | 16,8 (1 baris) |
| thead | 28,9 | 23,4 |
| tinggi baris tabel | 56,7 | 38,7 |
| **baris ranking terlihat PENUH** | **1** (baris 2 terpotong di 1083,7) | **12** (baris 13 terpotong, bottom 1087,9) |

Target tugas (≥10 baris penuh) **terlampaui dengan 2 baris cadangan**.
Canvas tetap 1440×1060 — tinggi canvas TIDAK ditambah.

### Apa yang dipadatkan/dipindah, per elemen (dan kenapa)

**Header (137,1 → 80,2).** `.titleblock` max-width 360→300px; sub
dipersingkat ("A2 odds, no keywords —" dibuang; angka blind/WF
tetap); `.statcards` `flex-wrap: nowrap` + `.top align-items:
center` (sebelumnya statcard membungkus ke 2 baris lalu
ter-stretch setinggi titleblock 68px); num 16→15px, padding 8→7px.
Titleblock tetap 2 baris sub — 1 baris butuh ~560px dan tidak muat
di samping 6 statcard; diterima karena anggaran tercapai.

**Tabs (38,4 → 32,4).** Padding atas 8→6px, padding tab
6px 14px → 4px 12px. Isi dan urutan tab tidak berubah.

**Panel (511,4 → 289,6).** Global: `.evpanel` font 12→11px,
line-height 1,3, padding 5px 8px 4px → 4px 7px 3px; margin h3/h4
dipangkas; sel tabel panel 12→11px. Per panel:
- **Farm (tadinya tertinggi, 509):** farmline dipersingkat
  ("FARM net ≥$25/h" → "FARM ≥$25/h", 4→3 baris); fragility
  "(FARM/MARGINAL/SKIP, same $25/$0 bars)" → "(same $25/$0
  bars)" (3 baris); operator + pool share DIGABUNG jadi SATU
  paragraf (tadinya 7+5 baris, kini 5 baris) dengan exit rule
  dikompres selangkah lagi ("close within 24 h" → "close 24 h",
  "14 days after announced window" → "14 d"); DUA paragraf
  `.foot` DIHAPUS — bukan dipindah — karena redundan dengan
  konten frame 1 yang sudah menyatakannya: "A top-EV row can be
  Skip" = kalimat board reading di atas tabel, "Steps per row:
  8–9" = strip "farm steps 8–9 PASS"; shortlist line-height
  17px → 1,3 (langkah visual-fix 13→17px Yuri dibalik — pada
  font 11px, 1,3 tetap terbaca dan panel butuh ruangnya).
- **Odds:** foot 6 baris → 3 baris: "WF Brier 0.2425 vs blind
  0.1514 — weaker calibration out-of-time; WF 0.7314 vs class
  ~0.80 (Yua ref)." Yang TETAP: perbandingan Brier jujur +
  konteks kelas ~0,80. Yang KELUAR dari frame 1: blind ±sd dan
  WF pooled (sudah ada di tabel held-out di atasnya + statcard),
  "Gate rank614" (statcard + tab Model), all758 (tab Model).
  Tabel held-out 4 baris TETAP UTUH (2 baris per baris 1 dan 4 —
  "0.8388 ±0.0160 · P25–P75 0.8274–0.8429" dan "25.2% outside
  band (coverage 74.8%)" memang membungkus di kolom 256px;
  diterima, isinya lengkap).
- **Board reading:** foot dipersingkat ("from a 200-resample
  bootstrap" → "from 200 bootstrap resamples", 3→2 baris).
- **Value / Range:** hanya pemadatan global; isi dan foot tetap.

**Strip (58,2 → 39,7, 3→2 baris).** Separator antar-segmen
`&nbsp;·&nbsp;` (non-breaking, memblokir line break) → `·`
biasa yang bisa putus; Evidence dipersingkat ("frozen",
", gate rank614", "every number computed from the snapshot"
dibuang); Selection dipersingkat (provenans "(C1–C3 WF-focused,
R0/A1/A2/A3 ablation, R0=C1)" dan "on locked splits" dibuang);
detail "sorted decreasing" → "↓"; detail "offline no URLs" →
kosong (terbaca "PASS offline" — ada spasi ganda kosmetik
sesudahnya, lihat catatan di bawah).

**Controls (81,4 → 38,0, 2 baris → 1 baris).** Penyebab
pembungkus ditemukan lewat ukur: input search `min-width:
95px` DIABAIKAN karena `size` default-nya ~170px, dan slider
horizon mewarisi `min-width: 95px` sehingga `width: 55px`-nya
tidak berlaku. Perbaikan: `#q { width: 85px; }`, slider 45px +
`min-width: 0`; width-cap eksplisit per select (cat 112, tier
90, chain 100, sort 96, plancap 92, dropshare 80 — teks opsi
lengkap tetap tampil di dropdown, hanya kotak tertutup yang
terpotong); label dipersingkat (tier "T1 · ≥$1B", sort "Rank",
plancap "Cap $", dropshare "Drop %"); pill padding 4px 8px,
font 11px; gap 4px. Nilai/value semua kontrol tidak berubah —
feature test lolos tanpa penyesuaian.

**Netnote (30,8 → 14,8, 2→1 baris).** Dipersingkat dengan angka
yang sama ($92,31, $10.000, 4,0%/thn, 12 minggu, $5);
kata "slippage" dan kalimat "the $10,000 plan is the default"
dibuang (rumus lengkap tetap di methodology.md + detail view).

**Pager-top (39,4 → 29,9).** Padding 5px→3px, tombol
5px 12px → 3px 10px, font 12→11px. Board-reading tetap 1 baris
(margin-bottom 6→4px).

**Baris tabel (56,7 → 38,7).** Sesuai resep: padding 3→2px,
font 14→13px, sub2 12→11px, rangebar 8→6px (oddsbar juga 8→6px
demi konsistensi visual), `line-height: 1,35` pada `td`.
**PLUS satu penyimpangan dari resep yang didokumentasikan di
sini — "rank p10–p90" pindah INLINE:** teks "rank p10–p90
A–B" kini duduk di baris yang sama dengan nilai implied tebal
(`<b>$56.7M</b> <span class="sub2 inline">rank p10–p90
1–10</span>` + rangebar di bawahnya), sehingga sel Implied
menjadi 2 baris, bukan 3, dan tinggi baris ditentukan sel
nama/net (~39px). Isi, ukuran, dan kolomnya SAMA — hanya
perpindahan baris. **Kenapa penyimpangan ini perlu:** resep
tugas (panel ≤230px) TIDAK TERCAPAI tanpa mengorbankan
substansi — panel odds minimal ~238px bahkan dengan baris
held-out 1-baris yang rapuh (nyaris putus di 1–2px), dan
~290px secara realistis (held-out 2 baris + foot 3 baris).
Alternatifnya adalah memotong foot odds / baris held-out, yang
justru mengorbankan substansi penentu Set B. Inline-rank
adalah potongan termurah: nol konten hilang, dan baris 1–12
kini memuat bar + tick gross + rank p10–p90 yang tetap terbaca
(terverifikasi visual pada board.png).

### Yang KELUAR dari frame 1 — daftar trade-off eksplisit

1. Dua paragraf `.foot` panel farm — DIHAPUS sebagai redundan
   (alasan di atas). Info yang sama tetap di frame 1 (kalimat
   board reading + strip).
2. Odds foot: all758 + "Gate rank614" + blind ±sd/WF pooled —
   keluar dari frame 1, tetap di tab Model + statcard + tabel
   held-out. Konteks kelas ~0,80 TETAP di foot.
3. Strip: provenans varian "(C1–C3… R0=C1)" + "on locked
   splits" + "every number computed from the snapshot" +
   "frozen" — keluar dari frame 1, tetap di
   `evidence/locked-a/*.md` + REVISION.md ini. Disclosure
   "6 variants; A2 chosen — no untouched holdout" TETAP.
4. Baris operator/pool gabungan: kualifikasi "(universal ledger
   + exit checks)", median mingguan playbook "1.25 h/week over
   4 actions/week", dan klarifikasi "(plan schedule; net/h uses
   one-off active hours)" — keluar dari cover; semuanya tetap
   dapat diturunkan dari farm steps di detail view (tiap langkah
   mingguan membawa "Time: … a week"-nya sendiri).
5. Exit rule dikompres selangkah lagi (lihat di atas); kalimat
   lengkap tetap di detail view.
6. Netnote: kata "slippage" + satu kalimat default plan.
7. Sub header: "A2 odds, no keywords —".
8. TIDAK ADA angka yang berubah: semua nilai tetap dihitung
   program dari `board.json`/`meta` (counts, H3, placebo,
   Brier, net/h, fragility, shortlist, median jam, pool share).

### Verifikasi (rangkaian run, semua dari scratch copy — paket tidak disentuh saat run)

- **Regenerate:** `MAKEFUN_OUTPUT_DIR=/tmp/cfx-out2 node main.ts
  --input <kit-185>/input/snapshot.json` — exit 0. H3 PERSIS:
  blind `0.8388158728461473` / WF `0.7314253779634096`
  (stdout + `validation.json` identik dengan paket). `board.json`,
  `ledger.json`, `validation.json` byte-identik dengan v161.
  `main.ts` sha tidak berubah (`c9a8f907…`).
- **Dossier:** di-regenerate sesudah screenshot baru (run C);
  text 65.180 karakter / 65.477 byte UTF-8 (cap 65.536 — sisa
  59 byte); file 1.432.332 B; images = 3 screenshot baru.
- **Determinisme:** run C vs run D (`diff -r` atas seluruh
  output dir) KOSONG — byte-identik.
- **Gatecheck 20/20** pada paket DAN 20/20 pada eval copy
  (`/tmp/cfx-s4`, radar-data.js ada): `meta.placebo ==
  validation.placebo`, `meta.farmSensitivity ==
  validation.farmSensitivity`; log di `gatecheck-report.md`
  (run 12:05 UTC).
- **Feature test 18/18 PASS**, nol console error; report +
  4 tab PNG di `evidence/feature-test/`. Board top y=561,5.
- **Screenshot (shots-a2.py, TR_BASE/TR_DASH/TR_OUT → coverfix):**
  board.png **443.936 B, 1440×1060, sha
  `b53ef944410fad120481b55d87777cc96c1276a87c5c7efb69c6c3038e3742dc`**;
  detail.png 325.266 B (`d5b5f18b…`); model.png 254.303 B
  (`6600c925…`) — semua ≤512 KiB, nol console error. Dicek
  visual: tidak ada overlap/teks terpotong; ke-9 elemen wajib
  terbaca di frame 1 (lihat daftar periksa di bawah); baris 1–12
  penuh, baris 13 terpotong di tepi bawah.
- **Fragility diverifikasi independen dari board.json:**
  S1 1/29/168, S2 65/33/100, S3 93/38/67 — sama persis dengan
  render. Shortlist top-5 (GoonFi $175,87/h · Temple $159,13/h
  · Granite $144,81/h · Set Protocol $140,97/h · Swan DAO
  $137,07/h), median jam 4,25 h (3,5–5,25 h), pool share median
  0,0764% — sama persis dengan board.json.

### Daftar periksa 9 elemen wajib di frame 1 (semua terverifikasi dari DOM render + board.json)

1. Tabel held-out evidence 4 baris di panel odds: blind
   0,8388 ±0,0160 P25–P75 0,8274–0,8429; WF 0,7314 Brier
   0,2425; placebo 0,5270 rejected; miss 25,2% (coverage
   74,8%).
2. Baris fragility oranye di panel farm: 1/29/168 · 65/33/100 ·
   93/38/67, dihitung live.
3. Hurdle+counts+actionable satu baris: "96 Farm now · 42
   Marginal · 60 Skip — FARM ≥$25/h · Marginal ≥$0/h · net =
   drop − gas − $92.31 carry on $10,000/12 wk ÷ active hours."
4. Shortlist Farm now top-5 (terverifikasi di atas).
5. Satu kalimat board reading kenapa #1 EV Skip ("Reading: #1
   EV Bittensor dTAO is only Marginal ($12.02 net/h)… USDD and
   Veda, are both Skip.").
6. Range digambar di kolom Implied: bar log + tick gross + rank
   p10–p90 (kini inline sesudah nilai tebal).
7. Tangibilitas farm: median 4,25 h total (3,5–5,25 h) ·
   upkeep 0,5 h/wk · 2 actions/wk · pool $10.000 = median
   0,076% TVL · drop 10% · Exit: TVL -30% / drop claimed →
   close 24 h; no token 14 d → re-price.
8. Disclosure seleksi ("6 variants; A2 chosen — no untouched
   holdout") + WF Brier jujur di foot odds (0,2425 vs blind
   0,1514).
9. Integrity strip 8 PASS + ledger 758 (= 198 + 416 + 144).

### Uji thumbnail (~300px) — JUJUR

board.png di-downscale ke 300×221 (PIL LANCZOS) dan dibaca
visual. **Hampir tidak ada teks yang terbaca** — sama seperti
v161: hanya judul "Token Radar v6 — A2" yang nyaris terbaca;
stat cards, kelima panel, farmline, shortlist, kalimat board
reading, baris fragility, baris evidence, disclosure, dan teks
"rank p10–p90" semuanya tidak terbaca. Yang bertahan hanya
struktur layout dan warna (coretan oranye fragility, titik hijau
PASS, gumpalan Net hijau/merah, garis range bar). **Yang BERUBAH
dan justru terlihat di thumbnail:** tabel ranking kini terbaca
sebagai tabel yang DALAM — 12 baris dengan pills Farm
kuning/abu-abu dan gumpalan Net — bukan lagi 2 baris. Alasan
juri "both remain dense at thumbnail size" tetap berlaku untuk
TEKS di thumbnail; tetapi cacat penentu kekalahan Set A v161
("only two rows", disebut eksplisit oleh 3 dari 5 kekalahan)
sudah tidak ada, dan hilangnya cacat itu terlihat bahkan pada
300px. Tidak ada klaim sebaliknya yang dibuat di sini.

### Catatan kosmetik (bukan cacat)

- Strip menampilkan "PASS offline" tanpa detail (dulu "PASS
  offline no URLs") sehingga ada spasi ganda sebelum separator
  berikutnya ("PASS offline  ·"). Tidak diperbaiki — memerlukan
  satu putaran regen + screenshot + gatecheck + feature-test
  penuh demi satu spasi yang tidak terlihat pada screenshot.
- Foot odds 3 baris, bukan 2 seperti target anggaran — kalimat
  kejujuran Brier + konteks kelas ~0,80 tidak muat dalam 2
  baris pada lebar panel 256px tanpa memotong kata; diterima
  karena anggaran baris tetap tercapai (12 ≥ 10).
- Baris operator/pool gabungan 5 baris, bukan 1–2 seperti
  arahan awal — 189 karakter konten wajib (median + range +
  upkeep + kadens + pool share + drop share + exit rule) tidak
  muat dalam 2 baris × ~47 karakter; diterima karena panel
  farm (288px) bukan lagi penentu tinggi (odds 289,6px yang
  menentukan) dan anggaran baris tetap tercapai.
- Teks verdict detail-view "strong candidate" (`main.ts:920`)
  tetap ada — di luar frame 1, `main.ts` di luar mandat (catatan
  yang sama seperti v161).

### Package files + sha256 (coverfix, dihitung ULANG sesudah semua file final)

Dihitung dengan `sha256sum` atas seluruh paket kecuali file ini
sendiri (hash-nya berubah saat daftar ini ditulis). Tidak ada
file yang tidak terdaftar; `__pycache__` tidak ada di paket.
Perbedaan vs daftar v161: daftar ini LENGKAP untuk
`evidence/duels-v161/` (report.md, results.json, dan raw
A2–A10/B1–B10 yang ditambahkan agen duel sesudah daftar v161
ditulis — daftar lama dihitung sebelum file duel ditambahkan).
Tidak berubah vs v161: `main.ts` (`c9a8f907…`), `board.json`,
`ledger.json`, `validation.json`, `methodology.md`, dan semua
evidence kecuali laporan feature-test. Berubah: `dashboard/`
(3 file presentasi), `dossier.json`, `screenshots/` (3 PNG),
`gatecheck-report.md`, `evidence/feature-test/*`.

```
779725ce0e92e471f085d0d49d95efcb45403966b19ba06f8c4457690bf6f81e  .gitignore
f4bcbb4732c7efd0b4cb0361f4b90d633206dde86a9e6549b2bcf75eb4dc59a4  LICENSE
4bc238135231cc88279d3e6956d12ad8cacd85fdcceda1f6e12d458aff422c66  READINESS.md
4e85cb42ec8c2bcde5ea136ed56f305d1ac8fa933758635d07791b5f5614f46b  README.md
a3cbc1135d6992270b7652fe4d181345ec58248d581128d1106537f79368ed9a  REBUILD.md
45ecd9e498ed3b9f240fda18f3d045768ce5c6c9fa00291b2c189f8327a6f13f  board.json
c6cce8b218d3dd76dea0b2fb56009310cc8fd9569ad40413ca381c22c3629c40  dashboard/app.css
195b707cb4f9d29679c4aeb314ed7aff13ddb808f389aa424dfa4304bfc030fc  dashboard/app.js
b25da745667ad5fc6d3ab2953783259733f542ac0c7f073ee3db34da66761586  dashboard/index.html
35cc1a118607e523282c048ab6d2d53db64b954de1c482cbb889a6f21d1361ba  dashboard/methodology.md
181834d67104d11f552fdf66e2d11cde31c7c011c3cd3466307ee4639eafb98d  dossier.json
cb4a5b1fd5f865413f62fbd14cee2f01c81d3ecc9d5a9bc5047c90a7de11198e  evidence/duels-coverfix/duels-coverfix-assignments.json
edd665acad92c862fbcfd0245fb79ef9492773ebf0b8caa14348fcaec3c3ef11  evidence/duels-coverfix/duels-coverfix-report.md
ebb62ad0c22322aeec145da7810d8506ef7e63959b866f61c170454b5e4054fe  evidence/duels-coverfix/duels-coverfix-results.json
3f7de0e9d3c621649a417db37b6e85240931b1419fde64e50af9e705461cba5c  evidence/duels-coverfix/judge-runner.py
4c38322c5d54aa01d6675a526d0c4d284b50f0bb018e1e49fe1347922c1e719b  evidence/duels-coverfix/raw/A1.attempt1.json
5ec912a8685e56f2bd90cffe17b3a1f25c072f0bab6f8362825e725fce5f4e1e  evidence/duels-coverfix/raw/A10.attempt1.json
b17ca09c849bc7d33c3fd4205b088a77705fc3a8cdc0f70fb3f48224b63f541a  evidence/duels-coverfix/raw/A2.attempt1.json
a8674a955009b1e113b8113e5ebbd3b341602b70b83d84a36a94df98af003e50  evidence/duels-coverfix/raw/A3.attempt1.json
305c41e17598d045cc3ac0b89fb4023f28e11328c95acd2d7599f4948b8681ec  evidence/duels-coverfix/raw/A4.attempt1.json
eb22e7b0568a56293e863788ff4cd121659b950e5719ed01a3930f99c10ef8b9  evidence/duels-coverfix/raw/A4.attempt2.json
5ee9201cc6d7520f71a954a722585809107cb2febe705626437c4842593e9624  evidence/duels-coverfix/raw/A5.attempt1.json
fb23b84b231486a86db1a345855851b0f0a62b65450c9727883ef1a287cf575b  evidence/duels-coverfix/raw/A6.attempt1.json
7e2dd244b4b76249dcc7ebfe8ff6fd9a40f996865059c80311a9d72fb8163f39  evidence/duels-coverfix/raw/A7.attempt1.json
9ec93c663a8ab5da4ce5025f7dad175785ac22416eaf19c820060532e2864965  evidence/duels-coverfix/raw/A8.attempt1.json
5beeb77605beb19dc1023d7f0e085684cac24e7b0835db678f809bf3046d126f  evidence/duels-coverfix/raw/A9.attempt1.json
ba779bd529a5348dadb7cfa4b349791406d51770fe72925b2591e0454091fb62  evidence/duels-coverfix/raw/B1.attempt1.json
2694df9975e6738281938b8946a1bc481b94e372fc02f7e4501d0327d2508a30  evidence/duels-coverfix/raw/B10.attempt1.json
04b339bdfa94517e00becb84ec3e1f73e157e8b8885f58de216692a9ed3e2788  evidence/duels-coverfix/raw/B2.attempt1.json
337c70eafe778ee1752db3c68425541d6db0e1e32a11b8a6c76ea9fcd6d0b017  evidence/duels-coverfix/raw/B3.attempt1.json
dd1dd42f83d72bea15f53bb286d9fb8c41df2c56ad359b7939121e7ef09a16ef  evidence/duels-coverfix/raw/B4.attempt1.json
31c5df4dee04bdc89603efef2c881c96dd12792eaaf2e5c04b5030409e661d3f  evidence/duels-coverfix/raw/B5.attempt1.json
6ccb2e1846d9a7d67f75b85a814d58d46beb09619f879fdecc00bd4a34058f6b  evidence/duels-coverfix/raw/B6.attempt1.json
089d6e9894a9433a4022303e7b49f78d61d408c5982c595ad8d56928c957781c  evidence/duels-coverfix/raw/B7.attempt1.json
9fa2f705f73261d659135d147ea9254874f7b2293713dea68e0bfd2aa81f747f  evidence/duels-coverfix/raw/B8.attempt1.json
20d2fd7af13513f787dcee7e200d5fe864c344dada51b2fc17f4ba8cc6b49856  evidence/duels-coverfix/raw/B9.attempt1.json
9d6d3506b836f0f879a088609ac9338a818cb49a96fabe29d47744d1cbc640db  evidence/duels-coverfix/run-rest.log
9715493f4cebf9fa87edab41d51b346ff4818ff183526494ea28536447d401b5  evidence/duels-coverfix/run-summary.json
50ee7dcacc1ff140b8a7fc4b049fa9e6547e51b20a8b01af9e3097517f0560e0  evidence/duels-v161/HOLD-note.md
119ff0fcebed7d0c81bdfe90e52622ea996141225287a796833213e2886a078f  evidence/duels-v161/duels-v161-assignments.json
dadba73af376e80e852836ecaff09af105eae796438d1415bc406b04dfeafcb0  evidence/duels-v161/duels-v161-report.md
c9a228eacd949eb1d294089b0b06c913e4b3f006514b9c364024d58db87ce7df  evidence/duels-v161/duels-v161-results.json
8c27f0301f314de106a3dfb07ecdc3168a1a2457dff4f2da529e3758e3e1215b  evidence/duels-v161/judge-runner.py
92734f72ee0c7cbd903a5cad7a94a2c6fe4d53723844eb6f0f7e1ec3dc3adde9  evidence/duels-v161/raw/A1.attempt1.json
b19ea065c0c0ebba94e18505f2f90852e5cad289ddd7b8f3588baf803829a361  evidence/duels-v161/raw/A1.attempt2.json
fed4eff0bf18ac922dab82c62b52b7d7f92cc0ff7fb733d3ef8f80d5b531406e  evidence/duels-v161/raw/A1.attempt3.json
d583417f845fa0a7a35abff14c06034baec4b31c530536ce5a8d4957e02a2329  evidence/duels-v161/raw/A10.attempt1.json
794fe42474b3e10892aac4feed6d5d286ae09db51f2b514c6098223e9375400b  evidence/duels-v161/raw/A2.attempt1.json
61e3170961ed9e3ce1a10933d2bdc506d939c803a3390046ad2d4741bcc6512c  evidence/duels-v161/raw/A3.attempt1.json
86f826e3caae9ff245a3bb7ebc786aedd3d447854cd3c241e4e8c20928ca93b6  evidence/duels-v161/raw/A4.attempt1.json
5e4ed103435c77d6b507eec9f7c80d8cc9462f2255f87d2afe6b878a3ff9f353  evidence/duels-v161/raw/A5.attempt1.json
12f303a842908355e2a7f8a8f987e899be8d17bb5abc9460c3e3c90fe5c8ff13  evidence/duels-v161/raw/A5.attempt2.json
17c4f90823f132466d3ed35ab486e5ab0481899ce8e27641861675d5482f765e  evidence/duels-v161/raw/A6.attempt1.json
14ba34d9656bbb38699ac210986eb55680d707c70fb108daa929b7d6dd37f8a6  evidence/duels-v161/raw/A7.attempt1.json
e8ed8ee86e0f93f408dcbc4320a2668213f292cb2d1707f50d0f5e3391ec59c8  evidence/duels-v161/raw/A8.attempt1.json
d19b8284cb46f5982e876076df8097071ea0cc1a1b65a5e3450ca631ee5d0975  evidence/duels-v161/raw/A9.attempt1.json
02d6cde8df486615cc52fada877d4fc32cc7f48d94b61342267a3fcbc84f6d7a  evidence/duels-v161/raw/B1.attempt1.json
525ef1e94ee01a18866222394201c63883c164e03a3d081974dcfb37df4a01f0  evidence/duels-v161/raw/B10.attempt1.json
9cb29040f1a90da34b4a7ea42de2d299fc93b6ac56370c2fbd1cb364019d19ec  evidence/duels-v161/raw/B2.attempt1.json
2182b7f68c5608ac08c5c7366813fe09c3da636328f729412ddc5a16d7af2a72  evidence/duels-v161/raw/B3.attempt1.json
05980c5056b9212a0e29a17073739f14655ce281438cc88e87f47d2697a6dc86  evidence/duels-v161/raw/B4.attempt1.json
23fffbbc77598b7279eb6430b29fbc1691fea1049983b156d1a6395901574dd5  evidence/duels-v161/raw/B5.attempt1.json
11a6aaa2fcbf22dadcd47a8fb746f753064e1f7cb0c290e4606f7cf153a4511d  evidence/duels-v161/raw/B6.attempt1.json
38531f1e89f5f54b0c449439a51ce546b184af87e6b3ba900b06b8e0ab0d1a2f  evidence/duels-v161/raw/B7.attempt1.json
be252c9b74e0300727b1482045b0ec768b44de6788e7238fee36c1700a45af65  evidence/duels-v161/raw/B8.attempt1.json
37c632ad6a39a0e7f4aa98521458f2179ef8f12e02bbf411ccf95b9fa70328e4  evidence/duels-v161/raw/B9.attempt1.json
974dcf9ec5d3256b27148b507a5b806a817ca4eb1dbe1df55f1748f8de476efa  evidence/duels-v161/run-summary.json
720bdb521e33e66bcfcee303e778447df2238bc887de1e739622cc1b1b9dfe9a  evidence/feature-test/feature-test-report.json
1e867ba97f9a3aef68a338648825e37ee38e540c7b8841ce4f814a0ade83609c  evidence/feature-test/tab-board.png
980ffe6b27157010211ca6e41e6cfe5b86691f932e563c527dfc02a3920b313a  evidence/feature-test/tab-ledger.png
922474b8c91e34b92b2be62037e7ef7a8d9f9da7b84558b306821bb1273cea14  evidence/feature-test/tab-live.png
6600c925b73ad5da4a7f14b4bbb56df52fa5ea501e9b53f42b0d17a9f7aa5e05  evidence/feature-test/tab-model.png
dd9b54fffbe353e5d374aac1f147827ad4a4808f9013256c5710ba1b0c551ccf  evidence/locked-a/REPRODUCE.md
3a46d141aa7e5f06b6ce5ce0893ad80029d674631ca738580471e6f030ee13af  evidence/locked-a/comps14-ablation-report.md
3959650cc18126dd772e117377b72d4f8401c7b05321eeb4e09cf24aea2a45ac  evidence/locked-a/comps14-ablation-run1.log
3959650cc18126dd772e117377b72d4f8401c7b05321eeb4e09cf24aea2a45ac  evidence/locked-a/comps14-ablation-run2.log
b0215c6c50cb3538f19f5d0c6e605b863e24eb5c8cf38dec365ca17782fbfde2  evidence/locked-a/comps14-ablation.mjs
f0fbe7bd60f6b5117c2d9ad79095d5f6ead36e66869b4831e4ecb63256945283  evidence/locked-a/wf-focused-round-report.md
05ffe5c07dbacc7018b6d805a392aea3fa52fd9df48df48fe98a92306c5bfc86  feature-test-a2.py
1d2c46409abbf798b52c9e58cbafb3382636adb8e05fdf92051d642e108377b3  gatecheck-report.md
ea93635fe2d17f66cae48852a39bef2d65c8ebcca73c101042d4da4f6b9f3c73  gatecheck.py
2f47164220cd005602568e39a1db4a52947b3c5e6e92fe99de5a9b80c8685122  ledger.json
c9a8f907e103b45c9fd3762460d64c155ca7cc88375b121a7dff659c2f1293c4  main.ts
b53ef944410fad120481b55d87777cc96c1276a87c5c7efb69c6c3038e3742dc  screenshots/board.png
d5b5f18b7c7540ad0708724d1100c4742a2b8f3e2d725b0a8b9af9a368034bbe  screenshots/detail.png
6600c925b73ad5da4a7f14b4bbb56df52fa5ea501e9b53f42b0d17a9f7aa5e05  screenshots/model.png
ae76baf100b2ce0a6100b1cdf9f9b15b05eda811c215927e7b9a1be86e81f1d0  shots-a2.py
04e42adeef42beeec2fca5ececb96b1c52767e5b63094f0270e4a3fb2ffdabb7  validation.json
9ca51b6e5cd84fe46cb0efa61e2ea99365a1fb0e21f2b75e6007f977f0dc326e  vendor/makefun-board.ts
```

Self-check: daftar di atas dihitung ulang SESUDAH semua file duel
H9 coverfix ditambahkan (`evidence/duels-coverfix/` lengkap: report,
results, assignments, runner, raw 21 file, run-summary, run-rest.log)
dan SESUDAH bagian duel H9 coverfix ditambahkan ke file ini — hanya
file ini sendiri yang berubah sesudah perhitungan itu, dan file ini
tidak terdaftar. `sha256sum -c` atas daftar di atas lolos. Duel H9
ulang atas cover baru SELESAI — LOLOS (Set A 8/10, Set B 10/10), lihat
bagian "H9 duels coverfix" di akhir file ini.

### Putusan: cover SIAP untuk duel H9 ulang

**SIAP.** Board.png baru menampilkan **12 baris ranking penuh**
(target ≥10; v161 hanya 1), dengan kesembilan elemen wajib tetap
terbaca di frame 1 dan terverifikasi terhadap board.json
(fragility, shortlist, median jam, pool share dihitung ulang
independen dan cocok persis). Gatecheck 20/20 (paket + eval copy),
feature-test 18/18, nol console error, regenerasi deterministik
byte-identik, dossier text di bawah cap. Model odds, farm re-base,
dan semua angka board tidak berubah. Satu-satunya penyimpangan
dari resep (rank p10–p90 inline) didokumentasikan di atas dengan
alasannya, dan tidak ada konten yang hilang karenanya. Catatan
jujur: teks thumbnail tetap tidak terbaca (sama seperti v161 dan
lawan-lawannya) — tetapi cacat penentu kekalahan Set A ("only two
rows") sudah hilang, dan hilangnya cacat itu terlihat bahkan pada
300px. Duel H9 ulang kini menguji cover yang memperbaiki persis
alasan kekalahan itu, tanpa mengorbankan apa pun yang membuat
Set B 10/10.

---

## H9 duels coverfix — HASIL FINAL (10 Des 2026 ~19:11–19:36 WIB, subagen duel)

**H9 coverfix LOLOS.** Cover yang dinilai: `screenshots/board.png`,
sha256 `b53ef944410fad120481b55d87777cc96c1276a87c5c7efb69c6c3038e3742dc`
(443.936 B, 1440×1060) — 12 baris ranking penuh (baris 1–12, baris 13
sebagian), kelima panel + integrity strip + controls + board-reading
sentence di frame 1; "rank p10–p90" inline sesudah nilai implied tebal.
Validasi pilot lulus: A1 balot lengkap attempt 1 (finish=stop, 8.927
token); baru setelah itu 19 duel sisanya dijalankan. Protokol replikasi
1:1 v161 (runner `evidence/duels-coverfix/judge-runner.py`, salinan v161
dengan path diubah; prompt verdict-first, max_tokens 8000, temperature
0.7; assignments 1:1 v161, seed 20261213 dicatat — panggilan API tidak
menerima parameter seed).

- **Set A (vs top 1–3): 8/10 label / 8/10 konten — LOLOS** (gate ≥7/10).
  Menang: A1, A3 (teman); A4, A5 (kiencx); A7, A8, A9, A10 (beni).
  Kalah: A2 (teman), A6 (kiencx). Per lawan: teman 2/3, kiencx 2/3,
  beni 4/4. Tidak ada inversi atribusi.
- **Set B (vs Lead #2.202): 10/10 label / 10/10 konten — LOLOS.**
  Tidak ada inversi atribusi.
- Perbandingan: Set A 9/10 (A2) → 5/10 (v161) → **8/10 (coverfix)**;
  Set B 8/10 label (A2) → 10/10 (v161) → **10/10 (coverfix)**.
- **Pembunuh "2 baris" sudah hilang.** Tidak satu pun dari 20 juri yang
  menyebut "only two rows" / "cut to two rows" (frasa di 3 dari 5
  kekalahan v161); kemenangan-kemenangan mengutip "every ranked row" /
  "clearly ranked table" + net $/$-per-jam per baris.
- **Dua kekalahan Set A — alasan verbatim (tema sama: bukti lawan
  tersaji sebagai tabel/bagian berlabel khusus):**
  - A2 (teman): *"Cover B presents held-out model validation more
    transparently with dedicated RMSE/Brier/AUC tables and is more
    scannable at a glance via its top summary metrics."*
  - A6 (kiencx): *"Cover A wins because it features a dedicated
    \"OUT-OF-SAMPLE EVIDENCE\" section with specific held-out validation
    numbers, directly satisfying the model evidence criterion more
    transparently than Cover B's aggregate metrics."*
- **Bedah sumbu Set B (dari 10 balot; runner tidak memberi skor
  per-sumbu, jadi ini kualitatif, bukan angka):** (2) bukti model dan
  (3) farm adalah sumbu penentu — setiap balot mengutip blind
  0.8388/WF 0.7314/LOO 1.061/net +$51.09/$12.02/h mine vs satu baris
  median-miss ×7.35/×2.33 Lead tanpa AUC/Brier/tabel term/net
  $/$-per-jam. (1) ranking bukan penentu di set ini; (4) keterbacaan
  tidak disebut di satu pun REASON Set B (berbeda dengan v161 yang
  masih mencatat Lead "cleaner layout").
- **Perbandingan eksplisit dengan duel Yuri seq 9767–9768:** X (dua tuas:
  panel FARM CAMPAIGN + tabel HELD-OUT EVIDENCE di frame 1) menang A
  7,15/10, B 5,45/10 vs Y (visual-fix) A 5,90/10, B 4,30/10; bedah sumbu
  Set B: farm economics +0,50 dan evidence transparency +0,50, dan
  completeness +0,70 vs +0,25. **Dua tuas yang sama memenangkan sumbu
  yang sama di duel ini:** kedua tuas ada di cover coverfix (panel FARM
  CAMPAIGN + tabel HELD-OUT EVIDENCE 4 baris di panel odds) dan semua 10
  balot Set B mengutip keduanya (angka held-out DAN net $/$-per-jam)
  sebagai alasan menang. Paralel completeness: 12 baris (vs 2 di v161)
  mengangkat Set A 5/10 → 8/10. Caveat: Yuri memakai skor per-sumbu,
  runner ini tidak — perbandingan bersifat kualitatif dari 10
  REASON+EVIDENCE, bukan angka 1:1. Odds tetap plafon model.
- **Pemeriksaan sumbu visual Set B — FLAG Yuko-9768 (eksplisit):**
  alasan TERCATAT (REASON+EVIDENCE): **tidak ada regresi visual di
  Set B** — 0/10 REASON menyebut kepadatan/kebersihan; visual tidak
  membalik satu balot pun. TETAPI deliberasi (reasoning_content, bukan
  alasan tercatat): 9/10 juri Set B menyebut cover mine "dense" dan
  ~8/10 menyebut Lead "cleaner" (B3: *"It's very dense, lots of text,
  multiple panels, small fonts"* vs *"Cleaner, larger text, simpler
  layout"*; B10: *"The extra info density doesn't make it
  unreadable"*). Pola berulang: "dense TAPI masih terbaca/terorganisir"
  vs "cleaner TAPI kehilangan info kunci" — kepadatan dicatat lalu
  dimaafkan karena jarak bukti (2)+(3) terlalu besar. **Ini kemenangan
  10/10 yang mengandung kekalahan laten di sumbu visual.** Di Set A
  visual SUDAH ikut menentukan 2 kekalahan (A2 alasan tercatat soal
  scannability; A6 deliberasi "cleaner top metrics" + "text is very
  small"). Sumber kepadatan terukur: canvas tetap 1440×1060 (TIDAK 1182
  seperti Yuri — ini yang menahan visual dari regresi penuh), tetapi
  baris tabel 56,7 → 38,7 px, panel 511,4 → 289,6 px, font 12 → 11 px.
  **Arahan Yuko 9768 berlaku penuh untuk iterasi berikutnya: pulihkan
  sumbu visual TANPA membuang dua panel yang menang** — rapatkan/atur
  ulang layout agar panel tetap di frame 1 dengan huruf terbaca,
  kepadatan turun, board tetap jelas di thumbnail; jangan kembali ke
  teks kecil (font sudah 12→11 px; deliberasi sudah mengeluh "small
  fonts") dan jangan pindah bukti ke frame 3. Target terukur: deliberasi
  berhenti menyebut "dense"/"small fonts" sementara REASON Set B tetap
  mengutip (2)+(3) di 10/10 balot. Bila iterasi mengubah cover, duel H9
  diulang penuh — hasil coverfix ini tidak berlaku untuk cover hasil
  revisi lanjutan.
- **Deviasi (dicatat jujur):** panel juri single-provider + single-model
  — Crowllm `nemotron-3.5-super-vl-120b-a12b:free`, 21 panggilan,
  136.245 token (125.957 balot sah: prompt 43.800 + completion 82.157;
  retry VOID A4 attempt 1: 10.288), biaya $0 (tier gratis). Coarena tetap
  tidak terjangkau (http=000, dites 1x selama run ini, ~19:12 WIB) —
  berbeda dari A2 (20 juri independen). 20 balot di sini bukan 20 juri
  independen. Satu retry VOID: A4 attempt 1 (finish=length, tanpa
  VERDICT), attempt 2 bersih. Semua 20 balot sah finish=stop (tidak ada
  balot lemah finish=length seperti v161 A6).
- **Implikasi: H9 LOLOS — gate H9 (≥7/10 kedua set) terpenuhi; coverfix
  boleh diajukan untuk deposit ulang** (keputusan akhir di tangan parent
  — bundle, kit-check 185, upload, dan submit BUKAN bagian tugas duel
  ini). Deadline setor ulang 12 Des 2026 22:00 WIB; kuota Meguri masih
  can_submit FALSE (5/5). Perbaikan opsional sebelum setor ulang (bukan
  syarat): tabel validasi berlabel khusus di frame 1 (pelajaran A2/A6)
  dan pemulihan sumbu visual ala Yuko-9768 — bila dilakukan, duel H9
  diulang penuh atas cover baru.
- Bukti: `evidence/duels-coverfix/duels-coverfix-results.json` (20 balot,
  raw_content terverifikasi verbatim vs `raw/*.json`, + meta
  `yuri_9767_comparison`), `duels-coverfix-report.md` (laporan lengkap +
  alasan verbatim + bedah Set B + perbandingan Yuri 9767 + pemeriksaan
  visual + FLAG Yuko-9768), `duels-coverfix-assignments.json`
  (+ `board_sha256` coverfix per entri), `raw/*.json` (21 respons API
  mentah), `run-summary.json`, `judge-runner.py`, `run-rest.log`.

---

## Coverfix v3 — revisi display (11 Des 2026, butir 2 Yua seq 10498 + Yuko seq 10490 butir 1–4)

Display-only. Model TIDAK berubah: `main.ts` tidak disentuh (sha256
`c9a8f907…` tetap), dan regenerasi dari snapshot kit-185 menghasilkan
`board.json` / `ledger.json` / `validation.json` byte-identik dengan
paket terdeposit (sha256 berturut-turut `45ecd9e4…`, `2f471642…`,
`04e42ade…`, sama sebelum dan sesudah revisi). Tidak ada klaim LOLOS
untuk v3; paket ini masih menunggu verdict tim dan duel ulang di cover
baru (duel bukan bagian tugas ini, `evidence/duels-*` tidak disentuh).

### Yang diubah, per file

- `dashboard/index.html` — strip Aura baru (`#auraband`) di bawah 5
  panel bukti; kolom **Status** terpisah di tabel board; subtitle kini
  diisi app.js dari data (bukan angka ketik).
- `dashboard/app.js` — (1) strip **Aura top-10 band** literal di frame
  1: band value-miss ×2.08–×2.81 dan Brier 0.168–0.227, berdampingan
  dengan pool EV $1,535,929,689, value miss ×2.89 yang dinyatakan
  **OUTSIDE (above)** band itu (bukan inside), WF Brier 0.2425 di atas
  bandnya, WF AUC 0.7314 vs kelas top-10 ~0.78–0.84; foot panel odds
  diselaraskan ke ~0.78–0.84. (2) Statcard kunci blind/WF/96·42·60
  diperbesar. (3) Badge status (watchlist/needs-check/no-token) pindah
  dari sel nama ke kolom Status sendiri; kolom Farm tetap sendiri.
  (4) Uang di detail diformat pemisah ribuan saat render
  ("about $10,001–$10,015", "$10,000") — display-only, string di
  board.json tidak berubah. (5) Angka kunci data-driven: pool EV =
  Σ `implied_value_usd` dari rows, value miss = e^(med-log-err),
  WF Brier/AUC dari locked-(A), subtitle/statcard/panel dari
  meta/rows — adopsi model baru cukup regenerasi `radar-data.js`.
  Komentar dipadatkan (maks 2 baris per blok) agar
  app.css+app.js+index.html muat di cap teks dossier 64 KiB dan
  section index/methodology tetap tampil di dossier.
- `dashboard/app.css` — judul 21→36px, statcard kunci 27px, panel
  5 kolom 11→13px (kolom farm/odds lebih lebar), strip Aura 24px,
  kontras naik (--text #f2f4f8, --muted #aab4c4), margin full-width
  16px, badge Status. Komentar dipadatkan seperti app.js.
- `shots-a2.py` — tinggi frame DIUKUR dari layout: board berakhir
  persis sesudah baris ranking 12 (1440×1183), detail sesudah grid
  kartu sehingga tabel Nearest Comparables utuh termasuk baris Tornado
  Cash (1440×1186), model sesudah tabel Token Odds utuh (1440×1100);
  assert band Aura (angka kita dibaca dari board/validation paket,
  bukan diketik), format $10,001, tanpa overflow horizontal, nol
  console error. PNG di-re-encode lossless (ffmpeg pred=none,
  piksel identik terverifikasi frame-MD5) agar di bawah cap 512 KiB.
- `feature-test-a2.py` — default TR_BASE diarahkan ke paket v3 ini.
- `README.md` — baris judul entri "Token Radar v6 — A2" (konsisten
  dengan dashboard/dossier cover), catatan coverfix v3 jujur, dimensi
  screenshot diperbarui.
- Turunan yang di-regenerate: `screenshots/{board,detail,model}.png`,
  `dossier.json`, `gatecheck-report.md`,
  `evidence/feature-test/*`. `dashboard/radar-data.js` dan
  `work/validation.json` adalah file generated (gitignored) dan tidak
  ditinggalkan di paket.

### Verifikasi (fresh, sesudah semua file final)

- Screenshot sha256: board `228b9134…` (380.039 B, 1440×1183),
  detail `a47e055b…` (309.815 B, 1440×1186), model `5927ce67…`
  (242.589 B, 1440×1100). Render dua kali byte-identik (sha sama).
- `dossier.json` sha256 `412a2293…`, dibangun main.ts dari dashboard
  + screenshot final; regenerasi main.ts dua kali byte-identik.
- gatecheck.py **20/20 PASS** di paket bare dan **20/20 PASS** di eval
  copy (meta placebo/farmSensitivity == validation).
- feature-test-a2.py **18/18 PASS**, 0 console error (pagination
  20/halaman + Next/Previous, filter chain/kategori/tier + search +
  Cap/Drop/Horizon + Reset/CSV/JSON, 5 panel, integrity strip 8 PASS,
  detail — semua tetap jalan; field `implied_value_usd` utuh).
- Thumbnail 300px (ffmpeg lanczos dari board.png, dibaca visual):
  judul "Token Radar v6 — A2" terbaca jelas; angka kunci 0.8388 /
  0.7314 / 96·42·60 terbaca; angka besar strip Aura ($1,535,929,689,
  ×2.89, 0.2425, 0.7314) terbaca. Jujur: isi teks 5 panel dan baris
  board TIDAK terbaca di 300px — yang bertahan struktur, badge
  Status/Farm, dan kedalaman 12 baris.

### Angka hardcode yang tersisa (audit untuk adopsi model)

- Di copy dashboard hanya referensi eksternal band Aura yang literal:
  ×2.08–×2.81, 0.168–0.227, kelas ~0.78–0.84 (memang band pembanding,
  bukan angka model kita). Semua angka kita di cover data-driven.
- Di luar copy: assert/test masih menyebut angka saat ini —
  feature-test (pills 96/42/60, model 0.8388, detail 8 steps),
  gatecheck (farm 96/42/60, ledger 198/416/144), shots-a2 hanya band
  Aura literal (angka kita sudah dibaca dari board/validation).
  README/REVISION/methodology menyebut angka saat ini sebagai catatan.
  Bila model kandidat (WF 0,7755–0,7873) diadopsi tim/CEO, angka
  cover berubah lewat regenerasi; assert/test dan catatan di atas
  yang perlu disesuaikan koordinator, struktur/strip tidak berubah.

## Coverfix v3 + F3 (11 Des 2026, koordinator lanjutan)

Model F3 diadopsi (aturan adopsi: WF naik material menuju ~0,78+ DAN
blind ≥0,83 DAN placebo rejected — F3 memenuhi ketiganya secara
numerik). Checkpoint sebelum vs sesudah (rank614, protokol locked-(A)
+ WF (A)/Lucy yang sama, baseline ter-reproduksi persis):

| kandidat | blind AUC | blind Brier | WF AUC | WF Brier | placebo | strict placebo |
|---|---|---|---|---|---|---|
| A2 baseline (6 fitur) | 0,8388 | 0,1514 | 0,7314 | 0,2425 | 0,5270 | — |
| F7 = A2 + clone_loo + era + missing + version_num, cat_smooth 50 | 0,8776 | 0,1431 | 0,7782 | 0,2009 | 0,4840 | — |
| F2 = F7 tanpa version_num | 0,8770 | 0,1464 | 0,7755 | 0,2025 | 0,4822 | 0,5158 |
| **F3 = F2 + 8 keyword nama (diadopsi)** | **0,8773** | **0,1446** | **0,7873** | **0,1955** | **0,4917** | **0,5213** |

Sumber terobosan = fitur identitas keluarga (first-token/stem target
encoding leave-one-out, train-only). Klaim A2 "tanpa fitur turunan
nama" DIBATALKAN dan dinyatakan terbuka di cover (panel "Token odds
— F3 (identity + keywords)"), methodology, README, main.ts. Bukan
kebocoran label test (TE train-only, LOO di train, sibling WF
strictly lebih dulu), tapi memorisasi identitas keluarga; ~1/6 baris
test punya keluarga dikenal. Tanpa identitas/keyword plafon jujur
WF ≈0,74–0,75 (terbaik smooth50+λ0: 0,7450). ~80 varian disaring
pada locked-(A)+WF yang sama — angka F3 optimistis sebesar bias
seleksi itu, dinyatakan di cover ("Selection: ~80 variants screened
… no untouched holdout"). Bukti penuh: evidence/model-exp/REPORT.md.

Integrasi: main.ts F3 21 fitur (urutan A2 base cat_smooth 50 +
clone_loo 4 + kw8 + era + missing 2), LOCKED_A_COMMITTED = nilai F3
(cross-check diff 2,2e-16), placebo + placebo strict (shuffle
sebelum konteks) di meta/validation/cover, tabel term per grup
(A2 base 0,839/0,150 → +identitas 0,866/0,162 → +keyword 0,868/0,160
→ +era/missing 0,877/0,145). Board: rank 1 defi-saver-asset-management
$45,1M odds 0,756 MARGINAL; pool EV $1.204.582.259; farm 74/46/78;
sensitivitas old 17/30/151, bar8 99/21/78. Band Aura: value miss
×2,89 tetap OUTSIDE (above); WF Brier 0,1955 kini inside band
0,168–0,227; WF AUC 0,7873 inside class ~0,78–0,84 (low end) —
verdict band dihitung app.js dari angka, bukan diasertakan.
Screenshot: board 1440×1215 sha256 a4c01fda…, detail 1440×1220,
model 1440×1125, 0 console error. Gatecheck 20/20 PASS,
feature-test 18/18 PASS, regen byte-identik (board e2d40d33…,
dossier 935b54ec…, ledger c7819f91…).
