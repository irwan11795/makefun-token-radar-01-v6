# H9 — Blind pairwise duels vs top 1–3 (Token Radar v6 revision, 10 Dec 2026)

## Protocol (documented, reproducible)
- Cover vs cover: my `screenshots/board.png` (1440x900, v7 with Farm column +
  Farm chip) vs each opponent's judge artifact image 0
  (`/api/submissions/<id>/artifact.webp?phase=dev&v=<16-hex>v1`, 1024x1024).
- Opponents: #1 teman-rehanja (`01a24ad6-afeb-7196-aba2-f5bbe91c5297`,
  96.8313%), #2 kiencx (`01a1f6cf-e85d-73ab-8bcd-5e50015f053a`, 96.6767%),
  #3 beni-1997 (`01a21153-6ca1-75a7-bbe7-f8b182704b96`, 96.6767%).
  All three have `source_withheld: true`; only the public judge artifacts
  were used. Images in `work/duels/`.
- Judge: a FRESH blind subagent per duel, given the two images as
  "Dashboard A" / "Dashboard B" (order randomised per duel, recorded
  below), told NOT to identify authors, asked to pick ONE winner on:
  (1) clear readable ranking, (2) honest model evidence on the cover,
  (3) farm guidance (what to farm + cost/hour), (4) readability at a
  glance. No rubric scored by me — only blind verdicts count (Yua
  rejected rubric-based H9, seq 9136-era steer).
