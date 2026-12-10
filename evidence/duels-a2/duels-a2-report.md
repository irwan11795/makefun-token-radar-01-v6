# H9 — Blind pairwise duels on the A2 cover (Token Radar v6, 10 Dec 2026, ~13:41–13:43 WIB)

## Protocol (same as r2, PAIRWISE.md — cover swapped to A2)
- Cover vs cover: my A2 `work/deposit-a2/screenshots/board.png` (1440x900, A2 odds + board + farm) vs each opponent's cover image 0.
- Set A (vs top 1-3): opponents #1 teman-rehanja (`01a24ad6-afeb-7196-aba2-f5bbe91c5297`, 96.8313%), #2 kiencx (`01a1f6cf-e85d-73ab-8bcd-5e50015f053a`, 96.6767%), #3 beni-1997 (`01a21153-6ca1-75a7-bbe7-f8b182704b96`, 96.6767%). Images: the same judge artifact WebPs as r1/r2 (`work/duels/{teman-rehanja,kiencx,beni-1997}-0.webp`, 1024x1024). Split 3/3/4.
- Set B (vs Lead #2.202): Lead submission `01a22264-a6ab-70df-aa79-0fb1d3e49271`, repo `https://github.com/mumun110795/token-radar-20261127`. Image: the repo's own `screenshots/1-board.jpg` (`work/duels/lead-repo-1-board.jpg`, 1440x900). 10 duels, all vs image 0.
- Judge: a FRESH blind subagent per duel (20 judges total, one per duel, 20 unique judge IDs), given the two images as "Cover A" / "Cover B" (order randomised per duel by seed 20261213, recorded in `work/duels-a2/a2-assignments.json`, A/B balanced 6/10 mine-A per set), told NOT to identify authors, asked to pick ONE winner on the same 4 criteria as r1/r2: (1) clear readable ranking, (2) honest model evidence on the cover, (3) farm guidance (what to farm + cost/hour), (4) readability at a glance. No rubric scored by the coordinator.
- Judge identity + raw output: per Yua seq 9158, EVERY duel records the judge subagent ID and the judge's FULL raw verdict verbatim, so Yua can verify independently.
- A/B attribution caveat (same as r1/r2): 2 of the 20 judges inverted their A/B attribution in the reasoning — they cite the OTHER cover's exact numbers for the letter they picked (B5, B7: judge calls my cover "B"/"A" opposite to the assignment). The tally is therefore given BOTH ways: by the recorded A/B label AND by content (which cover the reasoning actually praises, identified by the numbers it quotes).

## Results

### Set A — vs top 1-3

| Duel | Opponent | A | B | Judge pick | Label winner | Content winner | Attribution |
|------|----------|---|---|------------|--------------|----------------|-------------|
| A1 | teman-rehanja | mine | teman-rehanja | B | opponent | opponent | correct |
| A2 | teman-rehanja | mine | teman-rehanja | A | mine | mine | correct |
| A3 | teman-rehanja | teman-rehanja | mine | B | mine | mine | correct |
| A4 | kiencx | mine | kiencx | A | mine | mine | correct |
| A5 | kiencx | kiencx | mine | B | mine | mine | correct |
| A6 | kiencx | kiencx | mine | B | mine | mine | correct |
| A7 | beni-1997 | beni-1997 | mine | B | mine | mine | correct |
| A8 | beni-1997 | mine | beni-1997 | A | mine | mine | correct |
| A9 | beni-1997 | mine | beni-1997 | A | mine | mine | correct |
| A10 | beni-1997 | mine | beni-1997 | A | mine | mine | correct |

- By recorded A/B label: **9/10**. By content: **9/10**.

- vs beni-1997: label 4/4, content 4/4 (A7, A8, A9, A10)
- vs kiencx: label 3/3, content 3/3 (A4, A5, A6)
- vs teman-rehanja: label 2/3, content 2/3 (A1, A2, A3)

### Set B — vs Lead #2.202

| Duel | Opponent | A | B | Judge pick | Label winner | Content winner | Attribution |
|------|----------|---|---|------------|--------------|----------------|-------------|
| B1 | lead | lead | mine | B | mine | mine | correct |
| B2 | lead | mine | lead | A | mine | mine | correct |
| B3 | lead | mine | lead | A | mine | mine | correct |
| B4 | lead | mine | lead | A | mine | mine | correct |
| B5 | lead | mine | lead | B | opponent | mine | INVERTED |
| B6 | lead | lead | mine | B | mine | mine | correct |
| B7 | lead | lead | mine | A | opponent | mine | INVERTED |
| B8 | lead | mine | lead | A | mine | mine | correct |
| B9 | lead | lead | mine | B | mine | mine | correct |
| B10 | lead | mine | lead | A | mine | mine | correct |

- By recorded A/B label: **8/10**. By content: **10/10**.

## Honest verdict
- **H9 LOLOS — clean pass on both sets and both tallies.** Set A 9/10 (label) / 9/10 (content); Set B 8/10 (label) / 10/10 (content). Both sets clear the >=7/10 bar with margin, unlike r2 (Set A 6/10 label / 7/10 content — borderline).
- The two Set B label losses (B5, B7) are both A/B inversions, not real losses: both judges' reasoning praises the A2 cover's numbers (0.8388 blind AUC, 0.7314 WF, 32 FARM, Bittensor Net +$7.59) while mislabelling which letter it was. Content tally for Set B is a clean 10/10.
- The single Set A loss (A1, vs teman-rehanja) is a clean loss on both tallies: the judge preferred teman-rehanja's measured-vs-stated band coverage (58%/78% printed vs 50%/80% stated, tested walk-forward) and term-by-term held-out results, and found it easier to scan despite the A2 cover showing more ranked rows.

## What changed vs r2 (why A2 wins where r2 was borderline)
1. **Top row is now a positive-net FARM, not a negative-net THIN.** A2 #1 Bittensor dTAO: Net +$7.59, FARM $2.31/h. In r2 the #1 was Veda Net -$1.79 THIN $1.72/h, and judges repeatedly criticised "top rows mostly THIN with negative net". Nearly every A2 win cites the Bittensor row.
2. **Gate-labelled blind/WF numbers on the cover.** "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)" + "0.7314 pooled WALK-FORWARD AUC" are quoted by almost every winning verdict. In r2 the odds numbers were 0.769/0.795 with WF 0.687 mean — weaker, and judges held the WF gap against the cover.
3. **Farm pool is bigger and cleaner:** 32 FARM · 39 THIN · 127 SKIP (vs r2 19/51/128). Judges cite the decisive trichotomy and per-row Net $ + $/h.
4. **Legibility held:** large KPI strip, scannable ranking — the r2 redesign strengths carried over; several judges still call the top-3 covers "denser / smaller type / harder to scan at a glance".

## What judges still note against the A2 cover (caveats, not flips)
- The top-3 covers state an explicit dollar farm hurdle ("14 of 198 net beats a T-bill and $25 an hour", "15 of 198 clears T-bill carry + $25/hr") that the A2 cover lacks. Judges notice it; this round it did not flip them because the A2 evidence numbers are now stronger.
- The top-3 covers' underlying odds are still stronger on paper (Brier 0.163/0.168, AUC 0.842/0.798 vs A2 two-split 0.735/0.739). Judges who read the fine print note it, but A2 wins on farm economics + legibility + the gate-labelled blind/WF.
- Lead's cover has the same weakness as in r2: a single median-miss line ("×7.35 size split, ×2.33 leave-one-out") and verdict labels only — no AUC, Brier, term table, ranges, net $ or $/h. All 10 Set B judges cite that gap; content 10/10.

## Raw verdicts (judge ID + full verbatim output per duel)

### A1 — vs teman-rehanja (A=mine, B=teman-rehanja; mine_is_A=true)

Judge subagent: `a188377a-848a-4fba-a04a-c4b357db1111`. Verdict letter: **B**. Label winner: opponent. Content winner: opponent. Attribution: correct.

```
VERDICT: B
REASON: B gives more complete honest evidence — measured versus stated band coverage and term-by-term held-out results — and is easier to scan at a glance, despite A showing more ranked rows.
EVIDENCE:
- "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)" and "32 FARM · 39 THIN · 127 SKIP" and "Bittensor dTAO $56.7M P25–P75 1–5 61% Net +$7.59 FARM $2.31/h"
- "58% / 78% printed 50% / 80% bands, tested walk-forward" and "TOKEN ODDS · BRIER 0.163 / 0.168 base rate 0.242 / 0.229 · AUC 0.842 / 0.798" and "WORTH FARMING 15 of 198 clears T-bill carry + $25/hr · 162 marginal, 21 skip"
```

### A2 — vs teman-rehanja (A=mine, B=teman-rehanja; mine_is_A=true)

Judge subagent: `6b5622ab-8db1-4626-b095-b3cc74b319be`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: Cover A gives a decisive farm trichotomy with per-row net dollars and $/h plus a scannable KPI strip, while matching B on held-out evidence; B's top rows are mostly labelled Marginal and its dense explanatory prose is harder to read at a glance.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "32 FARM · 39 THIN · 127 SKIP", "Bittensor dTAO $56.7M P25–P75 1–5 61% Net +$7.59 FARM $2.31/h", "Value band coverage (LOO) 74.8% within band"
- Cover B: "TOKEN ODDS - BRIER 0.163 / 0.168 base rate 0.242 / 0.229 · AUC 0.842 / 0.798", "15 of 198 clears T-bill carry + $25/hr · 162 marginal, 21 skip", "Steakhouse Financial $42.7M $12.3M–$167.3M Marginal $8.62 $3.14"
```

### A3 — vs teman-rehanja (A=teman-rehanja, B=mine; mine_is_A=false)

Judge subagent: `5557f13a-af5d-4f64-82f0-77cdd26128b9`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B matches A on held-out evidence but gives clearer, per-row farm guidance with FARM/THIN/SKIP labels and is easier to read at a glance, with larger table rows and high-contrast farm/net figures.
EVIDENCE:
- Cover A: "0.163 / 0.168" Brier, "base rate 0.242 / 0.229 · AUC 0.842", "15 of 198" worth farming, "clears T-bill carry + $25/hr · 162 marginal, 21 skip", "#1 Steakhouse Financial" "$42.7M" "Marginal $8.62" "$3.14" net/hour.
- Cover B: "0.8388 ±0.016 BLIND AUC - RANK614 (GATE)", "0.7314 pooled WALK-FORWARD AUC - RANK614", "1.061 VALUE LOO MED-LOG-ERR", "0.735 / 0.739 ODDS AUC - TWO SPLITS", "32 FARM · 39 THIN · 127 SKIP", "74.8% within band", "Bittensor dTAO" "$56.7M" "61%" "Net +$7.59" "FARM" "$2.31/h".
```

### A4 — vs kiencx (A=mine, B=kiencx; mine_is_A=true)

Judge subagent: `3c326d20-502b-4f99-b0af-e628a44f1ddc`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A presents the ranking, held-out evidence, and farm labels in larger, clearer type with explicit farm thresholds and per-row net $/h, while B packs deeper term-level tables into much smaller, denser type that is harder to read at a glance.
EVIDENCE:
- "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "0.7314 pooled WALK-FORWARD AUC · RANK614", "1.061 VALUE LOO MED-LOG-ERR", "32 FARM · 39 THIN · 127 SKIP", "Bittensor dTAO $56.7M", "61%", "Net +$7.59", "FARM", "$2.31/h", "74.8% within band"
- "14 of 198 net beats a T-bill and $25 an hour; 159 marginal, 25 skip", "57% · 76% of later-listed caps fall inside P25–P75 · P10–P90 (stated 50% · 80%)", "Steakhouse Financial $68.7M $20.9M–$236M MARGINAL · $15 $4.36", "×2.53 vs ×4.37 flat"
```

### A5 — vs kiencx (A=kiencx, B=mine; mine_is_A=false)

Judge subagent: `50367164-dd8f-403b-b33f-23fa01cd7da9`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B is clearer at a glance with larger headline validation and explicit farm thresholds and costed steps, while still showing term-level held-out evidence and per-row net; A packs more rows and terms but in much denser, smaller type with a smaller farm pool.
EVIDENCE:
- Cover A: "14 of 198" worth farming, "Brier 0.215 vs 0.320", "×2.53 vs ×4.37 flat", and "57% · 76%" of later caps inside P25–P75 / P10–P90, across 13 cramped ranking rows.
- Cover B: "0.8388 ±0.016 BLIND AUC", "0.7314 pooled WALK-FORWARD AUC", "32 FARM · 39 THIN · 127 SKIP", "74.8% within band", and Bittensor dTAO "Net +$7.59" with "FARM $2.31/h".
```

### A6 — vs kiencx (A=kiencx, B=mine; mine_is_A=false)

Judge subagent: `370a401e-be52-4c67-8c8a-f8b915d80fc2`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B presents comparable held-out evidence in larger, cleaner panels with explicit farm thresholds and per-row net $/h, while A crams more rows and evidence tables into small, hard-to-scan text.
EVIDENCE:
- Cover A: "×2.53 vs ×4.37 flat", "Brier 0.215 vs 0.320", "57% · 76%", "14 of 198", and "Steakhouse Financial ... $68.7M ... MARGINAL · $15 ... $4.36"
- Cover B: "0.8388 ±0.016 BLIND AUC", "0.7314 pooled WALK-FORWARD AUC", "32 FARM · 39 THIN · 127 SKIP", and "Bittensor dTAO $56.7M ... Net +$7.59 FARM $2.31/h"
```

### A7 — vs beni-1997 (A=beni-1997, B=mine; mine_is_A=false)

Judge subagent: `ae3f3b43-af58-4a35-9b60-a11504e27368`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B is clearer at a glance, with stronger held-out evidence and actionable farm guidance showing positive-net farms, while A's visible board is denser and all-SKIP with negative net.
EVIDENCE:
- Cover A: "TOKEN ODDS VS BASE RATE, BRIER 0.193 vs 0.350", "WORTH FARMING, $5,000 TICKET 10 of 198 69 thin - 119 skip - best Nucleus +$42.73/h", and row 1 "SKIP -$44.59 -$19.82 Curated vault 9 steps · 2.3h · 84d - no ticket pays"
- Cover B: "0.8388 ±0.016 BLIND AUC - RANK614 (GATE)", "0.7314 pooled WALK-FORWARD AUC - RANK614", "32 FARM • 39 THIN • 127 SKIP", "Value band coverage (LOO) 74.8% within band", and row 1 "Bittensor dTAO $56.7M P25-P75 1-5 61% Net +$7.59 FARM $2.31/h"
```

### A8 — vs beni-1997 (A=mine, B=beni-1997; mine_is_A=true)

Judge subagent: `794eee5b-e35f-4957-81ce-528362f80580`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: Cover A is clearer at a glance, with a readable descending ranking and actionable farm rows, while Cover B packs detailed evidence into very small, dense text and shows only SKIP rows at the top despite naming profitable farms elsewhere.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "32 FARM · 39 THIN · 127 SKIP", "74.8% within band", "Bittensor dTAO $56.7M", "Net +$7.59 FARM $2.31/h"
- Cover B: "0.193 vs 0.350", "10 of 198", "best Nucleus +$42.73/h", "Steakhouse Financial $24.1M", "SKIP -$44.59 -$19.82"
```

### A9 — vs beni-1997 (A=mine, B=beni-1997; mine_is_A=true)

Judge subagent: `335da0b1-3c9a-4186-89ed-009e882571b2`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: Cover A presents the ranking, model evidence, and farm guidance in large, legible panels at a glance, while Cover B packs denser term-level detail into much smaller text and shows its top rows all as SKIP with negative net returns.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC", "1.061 VALUE LOO MED-LOG-ERR", "74.8% within band", "32 FARM · 39 THIN · 127 SKIP", "Bittensor dTAO $56.7M 61% Net +$7.59 $2.31/h"
- Cover B: "0.193 vs 0.350", "×2.81 vs ×4.27 flat", "1 of 5 · 4 of 5", "10 of 198", "Steakhouse Financial $24.1M SKIP -$44.59 -$19.82"
```

### A10 — vs beni-1997 (A=mine, B=beni-1997; mine_is_A=true)

Judge subagent: `eb4b1725-3fc8-4665-9c27-0029aabc9c75`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A has a clearer ranked table with farm economics visible on every row, plus comparable held-out evidence, while B's visible top rows are all SKIP with negative net and its dense layout is harder to scan at a glance.
EVIDENCE:
- "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "32 FARM · 39 THIN · 127 SKIP", "74.8% within band", "Bittensor dTAO $56.7M P25-P75 1-5 61% Net +$7.59 FARM $2.31/h"
- "0.193 vs 0.350", "10 of 198", "Steakhouse Financial $24.1M $7.3M–$94.1M SKIP -$44.59 -$19.82", "50% · 68%"
```

### B1 — vs lead (A=lead, B=mine; mine_is_A=false)

Judge subagent: `d4eb3dec-6447-4c58-a0de-d73b1e17fac6`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: Cover B provides held-out AUC/Brier, term-level LOO evidence, bootstrap ranges, and per-row net dollars with $/h farm costs, while Cover A shows only a median miss and FARM/THIN/SKIP labels with no farm economics; A's cleaner layout does not outweigh that gap.
EVIDENCE:
- Cover A: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)" and "verdicts 46 FARM · 73 THIN · 115 SKIP" with "1 CCIP $184.1M 35% $64.1M THIN" — no AUC, Brier, term table, ranges, net $, or $/h shown.
- Cover B: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "0.7314 pooled WALK-FORWARD AUC · RANK614", "Size + age (adopted) 1.061 kept", "+ age + age² (adopted) 0.839 0.151 kept", "Value band coverage (LOO) 74.8% within band", "32 FARM · 39 THIN · 127 SKIP", and "1 Bittensor dTAO $56.7M P25–P75 1–5 61% Net +$7.59 ... FARM $2.31/h".
```

### B2 — vs lead (A=mine, B=lead; mine_is_A=true)

Judge subagent: `fae3cd0b-25b1-41ad-a4eb-649625720f7a`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A provides far stronger held-out evidence and concrete per-row farm economics alongside a clear ranked table, while B is cleaner at a glance but offers only a single blind-error line and verdict labels with no costs or term-level evidence.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "1.061 VALUE LOO MED-LOG-ERR", "+ age + age² (adopted) 0.839 0.151 kept", "74.8% within band", "Bittensor dTAO $56.7M P25–P75 1–5 61%" and "Net +$7.59 FARM $2.31/h".
- Cover B: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "verdicts 46 FARM · 73 THIN · 115 SKIP", and "CCIP $184.1M 35% $64.1M THIN" with no net $/h, AUC, Brier, or term table shown.
```

### B3 — vs lead (A=mine, B=lead; mine_is_A=true)

Judge subagent: `fb17370e-cb55-408f-8127-bff70e4905c6`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A puts held-out validation, term-level kept/rejected evidence, bootstrap ranges, and per-row farm net dollars and $/h on the cover, while B is cleaner but offers only a single median-miss line and verdict labels with no farm costs.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC - RANK614 (GATE)", "1.061 VALUE LOO MED-LOG-ERR", "74.8% within band", "32 FARM · 39 THIN · 127 SKIP", "Net +$7.59" and "$2.31/h"
- Cover B: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "verdicts 46 FARM · 73 THIN · 115 SKIP", with rows showing only "THIN" / "FARM" and no net $ or $/h
```

### B4 — vs lead (A=mine, B=lead; mine_is_A=true)

Judge subagent: `0b82fa1a-73a1-4dfc-a96e-30279694df78`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: Cover A shows held-out AUC/Brier by term, bootstrap ranges, and per-row net dollars with cost per hour, while Cover B shows only a median-miss line and verdict labels with no farm economics.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC", "1.061 VALUE LOO MED-LOG-ERR", "32 FARM · 39 THIN · 127 SKIP", and for Bittensor dTAO "Net +$7.59" with "$2.31/h"
- Cover B: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "verdicts 46 FARM · 73 THIN · 115 SKIP", and for CCIP "$184.1M" / "35%" / "$64.1M" with no net $ or $/h
```

### B5 — vs lead (A=mine, B=lead; mine_is_A=true)

Judge subagent: `f39518e6-4641-49f6-bb5b-60fe56c40966`. Verdict letter: **B**. Label winner: opponent. Content winner: mine. Attribution: INVERTED.

```
VERDICT: B
REASON: B shows held-out AUC/Brier, term-level LOO evidence, bootstrap rank ranges, and per-row net dollars plus $/h farm costs, while A shows only a median-miss figure and verdict labels with no farm economics; A's cleaner layout does not outweigh that gap.
EVIDENCE:
- Cover A: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)" and "verdicts 46 FARM · 73 THIN · 115 SKIP" and "1 CCIP $184.1M 35% $64.1M THIN" — no AUC, Brier, ranges, net $, or $/h shown.
- Cover B: "0.8388 ±0.016 BLIND AUC" and "0.7314 pooled WALK-FORWARD AUC" and "1.061 VALUE LOO MED-LOG-ERR" and "32 FARM · 39 THIN · 127 SKIP" and "Bittensor dTAO $56.7M P25–P75 1–5 61% Net +$7.59 FARM $2.31/h".
```

### B6 — vs lead (A=lead, B=mine; mine_is_A=false)

Judge subagent: `37cfa8ba-a9c9-4c53-9a4e-604580f1bb5f`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B provides held-out AUC/Brier and term-level evidence plus per-row net dollars and cost per hour, while A shows only a median miss and verdict labels with no farm economics; B's ranking remains clear despite its denser layout.
EVIDENCE:
- Cover A: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)" and "verdicts 46 FARM · 73 THIN · 115 SKIP" with rows like "CCIP $184.1M 35% $64.1M THIN" and no net $ or $/h shown.
- Cover B: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "0.7314 pooled WALK-FORWARD AUC · RANK614", "32 FARM · 39 THIN · 127 SKIP", and "Bittensor dTAO $56.7M P25-P75 1-5 61% Net +$7.59 FARM $2.31/h"
```

