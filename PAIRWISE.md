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