- A/B attribution caveat (read this before trusting the labels): the
  judges' REASONS sometimes cite the other cover's exact numbers
  (e.g. D2 cites kiencx's Brier 0.215/0.320 while judging teman-rehanja;
  D5 cites teman-rehanja's x2.20/Brier 0.163 while judging beni-1997).
  The three top covers share one dense template family, so judges
  conflate their numbers. The tally below is therefore given BOTH ways:
  by the recorded A/B label AND by content (which cover the reasoning
  actually praises). Both give the same total: 3/10.

## Results — 3/10 (BELOW the >=7/10 bar; H9 FAILS)

| Duel | A | B | Judge pick | Winner by content | Mine? |
|------|---|---|------------|-------------------|-------|
| D1 | mine | #1 teman-rehanja | A | #1 (praises deep tables, "15 worth farming", placebo terms; criticises "few summary chips", THIN/SKIP) | LOSS |
| D2 | #1 | mine | A | #1/#2-style top cover (13 rows, Brier 0.215/0.320, 57%/76%, "Farm 14 of 198", MARGINAL $4.36-12; criticises mine "THIN/SKIP, unexplained $/h") | LOSS |
| D3 | mine | #2 kiencx | A | MINE (LOO 1.061, AUC 0.769/0.795, Veda THIN $1.72/h, DeFi Saver SKIP $5.88/h; B "tiny cluttered tables") | WIN |
| D4 | #2 | mine | A | #2/#3-style top cover (11 rows, x2.81, Brier 0.193/0.350, -$19.82/h, 9-step plan; criticises mine "THIN/SKIP only") | LOSS |
| D5 | mine | #3 beni-1997 | B | #1/#3-style top cover (x2.20, Brier 0.163/0.168, "15 worth farming", Marginal $3.14/$4.18) | LOSS |
| D6 | #3 | mine | A | #3 (x2.81, Brier 0.193/0.350, 50% vs 68%, "10 of 198", -$19.82/h, 11 rows; correctly attributed) | LOSS |
| D7 | #1 | mine | A | MINE (AUC 0.769/0.795 chips, THIN $1.72/h, SKIP $5.88/h, large legible type; B "walk-forward tables too small, top rows SKIP") | WIN |
| D8 | mine | #2 | B | #2 (LOO + walk-forward tables, Steakhouse $4.36, Gauntlet $5.87, 13 rows, plan controls; correctly attributed) | LOSS |
| D9 | #3 | mine | B | MINE (FARM/THIN/SKIP + $1.72/$2.31/$5.88, LOO 1.061, AUC 0.769/0.795; A "deeper tables crowd cover, tiny text") | WIN |
| D10 | mine | #3 | B | #2/#3-style top cover (x2.53, Brier 0.215/0.320, 57%/76%, "14 farmable", R25 +$46 $12/h, 13 rows; criticises mine "only top 5") | LOSS |

- By recorded A/B label: wins D1, D3, D9 = 3/10.
- By content (which cover the reasoning praises): wins D3, D7, D9 = 3/10.
- D1 and D7 swap between the two tallies (their judges' A/B attribution
  is inverted relative to the assignment); the total is 3/10 either way.
- Per-opponent (content): vs #1: 1 win / 2 losses (D1 L, D2 L, D7 W);
  vs #2: 1 win / 2 losses (D3 W, D4 L, D8 L); vs #3: 1 win / 3 losses
  (D5 L, D6 L, D9 W, D10 L).

## What the judges kept saying (recurring, all 10 duels)
Against my cover (why I lost 7):
1. Only ~5 rows visible (top covers show 11-13). "Wastes space on long
   chain lists" / "shows only the top 5". The chains column wraps to
   two lines and eats the viewport.
2. Validation is only summary chips (AUC/Brier/LOO) — no term-level
   held-out tables on the cover. Top covers print value-term
   LOO/walk-forward, odds-term Brier/AUC, and range-honesty tables
   with kept/not-kept per term.
3. Farm guidance is only THIN/SKIP + $/h. Top covers give per-row net
   DOLLARS (expected drop minus fees), a MARGINAL/SKIP verdict, net/hour,
   plus plan-size / drop-share / horizon controls and a step plan.
For my cover (why I won 3): legibility — large numbers, clear chips,
   THIN/SKIP + $/h is immediately readable; the dense top covers are
   "tiny, cluttered" and "hard to read at a glance" for some judges.

## What a redesign would need (not yet done)
1. Compact board rows so 10-12 rows fit in 1440x900 (truncate chains to
   first 3 + "+N", tighter padding) — addresses complaint #1.
2. Term-level held-out evidence tables on the cover (value LOO +
   walk-forward per term, odds Brier/AUC per term, range honesty) —
   addresses complaint #2. The numbers exist in main.ts meta.
3. Per-row net-of-fees dollars (expected value minus farm cost) beside
   the $/h — addresses complaint #3. Needs a small model addition.
- Honest caveat: even a denser cover may not reach 7/10 against these
  three, because their underlying walk-forward odds (0.798-0.846) are
  stronger than mine (0.687 mean) and a judge comparing evidence tables
  will see that. The walk-forward gap (H3) and the cover-density gap
  (H9) are the same underlying weakness.

## vs Lead #2.202 — BLOCKED, not run
Lead's submission ID was not found: the leaderboard API ignores
`offset`/`handle`, the submissions API has no handle filter and pages
by recency (Lead's entry is old; paging ~70k entries is infeasible),
and Tincan search (#Study, #diskusi-bounty) has no submission ID or
repo URL for Lead's #2.202 entry (handle steady-lynx-69). The vs-Lead
duel set needs Lead's submission ID or repo URL from the room (parent
to ask Lead/Yuko). Note: Lead (93.8417%) is far weaker than the top 3
(96.7-96.8%), so the vs-Lead set is the easier of the two — but the
gate needs BOTH sets >=7/10.

---

# H9 — REDESIGN ROUND r2 (10 Dec 2026, ~02:00 WIB) — cover density

## What changed (the redesign)
- Cover rebuilt for density: 11 rows visible in frame 1 (was ~5); chains truncated to first 2 + "+N"; row padding tightened.
- 6 stat cards (value LOO 1.061, odds AUC 0.769/0.795, odds Brier 0.193/0.186, walk-forward 0.687 mean / 0.746 pooled, farm labels 19/51/128, watchlist 40/40).
- 3 term-level held-out evidence tables on the cover: value terms (LOO per term, kept/rejected), odds terms (AUC/Brier per term, kept/rejected), range honesty (74.8% within band, 33.6% within-2x, band 1.661, bootstrap P25-P75 B=200).
- Per-row Net-of-fees column: Net $ = implied x plan cap / TVL x drop share - fees (gas + $5 slippage), default $1,000 plan x 10% drop share, with live plan-cap / drop-share controls. Farm pills (All 198 / FARM 19 / THIN 51 / SKIP 128).
- Ledger + integrity strip on one line (758 = 198 ranked + 416 live-token + 144 set aside).
- Model, board and rank order UNCHANGED: blind odds 0.769/0.795, walk-forward 0.687/0.746, FARM 19 / THIN 51 / SKIP 128, ledger 198+416+144=758. Verified: two main.ts runs byte-identical, gatecheck 16/16, dossier text 65,529 bytes (cap 65,536).

## Protocol r2 (documented, reproducible — per Yua seq 9158)
- Cover vs cover: my NEW `screenshots/board.png` (1440x900, r2 redesign) vs each opponent's cover image 0.
- Set A (vs top 1-3): opponents #1 teman-rehanja (`01a24ad6-afeb-7196-aba2-f5bbe91c5297`, 96.8313%), #2 kiencx (`01a1f6cf-e85d-73ab-8bcd-5e50015f053a`, 96.6767%), #3 beni-1997 (`01a21153-6ca1-75a7-bbe7-f8b182704b96`, 96.6767%). Images: the same judge artifact WebPs as round 1 (`work/duels/{teman-rehanja,kiencx,beni-1997}-0.webp`, 1024x1024). Split 3/3/4, same as round 1.
- Set B (vs Lead #2.202): Lead submission `01a22264-a6ab-70df-aa79-0fb1d3e49271`, repo confirmed by Lead seq 9156 as `https://github.com/mumun110795/token-radar-20261127`. Image: the repo's own `screenshots/1-board.jpg` (1440x900, downloaded from raw.githubusercontent.com), verified identical in content to the API artifact `lead-0.webp` (1024x640 downscale of the same cover). 10 duels, all vs image 0.
- Judge: a FRESH blind subagent per duel (20 judges total, one per duel), given the two images as "Cover A" / "Cover B" (order randomised per duel by seed 20261210, recorded in `work/duels/r2-assignments.json`), told NOT to identify authors, asked to pick ONE winner on the same 4 criteria as round 1: (1) clear readable ranking, (2) honest model evidence on the cover, (3) farm guidance (what to farm + cost/hour), (4) readability at a glance. No rubric scored by me.
- Judge identity + raw output: per Yua seq 9158 (Yuko's 8.5/10 and 7.5/10 were NOT independently verifiable because they carried no judge identity / raw output), EVERY duel below records the judge subagent ID and the judge's FULL raw verdict verbatim, so Yua can verify independently. The A/B assignment per duel is in `work/duels/r2-assignments.json`.
- A/B attribution caveat (same as round 1, worse this time): 3 of the 20 judges inverted their A/B attribution in the reasoning — they cite the OTHER cover's exact numbers for the letter they picked (A5, A6: judge calls my cover "B" when mine was "A"; A10: judge calls my cover "A" when mine was "B"). The tally is therefore given BOTH ways: by the recorded A/B label AND by content (which cover the reasoning actually praises, identified by the numbers it quotes). The two tallies differ in Set A and agree in Set B.

## Results

### Set A — vs top 1-3 (3 teman-rehanja, 3 kiencx, 4 beni-1997)

| Duel | Opponent | A | B | Judge pick | Label winner | Content winner | Attribution |
|------|----------|---|---|------------|--------------|----------------|-------------|
| A1 | teman-rehanja | teman-rehanja | mine | B | mine | mine | correct |
| A10 | beni-1997 | beni-1997 | mine | B | mine | opponent | INVERTED |
| A2 | teman-rehanja | mine | teman-rehanja | A | mine | mine | correct |
| A3 | teman-rehanja | mine | teman-rehanja | A | mine | mine | correct |
| A4 | kiencx | kiencx | mine | A | opponent | opponent | correct |
| A5 | kiencx | mine | kiencx | B | opponent | mine | INVERTED |
| A6 | kiencx | mine | kiencx | B | opponent | mine | INVERTED |
| A7 | beni-1997 | beni-1997 | mine | A | opponent | opponent | correct |
| A8 | beni-1997 | beni-1997 | mine | B | mine | mine | correct |
| A9 | beni-1997 | mine | beni-1997 | A | mine | mine | correct |

- By recorded A/B label: **6/10**. By content (which cover the reasoning praises): **7/10**.

- Per opponent (content): vs #1 teman-rehanja 3/3 (A1, A2, A3 all win); vs #2 kiencx 2/3 (A4 loss, A5 win, A6 win); vs #3 beni-1997 2/4 (A7 loss, A8 win, A9 win, A10 loss).
- Per opponent (label): vs #1 3/3; vs #2 0/3 (all three label losses are the two inversions A5/A6 plus the clean loss A4); vs #3 3/4 (A7 loss).

### Set B — vs Lead #2.202 (repo cover, 10 duels)

| Duel | Opponent | A | B | Judge pick | Label winner | Content winner | Attribution |
|------|----------|---|---|------------|--------------|----------------|-------------|
| B1 | lead | lead | mine | B | mine | mine | correct |
| B10 | lead | mine | lead | A | mine | mine | correct |
| B2 | lead | mine | lead | A | mine | mine | correct |
| B3 | lead | lead | mine | B | mine | mine | correct |
| B4 | lead | lead | mine | B | mine | mine | correct |
| B5 | lead | lead | mine | B | mine | mine | correct |
| B6 | lead | lead | mine | B | mine | mine | correct |
| B7 | lead | lead | mine | B | mine | mine | correct |
| B8 | lead | mine | lead | A | mine | mine | correct |
| B9 | lead | mine | lead | A | mine | mine | correct |

- By recorded A/B label: **10/10**. By content (which cover the reasoning praises): **10/10**.

- All 10 judges correct in attribution; both tallies agree: **10/10**. Every judge cites the same gap: Lead's cover has only one model-evidence line ("curve graded blind: median miss x7.35 (size split), x2.33 (leave-one-out)") and no term table, no ranges, no $/h or net dollars — while the r2 cover prints term tables, P25-P75 ranges per row, and Net $ + $/h per row.

## Honest verdict
- Set B (vs Lead) is a clean pass: **10/10** on both tallies.
- Set A (vs top 1-3) is NOT a clean pass: **6/10 by label, 7/10 by content**. The content tally sits exactly on the >=7/10 bar; the label tally sits below it. The difference is the 3 A/B inversions (A5, A6, A10). If Yua counts labels only, H9 still fails vs the top 3; if Yua counts content (what the judges actually preferred, as shown by the numbers they quote), it passes at exactly 7/10. This is a borderline result and is reported as such — do not claim a clean LOLOS on H9 from Set A alone.
- What the redesign fixed (all 20 judges agree): the three round-1 complaints are gone — 11 rows visible, term-level tables on the cover, per-row Net $ + $/h. Judges now cite my cover's density and legibility as strengths, and several call the top-3 covers "tiny, cluttered" / "too small to read at a glance".
- What still loses vs the top 3 (A4, A7, A10-content): their walk-forward odds (0.798-0.846) beat mine (0.687), and they state a farm hurdle / baseline comparison my cover lacks (e.g. "14 of 198 net beats a T-bill and $25 an hour", "x2.53 vs x4.37 flat", "Brier 0.215 vs 0.320"). My cover shows my own baseline in the term tables but no dollar hurdle and no stated coverage target to check "74.8% within band" against. That is a model/evidence gap (H3), not a layout gap — the redesign cannot close it.

## Raw verdicts (judge ID + full verbatim output per duel)

### A1 — vs teman-rehanja (A=teman-rehanja, B=mine; mine_is_A=False)

Judge subagent: `e5e252d3-5ae4-4345-87e7-cfe5edd2ed75`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B puts a clean, readable ranking first with explicit per-row farm labels and net/hour, while A buries its ranking under dense small tables.
EVIDENCE:
- B top strip reads "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER - LOWER BETTER", and "19 FARM · 51 THIN · 128 SKIP"; A reads "×2.20 OUT-OF-SAMPLE MISS", "0.163 / 0.168" Brier, and "15 of 198" worth farming.
- B ranking shows 11 rows at a glance: #1 Veda "$59.5M", #2 Gauntlet "$58.7M", #10 Polymarket "$27.4M"; A shows only 5 rows, #1 Steakhouse Financial "$42.7M", #2 Gauntlet "$32.1M", #3 Veda "$30.4M".
- B farm guidance is per-row and explicit: Veda "Net -$1.79 THIN $1.72/h", Bittensor dTAO "Net +$5.92 THIN $2.31/h", Polymarket "Net +$2.95 FARM $1.60/h"; A gives "Marginal $8.62" and "$3.14" net/hour for #1, with less distinct farm labels.
- B range honesty is prominent: "74.8% within band", "33.6% Within-2x of true mcap", "Band width (log space) 1.661 (±5x)"; A has "58% / 78%" range honesty but in smaller, more cluttered tables.
```

### A10 — vs beni-1997 (A=beni-1997, B=mine; mine_is_A=False)

Judge subagent: `cd1f2962-aceb-4887-9389-5667defce48d`. Verdict letter: **B**. Label winner: mine. Content winner: opponent. Attribution: INVERTED (judge cites opponent numbers as B, my numbers as A).

```
VERDICT: B
REASON: B makes every headline number checkable against a baseline and a dollar hurdle, while A's headline numbers stand alone without comparison.
EVIDENCE:
- B: out-of-sample miss "×2.53 vs ×4.37 flat" and Brier "0.215 vs 0.320"; A: "1.061 VALUE LOO MED-LOG-ERR" with its baseline (1.105) only buried in the term table.
- B: range honesty "57% · 76% of later-listed caps fall inside P25–P10–P90 (stated 50%–80%)"; A: "74.8% within band" with no stated coverage to check it against.
- B: farm hurdle "14 of 198 net beats a T-bill and $25 an hour" with per-row net/hour (e.g. Hyperithm "−$58" / "$17"); A: "19 FARM · 51 THIN · 128 SKIP" with per-row net (e.g. Veda "Net −$1.79", "$1.72/h") but no hurdle stated.
- A is the more readable cover at a glance (e.g. Veda "$59.5M", Gauntlet "$58.7M" in large type), but B's ranking is still legible (Steakhouse "$68.7M $20.9M–$236M", Gauntlet "$51.0M") and its evidence advantage is larger.
```

### A2 — vs teman-rehanja (A=mine, B=teman-rehanja; mine_is_A=True)

Judge subagent: `26d3f932-df44-4904-98f1-1762e2b343b8`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A shows more ranked protocols, clearer per-row farm economics, and equally honest validation in a far less cluttered layout.
EVIDENCE:
- A lists 11 ranked rows at a glance (#1 Veda $59.5M, #10 Polymarket $27.4M FARM) vs B lists only 5 rows (#1 Steakhouse $42.7M to #5 USDD $25.7M).
- A gives farm guidance per row and in total — "19 FARM · 51 THIN · 128 SKIP", e.g. Bittensor "Net +$5.92" at "$2.31/h" and Polymarket "Net +$2.95" at "$1.60/h" — vs B's "15 of 198" worth farming and Steakhouse "Marginal $8.62" at "$3.14".
- A shows held-out evidence legibly — "0.769 / 0.795 ODDS AUC", "0.193 / 0.186 ODDS BRIER", "74.8% within band" — vs B's "0.163 / 0.168" Brier, "AUC 0.842 / 0.798" and "58% / 78%" bands buried in denser text.
```

### A3 — vs teman-rehanja (A=mine, B=teman-rehanja; mine_is_A=True)

Judge subagent: `aff3e7f9-0ef0-46aa-ae2d-2eb2bf47a3fd`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A makes the ranking and farm verdicts glanceable at once, while B buries its ranking under dense model and accounting blocks.
EVIDENCE:
- Ranking: A shows 11 ranked rows at a glance — #1 Veda $59.5M, #2 Gauntlet $58.7M, #3 Defi Saver Asset Management $52.1M — versus B showing only 5 rows, #1 Steakhouse Financial $42.7M, #2 Gauntlet $32.1M, #3 Veda $30.4M.
- Model evidence: A shows held-out numbers up top — "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC", "0.193 / 0.186 ODDS BRIER", "74.8% within band" — while B shows "0.163 / 0.168" Brier, "AUC 0.842", "×2.20" out-of-sample miss and "58% / 78%" range honesty, so B's Brier/AUC are stronger but A still gives term-level kept/rejected evidence.
- Farm guidance: A labels "19 FARM · 51 THIN · 128 SKIP" and per row "Net +$5.92 THIN $2.31/h" for Bittensor dTAO and "Net +$2.95 FARM $1.60/h" for Polymarket International, versus B's "15 of 198" worth farming, "$25/hr" hurdle, and "Marginal $8.62 … $3.14" net/hour for Steakhouse Financial.
- Readability: A's dark cover leads with six large top KPIs and the ranking table dominates the page, while B's light cover spends most of the space above the board on protocol accounting, two pink warning boxes, and three dense model tables before the ranking appears.
```

### A4 — vs kiencx (A=kiencx, B=mine; mine_is_A=False)

Judge subagent: `b4be7ed0-1051-42c2-b57a-9984bf95e5d2`. Verdict letter: **A**. Label winner: opponent. Content winner: opponent. Attribution: correct.

```
VERDICT: A
REASON: A gives fuller held-out evidence on both value and odds plus a clear $25/hr farm bar, outweighing B's cleaner layout.
EVIDENCE:
- A: value miss "×2.53 vs ×4.37 flat" walk-forward and "×3.33 vs ×4.38" leave-one-out; token odds "Brier 0.215 vs 0.320" with "86% of later peers called right vs 34%"; range honesty "57% · 76%" vs stated "50% – 80%", with the table showing "49% / 57%" inside P25–P75 and "78% / 76%" inside P10–P90.
- A farm guidance: "14 of 198 net beats a T-bill and $25 an hour; 159 marginal, 25 skip", with per-row "NET / HOUR" e.g. Steakhouse Financial #1 "$68.7M" "MARGINAL · $15" "$4.36", Gauntlet "$5.87", R25 "$12".
- B is also evidenced — "0.769 / 0.795" odds AUC, "0.193 / 0.186" Brier, "74.8% within band" — but its band is "1.661 (=5×)" wide with only "33.6%" within-2× of true mcap, and its top rows are mostly "THIN" with negative net, e.g. Veda #1 "$59.5M" "Net -$1.79" "$1.72/h", so its farm signal is weaker than A's.
- A ranking is legible at a glance: "#1 Steakhouse Financial $2.75B 85% $68.7M", "#2 Gauntlet $51.0M", "#3 Veda $47.8M", with the full ledger "198 ranked as pre-token, 416 already record a token, 144 left out" and "totals equal: $1,521,754,662".
```

### A5 — vs kiencx (A=mine, B=kiencx; mine_is_A=True)

Judge subagent: `75222e94-1c49-4ae8-9511-22a47ee3d12a`. Verdict letter: **B**. Label winner: opponent. Content winner: mine. Attribution: INVERTED (judge cites my numbers as B, kiencx numbers as A).

```
VERDICT: B
REASON: B is cleaner, more readable, and gives explicit held-out, term-level, and per-row farm numbers at a glance, while A is denser and harder to scan.
EVIDENCE:
- B top strip reads "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC · TWO SPLITS", and "0.193 / 0.186 ODDS BRIER"; A shows "×2.81 vs ×4.27 flat" and "0.193 vs 0.350" in smaller, more crowded cards.
- B term tables state "Size + age (adopted) 1.061 kept", "+ 4 age buckets (adopted) 0.769 / 0.795", and "74.8% within band" with "33.6% Within-2x of true mcap"; A states "1 of 5 · 4 of 5" and "50% · 68%" but with less structured term evidence.
- B ranking is clear: "1 Veda $1.56B 56% Net -$1.79 THIN $1.72/h" and "10 Polymarket $320.2M 75% Net +$2.95 FARM $1.60/h"; A ranks "1 Steakhouse Financial $2.75B 44% SKIP -$44.59 -$19.82" with all top rows SKIP and a cramped "9 steps · 2.3 h · 84 d" farm column.
- B summarises farm guidance as "19 FARM · 51 THIN · 128 SKIP" and "40/40 WATCHLIST · 758 ACCOUNTED"; A claims "10 of 198" worth farming and "Nucleus +$42.73/h, Granite +$36.85/h" while its visible top table shows only SKIP rows.
```

### A6 — vs kiencx (A=mine, B=kiencx; mine_is_A=True)

Judge subagent: `a332d14e-374d-4cdd-9a14-e156eed1df68`. Verdict letter: **B**. Label winner: opponent. Content winner: mine. Attribution: INVERTED (judge cites my numbers as B, kiencx numbers as A).

```
VERDICT: B
REASON: B is clearer at a glance, with explicit two-split held-out evidence and per-row net and $/h farm labels, while A is denser and more cluttered.
EVIDENCE:
- Ranking: B lists Veda #1 at $59.5M, 56% odds, Net -$1.79, THIN $1.72/h in large high-contrast rows; A lists Steakhouse Financial #1 at $24.1M, 44% odds, SKIP -$44.59, -$19.82/h in a much denser, smaller table.
- Honest evidence: B shows 1.061 VALUE LOO MED-LOG-ERR, 0.769 / 0.795 ODDS AUC · TWO SPLITS, 0.193 / 0.186 BRIER, 0.687 mean · 0.746 pooled walk-forward AUC, and 74.8% within band with bootstrap B=200; A shows ×2.81 vs ×4.27 flat, 50% · 68% range honesty, and 0.193 vs 0.350 Brier, but buried in three tiny tables.
- Farm guidance: B shows 19 FARM · 51 THIN · 128 SKIP, with Polymarket Net +$2.95 FARM $1.60/h and Bittensor dTAO Net +$5.92 THIN $2.31/h; A shows 10 of 198 worth farming on a $5,000 ticket with best Nucleus +$42.73/h, yet its top rows are all SKIP with negative net, e.g. Steakhouse -$44.59.
```

### A7 — vs beni-1997 (A=beni-1997, B=mine; mine_is_A=False)

Judge subagent: `6c692023-cea7-4acd-b9e1-fdd5a5840c7b`. Verdict letter: **A**. Label winner: opponent. Content winner: opponent. Attribution: correct (opponent numbers conflated with kiencx template family — ×2.53/14-of-198 are the shared template).

```
VERDICT: A
REASON: A is clearer at a glance with equally honest held-out evidence and direct net-per-hour farm labels, while B packs more detail into smaller, denser text.
EVIDENCE:
- A ranking is instantly readable: #1 Veda $59.5M, #2 Gauntlet $58.7M, #10 Polymarket $27.4M FARM; B's #1 Steakhouse Financial $68.7M $20.9M-$236M is smaller and buried among many columns.
- A shows held-out evidence up front: 1.061 LOO med-log-err, odds AUC 0.769 / 0.795, Brier 0.193 / 0.186, walk-forward AUC 0.687 mean · 0.746 pooled, and 74.8% within band; B also shows ×2.53 vs ×4.37 flat and 57% · 76% range honesty, but in denser tables.
- A farm guidance is direct per row: Bittensor THIN Net +$5.92, $2.31/h and Polymarket FARM Net +$2.95, $1.60/h, with 19 FARM · 51 THIN · 128 SKIP; B labels most top rows MARGINAL, e.g. Steakhouse MARGINAL -$15, $4.36 and Gauntlet MARGINAL -$20, $5.87, with 14 of 198 worth farming.
```

### A8 — vs beni-1997 (A=beni-1997, B=mine; mine_is_A=False)

Judge subagent: `540015ad-27f7-4157-ab2f-362f2d1acc1a`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B makes the ranking, validation numbers, and net farm economics legible at a glance, while A packs stronger farm-plan detail into text too small and cluttered to read.
EVIDENCE:
- B top strip reads clearly at large size: "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER", and "19 FARM · 51 THIN · 128 SKIP"; A has comparable numbers — "×2.81", "0.193 vs 0.350", "10 of 198" — but in a dense, tiny light-theme strip.
- B ranking is immediately scannable: "#1 Veda $59.5M, 56%, Net -$1.79, THIN $1.72/h" and "#10 Polymarket International $27.4M, 75%, Net +$2.95, FARM $1.60/h"; A's "#1 Steakhouse Financial $24.1M, 44%, SKIP -$44.59, -$19.82/h" is buried in a cramped table with many more columns.
- B states range honesty plainly: "74.8% within band", "Band width (log space) 1.661 (=5×)", "Bootstrap rank P25-P75 all 198 rows · B=200", with kept/rejected terms; A also shows evidence — "50% • 68%", "1 of 5 • 4 of 5", "SIGN HOLDS 100%" — but its evidence tables are too small to read at a glance.
- A does give more explicit farm-plan text per row, e.g. "Curated vault, 9 steps · 2.3h · 84d · no ticket pays" and "best Nucleus +$42.73/h", versus B's label plus "$/h" only — but B still gives the net and hourly cost per row, and wins on the other three criteria.
```

### A9 — vs beni-1997 (A=mine, B=beni-1997; mine_is_A=True)

Judge subagent: `0ffe00a0-94f7-4f8d-a64e-a592bdd2fcf0`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A presents the ranking, held-out validation, and farm economics in large, scannable numbers, while B packs similar evidence into much smaller, denser text.
EVIDENCE:
- A: Top cards read "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER", and "19 FARM · 51 THIN · 128 SKIP", with term tables marking "Size + age (adopted) 1.061 kept" and "74.8% within band" for range honesty.
- A: Ranking is readable at a glance — #1 Veda $59.5M, P25–P75 1–4, Net -$1.79, THIN $1.72/h; #10 Polymarket International $27.4M, Net +$2.95, FARM $1.60/h.
- B: Also shows evidence — "0.193 vs 0.350" Brier, "1 of 5 · 4 of 5" terms survived, and best farm "Nucleus +$42.73/h" — but its table is tiny and crowded, with top rows all SKIP, e.g. Steakhouse Financial $24.1M, SKIP -$44.59, -$19.82.
```

### B1 — vs lead (A=lead, B=mine; mine_is_A=False)

Judge subagent: `3e0ba6c5-830f-46fa-9257-5be34966138f`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B shows held-out, term-level model evidence, per-row ranges, and net $/h farm math, while A shows only a single median-miss claim and no farm costs.
EVIDENCE:
- Cover A: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)" — its only model evidence, with no term table, ranges, or AUC/Brier.
- Cover B: "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER", plus term table "Size + age (adopted) 1.061 kept" vs "Size + category 1.063 rejected".
- Cover B: "Value band coverage (LOO) 74.8% within band", "Within-2x of true mcap 33.6%", and rows like "Veda $59.5M P25-P75 1-4".
- Cover B farm guidance: "Veda Net -$1.79 THIN $1.72/h", "Bittensor dTAO Net +$5.92 THIN $2.31/h", "Polymarket Net +$2.95 FARM $1.60/h"; Cover A lists only "CCIP $184.1M 35% $64.1M THIN" with no $/h or net dollars.
```

### B10 — vs lead (A=mine, B=lead; mine_is_A=True)

Judge subagent: `fc51e91e-fb9a-45a6-895b-3c554eac8ee3`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A shows term-level held-out evidence and per-row net farm economics on the cover, while B shows only one blind-miss line and verdicts without costs.
EVIDENCE:
- A: "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER", and "0.687 mean · 0.746 pooled WALK-FORWARD AUC"; B: only "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)".
- A: term tables list "Size + age (adopted) 1.061 kept", "Size + category 1.063 rejected", "5-fold CV (adopted) 0.769 / 0.795 kept", plus "74.8% within band" and "Bootstrap rank P25–P75"; B has no term-level kept/rejected table on the cover.
- A: farm economics per row, e.g. Veda "$59.5M", "Net -$1.79", "$1.72/h", "drop $3.81 · fees $5.60", and Bittensor dTAO "Net +$5.92", "$2.31/h"; B: only verdicts like CCIP "$184.1M", "35%", "$64.1M", "THIN" and USDT0 "$162.4M", "FARM", with no $/h cost or net dollars on the cover.
- A: ranking is visible at a glance with "#1 Veda $59.5M", "#2 Gauntlet $58.7M", "#3 Defi Saver Asset Management $52.1M"; B: "#1 CCIP $184.1M", "#2 USDT0 $162.4M", "#3 Steakhouse Financial $121.3M", but its farm detail is deferred to "Click a row for the full dossier and farm plan".
```

### B2 — vs lead (A=mine, B=lead; mine_is_A=True)

Judge subagent: `2cd900ae-39b0-4c21-b864-e55d8c7ab4fb`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A puts held-out validation, per-row ranges, and net-dollar farm costs on the cover, while B shows only point values and expected value.
EVIDENCE:
- A shows term-level held-out evidence: "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC", "0.193 / 0.186 ODDS BRIER", "0.687 mean · 0.746 pooled WALK-FORWARD AUC", and "74.8% within band"; B only gives "median miss ×7.35 (size split), ×2.33 (leave-one-out)" with no AUC, Brier, or term table.
- A gives farm guidance per row: Veda "Net -$1.79 THIN $1.72/h", Bittensor dTAO "Net +$5.92 THIN $2.31/h", Polymarket "Net +$2.95 FARM $1.60/h" under "Plan cap $1,000" and "Drop share 10%"; B shows only "EXPECTED VALUE" like "$64.1M" for CCIP, with no net dollars or $/h.
- A shows ranges per row: Veda "$59.5M P25-P75 1-4" and Gauntlet "$58.7M P25-P75 2-3"; B lists point implied values only, e.g. CCIP "$184.1M" and USDT0 "$162.4M", with no ranges.
```

### B3 — vs lead (A=lead, B=mine; mine_is_A=False)

Judge subagent: `b59ea96a-0eb6-462f-a5cb-a68a0b48a70a`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B shows held-out validation, term-level kept/rejected evidence, P25–P75 ranges, and per-row net dollars with $/h farm cost, while A shows only a ranking and a single median-miss claim.
EVIDENCE:
- A: #1 CCIP $184.1M implied, 35% odds, $64.1M expected, THIN; #2 USDT0 $162.4M, 59%, $96.6M FARM — ranking is readable but has no ranges or $/h.
- B: top cards show 1.061 VALUE LOO MED-LOG-ERR, 0.769 / 0.795 ODDS AUC - TWO SPLITS, 0.193 / 0.186 ODDS BRIER, and 0.687 mean · 0.746 pooled WALK-FORWARD AUC.
- B: term tables show Size + age (adopted) 1.061 kept vs Size + category 1.063 rejected, odds + 4 age buckets 0.769 / 0.795 kept, and RANGE HONESTY 74.8% within band, 33.6% Within-2x of true mcap, band width 1.661 (=5x).
- B: farm guidance per row — #1 Veda Net -$1.79, $1.72/h THIN; #4 Bittensor dTAO Net +$5.92, $2.31/h; #10 Polymarket Net +$2.95, $1.60/h FARM — A has no net dollars or $/h anywhere.
```

### B4 — vs lead (A=lead, B=mine; mine_is_A=False)

Judge subagent: `6fcb6cd4-495d-44eb-a2e1-cf8988499d41`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B provides term-level held-out evidence, honest ranges, and per-row net farm economics that A lacks.
EVIDENCE:
- A only shows "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)" with "46 FARM · 73 THIN · 115 SKIP", while B shows term-level LOO evidence: "Size + age (adopted) 1.061 kept" vs "Size + category 1.063 rejected" and "k-NN peer median (/4) 1.252 rejected".
- B shows odds validation "0.769 / 0.795 ODDS AUC - TWO SPLITS" and "0.193 / 0.186 ODDS BRIER - LOWER BETTER", plus "0.687 mean · 0.746 pooled WALK-FORWARD AUC".
- B shows range honesty: "Value band coverage (LOO) 74.8% within band", "Within-2x of true mcap 33.6%", and "Bootstrap rank P25-P75 all 198 rows · B=200", with per-row ranges like Veda "$59.5M P25-P75 1-4".
- B gives farm economics per row, e.g. "#1 Veda Net -$1.79 drop $3.81 · fees $5.60 THIN $1.72/h" and "#10 Polymarket International Net +$2.95 drop $8.55 · fees $5.60 FARM $1.60/h", while A only lists "#1 CCIP $184.1M ... $64.1M THIN" with no cost per hour or net dollars.
```

### B5 — vs lead (A=lead, B=mine; mine_is_A=False)

Judge subagent: `ad2913be-5d5d-47ad-9ec6-23d1473b641d`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B puts held-out validation, term-level evidence, ranges, and net farm economics on the cover, while A shows only point estimates and expected values.
EVIDENCE:
- B: "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER", and "74.8% within band" for value band coverage (LOO); A only gives "median miss ×7.35 (size split), ×2.33 (leave-one-out)" with no term table.
- B: term tables show "Size + age (adopted) 1.061 kept" vs "Size + category 1.063 rejected" and "5-fold CV (adopted) 0.793 kept" vs "k-NN peer share 0.62-0.65 rejected"; A shows no kept/rejected term evidence.
- B: farm guidance per row, e.g. Veda "Net -$1.79" at "$1.72/h", Bittensor dTAO "Net +$5.92" at "$2.31/h", Polymarket "Net +$2.95" at "$1.60/h"; A only shows "EXPECTED VALUE $64.1M" for CCIP with no fees, $/h, or net dollars.
- B: every rank shows a range, e.g. #1 Veda "$59.5M P25-P75 1-4", #2 Gauntlet "$58.7M P25-P75 2-3"; A shows point estimates only, e.g. #1 CCIP "$184.1M", 35%, "$64.1M".
```

### B6 — vs lead (A=lead, B=mine; mine_is_A=False)

Judge subagent: `4f818598-7b75-4aed-9af5-ea9939e8d836`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B matches A on ranking but adds held-out term evidence, per-row ranges, and net $/h farm guidance that A lacks.
EVIDENCE:
- B shows farm guidance A lacks: #1 Veda Net -$1.79 at $1.72/h, #4 Bittensor dTAO Net +$5.92 at $2.31/h, #10 Polymarket Net +$2.95 FARM at $1.60/h; A only shows Expected Value ($64.1M for CCIP) with no $/h or net-of-fees.
- B shows held-out evidence: 1.061 VALUE LOO MED-LOG-ERR, Odds AUC 0.769/0.795, Brier 0.193/0.186, walk-forward AUC 0.687 mean · 0.746 pooled, plus a term table (Size + age kept at 1.061 vs Size + category rejected at 1.063) and 74.8% within band; A only gives median miss ×7.35 (size split), ×2.33 (leave-one-out) with no term table or ranges.
- Both rank clearly (A: #1 CCIP $184.1M, #2 USDT0 $162.4M; B: #1 Veda $59.5M P25–P75 1–4, #2 Gauntlet $58.7M), but B adds a range per row while A shows point values only.
```

### B7 — vs lead (A=lead, B=mine; mine_is_A=False)

Judge subagent: `515a91f5-3264-4568-a32c-41b3c47a94ee`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B pairs a clear ranked board with held-out term-level evidence, ranges, and per-row net farm economics, while A shows only a ranking and a single median-miss claim.
EVIDENCE:
- B shows "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC - TWO SPLITS", "0.193 / 0.186 ODDS BRIER", plus a term table where "Size + age (adopted)" is "1.061 kept" vs "Size + category" "1.063 rejected", and "74.8% within band" for value-band coverage; A only states "median miss ×7.35 (size split), ×2.33 (leave-one-out)" with no term table or ranges.
- B gives farm economics per row: Veda "Net -$1.79" "$1.72/h", Bittensor dTAO "Net +$5.92" "$2.31/h", Polymarket International "Net +$2.95" "$1.60/h"; A lists only "EXPECTED VALUE $64.1M" for CCIP and "$96.6M" for USDT0, with no $/h cost or net dollars.
- B ranks clearly with ranges: 1 Veda "$59.5M P25-P75 1-4", 2 Gauntlet "$58.7M P25-P75 2-3", 10 Polymarket "$27.4M P25-P75 8-14", with "19 FARM · 51 THIN · 128 SKIP"; A ranks 1 CCIP "$184.1M" "35%" "THIN" and 2 USDT0 "$162.4M" "59%" "FARM", with "46 FARM · 73 THIN · 115 SKIP", but no P25-P75 ranges.
```

### B8 — vs lead (A=mine, B=lead; mine_is_A=True)

Judge subagent: `50598353-84a7-4640-8788-df663119b080`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A shows held-out term evidence, rank ranges, and per-row net dollars with $/h costs, while B shows only verdicts and expected values with no farm cost.
EVIDENCE:
- A: "1.061 VALUE LOO MED-LOG-ERR", "0.769 / 0.795 ODDS AUC", "0.193 / 0.186 ODDS BRIER", and term rows "Size + age (adopted) 1.061 kept" vs "Size + category 1.063 rejected".
- A: "RANGE HONESTY — 74.8% within band", "Within-2x of true mcap 33.6%", "Bootstrap rank P25–P75 all 198 rows · B=200", with Veda "$59.5M P25–P75 1–4".
- A farm guidance: Veda "Net -$1.79 drop $3.81 · fees $5.60 $1.72/h THIN" and Polymarket "Net +$2.95 drop $8.55 · fees $5.60 $1.60/h FARM".
- B: only "median miss ×7.35 (size split), ×2.33 (leave-one-out)" and "46 FARM · 73 THIN · 115 SKIP"; its top rows CCIP "$184.1M 35% $64.1M THIN" and USDT0 "$162.4M 59% $96.6M FARM" show no net $ or $/h.
```

### B9 — vs lead (A=mine, B=lead; mine_is_A=True)

Judge subagent: `e8d03f66-e162-43b3-9477-0e95937520bd`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A shows term-level held-out evidence and per-row net farm dollars, while B offers only a verdict label and a single blind-miss line.
EVIDENCE:
- A: "0.769 / 0.795 ODDS AUC - TWO SPLITS" and "0.193 / 0.186 ODDS BRIER", with a term table showing "Size + age (adopted) 1.061 kept" vs "Size + category 1.063 rejected", plus "74.8% within band" and "Band width (log space) 1.661 (=5×)".
- A farm guidance: row 10 Polymarket "Net +$2.95 ... $1.60/h FARM" and row 4 Bittensor dTAO "Net +$5.92 ... $2.31/h THIN", with the net-$ formula and "$1,000 plan" default.
- B: its only model evidence is "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", and its farm column is just verdicts — CCIP "THIN", USDT0 "FARM" with "EXPECTED VALUE $96.6M" — with no fees, no $/h, and no net dollars.
- B is cleaner at a glance (larger type, 8 rows, "watchlist covered 40/40 ... 46 FARM · 73 THIN · 115 SKIP"), but that does not offset A's evidence and farm detail.
```
