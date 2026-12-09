window.RADAR = {
  "meta": {
    "asOf": "2026-11-14",
    "accounted": 758,
    "ranked": 198,
    "watchlist": 40,
    "floor_usd": 50000000,
    "farmLabels": {
      "FARM": 19,
      "THIN": 51,
      "SKIP": 128
    },
    "ledger": {
      "ranked": 198,
      "live_token": 416,
      "set_aside": 144
    },
    "valueModel": "Huber size curve + age (log10 mcap on log10 TVL + log10(1+age)), 107 usable comps",
    "valueLOO": {
      "medLogErr": 1.061,
      "medAPE": 0.811,
      "within2": 0.336,
      "coverage": 0.748,
      "bandA": 1.661
    },
    "valueTwoSplit": {
      "ab": 1.013,
      "ba": 1.322
    },
    "oddsModel": "logistic P(records a token) on TVL, growth, age + 4 age buckets, category, top-15 chains (758 protocols)",
    "oddsTwoSplit": {
      "ab": {
        "auc": 0.769,
        "brier": 0.193
      },
      "ba": {
        "auc": 0.795,
        "brier": 0.186
      }
    },
    "oddsWalkForward": {
      "folds": [
        {
          "year": 2022,
          "n": 72,
          "rate": 0.778,
          "auc": 0.738,
          "brier": 0.135
        },
        {
          "year": 2023,
          "n": 85,
          "rate": 0.788,
          "auc": 0.677,
          "brier": 0.144
        },
        {
          "year": 2024,
          "n": 150,
          "rate": 0.513,
          "auc": 0.628,
          "brier": 0.27
        },
        {
          "year": 2025,
          "n": 180,
          "rate": 0.389,
          "auc": 0.607,
          "brier": 0.247
        },
        {
          "year": 2026,
          "n": 143,
          "rate": 0.315,
          "auc": 0.787,
          "brier": 0.216
        }
      ],
      "meanAuc": 0.687,
      "meanBrier": 0.202,
      "pooledAuc": 0.746,
      "pooledBrier": 0.219
    },
    "dropShare": 0.1,
    "planCapUsd": 1000,
    "valueTerms": [
      {
        "term": "Size curve only",
        "loo": 1.105,
        "verdict": "baseline"
      },
      {
        "term": "Size + age (adopted)",
        "loo": 1.061,
        "verdict": "kept"
      },
      {
        "term": "Size + category",
        "loo": 1.063,
        "verdict": "rejected"
      },
      {
        "term": "Size + cat + growth + age",
        "loo": 1.188,
        "verdict": "rejected"
      },
      {
        "term": "k-NN peer median (v4)",
        "loo": 1.252,
        "verdict": "rejected"
      }
    ],
    "oddsTerms": [
      {
        "term": "Logistic, no chains",
        "auc": "0.720 / 0.708",
        "brier": "0.215 / 0.215",
        "verdict": "baseline"
      },
      {
        "term": "+ Top-15 chains",
        "auc": "0.740 / 0.747",
        "brier": "0.205 / 0.203",
        "verdict": "kept"
      },
      {
        "term": "+ 4 age buckets (adopted)",
        "auc": "0.769 / 0.795",
        "brier": "0.193 / 0.186",
        "verdict": "kept"
      },
      {
        "term": "5-fold CV (adopted)",
        "auc": "0.793",
        "brier": "0.188",
        "verdict": "kept"
      },
      {
        "term": "k-NN peer share",
        "auc": "0.62–0.65",
        "brier": "~0.24",
        "verdict": "rejected"
      }
    ],
    "bootstrapB": 200
  },
  "rows": [
    {
      "rank": 1,
      "slug": "veda",
      "name": "Veda",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ink",
        "Ethereum",
        "Optimism",
        "Monad",
        "Plasma",
        "Hyperliquid L1",
        "Arbitrum",
        "Base",
        "Berachain",
        "Sonic",
        "Binance",
        "BOB",
        "Scroll"
      ],
      "tvl_usd": 1563415482,
      "change_7d": -8.2898,
      "listed_at": "2025-02-20",
      "age_days": 632,
      "has_token": false,
      "implied_value_usd": 59513202,
      "value_mid_usd": 106343561,
      "value_low_usd": 11302975,
      "value_high_usd": 313352999,
      "odds": 0.56,
      "rank_score": 59513202,
      "likelihood": 0.56,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "falcon-finance",
          "name": "Falcon Finance",
          "multiple": 0.204,
          "tvl_usd": 1557707205,
          "mcap_usd": 318146200
        },
        {
          "slug": "portal",
          "name": "Portal",
          "multiple": 0.052,
          "tvl_usd": 1285806408,
          "mcap_usd": 66593224
        },
        {
          "slug": "bitkub",
          "name": "Bitkub",
          "multiple": 0.027,
          "tvl_usd": 1219276691,
          "mcap_usd": 33120071
        },
        {
          "slug": "concrete",
          "name": "Concrete",
          "multiple": 0.019,
          "tvl_usd": 1097985819,
          "mcap_usd": 20992334
        },
        {
          "slug": "polygon-bridge",
          "name": "Polygon Bridge",
          "multiple": 0.352,
          "tvl_usd": 2561365424,
          "mcap_usd": 901671433
        },
        {
          "slug": "rocket-pool",
          "name": "Rocket Pool",
          "multiple": 0.032,
          "tvl_usd": 930898234,
          "mcap_usd": 30147126
        },
        {
          "slug": "babylon-protocol",
          "name": "Babylon Protocol",
          "multiple": 0.017,
          "tvl_usd": 2790066912,
          "mcap_usd": 48746633
        },
        {
          "slug": "swissborg",
          "name": "SwissBorg",
          "multiple": 0.182,
          "tvl_usd": 724872836,
          "mcap_usd": 131787774
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 1,
      "rank_p75": 4,
      "farm_steps": [
        "Open Veda on Ink and deposit $150 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Ink. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Veda is cooling (-8.3% in 7 days). Cost: about $$0.12 of gas on Ink. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Veda runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Veda is listed 2025-02-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $150–$158 all-in ($150 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Veda records no token, holds $1.6B TVL on Ink, is cooling (-8.3% in 7 days), and is listed 2025-02-20 (established) — the model values it at $106.3M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $150 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 150,
      "fees_usd": 5.6,
      "drop_usd": 3.81,
      "net_usd": -1.79,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 2,
      "slug": "gauntlet",
      "name": "Gauntlet",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Binance",
        "Ethereum",
        "Arbitrum",
        "Stable",
        "Morph",
        "Solana",
        "Hyperliquid L1",
        "Polygon",
        "Optimism",
        "Unichain",
        "Katana",
        "Arc",
        "Tempo"
      ],
      "tvl_usd": 1577685462,
      "change_7d": 5.645,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 58691027,
      "value_mid_usd": 110886045,
      "value_low_usd": 11146825,
      "value_high_usd": 309024029,
      "odds": 0.529,
      "rank_score": 58691027,
      "likelihood": 0.529,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "falcon-finance",
          "name": "Falcon Finance",
          "multiple": 0.204,
          "tvl_usd": 1557707205,
          "mcap_usd": 318146200
        },
        {
          "slug": "portal",
          "name": "Portal",
          "multiple": 0.052,
          "tvl_usd": 1285806408,
          "mcap_usd": 66593224
        },
        {
          "slug": "bitkub",
          "name": "Bitkub",
          "multiple": 0.027,
          "tvl_usd": 1219276691,
          "mcap_usd": 33120071
        },
        {
          "slug": "concrete",
          "name": "Concrete",
          "multiple": 0.019,
          "tvl_usd": 1097985819,
          "mcap_usd": 20992334
        },
        {
          "slug": "polygon-bridge",
          "name": "Polygon Bridge",
          "multiple": 0.352,
          "tvl_usd": 2561365424,
          "mcap_usd": 901671433
        },
        {
          "slug": "rocket-pool",
          "name": "Rocket Pool",
          "multiple": 0.032,
          "tvl_usd": 930898234,
          "mcap_usd": 30147126
        },
        {
          "slug": "babylon-protocol",
          "name": "Babylon Protocol",
          "multiple": 0.017,
          "tvl_usd": 2790066912,
          "mcap_usd": 48746633
        },
        {
          "slug": "swissborg",
          "name": "SwissBorg",
          "multiple": 0.182,
          "tvl_usd": 724872836,
          "mcap_usd": 131787774
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 2,
      "rank_p75": 3,
      "farm_steps": [
        "Open Gauntlet on Base and deposit $150 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Gauntlet is growing fast (+5.6% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Gauntlet runs a second vault on Binance, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Gauntlet is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $150–$158 all-in ($150 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Gauntlet records no token, holds $1.6B TVL on Base, is growing fast (+5.6% in 7 days), and is listed 2025-05-20 (established) — the model values it at $110.9M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $150 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 150,
      "fees_usd": 5.6,
      "drop_usd": 3.72,
      "net_usd": -1.88,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 3,
      "slug": "defi-saver-asset-management",
      "name": "Defi Saver Asset Management",
      "category": "CDP Manager",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Optimism",
        "Base"
      ],
      "tvl_usd": 276366296,
      "change_7d": -19.5797,
      "has_token": false,
      "implied_value_usd": 52068552,
      "value_mid_usd": 59646350,
      "value_low_usd": 9889059,
      "value_high_usd": 274154920,
      "odds": 0.873,
      "rank_score": 52068552,
      "likelihood": 0.873,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        }
      ],
      "flags": [
        "needs-check",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 1,
      "rank_p75": 7,
      "farm_steps": [
        "Verify first: Defi Saver Asset Management records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Defi Saver Asset Management on Ethereum and supply $100 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Defi Saver Asset Management is cooling (-19.6% in 7 days), so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If Defi Saver Asset Management supports a second chain (Arbitrum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Defi Saver Asset Management is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Defi Saver Asset Management records no token, holds $276.4M TVL on Ethereum, is cooling (-19.6% in 7 days), and is age not recorded — the model values it at $59.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5.88,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 18.84,
      "net_usd": -6.16,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 4,
      "slug": "bittensor-dtao",
      "name": "Bittensor dTAO",
      "category": "Dexs",
      "chains": [
        "Bittensor"
      ],
      "tvl_usd": 376026255,
      "change_7d": -6.5592,
      "listed_at": "2026-09-19",
      "age_days": 56,
      "has_token": false,
      "implied_value_usd": 50456592,
      "value_mid_usd": 92621983,
      "value_low_usd": 9582909,
      "value_high_usd": 265667516,
      "odds": 0.545,
      "rank_score": 50456592,
      "likelihood": 0.545,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "tornado-cash",
          "name": "Tornado Cash",
          "multiple": 0.034,
          "tvl_usd": 662508266,
          "mcap_usd": 22508774
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 1,
      "rank_p75": 8,
      "farm_steps": [
        "Open Bittensor dTAO on Bittensor and connect a fresh wallet funded with $100 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on Bittensor. Time: 1 hour.",
        "Provide $100 of liquidity to the protocol’s deepest pool on Bittensor and keep the LP receipt — it is the on-chain proof you used the product, and Bittensor dTAO is cooling (-6.6% in 7 days). Cost: about $$0.50 of gas on Bittensor. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Bittensor gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on Bittensor per week. Time: 15 minutes a week.",
        "If Bittensor dTAO runs on a second chain (Bittensor), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 56 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Bittensor dTAO records no token, holds $376.0M TVL on Bittensor, is cooling (-6.6% in 7 days), and is listed 56 days ago (young) — the model values it at $92.6M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 13.42,
      "net_usd": 5.92,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 5,
      "slug": "steakhouse-financial",
      "name": "Steakhouse Financial",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Ethereum",
        "Robinhood Chain",
        "Arbitrum",
        "Solana",
        "Monad",
        "Arc",
        "Katana",
        "Polygon",
        "Unichain",
        "Corn"
      ],
      "tvl_usd": 2753981495,
      "change_7d": -2.1935,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 49813120,
      "value_mid_usd": 147445538,
      "value_low_usd": 9460698,
      "value_high_usd": 262279460,
      "odds": 0.338,
      "rank_score": 49813120,
      "likelihood": 0.338,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "babylon-protocol",
          "name": "Babylon Protocol",
          "multiple": 0.017,
          "tvl_usd": 2790066912,
          "mcap_usd": 48746633
        },
        {
          "slug": "polygon-bridge",
          "name": "Polygon Bridge",
          "multiple": 0.352,
          "tvl_usd": 2561365424,
          "mcap_usd": 901671433
        },
        {
          "slug": "mexc",
          "name": "MEXC",
          "multiple": 0.034,
          "tvl_usd": 3847796100,
          "mcap_usd": 129118224
        },
        {
          "slug": "falcon-finance",
          "name": "Falcon Finance",
          "multiple": 0.204,
          "tvl_usd": 1557707205,
          "mcap_usd": 318146200
        },
        {
          "slug": "eigencloud",
          "name": "EigenCloud",
          "multiple": 0.032,
          "tvl_usd": 4903633832,
          "mcap_usd": 155971221
        },
        {
          "slug": "gate",
          "name": "Gate",
          "multiple": 0.168,
          "tvl_usd": 5458552782,
          "mcap_usd": 919670267
        },
        {
          "slug": "portal",
          "name": "Portal",
          "multiple": 0.052,
          "tvl_usd": 1285806408,
          "mcap_usd": 66593224
        },
        {
          "slug": "bitkub",
          "name": "Bitkub",
          "multiple": 0.027,
          "tvl_usd": 1219276691,
          "mcap_usd": 33120071
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 4,
      "rank_p75": 5,
      "farm_steps": [
        "Open Steakhouse Financial on Base and deposit $150 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Steakhouse Financial is cooling (-2.2% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Steakhouse Financial runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Steakhouse Financial is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $150–$158 all-in ($150 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Steakhouse Financial records no token, holds $2.8B TVL on Base, is cooling (-2.2% in 7 days), and is listed 2025-05-20 (established) — the model values it at $147.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $150 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 150,
      "fees_usd": 5.6,
      "drop_usd": 1.81,
      "net_usd": -3.79,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 6,
      "slug": "usdd",
      "name": "USDD",
      "category": "CDP",
      "chains": [
        "Tron",
        "Ethereum",
        "Binance"
      ],
      "tvl_usd": 1055793606,
      "change_7d": -2.8062,
      "listed_at": "2025-03-13",
      "age_days": 611,
      "has_token": false,
      "implied_value_usd": 43900001,
      "value_mid_usd": 87719614,
      "value_low_usd": 8337656,
      "value_high_usd": 231145303,
      "odds": 0.5,
      "rank_score": 43900001,
      "likelihood": 0.5,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "concrete",
          "name": "Concrete",
          "multiple": 0.019,
          "tvl_usd": 1097985819,
          "mcap_usd": 20992334
        },
        {
          "slug": "rocket-pool",
          "name": "Rocket Pool",
          "multiple": 0.032,
          "tvl_usd": 930898234,
          "mcap_usd": 30147126
        },
        {
          "slug": "bitkub",
          "name": "Bitkub",
          "multiple": 0.027,
          "tvl_usd": 1219276691,
          "mcap_usd": 33120071
        },
        {
          "slug": "portal",
          "name": "Portal",
          "multiple": 0.052,
          "tvl_usd": 1285806408,
          "mcap_usd": 66593224
        },
        {
          "slug": "swissborg",
          "name": "SwissBorg",
          "multiple": 0.182,
          "tvl_usd": 724872836,
          "mcap_usd": 131787774
        },
        {
          "slug": "falcon-finance",
          "name": "Falcon Finance",
          "multiple": 0.204,
          "tvl_usd": 1557707205,
          "mcap_usd": 318146200
        },
        {
          "slug": "tornado-cash",
          "name": "Tornado Cash",
          "multiple": 0.034,
          "tvl_usd": 662508266,
          "mcap_usd": 22508774
        },
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 5,
      "rank_p75": 7,
      "farm_steps": [
        "Open USDD on Tron and supply $150 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Tron. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; USDD is cooling (-2.8% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Tron. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Tron. Time: 15 minutes a week.",
        "If USDD supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; USDD is listed 2025-03-13 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $151–$165 all-in ($150 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "USDD records no token, holds $1.1B TVL on Tron, is cooling (-2.8% in 7 days), and is listed 2025-03-13 (established) — the model values it at $87.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $150 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 150,
      "fees_usd": 7.5,
      "drop_usd": 4.16,
      "net_usd": -3.34,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 7,
      "slug": "sentora-curator",
      "name": "Sentora Curator",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Ink",
        "Solana",
        "Tempo"
      ],
      "tvl_usd": 2757585593,
      "change_7d": 2.3672,
      "listed_at": "2025-10-03",
      "age_days": 407,
      "has_token": false,
      "implied_value_usd": 38788628,
      "value_mid_usd": 158336047,
      "value_low_usd": 7366885,
      "value_high_usd": 204232551,
      "odds": 0.245,
      "rank_score": 38788628,
      "likelihood": 0.245,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "babylon-protocol",
          "name": "Babylon Protocol",
          "multiple": 0.017,
          "tvl_usd": 2790066912,
          "mcap_usd": 48746633
        },
        {
          "slug": "polygon-bridge",
          "name": "Polygon Bridge",
          "multiple": 0.352,
          "tvl_usd": 2561365424,
          "mcap_usd": 901671433
        },
        {
          "slug": "mexc",
          "name": "MEXC",
          "multiple": 0.034,
          "tvl_usd": 3847796100,
          "mcap_usd": 129118224
        },
        {
          "slug": "falcon-finance",
          "name": "Falcon Finance",
          "multiple": 0.204,
          "tvl_usd": 1557707205,
          "mcap_usd": 318146200
        },
        {
          "slug": "eigencloud",
          "name": "EigenCloud",
          "multiple": 0.032,
          "tvl_usd": 4903633832,
          "mcap_usd": 155971221
        },
        {
          "slug": "gate",
          "name": "Gate",
          "multiple": 0.168,
          "tvl_usd": 5458552782,
          "mcap_usd": 919670267
        },
        {
          "slug": "portal",
          "name": "Portal",
          "multiple": 0.052,
          "tvl_usd": 1285806408,
          "mcap_usd": 66593224
        },
        {
          "slug": "bitkub",
          "name": "Bitkub",
          "multiple": 0.027,
          "tvl_usd": 1219276691,
          "mcap_usd": 33120071
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 7,
      "rank_p75": 9,
      "farm_steps": [
        "Verify first: Sentora Curator records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Sentora Curator on Ethereum and deposit $150 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Sentora Curator is growing (+2.4% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Sentora Curator runs a second vault on Ink, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Sentora Curator is listed 2025-10-03 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $160–$195 all-in ($150 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Sentora Curator records no token, holds $2.8B TVL on Ethereum, is growing (+2.4% in 7 days), and is listed 2025-10-03 (established) — the model values it at $158.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.88 net per active hour (gas + slippage; your $150 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5.88,
      "capital_usd": 150,
      "fees_usd": 25,
      "drop_usd": 1.41,
      "net_usd": -23.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 8,
      "slug": "nonce-capital",
      "name": "Nonce Capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Optimism"
      ],
      "tvl_usd": 513783671,
      "change_7d": -9.7377,
      "listed_at": "2026-09-30",
      "age_days": 45,
      "has_token": false,
      "implied_value_usd": 34241074,
      "value_mid_usd": 114526100,
      "value_low_usd": 6503196,
      "value_high_usd": 180288455,
      "odds": 0.299,
      "rank_score": 34241074,
      "likelihood": 0.299,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "tornado-cash",
          "name": "Tornado Cash",
          "multiple": 0.034,
          "tvl_usd": 662508266,
          "mcap_usd": 22508774
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "swissborg",
          "name": "SwissBorg",
          "multiple": 0.182,
          "tvl_usd": 724872836,
          "mcap_usd": 131787774
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "rocket-pool",
          "name": "Rocket Pool",
          "multiple": 0.032,
          "tvl_usd": 930898234,
          "mcap_usd": 30147126
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 4,
      "rank_p75": 16,
      "farm_steps": [
        "Open Nonce Capital on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Nonce Capital is cooling (-9.7% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Nonce Capital runs a second vault on Optimism, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Nonce Capital is listed 45 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Nonce Capital records no token, holds $513.8M TVL on Ethereum, is cooling (-9.7% in 7 days), and is listed 45 days ago (young) — the model values it at $114.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 6.66,
      "net_usd": -18.34,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 9,
      "slug": "lightning-network",
      "name": "Lightning Network",
      "category": "Payments",
      "chains": [
        "Bitcoin"
      ],
      "tvl_usd": 217862346,
      "change_7d": -10.1445,
      "has_token": false,
      "implied_value_usd": 27577962,
      "value_mid_usd": 52813328,
      "value_low_usd": 5237712,
      "value_high_usd": 145205381,
      "odds": 0.522,
      "rank_score": 27577962,
      "likelihood": 0.522,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 7,
      "rank_p75": 17,
      "farm_steps": [
        "Open Lightning Network on Bitcoin and connect a fresh wallet funded with $100 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Lightning Network is cooling (-10.1% in 7 days), and steady weekly use reads as a real user. Cost: about $$2.00 of gas on Bitcoin per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Lightning Network runs on a second chain (Bitcoin), repeat the main action there with a smaller share so both deployments count. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Lightning Network is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $105–$130 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Lightning Network records no token, holds $217.9M TVL on Bitcoin, is cooling (-10.1% in 7 days), and is age not recorded — the model values it at $52.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $5.00 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 5,
      "capital_usd": 100,
      "fees_usd": 15,
      "drop_usd": 12.66,
      "net_usd": -2.34,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 10,
      "slug": "polymarket-international",
      "name": "Polymarket International",
      "category": "Prediction Market",
      "chains": [
        "Polygon"
      ],
      "tvl_usd": 320193439,
      "change_7d": -1.0817,
      "listed_at": "2021-10-26",
      "age_days": 1845,
      "has_token": false,
      "implied_value_usd": 27376184,
      "value_mid_usd": 36340796,
      "value_low_usd": 5199390,
      "value_high_usd": 144142965,
      "odds": 0.753,
      "rank_score": 27376184,
      "likelihood": 0.753,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        }
      ],
      "flags": [
        "needs-check",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 8,
      "rank_p75": 14,
      "farm_steps": [
        "Verify first: Polymarket International records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Polymarket International on Polygon and fund a fresh wallet with $100 in stablecoins; place one small prediction on a market you understand, with a clear yes/no outcome and a near-term resolution. Cost: about $$0.12 of gas on Polygon. Time: 1 hour.",
        "Let the market resolve and collect the winnings (or the loss) before placing the next one; Polymarket International is cooling (-1.1% in 7 days), and resolved positions read as real use. Cost: about $$0.12 of gas on Polygon. Time: 30 minutes.",
        "Place one small prediction a week rather than many in a day — steady weekly activity beats a burst that looks farmed. Cost: about $$0.12 of gas on Polygon per week. Time: 15 minutes a week.",
        "Keep total exposure under $100; prediction markets are zero-sum, so size for survival and treat each stake as spent. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a points or token plan; Polymarket International is listed 2021-10-26 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "prediction",
        "cost_range": "about $100–$108 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one resolved prediction a week.",
        "risks": [
          "Zero-sum: stakes can be lost in full",
          "Market resolution disputes"
        ],
        "why_this_protocol": "Polymarket International records no token, holds $320.2M TVL on Polygon, is cooling (-1.1% in 7 days), and is listed 2021-10-26 (established) — the model values it at $36.3M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.60 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.6,
      "capital_usd": 100,
      "fees_usd": 5.6,
      "drop_usd": 8.55,
      "net_usd": 2.95,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 11,
      "slug": "cian-yield-layer",
      "name": "CIAN Yield Layer",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Mantle",
        "Arbitrum",
        "Optimism",
        "Base",
        "Binance",
        "Scroll"
      ],
      "tvl_usd": 280281384,
      "change_7d": 4.6717,
      "listed_at": "2024-11-18",
      "age_days": 726,
      "has_token": false,
      "implied_value_usd": 26613728,
      "value_mid_usd": 42670241,
      "value_low_usd": 5054581,
      "value_high_usd": 140128428,
      "odds": 0.624,
      "rank_score": 26613728,
      "likelihood": 0.624,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        }
      ],
      "flags": [
        "needs-check",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 10,
      "rank_p75": 12,
      "farm_steps": [
        "Verify first: CIAN Yield Layer records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open CIAN Yield Layer on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. CIAN Yield Layer is growing (+4.7% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If CIAN Yield Layer runs a second vault on Mantle, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; CIAN Yield Layer is listed 2024-11-18 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "CIAN Yield Layer records no token, holds $280.3M TVL on Ethereum, is growing (+4.7% in 7 days), and is listed 2024-11-18 (established) — the model values it at $42.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5.88,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 9.5,
      "net_usd": -15.5,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 12,
      "slug": "upshift",
      "name": "Upshift",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Stellar",
        "Flare",
        "Monad",
        "Hyperliquid L1",
        "Avalanche",
        "Solana",
        "Fluent",
        "Base",
        "Citrea",
        "Sui",
        "Plasma",
        "Binance",
        "Mezo",
        "Ink"
      ],
      "tvl_usd": 499083733,
      "change_7d": 8.3117,
      "listed_at": "2024-12-04",
      "age_days": 710,
      "has_token": false,
      "implied_value_usd": 23105503,
      "value_mid_usd": 57632850,
      "value_low_usd": 4388286,
      "value_high_usd": 121656682,
      "odds": 0.401,
      "rank_score": 23105503,
      "likelihood": 0.401,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "tornado-cash",
          "name": "Tornado Cash",
          "multiple": 0.034,
          "tvl_usd": 662508266,
          "mcap_usd": 22508774
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "swissborg",
          "name": "SwissBorg",
          "multiple": 0.182,
          "tvl_usd": 724872836,
          "mcap_usd": 131787774
        },
        {
          "slug": "rocket-pool",
          "name": "Rocket Pool",
          "multiple": 0.032,
          "tvl_usd": 930898234,
          "mcap_usd": 30147126
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 12,
      "rank_p75": 16,
      "farm_steps": [
        "Open Upshift on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Upshift is growing fast (+8.3% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Upshift runs a second vault on Stellar, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Upshift is listed 2024-12-04 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Upshift records no token, holds $499.1M TVL on Ethereum, is growing fast (+8.3% in 7 days), and is listed 2024-12-04 (established) — the model values it at $57.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 4.63,
      "net_usd": -20.37,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 13,
      "slug": "symbiotic",
      "name": "Symbiotic",
      "category": "Collateral Markets",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 253923299,
      "change_7d": -12.0318,
      "listed_at": "2024-06-11",
      "age_days": 886,
      "has_token": false,
      "implied_value_usd": 22831965,
      "value_mid_usd": 38635569,
      "value_low_usd": 4336334,
      "value_high_usd": 120216430,
      "odds": 0.591,
      "rank_score": 22831965,
      "likelihood": 0.591,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 12,
      "rank_p75": 17,
      "farm_steps": [
        "Open Symbiotic on Ethereum and supply $100 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Symbiotic is cooling (-12.0% in 7 days), so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If Symbiotic supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Symbiotic is listed 2024-06-11 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Symbiotic records no token, holds $253.9M TVL on Ethereum, is cooling (-12.0% in 7 days), and is listed 2024-06-11 (established) — the model values it at $38.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 8.99,
      "net_usd": -16.01,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 14,
      "slug": "plume-vaults",
      "name": "Plume Vaults",
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Plume Mainnet",
        "Solana",
        "Binance",
        "Avalanche"
      ],
      "tvl_usd": 211537977,
      "change_7d": -3.081,
      "listed_at": "2024-10-26",
      "age_days": 749,
      "has_token": false,
      "implied_value_usd": 22412693,
      "value_mid_usd": 36668780,
      "value_low_usd": 4256704,
      "value_high_usd": 118008849,
      "odds": 0.611,
      "rank_score": 22412693,
      "likelihood": 0.611,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        }
      ],
      "flags": [
        "watchlist",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 13,
      "rank_p75": 17,
      "farm_steps": [
        "Open Plume Vaults on Ethereum and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Plume Vaults is cooling (-3.1% in 7 days), so a holding that earns shows real use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Plume Vaults lists a second product on Plume Mainnet, consider a smaller second holding so both products count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Plume Vaults is listed 2024-10-26 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Plume Vaults records no token, holds $211.5M TVL on Ethereum, is cooling (-3.1% in 7 days), and is listed 2024-10-26 (established) — the model values it at $36.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 10.6,
      "net_usd": -14.4,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 15,
      "slug": "bitfi-basis",
      "name": "BitFi Basis",
      "category": "Basis Trading",
      "chains": [
        "Binance",
        "Ethereum",
        "Base",
        "Pharos",
        "Hemi",
        "Bitlayer",
        "CORE"
      ],
      "tvl_usd": 214934379,
      "change_7d": -10.2604,
      "listed_at": "2025-02-14",
      "age_days": 638,
      "has_token": false,
      "implied_value_usd": 22116933,
      "value_mid_usd": 38450649,
      "value_low_usd": 4200533,
      "value_high_usd": 116451596,
      "odds": 0.575,
      "rank_score": 22116933,
      "likelihood": 0.575,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 14,
      "rank_p75": 16,
      "farm_steps": [
        "Verify first: BitFi Basis records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open BitFi Basis on Binance and fund a fresh wallet with $100 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — BitFi Basis is cooling (-10.3% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "Keep total exposure under $100 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; BitFi Basis is listed 2025-02-14 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $100–$110 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "BitFi Basis records no token, holds $214.9M TVL on Binance, is cooling (-10.3% in 7 days), and is listed 2025-02-14 (established) — the model values it at $38.5M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.71 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.71,
      "capital_usd": 100,
      "fees_usd": 6,
      "drop_usd": 10.29,
      "net_usd": 4.29,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 16,
      "slug": "noble",
      "name": "Noble",
      "category": "Chain",
      "chains": [
        "Noble"
      ],
      "tvl_usd": 83040073,
      "change_7d": -5.2314,
      "has_token": false,
      "implied_value_usd": 21850903,
      "value_mid_usd": 32245962,
      "value_low_usd": 4150007,
      "value_high_usd": 115050874,
      "odds": 0.678,
      "rank_score": 21850903,
      "likelihood": 0.678,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        }
      ],
      "flags": [
        "watchlist",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 10,
      "rank_p75": 24,
      "farm_steps": [
        "Open Noble on Noble and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on Noble. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Noble is cooling (-5.2% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on Noble per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Noble runs on a second chain (Noble), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Noble is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Noble records no token, holds $83.0M TVL on Noble, is cooling (-5.2% in 7 days), and is age not recorded — the model values it at $32.2M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.5,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 26.31,
      "net_usd": 18.81,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 17,
      "slug": "theo-network-thusd",
      "name": "Theo Network thUSD",
      "category": "RWA",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 138588449,
      "change_7d": 0.0059,
      "listed_at": "2026-09-10",
      "age_days": 65,
      "has_token": false,
      "implied_value_usd": 21316914,
      "value_mid_usd": 53623647,
      "value_low_usd": 4048590,
      "value_high_usd": 112239280,
      "odds": 0.398,
      "rank_score": 21316914,
      "likelihood": 0.398,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 9,
      "rank_p75": 26,
      "farm_steps": [
        "Verify first: Theo Network thUSD records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Theo Network thUSD on Ethereum and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Theo Network thUSD is growing (+0.0% in 7 days), so a holding that earns shows real use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Theo Network thUSD lists a second product on Ethereum, consider a smaller second holding so both products count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Theo Network thUSD is listed 65 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Theo Network thUSD records no token, holds $138.6M TVL on Ethereum, is growing (+0.0% in 7 days), and is listed 65 days ago (young) — the model values it at $53.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5.88,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 15.38,
      "net_usd": -9.62,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 18,
      "slug": "figure-markets-prime",
      "name": "Figure Markets Prime",
      "category": "Lending",
      "chains": [
        "Provenance"
      ],
      "tvl_usd": 190506995,
      "change_7d": 18.0338,
      "listed_at": "2025-07-28",
      "age_days": 474,
      "has_token": false,
      "implied_value_usd": 19500002,
      "value_mid_usd": 38878552,
      "value_low_usd": 3703515,
      "value_high_usd": 102672750,
      "odds": 0.502,
      "rank_score": 19500002,
      "likelihood": 0.502,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 18,
      "rank_p75": 20,
      "farm_steps": [
        "Verify first: Figure Markets Prime records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Figure Markets Prime on Provenance and supply $100 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Provenance. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Figure Markets Prime is growing fast (+18.0% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Provenance. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Provenance. Time: 15 minutes a week.",
        "If Figure Markets Prime supports a second chain (Provenance), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Figure Markets Prime is listed 2025-07-28 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Figure Markets Prime records no token, holds $190.5M TVL on Provenance, is growing fast (+18.0% in 7 days), and is listed 2025-07-28 (established) — the model values it at $38.9M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.76 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.76,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 10.24,
      "net_usd": 2.74,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 19,
      "slug": "opentrade",
      "name": "OpenTrade",
      "category": "RWA",
      "chains": [
        "Avalanche",
        "Ethereum",
        "Plume Mainnet"
      ],
      "tvl_usd": 241501527,
      "change_7d": -1.642,
      "listed_at": "2024-12-06",
      "age_days": 708,
      "has_token": false,
      "implied_value_usd": 18692177,
      "value_mid_usd": 39784631,
      "value_low_usd": 3550090,
      "value_high_usd": 98419336,
      "odds": 0.47,
      "rank_score": 18692177,
      "likelihood": 0.47,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 18,
      "rank_p75": 24,
      "farm_steps": [
        "Open OpenTrade on Avalanche and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.20 of gas on Avalanche. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); OpenTrade is cooling (-1.6% in 7 days), so a holding that earns shows real use. Cost: about $$0.20 of gas on Avalanche. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If OpenTrade lists a second product on Ethereum, consider a smaller second holding so both products count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; OpenTrade is listed 2024-12-06 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $100–$110 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "OpenTrade records no token, holds $241.5M TVL on Avalanche, is cooling (-1.6% in 7 days), and is listed 2024-12-06 (established) — the model values it at $39.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.85 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.85,
      "capital_usd": 100,
      "fees_usd": 6,
      "drop_usd": 7.74,
      "net_usd": 1.74,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 20,
      "slug": "hive-protocol",
      "name": "Hive Protocol",
      "category": "Chain",
      "chains": [
        "BSquared"
      ],
      "tvl_usd": 198776765,
      "change_7d": -10.181,
      "listed_at": "2024-05-03",
      "age_days": 925,
      "has_token": false,
      "implied_value_usd": 18068957,
      "value_mid_usd": 33729469,
      "value_low_usd": 3431726,
      "value_high_usd": 95137916,
      "odds": 0.536,
      "rank_score": 18068957,
      "likelihood": 0.536,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 17,
      "rank_p75": 27,
      "farm_steps": [
        "Open Hive Protocol on BSquared and connect a fresh wallet funded with $100 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on BSquared. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Hive Protocol is cooling (-10.2% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on BSquared per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Hive Protocol runs on a second chain (BSquared), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Hive Protocol is listed 2024-05-03 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Hive Protocol records no token, holds $198.8M TVL on BSquared, is cooling (-10.2% in 7 days), and is listed 2024-05-03 (established) — the model values it at $33.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.50 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.5,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 9.09,
      "net_usd": 1.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 21,
      "slug": "lagoon",
      "name": "Lagoon",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Base",
        "Binance",
        "Avalanche",
        "Plasma",
        "Hyperliquid L1",
        "TAC",
        "Hemi",
        "Linea",
        "Rayls",
        "Monad",
        "Robinhood Chain",
        "Optimism",
        "Katana",
        "Sonic",
        "Mantle",
        "Arc",
        "Berachain",
        "Flare",
        "Polygon",
        "Unichain",
        "World Chain"
      ],
      "tvl_usd": 151263522,
      "change_7d": -3.2955,
      "listed_at": "2024-12-23",
      "age_days": 691,
      "has_token": false,
      "implied_value_usd": 17923836,
      "value_mid_usd": 31504344,
      "value_low_usd": 3404164,
      "value_high_usd": 94373812,
      "odds": 0.569,
      "rank_score": 17923836,
      "likelihood": 0.569,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 20,
      "rank_p75": 26,
      "farm_steps": [
        "Open Lagoon on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Lagoon is cooling (-3.3% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Lagoon runs a second vault on Arbitrum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Lagoon is listed 2024-12-23 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Lagoon records no token, holds $151.3M TVL on Ethereum, is cooling (-3.3% in 7 days), and is listed 2024-12-23 (established) — the model values it at $31.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 11.85,
      "net_usd": -13.15,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 22,
      "slug": "onre",
      "name": "OnRe",
      "category": "RWA",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 308882355,
      "change_7d": 0.1082,
      "listed_at": "2025-07-14",
      "age_days": 488,
      "has_token": false,
      "implied_value_usd": 17588690,
      "value_mid_usd": 49427781,
      "value_low_usd": 3340511,
      "value_high_usd": 92609178,
      "odds": 0.356,
      "rank_score": 17588690,
      "likelihood": 0.356,
      "ease": 5,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 21,
      "rank_p75": 25,
      "farm_steps": [
        "Open OnRe on Solana and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); OnRe is growing (+0.1% in 7 days), so a holding that earns shows real use. Cost: about $$0.02 of gas on Solana. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If OnRe lists a second product on Solana, consider a smaller second holding so both products count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; OnRe is listed 2025-07-14 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $100–$106 all-in ($100 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "OnRe records no token, holds $308.9M TVL on Solana, is growing (+0.1% in 7 days), and is listed 2025-07-14 (established) — the model values it at $49.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 100,
      "fees_usd": 5.1,
      "drop_usd": 5.69,
      "net_usd": 0.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 23,
      "slug": "r25",
      "name": "R25",
      "category": "RWA",
      "chains": [
        "Pharos",
        "Sui"
      ],
      "tvl_usd": 198206607,
      "change_7d": 0.2987,
      "listed_at": "2026-04-29",
      "age_days": 199,
      "has_token": false,
      "implied_value_usd": 17289557,
      "value_mid_usd": 49056048,
      "value_low_usd": 3283699,
      "value_high_usd": 91034161,
      "odds": 0.352,
      "rank_score": 17289557,
      "likelihood": 0.352,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 18,
      "rank_p75": 26,
      "farm_steps": [
        "Open R25 on Pharos and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.50 of gas on Pharos. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); R25 is growing (+0.3% in 7 days), so a holding that earns shows real use. Cost: about $$0.50 of gas on Pharos. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If R25 lists a second product on Sui, consider a smaller second holding so both products count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; R25 is listed 199 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "R25 records no token, holds $198.2M TVL on Pharos, is growing (+0.3% in 7 days), and is listed 199 days ago (young) — the model values it at $49.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 8.72,
      "net_usd": 1.22,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 24,
      "slug": "tydro",
      "name": "Tydro",
      "category": "Lending",
      "chains": [
        "Ink"
      ],
      "tvl_usd": 111314194,
      "change_7d": -4.8885,
      "listed_at": "2025-10-16",
      "age_days": 394,
      "has_token": false,
      "implied_value_usd": 17213678,
      "value_mid_usd": 30902840,
      "value_low_usd": 3269288,
      "value_high_usd": 90634638,
      "odds": 0.557,
      "rank_score": 17213678,
      "likelihood": 0.557,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 22,
      "rank_p75": 24,
      "farm_steps": [
        "Open Tydro on Ink and supply $100 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.12 of gas on Ink. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Tydro is cooling (-4.9% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.12 of gas on Ink. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.12 of gas on Ink. Time: 15 minutes a week.",
        "If Tydro supports a second chain (Ink), open a smaller supply position there too, so both deployments count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Tydro is listed 2025-10-16 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $100–$108 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Tydro records no token, holds $111.3M TVL on Ink, is cooling (-4.9% in 7 days), and is listed 2025-10-16 (established) — the model values it at $30.9M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 100,
      "fees_usd": 5.6,
      "drop_usd": 15.46,
      "net_usd": 9.86,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 25,
      "slug": "mellow-core",
      "name": "Mellow Core",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Robinhood Chain",
        "RSK",
        "Mezo",
        "Monad"
      ],
      "tvl_usd": 232572763,
      "change_7d": -8.5335,
      "listed_at": "2026-01-28",
      "age_days": 290,
      "has_token": false,
      "implied_value_usd": 14701285,
      "value_mid_usd": 48556633,
      "value_low_usd": 2792124,
      "value_high_usd": 77406214,
      "odds": 0.303,
      "rank_score": 14701285,
      "likelihood": 0.303,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 26,
      "rank_p75": 32,
      "farm_steps": [
        "Verify first: Mellow Core records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Mellow Core on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Mellow Core is cooling (-8.5% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Mellow Core runs a second vault on Robinhood Chain, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Mellow Core is listed 290 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Mellow Core records no token, holds $232.6M TVL on Ethereum, is cooling (-8.5% in 7 days), and is listed 290 days ago (young) — the model values it at $48.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5.88,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 6.32,
      "net_usd": -18.68,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 26,
      "slug": "lofty",
      "name": "Lofty",
      "category": "RWA",
      "chains": [
        "Algorand"
      ],
      "tvl_usd": 101135900,
      "change_7d": 0.025,
      "listed_at": "2022-08-04",
      "age_days": 1563,
      "has_token": false,
      "implied_value_usd": 14603664,
      "value_mid_usd": 20991665,
      "value_low_usd": 2773584,
      "value_high_usd": 76892215,
      "odds": 0.696,
      "rank_score": 14603664,
      "likelihood": 0.696,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        }
      ],
      "flags": [
        "watchlist",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 21,
      "rank_p75": 45,
      "farm_steps": [
        "Open Lofty on Algorand and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.50 of gas on Algorand. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Lofty is growing (+0.0% in 7 days), so a holding that earns shows real use. Cost: about $$0.50 of gas on Algorand. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Lofty lists a second product on Algorand, consider a smaller second holding so both products count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Lofty is listed 2022-08-04 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Lofty records no token, holds $101.1M TVL on Algorand, is growing (+0.0% in 7 days), and is listed 2022-08-04 (established) — the model values it at $21.0M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 14.44,
      "net_usd": 6.94,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 27,
      "slug": "curvance",
      "name": "Curvance",
      "category": "Lending",
      "chains": [
        "Monad"
      ],
      "tvl_usd": 136345059,
      "change_7d": 0.6775,
      "listed_at": "2025-11-27",
      "age_days": 352,
      "has_token": false,
      "implied_value_usd": 14133109,
      "value_mid_usd": 35240066,
      "value_low_usd": 2684214,
      "value_high_usd": 74414618,
      "odds": 0.401,
      "rank_score": 14133109,
      "likelihood": 0.401,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 28,
      "rank_p75": 34,
      "farm_steps": [
        "Open Curvance on Monad and supply $100 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Curvance is growing (+0.7% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Monad. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Monad. Time: 15 minutes a week.",
        "If Curvance supports a second chain (Monad), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Curvance is listed 352 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Curvance records no token, holds $136.3M TVL on Monad, is growing (+0.7% in 7 days), and is listed 352 days ago (young) — the model values it at $35.2M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 10.37,
      "net_usd": 2.87,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 28,
      "slug": "clearstar",
      "name": "Clearstar",
      "category": "Risk Curators",
      "chains": [
        "Flare",
        "Base",
        "Ethereum",
        "Monad",
        "Hyperliquid L1",
        "Starknet",
        "Katana",
        "Arbitrum",
        "Hemi",
        "Unichain",
        "Polygon"
      ],
      "tvl_usd": 161773491,
      "change_7d": -10.0936,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 13365140,
      "value_mid_usd": 34588910,
      "value_low_usd": 2538359,
      "value_high_usd": 70371054,
      "odds": 0.386,
      "rank_score": 13365140,
      "likelihood": 0.386,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 28,
      "rank_p75": 42,
      "farm_steps": [
        "Open Clearstar on Flare and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Flare. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Clearstar is cooling (-10.1% in 7 days). Cost: about $$0.50 of gas on Flare. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Clearstar runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Clearstar is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Clearstar records no token, holds $161.8M TVL on Flare, is cooling (-10.1% in 7 days), and is listed 2025-05-20 (established) — the model values it at $34.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 8.26,
      "net_usd": 0.76,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 29,
      "slug": "saturn",
      "name": "Saturn",
      "category": "Stablecoin Wrapper",
      "chains": [
        "Ethereum",
        "Monad",
        "Binance"
      ],
      "tvl_usd": 154313682,
      "change_7d": -0.7486,
      "listed_at": "2026-04-09",
      "age_days": 219,
      "has_token": false,
      "implied_value_usd": 13158132,
      "value_mid_usd": 42162617,
      "value_low_usd": 2499043,
      "value_high_usd": 69281102,
      "odds": 0.312,
      "rank_score": 13158132,
      "likelihood": 0.312,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 30,
      "rank_p75": 40,
      "farm_steps": [
        "Open Saturn on Ethereum and connect a fresh wallet funded with $100 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Saturn is cooling (-0.7% in 7 days), and steady weekly use reads as a real user. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Saturn runs on a second chain (Monad), repeat the main action there with a smaller share so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Saturn is listed 219 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Saturn records no token, holds $154.3M TVL on Ethereum, is cooling (-0.7% in 7 days), and is listed 219 days ago (young) — the model values it at $42.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $8.33 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 8.33,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 8.53,
      "net_usd": -16.47,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 30,
      "slug": "rockawayx",
      "name": "RockawayX",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Solana",
        "Pharos",
        "Monad",
        "Sei",
        "Base",
        "Binance",
        "Citrea",
        "Etherlink",
        "Plume Mainnet"
      ],
      "tvl_usd": 292506628,
      "change_7d": -2.5459,
      "listed_at": "2026-03-26",
      "age_days": 233,
      "has_token": false,
      "implied_value_usd": 12885673,
      "value_mid_usd": 57599007,
      "value_low_usd": 2447296,
      "value_high_usd": 67846531,
      "odds": 0.224,
      "rank_score": 12885673,
      "likelihood": 0.224,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "convex-finance",
          "name": "Convex Finance",
          "multiple": 0.321,
          "tvl_usd": 461947766,
          "mcap_usd": 148210942
        },
        {
          "slug": "backpack",
          "name": "Backpack",
          "multiple": 0.445,
          "tvl_usd": 473943961,
          "mcap_usd": 210972043
        },
        {
          "slug": "re",
          "name": "Re",
          "multiple": 0.082,
          "tvl_usd": 487561390,
          "mcap_usd": 39968695
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 32,
      "rank_p75": 43,
      "farm_steps": [
        "Open RockawayX on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. RockawayX is cooling (-2.5% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If RockawayX runs a second vault on Solana, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; RockawayX is listed 233 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "RockawayX records no token, holds $292.5M TVL on Ethereum, is cooling (-2.5% in 7 days), and is listed 233 days ago (young) — the model values it at $57.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 4.41,
      "net_usd": -20.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 31,
      "slug": "ember",
      "name": "Ember",
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Sui",
        "Base",
        "Pharos",
        "Monad",
        "Arbitrum"
      ],
      "tvl_usd": 90012351,
      "change_7d": -5.9593,
      "listed_at": "2025-09-17",
      "age_days": 423,
      "has_token": false,
      "implied_value_usd": 12785907,
      "value_mid_usd": 27243470,
      "value_low_usd": 2428348,
      "value_high_usd": 67321236,
      "odds": 0.469,
      "rank_score": 12785907,
      "likelihood": 0.469,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 32,
      "rank_p75": 40,
      "farm_steps": [
        "Open Ember on Ethereum and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Ember is cooling (-6.0% in 7 days), so a holding that earns shows real use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Ember lists a second product on Sui, consider a smaller second holding so both products count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Ember is listed 2025-09-17 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Ember records no token, holds $90.0M TVL on Ethereum, is cooling (-6.0% in 7 days), and is listed 2025-09-17 (established) — the model values it at $27.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 14.2,
      "net_usd": -10.8,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 32,
      "slug": "axis",
      "name": "Axis",
      "category": "Basis Trading",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 70145354,
      "change_7d": 2.3316,
      "listed_at": "2026-08-20",
      "age_days": 86,
      "has_token": false,
      "implied_value_usd": 12758296,
      "value_mid_usd": 35371144,
      "value_low_usd": 2423104,
      "value_high_usd": 67175855,
      "odds": 0.361,
      "rank_score": 12758296,
      "likelihood": 0.361,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 23,
      "rank_p75": 57,
      "farm_steps": [
        "Open Axis on Ethereum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Axis is growing (+2.3% in 7 days), and steady weekly volume reads as real usage. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Axis is listed 86 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Axis records no token, holds $70.1M TVL on Ethereum, is growing (+2.3% in 7 days), and is listed 86 days ago (young) — the model values it at $35.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 10,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 18.19,
      "net_usd": -6.81,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 33,
      "slug": "loopscale-lending",
      "name": "Loopscale Lending",
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 70960213,
      "change_7d": -14.1058,
      "listed_at": "2025-07-22",
      "age_days": 480,
      "has_token": false,
      "implied_value_usd": 12501968,
      "value_mid_usd": 23387743,
      "value_low_usd": 2374422,
      "value_high_usd": 65826218,
      "odds": 0.535,
      "rank_score": 12501968,
      "likelihood": 0.535,
      "ease": 5,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 33,
      "rank_p75": 43,
      "farm_steps": [
        "Verify first: Loopscale Lending records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Loopscale Lending on Solana and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Loopscale Lending is cooling (-14.1% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.02 of gas on Solana. Time: 15 minutes a week.",
        "If Loopscale Lending supports a second chain (Solana), open a smaller supply position there too, so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Loopscale Lending is listed 2025-07-22 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Loopscale Lending records no token, holds $71.0M TVL on Solana, is cooling (-14.1% in 7 days), and is listed 2025-07-22 (established) — the model values it at $23.4M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.20 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.2,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 17.62,
      "net_usd": 12.52,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 34,
      "slug": "ipor-fusion",
      "name": "IPOR Fusion",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Base",
        "Ethereum",
        "Arbitrum",
        "Katana",
        "Unichain",
        "Avalanche",
        "Plasma",
        "Hyperliquid L1",
        "Monad",
        "Ink",
        "Robinhood Chain",
        "Flare"
      ],
      "tvl_usd": 68250116,
      "change_7d": -13.5702,
      "listed_at": "2024-09-13",
      "age_days": 792,
      "has_token": false,
      "implied_value_usd": 12398505,
      "value_mid_usd": 20279570,
      "value_low_usd": 2354771,
      "value_high_usd": 65281458,
      "odds": 0.611,
      "rank_score": 12398505,
      "likelihood": 0.611,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        }
      ],
      "flags": [
        "needs-check",
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 29,
      "rank_p75": 49,
      "farm_steps": [
        "Verify first: IPOR Fusion records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open IPOR Fusion on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. IPOR Fusion is cooling (-13.6% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If IPOR Fusion runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; IPOR Fusion is listed 2024-09-13 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "IPOR Fusion records no token, holds $68.3M TVL on Base, is cooling (-13.6% in 7 days), and is listed 2024-09-13 (established) — the model values it at $20.3M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.32 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.32,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 18.17,
      "net_usd": 12.57,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 35,
      "slug": "stellar-defi-hub",
      "name": "Stellar DeFi Hub",
      "category": "Farm",
      "chains": [
        "Stellar"
      ],
      "tvl_usd": 83161634,
      "change_7d": 0.6038,
      "listed_at": "2026-08-14",
      "age_days": 92,
      "has_token": false,
      "implied_value_usd": 12336868,
      "value_mid_usd": 37962498,
      "value_low_usd": 2343065,
      "value_high_usd": 64956925,
      "odds": 0.325,
      "rank_score": 12336868,
      "likelihood": 0.325,
      "ease": 5,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 26,
      "rank_p75": 61,
      "farm_steps": [
        "Verify first: Stellar DeFi Hub records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Stellar DeFi Hub on Stellar and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Stellar DeFi Hub is growing (+0.6% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.02 of gas on Stellar. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Stellar DeFi Hub runs on a second chain (Stellar), split a smaller share there so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Stellar DeFi Hub is listed 92 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Stellar DeFi Hub records no token, holds $83.2M TVL on Stellar, is growing (+0.6% in 7 days), and is listed 92 days ago (young) — the model values it at $38.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.20 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.2,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 14.83,
      "net_usd": 9.73,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 36,
      "slug": "current",
      "name": "Current",
      "category": "Lending",
      "chains": [
        "Sui"
      ],
      "tvl_usd": 49631964,
      "change_7d": -7.8161,
      "listed_at": "2026-03-31",
      "age_days": 228,
      "has_token": false,
      "implied_value_usd": 12025095,
      "value_mid_usd": 23370262,
      "value_low_usd": 2283852,
      "value_high_usd": 63315356,
      "odds": 0.515,
      "rank_score": 12025095,
      "likelihood": 0.515,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 36,
      "rank_p75": 45,
      "farm_steps": [
        "Open Current on Sui and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.02 of gas on Sui. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Current is cooling (-7.8% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.02 of gas on Sui. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.02 of gas on Sui. Time: 15 minutes a week.",
        "If Current supports a second chain (Sui), open a smaller supply position there too, so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Current is listed 228 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Current records no token, holds $49.6M TVL on Sui, is cooling (-7.8% in 7 days), and is listed 228 days ago (young) — the model values it at $23.4M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 24.23,
      "net_usd": 19.13,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 37,
      "slug": "flux-finance",
      "name": "Flux Finance",
      "category": "Lending",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 43614505,
      "change_7d": -0.0568,
      "listed_at": "2023-02-15",
      "age_days": 1368,
      "has_token": false,
      "implied_value_usd": 11801546,
      "value_mid_usd": 14105778,
      "value_low_usd": 2241395,
      "value_high_usd": 62138313,
      "odds": 0.837,
      "rank_score": 11801546,
      "likelihood": 0.837,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 26,
      "rank_p75": 60,
      "farm_steps": [
        "Open Flux Finance on Ethereum and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Flux Finance is cooling (-0.1% in 7 days), so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If Flux Finance supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Flux Finance is listed 2023-02-15 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Flux Finance records no token, holds $43.6M TVL on Ethereum, is cooling (-0.1% in 7 days), and is listed 2023-02-15 (established) — the model values it at $14.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 27.06,
      "net_usd": 2.06,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 38,
      "slug": "circle-gateway",
      "name": "Circle Gateway",
      "category": "Cross Chain Bridge",
      "chains": [
        "Ethereum",
        "Arc"
      ],
      "tvl_usd": 65310531,
      "change_7d": -8.7872,
      "listed_at": "2026-06-30",
      "age_days": 137,
      "has_token": false,
      "implied_value_usd": 11752598,
      "value_mid_usd": 30452275,
      "value_low_usd": 2232098,
      "value_high_usd": 61880585,
      "odds": 0.386,
      "rank_score": 11752598,
      "likelihood": 0.386,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 32,
      "rank_p75": 56,
      "farm_steps": [
        "Verify first: Circle Gateway records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Circle Gateway on Ethereum and bridge $50 in stablecoins to Arc; check the bridge fee and the arrival time first — a bridge that takes hours is normal, one that takes days is a warning. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Bridge back a smaller amount a week later so both directions show; Circle Gateway is cooling (-8.8% in 7 days), and two-way volume reads as real use. Cost: about $$4.00 of gas per chain. Time: 30 minutes.",
        "Keep the bridged receipt tokens until the transfer finalises; spending them early can strand the transfer. Cost: $0. Time: 15 minutes a week.",
        "Repeat with one small bridge a week rather than one big bridge — steady weekly volume beats a single burst. Cost: about $$4.00 of gas per week. Time: 15 minutes a week.",
        "Watch the protocol’s channels for a points or token plan; Circle Gateway is listed 137 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "bridge",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one small bridge a week, both directions.",
        "risks": [
          "Bridge finality delays",
          "Receipt tokens can strand a transfer"
        ],
        "why_this_protocol": "Circle Gateway records no token, holds $65.3M TVL on Ethereum, is cooling (-8.8% in 7 days), and is listed 137 days ago (young) — the model values it at $30.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.14 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.14,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 17.99,
      "net_usd": -7.01,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 39,
      "slug": "plasma-one",
      "name": "Plasma One",
      "category": "Crypto Card Issuer",
      "chains": [
        "Plasma"
      ],
      "tvl_usd": 31926318,
      "change_7d": 0.202,
      "has_token": false,
      "implied_value_usd": 11739826,
      "value_mid_usd": 19775531,
      "value_low_usd": 2229673,
      "value_high_usd": 61813339,
      "odds": 0.594,
      "rank_score": 11739826,
      "likelihood": 0.594,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 23,
      "rank_p75": 65,
      "farm_steps": [
        "Open Plasma One on Plasma and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on Plasma. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Plasma One is growing (+0.2% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on Plasma per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Plasma One runs on a second chain (Plasma), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Plasma One is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Plasma One records no token, holds $31.9M TVL on Plasma, is growing (+0.2% in 7 days), and is age not recorded — the model values it at $19.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.5,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 36.77,
      "net_usd": 29.27,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 40,
      "slug": "tori-finance",
      "name": "Tori Finance",
      "category": "Basis Trading",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 77392441,
      "change_7d": 4.6366,
      "listed_at": "2026-06-24",
      "age_days": 143,
      "has_token": false,
      "implied_value_usd": 11625080,
      "value_mid_usd": 32869288,
      "value_low_usd": 2207880,
      "value_high_usd": 61209168,
      "odds": 0.354,
      "rank_score": 11625080,
      "likelihood": 0.354,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 33,
      "rank_p75": 55,
      "farm_steps": [
        "Open Tori Finance on Ethereum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Tori Finance is growing (+4.6% in 7 days), and steady weekly volume reads as real usage. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Tori Finance is listed 143 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Tori Finance records no token, holds $77.4M TVL on Ethereum, is growing (+4.6% in 7 days), and is listed 143 days ago (young) — the model values it at $32.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 10,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 15.02,
      "net_usd": -9.98,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 41,
      "slug": "arrakis-modular",
      "name": "Arrakis Modular",
      "category": "Liquidity Manager",
      "chains": [
        "Ethereum",
        "Base",
        "Arbitrum",
        "Plasma",
        "Robinhood Chain",
        "Binance"
      ],
      "tvl_usd": 48488073,
      "change_7d": -9.91,
      "listed_at": "2024-10-23",
      "age_days": 752,
      "has_token": false,
      "implied_value_usd": 11453589,
      "value_mid_usd": 17243743,
      "value_low_usd": 2175310,
      "value_high_usd": 60306226,
      "odds": 0.664,
      "rank_score": 11453589,
      "likelihood": 0.664,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 33,
      "rank_p75": 55,
      "farm_steps": [
        "Open Arrakis Modular on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Arrakis Modular is cooling (-9.9% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Arrakis Modular runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Arrakis Modular is listed 2024-10-23 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Arrakis Modular records no token, holds $48.5M TVL on Ethereum, is cooling (-9.9% in 7 days), and is listed 2024-10-23 (established) — the model values it at $17.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 23.62,
      "net_usd": -1.38,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 42,
      "slug": "figure-markets-exchange",
      "name": "Figure Markets Exchange",
      "category": "OTC Marketplace",
      "chains": [
        "Provenance"
      ],
      "tvl_usd": 131265792,
      "change_7d": 2.284,
      "listed_at": "2025-07-28",
      "age_days": 474,
      "has_token": false,
      "implied_value_usd": 11430662,
      "value_mid_usd": 32134293,
      "value_low_usd": 2170955,
      "value_high_usd": 60185509,
      "odds": 0.356,
      "rank_score": 11430662,
      "likelihood": 0.356,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 39,
      "rank_p75": 49,
      "farm_steps": [
        "Verify first: Figure Markets Exchange records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Figure Markets Exchange on Provenance and connect a fresh wallet funded with $100 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on Provenance. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Figure Markets Exchange is growing (+2.3% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on Provenance per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Figure Markets Exchange runs on a second chain (Provenance), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Figure Markets Exchange is listed 2025-07-28 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Figure Markets Exchange records no token, holds $131.3M TVL on Provenance, is growing (+2.3% in 7 days), and is listed 2025-07-28 (established) — the model values it at $32.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.88 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.88,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 8.71,
      "net_usd": 1.21,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 43,
      "slug": "k3-capital",
      "name": "K3 Capital",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Optimism",
        "Hyperliquid L1",
        "Plasma",
        "Arbitrum",
        "Binance",
        "Unichain",
        "Avalanche"
      ],
      "tvl_usd": 207711162,
      "change_7d": -8.9024,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 11211582,
      "value_mid_usd": 39306323,
      "value_low_usd": 2129347,
      "value_high_usd": 59031992,
      "odds": 0.285,
      "rank_score": 11211582,
      "likelihood": 0.285,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 37,
      "rank_p75": 56,
      "farm_steps": [
        "Open K3 Capital on Monad and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. K3 Capital is cooling (-8.9% in 7 days). Cost: about $$0.50 of gas on Monad. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If K3 Capital runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; K3 Capital is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "K3 Capital records no token, holds $207.7M TVL on Monad, is cooling (-8.9% in 7 days), and is listed 2025-05-20 (established) — the model values it at $39.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 5.4,
      "net_usd": -2.1,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 44,
      "slug": "avant-avusd",
      "name": "Avant avUSD",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Avalanche"
      ],
      "tvl_usd": 94636180,
      "change_7d": -13.9521,
      "listed_at": "2025-05-22",
      "age_days": 541,
      "has_token": false,
      "implied_value_usd": 11153820,
      "value_mid_usd": 26316280,
      "value_low_usd": 2118376,
      "value_high_usd": 58727859,
      "odds": 0.424,
      "rank_score": 11153820,
      "likelihood": 0.424,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 39,
      "rank_p75": 53,
      "farm_steps": [
        "Verify first: Avant avUSD records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Avant avUSD on Avalanche and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.20 of gas on Avalanche. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Avant avUSD is cooling (-14.0% in 7 days). Cost: about $$0.20 of gas on Avalanche. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Avant avUSD runs a second vault on Avalanche, split a smaller share there so both strategies count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Avant avUSD is listed 2025-05-22 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Avant avUSD records no token, holds $94.6M TVL on Avalanche, is cooling (-14.0% in 7 days), and is listed 2025-05-22 (established) — the model values it at $26.3M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.41 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.41,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 11.79,
      "net_usd": 5.79,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 45,
      "slug": "communityv3",
      "name": "CommunityV3",
      "category": "Dexs",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 17407286,
      "change_7d": 18.2229,
      "listed_at": "2026-10-19",
      "age_days": 26,
      "has_token": false,
      "implied_value_usd": 11026749,
      "value_mid_usd": 23106872,
      "value_low_usd": 2094242,
      "value_high_usd": 58058795,
      "odds": 0.477,
      "rank_score": 11026749,
      "likelihood": 0.477,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 19,
      "rank_p75": 89,
      "farm_steps": [
        "Open CommunityV3 on Ethereum and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Ethereum and keep the LP receipt — it is the on-chain proof you used the product, and CommunityV3 is growing fast (+18.2% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Ethereum gas is about $$4.00 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "If CommunityV3 runs on a second chain (Ethereum), repeat the LP position there with a smaller share so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 26 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "CommunityV3 records no token, holds $17.4M TVL on Ethereum, is growing fast (+18.2% in 7 days), and is listed 26 days ago (young) — the model values it at $23.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 63.35,
      "net_usd": 38.35,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 46,
      "slug": "doppler-finance",
      "name": "Doppler Finance",
      "category": "CeDeFi",
      "chains": [
        "Ripple",
        "Ethereum"
      ],
      "tvl_usd": 93316487,
      "change_7d": -14.4873,
      "listed_at": "2025-02-14",
      "age_days": 638,
      "has_token": false,
      "implied_value_usd": 10986431,
      "value_mid_usd": 25093413,
      "value_low_usd": 2086585,
      "value_high_usd": 57846513,
      "odds": 0.438,
      "rank_score": 10986431,
      "likelihood": 0.438,
      "ease": 5,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 38,
      "rank_p75": 57,
      "farm_steps": [
        "Open Doppler Finance on Ripple and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.03 of gas on Ripple. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Doppler Finance is cooling (-14.5% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.03 of gas on Ripple per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Doppler Finance runs on a second chain (Ethereum), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.03 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Doppler Finance is listed 2025-02-14 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Doppler Finance records no token, holds $93.3M TVL on Ripple, is cooling (-14.5% in 7 days), and is listed 2025-02-14 (established) — the model values it at $25.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.15,
      "drop_usd": 11.77,
      "net_usd": 6.62,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 47,
      "slug": "galaxy-curation",
      "name": "Galaxy Curation",
      "category": "Risk Curators",
      "chains": [
        "Arc",
        "Ethereum",
        "Base"
      ],
      "tvl_usd": 129994276,
      "change_7d": 11.2334,
      "listed_at": "2026-05-21",
      "age_days": 177,
      "has_token": false,
      "implied_value_usd": 10924155,
      "value_mid_usd": 40682349,
      "value_low_usd": 2074757,
      "value_high_usd": 57518612,
      "odds": 0.269,
      "rank_score": 10924155,
      "likelihood": 0.269,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 42,
      "rank_p75": 59,
      "farm_steps": [
        "Open Galaxy Curation on Arc and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Arc. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Galaxy Curation is growing fast (+11.2% in 7 days). Cost: about $$0.50 of gas on Arc. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Galaxy Curation runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Galaxy Curation is listed 177 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Galaxy Curation records no token, holds $130.0M TVL on Arc, is growing fast (+11.2% in 7 days), and is listed 177 days ago (young) — the model values it at $40.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 8.4,
      "net_usd": 0.9,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 48,
      "slug": "nado-spot",
      "name": "Nado Spot",
      "category": "Dexs",
      "chains": [
        "Ink"
      ],
      "tvl_usd": 51104757,
      "change_7d": -4.8346,
      "listed_at": "2025-12-04",
      "age_days": 345,
      "has_token": false,
      "implied_value_usd": 10659100,
      "value_mid_usd": 21437659,
      "value_low_usd": 2024417,
      "value_high_usd": 56123028,
      "odds": 0.497,
      "rank_score": 10659100,
      "likelihood": 0.497,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 48,
      "rank_p75": 53,
      "farm_steps": [
        "Verify first: Nado Spot records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Nado Spot on Ink and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.12 of gas on Ink. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Ink and keep the LP receipt — it is the on-chain proof you used the product, and Nado Spot is cooling (-4.8% in 7 days). Cost: about $$0.12 of gas on Ink. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Ink gas is about $$0.12 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.12 of gas on Ink per week. Time: 15 minutes a week.",
        "If Nado Spot runs on a second chain (Ink), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 345 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Nado Spot records no token, holds $51.1M TVL on Ink, is cooling (-4.8% in 7 days), and is listed 345 days ago (young) — the model values it at $21.4M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.32 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.32,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 20.86,
      "net_usd": 15.26,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 49,
      "slug": "extended-perps",
      "name": "Extended Perps",
      "category": "Derivatives",
      "chains": [
        "Arc",
        "Ethereum",
        "Starknet"
      ],
      "tvl_usd": 96412875,
      "change_7d": -4.8674,
      "listed_at": "2025-03-11",
      "age_days": 613,
      "has_token": false,
      "implied_value_usd": 10629996,
      "value_mid_usd": 25767026,
      "value_low_usd": 2018890,
      "value_high_usd": 55969787,
      "odds": 0.413,
      "rank_score": 10629996,
      "likelihood": 0.413,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 41,
      "rank_p75": 59,
      "farm_steps": [
        "Verify first: Extended Perps records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Extended Perps on Arc and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.50 of gas on Arc. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.50 of gas on Arc. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Extended Perps is cooling (-4.9% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.50 of gas on Arc per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Extended Perps is listed 2025-03-11 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Extended Perps records no token, holds $96.4M TVL on Arc, is cooling (-4.9% in 7 days), and is listed 2025-03-11 (established) — the model values it at $25.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.14 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.14,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 11.03,
      "net_usd": 3.53,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 50,
      "slug": "valos",
      "name": "Valos",
      "category": "RWA",
      "chains": [
        "Monad"
      ],
      "tvl_usd": 106328133,
      "change_7d": 0.1453,
      "listed_at": "2026-07-24",
      "age_days": 113,
      "has_token": false,
      "implied_value_usd": 10568549,
      "value_mid_usd": 40949497,
      "value_low_usd": 2007219,
      "value_high_usd": 55646253,
      "odds": 0.258,
      "rank_score": 10568549,
      "likelihood": 0.258,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 38,
      "rank_p75": 70,
      "farm_steps": [
        "Open Valos on Monad and buy $100 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Valos is growing (+0.1% in 7 days), so a holding that earns shows real use. Cost: about $$0.50 of gas on Monad. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Valos lists a second product on Monad, consider a smaller second holding so both products count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Valos is listed 113 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Valos records no token, holds $106.3M TVL on Monad, is growing (+0.1% in 7 days), and is listed 113 days ago (young) — the model values it at $40.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 9.94,
      "net_usd": 2.44,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 51,
      "slug": "usdcx",
      "name": "USDCx",
      "category": "Stablecoin Wrapper",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 56626077,
      "change_7d": -3.7532,
      "listed_at": "2026-06-25",
      "age_days": 142,
      "has_token": false,
      "implied_value_usd": 10395769,
      "value_mid_usd": 28062759,
      "value_low_usd": 1974404,
      "value_high_usd": 54736517,
      "odds": 0.37,
      "rank_score": 10395769,
      "likelihood": 0.37,
      "ease": 2,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 40,
      "rank_p75": 67,
      "farm_steps": [
        "Verify first: USDCx records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open USDCx on Ethereum and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; USDCx is cooling (-3.8% in 7 days), and steady weekly use reads as a real user. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If USDCx runs on a second chain (Ethereum), repeat the main action there with a smaller share so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; USDCx is listed 142 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "USDCx records no token, holds $56.6M TVL on Ethereum, is cooling (-3.8% in 7 days), and is listed 142 days ago (young) — the model values it at $28.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $6.25 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 6.25,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 18.36,
      "net_usd": -6.64,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 52,
      "slug": "infinifi",
      "name": "infiniFi",
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Monad",
        "Base"
      ],
      "tvl_usd": 70716524,
      "change_7d": -3.2771,
      "listed_at": "2025-05-28",
      "age_days": 535,
      "has_token": false,
      "implied_value_usd": 10233760,
      "value_mid_usd": 22734550,
      "value_low_usd": 1943635,
      "value_high_usd": 53883494,
      "odds": 0.45,
      "rank_score": 10233760,
      "likelihood": 0.45,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        }
      ],
      "flags": [
        "watchlist",
        "wide-band"
      ],
      "rank_p25": 46,
      "rank_p75": 60,
      "farm_steps": [
        "Open infiniFi on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; infiniFi is cooling (-3.3% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If infiniFi runs on a second chain (Monad), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; infiniFi is listed 2025-05-28 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "infiniFi records no token, holds $70.7M TVL on Ethereum, is cooling (-3.3% in 7 days), and is listed 2025-05-28 (established) — the model values it at $22.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 14.47,
      "net_usd": -10.53,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 53,
      "slug": "project-0",
      "name": "Project 0",
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 48867055,
      "change_7d": -9.8516,
      "listed_at": "2025-12-24",
      "age_days": 325,
      "has_token": false,
      "implied_value_usd": 10167529,
      "value_mid_usd": 21260633,
      "value_low_usd": 1931056,
      "value_high_usd": 53534773,
      "odds": 0.478,
      "rank_score": 10167529,
      "likelihood": 0.478,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 52,
      "rank_p75": 56,
      "farm_steps": [
        "Open Project 0 on Solana and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Project 0 is cooling (-9.9% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.02 of gas on Solana. Time: 15 minutes a week.",
        "If Project 0 supports a second chain (Solana), open a smaller supply position there too, so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Project 0 is listed 325 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Project 0 records no token, holds $48.9M TVL on Solana, is cooling (-9.9% in 7 days), and is listed 325 days ago (young) — the model values it at $21.3M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 20.81,
      "net_usd": 15.71,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 54,
      "slug": "drakewell",
      "name": "Drakewell",
      "category": "Basis Trading",
      "chains": [
        "Arbitrum",
        "Ethereum",
        "Aleo"
      ],
      "tvl_usd": 28230939,
      "change_7d": 3.2554,
      "listed_at": "2026-10-02",
      "age_days": 43,
      "has_token": false,
      "implied_value_usd": 10052173,
      "value_mid_usd": 26248979,
      "value_low_usd": 1909147,
      "value_high_usd": 52927392,
      "odds": 0.383,
      "rank_score": 10052173,
      "likelihood": 0.383,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 29,
      "rank_p75": 87,
      "farm_steps": [
        "Open Drakewell on Arbitrum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Drakewell is growing (+3.3% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.12 of gas on Arbitrum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Drakewell is listed 43 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Drakewell records no token, holds $28.2M TVL on Arbitrum, is growing (+3.3% in 7 days), and is listed 43 days ago (young) — the model values it at $26.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.24,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 35.61,
      "net_usd": 30.01,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 55,
      "slug": "arcus-perps",
      "name": "Arcus Perps",
      "category": "Derivatives",
      "chains": [
        "Robinhood Chain"
      ],
      "tvl_usd": 60151458,
      "change_7d": -5.8219,
      "listed_at": "2026-07-10",
      "age_days": 127,
      "has_token": false,
      "implied_value_usd": 9869766,
      "value_mid_usd": 29741051,
      "value_low_usd": 1874504,
      "value_high_usd": 51966969,
      "odds": 0.332,
      "rank_score": 9869766,
      "likelihood": 0.332,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 43,
      "rank_p75": 74,
      "farm_steps": [
        "Verify first: Arcus Perps records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Arcus Perps on Robinhood Chain and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.50 of gas on Robinhood Chain. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.50 of gas on Robinhood Chain. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Arcus Perps is cooling (-5.8% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.50 of gas on Robinhood Chain per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Arcus Perps is listed 127 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Arcus Perps records no token, holds $60.2M TVL on Robinhood Chain, is cooling (-5.8% in 7 days), and is listed 127 days ago (young) — the model values it at $29.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.14 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.14,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 16.41,
      "net_usd": 8.91,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 56,
      "slug": "solv-strategies",
      "name": "Solv Strategies",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Binance",
        "Avalanche",
        "Ethereum",
        "Berachain",
        "BOB"
      ],
      "tvl_usd": 56603770,
      "change_7d": -5.0448,
      "listed_at": "2025-05-06",
      "age_days": 557,
      "has_token": false,
      "implied_value_usd": 9474283,
      "value_mid_usd": 20088583,
      "value_low_usd": 1799392,
      "value_high_usd": 49884645,
      "odds": 0.472,
      "rank_score": 9474283,
      "likelihood": 0.472,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        }
      ],
      "flags": [
        "needs-check",
        "wide-band"
      ],
      "rank_p25": 52,
      "rank_p75": 66,
      "farm_steps": [
        "Verify first: Solv Strategies records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open Solv Strategies on Binance and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Solv Strategies is cooling (-5.0% in 7 days). Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Solv Strategies runs a second vault on Avalanche, split a smaller share there so both strategies count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Solv Strategies is listed 2025-05-06 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Solv Strategies records no token, holds $56.6M TVL on Binance, is cooling (-5.0% in 7 days), and is listed 2025-05-06 (established) — the model values it at $20.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.41 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.41,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 16.74,
      "net_usd": 10.74,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 57,
      "slug": "b14g",
      "name": "b14g",
      "category": "Restaking",
      "chains": [
        "Bitcoin",
        "CORE",
        "Babylon Genesis"
      ],
      "tvl_usd": 173941404,
      "change_7d": -28.5327,
      "listed_at": "2024-12-20",
      "age_days": 694,
      "has_token": false,
      "implied_value_usd": 8993375,
      "value_mid_usd": 33801972,
      "value_low_usd": 1708056,
      "value_high_usd": 47352538,
      "odds": 0.266,
      "rank_score": 8993375,
      "likelihood": 0.266,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        },
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 51,
      "rank_p75": 75,
      "farm_steps": [
        "Open b14g on Bitcoin and stake $100 in the native asset; check the unbonding period first — a stake you cannot exit for weeks is a commitment, not a trial. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Leave the stake for at least two weeks and claim rewards into the same wallet; b14g is cooling (-28.5% in 7 days), so compounding rewards show sustained use. Cost: about $$2.00 of gas on Bitcoin. Time: 30 minutes.",
        "Keep the staking receipt in the same wallet; restaking and staking programs usually snapshot the staking wallet. Cost: $0. Time: 15 minutes a week.",
        "If b14g supports a second chain (CORE), stake a smaller share there too. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; b14g is listed 2024-12-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "staking",
        "cost_range": "about $105–$130 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: stake, claim, re-check.",
        "risks": [
          "Unbonding delay locks the stake",
          "Slashing risk on the validator set"
        ],
        "why_this_protocol": "b14g records no token, holds $173.9M TVL on Bitcoin, is cooling (-28.5% in 7 days), and is listed 2024-12-20 (established) — the model values it at $33.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $4.62 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 4.62,
      "capital_usd": 100,
      "fees_usd": 15,
      "drop_usd": 5.17,
      "net_usd": -9.83,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 58,
      "slug": "marginfi-lending",
      "name": "marginfi Lending",
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 27713022,
      "change_7d": -11.9875,
      "listed_at": "2023-02-22",
      "age_days": 1361,
      "has_token": false,
      "implied_value_usd": 8966062,
      "value_mid_usd": 11199617,
      "value_low_usd": 1702869,
      "value_high_usd": 47208725,
      "odds": 0.801,
      "rank_score": 8966062,
      "likelihood": 0.801,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 42,
      "rank_p75": 81,
      "farm_steps": [
        "Open marginfi Lending on Solana and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; marginfi Lending is cooling (-12.0% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.02 of gas on Solana. Time: 15 minutes a week.",
        "If marginfi Lending supports a second chain (Solana), open a smaller supply position there too, so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; marginfi Lending is listed 2023-02-22 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "marginfi Lending records no token, holds $27.7M TVL on Solana, is cooling (-12.0% in 7 days), and is listed 2023-02-22 (established) — the model values it at $11.2M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 32.35,
      "net_usd": 27.25,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 59,
      "slug": "project-x",
      "name": "Project X",
      "category": "Dexs",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl_usd": 34354598,
      "change_7d": -2.4436,
      "listed_at": "2025-07-16",
      "age_days": 486,
      "has_token": false,
      "implied_value_usd": 8963810,
      "value_mid_usd": 16088908,
      "value_low_usd": 1702441,
      "value_high_usd": 47196869,
      "odds": 0.557,
      "rank_score": 8963810,
      "likelihood": 0.557,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 59,
      "rank_p75": 68,
      "farm_steps": [
        "Open Project X on Hyperliquid L1 and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Hyperliquid L1 and keep the LP receipt — it is the on-chain proof you used the product, and Project X is cooling (-2.4% in 7 days). Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Hyperliquid L1 gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on Hyperliquid L1 per week. Time: 15 minutes a week.",
        "If Project X runs on a second chain (Hyperliquid L1), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2025-07-16 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Project X records no token, holds $34.4M TVL on Hyperliquid L1, is cooling (-2.4% in 7 days), and is listed 2025-07-16 (established) — the model values it at $16.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 26.09,
      "net_usd": 18.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 60,
      "slug": "makina",
      "name": "Makina",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Base"
      ],
      "tvl_usd": 38711093,
      "change_7d": -0.066,
      "listed_at": "2025-11-05",
      "age_days": 374,
      "has_token": false,
      "implied_value_usd": 8896213,
      "value_mid_usd": 18234708,
      "value_low_usd": 1689603,
      "value_high_usd": 46840950,
      "odds": 0.488,
      "rank_score": 8896213,
      "likelihood": 0.488,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 62,
      "rank_p75": 67,
      "farm_steps": [
        "Open Makina on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Makina is cooling (-0.1% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Makina runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Makina is listed 2025-11-05 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Makina records no token, holds $38.7M TVL on Ethereum, is cooling (-0.1% in 7 days), and is listed 2025-11-05 (established) — the model values it at $18.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 22.98,
      "net_usd": -2.02,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 61,
      "slug": "mezo-earn",
      "name": "Mezo Earn",
      "category": "Governance Incentives",
      "chains": [
        "Mezo"
      ],
      "tvl_usd": 53638061,
      "change_7d": -12.2175,
      "listed_at": "2026-05-12",
      "age_days": 186,
      "has_token": false,
      "implied_value_usd": 8859970,
      "value_mid_usd": 25556385,
      "value_low_usd": 1682720,
      "value_high_usd": 46650125,
      "odds": 0.347,
      "rank_score": 8859970,
      "likelihood": 0.347,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 56,
      "rank_p75": 76,
      "farm_steps": [
        "Open Mezo Earn on Mezo and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on Mezo. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Mezo Earn is cooling (-12.2% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on Mezo per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Mezo Earn runs on a second chain (Mezo), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Mezo Earn is listed 186 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Mezo Earn records no token, holds $53.6M TVL on Mezo, is cooling (-12.2% in 7 days), and is listed 186 days ago (young) — the model values it at $25.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.5,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 16.52,
      "net_usd": 9.02,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 62,
      "slug": "keyrock",
      "name": "Keyrock",
      "category": "Risk Curators",
      "chains": [
        "Arc",
        "Ethereum"
      ],
      "tvl_usd": 83070632,
      "change_7d": -0.5971,
      "listed_at": "2026-09-02",
      "age_days": 73,
      "has_token": false,
      "implied_value_usd": 8683153,
      "value_mid_usd": 40129705,
      "value_low_usd": 1649138,
      "value_high_usd": 45719135,
      "odds": 0.216,
      "rank_score": 8683153,
      "likelihood": 0.216,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "yield-basis",
          "name": "Yield Basis",
          "multiple": 0.172,
          "tvl_usd": 81947316,
          "mcap_usd": 14132031
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 46,
      "rank_p75": 91,
      "farm_steps": [
        "Open Keyrock on Arc and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Arc. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Keyrock is cooling (-0.6% in 7 days). Cost: about $$0.50 of gas on Arc. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Keyrock runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Keyrock is listed 73 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Keyrock records no token, holds $83.1M TVL on Arc, is cooling (-0.6% in 7 days), and is listed 73 days ago (young) — the model values it at $40.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 10.45,
      "net_usd": 2.95,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 63,
      "slug": "vfat.io",
      "name": "vfat.io",
      "category": "Yield Aggregator",
      "chains": [
        "Base",
        "Ethereum",
        "Hyperliquid L1",
        "Robinhood Chain",
        "Arbitrum",
        "Monad",
        "Binance",
        "Optimism",
        "Avalanche",
        "Polygon",
        "Arc",
        "Unichain",
        "Ink",
        "Sonic",
        "Hemi",
        "Cronos",
        "Elysium Kinetiq",
        "Celo",
        "Linea",
        "Plasma",
        "Katana",
        "Berachain",
        "World Chain",
        "Mantle",
        "Peaq",
        "MegaETH",
        "Pulse",
        "Soneium",
        "Fraxtal",
        "Scroll",
        "Mode",
        "BOT Chain",
        "Tempo",
        "Telos",
        "Etherlink",
        "MetalL2",
        "ZetaChain",
        "Fantom",
        "Lisk"
      ],
      "tvl_usd": 28071625,
      "change_7d": -11.1034,
      "listed_at": "2024-05-14",
      "age_days": 914,
      "has_token": false,
      "implied_value_usd": 8667493,
      "value_mid_usd": 12429406,
      "value_low_usd": 1646163,
      "value_high_usd": 45636680,
      "odds": 0.697,
      "rank_score": 8667493,
      "likelihood": 0.697,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 48,
      "rank_p75": 77,
      "farm_steps": [
        "Open vfat.io on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. vfat.io is cooling (-11.1% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If vfat.io runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; vfat.io is listed 2024-05-14 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "vfat.io records no token, holds $28.1M TVL on Base, is cooling (-11.1% in 7 days), and is listed 2024-05-14 (established) — the model values it at $12.4M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 30.88,
      "net_usd": 25.28,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 64,
      "slug": "xrpl-dex",
      "name": "XRPL DEX",
      "category": "Dexs",
      "chains": [
        "Ripple"
      ],
      "tvl_usd": 27708356,
      "change_7d": -12.4626,
      "listed_at": "2024-07-25",
      "age_days": 842,
      "has_token": false,
      "implied_value_usd": 8591959,
      "value_mid_usd": 12597689,
      "value_low_usd": 1631818,
      "value_high_usd": 45238975,
      "odds": 0.682,
      "rank_score": 8591959,
      "likelihood": 0.682,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 50,
      "rank_p75": 76,
      "farm_steps": [
        "Open XRPL DEX on Ripple and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.03 of gas on Ripple. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Ripple and keep the LP receipt — it is the on-chain proof you used the product, and XRPL DEX is cooling (-12.5% in 7 days). Cost: about $$0.03 of gas on Ripple. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Ripple gas is about $$0.03 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.03 of gas on Ripple per week. Time: 15 minutes a week.",
        "If XRPL DEX runs on a second chain (Ripple), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.03 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2024-07-25 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "XRPL DEX records no token, holds $27.7M TVL on Ripple, is cooling (-12.5% in 7 days), and is listed 2024-07-25 (established) — the model values it at $12.6M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.58 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.58,
      "capital_usd": 50,
      "fees_usd": 5.15,
      "drop_usd": 31.01,
      "net_usd": 25.86,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 65,
      "slug": "native-credit-pool",
      "name": "Native Credit Pool",
      "category": "Lending",
      "chains": [
        "Morph",
        "Ethereum",
        "Binance",
        "Base",
        "Arbitrum",
        "Robinhood Chain",
        "X Layer"
      ],
      "tvl_usd": 19086720,
      "change_7d": -7.0851,
      "listed_at": "2024-05-23",
      "age_days": 905,
      "has_token": false,
      "implied_value_usd": 8477348,
      "value_mid_usd": 10228396,
      "value_low_usd": 1610050,
      "value_high_usd": 44635518,
      "odds": 0.829,
      "rank_score": 8477348,
      "likelihood": 0.829,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 51,
      "rank_p75": 80,
      "farm_steps": [
        "Open Native Credit Pool on Morph and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Morph. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Native Credit Pool is cooling (-7.1% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Morph. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Morph. Time: 15 minutes a week.",
        "If Native Credit Pool supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Native Credit Pool is listed 2024-05-23 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Native Credit Pool records no token, holds $19.1M TVL on Morph, is cooling (-7.1% in 7 days), and is listed 2024-05-23 (established) — the model values it at $10.2M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 44.41,
      "net_usd": 36.91,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 66,
      "slug": "apex-omni",
      "name": "Apex Omni",
      "category": "Derivatives",
      "chains": [
        "Arbitrum",
        "Ethereum",
        "Base",
        "Binance",
        "Mantle"
      ],
      "tvl_usd": 26834758,
      "change_7d": -1.262,
      "listed_at": "2024-06-27",
      "age_days": 870,
      "has_token": false,
      "implied_value_usd": 8474868,
      "value_mid_usd": 12293969,
      "value_low_usd": 1609579,
      "value_high_usd": 44622458,
      "odds": 0.689,
      "rank_score": 8474868,
      "likelihood": 0.689,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 52,
      "rank_p75": 79,
      "farm_steps": [
        "Open Apex Omni on Arbitrum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Apex Omni is cooling (-1.3% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.12 of gas on Arbitrum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Apex Omni is listed 2024-06-27 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Apex Omni records no token, holds $26.8M TVL on Arbitrum, is cooling (-1.3% in 7 days), and is listed 2024-06-27 (established) — the model values it at $12.3M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.24,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 31.58,
      "net_usd": 25.98,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 67,
      "slug": "bisonfi",
      "name": "BisonFi",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 20001683,
      "change_7d": -3.095,
      "listed_at": "2026-08-26",
      "age_days": 80,
      "has_token": false,
      "implied_value_usd": 8447515,
      "value_mid_usd": 18946397,
      "value_low_usd": 1604384,
      "value_high_usd": 44478437,
      "odds": 0.446,
      "rank_score": 8447515,
      "likelihood": 0.446,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 46,
      "rank_p75": 93,
      "farm_steps": [
        "Open BisonFi on Solana and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Solana and keep the LP receipt — it is the on-chain proof you used the product, and BisonFi is cooling (-3.1% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Solana gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "If BisonFi runs on a second chain (Solana), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 80 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "BisonFi records no token, holds $20.0M TVL on Solana, is cooling (-3.1% in 7 days), and is listed 80 days ago (young) — the model values it at $18.9M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 42.23,
      "net_usd": 37.13,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 68,
      "slug": "anemoy-capital",
      "name": "Anemoy Capital",
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Base",
        "Celo"
      ],
      "tvl_usd": 27927845,
      "change_7d": -72.7093,
      "listed_at": "2024-12-09",
      "age_days": 705,
      "has_token": false,
      "implied_value_usd": 8373201,
      "value_mid_usd": 13211241,
      "value_low_usd": 1590270,
      "value_high_usd": 44087151,
      "odds": 0.634,
      "rank_score": 8373201,
      "likelihood": 0.634,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 58,
      "rank_p75": 76,
      "farm_steps": [
        "Open Anemoy Capital on Ethereum and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Anemoy Capital is cooling (-72.7% in 7 days), so a holding that earns shows real use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Anemoy Capital lists a second product on Base, consider a smaller second holding so both products count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Anemoy Capital is listed 2024-12-09 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Anemoy Capital records no token, holds $27.9M TVL on Ethereum, is cooling (-72.7% in 7 days), and is listed 2024-12-09 (established) — the model values it at $13.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 29.98,
      "net_usd": 4.98,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 69,
      "slug": "d2-finance",
      "name": "D2 Finance",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Hyperliquid L1",
        "Arbitrum",
        "Base",
        "Ethereum",
        "Robinhood Chain",
        "Berachain",
        "Optimism"
      ],
      "tvl_usd": 22590871,
      "change_7d": -3.939,
      "listed_at": "2024-07-05",
      "age_days": 862,
      "has_token": false,
      "implied_value_usd": 8264036,
      "value_mid_usd": 11283209,
      "value_low_usd": 1569537,
      "value_high_usd": 43512371,
      "odds": 0.732,
      "rank_score": 8264036,
      "likelihood": 0.732,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 55,
      "rank_p75": 84,
      "farm_steps": [
        "Open D2 Finance on Hyperliquid L1 and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. D2 Finance is cooling (-3.9% in 7 days). Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If D2 Finance runs a second vault on Arbitrum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; D2 Finance is listed 2024-07-05 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "D2 Finance records no token, holds $22.6M TVL on Hyperliquid L1, is cooling (-3.9% in 7 days), and is listed 2024-07-05 (established) — the model values it at $11.3M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 36.58,
      "net_usd": 29.08,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 70,
      "slug": "gami-labs",
      "name": "Gami Labs",
      "category": "Risk Curators",
      "chains": [
        "Stellar",
        "Ethereum",
        "Base",
        "Flare",
        "Avalanche",
        "Robinhood Chain",
        "Hemi"
      ],
      "tvl_usd": 63109489,
      "change_7d": 9.0271,
      "listed_at": "2026-05-29",
      "age_days": 169,
      "has_token": false,
      "implied_value_usd": 8195893,
      "value_mid_usd": 28430204,
      "value_low_usd": 1556595,
      "value_high_usd": 43153581,
      "odds": 0.288,
      "rank_score": 8195893,
      "likelihood": 0.288,
      "ease": 5,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 60,
      "rank_p75": 81,
      "farm_steps": [
        "Open Gami Labs on Stellar and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Gami Labs is growing fast (+9.0% in 7 days). Cost: about $$0.02 of gas on Stellar. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Gami Labs runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Gami Labs is listed 169 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Gami Labs records no token, holds $63.1M TVL on Stellar, is growing fast (+9.0% in 7 days), and is listed 169 days ago (young) — the model values it at $28.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 12.99,
      "net_usd": 7.89,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 71,
      "slug": "swan-dao",
      "name": "Swan DAO",
      "category": "CDP",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 6142072,
      "listed_at": "2026-11-12",
      "age_days": 2,
      "has_token": false,
      "implied_value_usd": 8019625,
      "value_mid_usd": 23253035,
      "value_low_usd": 1523118,
      "value_high_usd": 42225481,
      "odds": 0.345,
      "rank_score": 8019625,
      "likelihood": 0.345,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 16,
      "rank_p75": 164,
      "farm_steps": [
        "Open Swan DAO on Ethereum and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Swan DAO is 7-day growth not recorded, so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If Swan DAO supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Swan DAO is listed 2 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Swan DAO records no token, holds $6.1M TVL on Ethereum, is 7-day growth not recorded, and is listed 2 days ago (young) — the model values it at $23.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 130.57,
      "net_usd": 105.57,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 72,
      "slug": "3f",
      "name": "3F",
      "category": "Leveraged Farming",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 40368186,
      "change_7d": -0.0399,
      "listed_at": "2026-05-25",
      "age_days": 173,
      "has_token": false,
      "implied_value_usd": 7980414,
      "value_mid_usd": 22492643,
      "value_low_usd": 1515671,
      "value_high_usd": 42019023,
      "odds": 0.355,
      "rank_score": 7980414,
      "likelihood": 0.355,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 63,
      "rank_p75": 84,
      "farm_steps": [
        "Open 3F on Ethereum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — 3F is cooling (-0.0% in 7 days), and steady weekly volume reads as real usage. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; 3F is listed 173 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "3F records no token, holds $40.4M TVL on Ethereum, is cooling (-0.0% in 7 days), and is listed 173 days ago (young) — the model values it at $22.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 10,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 19.77,
      "net_usd": -5.23,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 73,
      "slug": "re7-labs",
      "name": "Re7 Labs",
      "category": "Risk Curators",
      "chains": [
        "World Chain",
        "Ethereum",
        "Starknet",
        "Avalanche",
        "Optimism",
        "Base",
        "Plume Mainnet",
        "Linea",
        "Binance",
        "Sonic",
        "Unichain",
        "TAC",
        "BOB",
        "Berachain",
        "Arc",
        "Polygon",
        "Plasma"
      ],
      "tvl_usd": 46889655,
      "change_7d": -13.9104,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 7846896,
      "value_mid_usd": 18358278,
      "value_low_usd": 1490313,
      "value_high_usd": 41316018,
      "odds": 0.427,
      "rank_score": 7846896,
      "likelihood": 0.427,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 68,
      "rank_p75": 80,
      "farm_steps": [
        "Open Re7 Labs on World Chain and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on World Chain. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Re7 Labs is cooling (-13.9% in 7 days). Cost: about $$0.12 of gas on World Chain. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Re7 Labs runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Re7 Labs is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Re7 Labs records no token, holds $46.9M TVL on World Chain, is cooling (-13.9% in 7 days), and is listed 2025-05-20 (established) — the model values it at $18.4M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 16.73,
      "net_usd": 11.13,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 74,
      "slug": "reti-pooling",
      "name": "Reti Pooling",
      "category": "Staking Pool",
      "chains": [
        "Algorand"
      ],
      "tvl_usd": 65254391,
      "change_7d": -10.6865,
      "listed_at": "2025-01-24",
      "age_days": 659,
      "has_token": false,
      "implied_value_usd": 7809833,
      "value_mid_usd": 20732498,
      "value_low_usd": 1483273,
      "value_high_usd": 41120868,
      "odds": 0.377,
      "rank_score": 7809833,
      "likelihood": 0.377,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "usual-usd0",
          "name": "Usual USD0",
          "multiple": 0.275,
          "tvl_usd": 79306636,
          "mcap_usd": 21791881
        },
        {
          "slug": "enzyme-finance",
          "name": "Enzyme Finance",
          "multiple": 0.051,
          "tvl_usd": 79509819,
          "mcap_usd": 4089825
        },
        {
          "slug": "fx-protocol",
          "name": "fx Protocol",
          "multiple": 0.032,
          "tvl_usd": 79817906,
          "mcap_usd": 2523453
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 65,
      "rank_p75": 85,
      "farm_steps": [
        "Open Reti Pooling on Algorand and stake $50 in the native asset; check the unbonding period first — a stake you cannot exit for weeks is a commitment, not a trial. Cost: about $$0.50 of gas on Algorand. Time: 1 hour.",
        "Leave the stake for at least two weeks and claim rewards into the same wallet; Reti Pooling is cooling (-10.7% in 7 days), so compounding rewards show sustained use. Cost: about $$0.50 of gas on Algorand. Time: 30 minutes.",
        "Keep the staking receipt in the same wallet; restaking and staking programs usually snapshot the staking wallet. Cost: $0. Time: 15 minutes a week.",
        "If Reti Pooling supports a second chain (Algorand), stake a smaller share there too. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Reti Pooling is listed 2025-01-24 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "staking",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: stake, claim, re-check.",
        "risks": [
          "Unbonding delay locks the stake",
          "Slashing risk on the validator set"
        ],
        "why_this_protocol": "Reti Pooling records no token, holds $65.3M TVL on Algorand, is cooling (-10.7% in 7 days), and is listed 2025-01-24 (established) — the model values it at $20.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 11.97,
      "net_usd": 4.47,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 75,
      "slug": "set-protocol",
      "name": "Set Protocol",
      "category": "Indexes",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 10110428,
      "change_7d": -12.6978,
      "has_token": false,
      "implied_value_usd": 7751875,
      "value_mid_usd": 10982248,
      "value_low_usd": 1472266,
      "value_high_usd": 40815704,
      "odds": 0.706,
      "rank_score": 7751875,
      "likelihood": 0.706,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 43,
      "rank_p75": 96,
      "farm_steps": [
        "Open Set Protocol on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Set Protocol is cooling (-12.7% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Set Protocol runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Set Protocol is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Set Protocol records no token, holds $10.1M TVL on Ethereum, is cooling (-12.7% in 7 days), and is age not recorded — the model values it at $11.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 76.67,
      "net_usd": 51.67,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 76,
      "slug": "mystic-finance-lending",
      "name": "Mystic Finance Lending",
      "category": "Lending",
      "chains": [
        "Flare",
        "Citrea",
        "Plume Mainnet"
      ],
      "tvl_usd": 30236632,
      "change_7d": -4.6056,
      "listed_at": "2025-04-09",
      "age_days": 584,
      "has_token": false,
      "implied_value_usd": 7678519,
      "value_mid_usd": 14408664,
      "value_low_usd": 1458334,
      "value_high_usd": 40429468,
      "odds": 0.533,
      "rank_score": 7678519,
      "likelihood": 0.533,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 69,
      "rank_p75": 84,
      "farm_steps": [
        "Open Mystic Finance Lending on Flare and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Flare. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Mystic Finance Lending is cooling (-4.6% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Flare. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Flare. Time: 15 minutes a week.",
        "If Mystic Finance Lending supports a second chain (Citrea), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Mystic Finance Lending is listed 2025-04-09 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Mystic Finance Lending records no token, holds $30.2M TVL on Flare, is cooling (-4.6% in 7 days), and is listed 2025-04-09 (established) — the model values it at $14.4M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 25.39,
      "net_usd": 17.89,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 77,
      "slug": "hyperithm",
      "name": "Hyperithm",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Arbitrum",
        "Plasma",
        "Solana",
        "Hyperliquid L1",
        "Katana",
        "Stable",
        "XRPL EVM",
        "Binance"
      ],
      "tvl_usd": 221638535,
      "change_7d": -4.375,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 7667029,
      "value_mid_usd": 40633059,
      "value_low_usd": 1456152,
      "value_high_usd": 40368968,
      "odds": 0.189,
      "rank_score": 7667029,
      "likelihood": 0.189,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "starknet-bridge",
          "name": "Starknet Bridge",
          "multiple": 1.344,
          "tvl_usd": 213051107,
          "mcap_usd": 286418424
        },
        {
          "slug": "solstice",
          "name": "Solstice",
          "multiple": 0.044,
          "tvl_usd": 201014549,
          "mcap_usd": 8870078
        },
        {
          "slug": "cap",
          "name": "cap",
          "multiple": 1.043,
          "tvl_usd": 159772077,
          "mcap_usd": 166714858
        },
        {
          "slug": "usd-ai",
          "name": "USD AI",
          "multiple": 0.403,
          "tvl_usd": 157258085,
          "mcap_usd": 63408224
        },
        {
          "slug": "stader",
          "name": "Stader",
          "multiple": 0.048,
          "tvl_usd": 154377360,
          "mcap_usd": 7359993
        },
        {
          "slug": "merlins-seal",
          "name": "Merlins Seal",
          "multiple": 0.125,
          "tvl_usd": 350240199,
          "mcap_usd": 43782431
        },
        {
          "slug": "pinksale",
          "name": "PinkSale",
          "multiple": 0.131,
          "tvl_usd": 138597079,
          "mcap_usd": 18098374
        },
        {
          "slug": "huma",
          "name": "Huma",
          "multiple": 0.036,
          "tvl_usd": 369103931,
          "mcap_usd": 13257716
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 68,
      "rank_p75": 88,
      "farm_steps": [
        "Open Hyperithm on Monad and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Hyperithm is cooling (-4.4% in 7 days). Cost: about $$0.50 of gas on Monad. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Hyperithm runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Hyperithm is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $101–$115 all-in ($100 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Hyperithm records no token, holds $221.6M TVL on Monad, is cooling (-4.4% in 7 days), and is listed 2025-05-20 (established) — the model values it at $40.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 100,
      "fees_usd": 7.5,
      "drop_usd": 3.46,
      "net_usd": -4.04,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 78,
      "slug": "abstract",
      "name": "Abstract",
      "category": "Chain",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 9383801,
      "change_7d": -16.0928,
      "has_token": false,
      "implied_value_usd": 7533021,
      "value_mid_usd": 10571171,
      "value_low_usd": 1430700,
      "value_high_usd": 39663380,
      "odds": 0.713,
      "rank_score": 7533021,
      "likelihood": 0.713,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 46,
      "rank_p75": 101,
      "farm_steps": [
        "Open Abstract on Ethereum and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Abstract is cooling (-16.1% in 7 days), and steady weekly use reads as a real user. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Abstract runs on a second chain (Ethereum), repeat the main action there with a smaller share so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Abstract is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Abstract records no token, holds $9.4M TVL on Ethereum, is cooling (-16.1% in 7 days), and is age not recorded — the model values it at $10.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $8.33 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 8.33,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 80.28,
      "net_usd": 55.28,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 79,
      "slug": "firelight",
      "name": "Firelight",
      "category": "Insurance",
      "chains": [
        "Flare"
      ],
      "tvl_usd": 51272081,
      "change_7d": -14.4069,
      "listed_at": "2025-12-09",
      "age_days": 340,
      "has_token": false,
      "implied_value_usd": 7508241,
      "value_mid_usd": 21550371,
      "value_low_usd": 1425994,
      "value_high_usd": 39532905,
      "odds": 0.348,
      "rank_score": 7508241,
      "likelihood": 0.348,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 76,
      "rank_p75": 80,
      "farm_steps": [
        "Open Firelight on Flare and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on Flare. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Firelight is cooling (-14.4% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on Flare per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Firelight runs on a second chain (Flare), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Firelight is listed 340 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Firelight records no token, holds $51.3M TVL on Flare, is cooling (-14.4% in 7 days), and is listed 340 days ago (young) — the model values it at $21.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.5,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 14.64,
      "net_usd": 7.14,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 80,
      "slug": "zoo-finance",
      "name": "Zoo Finance",
      "category": "Yield",
      "chains": [
        "Binance",
        "Story",
        "Sei",
        "Arbitrum",
        "Base",
        "Berachain"
      ],
      "tvl_usd": 24557589,
      "change_7d": -13.1939,
      "listed_at": "2025-02-10",
      "age_days": 642,
      "has_token": false,
      "implied_value_usd": 7451943,
      "value_mid_usd": 12657150,
      "value_low_usd": 1415302,
      "value_high_usd": 39236484,
      "odds": 0.589,
      "rank_score": 7451943,
      "likelihood": 0.589,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 71,
      "rank_p75": 89,
      "farm_steps": [
        "Open Zoo Finance on Binance and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Zoo Finance is cooling (-13.2% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Zoo Finance runs on a second chain (Story), split a smaller share there so both deployments count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Zoo Finance is listed 2025-02-10 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Zoo Finance records no token, holds $24.6M TVL on Binance, is cooling (-13.2% in 7 days), and is listed 2025-02-10 (established) — the model values it at $12.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 30.34,
      "net_usd": 24.34,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 81,
      "slug": "azverse-perps",
      "name": "AZverse Perps",
      "category": "Derivatives",
      "chains": [
        "Arbitrum",
        "Binance",
        "Ethereum",
        "Bitcoin",
        "Berachain"
      ],
      "tvl_usd": 51982966,
      "change_7d": 0.1443,
      "listed_at": "2026-07-31",
      "age_days": 106,
      "has_token": false,
      "implied_value_usd": 7445526,
      "value_mid_usd": 28842399,
      "value_low_usd": 1414083,
      "value_high_usd": 39202695,
      "odds": 0.258,
      "rank_score": 7445526,
      "likelihood": 0.258,
      "ease": 3,
      "confidence": "needs-check",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        }
      ],
      "flags": [
        "needs-check",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 62,
      "rank_p75": 98,
      "farm_steps": [
        "Verify first: AZverse Perps records no token in the snapshot, but the house left it out of the watchlist — check its docs and contracts for a parent protocol or a wrapped/staked product before you spend anything. Cost: $0. Time: 1 hour.",
        "Open AZverse Perps on Arbitrum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — AZverse Perps is growing (+0.1% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.12 of gas on Arbitrum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; AZverse Perps is listed 106 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "AZverse Perps records no token, holds $52.0M TVL on Arbitrum, is growing (+0.1% in 7 days), and is listed 106 days ago (young) — the model values it at $28.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.60 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.6,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 14.32,
      "net_usd": 8.72,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 82,
      "slug": "armitage-by-wintermute",
      "name": "Armitage by Wintermute",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 103480212,
      "change_7d": 5.7711,
      "listed_at": "2026-05-20",
      "age_days": 178,
      "has_token": false,
      "implied_value_usd": 7365024,
      "value_mid_usd": 36152256,
      "value_low_usd": 1398794,
      "value_high_usd": 38778832,
      "odds": 0.204,
      "rank_score": 7365024,
      "likelihood": 0.204,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "railgun",
          "name": "Railgun",
          "multiple": 0.969,
          "tvl_usd": 107702928,
          "mcap_usd": 104378062
        },
        {
          "slug": "benqi-lending",
          "name": "Benqi Lending",
          "multiple": 0.129,
          "tvl_usd": 95008001,
          "mcap_usd": 12244356
        },
        {
          "slug": "mantle-bridge",
          "name": "Mantle Bridge",
          "multiple": 14.547,
          "tvl_usd": 91611319,
          "mcap_usd": 1332654362
        },
        {
          "slug": "aave-v2",
          "name": "Aave V2",
          "multiple": 18.956,
          "tvl_usd": 90919562,
          "mcap_usd": 1723499485
        },
        {
          "slug": "zama",
          "name": "Zama",
          "multiple": 1.635,
          "tvl_usd": 90279448,
          "mcap_usd": 147586329
        },
        {
          "slug": "beefy",
          "name": "Beefy",
          "multiple": 0.05,
          "tvl_usd": 88242646,
          "mcap_usd": 4446468
        },
        {
          "slug": "renzo",
          "name": "Renzo",
          "multiple": 0.345,
          "tvl_usd": 85927581,
          "mcap_usd": 29651025
        },
        {
          "slug": "dolomite",
          "name": "Dolomite",
          "multiple": 0.082,
          "tvl_usd": 128252575,
          "mcap_usd": 10516958
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 70,
      "rank_p75": 90,
      "farm_steps": [
        "Open Armitage by Wintermute on Ethereum and deposit $100 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Armitage by Wintermute is growing fast (+5.8% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Armitage by Wintermute runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Armitage by Wintermute is listed 178 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $110–$145 all-in ($100 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Armitage by Wintermute records no token, holds $103.5M TVL on Ethereum, is growing fast (+5.8% in 7 days), and is listed 178 days ago (young) — the model values it at $36.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 100,
      "fees_usd": 25,
      "drop_usd": 7.12,
      "net_usd": -17.88,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 83,
      "slug": "kava-mint",
      "name": "Kava Mint",
      "category": "CDP",
      "chains": [
        "Kava"
      ],
      "tvl_usd": 10497149,
      "change_7d": -8.1034,
      "has_token": false,
      "implied_value_usd": 7328873,
      "value_mid_usd": 11195147,
      "value_low_usd": 1391928,
      "value_high_usd": 38588485,
      "odds": 0.655,
      "rank_score": 7328873,
      "likelihood": 0.655,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 49,
      "rank_p75": 105,
      "farm_steps": [
        "Open Kava Mint on Kava and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.20 of gas on Kava. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Kava Mint is cooling (-8.1% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.20 of gas on Kava. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.20 of gas on Kava. Time: 15 minutes a week.",
        "If Kava Mint supports a second chain (Kava), open a smaller supply position there too, so both deployments count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Kava Mint is age not recorded, so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Kava Mint records no token, holds $10.5M TVL on Kava, is cooling (-8.1% in 7 days), and is age not recorded — the model values it at $11.2M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 69.82,
      "net_usd": 63.82,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 84,
      "slug": "steer-protocol",
      "name": "Steer Protocol",
      "category": "Liquidity Manager",
      "chains": [
        "Binance",
        "Katana",
        "Base",
        "Flare",
        "Ethereum",
        "Bittensor EVM",
        "Polygon",
        "Manta",
        "Nibiru",
        "Robinhood Chain",
        "Avalanche",
        "Metis",
        "Mode",
        "Arbitrum",
        "Linea",
        "Hyperliquid L1",
        "Sonic",
        "Zircuit",
        "Sei",
        "Optimism",
        "Celo",
        "Scroll",
        "RSK",
        "Berachain",
        "X Layer",
        "Mantle",
        "Telos",
        "Fantom",
        "Filecoin",
        "Unichain",
        "ApeChain",
        "Taiko",
        "zkLink",
        "Evmos",
        "ThunderCore",
        "Kava",
        "Polygon zkEVM",
        "Astar",
        "Blast",
        "Moonbeam",
        "ZetaChain",
        "Hemi",
        "Saga",
        "Ronin",
        "Soneium"
      ],
      "tvl_usd": 13740727,
      "change_7d": -7.725,
      "listed_at": "2023-05-30",
      "age_days": 1264,
      "has_token": false,
      "implied_value_usd": 7155897,
      "value_mid_usd": 7965868,
      "value_low_usd": 1359075,
      "value_high_usd": 37677719,
      "odds": 0.898,
      "rank_score": 7155897,
      "likelihood": 0.898,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 63,
      "rank_p75": 96,
      "farm_steps": [
        "Open Steer Protocol on Binance and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Steer Protocol is cooling (-7.7% in 7 days). Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Steer Protocol runs a second vault on Katana, split a smaller share there so both strategies count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Steer Protocol is listed 2023-05-30 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Steer Protocol records no token, holds $13.7M TVL on Binance, is cooling (-7.7% in 7 days), and is listed 2023-05-30 (established) — the model values it at $8.0M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 52.08,
      "net_usd": 46.08,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 85,
      "slug": "yuzu-money",
      "name": "Yuzu Money",
      "category": "Yield",
      "chains": [
        "Plasma",
        "Monad",
        "Ethereum"
      ],
      "tvl_usd": 57346091,
      "change_7d": -9.0455,
      "listed_at": "2025-11-14",
      "age_days": 365,
      "has_token": false,
      "implied_value_usd": 7006421,
      "value_mid_usd": 22427766,
      "value_low_usd": 1330686,
      "value_high_usd": 36890688,
      "odds": 0.312,
      "rank_score": 7006421,
      "likelihood": 0.312,
      "ease": 3,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "hyperlane",
          "name": "Hyperlane",
          "multiple": 0.236,
          "tvl_usd": 65978518,
          "mcap_usd": 15570424
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 82,
      "rank_p75": 87,
      "farm_steps": [
        "Open Yuzu Money on Plasma and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.50 of gas on Plasma. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Yuzu Money is cooling (-9.0% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.50 of gas on Plasma. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Yuzu Money runs on a second chain (Monad), split a smaller share there so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Yuzu Money is listed 2025-11-14 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Yuzu Money records no token, holds $57.3M TVL on Plasma, is cooling (-9.0% in 7 days), and is listed 2025-11-14 (established) — the model values it at $22.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 12.22,
      "net_usd": 4.72,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 86,
      "slug": "noon",
      "name": "Noon",
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Sophon",
        "zkSync Era",
        "TAC"
      ],
      "tvl_usd": 38329220,
      "change_7d": 1.1384,
      "listed_at": "2025-02-03",
      "age_days": 649,
      "has_token": false,
      "implied_value_usd": 6829427,
      "value_mid_usd": 15851827,
      "value_low_usd": 1297071,
      "value_high_usd": 35958768,
      "odds": 0.431,
      "rank_score": 6829427,
      "likelihood": 0.431,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 77,
      "rank_p75": 93,
      "farm_steps": [
        "Open Noon on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Noon is growing (+1.1% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Noon runs on a second chain (Sophon), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Noon is listed 2025-02-03 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Noon records no token, holds $38.3M TVL on Ethereum, is growing (+1.1% in 7 days), and is listed 2025-02-03 (established) — the model values it at $15.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 17.82,
      "net_usd": -7.18,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 87,
      "slug": "fira",
      "name": "Fira",
      "category": "Lending",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 19999009,
      "change_7d": 11.6361,
      "listed_at": "2026-01-27",
      "age_days": 291,
      "has_token": false,
      "implied_value_usd": 6795392,
      "value_mid_usd": 13830714,
      "value_low_usd": 1290607,
      "value_high_usd": 35779563,
      "odds": 0.491,
      "rank_score": 6795392,
      "likelihood": 0.491,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 81,
      "rank_p75": 90,
      "farm_steps": [
        "Open Fira on Ethereum and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Fira is growing fast (+11.6% in 7 days), so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If Fira supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Fira is listed 291 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Fira records no token, holds $20.0M TVL on Ethereum, is growing fast (+11.6% in 7 days), and is listed 291 days ago (young) — the model values it at $13.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 33.98,
      "net_usd": 8.98,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 88,
      "slug": "origami-finance",
      "name": "Origami Finance",
      "category": "Leveraged Farming",
      "chains": [
        "Ethereum",
        "Plasma",
        "Berachain"
      ],
      "tvl_usd": 28834258,
      "change_7d": -27.5934,
      "listed_at": "2024-05-13",
      "age_days": 915,
      "has_token": false,
      "implied_value_usd": 6789406,
      "value_mid_usd": 12597622,
      "value_low_usd": 1289470,
      "value_high_usd": 35748045,
      "odds": 0.539,
      "rank_score": 6789406,
      "likelihood": 0.539,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 73,
      "rank_p75": 96,
      "farm_steps": [
        "Open Origami Finance on Ethereum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Origami Finance is cooling (-27.6% in 7 days), and steady weekly volume reads as real usage. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Origami Finance is listed 2024-05-13 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Origami Finance records no token, holds $28.8M TVL on Ethereum, is cooling (-27.6% in 7 days), and is listed 2024-05-13 (established) — the model values it at $12.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 10,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 23.55,
      "net_usd": -1.45,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 89,
      "slug": "agni-finance",
      "name": "Agni Finance",
      "category": "Dexs",
      "chains": [
        "Mantle"
      ],
      "tvl_usd": 15126696,
      "change_7d": -4.0995,
      "listed_at": "2023-07-21",
      "age_days": 1212,
      "has_token": false,
      "implied_value_usd": 6775554,
      "value_mid_usd": 8453837,
      "value_low_usd": 1286839,
      "value_high_usd": 35675111,
      "odds": 0.801,
      "rank_score": 6775554,
      "likelihood": 0.801,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 68,
      "rank_p75": 103,
      "farm_steps": [
        "Open Agni Finance on Mantle and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.20 of gas on Mantle. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Mantle and keep the LP receipt — it is the on-chain proof you used the product, and Agni Finance is cooling (-4.1% in 7 days). Cost: about $$0.20 of gas on Mantle. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Mantle gas is about $$0.20 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.20 of gas on Mantle per week. Time: 15 minutes a week.",
        "If Agni Finance runs on a second chain (Mantle), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2023-07-21 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Agni Finance records no token, holds $15.1M TVL on Mantle, is cooling (-4.1% in 7 days), and is listed 2023-07-21 (established) — the model values it at $8.5M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 44.79,
      "net_usd": 38.79,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 90,
      "slug": "aegis-yusd",
      "name": "Aegis YUSD",
      "category": "Basis Trading",
      "chains": [
        "Ethereum",
        "Binance"
      ],
      "tvl_usd": 34465848,
      "change_7d": 0.0465,
      "listed_at": "2025-04-10",
      "age_days": 583,
      "has_token": false,
      "implied_value_usd": 6427366,
      "value_mid_usd": 15413035,
      "value_low_usd": 1220710,
      "value_high_usd": 33841807,
      "odds": 0.417,
      "rank_score": 6427366,
      "likelihood": 0.417,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 82,
      "rank_p75": 97,
      "farm_steps": [
        "Open Aegis YUSD on Ethereum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Aegis YUSD is growing (+0.0% in 7 days), and steady weekly volume reads as real usage. Cost: about $$4.00 of gas on Ethereum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Aegis YUSD is listed 2025-04-10 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Aegis YUSD records no token, holds $34.5M TVL on Ethereum, is growing (+0.0% in 7 days), and is listed 2025-04-10 (established) — the model values it at $15.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 10,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 18.65,
      "net_usd": -6.35,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 91,
      "slug": "shift-defi",
      "name": "Shift DeFi",
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 47599147,
      "change_7d": 4448.4747,
      "listed_at": "2026-09-30",
      "age_days": 45,
      "has_token": false,
      "implied_value_usd": 6385418,
      "value_mid_usd": 33917455,
      "value_low_usd": 1212743,
      "value_high_usd": 33620944,
      "odds": 0.188,
      "rank_score": 6385418,
      "likelihood": 0.188,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 63,
      "rank_p75": 131,
      "farm_steps": [
        "Open Shift DeFi on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Shift DeFi is growing fast (+4448.5% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Shift DeFi runs on a second chain (Ethereum), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Shift DeFi is listed 45 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Shift DeFi records no token, holds $47.6M TVL on Ethereum, is growing fast (+4448.5% in 7 days), and is listed 45 days ago (young) — the model values it at $33.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 13.41,
      "net_usd": -11.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 92,
      "slug": "tempo-stablecoin-dex",
      "name": "Tempo Stablecoin Dex",
      "category": "Dexs",
      "chains": [
        "Tempo"
      ],
      "tvl_usd": 17043713,
      "change_7d": 1.7778,
      "listed_at": "2026-04-02",
      "age_days": 226,
      "has_token": false,
      "implied_value_usd": 6282748,
      "value_mid_usd": 13556807,
      "value_low_usd": 1193243,
      "value_high_usd": 33080354,
      "odds": 0.463,
      "rank_score": 6282748,
      "likelihood": 0.463,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 85,
      "rank_p75": 101,
      "farm_steps": [
        "Open Tempo Stablecoin Dex on Tempo and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on Tempo. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Tempo and keep the LP receipt — it is the on-chain proof you used the product, and Tempo Stablecoin Dex is growing (+1.8% in 7 days). Cost: about $$0.50 of gas on Tempo. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Tempo gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on Tempo per week. Time: 15 minutes a week.",
        "If Tempo Stablecoin Dex runs on a second chain (Tempo), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 226 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Tempo Stablecoin Dex records no token, holds $17.0M TVL on Tempo, is growing (+1.8% in 7 days), and is listed 226 days ago (young) — the model values it at $13.6M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 36.86,
      "net_usd": 29.36,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 93,
      "slug": "tessera-v",
      "name": "Tessera V",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 11128196,
      "change_7d": -3.7732,
      "listed_at": "2026-08-29",
      "age_days": 77,
      "has_token": false,
      "implied_value_usd": 6212162,
      "value_mid_usd": 14167625,
      "value_low_usd": 1179838,
      "value_high_usd": 32708704,
      "odds": 0.438,
      "rank_score": 6212162,
      "likelihood": 0.438,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 69,
      "rank_p75": 124,
      "farm_steps": [
        "Open Tessera V on Solana and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Solana and keep the LP receipt — it is the on-chain proof you used the product, and Tessera V is cooling (-3.8% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Solana gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "If Tessera V runs on a second chain (Solana), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 77 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Tessera V records no token, holds $11.1M TVL on Solana, is cooling (-3.8% in 7 days), and is listed 77 days ago (young) — the model values it at $14.2M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 55.82,
      "net_usd": 50.72,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 94,
      "slug": "exponent-yield-exchange",
      "name": "Exponent Yield Exchange",
      "category": "Yield",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 45177163,
      "change_7d": -1.3185,
      "listed_at": "2025-02-03",
      "age_days": 649,
      "has_token": false,
      "implied_value_usd": 6162203,
      "value_mid_usd": 17242309,
      "value_low_usd": 1170349,
      "value_high_usd": 32445657,
      "odds": 0.357,
      "rank_score": 6162203,
      "likelihood": 0.357,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 83,
      "rank_p75": 104,
      "farm_steps": [
        "Open Exponent Yield Exchange on Solana and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Exponent Yield Exchange is cooling (-1.3% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Exponent Yield Exchange runs on a second chain (Solana), split a smaller share there so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Exponent Yield Exchange is listed 2025-02-03 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Exponent Yield Exchange records no token, holds $45.2M TVL on Solana, is cooling (-1.3% in 7 days), and is listed 2025-02-03 (established) — the model values it at $17.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 13.64,
      "net_usd": 8.54,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 95,
      "slug": "valantis-sthype-restaking",
      "name": "Valantis stHYPE Restaking",
      "category": "Restaking",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl_usd": 8193911,
      "change_7d": -1.3102,
      "listed_at": "2026-10-30",
      "age_days": 15,
      "has_token": false,
      "implied_value_usd": 5996335,
      "value_mid_usd": 17869669,
      "value_low_usd": 1138847,
      "value_high_usd": 31572315,
      "odds": 0.336,
      "rank_score": 5996335,
      "likelihood": 0.336,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 50,
      "rank_p75": 162,
      "farm_steps": [
        "Open Valantis stHYPE Restaking on Hyperliquid L1 and stake $50 in the native asset; check the unbonding period first — a stake you cannot exit for weeks is a commitment, not a trial. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Leave the stake for at least two weeks and claim rewards into the same wallet; Valantis stHYPE Restaking is cooling (-1.3% in 7 days), so compounding rewards show sustained use. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Keep the staking receipt in the same wallet; restaking and staking programs usually snapshot the staking wallet. Cost: $0. Time: 15 minutes a week.",
        "If Valantis stHYPE Restaking supports a second chain (Hyperliquid L1), stake a smaller share there too. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Valantis stHYPE Restaking is listed 15 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "staking",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: stake, claim, re-check.",
        "risks": [
          "Unbonding delay locks the stake",
          "Slashing risk on the validator set"
        ],
        "why_this_protocol": "Valantis stHYPE Restaking records no token, holds $8.2M TVL on Hyperliquid L1, is cooling (-1.3% in 7 days), and is listed 15 days ago (young) — the model values it at $17.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 73.18,
      "net_usd": 65.68,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 96,
      "slug": "flowdesk",
      "name": "Flowdesk",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 28044836,
      "change_7d": -27.6485,
      "listed_at": "2026-09-02",
      "age_days": 73,
      "has_token": false,
      "implied_value_usd": 5932165,
      "value_mid_usd": 23027203,
      "value_low_usd": 1126659,
      "value_high_usd": 31234442,
      "odds": 0.258,
      "rank_score": 5932165,
      "likelihood": 0.258,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 73,
      "rank_p75": 128,
      "farm_steps": [
        "Open Flowdesk on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Flowdesk is cooling (-27.6% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Flowdesk runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Flowdesk is listed 73 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Flowdesk records no token, holds $28.0M TVL on Ethereum, is cooling (-27.6% in 7 days), and is listed 73 days ago (young) — the model values it at $23.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 21.15,
      "net_usd": -3.85,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 97,
      "slug": "avant-aveth",
      "name": "Avant avETH",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 23890230,
      "change_7d": -12.9245,
      "listed_at": "2025-10-24",
      "age_days": 386,
      "has_token": false,
      "implied_value_usd": 5860911,
      "value_mid_usd": 14135856,
      "value_low_usd": 1113127,
      "value_high_usd": 30859269,
      "odds": 0.415,
      "rank_score": 5860911,
      "likelihood": 0.415,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 95,
      "rank_p75": 99,
      "farm_steps": [
        "Open Avant avETH on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Avant avETH is cooling (-12.9% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Avant avETH runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Avant avETH is listed 2025-10-24 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Avant avETH records no token, holds $23.9M TVL on Ethereum, is cooling (-12.9% in 7 days), and is listed 2025-10-24 (established) — the model values it at $14.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 24.53,
      "net_usd": -0.47,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 98,
      "slug": "tulipa-capital",
      "name": "Tulipa Capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Base",
        "Berachain",
        "Avalanche",
        "BOB",
        "Binance",
        "Monad",
        "TAC"
      ],
      "tvl_usd": 52404471,
      "change_7d": -9.3511,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 5830697,
      "value_mid_usd": 19432710,
      "value_low_usd": 1107388,
      "value_high_usd": 30700186,
      "odds": 0.3,
      "rank_score": 5830697,
      "likelihood": 0.3,
      "ease": 2,
      "confidence": "watchlist",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "treehouse-protocol",
          "name": "Treehouse Protocol",
          "multiple": 0.09,
          "tvl_usd": 52470276,
          "mcap_usd": 4710002
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        },
        {
          "slug": "b2-buzz",
          "name": "B2 Buzz",
          "multiple": 0.317,
          "tvl_usd": 53957600,
          "mcap_usd": 17089636
        },
        {
          "slug": "wise-token",
          "name": "Wise Token",
          "multiple": 0.169,
          "tvl_usd": 54446633,
          "mcap_usd": 9205988
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "thorchain-dex",
          "name": "THORChain DEX",
          "multiple": 3.182,
          "tvl_usd": 56421343,
          "mcap_usd": 179551766
        },
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "zerobase-cedefi",
          "name": "ZEROBASE CeDeFi",
          "multiple": 0.31,
          "tvl_usd": 60029438,
          "mcap_usd": 18611233
        }
      ],
      "flags": [
        "watchlist",
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 91,
      "rank_p75": 107,
      "farm_steps": [
        "Open Tulipa Capital on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Tulipa Capital is cooling (-9.4% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Tulipa Capital runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Tulipa Capital is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Tulipa Capital records no token, holds $52.4M TVL on Ethereum, is cooling (-9.4% in 7 days), and is listed 2025-05-20 (established) — the model values it at $19.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 11.13,
      "net_usd": -13.87,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 99,
      "slug": "fstswap",
      "name": "FstSwap",
      "category": "Dexs",
      "chains": [
        "Binance"
      ],
      "tvl_usd": 11751516,
      "change_7d": -7.0751,
      "listed_at": "2022-09-20",
      "age_days": 1516,
      "has_token": false,
      "implied_value_usd": 5797239,
      "value_mid_usd": 7032896,
      "value_low_usd": 1101034,
      "value_high_usd": 30524021,
      "odds": 0.824,
      "rank_score": 5797239,
      "likelihood": 0.824,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 76,
      "rank_p75": 127,
      "farm_steps": [
        "Open FstSwap on Binance and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Binance and keep the LP receipt — it is the on-chain proof you used the product, and FstSwap is cooling (-7.1% in 7 days). Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Binance gas is about $$0.20 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "If FstSwap runs on a second chain (Binance), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2022-09-20 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "FstSwap records no token, holds $11.8M TVL on Binance, is cooling (-7.1% in 7 days), and is listed 2022-09-20 (established) — the model values it at $7.0M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 49.33,
      "net_usd": 43.33,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 100,
      "slug": "manta-cedefi",
      "name": "Manta CeDeFi",
      "category": "Basis Trading",
      "chains": [
        "Manta"
      ],
      "tvl_usd": 26526263,
      "change_7d": -0.6679,
      "listed_at": "2024-05-23",
      "age_days": 905,
      "has_token": false,
      "implied_value_usd": 5769522,
      "value_mid_usd": 12103891,
      "value_low_usd": 1095770,
      "value_high_usd": 30378084,
      "odds": 0.477,
      "rank_score": 5769522,
      "likelihood": 0.477,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 84,
      "rank_p75": 114,
      "farm_steps": [
        "Open Manta CeDeFi on Manta and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.50 of gas on Manta. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.50 of gas on Manta. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Manta CeDeFi is cooling (-0.7% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.50 of gas on Manta per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Manta CeDeFi is listed 2024-05-23 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Manta CeDeFi records no token, holds $26.5M TVL on Manta, is cooling (-0.7% in 7 days), and is listed 2024-05-23 (established) — the model values it at $12.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 3,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 21.75,
      "net_usd": 14.25,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 101,
      "slug": "rocksolid-network",
      "name": "RockSolid Network",
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 18161180,
      "change_7d": -14.49,
      "listed_at": "2025-11-05",
      "age_days": 374,
      "has_token": false,
      "implied_value_usd": 5752744,
      "value_mid_usd": 12381415,
      "value_low_usd": 1092583,
      "value_high_usd": 30289745,
      "odds": 0.465,
      "rank_score": 5752744,
      "likelihood": 0.465,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 97,
      "rank_p75": 100,
      "farm_steps": [
        "Open RockSolid Network on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; RockSolid Network is cooling (-14.5% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If RockSolid Network runs on a second chain (Ethereum), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; RockSolid Network is listed 2025-11-05 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "RockSolid Network records no token, holds $18.2M TVL on Ethereum, is cooling (-14.5% in 7 days), and is listed 2025-11-05 (established) — the model values it at $12.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 31.68,
      "net_usd": 6.68,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 102,
      "slug": "felix-vaults",
      "name": "Felix Vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl_usd": 31906510,
      "change_7d": 5.3279,
      "listed_at": "2025-05-28",
      "age_days": 535,
      "has_token": false,
      "implied_value_usd": 5414156,
      "value_mid_usd": 15131697,
      "value_low_usd": 1028277,
      "value_high_usd": 28506987,
      "odds": 0.358,
      "rank_score": 5414156,
      "likelihood": 0.358,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 97,
      "rank_p75": 113,
      "farm_steps": [
        "Open Felix Vaults on Hyperliquid L1 and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Felix Vaults is growing fast (+5.3% in 7 days). Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Felix Vaults runs a second vault on Hyperliquid L1, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Felix Vaults is listed 2025-05-28 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Felix Vaults records no token, holds $31.9M TVL on Hyperliquid L1, is growing fast (+5.3% in 7 days), and is listed 2025-05-28 (established) — the model values it at $15.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 16.97,
      "net_usd": 9.47,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 103,
      "slug": "icarus-cl",
      "name": "Icarus CL",
      "category": "Dexs",
      "chains": [
        "RISE"
      ],
      "tvl_usd": 8023861,
      "change_7d": -0.0588,
      "listed_at": "2026-08-21",
      "age_days": 85,
      "has_token": false,
      "implied_value_usd": 5403162,
      "value_mid_usd": 11701365,
      "value_low_usd": 1026189,
      "value_high_usd": 28449102,
      "odds": 0.462,
      "rank_score": 5403162,
      "likelihood": 0.462,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 80,
      "rank_p75": 138,
      "farm_steps": [
        "Open Icarus CL on RISE and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on RISE. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on RISE and keep the LP receipt — it is the on-chain proof you used the product, and Icarus CL is cooling (-0.1% in 7 days). Cost: about $$0.50 of gas on RISE. Time: 30 minutes.",
        "Swap a small amount through the router once a week (RISE gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on RISE per week. Time: 15 minutes a week.",
        "If Icarus CL runs on a second chain (RISE), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 85 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Icarus CL records no token, holds $8.0M TVL on RISE, is cooling (-0.1% in 7 days), and is listed 85 days ago (young) — the model values it at $11.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 67.34,
      "net_usd": 59.84,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 104,
      "slug": "lulo",
      "name": "Lulo",
      "category": "Yield Aggregator",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 24457058,
      "change_7d": -4.7863,
      "listed_at": "2024-08-17",
      "age_days": 819,
      "has_token": false,
      "implied_value_usd": 5328177,
      "value_mid_usd": 11899033,
      "value_low_usd": 1011948,
      "value_high_usd": 28054283,
      "odds": 0.448,
      "rank_score": 5328177,
      "likelihood": 0.448,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 91,
      "rank_p75": 123,
      "farm_steps": [
        "Open Lulo on Solana and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Lulo is cooling (-4.8% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Lulo runs a second vault on Solana, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Lulo is listed 2024-08-17 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Lulo records no token, holds $24.5M TVL on Solana, is cooling (-4.8% in 7 days), and is listed 2024-08-17 (established) — the model values it at $11.9M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 21.79,
      "net_usd": 16.69,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 105,
      "slug": "decibel",
      "name": "Decibel",
      "category": "Derivatives",
      "chains": [
        "Aptos"
      ],
      "tvl_usd": 29253135,
      "change_7d": 0.2216,
      "listed_at": "2026-02-26",
      "age_days": 261,
      "has_token": false,
      "implied_value_usd": 5280384,
      "value_mid_usd": 17253625,
      "value_low_usd": 1002871,
      "value_high_usd": 27802640,
      "odds": 0.306,
      "rank_score": 5280384,
      "likelihood": 0.306,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 101,
      "rank_p75": 113,
      "farm_steps": [
        "Open Decibel on Aptos and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.02 of gas on Aptos. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.02 of gas on Aptos. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Decibel is growing (+0.2% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.02 of gas on Aptos per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Decibel is listed 261 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Decibel records no token, holds $29.3M TVL on Aptos, is growing (+0.2% in 7 days), and is listed 261 days ago (young) — the model values it at $17.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.04,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 18.05,
      "net_usd": 12.95,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 106,
      "slug": "bucket-cdp",
      "name": "Bucket CDP",
      "category": "CDP",
      "chains": [
        "Sui"
      ],
      "tvl_usd": 12689880,
      "change_7d": -8.7832,
      "listed_at": "2023-07-06",
      "age_days": 1227,
      "has_token": false,
      "implied_value_usd": 5172006,
      "value_mid_usd": 7704117,
      "value_low_usd": 982287,
      "value_high_usd": 27232001,
      "odds": 0.671,
      "rank_score": 5172006,
      "likelihood": 0.671,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 87,
      "rank_p75": 136,
      "farm_steps": [
        "Open Bucket CDP on Sui and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.02 of gas on Sui. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Bucket CDP is cooling (-8.8% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.02 of gas on Sui. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.02 of gas on Sui. Time: 15 minutes a week.",
        "If Bucket CDP supports a second chain (Sui), open a smaller supply position there too, so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Bucket CDP is listed 2023-07-06 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Bucket CDP records no token, holds $12.7M TVL on Sui, is cooling (-8.8% in 7 days), and is listed 2023-07-06 (established) — the model values it at $7.7M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 40.76,
      "net_usd": 35.66,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 107,
      "slug": "goose",
      "name": "Goose",
      "category": "CeDeFi",
      "chains": [
        "Binance",
        "Op_Bnb",
        "Arbitrum",
        "Ethereum"
      ],
      "tvl_usd": 12798539,
      "change_7d": 0.0103,
      "listed_at": "2024-11-14",
      "age_days": 730,
      "has_token": false,
      "implied_value_usd": 5117102,
      "value_mid_usd": 8788134,
      "value_low_usd": 971860,
      "value_high_usd": 26942915,
      "odds": 0.582,
      "rank_score": 5117102,
      "likelihood": 0.582,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 97,
      "rank_p75": 126,
      "farm_steps": [
        "Open Goose on Binance and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Goose is growing (+0.0% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Goose runs on a second chain (Op_Bnb), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Goose is listed 2024-11-14 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Goose records no token, holds $12.8M TVL on Binance, is growing (+0.0% in 7 days), and is listed 2024-11-14 (established) — the model values it at $8.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 39.98,
      "net_usd": 33.98,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 108,
      "slug": "templar-lending",
      "name": "Templar Lending",
      "category": "Lending",
      "chains": [
        "Stellar",
        "Ethereum",
        "Bitcoin",
        "Near",
        "Zcash",
        "Ripple",
        "Solana",
        "Flare",
        "Doge",
        "Cardano",
        "Litecoin"
      ],
      "tvl_usd": 27210513,
      "change_7d": -5.153,
      "listed_at": "2025-08-12",
      "age_days": 459,
      "has_token": false,
      "implied_value_usd": 5109968,
      "value_mid_usd": 14481570,
      "value_low_usd": 970505,
      "value_high_usd": 26905355,
      "odds": 0.353,
      "rank_score": 5109968,
      "likelihood": 0.353,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 105,
      "rank_p75": 117,
      "farm_steps": [
        "Open Templar Lending on Stellar and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Templar Lending is cooling (-5.2% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.02 of gas on Stellar. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.02 of gas on Stellar. Time: 15 minutes a week.",
        "If Templar Lending supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Templar Lending is listed 2025-08-12 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Templar Lending records no token, holds $27.2M TVL on Stellar, is cooling (-5.2% in 7 days), and is listed 2025-08-12 (established) — the model values it at $14.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 18.78,
      "net_usd": 13.68,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 109,
      "slug": "hylo-protocol",
      "name": "Hylo Protocol",
      "category": "Dual-Token Stablecoin",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 29173196,
      "change_7d": -15.3091,
      "listed_at": "2025-07-29",
      "age_days": 473,
      "has_token": false,
      "implied_value_usd": 5088361,
      "value_mid_usd": 14896780,
      "value_low_usd": 966401,
      "value_high_usd": 26791588,
      "odds": 0.342,
      "rank_score": 5088361,
      "likelihood": 0.342,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 104,
      "rank_p75": 119,
      "farm_steps": [
        "Open Hylo Protocol on Solana and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Hylo Protocol is cooling (-15.3% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Hylo Protocol runs on a second chain (Solana), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Hylo Protocol is listed 2025-07-29 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Hylo Protocol records no token, holds $29.2M TVL on Solana, is cooling (-15.3% in 7 days), and is listed 2025-07-29 (established) — the model values it at $14.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.70 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.7,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 17.44,
      "net_usd": 12.34,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 110,
      "slug": "ultrayield-vaults",
      "name": "UltraYield Vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 18404824,
      "change_7d": -10.6883,
      "listed_at": "2025-10-21",
      "age_days": 389,
      "has_token": false,
      "implied_value_usd": 4993768,
      "value_mid_usd": 12346704,
      "value_low_usd": 948436,
      "value_high_usd": 26293531,
      "odds": 0.404,
      "rank_score": 4993768,
      "likelihood": 0.404,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 111,
      "rank_p75": 114,
      "farm_steps": [
        "Open UltraYield Vaults on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. UltraYield Vaults is cooling (-10.7% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If UltraYield Vaults runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; UltraYield Vaults is listed 2025-10-21 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "UltraYield Vaults records no token, holds $18.4M TVL on Ethereum, is cooling (-10.7% in 7 days), and is listed 2025-10-21 (established) — the model values it at $12.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 27.13,
      "net_usd": 2.13,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 111,
      "slug": "stellar-dex",
      "name": "Stellar DEX",
      "category": "Dexs",
      "chains": [
        "Stellar"
      ],
      "tvl_usd": 13370320,
      "change_7d": -4.1027,
      "listed_at": "2025-06-04",
      "age_days": 528,
      "has_token": false,
      "implied_value_usd": 4977343,
      "value_mid_usd": 9729096,
      "value_low_usd": 945316,
      "value_high_usd": 26207046,
      "odds": 0.512,
      "rank_score": 4977343,
      "likelihood": 0.512,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 105,
      "rank_p75": 122,
      "farm_steps": [
        "Open Stellar DEX on Stellar and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Stellar and keep the LP receipt — it is the on-chain proof you used the product, and Stellar DEX is cooling (-4.1% in 7 days). Cost: about $$0.02 of gas on Stellar. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Stellar gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Stellar per week. Time: 15 minutes a week.",
        "If Stellar DEX runs on a second chain (Stellar), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2025-06-04 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Stellar DEX records no token, holds $13.4M TVL on Stellar, is cooling (-4.1% in 7 days), and is listed 2025-06-04 (established) — the model values it at $9.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 37.23,
      "net_usd": 32.13,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 112,
      "slug": "risex",
      "name": "RISEx",
      "category": "Derivatives",
      "chains": [
        "RISE"
      ],
      "tvl_usd": 21553525,
      "change_7d": -2.5101,
      "listed_at": "2026-05-06",
      "age_days": 192,
      "has_token": false,
      "implied_value_usd": 4926849,
      "value_mid_usd": 15907411,
      "value_low_usd": 935726,
      "value_high_usd": 25941181,
      "odds": 0.31,
      "rank_score": 4926849,
      "likelihood": 0.31,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 104,
      "rank_p75": 128,
      "farm_steps": [
        "Open RISEx on RISE and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.50 of gas on RISE. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.50 of gas on RISE. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — RISEx is cooling (-2.5% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.50 of gas on RISE per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; RISEx is listed 192 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "RISEx records no token, holds $21.6M TVL on RISE, is cooling (-2.5% in 7 days), and is listed 192 days ago (young) — the model values it at $15.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 3,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 22.86,
      "net_usd": 15.36,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 113,
      "slug": "vena-finance",
      "name": "Vena Finance",
      "category": "Lending",
      "chains": [
        "Fluent"
      ],
      "tvl_usd": 9223143,
      "change_7d": 0.3217,
      "listed_at": "2026-05-20",
      "age_days": 178,
      "has_token": false,
      "implied_value_usd": 4891431,
      "value_mid_usd": 10496929,
      "value_low_usd": 928999,
      "value_high_usd": 25754697,
      "odds": 0.466,
      "rank_score": 4891431,
      "likelihood": 0.466,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 101,
      "rank_p75": 131,
      "farm_steps": [
        "Open Vena Finance on Fluent and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Fluent. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Vena Finance is growing (+0.3% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Fluent. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Fluent. Time: 15 minutes a week.",
        "If Vena Finance supports a second chain (Fluent), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Vena Finance is listed 178 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Vena Finance records no token, holds $9.2M TVL on Fluent, is growing (+0.3% in 7 days), and is listed 178 days ago (young) — the model values it at $10.5M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 53.03,
      "net_usd": 45.53,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 114,
      "slug": "ultrayield-curator",
      "name": "UltraYield Curator",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Etherlink",
        "Base",
        "Monad",
        "Plasma",
        "Plume Mainnet",
        "TAC",
        "Linea",
        "Arbitrum",
        "Optimism"
      ],
      "tvl_usd": 40359035,
      "change_7d": -10.3636,
      "listed_at": "2025-10-24",
      "age_days": 386,
      "has_token": false,
      "implied_value_usd": 4884934,
      "value_mid_usd": 18484304,
      "value_low_usd": 927765,
      "value_high_usd": 25720488,
      "odds": 0.264,
      "rank_score": 4884934,
      "likelihood": 0.264,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "bitkan",
          "name": "BitKan",
          "multiple": 0.062,
          "tvl_usd": 37937448,
          "mcap_usd": 2351618
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 111,
      "rank_p75": 122,
      "farm_steps": [
        "Open UltraYield Curator on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. UltraYield Curator is cooling (-10.4% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If UltraYield Curator runs a second vault on Hyperliquid L1, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; UltraYield Curator is listed 2025-10-24 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "UltraYield Curator records no token, holds $40.4M TVL on Ethereum, is cooling (-10.4% in 7 days), and is listed 2025-10-24 (established) — the model values it at $18.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 12.1,
      "net_usd": -12.9,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 115,
      "slug": "agua",
      "name": "Agua",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Monad"
      ],
      "tvl_usd": 20194381,
      "change_7d": -4.984,
      "listed_at": "2026-08-03",
      "age_days": 103,
      "has_token": false,
      "implied_value_usd": 4822122,
      "value_mid_usd": 17906917,
      "value_low_usd": 915836,
      "value_high_usd": 25389770,
      "odds": 0.269,
      "rank_score": 4822122,
      "likelihood": 0.269,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 94,
      "rank_p75": 147,
      "farm_steps": [
        "Open Agua on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Agua is cooling (-5.0% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Agua runs a second vault on Monad, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Agua is listed 103 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Agua records no token, holds $20.2M TVL on Ethereum, is cooling (-5.0% in 7 days), and is listed 103 days ago (young) — the model values it at $17.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 23.88,
      "net_usd": -1.12,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 116,
      "slug": "strata-markets",
      "name": "Strata Markets",
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 14899908,
      "change_7d": -3.9707,
      "listed_at": "2025-10-16",
      "age_days": 394,
      "has_token": false,
      "implied_value_usd": 4776286,
      "value_mid_usd": 11047488,
      "value_low_usd": 907131,
      "value_high_usd": 25148430,
      "odds": 0.432,
      "rank_score": 4776286,
      "likelihood": 0.432,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 116,
      "rank_p75": 121,
      "farm_steps": [
        "Open Strata Markets on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Strata Markets is cooling (-4.0% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Strata Markets runs on a second chain (Ethereum), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Strata Markets is listed 2025-10-16 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Strata Markets records no token, holds $14.9M TVL on Ethereum, is cooling (-4.0% in 7 days), and is listed 2025-10-16 (established) — the model values it at $11.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 32.06,
      "net_usd": 7.06,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 117,
      "slug": "temple",
      "name": "Temple",
      "category": "Dexs",
      "chains": [
        "Canton"
      ],
      "tvl_usd": 6296885,
      "change_7d": -5.3161,
      "listed_at": "2026-08-11",
      "age_days": 95,
      "has_token": false,
      "implied_value_usd": 4745865,
      "value_mid_usd": 10061756,
      "value_low_usd": 901353,
      "value_high_usd": 24988253,
      "odds": 0.472,
      "rank_score": 4745865,
      "likelihood": 0.472,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 92,
      "rank_p75": 152,
      "farm_steps": [
        "Open Temple on Canton and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on Canton. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Canton and keep the LP receipt — it is the on-chain proof you used the product, and Temple is cooling (-5.3% in 7 days). Cost: about $$0.50 of gas on Canton. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Canton gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on Canton per week. Time: 15 minutes a week.",
        "If Temple runs on a second chain (Canton), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 95 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Temple records no token, holds $6.3M TVL on Canton, is cooling (-5.3% in 7 days), and is listed 95 days ago (young) — the model values it at $10.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 75.37,
      "net_usd": 67.87,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 118,
      "slug": "estate-protocol",
      "name": "Estate Protocol",
      "category": "RWA",
      "chains": [
        "Arbitrum"
      ],
      "tvl_usd": 13945568,
      "listed_at": "2024-10-09",
      "age_days": 766,
      "has_token": false,
      "implied_value_usd": 4713807,
      "value_mid_usd": 9074872,
      "value_low_usd": 895264,
      "value_high_usd": 24819461,
      "odds": 0.519,
      "rank_score": 4713807,
      "likelihood": 0.519,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 106,
      "rank_p75": 138,
      "farm_steps": [
        "Open Estate Protocol on Arbitrum and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Estate Protocol is 7-day growth not recorded, so a holding that earns shows real use. Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Estate Protocol lists a second product on Arbitrum, consider a smaller second holding so both products count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Estate Protocol is listed 2024-10-09 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Estate Protocol records no token, holds $13.9M TVL on Arbitrum, is 7-day growth not recorded, and is listed 2024-10-09 (established) — the model values it at $9.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 33.8,
      "net_usd": 28.2,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 119,
      "slug": "vesu",
      "name": "Vesu",
      "category": "Lending",
      "chains": [
        "Starknet"
      ],
      "tvl_usd": 8910633,
      "change_7d": -10.4678,
      "listed_at": "2024-07-12",
      "age_days": 855,
      "has_token": false,
      "implied_value_usd": 4686704,
      "value_mid_usd": 7024874,
      "value_low_usd": 890117,
      "value_high_usd": 24676753,
      "odds": 0.667,
      "rank_score": 4686704,
      "likelihood": 0.667,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 103,
      "rank_p75": 142,
      "farm_steps": [
        "Open Vesu on Starknet and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Starknet. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Vesu is cooling (-10.5% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Starknet. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Starknet. Time: 15 minutes a week.",
        "If Vesu supports a second chain (Starknet), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Vesu is listed 2024-07-12 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Vesu records no token, holds $8.9M TVL on Starknet, is cooling (-10.5% in 7 days), and is listed 2024-07-12 (established) — the model values it at $7.0M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 52.6,
      "net_usd": 45.1,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 120,
      "slug": "plasma-saving-vaults",
      "name": "Plasma Saving Vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Plasma"
      ],
      "tvl_usd": 31744697,
      "change_7d": 0.2368,
      "listed_at": "2025-09-26",
      "age_days": 414,
      "has_token": false,
      "implied_value_usd": 4637753,
      "value_mid_usd": 16070306,
      "value_low_usd": 880820,
      "value_high_usd": 24419015,
      "odds": 0.289,
      "rank_score": 4637753,
      "likelihood": 0.289,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "aquarius-stellar",
          "name": "Aquarius Stellar",
          "multiple": 0.293,
          "tvl_usd": 37172687,
          "mcap_usd": 10897579
        },
        {
          "slug": "sdai",
          "name": "sDAI",
          "multiple": 1.001,
          "tvl_usd": 37353080,
          "mcap_usd": 37389910
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 117,
      "rank_p75": 129,
      "farm_steps": [
        "Open Plasma Saving Vaults on Plasma and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Plasma. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Plasma Saving Vaults is growing (+0.2% in 7 days). Cost: about $$0.50 of gas on Plasma. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Plasma Saving Vaults runs a second vault on Plasma, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Plasma Saving Vaults is listed 2025-09-26 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Plasma Saving Vaults records no token, holds $31.7M TVL on Plasma, is growing (+0.2% in 7 days), and is listed 2025-09-26 (established) — the model values it at $16.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 14.61,
      "net_usd": 7.11,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 121,
      "slug": "rif-on-chain",
      "name": "RIF ON CHAIN",
      "category": "Dual-Token Stablecoin",
      "chains": [
        "RSK"
      ],
      "tvl_usd": 16676100,
      "change_7d": -9.7195,
      "listed_at": "2024-01-12",
      "age_days": 1037,
      "has_token": false,
      "implied_value_usd": 4554789,
      "value_mid_usd": 9232510,
      "value_low_usd": 865063,
      "value_high_usd": 23982187,
      "odds": 0.493,
      "rank_score": 4554789,
      "likelihood": 0.493,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 101,
      "rank_p75": 150,
      "farm_steps": [
        "Open RIF ON CHAIN on RSK and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on RSK. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; RIF ON CHAIN is cooling (-9.7% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on RSK per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If RIF ON CHAIN runs on a second chain (RSK), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; RIF ON CHAIN is listed 2024-01-12 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "RIF ON CHAIN records no token, holds $16.7M TVL on RSK, is cooling (-9.7% in 7 days), and is listed 2024-01-12 (established) — the model values it at $9.2M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.5,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 27.31,
      "net_usd": 19.81,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 122,
      "slug": "adrastea-validator",
      "name": "Adrastea Validator",
      "category": "Staking Pool",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 22106682,
      "change_7d": -16.7108,
      "listed_at": "2025-09-15",
      "age_days": 425,
      "has_token": false,
      "implied_value_usd": 4531991,
      "value_mid_usd": 13269478,
      "value_low_usd": 860733,
      "value_high_usd": 23862150,
      "odds": 0.342,
      "rank_score": 4531991,
      "likelihood": 0.342,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 120,
      "rank_p75": 131,
      "farm_steps": [
        "Open Adrastea Validator on Solana and stake $50 in the native asset; check the unbonding period first — a stake you cannot exit for weeks is a commitment, not a trial. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the stake for at least two weeks and claim rewards into the same wallet; Adrastea Validator is cooling (-16.7% in 7 days), so compounding rewards show sustained use. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Keep the staking receipt in the same wallet; restaking and staking programs usually snapshot the staking wallet. Cost: $0. Time: 15 minutes a week.",
        "If Adrastea Validator supports a second chain (Solana), stake a smaller share there too. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Adrastea Validator is listed 2025-09-15 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "staking",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Every two weeks: stake, claim, re-check.",
        "risks": [
          "Unbonding delay locks the stake",
          "Slashing risk on the validator set"
        ],
        "why_this_protocol": "Adrastea Validator records no token, holds $22.1M TVL on Solana, is cooling (-16.7% in 7 days), and is listed 2025-09-15 (established) — the model values it at $13.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 20.5,
      "net_usd": 15.4,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 123,
      "slug": "stellar-amm",
      "name": "Stellar AMM",
      "category": "Dexs",
      "chains": [
        "Stellar"
      ],
      "tvl_usd": 7656553,
      "change_7d": -4.4823,
      "listed_at": "2026-05-18",
      "age_days": 180,
      "has_token": false,
      "implied_value_usd": 4463298,
      "value_mid_usd": 9517544,
      "value_low_usd": 847687,
      "value_high_usd": 23500463,
      "odds": 0.469,
      "rank_score": 4463298,
      "likelihood": 0.469,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 110,
      "rank_p75": 144,
      "farm_steps": [
        "Open Stellar AMM on Stellar and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Stellar and keep the LP receipt — it is the on-chain proof you used the product, and Stellar AMM is cooling (-4.5% in 7 days). Cost: about $$0.02 of gas on Stellar. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Stellar gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Stellar per week. Time: 15 minutes a week.",
        "If Stellar AMM runs on a second chain (Stellar), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 180 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Stellar AMM records no token, holds $7.7M TVL on Stellar, is cooling (-4.5% in 7 days), and is listed 180 days ago (young) — the model values it at $9.5M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 58.29,
      "net_usd": 53.19,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 124,
      "slug": "bend",
      "name": "BEND",
      "category": "Lending",
      "chains": [
        "Berachain"
      ],
      "tvl_usd": 9018862,
      "change_7d": -4.9551,
      "listed_at": "2025-10-22",
      "age_days": 388,
      "has_token": false,
      "implied_value_usd": 4430183,
      "value_mid_usd": 8577673,
      "value_low_usd": 841397,
      "value_high_usd": 23326102,
      "odds": 0.516,
      "rank_score": 4430183,
      "likelihood": 0.516,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 124,
      "rank_p75": 131,
      "farm_steps": [
        "Open BEND on Berachain and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Berachain. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; BEND is cooling (-5.0% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Berachain. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Berachain. Time: 15 minutes a week.",
        "If BEND supports a second chain (Berachain), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; BEND is listed 2025-10-22 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "BEND records no token, holds $9.0M TVL on Berachain, is cooling (-5.0% in 7 days), and is listed 2025-10-22 (established) — the model values it at $8.6M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 49.12,
      "net_usd": 41.62,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 125,
      "slug": "sygnum-fiusd-liquidity-fund",
      "name": "Sygnum FIUSD Liquidity Fund",
      "category": "RWA",
      "chains": [
        "zkSync Era"
      ],
      "tvl_usd": 14194453,
      "change_7d": 0.0759,
      "listed_at": "2024-09-25",
      "age_days": 780,
      "has_token": false,
      "implied_value_usd": 4423721,
      "value_mid_usd": 9116802,
      "value_low_usd": 840170,
      "value_high_usd": 23292082,
      "odds": 0.485,
      "rank_score": 4423721,
      "likelihood": 0.485,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 110,
      "rank_p75": 147,
      "farm_steps": [
        "Open Sygnum FIUSD Liquidity Fund on zkSync Era and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.12 of gas on zkSync Era. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Sygnum FIUSD Liquidity Fund is growing (+0.1% in 7 days), so a holding that earns shows real use. Cost: about $$0.12 of gas on zkSync Era. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Sygnum FIUSD Liquidity Fund lists a second product on zkSync Era, consider a smaller second holding so both products count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Sygnum FIUSD Liquidity Fund is listed 2024-09-25 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Sygnum FIUSD Liquidity Fund records no token, holds $14.2M TVL on zkSync Era, is growing (+0.1% in 7 days), and is listed 2024-09-25 (established) — the model values it at $9.1M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 31.17,
      "net_usd": 25.57,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 126,
      "slug": "felix-cdp",
      "name": "Felix CDP",
      "category": "CDP",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl_usd": 18895180,
      "change_7d": -10.387,
      "listed_at": "2025-04-08",
      "age_days": 585,
      "has_token": false,
      "implied_value_usd": 4416627,
      "value_mid_usd": 11324020,
      "value_low_usd": 838823,
      "value_high_usd": 23254725,
      "odds": 0.39,
      "rank_score": 4416627,
      "likelihood": 0.39,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 115,
      "rank_p75": 141,
      "farm_steps": [
        "Open Felix CDP on Hyperliquid L1 and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Felix CDP is cooling (-10.4% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 15 minutes a week.",
        "If Felix CDP supports a second chain (Hyperliquid L1), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Felix CDP is listed 2025-04-08 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Felix CDP records no token, holds $18.9M TVL on Hyperliquid L1, is cooling (-10.4% in 7 days), and is listed 2025-04-08 (established) — the model values it at $11.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 23.37,
      "net_usd": 15.87,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 127,
      "slug": "syncswap",
      "name": "SyncSwap",
      "category": "Dexs",
      "chains": [
        "zkSync Era",
        "Linea",
        "Scroll",
        "Sophon"
      ],
      "tvl_usd": 7266961,
      "change_7d": -8.4085,
      "listed_at": "2023-03-27",
      "age_days": 1328,
      "has_token": false,
      "implied_value_usd": 4401564,
      "value_mid_usd": 5681475,
      "value_low_usd": 835962,
      "value_high_usd": 23175416,
      "odds": 0.775,
      "rank_score": 4401564,
      "likelihood": 0.775,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 101,
      "rank_p75": 156,
      "farm_steps": [
        "Open SyncSwap on zkSync Era and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.12 of gas on zkSync Era. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on zkSync Era and keep the LP receipt — it is the on-chain proof you used the product, and SyncSwap is cooling (-8.4% in 7 days). Cost: about $$0.12 of gas on zkSync Era. Time: 30 minutes.",
        "Swap a small amount through the router once a week (zkSync Era gas is about $$0.12 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.12 of gas on zkSync Era per week. Time: 15 minutes a week.",
        "If SyncSwap runs on a second chain (Linea), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2023-03-27 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "SyncSwap records no token, holds $7.3M TVL on zkSync Era, is cooling (-8.4% in 7 days), and is listed 2023-03-27 (established) — the model values it at $5.7M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 60.57,
      "net_usd": 54.97,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 128,
      "slug": "liminal-basis",
      "name": "Liminal Basis",
      "category": "Basis Trading",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl_usd": 25662087,
      "change_7d": 21.2736,
      "listed_at": "2025-07-26",
      "age_days": 476,
      "has_token": false,
      "implied_value_usd": 4399273,
      "value_mid_usd": 13929421,
      "value_low_usd": 835527,
      "value_high_usd": 23163356,
      "odds": 0.316,
      "rank_score": 4399273,
      "likelihood": 0.316,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 121,
      "rank_p75": 138,
      "farm_steps": [
        "Open Liminal Basis on Hyperliquid L1 and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Liminal Basis is growing fast (+21.3% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.50 of gas on Hyperliquid L1 per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Liminal Basis is listed 2025-07-26 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Liminal Basis records no token, holds $25.7M TVL on Hyperliquid L1, is growing fast (+21.3% in 7 days), and is listed 2025-07-26 (established) — the model values it at $13.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 3,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 17.14,
      "net_usd": 9.64,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 129,
      "slug": "xion-finance",
      "name": "XION Finance",
      "category": "Chain",
      "chains": [
        "XION"
      ],
      "tvl_usd": 22019898,
      "change_7d": -3.5701,
      "listed_at": "2025-07-11",
      "age_days": 491,
      "has_token": false,
      "implied_value_usd": 4393960,
      "value_mid_usd": 12782921,
      "value_low_usd": 834518,
      "value_high_usd": 23135378,
      "odds": 0.344,
      "rank_score": 4393960,
      "likelihood": 0.344,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 120,
      "rank_p75": 139,
      "farm_steps": [
        "Open XION Finance on XION and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$0.50 of gas on XION. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; XION Finance is cooling (-3.6% in 7 days), and steady weekly use reads as a real user. Cost: about $$0.50 of gas on XION per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If XION Finance runs on a second chain (XION), repeat the main action there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; XION Finance is listed 2025-07-11 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "XION Finance records no token, holds $22.0M TVL on XION, is cooling (-3.6% in 7 days), and is listed 2025-07-11 (established) — the model values it at $12.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.5,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 19.95,
      "net_usd": 12.45,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 130,
      "slug": "mezzanine",
      "name": "Mezzanine",
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Solana"
      ],
      "tvl_usd": 5851280,
      "change_7d": 18.5975,
      "listed_at": "2026-10-27",
      "age_days": 18,
      "has_token": false,
      "implied_value_usd": 4361292,
      "value_mid_usd": 14421140,
      "value_low_usd": 828313,
      "value_high_usd": 22963374,
      "odds": 0.302,
      "rank_score": 4361292,
      "likelihood": 0.302,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 74,
      "rank_p75": 181,
      "farm_steps": [
        "Open Mezzanine on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Mezzanine is growing fast (+18.6% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Mezzanine runs on a second chain (Solana), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Mezzanine is listed 18 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Mezzanine records no token, holds $5.9M TVL on Ethereum, is growing fast (+18.6% in 7 days), and is listed 18 days ago (young) — the model values it at $14.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 74.54,
      "net_usd": 49.54,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 131,
      "slug": "exponent-risk-tranching",
      "name": "Exponent Risk Tranching",
      "category": "Yield",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 13424399,
      "change_7d": -1.5552,
      "listed_at": "2026-07-15",
      "age_days": 122,
      "has_token": false,
      "implied_value_usd": 4358127,
      "value_mid_usd": 13945391,
      "value_low_usd": 827712,
      "value_high_usd": 22946709,
      "odds": 0.313,
      "rank_score": 4358127,
      "likelihood": 0.313,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 107,
      "rank_p75": 155,
      "farm_steps": [
        "Open Exponent Risk Tranching on Solana and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Exponent Risk Tranching is cooling (-1.6% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Exponent Risk Tranching runs on a second chain (Solana), split a smaller share there so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Exponent Risk Tranching is listed 122 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Exponent Risk Tranching records no token, holds $13.4M TVL on Solana, is cooling (-1.6% in 7 days), and is listed 122 days ago (young) — the model values it at $13.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 32.46,
      "net_usd": 27.36,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 132,
      "slug": "yieldfi",
      "name": "YieldFi",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Base",
        "Arbitrum",
        "Plume Mainnet",
        "Sonic",
        "Binance",
        "Optimism",
        "Plasma",
        "Katana",
        "TAC",
        "Saga",
        "Avalanche",
        "Linea"
      ],
      "tvl_usd": 10760030,
      "change_7d": -3.4931,
      "listed_at": "2025-01-06",
      "age_days": 677,
      "has_token": false,
      "implied_value_usd": 4334331,
      "value_mid_usd": 8191756,
      "value_low_usd": 823193,
      "value_high_usd": 22821419,
      "odds": 0.529,
      "rank_score": 4334331,
      "likelihood": 0.529,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 114,
      "rank_p75": 147,
      "farm_steps": [
        "Open YieldFi on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. YieldFi is cooling (-3.5% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If YieldFi runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; YieldFi is listed 2025-01-06 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "YieldFi records no token, holds $10.8M TVL on Ethereum, is cooling (-3.5% in 7 days), and is listed 2025-01-06 (established) — the model values it at $8.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 40.28,
      "net_usd": 15.28,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 133,
      "slug": "katana-pre-launch",
      "name": "Katana Pre-Launch",
      "category": "Farm",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 17633413,
      "change_7d": -3.1255,
      "listed_at": "2025-06-22",
      "age_days": 510,
      "has_token": false,
      "implied_value_usd": 4322161,
      "value_mid_usd": 11304265,
      "value_low_usd": 820881,
      "value_high_usd": 22757337,
      "odds": 0.382,
      "rank_score": 4322161,
      "likelihood": 0.382,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 121,
      "rank_p75": 142,
      "farm_steps": [
        "Open Katana Pre-Launch on Ethereum and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Katana Pre-Launch is cooling (-3.1% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Katana Pre-Launch runs on a second chain (Ethereum), split a smaller share there so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Katana Pre-Launch is listed 2025-06-22 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Katana Pre-Launch records no token, holds $17.6M TVL on Ethereum, is cooling (-3.1% in 7 days), and is listed 2025-06-22 (established) — the model values it at $11.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 24.51,
      "net_usd": -0.49,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 134,
      "slug": "snuggle",
      "name": "Snuggle",
      "category": "Liquidity Manager",
      "chains": [
        "Robinhood Chain",
        "Base",
        "Arbitrum"
      ],
      "tvl_usd": 10681820,
      "change_7d": -2.7551,
      "listed_at": "2026-02-14",
      "age_days": 273,
      "has_token": false,
      "implied_value_usd": 4317622,
      "value_mid_usd": 10193161,
      "value_low_usd": 820019,
      "value_high_usd": 22733438,
      "odds": 0.424,
      "rank_score": 4317622,
      "likelihood": 0.424,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 124,
      "rank_p75": 136,
      "farm_steps": [
        "Open Snuggle on Robinhood Chain and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Robinhood Chain. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Snuggle is cooling (-2.8% in 7 days). Cost: about $$0.50 of gas on Robinhood Chain. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Snuggle runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Snuggle is listed 273 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Snuggle records no token, holds $10.7M TVL on Robinhood Chain, is cooling (-2.8% in 7 days), and is listed 273 days ago (young) — the model values it at $10.2M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 40.42,
      "net_usd": 32.92,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 135,
      "slug": "phoenix-perp",
      "name": "Phoenix Perp",
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 22522562,
      "change_7d": -2.6199,
      "listed_at": "2026-03-28",
      "age_days": 231,
      "has_token": false,
      "implied_value_usd": 4304684,
      "value_mid_usd": 15550901,
      "value_low_usd": 817562,
      "value_high_usd": 22665320,
      "odds": 0.277,
      "rank_score": 4304684,
      "likelihood": 0.277,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 123,
      "rank_p75": 142,
      "farm_steps": [
        "Open Phoenix Perp on Solana and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Phoenix Perp is cooling (-2.6% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Phoenix Perp is listed 231 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Phoenix Perp records no token, holds $22.5M TVL on Solana, is cooling (-2.6% in 7 days), and is listed 231 days ago (young) — the model values it at $15.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.04,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 19.11,
      "net_usd": 14.01,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 136,
      "slug": "katana-dex",
      "name": "Katana DEX",
      "category": "Dexs",
      "chains": [
        "Ronin"
      ],
      "tvl_usd": 7469630,
      "change_7d": -10.0969,
      "listed_at": "2021-11-07",
      "age_days": 1833,
      "has_token": false,
      "implied_value_usd": 4276333,
      "value_mid_usd": 5324136,
      "value_low_usd": 812177,
      "value_high_usd": 22516041,
      "odds": 0.803,
      "rank_score": 4276333,
      "likelihood": 0.803,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 96,
      "rank_p75": 160,
      "farm_steps": [
        "Open Katana DEX on Ronin and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on Ronin. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Ronin and keep the LP receipt — it is the on-chain proof you used the product, and Katana DEX is cooling (-10.1% in 7 days). Cost: about $$0.50 of gas on Ronin. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Ronin gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on Ronin per week. Time: 15 minutes a week.",
        "If Katana DEX runs on a second chain (Ronin), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2021-11-07 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Katana DEX records no token, holds $7.5M TVL on Ronin, is cooling (-10.1% in 7 days), and is listed 2021-11-07 (established) — the model values it at $5.3M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 57.25,
      "net_usd": 49.75,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 137,
      "slug": "exponent-strategy-vaults",
      "name": "Exponent Strategy Vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 16952539,
      "change_7d": -7.5244,
      "listed_at": "2026-06-17",
      "age_days": 150,
      "has_token": false,
      "implied_value_usd": 4273685,
      "value_mid_usd": 14942057,
      "value_low_usd": 811675,
      "value_high_usd": 22502103,
      "odds": 0.286,
      "rank_score": 4273685,
      "likelihood": 0.286,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 115,
      "rank_p75": 152,
      "farm_steps": [
        "Open Exponent Strategy Vaults on Solana and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Exponent Strategy Vaults is cooling (-7.5% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Exponent Strategy Vaults runs a second vault on Solana, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Exponent Strategy Vaults is listed 150 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Exponent Strategy Vaults records no token, holds $17.0M TVL on Solana, is cooling (-7.5% in 7 days), and is listed 150 days ago (young) — the model values it at $14.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 25.21,
      "net_usd": 20.11,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 138,
      "slug": "t3tris-finance",
      "name": "T3tris Finance",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Arbitrum",
        "Robinhood Chain"
      ],
      "tvl_usd": 13863510,
      "change_7d": 6.7145,
      "listed_at": "2026-06-25",
      "age_days": 142,
      "has_token": false,
      "implied_value_usd": 4272131,
      "value_mid_usd": 13662344,
      "value_low_usd": 811380,
      "value_high_usd": 22493918,
      "odds": 0.313,
      "rank_score": 4272131,
      "likelihood": 0.313,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 112,
      "rank_p75": 153,
      "farm_steps": [
        "Open T3tris Finance on Arbitrum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. T3tris Finance is growing fast (+6.7% in 7 days). Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If T3tris Finance runs a second vault on Robinhood Chain, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; T3tris Finance is listed 142 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "T3tris Finance records no token, holds $13.9M TVL on Arbitrum, is growing fast (+6.7% in 7 days), and is listed 142 days ago (young) — the model values it at $13.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 30.82,
      "net_usd": 25.22,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 139,
      "slug": "nemo-trading",
      "name": "NEMO Trading",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 20088275,
      "change_7d": -0.7307,
      "listed_at": "2026-09-19",
      "age_days": 56,
      "has_token": false,
      "implied_value_usd": 4186348,
      "value_mid_usd": 20698266,
      "value_low_usd": 795087,
      "value_high_usd": 22042249,
      "odds": 0.202,
      "rank_score": 4186348,
      "likelihood": 0.202,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 97,
      "rank_p75": 166,
      "farm_steps": [
        "Open NEMO Trading on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. NEMO Trading is cooling (-0.7% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If NEMO Trading runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; NEMO Trading is listed 56 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "NEMO Trading records no token, holds $20.1M TVL on Ethereum, is cooling (-0.7% in 7 days), and is listed 56 days ago (young) — the model values it at $20.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 20.84,
      "net_usd": -4.16,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 140,
      "slug": "strato-cdp",
      "name": "STRATO CDP",
      "category": "CDP",
      "chains": [
        "Strato"
      ],
      "tvl_usd": 12637917,
      "change_7d": -18.4478,
      "listed_at": "2026-05-15",
      "age_days": 183,
      "has_token": false,
      "implied_value_usd": 4177040,
      "value_mid_usd": 12248952,
      "value_low_usd": 793319,
      "value_high_usd": 21993236,
      "odds": 0.341,
      "rank_score": 4177040,
      "likelihood": 0.341,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 122,
      "rank_p75": 150,
      "farm_steps": [
        "Open STRATO CDP on Strato and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Strato. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; STRATO CDP is cooling (-18.4% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Strato. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Strato. Time: 15 minutes a week.",
        "If STRATO CDP supports a second chain (Strato), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; STRATO CDP is listed 183 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "STRATO CDP records no token, holds $12.6M TVL on Strato, is cooling (-18.4% in 7 days), and is listed 183 days ago (young) — the model values it at $12.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 33.05,
      "net_usd": 25.55,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 141,
      "slug": "vishwa",
      "name": "Vishwa",
      "category": "Anchor BTC",
      "chains": [
        "Bitcoin",
        "Sui"
      ],
      "tvl_usd": 45307916,
      "change_7d": -10.645,
      "listed_at": "2025-09-22",
      "age_days": 418,
      "has_token": false,
      "implied_value_usd": 4154232,
      "value_mid_usd": 19232312,
      "value_low_usd": 788988,
      "value_high_usd": 21873150,
      "odds": 0.216,
      "rank_score": 4154232,
      "likelihood": 0.216,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "stusdt",
          "name": "stUSDT",
          "multiple": 0.205,
          "tvl_usd": 47373718,
          "mcap_usd": 9707096
        },
        {
          "slug": "reserve-protocol",
          "name": "Reserve Protocol",
          "multiple": 2.065,
          "tvl_usd": 43278603,
          "mcap_usd": 89351713
        },
        {
          "slug": "resupply",
          "name": "Resupply",
          "multiple": 0.033,
          "tvl_usd": 42980278,
          "mcap_usd": 1434821
        },
        {
          "slug": "brickken",
          "name": "Brickken",
          "multiple": 0.14,
          "tvl_usd": 42545788,
          "mcap_usd": 5951929
        },
        {
          "slug": "quickswap-dex",
          "name": "Quickswap Dex",
          "multiple": 0.05,
          "tvl_usd": 41723251,
          "mcap_usd": 2086559
        },
        {
          "slug": "frankencoin",
          "name": "Frankencoin",
          "multiple": 0.169,
          "tvl_usd": 49977940,
          "mcap_usd": 8431344
        },
        {
          "slug": "chutes",
          "name": "Chutes",
          "multiple": 2.06,
          "tvl_usd": 40658464,
          "mcap_usd": 83774453
        },
        {
          "slug": "team-finance",
          "name": "Team Finance",
          "multiple": 0.065,
          "tvl_usd": 51190122,
          "mcap_usd": 3337137
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 129,
      "rank_p75": 147,
      "farm_steps": [
        "Open Vishwa on Bitcoin and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Vishwa is cooling (-10.6% in 7 days), and steady weekly use reads as a real user. Cost: about $$2.00 of gas on Bitcoin per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Vishwa runs on a second chain (Sui), repeat the main action there with a smaller share so both deployments count. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Vishwa is listed 2025-09-22 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $55–$80 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Vishwa records no token, holds $45.3M TVL on Bitcoin, is cooling (-10.6% in 7 days), and is listed 2025-09-22 (established) — the model values it at $19.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5,
      "capital_usd": 50,
      "fees_usd": 15,
      "drop_usd": 9.17,
      "net_usd": -5.83,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 142,
      "slug": "metalx-swap",
      "name": "MetalX Swap",
      "category": "Dexs",
      "chains": [
        "Proton"
      ],
      "tvl_usd": 7194753,
      "change_7d": 4.5779,
      "listed_at": "2022-04-04",
      "age_days": 1685,
      "has_token": false,
      "implied_value_usd": 4138436,
      "value_mid_usd": 5331959,
      "value_low_usd": 785988,
      "value_high_usd": 21789976,
      "odds": 0.776,
      "rank_score": 4138436,
      "likelihood": 0.776,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        }
      ],
      "flags": [
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 104,
      "rank_p75": 164,
      "farm_steps": [
        "Open MetalX Swap on Proton and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.50 of gas on Proton. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Proton and keep the LP receipt — it is the on-chain proof you used the product, and MetalX Swap is growing (+4.6% in 7 days). Cost: about $$0.50 of gas on Proton. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Proton gas is about $$0.50 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.50 of gas on Proton per week. Time: 15 minutes a week.",
        "If MetalX Swap runs on a second chain (Proton), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2022-04-04 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "MetalX Swap records no token, holds $7.2M TVL on Proton, is growing (+4.6% in 7 days), and is listed 2022-04-04 (established) — the model values it at $5.3M before odds."
      },
      "farm_verdict": "Verdict: FARM — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "farm_label": "FARM",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 57.52,
      "net_usd": 50.02,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 143,
      "slug": "hyperbeat-earn",
      "name": "Hyperbeat Earn",
      "category": "Yield Aggregator",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl_usd": 17615173,
      "change_7d": -4.9692,
      "listed_at": "2025-04-28",
      "age_days": 565,
      "has_token": false,
      "implied_value_usd": 4131482,
      "value_mid_usd": 11018402,
      "value_low_usd": 784667,
      "value_high_usd": 21753363,
      "odds": 0.375,
      "rank_score": 4131482,
      "likelihood": 0.375,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 124,
      "rank_p75": 150,
      "farm_steps": [
        "Open Hyperbeat Earn on Hyperliquid L1 and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Hyperbeat Earn is cooling (-5.0% in 7 days). Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Hyperbeat Earn runs a second vault on Hyperliquid L1, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Hyperbeat Earn is listed 2025-04-28 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Hyperbeat Earn records no token, holds $17.6M TVL on Hyperliquid L1, is cooling (-5.0% in 7 days), and is listed 2025-04-28 (established) — the model values it at $11.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 23.45,
      "net_usd": 15.95,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 144,
      "slug": "gmx-solana",
      "name": "GMX Solana",
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 22620052,
      "change_7d": -4.5855,
      "listed_at": "2026-01-23",
      "age_days": 295,
      "has_token": false,
      "implied_value_usd": 4112491,
      "value_mid_usd": 14680904,
      "value_low_usd": 781060,
      "value_high_usd": 21653370,
      "odds": 0.28,
      "rank_score": 4112491,
      "likelihood": 0.28,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 134,
      "rank_p75": 142,
      "farm_steps": [
        "Open GMX Solana on Solana and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — GMX Solana is cooling (-4.6% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; GMX Solana is listed 295 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "GMX Solana records no token, holds $22.6M TVL on Solana, is cooling (-4.6% in 7 days), and is listed 295 days ago (young) — the model values it at $14.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.04,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 18.18,
      "net_usd": 13.08,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 145,
      "slug": "defindex",
      "name": "DeFindex",
      "category": "Yield Aggregator",
      "chains": [
        "Stellar"
      ],
      "tvl_usd": 18508985,
      "change_7d": -1.637,
      "listed_at": "2026-02-11",
      "age_days": 276,
      "has_token": false,
      "implied_value_usd": 4091164,
      "value_mid_usd": 13466808,
      "value_low_usd": 777010,
      "value_high_usd": 21541079,
      "odds": 0.304,
      "rank_score": 4091164,
      "likelihood": 0.304,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 135,
      "rank_p75": 144,
      "farm_steps": [
        "Open DeFindex on Stellar and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. DeFindex is cooling (-1.6% in 7 days). Cost: about $$0.02 of gas on Stellar. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If DeFindex runs a second vault on Stellar, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; DeFindex is listed 276 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "DeFindex records no token, holds $18.5M TVL on Stellar, is cooling (-1.6% in 7 days), and is listed 276 days ago (young) — the model values it at $13.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 22.1,
      "net_usd": 17,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 146,
      "slug": "goonfi",
      "name": "GoonFi",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 5227088,
      "change_7d": -2.2019,
      "listed_at": "2026-08-31",
      "age_days": 75,
      "has_token": false,
      "implied_value_usd": 4090502,
      "value_mid_usd": 9687371,
      "value_low_usd": 776884,
      "value_high_usd": 21537593,
      "odds": 0.422,
      "rank_score": 4090502,
      "likelihood": 0.422,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 102,
      "rank_p75": 165,
      "farm_steps": [
        "Open GoonFi on Solana and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Solana and keep the LP receipt — it is the on-chain proof you used the product, and GoonFi is cooling (-2.2% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Solana gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "If GoonFi runs on a second chain (Solana), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 75 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "GoonFi records no token, holds $5.2M TVL on Solana, is cooling (-2.2% in 7 days), and is listed 75 days ago (young) — the model values it at $9.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 78.26,
      "net_usd": 73.16,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 147,
      "slug": "paimon",
      "name": "Paimon",
      "category": "RWA",
      "chains": [
        "Binance"
      ],
      "tvl_usd": 14099539,
      "change_7d": 0.0075,
      "listed_at": "2026-02-17",
      "age_days": 270,
      "has_token": false,
      "implied_value_usd": 4051402,
      "value_mid_usd": 11780112,
      "value_low_usd": 769458,
      "value_high_usd": 21331721,
      "odds": 0.344,
      "rank_score": 4051402,
      "likelihood": 0.344,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 135,
      "rank_p75": 145,
      "farm_steps": [
        "Open Paimon on Binance and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Paimon is growing (+0.0% in 7 days), so a holding that earns shows real use. Cost: about $$0.20 of gas on Binance. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Paimon lists a second product on Binance, consider a smaller second holding so both products count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Paimon is listed 270 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Paimon records no token, holds $14.1M TVL on Binance, is growing (+0.0% in 7 days), and is listed 270 days ago (young) — the model values it at $11.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 28.73,
      "net_usd": 22.73,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 148,
      "slug": "syntetika",
      "name": "Syntetika",
      "category": "Risk Curators",
      "chains": [
        "Base"
      ],
      "tvl_usd": 14612979,
      "change_7d": -9.956,
      "listed_at": "2026-08-19",
      "age_days": 87,
      "has_token": false,
      "implied_value_usd": 4003034,
      "value_mid_usd": 15811047,
      "value_low_usd": 760272,
      "value_high_usd": 21077050,
      "odds": 0.253,
      "rank_score": 4003034,
      "likelihood": 0.253,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 111,
      "rank_p75": 164,
      "farm_steps": [
        "Open Syntetika on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Syntetika is cooling (-10.0% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Syntetika runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Syntetika is listed 87 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Syntetika records no token, holds $14.6M TVL on Base, is cooling (-10.0% in 7 days), and is listed 87 days ago (young) — the model values it at $15.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 27.39,
      "net_usd": 21.79,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 149,
      "slug": "waterline",
      "name": "Waterline",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 22598710,
      "change_7d": 5.0287,
      "listed_at": "2026-09-03",
      "age_days": 72,
      "has_token": false,
      "implied_value_usd": 3982158,
      "value_mid_usd": 20688419,
      "value_low_usd": 756307,
      "value_high_usd": 20967133,
      "odds": 0.192,
      "rank_score": 3982158,
      "likelihood": 0.192,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 109,
      "rank_p75": 167,
      "farm_steps": [
        "Open Waterline on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Waterline is growing fast (+5.0% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Waterline runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Waterline is listed 72 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Waterline records no token, holds $22.6M TVL on Ethereum, is growing fast (+5.0% in 7 days), and is listed 72 days ago (young) — the model values it at $20.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 17.62,
      "net_usd": -7.38,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 150,
      "slug": "bouncebit-prime",
      "name": "BounceBit Prime",
      "category": "Basis Trading",
      "chains": [
        "Binance",
        "Ethereum"
      ],
      "tvl_usd": 11443356,
      "change_7d": 0.0165,
      "listed_at": "2025-11-10",
      "age_days": 369,
      "has_token": false,
      "implied_value_usd": 3944735,
      "value_mid_usd": 9808371,
      "value_low_usd": 749199,
      "value_high_usd": 20770087,
      "odds": 0.402,
      "rank_score": 3944735,
      "likelihood": 0.402,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 139,
      "rank_p75": 147,
      "farm_steps": [
        "Open BounceBit Prime on Binance and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — BounceBit Prime is growing (+0.0% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; BounceBit Prime is listed 2025-11-10 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "BounceBit Prime records no token, holds $11.4M TVL on Binance, is growing (+0.0% in 7 days), and is listed 2025-11-10 (established) — the model values it at $9.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.4,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 34.47,
      "net_usd": 28.47,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 151,
      "slug": "syntropia",
      "name": "Syntropia",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 13588961,
      "change_7d": -0.0228,
      "listed_at": "2025-10-15",
      "age_days": 395,
      "has_token": false,
      "implied_value_usd": 3914403,
      "value_mid_usd": 10532588,
      "value_low_usd": 743438,
      "value_high_usd": 20610382,
      "odds": 0.372,
      "rank_score": 3914403,
      "likelihood": 0.372,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 139,
      "rank_p75": 149,
      "farm_steps": [
        "Open Syntropia on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Syntropia is cooling (-0.0% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Syntropia runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Syntropia is listed 2025-10-15 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Syntropia records no token, holds $13.6M TVL on Ethereum, is cooling (-0.0% in 7 days), and is listed 2025-10-15 (established) — the model values it at $10.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 28.81,
      "net_usd": 3.81,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 152,
      "slug": "mev-capital",
      "name": "MEV Capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Base",
        "Sui",
        "Avalanche",
        "Arbitrum",
        "Unichain",
        "Sonic",
        "Polygon",
        "Plume",
        "Berachain",
        "Binance"
      ],
      "tvl_usd": 8320641,
      "change_7d": -11.6085,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 3889613,
      "value_mid_usd": 7581055,
      "value_low_usd": 738730,
      "value_high_usd": 20479857,
      "odds": 0.513,
      "rank_score": 3889613,
      "likelihood": 0.513,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 132,
      "rank_p75": 153,
      "farm_steps": [
        "Open MEV Capital on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. MEV Capital is cooling (-11.6% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If MEV Capital runs a second vault on Hyperliquid L1, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; MEV Capital is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "MEV Capital records no token, holds $8.3M TVL on Ethereum, is cooling (-11.6% in 7 days), and is listed 2025-05-20 (established) — the model values it at $7.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 46.75,
      "net_usd": 21.75,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 153,
      "slug": "byreal",
      "name": "Byreal",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 8878040,
      "change_7d": -6.9178,
      "listed_at": "2025-06-30",
      "age_days": 502,
      "has_token": false,
      "implied_value_usd": 3781210,
      "value_mid_usd": 7988853,
      "value_low_usd": 718142,
      "value_high_usd": 19909087,
      "odds": 0.473,
      "rank_score": 3781210,
      "likelihood": 0.473,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 137,
      "rank_p75": 155,
      "farm_steps": [
        "Open Byreal on Solana and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Solana and keep the LP receipt — it is the on-chain proof you used the product, and Byreal is cooling (-6.9% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Solana gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "If Byreal runs on a second chain (Solana), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2025-06-30 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Byreal records no token, holds $8.9M TVL on Solana, is cooling (-6.9% in 7 days), and is listed 2025-06-30 (established) — the model values it at $8.0M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 42.59,
      "net_usd": 37.49,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 154,
      "slug": "binaryx-platform",
      "name": "Binaryx Platform",
      "category": "RWA",
      "chains": [
        "Polygon"
      ],
      "tvl_usd": 8993770,
      "change_7d": 0.0032,
      "listed_at": "2024-02-01",
      "age_days": 1017,
      "has_token": false,
      "implied_value_usd": 3705208,
      "value_mid_usd": 6764422,
      "value_low_usd": 703707,
      "value_high_usd": 19508917,
      "odds": 0.548,
      "rank_score": 3705208,
      "likelihood": 0.548,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 123,
      "rank_p75": 166,
      "farm_steps": [
        "Open Binaryx Platform on Polygon and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.12 of gas on Polygon. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Binaryx Platform is growing (+0.0% in 7 days), so a holding that earns shows real use. Cost: about $$0.12 of gas on Polygon. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Binaryx Platform lists a second product on Polygon, consider a smaller second holding so both products count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Binaryx Platform is listed 2024-02-01 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Binaryx Platform records no token, holds $9.0M TVL on Polygon, is growing (+0.0% in 7 days), and is listed 2024-02-01 (established) — the model values it at $6.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 41.2,
      "net_usd": 35.6,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 155,
      "slug": "growihf",
      "name": "GrowiHF",
      "category": "Yield",
      "chains": [
        "Hyperliquid L1",
        "Hibachi"
      ],
      "tvl_usd": 12818453,
      "change_7d": 0.9833,
      "listed_at": "2025-03-10",
      "age_days": 614,
      "has_token": false,
      "implied_value_usd": 3690217,
      "value_mid_usd": 9176055,
      "value_low_usd": 700860,
      "value_high_usd": 19429986,
      "odds": 0.402,
      "rank_score": 3690217,
      "likelihood": 0.402,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 134,
      "rank_p75": 159,
      "farm_steps": [
        "Open GrowiHF on Hyperliquid L1 and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; GrowiHF is growing (+1.0% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.50 of gas on Hyperliquid L1. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If GrowiHF runs on a second chain (Hibachi), split a smaller share there so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; GrowiHF is listed 2025-03-10 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "GrowiHF records no token, holds $12.8M TVL on Hyperliquid L1, is growing (+1.0% in 7 days), and is listed 2025-03-10 (established) — the model values it at $9.2M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 28.79,
      "net_usd": 21.29,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 156,
      "slug": "predict-fun",
      "name": "Predict Fun",
      "category": "Prediction Market",
      "chains": [
        "Binance",
        "Blast"
      ],
      "tvl_usd": 10662527,
      "change_7d": 9.4025,
      "listed_at": "2024-09-10",
      "age_days": 795,
      "has_token": false,
      "implied_value_usd": 3679465,
      "value_mid_usd": 7838913,
      "value_low_usd": 698818,
      "value_high_usd": 19373372,
      "odds": 0.469,
      "rank_score": 3679465,
      "likelihood": 0.469,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 129,
      "rank_p75": 163,
      "farm_steps": [
        "Open Predict Fun on Binance and fund a fresh wallet with $50 in stablecoins; place one small prediction on a market you understand, with a clear yes/no outcome and a near-term resolution. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Let the market resolve and collect the winnings (or the loss) before placing the next one; Predict Fun is growing fast (+9.4% in 7 days), and resolved positions read as real use. Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Place one small prediction a week rather than many in a day — steady weekly activity beats a burst that looks farmed. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "Keep total exposure under $50; prediction markets are zero-sum, so size for survival and treat each stake as spent. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a points or token plan; Predict Fun is listed 2024-09-10 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "prediction",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one resolved prediction a week.",
        "risks": [
          "Zero-sum: stakes can be lost in full",
          "Market resolution disputes"
        ],
        "why_this_protocol": "Predict Fun records no token, holds $10.7M TVL on Binance, is growing fast (+9.4% in 7 days), and is listed 2024-09-10 (established) — the model values it at $7.8M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.4,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 34.51,
      "net_usd": 28.51,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 157,
      "slug": "9summits",
      "name": "9Summits",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Avalanche",
        "Base",
        "Unichain"
      ],
      "tvl_usd": 16040161,
      "change_7d": -7.948,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 3619847,
      "value_mid_usd": 10605624,
      "value_low_usd": 687495,
      "value_high_usd": 19059468,
      "odds": 0.341,
      "rank_score": 3619847,
      "likelihood": 0.341,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 141,
      "rank_p75": 161,
      "farm_steps": [
        "Open 9Summits on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. 9Summits is cooling (-7.9% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If 9Summits runs a second vault on Avalanche, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; 9Summits is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "9Summits records no token, holds $16.0M TVL on Ethereum, is cooling (-7.9% in 7 days), and is listed 2025-05-20 (established) — the model values it at $10.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 22.57,
      "net_usd": -2.43,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 158,
      "slug": "hertzflow",
      "name": "HertzFlow",
      "category": "Derivatives",
      "chains": [
        "Binance"
      ],
      "tvl_usd": 6937718,
      "change_7d": 0.0088,
      "listed_at": "2026-08-31",
      "age_days": 75,
      "has_token": false,
      "implied_value_usd": 3608679,
      "value_mid_usd": 11196942,
      "value_low_usd": 685374,
      "value_high_usd": 19000667,
      "odds": 0.322,
      "rank_score": 3608679,
      "likelihood": 0.322,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 118,
      "rank_p75": 175,
      "farm_steps": [
        "Open HertzFlow on Binance and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — HertzFlow is growing (+0.0% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; HertzFlow is listed 75 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "HertzFlow records no token, holds $6.9M TVL on Binance, is growing (+0.0% in 7 days), and is listed 75 days ago (young) — the model values it at $11.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.4,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 52.02,
      "net_usd": 46.02,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 159,
      "slug": "chain-fusion",
      "name": "Chain Fusion",
      "category": "Decentralized BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "tvl_usd": 20121715,
      "change_7d": -9.4223,
      "listed_at": "2023-12-21",
      "age_days": 1059,
      "has_token": false,
      "implied_value_usd": 3577568,
      "value_mid_usd": 10111341,
      "value_low_usd": 679465,
      "value_high_usd": 18836855,
      "odds": 0.354,
      "rank_score": 3577568,
      "likelihood": 0.354,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 126,
      "rank_p75": 172,
      "farm_steps": [
        "Open Chain Fusion on Bitcoin and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Chain Fusion is cooling (-9.4% in 7 days), and steady weekly use reads as a real user. Cost: about $$2.00 of gas on Bitcoin per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Chain Fusion runs on a second chain (Ethereum), repeat the main action there with a smaller share so both deployments count. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Chain Fusion is listed 2023-12-21 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $55–$80 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Chain Fusion records no token, holds $20.1M TVL on Bitcoin, is cooling (-9.4% in 7 days), and is listed 2023-12-21 (established) — the model values it at $10.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5,
      "capital_usd": 50,
      "fees_usd": 15,
      "drop_usd": 17.78,
      "net_usd": 2.78,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 160,
      "slug": "fluxion-network",
      "name": "Fluxion Network",
      "category": "Dexs",
      "chains": [
        "Mantle"
      ],
      "tvl_usd": 7128833,
      "change_7d": 2.0802,
      "listed_at": "2026-01-03",
      "age_days": 315,
      "has_token": false,
      "implied_value_usd": 3574432,
      "value_mid_usd": 8003430,
      "value_low_usd": 678870,
      "value_high_usd": 18820344,
      "odds": 0.447,
      "rank_score": 3574432,
      "likelihood": 0.447,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 149,
      "rank_p75": 157,
      "farm_steps": [
        "Open Fluxion Network on Mantle and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.20 of gas on Mantle. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Mantle and keep the LP receipt — it is the on-chain proof you used the product, and Fluxion Network is growing (+2.1% in 7 days). Cost: about $$0.20 of gas on Mantle. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Mantle gas is about $$0.20 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.20 of gas on Mantle per week. Time: 15 minutes a week.",
        "If Fluxion Network runs on a second chain (Mantle), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.20 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 315 days ago (young) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Fluxion Network records no token, holds $7.1M TVL on Mantle, is growing (+2.1% in 7 days), and is listed 315 days ago (young) — the model values it at $8.0M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.85,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 50.14,
      "net_usd": 44.14,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 161,
      "slug": "vault-street",
      "name": "Vault Street",
      "category": "RWA",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 7001824,
      "change_7d": -0.5323,
      "listed_at": "2026-07-10",
      "age_days": 127,
      "has_token": false,
      "implied_value_usd": 3462382,
      "value_mid_usd": 9898952,
      "value_low_usd": 657589,
      "value_high_usd": 18230371,
      "odds": 0.35,
      "rank_score": 3462382,
      "likelihood": 0.35,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 137,
      "rank_p75": 169,
      "farm_steps": [
        "Open Vault Street on Ethereum and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Vault Street is cooling (-0.5% in 7 days), so a holding that earns shows real use. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Vault Street lists a second product on Ethereum, consider a smaller second holding so both products count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Vault Street is listed 127 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Vault Street records no token, holds $7.0M TVL on Ethereum, is cooling (-0.5% in 7 days), and is listed 127 days ago (young) — the model values it at $9.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 49.45,
      "net_usd": 24.45,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 162,
      "slug": "reya-perps",
      "name": "Reya Perps",
      "category": "Derivatives",
      "chains": [
        "Reya Network"
      ],
      "tvl_usd": 9800082,
      "change_7d": -1.3282,
      "listed_at": "2024-08-13",
      "age_days": 823,
      "has_token": false,
      "implied_value_usd": 3445434,
      "value_mid_usd": 7444488,
      "value_low_usd": 654370,
      "value_high_usd": 18141135,
      "odds": 0.463,
      "rank_score": 3445434,
      "likelihood": 0.463,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 136,
      "rank_p75": 171,
      "farm_steps": [
        "Open Reya Perps on Reya Network and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.50 of gas on Reya Network. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.50 of gas on Reya Network. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Reya Perps is cooling (-1.3% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.50 of gas on Reya Network per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Reya Perps is listed 2024-08-13 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Reya Perps records no token, holds $9.8M TVL on Reya Network, is cooling (-1.3% in 7 days), and is listed 2024-08-13 (established) — the model values it at $7.4M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 3,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 35.16,
      "net_usd": 27.66,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 163,
      "slug": "stablehodl",
      "name": "StableHodl",
      "category": "Yield",
      "chains": [
        "Polygon",
        "Ethereum",
        "Binance",
        "HeLa"
      ],
      "tvl_usd": 6358544,
      "change_7d": 0.0056,
      "listed_at": "2025-06-23",
      "age_days": 509,
      "has_token": false,
      "implied_value_usd": 3434662,
      "value_mid_usd": 6712180,
      "value_low_usd": 652324,
      "value_high_usd": 18084420,
      "odds": 0.512,
      "rank_score": 3434662,
      "likelihood": 0.512,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 148,
      "rank_p75": 163,
      "farm_steps": [
        "Open StableHodl on Polygon and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.12 of gas on Polygon. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; StableHodl is growing (+0.0% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.12 of gas on Polygon. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If StableHodl runs on a second chain (Ethereum), split a smaller share there so both deployments count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; StableHodl is listed 2025-06-23 (established), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "StableHodl records no token, holds $6.4M TVL on Polygon, is growing (+0.0% in 7 days), and is listed 2025-06-23 (established) — the model values it at $6.7M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 54.02,
      "net_usd": 48.42,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 164,
      "slug": "perena-vaults",
      "name": "Perena Vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 17232534,
      "change_7d": -1.1868,
      "listed_at": "2025-12-31",
      "age_days": 318,
      "has_token": false,
      "implied_value_usd": 3370554,
      "value_mid_usd": 12541406,
      "value_low_usd": 640148,
      "value_high_usd": 17746872,
      "odds": 0.269,
      "rank_score": 3370554,
      "likelihood": 0.269,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 155,
      "rank_p75": 162,
      "farm_steps": [
        "Open Perena Vaults on Solana and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Perena Vaults is cooling (-1.2% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Perena Vaults runs a second vault on Solana, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Perena Vaults is listed 318 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Perena Vaults records no token, holds $17.2M TVL on Solana, is cooling (-1.2% in 7 days), and is listed 318 days ago (young) — the model values it at $12.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 19.56,
      "net_usd": 14.46,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 165,
      "slug": "granite",
      "name": "Granite",
      "category": "Lending",
      "chains": [
        "Stacks"
      ],
      "tvl_usd": 6183687,
      "change_7d": -4.2845,
      "listed_at": "2025-06-04",
      "age_days": 528,
      "has_token": false,
      "implied_value_usd": 3322994,
      "value_mid_usd": 6557996,
      "value_low_usd": 631116,
      "value_high_usd": 17496456,
      "odds": 0.507,
      "rank_score": 3322994,
      "likelihood": 0.507,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 152,
      "rank_p75": 166,
      "farm_steps": [
        "Open Granite on Stacks and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Stacks. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Granite is cooling (-4.3% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Stacks. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Stacks. Time: 15 minutes a week.",
        "If Granite supports a second chain (Stacks), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Granite is listed 2025-06-04 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Granite records no token, holds $6.2M TVL on Stacks, is cooling (-4.3% in 7 days), and is listed 2025-06-04 (established) — the model values it at $6.6M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 53.74,
      "net_usd": 46.24,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 166,
      "slug": "3jane-lending",
      "name": "3Jane Lending",
      "category": "Uncollateralized Lending",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 14030807,
      "change_7d": 26.3009,
      "listed_at": "2025-09-03",
      "age_days": 437,
      "has_token": false,
      "implied_value_usd": 3200772,
      "value_mid_usd": 10444813,
      "value_low_usd": 607903,
      "value_high_usd": 16852923,
      "odds": 0.306,
      "rank_score": 3200772,
      "likelihood": 0.306,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 159,
      "rank_p75": 168,
      "farm_steps": [
        "Open 3Jane Lending on Ethereum and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; 3Jane Lending is growing fast (+26.3% in 7 days), so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If 3Jane Lending supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; 3Jane Lending is listed 2025-09-03 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "3Jane Lending records no token, holds $14.0M TVL on Ethereum, is growing fast (+26.3% in 7 days), and is listed 2025-09-03 (established) — the model values it at $10.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 22.81,
      "net_usd": -2.19,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 167,
      "slug": "pangolins",
      "name": "Pangolins",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Binance"
      ],
      "tvl_usd": 8184353,
      "change_7d": -3.0776,
      "listed_at": "2026-09-04",
      "age_days": 71,
      "has_token": false,
      "implied_value_usd": 3195279,
      "value_mid_usd": 12347273,
      "value_low_usd": 606860,
      "value_high_usd": 16824003,
      "odds": 0.259,
      "rank_score": 3195279,
      "likelihood": 0.259,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 134,
      "rank_p75": 183,
      "farm_steps": [
        "Open Pangolins on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Pangolins is cooling (-3.1% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Pangolins runs a second vault on Binance, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Pangolins is listed 71 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Pangolins records no token, holds $8.2M TVL on Base, is cooling (-3.1% in 7 days), and is listed 71 days ago (young) — the model values it at $12.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 39.04,
      "net_usd": 33.44,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 168,
      "slug": "bitlayer-ybtc-family",
      "name": "Bitlayer YBTC Family",
      "category": "Anchor BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "tvl_usd": 27174703,
      "change_7d": -10.4927,
      "listed_at": "2024-11-21",
      "age_days": 723,
      "has_token": false,
      "implied_value_usd": 3115432,
      "value_mid_usd": 12947553,
      "value_low_usd": 591695,
      "value_high_usd": 16403587,
      "odds": 0.241,
      "rank_score": 3115432,
      "likelihood": 0.241,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 150,
      "rank_p75": 178,
      "farm_steps": [
        "Open Bitlayer YBTC Family on Bitcoin and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; Bitlayer YBTC Family is cooling (-10.5% in 7 days), and steady weekly use reads as a real user. Cost: about $$2.00 of gas on Bitcoin per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If Bitlayer YBTC Family runs on a second chain (Ethereum), repeat the main action there with a smaller share so both deployments count. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; Bitlayer YBTC Family is listed 2024-11-21 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $55–$80 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "Bitlayer YBTC Family records no token, holds $27.2M TVL on Bitcoin, is cooling (-10.5% in 7 days), and is listed 2024-11-21 (established) — the model values it at $12.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5,
      "capital_usd": 50,
      "fees_usd": 15,
      "drop_usd": 11.46,
      "net_usd": -3.54,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 169,
      "slug": "superearn",
      "name": "SuperEarn",
      "category": "Yield",
      "chains": [
        "Klaytn"
      ],
      "tvl_usd": 9764948,
      "change_7d": 5.3326,
      "listed_at": "2025-12-30",
      "age_days": 319,
      "has_token": false,
      "implied_value_usd": 3009900,
      "value_mid_usd": 9372039,
      "value_low_usd": 571652,
      "value_high_usd": 15847931,
      "odds": 0.321,
      "rank_score": 3009900,
      "likelihood": 0.321,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 164,
      "rank_p75": 169,
      "farm_steps": [
        "Open SuperEarn on Klaytn and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.50 of gas on Klaytn. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; SuperEarn is growing fast (+5.3% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.50 of gas on Klaytn. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If SuperEarn runs on a second chain (Klaytn), split a smaller share there so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; SuperEarn is listed 319 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "SuperEarn records no token, holds $9.8M TVL on Klaytn, is growing fast (+5.3% in 7 days), and is listed 319 days ago (young) — the model values it at $9.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 30.82,
      "net_usd": 23.32,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 170,
      "slug": "neutral-trade",
      "name": "Neutral Trade",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana",
        "Robinhood Chain",
        "Ethereum",
        "Monad"
      ],
      "tvl_usd": 21380669,
      "change_7d": -4.2692,
      "listed_at": "2024-12-23",
      "age_days": 691,
      "has_token": false,
      "implied_value_usd": 2995420,
      "value_mid_usd": 11580700,
      "value_low_usd": 568902,
      "value_high_usd": 15771692,
      "odds": 0.259,
      "rank_score": 2995420,
      "likelihood": 0.259,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 157,
      "rank_p75": 181,
      "farm_steps": [
        "Open Neutral Trade on Solana and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Neutral Trade is cooling (-4.3% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Neutral Trade runs a second vault on Robinhood Chain, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Neutral Trade is listed 2024-12-23 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Neutral Trade records no token, holds $21.4M TVL on Solana, is cooling (-4.3% in 7 days), and is listed 2024-12-23 (established) — the model values it at $11.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 14.01,
      "net_usd": 8.91,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 171,
      "slug": "y10k-capital",
      "name": "Y10K Capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Monad",
        "Sei"
      ],
      "tvl_usd": 28339301,
      "change_7d": -2.411,
      "listed_at": "2026-07-15",
      "age_days": 122,
      "has_token": false,
      "implied_value_usd": 2974069,
      "value_mid_usd": 20436775,
      "value_low_usd": 564847,
      "value_high_usd": 15659272,
      "odds": 0.146,
      "rank_score": 2974069,
      "likelihood": 0.146,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "veno-finance",
          "name": "Veno Finance",
          "multiple": 0.041,
          "tvl_usd": 28264700,
          "mcap_usd": 1147339
        },
        {
          "slug": "metalx-lending",
          "name": "MetalX Lending",
          "multiple": 0.325,
          "tvl_usd": 27341274,
          "mcap_usd": 8876695
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        },
        {
          "slug": "sushiswap",
          "name": "SushiSwap",
          "multiple": 1.524,
          "tvl_usd": 31730814,
          "mcap_usd": 48362138
        },
        {
          "slug": "bitway-earn",
          "name": "Bitway Earn",
          "multiple": 36.17,
          "tvl_usd": 33419734,
          "mcap_usd": 1208793873
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "kaio",
          "name": "KAIO",
          "multiple": 0.414,
          "tvl_usd": 34656970,
          "mcap_usd": 14364555
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 155,
      "rank_p75": 179,
      "farm_steps": [
        "Open Y10K Capital on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Y10K Capital is cooling (-2.4% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Y10K Capital runs a second vault on Monad, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Y10K Capital is listed 122 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Y10K Capital records no token, holds $28.3M TVL on Ethereum, is cooling (-2.4% in 7 days), and is listed 122 days ago (young) — the model values it at $20.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 10.49,
      "net_usd": -14.51,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 172,
      "slug": "qearn",
      "name": "Qearn",
      "category": "Staking Pool",
      "chains": [
        "Qubic"
      ],
      "tvl_usd": 10991952,
      "change_7d": -8.5249,
      "listed_at": "2025-03-20",
      "age_days": 604,
      "has_token": false,
      "implied_value_usd": 2936478,
      "value_mid_usd": 8516366,
      "value_low_usd": 557707,
      "value_high_usd": 15461348,
      "odds": 0.345,
      "rank_score": 2936478,
      "likelihood": 0.345,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 161,
      "rank_p75": 179,
      "farm_steps": [
        "Open Qearn on Qubic and stake $50 in the native asset; check the unbonding period first — a stake you cannot exit for weeks is a commitment, not a trial. Cost: about $$0.50 of gas on Qubic. Time: 1 hour.",
        "Leave the stake for at least two weeks and claim rewards into the same wallet; Qearn is cooling (-8.5% in 7 days), so compounding rewards show sustained use. Cost: about $$0.50 of gas on Qubic. Time: 30 minutes.",
        "Keep the staking receipt in the same wallet; restaking and staking programs usually snapshot the staking wallet. Cost: $0. Time: 15 minutes a week.",
        "If Qearn supports a second chain (Qubic), stake a smaller share there too. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Qearn is listed 2025-03-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "staking",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: stake, claim, re-check.",
        "risks": [
          "Unbonding delay locks the stake",
          "Slashing risk on the validator set"
        ],
        "why_this_protocol": "Qearn records no token, holds $11.0M TVL on Qubic, is cooling (-8.5% in 7 days), and is listed 2025-03-20 (established) — the model values it at $8.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 26.71,
      "net_usd": 19.21,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 173,
      "slug": "manifest-trade",
      "name": "Manifest Trade",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 9084105,
      "change_7d": 73.6522,
      "listed_at": "2024-11-13",
      "age_days": 731,
      "has_token": false,
      "implied_value_usd": 2925483,
      "value_mid_usd": 7372223,
      "value_low_usd": 555619,
      "value_high_usd": 15403453,
      "odds": 0.397,
      "rank_score": 2925483,
      "likelihood": 0.397,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 158,
      "rank_p75": 182,
      "farm_steps": [
        "Open Manifest Trade on Solana and connect a fresh wallet funded with $50 in stablecoins; confirm the pool list shows the pairs the protocol actually routes, not a front-end demo. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Provide $50 of liquidity to the protocol’s deepest pool on Solana and keep the LP receipt — it is the on-chain proof you used the product, and Manifest Trade is growing fast (+73.7% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Swap a small amount through the router once a week (Solana gas is about $$0.02 per swap) so your address stays active across weeks instead of appearing once. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "If Manifest Trade runs on a second chain (Solana), repeat the LP position there with a smaller share so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own announcements for a points or snapshot program; a DEX that is listed 2024-11-13 (established) usually confirms eligibility rules before any token, so do not pay for third-party point farming. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "dex",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one swap + one LP check a week.",
        "risks": [
          "Impermanent loss on the LP position",
          "Smart-contract risk in the pools"
        ],
        "why_this_protocol": "Manifest Trade records no token, holds $9.1M TVL on Solana, is growing fast (+73.7% in 7 days), and is listed 2024-11-13 (established) — the model values it at $7.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 32.2,
      "net_usd": 27.1,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 174,
      "slug": "flying-tulip-ftusd",
      "name": "Flying Tulip ftUSD",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Sonic",
        "Binance"
      ],
      "tvl_usd": 5694315,
      "change_7d": -1.6033,
      "listed_at": "2026-04-27",
      "age_days": 201,
      "has_token": false,
      "implied_value_usd": 2870450,
      "value_mid_usd": 7962529,
      "value_low_usd": 545167,
      "value_high_usd": 15113690,
      "odds": 0.36,
      "rank_score": 2870450,
      "likelihood": 0.36,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 163,
      "rank_p75": 175,
      "farm_steps": [
        "Open Flying Tulip ftUSD on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Flying Tulip ftUSD is cooling (-1.6% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Flying Tulip ftUSD runs a second vault on Sonic, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Flying Tulip ftUSD is listed 201 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Flying Tulip ftUSD records no token, holds $5.7M TVL on Ethereum, is cooling (-1.6% in 7 days), and is listed 201 days ago (young) — the model values it at $8.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 50.41,
      "net_usd": 25.41,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 175,
      "slug": "antarctic",
      "name": "Antarctic",
      "category": "Derivatives",
      "chains": [
        "Arbitrum"
      ],
      "tvl_usd": 8365056,
      "change_7d": -4.5952,
      "listed_at": "2025-11-20",
      "age_days": 359,
      "has_token": false,
      "implied_value_usd": 2782054,
      "value_mid_usd": 8412175,
      "value_low_usd": 528378,
      "value_high_usd": 14648260,
      "odds": 0.331,
      "rank_score": 2782054,
      "likelihood": 0.331,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "solomon-usdv",
          "name": "Solomon USDv",
          "multiple": 0.654,
          "tvl_usd": 8727712,
          "mcap_usd": 5711574
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 168,
      "rank_p75": 175,
      "farm_steps": [
        "Open Antarctic on Arbitrum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Antarctic is cooling (-4.6% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.12 of gas on Arbitrum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Antarctic is listed 359 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Antarctic records no token, holds $8.4M TVL on Arbitrum, is cooling (-4.6% in 7 days), and is listed 359 days ago (young) — the model values it at $8.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.24,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 33.26,
      "net_usd": 27.66,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 176,
      "slug": "aftermath-aflp",
      "name": "Aftermath afLP",
      "category": "Yield",
      "chains": [
        "Sui"
      ],
      "tvl_usd": 6451190,
      "change_7d": -1.7294,
      "listed_at": "2026-03-26",
      "age_days": 233,
      "has_token": false,
      "implied_value_usd": 2734167,
      "value_mid_usd": 8186586,
      "value_low_usd": 519283,
      "value_high_usd": 14396124,
      "odds": 0.334,
      "rank_score": 2734167,
      "likelihood": 0.334,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 170,
      "rank_p75": 177,
      "farm_steps": [
        "Open Aftermath afLP on Sui and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.02 of gas on Sui. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; Aftermath afLP is cooling (-1.7% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.02 of gas on Sui. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If Aftermath afLP runs on a second chain (Sui), split a smaller share there so both deployments count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; Aftermath afLP is listed 233 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "Aftermath afLP records no token, holds $6.5M TVL on Sui, is cooling (-1.7% in 7 days), and is listed 233 days ago (young) — the model values it at $8.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 42.38,
      "net_usd": 37.28,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 177,
      "slug": "boros",
      "name": "Boros",
      "category": "Interest Rate Derivatives",
      "chains": [
        "Arbitrum"
      ],
      "tvl_usd": 6838100,
      "change_7d": -10.3792,
      "listed_at": "2025-08-07",
      "age_days": 464,
      "has_token": false,
      "implied_value_usd": 2695516,
      "value_mid_usd": 7126231,
      "value_low_usd": 511943,
      "value_high_usd": 14192616,
      "odds": 0.378,
      "rank_score": 2695516,
      "likelihood": 0.378,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 169,
      "rank_p75": 180,
      "farm_steps": [
        "Open Boros on Arbitrum and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.12 of gas on Arbitrum. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.12 of gas on Arbitrum. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — Boros is cooling (-10.4% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.12 of gas on Arbitrum per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; Boros is listed 2025-08-07 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "Boros records no token, holds $6.8M TVL on Arbitrum, is cooling (-10.4% in 7 days), and is listed 2025-08-07 (established) — the model values it at $7.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.24,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 39.42,
      "net_usd": 33.82,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 178,
      "slug": "nuva",
      "name": "NUVA",
      "category": "Yield",
      "chains": [
        "Provenance",
        "Ethereum"
      ],
      "tvl_usd": 15864571,
      "change_7d": 160.8009,
      "listed_at": "2026-07-07",
      "age_days": 130,
      "has_token": false,
      "implied_value_usd": 2603492,
      "value_mid_usd": 14956055,
      "value_low_usd": 494465,
      "value_high_usd": 13708082,
      "odds": 0.174,
      "rank_score": 2603492,
      "likelihood": 0.174,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 169,
      "rank_p75": 184,
      "farm_steps": [
        "Open NUVA on Provenance and deposit $50 in stablecoins into its highest-TVL vault; read the strategy description first and skip the vault if it does not name where the yield comes from. Cost: about $$0.50 of gas on Provenance. Time: 1 hour.",
        "Leave the deposit for at least two weeks and claim any yield into the same wallet; NUVA is growing fast (+160.8% in 7 days), so a harvest that compounds shows sustained use. Cost: about $$0.50 of gas on Provenance. Time: 30 minutes.",
        "If the vault issues receipt tokens, keep them — they are the on-chain proof of your deposit, and losing them can mean losing the position. Cost: $0. Time: 15 minutes a week.",
        "If NUVA runs on a second chain (Ethereum), split a smaller share there so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a points or token plan; NUVA is listed 130 days ago (young), so confirm eligibility from the protocol itself before paying anyone for farming help. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "yield",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Every two weeks: deposit, harvest, re-check.",
        "risks": [
          "Strategy risk in the vault",
          "Receipt-token loss if the wallet is lost"
        ],
        "why_this_protocol": "NUVA records no token, holds $15.9M TVL on Provenance, is growing fast (+160.8% in 7 days), and is listed 130 days ago (young) — the model values it at $15.0M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 16.41,
      "net_usd": 8.91,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 179,
      "slug": "defa-by-invoicemate",
      "name": "Defa By InvoiceMate",
      "category": "RWA",
      "chains": [
        "Stellar",
        "ZIGChain",
        "Starknet"
      ],
      "tvl_usd": 7188149,
      "change_7d": -0.0025,
      "listed_at": "2026-02-25",
      "age_days": 262,
      "has_token": false,
      "implied_value_usd": 2556528,
      "value_mid_usd": 8407782,
      "value_low_usd": 485546,
      "value_high_usd": 13460807,
      "odds": 0.304,
      "rank_score": 2556528,
      "likelihood": 0.304,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 175,
      "rank_p75": 180,
      "farm_steps": [
        "Open Defa By InvoiceMate on Stellar and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.02 of gas on Stellar. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Defa By InvoiceMate is cooling (-0.0% in 7 days), so a holding that earns shows real use. Cost: about $$0.02 of gas on Stellar. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Defa By InvoiceMate lists a second product on ZIGChain, consider a smaller second holding so both products count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Defa By InvoiceMate is listed 262 days ago (young), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Defa By InvoiceMate records no token, holds $7.2M TVL on Stellar, is cooling (-0.0% in 7 days), and is listed 262 days ago (young) — the model values it at $8.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 35.57,
      "net_usd": 30.47,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 180,
      "slug": "bulk",
      "name": "BULK",
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 7473241,
      "change_7d": 0.4638,
      "listed_at": "2026-06-08",
      "age_days": 159,
      "has_token": false,
      "implied_value_usd": 2496626,
      "value_mid_usd": 9689110,
      "value_low_usd": 474169,
      "value_high_usd": 13145406,
      "odds": 0.258,
      "rank_score": 2496626,
      "likelihood": 0.258,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 174,
      "rank_p75": 184,
      "farm_steps": [
        "Open BULK on Solana and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — BULK is growing (+0.5% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.02 of gas on Solana per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; BULK is listed 159 days ago (young), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "BULK records no token, holds $7.5M TVL on Solana, is growing (+0.5% in 7 days), and is listed 159 days ago (young) — the model values it at $9.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.04,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 33.41,
      "net_usd": 28.31,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 181,
      "slug": "nucleus",
      "name": "Nucleus",
      "category": "Yield Aggregator",
      "chains": [
        "Plume Mainnet",
        "Ethereum",
        "Arbitrum",
        "Swellchain"
      ],
      "tvl_usd": 5007171,
      "change_7d": -24.2361,
      "listed_at": "2024-12-11",
      "age_days": 703,
      "has_token": false,
      "implied_value_usd": 2489654,
      "value_mid_usd": 5488236,
      "value_low_usd": 472845,
      "value_high_usd": 13108699,
      "odds": 0.454,
      "rank_score": 2489654,
      "likelihood": 0.454,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "wide-band"
      ],
      "rank_p25": 169,
      "rank_p75": 191,
      "farm_steps": [
        "Open Nucleus on Plume Mainnet and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Plume Mainnet. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Nucleus is cooling (-24.2% in 7 days). Cost: about $$0.50 of gas on Plume Mainnet. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Nucleus runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Nucleus is listed 2024-12-11 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Nucleus records no token, holds $5.0M TVL on Plume Mainnet, is cooling (-24.2% in 7 days), and is listed 2024-12-11 (established) — the model values it at $5.5M before odds."
      },
      "farm_verdict": "Verdict: THIN — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "farm_label": "THIN",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 49.72,
      "net_usd": 42.22,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 182,
      "slug": "block-analitica",
      "name": "Block Analitica",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Ethereum",
        "Arbitrum",
        "Sonic"
      ],
      "tvl_usd": 7739360,
      "change_7d": -10.154,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 2484645,
      "value_mid_usd": 7305363,
      "value_low_usd": 471893,
      "value_high_usd": 13082324,
      "odds": 0.34,
      "rank_score": 2484645,
      "likelihood": 0.34,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 173,
      "rank_p75": 187,
      "farm_steps": [
        "Open Block Analitica on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Block Analitica is cooling (-10.2% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Block Analitica runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Block Analitica is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Block Analitica records no token, holds $7.7M TVL on Base, is cooling (-10.2% in 7 days), and is listed 2025-05-20 (established) — the model values it at $7.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 32.1,
      "net_usd": 26.5,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 183,
      "slug": "damm-capital",
      "name": "DAMM Capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Arbitrum"
      ],
      "tvl_usd": 5816640,
      "change_7d": -10.5582,
      "listed_at": "2026-09-10",
      "age_days": 65,
      "has_token": false,
      "implied_value_usd": 2454954,
      "value_mid_usd": 10592066,
      "value_low_usd": 466254,
      "value_high_usd": 12925995,
      "odds": 0.232,
      "rank_score": 2454954,
      "likelihood": 0.232,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 161,
      "rank_p75": 190,
      "farm_steps": [
        "Open DAMM Capital on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. DAMM Capital is cooling (-10.6% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If DAMM Capital runs a second vault on Arbitrum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; DAMM Capital is listed 65 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "DAMM Capital records no token, holds $5.8M TVL on Ethereum, is cooling (-10.6% in 7 days), and is listed 65 days ago (young) — the model values it at $10.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 42.21,
      "net_usd": 17.21,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 184,
      "slug": "turboflow-perps",
      "name": "TurboFlow Perps",
      "category": "Derivatives",
      "chains": [
        "Binance",
        "Solana"
      ],
      "tvl_usd": 6664850,
      "change_7d": -0.9998,
      "listed_at": "2025-11-05",
      "age_days": 374,
      "has_token": false,
      "implied_value_usd": 2351413,
      "value_mid_usd": 7414520,
      "value_low_usd": 446589,
      "value_high_usd": 12380822,
      "odds": 0.317,
      "rank_score": 2351413,
      "likelihood": 0.317,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 179,
      "rank_p75": 186,
      "farm_steps": [
        "Open TurboFlow Perps on Binance and fund a fresh wallet with $50 in stablecoins; place one small leveraged position (2–3x) and set a stop-loss before you do anything else. Cost: about $$0.20 of gas on Binance. Time: 1 hour.",
        "Close the position the same day and note the funding cost; perps charge funding every few hours, so a position left open for weeks costs more than the airdrop is likely worth. Cost: about $$0.20 of gas on Binance. Time: 30 minutes.",
        "Repeat with one small trade a week rather than one big trade — TurboFlow Perps is cooling (-1.0% in 7 days), and steady weekly volume reads as real usage. Cost: about $$0.20 of gas on Binance per week. Time: 15 minutes a week.",
        "Keep total exposure under $50 at all times; a liquidation wipes the position and the gas you already spent, so size for survival, not for a jackpot. Cost: $0. Time: 15 minutes a week.",
        "Watch the protocol’s own channels for a trading-rewards or points program; TurboFlow Perps is listed 2025-11-05 (established), so confirm the rules from the protocol itself before paying for boosts. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "perps",
        "cost_range": "about $50–$60 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: one small trade a week, close the same day.",
        "risks": [
          "Liquidation on leveraged positions",
          "Funding costs on positions held open"
        ],
        "why_this_protocol": "TurboFlow Perps records no token, holds $6.7M TVL on Binance, is cooling (-1.0% in 7 days), and is listed 2025-11-05 (established) — the model values it at $7.4M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.4,
      "capital_usd": 50,
      "fees_usd": 6,
      "drop_usd": 35.28,
      "net_usd": 29.28,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 185,
      "slug": "hakutora",
      "name": "Hakutora",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 16194180,
      "change_7d": 2.6714,
      "listed_at": "2025-05-20",
      "age_days": 543,
      "has_token": false,
      "implied_value_usd": 2260147,
      "value_mid_usd": 10657592,
      "value_low_usd": 429256,
      "value_high_usd": 11900282,
      "odds": 0.212,
      "rank_score": 2260147,
      "likelihood": 0.212,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "cronos-zkevm-bridge",
          "name": "Cronos zkEVM Bridge",
          "multiple": 0.367,
          "tvl_usd": 17033550,
          "mcap_usd": 6246345
        },
        {
          "slug": "serum",
          "name": "Serum",
          "multiple": 0.102,
          "tvl_usd": 14959585,
          "mcap_usd": 1519676
        },
        {
          "slug": "harvest-finance",
          "name": "Harvest Finance",
          "multiple": 0.252,
          "tvl_usd": 14464506,
          "mcap_usd": 3638254
        },
        {
          "slug": "astar-dapps-staking",
          "name": "Astar dApps Staking",
          "multiple": 3.026,
          "tvl_usd": 14189397,
          "mcap_usd": 42943403
        },
        {
          "slug": "across",
          "name": "Across",
          "multiple": 2.205,
          "tvl_usd": 13897958,
          "mcap_usd": 30644040
        },
        {
          "slug": "tectonic",
          "name": "Tectonic",
          "multiple": 0.132,
          "tvl_usd": 13421078,
          "mcap_usd": 1776879
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 178,
      "rank_p75": 192,
      "farm_steps": [
        "Open Hakutora on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Hakutora is growing (+2.7% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Hakutora runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Hakutora is listed 2025-05-20 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Hakutora records no token, holds $16.2M TVL on Ethereum, is growing (+2.7% in 7 days), and is listed 2025-05-20 (established) — the model values it at $10.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 13.96,
      "net_usd": -11.04,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 186,
      "slug": "tau-labs",
      "name": "TAU Labs",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Base",
        "Flow",
        "Plasma"
      ],
      "tvl_usd": 10548591,
      "change_7d": -10.0236,
      "listed_at": "2025-12-17",
      "age_days": 332,
      "has_token": false,
      "implied_value_usd": 2258228,
      "value_mid_usd": 9654693,
      "value_low_usd": 428891,
      "value_high_usd": 11890175,
      "odds": 0.234,
      "rank_score": 2258228,
      "likelihood": 0.234,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 182,
      "rank_p75": 188,
      "farm_steps": [
        "Open TAU Labs on Ethereum and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. TAU Labs is cooling (-10.0% in 7 days). Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If TAU Labs runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; TAU Labs is listed 332 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "TAU Labs records no token, holds $10.5M TVL on Ethereum, is cooling (-10.0% in 7 days), and is listed 332 days ago (young) — the model values it at $9.7M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 21.41,
      "net_usd": -3.59,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 187,
      "slug": "subfrost",
      "name": "SUBFROST",
      "category": "Decentralized BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "tvl_usd": 7781298,
      "change_7d": -9.3921,
      "listed_at": "2026-07-29",
      "age_days": 108,
      "has_token": false,
      "implied_value_usd": 2214490,
      "value_mid_usd": 10868279,
      "value_low_usd": 420584,
      "value_high_usd": 11659885,
      "odds": 0.204,
      "rank_score": 2214490,
      "likelihood": 0.204,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "hegic",
          "name": "Hegic",
          "multiple": 1.515,
          "tvl_usd": 8160658,
          "mcap_usd": 12359368
        },
        {
          "slug": "zyfai",
          "name": "ZyFAI",
          "multiple": 0.321,
          "tvl_usd": 8281620,
          "mcap_usd": 2660574
        },
        {
          "slug": "liqwid",
          "name": "Liqwid",
          "multiple": 0.423,
          "tvl_usd": 8390942,
          "mcap_usd": 3547973
        },
        {
          "slug": "equilibria",
          "name": "Equilibria",
          "multiple": 1.057,
          "tvl_usd": 8396549,
          "mcap_usd": 8872092
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 178,
      "rank_p75": 190,
      "farm_steps": [
        "Open SUBFROST on Bitcoin and connect a fresh wallet funded with $50 in stablecoins; use the protocol’s main product once end-to-end and confirm the transaction actually settles on-chain. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Repeat the main action once a week with a small amount; SUBFROST is cooling (-9.4% in 7 days), and steady weekly use reads as a real user. Cost: about $$2.00 of gas on Bitcoin per week. Time: 15 minutes a week.",
        "Keep every receipt in the same wallet; snapshot programs almost always read the wallet that used the product. Cost: $0. Time: 15 minutes a week.",
        "If SUBFROST runs on a second chain (Ethereum), repeat the main action there with a smaller share so both deployments count. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s own channels for a token or points plan; SUBFROST is listed 108 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "other",
        "cost_range": "about $55–$80 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: one use of the main product a week.",
        "risks": [
          "Smart-contract risk in the product",
          "The protocol may never launch a token"
        ],
        "why_this_protocol": "SUBFROST records no token, holds $7.8M TVL on Bitcoin, is cooling (-9.4% in 7 days), and is listed 108 days ago (young) — the model values it at $10.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 5,
      "capital_usd": 50,
      "fees_usd": 15,
      "drop_usd": 28.46,
      "net_usd": 13.46,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 188,
      "slug": "anthias-labs",
      "name": "Anthias Labs",
      "category": "Risk Curators",
      "chains": [
        "Base"
      ],
      "tvl_usd": 7340723,
      "change_7d": -9.861,
      "listed_at": "2026-05-05",
      "age_days": 193,
      "has_token": false,
      "implied_value_usd": 2209300,
      "value_mid_usd": 9157469,
      "value_low_usd": 419599,
      "value_high_usd": 11632561,
      "odds": 0.241,
      "rank_score": 2209300,
      "likelihood": 0.241,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 185,
      "rank_p75": 188,
      "farm_steps": [
        "Open Anthias Labs on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Anthias Labs is cooling (-9.9% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Anthias Labs runs a second vault on Base, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Anthias Labs is listed 193 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Anthias Labs records no token, holds $7.3M TVL on Base, is cooling (-9.9% in 7 days), and is listed 193 days ago (young) — the model values it at $9.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 30.1,
      "net_usd": 24.5,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 189,
      "slug": "btcfi-cdp",
      "name": "BTCFi CDP",
      "category": "CDP",
      "chains": [
        "Bifrost Network",
        "Bitcoin",
        "Base",
        "CORE"
      ],
      "tvl_usd": 6039993,
      "change_7d": -10.494,
      "listed_at": "2024-04-22",
      "age_days": 936,
      "has_token": false,
      "implied_value_usd": 2196465,
      "value_mid_usd": 5631497,
      "value_low_usd": 417161,
      "value_high_usd": 11564977,
      "odds": 0.39,
      "rank_score": 2196465,
      "likelihood": 0.39,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 174,
      "rank_p75": 194,
      "farm_steps": [
        "Open BTCFi CDP on Bifrost Network and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$0.50 of gas on Bifrost Network. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; BTCFi CDP is cooling (-10.5% in 7 days), so rates move — re-check before each borrow. Cost: about $$0.50 of gas on Bifrost Network. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$0.50 of gas on Bifrost Network. Time: 15 minutes a week.",
        "If BTCFi CDP supports a second chain (Bitcoin), open a smaller supply position there too, so both deployments count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; BTCFi CDP is listed 2024-04-22 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "BTCFi CDP records no token, holds $6.0M TVL on Bifrost Network, is cooling (-10.5% in 7 days), and is listed 2024-04-22 (established) — the model values it at $5.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 36.37,
      "net_usd": 28.87,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 190,
      "slug": "sharpbyte-capital",
      "name": "SharpByte Capital",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Fluent"
      ],
      "tvl_usd": 10649873,
      "change_7d": -8.0812,
      "listed_at": "2026-09-03",
      "age_days": 72,
      "has_token": false,
      "implied_value_usd": 2067783,
      "value_mid_usd": 14079827,
      "value_low_usd": 392721,
      "value_high_usd": 10887434,
      "odds": 0.147,
      "rank_score": 2067783,
      "likelihood": 0.147,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 178,
      "rank_p75": 192,
      "farm_steps": [
        "Open SharpByte Capital on Monad and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. SharpByte Capital is cooling (-8.1% in 7 days). Cost: about $$0.50 of gas on Monad. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If SharpByte Capital runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; SharpByte Capital is listed 72 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "SharpByte Capital records no token, holds $10.6M TVL on Monad, is cooling (-8.1% in 7 days), and is listed 72 days ago (young) — the model values it at $14.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 19.42,
      "net_usd": 11.92,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 191,
      "slug": "bima-cdp",
      "name": "BIMA CDP",
      "category": "CDP",
      "chains": [
        "Bitcoin",
        "Ethereum",
        "Hemi",
        "CORE",
        "Sonic",
        "Plume Mainnet",
        "Binance",
        "Goat"
      ],
      "tvl_usd": 9657334,
      "change_7d": -6.4116,
      "listed_at": "2025-05-28",
      "age_days": 535,
      "has_token": false,
      "implied_value_usd": 2025611,
      "value_mid_usd": 8211137,
      "value_low_usd": 384712,
      "value_high_usd": 10665385,
      "odds": 0.247,
      "rank_score": 2025611,
      "likelihood": 0.247,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hipo",
          "name": "Hipo",
          "multiple": 0.384,
          "tvl_usd": 9655113,
          "mcap_usd": 3712184
        },
        {
          "slug": "blur-bids",
          "name": "Blur Bids",
          "multiple": 2.002,
          "tvl_usd": 9556892,
          "mcap_usd": 19130162
        },
        {
          "slug": "flokifi-locker",
          "name": "FlokiFi Locker",
          "multiple": 18.976,
          "tvl_usd": 10045588,
          "mcap_usd": 190621074
        },
        {
          "slug": "flying-tulip-lend",
          "name": "Flying Tulip Lend",
          "multiple": 5.13,
          "tvl_usd": 10077743,
          "mcap_usd": 51699732
        },
        {
          "slug": "nexo",
          "name": "Nexo",
          "multiple": 69.422,
          "tvl_usd": 10168509,
          "mcap_usd": 705918665
        },
        {
          "slug": "uranium.io",
          "name": "Uranium.io",
          "multiple": 0.87,
          "tvl_usd": 10406697,
          "mcap_usd": 9051242
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        },
        {
          "slug": "streamflow",
          "name": "Streamflow",
          "multiple": 0.14,
          "tvl_usd": 8841188,
          "mcap_usd": 1236716
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 185,
      "rank_p75": 194,
      "farm_steps": [
        "Open BIMA CDP on Bitcoin and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$2.00 of gas on Bitcoin. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; BIMA CDP is cooling (-6.4% in 7 days), so rates move — re-check before each borrow. Cost: about $$2.00 of gas on Bitcoin. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$2.00 of gas on Bitcoin. Time: 15 minutes a week.",
        "If BIMA CDP supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$2.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; BIMA CDP is listed 2025-05-28 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $55–$80 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "BIMA CDP records no token, holds $9.7M TVL on Bitcoin, is cooling (-6.4% in 7 days), and is listed 2025-05-28 (established) — the model values it at $8.2M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $4.62 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 4.62,
      "capital_usd": 50,
      "fees_usd": 15,
      "drop_usd": 20.97,
      "net_usd": 5.97,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 192,
      "slug": "gamma-research",
      "name": "Gamma Research",
      "category": "Risk Curators",
      "chains": [
        "Monad"
      ],
      "tvl_usd": 21709938,
      "change_7d": 21.2903,
      "listed_at": "2026-09-03",
      "age_days": 72,
      "has_token": false,
      "implied_value_usd": 1975921,
      "value_mid_usd": 20268156,
      "value_low_usd": 375274,
      "value_high_usd": 10403754,
      "odds": 0.097,
      "rank_score": 1975921,
      "likelihood": 0.097,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 182,
      "rank_p75": 193,
      "farm_steps": [
        "Open Gamma Research on Monad and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Gamma Research is growing fast (+21.3% in 7 days). Cost: about $$0.50 of gas on Monad. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Gamma Research runs a second vault on Monad, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Gamma Research is listed 72 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Gamma Research records no token, holds $21.7M TVL on Monad, is growing fast (+21.3% in 7 days), and is listed 72 days ago (young) — the model values it at $20.3M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 9.1,
      "net_usd": 1.6,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 193,
      "slug": "monarq",
      "name": "Monarq",
      "category": "Risk Curators",
      "chains": [
        "Flare"
      ],
      "tvl_usd": 5132234,
      "change_7d": -18.5227,
      "listed_at": "2026-09-08",
      "age_days": 67,
      "has_token": false,
      "implied_value_usd": 1864979,
      "value_mid_usd": 9862586,
      "value_low_usd": 354204,
      "value_high_usd": 9819616,
      "odds": 0.189,
      "rank_score": 1864979,
      "likelihood": 0.189,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 185,
      "rank_p75": 194,
      "farm_steps": [
        "Open Monarq on Flare and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Flare. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Monarq is cooling (-18.5% in 7 days). Cost: about $$0.50 of gas on Flare. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Monarq runs a second vault on Flare, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Monarq is listed 67 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Monarq records no token, holds $5.1M TVL on Flare, is cooling (-18.5% in 7 days), and is listed 67 days ago (young) — the model values it at $9.9M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 36.34,
      "net_usd": 28.84,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 194,
      "slug": "loopscale-curation",
      "name": "Loopscale Curation",
      "category": "Risk Curators",
      "chains": [
        "Solana"
      ],
      "tvl_usd": 6374060,
      "change_7d": -3.5755,
      "listed_at": "2026-09-30",
      "age_days": 45,
      "has_token": false,
      "implied_value_usd": 1784677,
      "value_mid_usd": 12127812,
      "value_low_usd": 338953,
      "value_high_usd": 9396803,
      "odds": 0.147,
      "rank_score": 1784677,
      "likelihood": 0.147,
      "ease": 5,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 183,
      "rank_p75": 196,
      "farm_steps": [
        "Open Loopscale Curation on Solana and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.02 of gas on Solana. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. Loopscale Curation is cooling (-3.6% in 7 days). Cost: about $$0.02 of gas on Solana. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If Loopscale Curation runs a second vault on Solana, split a smaller share there so both strategies count. Cost: about $$0.02 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; Loopscale Curation is listed 45 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$56 all-in ($50 position capital plus gas)",
        "effort": "low",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "Loopscale Curation records no token, holds $6.4M TVL on Solana, is cooling (-3.6% in 7 days), and is listed 45 days ago (young) — the model values it at $12.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.57,
      "capital_usd": 50,
      "fees_usd": 5.1,
      "drop_usd": 28,
      "net_usd": 22.9,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 195,
      "slug": "theo-network-thbill",
      "name": "Theo Network thBill",
      "category": "RWA",
      "chains": [
        "Stable",
        "Ethereum",
        "Arbitrum",
        "Base",
        "Monad",
        "Solana"
      ],
      "tvl_usd": 11810283,
      "change_7d": 94.0117,
      "listed_at": "2025-09-10",
      "age_days": 430,
      "has_token": false,
      "implied_value_usd": 1720961,
      "value_mid_usd": 9601637,
      "value_low_usd": 326851,
      "value_high_usd": 9061320,
      "odds": 0.179,
      "rank_score": 1720961,
      "likelihood": 0.179,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "api3",
          "name": "Api3",
          "multiple": 2.975,
          "tvl_usd": 11776271,
          "mcap_usd": 35031165
        },
        {
          "slug": "cbridge",
          "name": "cBridge",
          "multiple": 1.527,
          "tvl_usd": 11042622,
          "mcap_usd": 16860215
        },
        {
          "slug": "veranta",
          "name": "Veranta",
          "multiple": 2.947,
          "tvl_usd": 10839155,
          "mcap_usd": 31945934
        },
        {
          "slug": "taiko-bridge",
          "name": "Taiko Bridge",
          "multiple": 1.434,
          "tvl_usd": 10785829,
          "mcap_usd": 15467736
        },
        {
          "slug": "xsy",
          "name": "XSY",
          "multiple": 0.998,
          "tvl_usd": 12995829,
          "mcap_usd": 12974827
        },
        {
          "slug": "badger-dao",
          "name": "Badger DAO",
          "multiple": 0.479,
          "tvl_usd": 10650997,
          "mcap_usd": 5104554
        },
        {
          "slug": "anvil",
          "name": "Anvil",
          "multiple": 12.16,
          "tvl_usd": 13125243,
          "mcap_usd": 159606035
        },
        {
          "slug": "index-coop",
          "name": "Index Coop",
          "multiple": 0.148,
          "tvl_usd": 10414124,
          "mcap_usd": 1537936
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 189,
      "rank_p75": 195,
      "farm_steps": [
        "Open Theo Network thBill on Stable and buy $50 of its tokenised real-world asset product; check the custodian and the redemption terms first — an RWA you cannot redeem is a souvenir, not a position. Cost: about $$0.50 of gas on Stable. Time: 1 hour.",
        "Hold the position and collect the yield it pays (usually monthly); Theo Network thBill is growing fast (+94.0% in 7 days), so a holding that earns shows real use. Cost: about $$0.50 of gas on Stable. Time: 30 minutes a month.",
        "Keep the purchase receipt and the wallet that holds it; RWA programs usually snapshot the holding wallet, so do not move the asset between wallets. Cost: $0. Time: 15 minutes a month.",
        "If Theo Network thBill lists a second product on Ethereum, consider a smaller second holding so both products count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Watch the protocol’s announcements for a token or governance plan; Theo Network thBill is listed 2025-09-10 (established), so confirm the rules from the protocol itself. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "rwa",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold, collect yield, re-check terms.",
        "risks": [
          "Custodian and redemption risk",
          "The asset may be illiquid"
        ],
        "why_this_protocol": "Theo Network thBill records no token, holds $11.8M TVL on Stable, is growing fast (+94.0% in 7 days), and is listed 2025-09-10 (established) — the model values it at $9.6M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 14.57,
      "net_usd": 7.07,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 196,
      "slug": "august-digital",
      "name": "August Digital",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum"
      ],
      "tvl_usd": 22373995,
      "change_7d": 77.9812,
      "listed_at": "2026-09-02",
      "age_days": 73,
      "has_token": false,
      "implied_value_usd": 1336134,
      "value_mid_usd": 20514332,
      "value_low_usd": 253764,
      "value_high_usd": 7035103,
      "odds": 0.065,
      "rank_score": 1336134,
      "likelihood": 0.065,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "ekubo",
          "name": "Ekubo",
          "multiple": 0.342,
          "tvl_usd": 22628585,
          "mcap_usd": 7748814
        },
        {
          "slug": "pumpbtc",
          "name": "PumpBTC",
          "multiple": 1.603,
          "tvl_usd": 23447007,
          "mcap_usd": 37592530
        },
        {
          "slug": "hydration-dex",
          "name": "Hydration DEX",
          "multiple": 1.754,
          "tvl_usd": 20870492,
          "mcap_usd": 36596424
        },
        {
          "slug": "ankr",
          "name": "Ankr",
          "multiple": 1.655,
          "tvl_usd": 20855587,
          "mcap_usd": 34514051
        },
        {
          "slug": "ston.fi",
          "name": "STON.fi",
          "multiple": 1.443,
          "tvl_usd": 20854866,
          "mcap_usd": 30102154
        },
        {
          "slug": "manta-pacific",
          "name": "Manta Pacific",
          "multiple": 1.126,
          "tvl_usd": 19883796,
          "mcap_usd": 22390680
        },
        {
          "slug": "gearbox",
          "name": "Gearbox",
          "multiple": 0.169,
          "tvl_usd": 19646374,
          "mcap_usd": 3312621
        },
        {
          "slug": "inverse-finance-firm",
          "name": "Inverse Finance FiRM",
          "multiple": 0.246,
          "tvl_usd": 27257098,
          "mcap_usd": 6704911
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 195,
      "rank_p75": 198,
      "farm_steps": [
        "Open August Digital on Monad and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.50 of gas on Monad. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. August Digital is growing fast (+78.0% in 7 days). Cost: about $$0.50 of gas on Monad. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If August Digital runs a second vault on Ethereum, split a smaller share there so both strategies count. Cost: about $$0.50 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; August Digital is listed 73 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $51–$65 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "August Digital records no token, holds $22.4M TVL on Monad, is growing fast (+78.0% in 7 days), and is listed 73 days ago (young) — the model values it at $20.5M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 2.31,
      "capital_usd": 50,
      "fees_usd": 7.5,
      "drop_usd": 5.97,
      "net_usd": -1.53,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 197,
      "slug": "alphagrowth",
      "name": "alphagrowth",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Unichain",
        "Ethereum",
        "Linea",
        "Monad"
      ],
      "tvl_usd": 5798353,
      "change_7d": -9.0719,
      "listed_at": "2025-10-03",
      "age_days": 407,
      "has_token": false,
      "implied_value_usd": 1320702,
      "value_mid_usd": 6763259,
      "value_low_usd": 250833,
      "value_high_usd": 6953853,
      "odds": 0.195,
      "rank_score": 1320702,
      "likelihood": 0.195,
      "ease": 3,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "waterneuron",
          "name": "WaterNeuron",
          "multiple": 0.186,
          "tvl_usd": 5926765,
          "mcap_usd": 1100868
        },
        {
          "slug": "gains-network",
          "name": "Gains Network",
          "multiple": 1.376,
          "tvl_usd": 5999311,
          "mcap_usd": 8257733
        },
        {
          "slug": "resolv-usr",
          "name": "Resolv USR",
          "multiple": 1.115,
          "tvl_usd": 6085254,
          "mcap_usd": 6786418
        },
        {
          "slug": "mansory",
          "name": "Mansory",
          "multiple": 1.007,
          "tvl_usd": 5502874,
          "mcap_usd": 5538701
        },
        {
          "slug": "superfluid",
          "name": "Superfluid",
          "multiple": 0.223,
          "tvl_usd": 5131538,
          "mcap_usd": 1142803
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "looped-hype",
          "name": "Looped Hype",
          "multiple": 0.999,
          "tvl_usd": 5045118,
          "mcap_usd": 5042491
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 194,
      "rank_p75": 198,
      "farm_steps": [
        "Open alphagrowth on Base and deposit $50 in stablecoins into its largest vault; read the strategy first — a curator vault holds other people’s assets under management, so check the fee (about 1% a year) and the withdrawal delay. Cost: about $$0.12 of gas on Base. Time: 1 hour.",
        "Leave the deposit for at least a month; curator vaults reward patience, and a withdrawal in week one reads as a tourist. alphagrowth is cooling (-9.1% in 7 days). Cost: about $$0.12 of gas on Base. Time: 30 minutes.",
        "Keep the vault shares in the same wallet; they are the proof of your deposit, and moving them can break snapshot eligibility. Cost: $0. Time: 15 minutes a month.",
        "If alphagrowth runs a second vault on Unichain, split a smaller share there so both strategies count. Cost: about $$0.12 of gas per chain. Time: 1 hour.",
        "Check the protocol’s docs for a token or points plan; alphagrowth is listed 2025-10-03 (established), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a month."
      ],
      "farm_plan": {
        "playbook": "curator",
        "cost_range": "about $50–$58 all-in ($50 position capital plus gas)",
        "effort": "medium",
        "cadence": "Monthly: hold the vault, re-check strategy monthly.",
        "risks": [
          "Vault fee drag (~1% a year)",
          "Withdrawal delays on curator vaults"
        ],
        "why_this_protocol": "alphagrowth records no token, holds $5.8M TVL on Base, is cooling (-9.1% in 7 days), and is listed 2025-10-03 (established) — the model values it at $6.8M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 1.72,
      "capital_usd": 50,
      "fees_usd": 5.6,
      "drop_usd": 22.78,
      "net_usd": 17.18,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 198,
      "slug": "monolith-market",
      "name": "Monolith Market",
      "category": "CDP",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 7156099,
      "change_7d": 162.8578,
      "listed_at": "2026-05-07",
      "age_days": 191,
      "has_token": false,
      "implied_value_usd": 1262637,
      "value_mid_usd": 9061941,
      "value_low_usd": 239805,
      "value_high_usd": 6648121,
      "odds": 0.139,
      "rank_score": 1262637,
      "likelihood": 0.139,
      "ease": 2,
      "confidence": "records-no-token",
      "peer_level": "size-curve",
      "comparables": [
        {
          "slug": "synapse-cross-chain-bridge",
          "name": "Synapse Cross Chain Bridge",
          "multiple": 3.62,
          "tvl_usd": 7139951,
          "mcap_usd": 25847462
        },
        {
          "slug": "fuel-bridge",
          "name": "Fuel Bridge",
          "multiple": 0.988,
          "tvl_usd": 7085071,
          "mcap_usd": 7003273
        },
        {
          "slug": "evaa-protocol",
          "name": "EVAA Protocol",
          "multiple": 1.027,
          "tvl_usd": 7022402,
          "mcap_usd": 7210372
        },
        {
          "slug": "morpheusai",
          "name": "MorpheusAI",
          "multiple": 0.888,
          "tvl_usd": 7577571,
          "mcap_usd": 6729517
        },
        {
          "slug": "rain",
          "name": "Rain",
          "multiple": 400.204,
          "tvl_usd": 6612528,
          "mcap_usd": 2646363290
        },
        {
          "slug": "symbiosis",
          "name": "Symbiosis",
          "multiple": 0.195,
          "tvl_usd": 7930429,
          "mcap_usd": 1549406
        },
        {
          "slug": "aura",
          "name": "Aura",
          "multiple": 0.191,
          "tvl_usd": 7933344,
          "mcap_usd": 1518557
        },
        {
          "slug": "osmosis-dex",
          "name": "Osmosis DEX",
          "multiple": 3.041,
          "tvl_usd": 7960647,
          "mcap_usd": 24209676
        }
      ],
      "flags": [
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 196,
      "rank_p75": 197,
      "farm_steps": [
        "Open Monolith Market on Ethereum and supply $50 in stablecoins as collateral; check the borrow rate and the liquidation threshold before you commit, and keep the health factor above 2. Cost: about $$4.00 of gas on Ethereum. Time: 1 hour.",
        "Borrow a small amount (under 30% of your collateral) and repay it within the week so the position shows real use; Monolith Market is growing fast (+162.9% in 7 days), so rates move — re-check before each borrow. Cost: about $$4.00 of gas on Ethereum. Time: 30 minutes.",
        "Leave the supply position open and top it up once if TVL keeps growing; a lending position held for weeks reads as a real user, not a one-day farmer. Cost: about $$4.00 of gas on Ethereum. Time: 15 minutes a week.",
        "If Monolith Market supports a second chain (Ethereum), open a smaller supply position there too, so both deployments count. Cost: about $$4.00 of gas per chain. Time: 1 hour.",
        "Track the protocol’s docs for a token or points announcement; Monolith Market is listed 191 days ago (young), so confirm the rules from the protocol itself before paying anyone for eligibility. Cost: $0. Time: 30 minutes a week."
      ],
      "farm_plan": {
        "playbook": "lending",
        "cost_range": "about $60–$95 all-in ($50 position capital plus gas)",
        "effort": "high",
        "cadence": "Weekly: check rates, one borrow-repay cycle a week.",
        "risks": [
          "Liquidation if the health factor falls",
          "Borrow-rate spikes when TVL moves fast"
        ],
        "why_this_protocol": "Monolith Market records no token, holds $7.2M TVL on Ethereum, is growing fast (+162.9% in 7 days), and is listed 191 days ago (young) — the model values it at $9.1M before odds."
      },
      "farm_verdict": "Verdict: SKIP — about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "farm_label": "SKIP",
      "net_per_hour": 7.69,
      "capital_usd": 50,
      "fees_usd": 25,
      "drop_usd": 17.64,
      "net_usd": -7.36,
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age + 4 age buckets, category, top-15 chains); expected = implied x odds"
      }
    }
  ]
};