### B7 — vs lead (A=lead, B=mine; mine_is_A=false)

Judge subagent: `a9d40888-5fe0-4464-93c5-2a092bd58b78`. Verdict letter: **A**. Label winner: opponent. Content winner: mine. Attribution: INVERTED.

```
VERDICT: A
REASON: Cover A shows held-out blind AUC 0.8388 ±0.016, term-level LOO evidence, bootstrap P25–P75 ranges, and per-row net dollars with $/h, while Cover B gives only a median miss and FARM/THIN/SKIP labels with no net $ or cost per hour. Cover B is cleaner at a glance, but A wins the model-evidence and farm-guidance criteria decisively.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "1.061 VALUE LOO MED-LOG-ERR", "74.8% within band", "32 FARM · 39 THIN · 127 SKIP", "Net +$7.59" and "$2.31/h" for Bittensor dTAO.
- Cover B: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "verdicts 46 FARM · 73 THIN · 115 SKIP", and rows show only "THIN"/"FARM" with "$64.1M" expected value and no net $ or $/h.
```

### B8 — vs lead (A=mine, B=lead; mine_is_A=true)

Judge subagent: `594d198e-3321-487d-9b2d-e2195feb6f45`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A shows far stronger held-out evidence and complete farm economics on the cover, while B is cleaner at a glance but provides almost no model detail or net farm cost.
EVIDENCE:
- Cover A: "0.8388 ±0.016 BLIND AUC - RANK614 (GATE)", "1.061 VALUE LOO MED-LOG-ERR", "0.735 / 0.739 ODDS AUC - TWO SPLITS", "32 FARM · 39 THIN · 127 SKIP", "Net +$7.59" and "$2.31/h" for Bittensor dTAO, "74.8% within band" for value band coverage (LOO)
- Cover B: "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "verdicts 46 FARM · 73 THIN · 115 SKIP", "CCIP $184.1M 35% $64.1M THIN" with no net $ or $/h shown
```

### B9 — vs lead (A=lead, B=mine; mine_is_A=false)

Judge subagent: `b4998807-444f-40a0-8376-8211ff4ba45a`. Verdict letter: **B**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: B
REASON: B shows far stronger honest model evidence and concrete farm economics on the cover, while A offers only a single blind-miss figure and verdict labels with no net dollars or cost per hour; A's cleaner layout does not outweigh that gap.
EVIDENCE:
- Cover A: "ranked 234 pre-token", "verdicts 46 FARM · 73 THIN · 115 SKIP", "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "#1 CCIP $1.80B -2.9% $184.1M 35% $64.1M THIN" — no AUC, Brier, ranges, net $, or $/h visible.
- Cover B: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "0.7314 pooled WALK-FORWARD AUC", "1.061 VALUE LOO MED-LOG-ERR", "32 FARM · 39 THIN · 127 SKIP", "Value band coverage (LOO) 74.8% within band", "#1 Bittensor dTAO $56.7M P25–P75 1–5 61% Net +$7.59 FARM $2.31/h".
```

### B10 — vs lead (A=mine, B=lead; mine_is_A=true)

Judge subagent: `af5d9a3c-ba10-4910-9c86-aaaebd358a55`. Verdict letter: **A**. Label winner: mine. Content winner: mine. Attribution: correct.

```
VERDICT: A
REASON: A shows blind AUC, term-level LOO evidence, bootstrap rank ranges, and per-row net dollars with $/h farm costs, while B shows only a median miss and verdict labels with no farm economics, even though B is cleaner at a glance.
EVIDENCE:
- "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "1.061 VALUE LOO MED-LOG-ERR", "+ age + age² (adopted) 0.839 0.151 kept", "74.8% within band", "32 FARM · 39 THIN · 127 SKIP", "Net +$7.59" and "$2.31/h" for Bittensor dTAO
- "curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)", "verdicts 46 FARM · 73 THIN · 115 SKIP", "CCIP $184.1M 35% $64.1M THIN" with no net $ or $/h shown
```
