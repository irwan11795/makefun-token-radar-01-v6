window.RADAR = {
  "meta": {
    "asOf": "2026-11-14",
    "accounted": 758,
    "ranked": 198,
    "watchlist": 40,
    "floor_usd": 50000000,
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
    "oddsModel": "logistic P(records a token) on TVL, growth, age, category (758 protocols)",
    "oddsTwoSplit": {
      "ab": {
        "auc": 0.74,
        "brier": 0.205
      },
      "ba": {
        "auc": 0.747,
        "brier": 0.203
      }
    },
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
      "implied_value_usd": 68879258,
      "value_mid_usd": 106343561,
      "value_low_usd": 13081813,
      "value_high_usd": 362667804,
      "odds": 0.648,
      "rank_score": 68879258,
      "likelihood": 0.648,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 1,
      "rank_p75": 3,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $150 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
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
      "implied_value_usd": 64067802,
      "value_mid_usd": 110886045,
      "value_low_usd": 12168002,
      "value_high_usd": 337334193,
      "odds": 0.578,
      "rank_score": 64067802,
      "likelihood": 0.578,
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
      "rank_p25": 3,
      "rank_p75": 4,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $150 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 3,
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
      "implied_value_usd": 62408097,
      "value_mid_usd": 92621983,
      "value_low_usd": 11852785,
      "value_high_usd": 328595399,
      "odds": 0.674,
      "rank_score": 62408097,
      "likelihood": 0.674,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 1,
      "rank_p75": 7,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 4,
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
      "implied_value_usd": 57740301,
      "value_mid_usd": 147445538,
      "value_low_usd": 10966259,
      "value_high_usd": 304018199,
      "odds": 0.392,
      "rank_score": 57740301,
      "likelihood": 0.392,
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
      "rank_p75": 6,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $150 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 5,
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
      "implied_value_usd": 56257343,
      "value_mid_usd": 87719614,
      "value_low_usd": 10684610,
      "value_high_usd": 296210028,
      "odds": 0.641,
      "rank_score": 56257343,
      "likelihood": 0.641,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 4,
      "rank_p75": 6,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $150 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 6,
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
      "implied_value_usd": 51916836,
      "value_mid_usd": 59646350,
      "value_low_usd": 9860244,
      "value_high_usd": 273356095,
      "odds": 0.87,
      "rank_score": 51916836,
      "likelihood": 0.87,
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
      "rank_p25": 2,
      "rank_p75": 8,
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
      "farm_verdict": "Verdict: about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 7,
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
      "implied_value_usd": 44729852,
      "value_mid_usd": 114526100,
      "value_low_usd": 8495265,
      "value_high_usd": 235514689,
      "odds": 0.391,
      "rank_score": 44729852,
      "likelihood": 0.391,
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
      "rank_p25": 3,
      "rank_p75": 12,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 8,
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
      "implied_value_usd": 43003554,
      "value_mid_usd": 158336047,
      "value_low_usd": 8167400,
      "value_high_usd": 226425267,
      "odds": 0.272,
      "rank_score": 43003554,
      "likelihood": 0.272,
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
      "rank_p75": 8,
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
      "farm_verdict": "Verdict: about $5.88 net per active hour (gas + slippage; your $150 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 9,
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
      "implied_value_usd": 31329977,
      "value_mid_usd": 42670241,
      "value_low_usd": 5950309,
      "value_high_usd": 164960748,
      "odds": 0.734,
      "rank_score": 31329977,
      "likelihood": 0.734,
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
      "rank_p25": 9,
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
      "farm_verdict": "Verdict: about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 10,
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
      "implied_value_usd": 27293630,
      "value_mid_usd": 53623647,
      "value_low_usd": 5183711,
      "value_high_usd": 143708294,
      "odds": 0.509,
      "rank_score": 27293630,
      "likelihood": 0.509,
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
        "wide-band"
      ],
      "rank_p25": 8,
      "rank_p75": 25,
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
      "farm_verdict": "Verdict: about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 11,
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
      "implied_value_usd": 26474851,
      "value_mid_usd": 38450649,
      "value_low_usd": 5028205,
      "value_high_usd": 139397205,
      "odds": 0.689,
      "rank_score": 26474851,
      "likelihood": 0.689,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 11,
      "rank_p75": 14,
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
      "farm_verdict": "Verdict: about $1.71 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 12,
      "slug": "lightning-network",
      "name": "Lightning Network",
      "category": "Payments",
      "chains": [
        "Bitcoin"
      ],
      "tvl_usd": 217862346,
      "change_7d": -10.1445,
      "has_token": false,
      "implied_value_usd": 25752529,
      "value_mid_usd": 52813328,
      "value_low_usd": 4891019,
      "value_high_usd": 135593984,
      "odds": 0.488,
      "rank_score": 25752529,
      "likelihood": 0.488,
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
      "rank_p25": 9,
      "rank_p75": 26,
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
      "farm_verdict": "Verdict: about $5.00 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 13,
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
      "implied_value_usd": 24701735,
      "value_mid_usd": 57632850,
      "value_low_usd": 4691448,
      "value_high_usd": 130061273,
      "odds": 0.429,
      "rank_score": 24701735,
      "likelihood": 0.429,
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
      "rank_p75": 19,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 14,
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
      "implied_value_usd": 23126428,
      "value_mid_usd": 49056048,
      "value_low_usd": 4392260,
      "value_high_usd": 121766859,
      "odds": 0.471,
      "rank_score": 23126428,
      "likelihood": 0.471,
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
      "rank_p25": 13,
      "rank_p75": 22,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 15,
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
      "implied_value_usd": 23011313,
      "value_mid_usd": 38878552,
      "value_low_usd": 4370397,
      "value_high_usd": 121160745,
      "odds": 0.592,
      "rank_score": 23011313,
      "likelihood": 0.592,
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
      "rank_p25": 16,
      "rank_p75": 19,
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
      "farm_verdict": "Verdict: about $1.76 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 16,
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
      "implied_value_usd": 22819824,
      "value_mid_usd": 39784631,
      "value_low_usd": 4334028,
      "value_high_usd": 120152506,
      "odds": 0.574,
      "rank_score": 22819824,
      "likelihood": 0.574,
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
      "rank_p25": 15,
      "rank_p75": 22,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 17,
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
      "implied_value_usd": 22150759,
      "value_mid_usd": 38635569,
      "value_low_usd": 4206957,
      "value_high_usd": 116629701,
      "odds": 0.573,
      "rank_score": 22150759,
      "likelihood": 0.573,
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
      "rank_p25": 14,
      "rank_p75": 27,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 18,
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
      "implied_value_usd": 22048295,
      "value_mid_usd": 31504344,
      "value_low_usd": 4187497,
      "value_high_usd": 116090196,
      "odds": 0.7,
      "rank_score": 22048295,
      "likelihood": 0.7,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 16,
      "rank_p75": 24,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 19,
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
      "implied_value_usd": 21802532,
      "value_mid_usd": 36340796,
      "value_low_usd": 4140820,
      "value_high_usd": 114796190,
      "odds": 0.6,
      "rank_score": 21802532,
      "likelihood": 0.6,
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
        "wide-band"
      ],
      "rank_p25": 11,
      "rank_p75": 35,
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
      "farm_verdict": "Verdict: about $1.60 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 20,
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
      "implied_value_usd": 20880111,
      "value_mid_usd": 48556633,
      "value_low_usd": 3965631,
      "value_high_usd": 109939395,
      "odds": 0.43,
      "rank_score": 20880111,
      "likelihood": 0.43,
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
        "wide-band"
      ],
      "rank_p25": 18,
      "rank_p75": 24,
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
      "farm_verdict": "Verdict: about $5.88 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 21,
      "slug": "noble",
      "name": "Noble",
      "category": "Chain",
      "chains": [
        "Noble"
      ],
      "tvl_usd": 83040073,
      "change_7d": -5.2314,
      "has_token": false,
      "implied_value_usd": 20810783,
      "value_mid_usd": 32245962,
      "value_low_usd": 3952464,
      "value_high_usd": 109574366,
      "odds": 0.645,
      "rank_score": 20810783,
      "likelihood": 0.645,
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
      "rank_p25": 11,
      "rank_p75": 38,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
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
      "implied_value_usd": 20705683,
      "value_mid_usd": 49427781,
      "value_low_usd": 3932503,
      "value_high_usd": 109020984,
      "odds": 0.419,
      "rank_score": 20705683,
      "likelihood": 0.419,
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
        "wide-band"
      ],
      "rank_p25": 20,
      "rank_p75": 26,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 23,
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
      "implied_value_usd": 20460927,
      "value_mid_usd": 30902840,
      "value_low_usd": 3886018,
      "value_high_usd": 107732278,
      "odds": 0.662,
      "rank_score": 20460927,
      "likelihood": 0.662,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 21,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $100 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 24,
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
      "implied_value_usd": 20308933,
      "value_mid_usd": 36668780,
      "value_low_usd": 3857150,
      "value_high_usd": 106931990,
      "odds": 0.554,
      "rank_score": 20308933,
      "likelihood": 0.554,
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
        "wide-band"
      ],
      "rank_p25": 19,
      "rank_p75": 32,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 25,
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
      "implied_value_usd": 18788969,
      "value_mid_usd": 35240066,
      "value_low_usd": 3568473,
      "value_high_usd": 98928972,
      "odds": 0.533,
      "rank_score": 18788969,
      "likelihood": 0.533,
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
      "rank_p25": 25,
      "rank_p75": 28,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 26,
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
      "implied_value_usd": 18595474,
      "value_mid_usd": 42162617,
      "value_low_usd": 3531724,
      "value_high_usd": 97910168,
      "odds": 0.441,
      "rank_score": 18595474,
      "likelihood": 0.441,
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
        "wide-band"
      ],
      "rank_p25": 23,
      "rank_p75": 28,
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
      "farm_verdict": "Verdict: about $8.33 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 27,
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
      "implied_value_usd": 17290652,
      "value_mid_usd": 33729469,
      "value_low_usd": 3283907,
      "value_high_usd": 91039928,
      "odds": 0.513,
      "rank_score": 17290652,
      "likelihood": 0.513,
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
      "rank_p25": 22,
      "rank_p75": 42,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 28,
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
      "implied_value_usd": 17022372,
      "value_mid_usd": 35371144,
      "value_low_usd": 3232954,
      "value_high_usd": 89627363,
      "odds": 0.481,
      "rank_score": 17022372,
      "likelihood": 0.481,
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
        "wide-band"
      ],
      "rank_p25": 17,
      "rank_p75": 47,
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
      "farm_verdict": "Verdict: about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 29,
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
      "implied_value_usd": 16792429,
      "value_mid_usd": 37962498,
      "value_low_usd": 3189282,
      "value_high_usd": 88416650,
      "odds": 0.442,
      "rank_score": 16792429,
      "likelihood": 0.442,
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
        "wide-band"
      ],
      "rank_p25": 18,
      "rank_p75": 47,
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
      "farm_verdict": "Verdict: about $1.20 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 30,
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
      "implied_value_usd": 15969682,
      "value_mid_usd": 30452275,
      "value_low_usd": 3033023,
      "value_high_usd": 84084666,
      "odds": 0.524,
      "rank_score": 15969682,
      "likelihood": 0.524,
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
        "wide-band"
      ],
      "rank_p25": 26,
      "rank_p75": 43,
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
      "farm_verdict": "Verdict: about $7.14 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 31,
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
      "implied_value_usd": 15682842,
      "value_mid_usd": 32869288,
      "value_low_usd": 2978545,
      "value_high_usd": 82574377,
      "odds": 0.477,
      "rank_score": 15682842,
      "likelihood": 0.477,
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
        "wide-band"
      ],
      "rank_p25": 28,
      "rank_p75": 43,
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
      "farm_verdict": "Verdict: about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 32,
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
      "implied_value_usd": 15305156,
      "value_mid_usd": 23370262,
      "value_low_usd": 2906814,
      "value_high_usd": 80585757,
      "odds": 0.655,
      "rank_score": 15305156,
      "likelihood": 0.655,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 32,
      "rank_p75": 40,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 33,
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
      "implied_value_usd": 15169824,
      "value_mid_usd": 57599007,
      "value_low_usd": 2881111,
      "value_high_usd": 79873198,
      "odds": 0.263,
      "rank_score": 15169824,
      "likelihood": 0.263,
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
      "rank_p25": 33,
      "rank_p75": 42,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 34,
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
      "implied_value_usd": 14921748,
      "value_mid_usd": 34588910,
      "value_low_usd": 2833996,
      "value_high_usd": 78567013,
      "odds": 0.431,
      "rank_score": 14921748,
      "likelihood": 0.431,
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
        "wide-band"
      ],
      "rank_p25": 28,
      "rank_p75": 46,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 35,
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
      "implied_value_usd": 14884124,
      "value_mid_usd": 27243470,
      "value_low_usd": 2826850,
      "value_high_usd": 78368914,
      "odds": 0.546,
      "rank_score": 14884124,
      "likelihood": 0.546,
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
      "rank_p25": 33,
      "rank_p75": 42,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 36,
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
      "implied_value_usd": 14614432,
      "value_mid_usd": 23387743,
      "value_low_usd": 2775629,
      "value_high_usd": 76948911,
      "odds": 0.625,
      "rank_score": 14614432,
      "likelihood": 0.625,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 33,
      "rank_p75": 45,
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
      "farm_verdict": "Verdict: about $1.20 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 37,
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
      "implied_value_usd": 14575496,
      "value_mid_usd": 32134293,
      "value_low_usd": 2768234,
      "value_high_usd": 76743902,
      "odds": 0.454,
      "rank_score": 14575496,
      "likelihood": 0.454,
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
        "wide-band"
      ],
      "rank_p25": 33,
      "rank_p75": 45,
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
      "farm_verdict": "Verdict: about $1.88 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 38,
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
      "implied_value_usd": 14324594,
      "value_mid_usd": 26316280,
      "value_low_usd": 2720582,
      "value_high_usd": 75422839,
      "odds": 0.544,
      "rank_score": 14324594,
      "likelihood": 0.544,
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
      "rank_p25": 32,
      "rank_p75": 49,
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
      "farm_verdict": "Verdict: about $1.41 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 39,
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
      "implied_value_usd": 14107058,
      "value_mid_usd": 40949497,
      "value_low_usd": 2679266,
      "value_high_usd": 74277451,
      "odds": 0.344,
      "rank_score": 14107058,
      "likelihood": 0.344,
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
      "rank_p25": 32,
      "rank_p75": 56,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 40,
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
      "implied_value_usd": 14105351,
      "value_mid_usd": 28062759,
      "value_low_usd": 2678942,
      "value_high_usd": 74268462,
      "odds": 0.503,
      "rank_score": 14105351,
      "likelihood": 0.503,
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
        "wide-band"
      ],
      "rank_p25": 33,
      "rank_p75": 53,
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
      "farm_verdict": "Verdict: about $6.25 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 41,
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
      "implied_value_usd": 14077243,
      "value_mid_usd": 25093413,
      "value_low_usd": 2673604,
      "value_high_usd": 74120466,
      "odds": 0.561,
      "rank_score": 14077243,
      "likelihood": 0.561,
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
      "rank_p25": 30,
      "rank_p75": 52,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 42,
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
      "implied_value_usd": 13724286,
      "value_mid_usd": 21437659,
      "value_low_usd": 2606569,
      "value_high_usd": 72262054,
      "odds": 0.64,
      "rank_score": 13724286,
      "likelihood": 0.64,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 41,
      "rank_p75": 47,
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
      "farm_verdict": "Verdict: about $1.32 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 43,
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
      "implied_value_usd": 13551588,
      "value_mid_usd": 29741051,
      "value_low_usd": 2573769,
      "value_high_usd": 71352750,
      "odds": 0.456,
      "rank_score": 13551588,
      "likelihood": 0.456,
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
        "wide-band"
      ],
      "rank_p25": 36,
      "rank_p75": 58,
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
      "farm_verdict": "Verdict: about $2.14 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 44,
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
      "implied_value_usd": 13532883,
      "value_mid_usd": 25767026,
      "value_low_usd": 2570217,
      "value_high_usd": 71254266,
      "odds": 0.525,
      "rank_score": 13532883,
      "likelihood": 0.525,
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
      "rank_p25": 35,
      "rank_p75": 54,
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
      "farm_verdict": "Verdict: about $2.14 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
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
      "implied_value_usd": 13181782,
      "value_mid_usd": 23106872,
      "value_low_usd": 2503535,
      "value_high_usd": 69405625,
      "odds": 0.57,
      "rank_score": 13181782,
      "likelihood": 0.57,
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
      "rank_p25": 16,
      "rank_p75": 87,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 46,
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
      "implied_value_usd": 13078490,
      "value_mid_usd": 40682349,
      "value_low_usd": 2483917,
      "value_high_usd": 68861762,
      "odds": 0.321,
      "rank_score": 13078490,
      "likelihood": 0.321,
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
      "rank_p25": 41,
      "rank_p75": 55,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 47,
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
      "implied_value_usd": 12994747,
      "value_mid_usd": 26248979,
      "value_low_usd": 2468012,
      "value_high_usd": 68420834,
      "odds": 0.495,
      "rank_score": 12994747,
      "likelihood": 0.495,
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
        "wide-band"
      ],
      "rank_p25": 24,
      "rank_p75": 78,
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
      "farm_verdict": "Verdict: about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 48,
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
      "implied_value_usd": 12855482,
      "value_mid_usd": 33801972,
      "value_low_usd": 2441562,
      "value_high_usd": 67687565,
      "odds": 0.38,
      "rank_score": 12855482,
      "likelihood": 0.38,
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
      "rank_p25": 36,
      "rank_p75": 60,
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
      "farm_verdict": "Verdict: about $4.62 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 49,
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
      "implied_value_usd": 12766650,
      "value_mid_usd": 21260633,
      "value_low_usd": 2424691,
      "value_high_usd": 67219841,
      "odds": 0.6,
      "rank_score": 12766650,
      "likelihood": 0.6,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 48,
      "rank_p75": 51,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 50,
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
      "implied_value_usd": 12670724,
      "value_mid_usd": 39306323,
      "value_low_usd": 2406472,
      "value_high_usd": 66714768,
      "odds": 0.322,
      "rank_score": 12670724,
      "likelihood": 0.322,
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
      "rank_p25": 41,
      "rank_p75": 58,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 51,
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
      "implied_value_usd": 12410081,
      "value_mid_usd": 25556385,
      "value_low_usd": 2356970,
      "value_high_usd": 65342410,
      "odds": 0.486,
      "rank_score": 12410081,
      "likelihood": 0.486,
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
        "wide-band"
      ],
      "rank_p25": 44,
      "rank_p75": 59,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 52,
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
      "implied_value_usd": 11916897,
      "value_mid_usd": 20088583,
      "value_low_usd": 2263303,
      "value_high_usd": 62745666,
      "odds": 0.593,
      "rank_score": 11916897,
      "likelihood": 0.593,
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
      "rank_p25": 45,
      "rank_p75": 60,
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
      "farm_verdict": "Verdict: about $1.41 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 53,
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
      "implied_value_usd": 11873365,
      "value_mid_usd": 22734550,
      "value_low_usd": 2255035,
      "value_high_usd": 62516456,
      "odds": 0.522,
      "rank_score": 11873365,
      "likelihood": 0.522,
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
      "rank_p75": 61,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 54,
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
      "implied_value_usd": 10956236,
      "value_mid_usd": 17243743,
      "value_low_usd": 2080850,
      "value_high_usd": 57687529,
      "odds": 0.635,
      "rank_score": 10956236,
      "likelihood": 0.635,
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
      "rank_p25": 47,
      "rank_p75": 68,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 55,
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
      "implied_value_usd": 10877419,
      "value_mid_usd": 40129705,
      "value_low_usd": 2065881,
      "value_high_usd": 57272535,
      "odds": 0.271,
      "rank_score": 10877419,
      "likelihood": 0.271,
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
      "rank_p25": 42,
      "rank_p75": 85,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 56,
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
      "implied_value_usd": 10858459,
      "value_mid_usd": 22492643,
      "value_low_usd": 2062280,
      "value_high_usd": 57172705,
      "odds": 0.483,
      "rank_score": 10858459,
      "likelihood": 0.483,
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
        "wide-band"
      ],
      "rank_p25": 54,
      "rank_p75": 71,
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
      "farm_verdict": "Verdict: about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 57,
      "slug": "plasma-one",
      "name": "Plasma One",
      "category": "Crypto Card Issuer",
      "chains": [
        "Plasma"
      ],
      "tvl_usd": 31926318,
      "change_7d": 0.202,
      "has_token": false,
      "implied_value_usd": 10827212,
      "value_mid_usd": 19775531,
      "value_low_usd": 2056346,
      "value_high_usd": 57008180,
      "odds": 0.548,
      "rank_score": 10827212,
      "likelihood": 0.548,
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
      "rank_p25": 30,
      "rank_p75": 82,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 58,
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
      "implied_value_usd": 10706575,
      "value_mid_usd": 20279570,
      "value_low_usd": 2033434,
      "value_high_usd": 56372996,
      "odds": 0.528,
      "rank_score": 10706575,
      "likelihood": 0.528,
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
        "wide-band"
      ],
      "rank_p25": 48,
      "rank_p75": 72,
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
      "farm_verdict": "Verdict: about $1.32 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 59,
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
      "implied_value_usd": 10701740,
      "value_mid_usd": 28842399,
      "value_low_usd": 2032516,
      "value_high_usd": 56347539,
      "odds": 0.371,
      "rank_score": 10701740,
      "likelihood": 0.371,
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
      "rank_p25": 49,
      "rank_p75": 79,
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
      "farm_verdict": "Verdict: about $1.60 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 60,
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
      "implied_value_usd": 10692108,
      "value_mid_usd": 21550371,
      "value_low_usd": 2030686,
      "value_high_usd": 56296822,
      "odds": 0.496,
      "rank_score": 10692108,
      "likelihood": 0.496,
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
        "wide-band"
      ],
      "rank_p25": 59,
      "rank_p75": 64,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 61,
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
      "implied_value_usd": 10536483,
      "value_mid_usd": 18358278,
      "value_low_usd": 2001129,
      "value_high_usd": 55477414,
      "odds": 0.574,
      "rank_score": 10536483,
      "likelihood": 0.574,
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
      "rank_p25": 55,
      "rank_p75": 67,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 62,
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
      "implied_value_usd": 10526387,
      "value_mid_usd": 18234708,
      "value_low_usd": 1999212,
      "value_high_usd": 55424258,
      "odds": 0.577,
      "rank_score": 10526387,
      "likelihood": 0.577,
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
      "rank_p25": 61,
      "rank_p75": 65,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 63,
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
      "implied_value_usd": 10293132,
      "value_mid_usd": 18946397,
      "value_low_usd": 1954911,
      "value_high_usd": 54196108,
      "odds": 0.543,
      "rank_score": 10293132,
      "likelihood": 0.543,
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
      "rank_p25": 44,
      "rank_p75": 88,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 64,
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
      "implied_value_usd": 10165957,
      "value_mid_usd": 20732498,
      "value_low_usd": 1930757,
      "value_high_usd": 53526495,
      "odds": 0.49,
      "rank_score": 10165957,
      "likelihood": 0.49,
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
        "wide-band"
      ],
      "rank_p25": 55,
      "rank_p75": 74,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 65,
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
      "implied_value_usd": 9989353,
      "value_mid_usd": 16088908,
      "value_low_usd": 1897216,
      "value_high_usd": 52596628,
      "odds": 0.621,
      "rank_score": 9989353,
      "likelihood": 0.621,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 61,
      "rank_p75": 69,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 66,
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
      "implied_value_usd": 9870789,
      "value_mid_usd": 13211241,
      "value_low_usd": 1874698,
      "value_high_usd": 51972356,
      "odds": 0.747,
      "rank_score": 9870789,
      "likelihood": 0.747,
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
      "rank_p25": 56,
      "rank_p75": 75,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 67,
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
      "implied_value_usd": 9859806,
      "value_mid_usd": 20991665,
      "value_low_usd": 1872612,
      "value_high_usd": 51914529,
      "odds": 0.47,
      "rank_score": 9859806,
      "likelihood": 0.47,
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
        "wide-band"
      ],
      "rank_p25": 41,
      "rank_p75": 89,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 68,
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
      "implied_value_usd": 9796352,
      "value_mid_usd": 23253035,
      "value_low_usd": 1860561,
      "value_high_usd": 51580426,
      "odds": 0.421,
      "rank_score": 9796352,
      "likelihood": 0.421,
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
        "wide-band"
      ],
      "rank_p25": 13,
      "rank_p75": 165,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 69,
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
      "implied_value_usd": 9712531,
      "value_mid_usd": 28430204,
      "value_low_usd": 1844641,
      "value_high_usd": 51139084,
      "odds": 0.342,
      "rank_score": 9712531,
      "likelihood": 0.342,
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
      "rank_p25": 59,
      "rank_p75": 80,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 70,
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
      "implied_value_usd": 9573755,
      "value_mid_usd": 14105778,
      "value_low_usd": 1818284,
      "value_high_usd": 50408392,
      "odds": 0.679,
      "rank_score": 9573755,
      "likelihood": 0.679,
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
      "rank_p25": 50,
      "rank_p75": 84,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 71,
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
      "implied_value_usd": 9373221,
      "value_mid_usd": 36152256,
      "value_low_usd": 1780198,
      "value_high_usd": 49352529,
      "odds": 0.259,
      "rank_score": 9373221,
      "likelihood": 0.259,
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
      "rank_p25": 63,
      "rank_p75": 83,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 72,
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
      "implied_value_usd": 9209108,
      "value_mid_usd": 14408664,
      "value_low_usd": 1749029,
      "value_high_usd": 48488429,
      "odds": 0.639,
      "rank_score": 9209108,
      "likelihood": 0.639,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 64,
      "rank_p75": 78,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 73,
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
      "implied_value_usd": 8669230,
      "value_mid_usd": 12429406,
      "value_low_usd": 1646493,
      "value_high_usd": 45645827,
      "odds": 0.697,
      "rank_score": 8669230,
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
      "rank_p25": 63,
      "rank_p75": 89,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 74,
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
      "implied_value_usd": 8656390,
      "value_mid_usd": 22427766,
      "value_low_usd": 1644055,
      "value_high_usd": 45578219,
      "odds": 0.386,
      "rank_score": 8656390,
      "likelihood": 0.386,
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
      "rank_p25": 75,
      "rank_p75": 80,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 75,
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
      "implied_value_usd": 8635324,
      "value_mid_usd": 12657150,
      "value_low_usd": 1640054,
      "value_high_usd": 45467303,
      "odds": 0.682,
      "rank_score": 8635324,
      "likelihood": 0.682,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 69,
      "rank_p75": 84,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 76,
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
      "implied_value_usd": 8527763,
      "value_mid_usd": 13830714,
      "value_low_usd": 1619625,
      "value_high_usd": 44900962,
      "odds": 0.617,
      "rank_score": 8527763,
      "likelihood": 0.617,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 73,
      "rank_p75": 82,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 77,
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
      "implied_value_usd": 8309139,
      "value_mid_usd": 12597689,
      "value_low_usd": 1578103,
      "value_high_usd": 43749850,
      "odds": 0.66,
      "rank_score": 8309139,
      "likelihood": 0.66,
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
      "rank_p25": 66,
      "rank_p75": 92,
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
      "farm_verdict": "Verdict: about $1.58 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 78,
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
      "implied_value_usd": 8295941,
      "value_mid_usd": 10228396,
      "value_low_usd": 1575597,
      "value_high_usd": 43680356,
      "odds": 0.811,
      "rank_score": 8295941,
      "likelihood": 0.811,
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
      "rank_p25": 66,
      "rank_p75": 94,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 79,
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
      "implied_value_usd": 8236994,
      "value_mid_usd": 15851827,
      "value_low_usd": 1564401,
      "value_high_usd": 43369985,
      "odds": 0.52,
      "rank_score": 8236994,
      "likelihood": 0.52,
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
      "rank_p25": 72,
      "rank_p75": 89,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 80,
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
      "implied_value_usd": 8168156,
      "value_mid_usd": 15413035,
      "value_low_usd": 1551328,
      "value_high_usd": 43007538,
      "odds": 0.53,
      "rank_score": 8168156,
      "likelihood": 0.53,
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
      "rank_p25": 75,
      "rank_p75": 87,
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
      "farm_verdict": "Verdict: about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 81,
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
      "implied_value_usd": 8083975,
      "value_mid_usd": 12293969,
      "value_low_usd": 1535339,
      "value_high_usd": 42564299,
      "odds": 0.658,
      "rank_score": 8083975,
      "likelihood": 0.658,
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
      "rank_p25": 69,
      "rank_p75": 95,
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
      "farm_verdict": "Verdict: about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 82,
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
      "implied_value_usd": 8046050,
      "value_mid_usd": 13556807,
      "value_low_usd": 1528137,
      "value_high_usd": 42364614,
      "odds": 0.594,
      "rank_score": 8046050,
      "likelihood": 0.594,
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
      "rank_p25": 75,
      "rank_p75": 90,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 83,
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
      "implied_value_usd": 7815631,
      "value_mid_usd": 23027203,
      "value_low_usd": 1484375,
      "value_high_usd": 41151397,
      "odds": 0.339,
      "rank_score": 7815631,
      "likelihood": 0.339,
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
      "rank_p25": 64,
      "rank_p75": 112,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 84,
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
      "implied_value_usd": 7598914,
      "value_mid_usd": 11283209,
      "value_low_usd": 1443215,
      "value_high_usd": 40010326,
      "odds": 0.673,
      "rank_score": 7598914,
      "likelihood": 0.673,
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
      "rank_p25": 74,
      "rank_p75": 102,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 85,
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
      "implied_value_usd": 7564093,
      "value_mid_usd": 14167625,
      "value_low_usd": 1436602,
      "value_high_usd": 39826983,
      "odds": 0.534,
      "rank_score": 7564093,
      "likelihood": 0.534,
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
      "rank_p25": 64,
      "rank_p75": 114,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 86,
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
      "implied_value_usd": 7495393,
      "value_mid_usd": 40633059,
      "value_low_usd": 1423554,
      "value_high_usd": 39465257,
      "odds": 0.184,
      "rank_score": 7495393,
      "likelihood": 0.184,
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
      "rank_p25": 79,
      "rank_p75": 100,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $100 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 87,
      "slug": "set-protocol",
      "name": "Set Protocol",
      "category": "Indexes",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 10110428,
      "change_7d": -12.6978,
      "has_token": false,
      "implied_value_usd": 7436105,
      "value_mid_usd": 10982248,
      "value_low_usd": 1412294,
      "value_high_usd": 39153093,
      "odds": 0.677,
      "rank_score": 7436105,
      "likelihood": 0.677,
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
      "rank_p25": 57,
      "rank_p75": 118,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 88,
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
      "implied_value_usd": 7425150,
      "value_mid_usd": 14135856,
      "value_low_usd": 1410213,
      "value_high_usd": 39095411,
      "odds": 0.525,
      "rank_score": 7425150,
      "likelihood": 0.525,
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
      "rank_p25": 86,
      "rank_p75": 91,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 89,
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
      "implied_value_usd": 7391715,
      "value_mid_usd": 17253625,
      "value_low_usd": 1403863,
      "value_high_usd": 38919364,
      "odds": 0.428,
      "rank_score": 7391715,
      "likelihood": 0.428,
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
        "wide-band"
      ],
      "rank_p25": 85,
      "rank_p75": 94,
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
      "farm_verdict": "Verdict: about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 90,
      "slug": "abstract",
      "name": "Abstract",
      "category": "Chain",
      "chains": [
        "Ethereum"
      ],
      "tvl_usd": 9383801,
      "change_7d": -16.0928,
      "has_token": false,
      "implied_value_usd": 7262181,
      "value_mid_usd": 10571171,
      "value_low_usd": 1379261,
      "value_high_usd": 38237336,
      "odds": 0.687,
      "rank_score": 7262181,
      "likelihood": 0.687,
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
      "rank_p25": 61,
      "rank_p75": 123,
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
      "farm_verdict": "Verdict: about $8.33 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 91,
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
      "implied_value_usd": 7173221,
      "value_mid_usd": 17242309,
      "value_low_usd": 1362366,
      "value_high_usd": 37768936,
      "odds": 0.416,
      "rank_score": 7173221,
      "likelihood": 0.416,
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
        "wide-band"
      ],
      "rank_p25": 82,
      "rank_p75": 106,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 92,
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
      "implied_value_usd": 6966381,
      "value_mid_usd": 17869669,
      "value_low_usd": 1323082,
      "value_high_usd": 36679867,
      "odds": 0.39,
      "rank_score": 6966381,
      "likelihood": 0.39,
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
      "rank_p25": 53,
      "rank_p75": 163,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 93,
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
      "implied_value_usd": 6942776,
      "value_mid_usd": 12381415,
      "value_low_usd": 1318599,
      "value_high_usd": 36555584,
      "odds": 0.561,
      "rank_score": 6942776,
      "likelihood": 0.561,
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
      "rank_p25": 92,
      "rank_p75": 97,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 94,
      "slug": "kava-mint",
      "name": "Kava Mint",
      "category": "CDP",
      "chains": [
        "Kava"
      ],
      "tvl_usd": 10497149,
      "change_7d": -8.1034,
      "has_token": false,
      "implied_value_usd": 6904557,
      "value_mid_usd": 11195147,
      "value_low_usd": 1311340,
      "value_high_usd": 36354350,
      "odds": 0.617,
      "rank_score": 6904557,
      "likelihood": 0.617,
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
      "rank_p25": 65,
      "rank_p75": 131,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 95,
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
      "implied_value_usd": 6855783,
      "value_mid_usd": 15907411,
      "value_low_usd": 1302077,
      "value_high_usd": 36097541,
      "odds": 0.431,
      "rank_score": 6855783,
      "likelihood": 0.431,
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
        "wide-band"
      ],
      "rank_p25": 86,
      "rank_p75": 105,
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
      "farm_verdict": "Verdict: about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 96,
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
      "implied_value_usd": 6794061,
      "value_mid_usd": 11701365,
      "value_low_usd": 1290354,
      "value_high_usd": 35772555,
      "odds": 0.581,
      "rank_score": 6794061,
      "likelihood": 0.581,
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
      "rank_p25": 72,
      "rank_p75": 130,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 97,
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
      "implied_value_usd": 6770015,
      "value_mid_usd": 11199617,
      "value_low_usd": 1285787,
      "value_high_usd": 35645949,
      "odds": 0.604,
      "rank_score": 6770015,
      "likelihood": 0.604,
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
      "rank_p25": 76,
      "rank_p75": 127,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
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
      "implied_value_usd": 6731921,
      "value_mid_usd": 19432710,
      "value_low_usd": 1278552,
      "value_high_usd": 35445374,
      "odds": 0.346,
      "rank_score": 6731921,
      "likelihood": 0.346,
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
      "rank_p25": 88,
      "rank_p75": 110,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 99,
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
      "implied_value_usd": 6640236,
      "value_mid_usd": 12597622,
      "value_low_usd": 1261139,
      "value_high_usd": 34962625,
      "odds": 0.527,
      "rank_score": 6640236,
      "likelihood": 0.527,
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
      "rank_p25": 84,
      "rank_p75": 120,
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
      "farm_verdict": "Verdict: about $10.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 100,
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
      "implied_value_usd": 6635735,
      "value_mid_usd": 17906917,
      "value_low_usd": 1260284,
      "value_high_usd": 34938930,
      "odds": 0.371,
      "rank_score": 6635735,
      "likelihood": 0.371,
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
      "rank_p25": 79,
      "rank_p75": 127,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 101,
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
      "implied_value_usd": 6453753,
      "value_mid_usd": 7965868,
      "value_low_usd": 1225721,
      "value_high_usd": 33980744,
      "odds": 0.81,
      "rank_score": 6453753,
      "likelihood": 0.81,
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
      "rank_p25": 82,
      "rank_p75": 131,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 102,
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
      "implied_value_usd": 6387464,
      "value_mid_usd": 33917455,
      "value_low_usd": 1213132,
      "value_high_usd": 33631713,
      "odds": 0.188,
      "rank_score": 6387464,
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
      "rank_p25": 73,
      "rank_p75": 153,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 103,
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
      "implied_value_usd": 6316402,
      "value_mid_usd": 12346704,
      "value_low_usd": 1199635,
      "value_high_usd": 33257552,
      "odds": 0.512,
      "rank_score": 6316402,
      "likelihood": 0.512,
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
      "rank_p25": 99,
      "rank_p75": 107,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 104,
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
      "implied_value_usd": 6301309,
      "value_mid_usd": 14896780,
      "value_low_usd": 1196769,
      "value_high_usd": 33178084,
      "odds": 0.423,
      "rank_score": 6301309,
      "likelihood": 0.423,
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
        "wide-band"
      ],
      "rank_p25": 96,
      "rank_p75": 113,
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
      "farm_verdict": "Verdict: about $1.70 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 105,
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
      "implied_value_usd": 6224467,
      "value_mid_usd": 10496929,
      "value_low_usd": 1182175,
      "value_high_usd": 32773492,
      "odds": 0.593,
      "rank_score": 6224467,
      "likelihood": 0.593,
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
      "rank_p25": 92,
      "rank_p75": 119,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 106,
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
      "implied_value_usd": 6197899,
      "value_mid_usd": 15131697,
      "value_low_usd": 1177129,
      "value_high_usd": 32633604,
      "odds": 0.41,
      "rank_score": 6197899,
      "likelihood": 0.41,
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
        "wide-band"
      ],
      "rank_p25": 95,
      "rank_p75": 121,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 107,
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
      "implied_value_usd": 6139695,
      "value_mid_usd": 14481570,
      "value_low_usd": 1166074,
      "value_high_usd": 32327145,
      "odds": 0.424,
      "rank_score": 6139695,
      "likelihood": 0.424,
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
        "wide-band"
      ],
      "rank_p25": 99,
      "rank_p75": 116,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 108,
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
      "implied_value_usd": 5994673,
      "value_mid_usd": 10061756,
      "value_low_usd": 1138531,
      "value_high_usd": 31563564,
      "odds": 0.596,
      "rank_score": 5994673,
      "likelihood": 0.596,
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
      "rank_p25": 83,
      "rank_p75": 143,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 109,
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
      "implied_value_usd": 5988206,
      "value_mid_usd": 16070306,
      "value_low_usd": 1137303,
      "value_high_usd": 31529513,
      "odds": 0.373,
      "rank_score": 5988206,
      "likelihood": 0.373,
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
      "rank_p25": 104,
      "rank_p75": 117,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 110,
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
      "implied_value_usd": 5977834,
      "value_mid_usd": 9729096,
      "value_low_usd": 1135333,
      "value_high_usd": 31474901,
      "odds": 0.614,
      "rank_score": 5977834,
      "likelihood": 0.614,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 99,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 111,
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
      "implied_value_usd": 5880179,
      "value_mid_usd": 12248952,
      "value_low_usd": 1116786,
      "value_high_usd": 30960722,
      "odds": 0.48,
      "rank_score": 5880179,
      "likelihood": 0.48,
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
        "wide-band"
      ],
      "rank_p25": 100,
      "rank_p75": 128,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 112,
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
      "implied_value_usd": 5744713,
      "value_mid_usd": 13466808,
      "value_low_usd": 1091058,
      "value_high_usd": 30247458,
      "odds": 0.427,
      "rank_score": 5744713,
      "likelihood": 0.427,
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
        "wide-band"
      ],
      "rank_p25": 112,
      "rank_p75": 117,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 113,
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
      "implied_value_usd": 5729218,
      "value_mid_usd": 15550901,
      "value_low_usd": 1088115,
      "value_high_usd": 30165874,
      "odds": 0.368,
      "rank_score": 5729218,
      "likelihood": 0.368,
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
      "rank_p25": 109,
      "rank_p75": 124,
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
      "farm_verdict": "Verdict: about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 114,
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
      "implied_value_usd": 5723284,
      "value_mid_usd": 13662344,
      "value_low_usd": 1086988,
      "value_high_usd": 30134626,
      "odds": 0.419,
      "rank_score": 5723284,
      "likelihood": 0.419,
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
        "wide-band"
      ],
      "rank_p25": 99,
      "rank_p75": 137,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 115,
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
      "implied_value_usd": 5715780,
      "value_mid_usd": 11047488,
      "value_low_usd": 1085563,
      "value_high_usd": 30095117,
      "odds": 0.517,
      "rank_score": 5715780,
      "likelihood": 0.517,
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
      "rank_p25": 111,
      "rank_p75": 120,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 116,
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
      "implied_value_usd": 5707932,
      "value_mid_usd": 9517544,
      "value_low_usd": 1084072,
      "value_high_usd": 30053798,
      "odds": 0.6,
      "rank_score": 5707932,
      "likelihood": 0.6,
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
      "rank_p25": 100,
      "rank_p75": 134,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 117,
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
      "implied_value_usd": 5653801,
      "value_mid_usd": 14942057,
      "value_low_usd": 1073792,
      "value_high_usd": 29768781,
      "odds": 0.378,
      "rank_score": 5653801,
      "likelihood": 0.378,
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
      "rank_p25": 102,
      "rank_p75": 136,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 118,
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
      "implied_value_usd": 5643051,
      "value_mid_usd": 19232312,
      "value_low_usd": 1071750,
      "value_high_usd": 29712181,
      "odds": 0.293,
      "rank_score": 5643051,
      "likelihood": 0.293,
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
      "rank_p25": 109,
      "rank_p75": 127,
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
      "farm_verdict": "Verdict: about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 119,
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
      "implied_value_usd": 5626855,
      "value_mid_usd": 12782921,
      "value_low_usd": 1068674,
      "value_high_usd": 29626902,
      "odds": 0.44,
      "rank_score": 5626855,
      "likelihood": 0.44,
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
        "wide-band"
      ],
      "rank_p25": 106,
      "rank_p75": 130,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 120,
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
      "implied_value_usd": 5602283,
      "value_mid_usd": 13269478,
      "value_low_usd": 1064007,
      "value_high_usd": 29497525,
      "odds": 0.422,
      "rank_score": 5602283,
      "likelihood": 0.422,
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
        "wide-band"
      ],
      "rank_p25": 111,
      "rank_p75": 127,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 121,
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
      "implied_value_usd": 5545593,
      "value_mid_usd": 10193161,
      "value_low_usd": 1053240,
      "value_high_usd": 29199036,
      "odds": 0.544,
      "rank_score": 5545593,
      "likelihood": 0.544,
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
      "rank_p25": 114,
      "rank_p75": 126,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 122,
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
      "implied_value_usd": 5529857,
      "value_mid_usd": 14680904,
      "value_low_usd": 1050252,
      "value_high_usd": 29116184,
      "odds": 0.377,
      "rank_score": 5529857,
      "likelihood": 0.377,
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
      "rank_p25": 118,
      "rank_p75": 125,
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
      "farm_verdict": "Verdict: about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 123,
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
      "implied_value_usd": 5494601,
      "value_mid_usd": 8191756,
      "value_low_usd": 1043556,
      "value_high_usd": 28930550,
      "odds": 0.671,
      "rank_score": 5494601,
      "likelihood": 0.671,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 103,
      "rank_p75": 135,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 124,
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
      "implied_value_usd": 5481461,
      "value_mid_usd": 11780112,
      "value_low_usd": 1041060,
      "value_high_usd": 28861364,
      "odds": 0.465,
      "rank_score": 5481461,
      "likelihood": 0.465,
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
        "wide-band"
      ],
      "rank_p25": 117,
      "rank_p75": 126,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 125,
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
      "implied_value_usd": 5465573,
      "value_mid_usd": 18484304,
      "value_low_usd": 1038043,
      "value_high_usd": 28777712,
      "odds": 0.296,
      "rank_score": 5465573,
      "likelihood": 0.296,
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
      "rank_p25": 115,
      "rank_p75": 130,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 126,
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
      "implied_value_usd": 5464868,
      "value_mid_usd": 11304265,
      "value_low_usd": 1037909,
      "value_high_usd": 28773999,
      "odds": 0.483,
      "rank_score": 5464868,
      "likelihood": 0.483,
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
      "rank_p25": 108,
      "rank_p75": 132,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 127,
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
      "implied_value_usd": 5369577,
      "value_mid_usd": 13945391,
      "value_low_usd": 1019811,
      "value_high_usd": 28272268,
      "odds": 0.385,
      "rank_score": 5369577,
      "likelihood": 0.385,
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
      "rank_p25": 104,
      "rank_p75": 151,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 128,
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
      "implied_value_usd": 5280397,
      "value_mid_usd": 8577673,
      "value_low_usd": 1002873,
      "value_high_usd": 27802711,
      "odds": 0.616,
      "rank_score": 5280397,
      "likelihood": 0.616,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 120,
      "rank_p75": 130,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 129,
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
      "implied_value_usd": 5279466,
      "value_mid_usd": 12103891,
      "value_low_usd": 1002696,
      "value_high_usd": 27797805,
      "odds": 0.436,
      "rank_score": 5279466,
      "likelihood": 0.436,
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
      "rank_p25": 100,
      "rank_p75": 143,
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
      "farm_verdict": "Verdict: about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 130,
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
      "implied_value_usd": 5248768,
      "value_mid_usd": 8453837,
      "value_low_usd": 996866,
      "value_high_usd": 27636175,
      "odds": 0.621,
      "rank_score": 5248768,
      "likelihood": 0.621,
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
      "rank_p25": 96,
      "rank_p75": 146,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 131,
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
      "implied_value_usd": 5189453,
      "value_mid_usd": 11324020,
      "value_low_usd": 985601,
      "value_high_usd": 27323865,
      "odds": 0.458,
      "rank_score": 5189453,
      "likelihood": 0.458,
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
        "wide-band"
      ],
      "rank_p25": 111,
      "rank_p75": 139,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 132,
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
      "implied_value_usd": 5141753,
      "value_mid_usd": 20698266,
      "value_low_usd": 976541,
      "value_high_usd": 27072712,
      "odds": 0.248,
      "rank_score": 5141753,
      "likelihood": 0.248,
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
      "rank_p25": 93,
      "rank_p75": 168,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 133,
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
      "implied_value_usd": 4966009,
      "value_mid_usd": 9687371,
      "value_low_usd": 943164,
      "value_high_usd": 26147374,
      "odds": 0.513,
      "rank_score": 4966009,
      "likelihood": 0.513,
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
      "rank_p25": 99,
      "rank_p75": 167,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 134,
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
      "implied_value_usd": 4958135,
      "value_mid_usd": 9808371,
      "value_low_usd": 941668,
      "value_high_usd": 26105914,
      "odds": 0.506,
      "rank_score": 4958135,
      "likelihood": 0.506,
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
      "rank_p25": 132,
      "rank_p75": 136,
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
      "farm_verdict": "Verdict: about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 135,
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
      "implied_value_usd": 4904040,
      "value_mid_usd": 11196942,
      "value_low_usd": 931394,
      "value_high_usd": 25821089,
      "odds": 0.438,
      "rank_score": 4904040,
      "likelihood": 0.438,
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
        "wide-band"
      ],
      "rank_p25": 103,
      "rank_p75": 169,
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
      "farm_verdict": "Verdict: about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 136,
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
      "implied_value_usd": 4898923,
      "value_mid_usd": 10532588,
      "value_low_usd": 930422,
      "value_high_usd": 25794145,
      "odds": 0.465,
      "rank_score": 4898923,
      "likelihood": 0.465,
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
        "wide-band"
      ],
      "rank_p25": 132,
      "rank_p75": 138,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 137,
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
      "implied_value_usd": 4863311,
      "value_mid_usd": 20688419,
      "value_low_usd": 923659,
      "value_high_usd": 25606642,
      "odds": 0.235,
      "rank_score": 4863311,
      "likelihood": 0.235,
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
      "rank_p25": 106,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 138,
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
      "implied_value_usd": 4854523,
      "value_mid_usd": 15811047,
      "value_low_usd": 921990,
      "value_high_usd": 25560366,
      "odds": 0.307,
      "rank_score": 4854523,
      "likelihood": 0.307,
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
      "rank_p25": 109,
      "rank_p75": 165,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 139,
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
      "implied_value_usd": 4847603,
      "value_mid_usd": 13929421,
      "value_low_usd": 920675,
      "value_high_usd": 25523932,
      "odds": 0.348,
      "rank_score": 4847603,
      "likelihood": 0.348,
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
      "rank_p25": 126,
      "rank_p75": 143,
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
      "farm_verdict": "Verdict: about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 140,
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
      "implied_value_usd": 4841742,
      "value_mid_usd": 14421140,
      "value_low_usd": 919562,
      "value_high_usd": 25493071,
      "odds": 0.336,
      "rank_score": 4841742,
      "likelihood": 0.336,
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
      "rank_p25": 79,
      "rank_p75": 184,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 141,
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
      "implied_value_usd": 4837029,
      "value_mid_usd": 8788134,
      "value_low_usd": 918667,
      "value_high_usd": 25468255,
      "odds": 0.55,
      "rank_score": 4837029,
      "likelihood": 0.55,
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
      "rank_p25": 114,
      "rank_p75": 147,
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
      "farm_verdict": "Verdict: about $2.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 142,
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
      "implied_value_usd": 4807929,
      "value_mid_usd": 11018402,
      "value_low_usd": 913140,
      "value_high_usd": 25315038,
      "odds": 0.436,
      "rank_score": 4807929,
      "likelihood": 0.436,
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
        "wide-band"
      ],
      "rank_p25": 122,
      "rank_p75": 144,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 143,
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
      "implied_value_usd": 4699935,
      "value_mid_usd": 7032896,
      "value_low_usd": 892630,
      "value_high_usd": 24746421,
      "odds": 0.668,
      "rank_score": 4699935,
      "likelihood": 0.668,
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
      "rank_p25": 102,
      "rank_p75": 164,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 144,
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
      "implied_value_usd": 4618222,
      "value_mid_usd": 8003430,
      "value_low_usd": 877110,
      "value_high_usd": 24316181,
      "odds": 0.577,
      "rank_score": 4618222,
      "likelihood": 0.577,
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
      "rank_p25": 137,
      "rank_p75": 146,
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
      "farm_verdict": "Verdict: about $1.85 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 145,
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
      "implied_value_usd": 4568107,
      "value_mid_usd": 11899033,
      "value_low_usd": 867592,
      "value_high_usd": 24052313,
      "odds": 0.384,
      "rank_score": 4568107,
      "likelihood": 0.384,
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
        "low-odds",
        "wide-band"
      ],
      "rank_p25": 117,
      "rank_p75": 156,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 146,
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
      "implied_value_usd": 4514019,
      "value_mid_usd": 12541406,
      "value_low_usd": 857320,
      "value_high_usd": 23767523,
      "odds": 0.36,
      "rank_score": 4514019,
      "likelihood": 0.36,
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
      "rank_p25": 141,
      "rank_p75": 148,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 147,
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
      "implied_value_usd": 4499028,
      "value_mid_usd": 9898952,
      "value_low_usd": 854473,
      "value_high_usd": 23688590,
      "odds": 0.454,
      "rank_score": 4499028,
      "likelihood": 0.454,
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
        "wide-band"
      ],
      "rank_p25": 124,
      "rank_p75": 165,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 148,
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
      "implied_value_usd": 4487536,
      "value_mid_usd": 7024874,
      "value_low_usd": 852290,
      "value_high_usd": 23628083,
      "odds": 0.639,
      "rank_score": 4487536,
      "likelihood": 0.639,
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
      "rank_p25": 121,
      "rank_p75": 156,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 149,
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
      "implied_value_usd": 4401323,
      "value_mid_usd": 7988853,
      "value_low_usd": 835916,
      "value_high_usd": 23174149,
      "odds": 0.551,
      "rank_score": 4401323,
      "likelihood": 0.551,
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
      "rank_p25": 139,
      "rank_p75": 149,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 150,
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
      "implied_value_usd": 4346843,
      "value_mid_usd": 7581055,
      "value_low_usd": 825569,
      "value_high_usd": 22887297,
      "odds": 0.573,
      "rank_score": 4346843,
      "likelihood": 0.573,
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
      "rank_p25": 138,
      "rank_p75": 152,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 151,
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
      "implied_value_usd": 4277525,
      "value_mid_usd": 6712180,
      "value_low_usd": 812404,
      "value_high_usd": 22522317,
      "odds": 0.637,
      "rank_score": 4277525,
      "likelihood": 0.637,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 142,
      "rank_p75": 153,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 152,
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
      "implied_value_usd": 4262048,
      "value_mid_usd": 9232510,
      "value_low_usd": 809465,
      "value_high_usd": 22440829,
      "odds": 0.462,
      "rank_score": 4262048,
      "likelihood": 0.462,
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
      "rank_p25": 122,
      "rank_p75": 167,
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
      "farm_verdict": "Verdict: about $2.50 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 153,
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
      "implied_value_usd": 4259178,
      "value_mid_usd": 12947553,
      "value_low_usd": 808919,
      "value_high_usd": 22425718,
      "odds": 0.329,
      "rank_score": 4259178,
      "likelihood": 0.329,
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
      "rank_p25": 134,
      "rank_p75": 163,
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
      "farm_verdict": "Verdict: about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 154,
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
      "implied_value_usd": 4198566,
      "value_mid_usd": 9074872,
      "value_low_usd": 797408,
      "value_high_usd": 22106579,
      "odds": 0.463,
      "rank_score": 4198566,
      "likelihood": 0.463,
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
      "rank_p25": 134,
      "rank_p75": 163,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 155,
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
      "implied_value_usd": 4104614,
      "value_mid_usd": 10605624,
      "value_low_usd": 779564,
      "value_high_usd": 21611894,
      "odds": 0.387,
      "rank_score": 4104614,
      "likelihood": 0.387,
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
      "rank_p25": 146,
      "rank_p75": 159,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 156,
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
      "implied_value_usd": 4066656,
      "value_mid_usd": 9176055,
      "value_low_usd": 772355,
      "value_high_usd": 21412035,
      "odds": 0.443,
      "rank_score": 4066656,
      "likelihood": 0.443,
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
      "rank_p25": 144,
      "rank_p75": 163,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 157,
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
      "implied_value_usd": 3983893,
      "value_mid_usd": 6557996,
      "value_low_usd": 756636,
      "value_high_usd": 20976265,
      "odds": 0.607,
      "rank_score": 3983893,
      "likelihood": 0.607,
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
        "high-odds",
        "wide-band"
      ],
      "rank_p25": 150,
      "rank_p75": 161,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 158,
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
      "implied_value_usd": 3969640,
      "value_mid_usd": 9372039,
      "value_low_usd": 753929,
      "value_high_usd": 20901221,
      "odds": 0.424,
      "rank_score": 3969640,
      "likelihood": 0.424,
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
        "wide-band"
      ],
      "rank_p25": 152,
      "rank_p75": 161,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 159,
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
      "implied_value_usd": 3936836,
      "value_mid_usd": 7962529,
      "value_low_usd": 747699,
      "value_high_usd": 20728498,
      "odds": 0.494,
      "rank_score": 3936836,
      "likelihood": 0.494,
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
        "wide-band"
      ],
      "rank_p25": 143,
      "rank_p75": 167,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 160,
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
      "implied_value_usd": 3891128,
      "value_mid_usd": 9116802,
      "value_low_usd": 739018,
      "value_high_usd": 20487834,
      "odds": 0.427,
      "rank_score": 3891128,
      "likelihood": 0.427,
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
      "rank_p25": 142,
      "rank_p75": 170,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 161,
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
      "implied_value_usd": 3886082,
      "value_mid_usd": 8412175,
      "value_low_usd": 738060,
      "value_high_usd": 20461267,
      "odds": 0.462,
      "rank_score": 3886082,
      "likelihood": 0.462,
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
        "wide-band"
      ],
      "rank_p25": 156,
      "rank_p75": 161,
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
      "farm_verdict": "Verdict: about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 162,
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
      "implied_value_usd": 3858222,
      "value_mid_usd": 10444813,
      "value_low_usd": 732768,
      "value_high_usd": 20314577,
      "odds": 0.369,
      "rank_score": 3858222,
      "likelihood": 0.369,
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
      "rank_p25": 157,
      "rank_p75": 163,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 163,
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
      "implied_value_usd": 3849702,
      "value_mid_usd": 12347273,
      "value_low_usd": 731150,
      "value_high_usd": 20269714,
      "odds": 0.312,
      "rank_score": 3849702,
      "likelihood": 0.312,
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
      "rank_p25": 131,
      "rank_p75": 182,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 164,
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
      "implied_value_usd": 3798384,
      "value_mid_usd": 8516366,
      "value_low_usd": 721404,
      "value_high_usd": 19999513,
      "odds": 0.446,
      "rank_score": 3798384,
      "likelihood": 0.446,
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
        "wide-band"
      ],
      "rank_p25": 154,
      "rank_p75": 168,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 165,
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
      "implied_value_usd": 3706953,
      "value_mid_usd": 20436775,
      "value_low_usd": 704039,
      "value_high_usd": 19518105,
      "odds": 0.181,
      "rank_score": 3706953,
      "likelihood": 0.181,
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
      "rank_p25": 144,
      "rank_p75": 177,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 166,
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
      "implied_value_usd": 3612856,
      "value_mid_usd": 11580700,
      "value_low_usd": 686167,
      "value_high_usd": 19022659,
      "odds": 0.312,
      "rank_score": 3612856,
      "likelihood": 0.312,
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
      "rank_p25": 155,
      "rank_p75": 175,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 167,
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
      "implied_value_usd": 3602669,
      "value_mid_usd": 8186586,
      "value_low_usd": 684233,
      "value_high_usd": 18969020,
      "odds": 0.44,
      "rank_score": 3602669,
      "likelihood": 0.44,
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
        "wide-band"
      ],
      "rank_p25": 155,
      "rank_p75": 172,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 168,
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
      "implied_value_usd": 3576553,
      "value_mid_usd": 6764422,
      "value_low_usd": 679273,
      "value_high_usd": 18831513,
      "odds": 0.529,
      "rank_score": 3576553,
      "likelihood": 0.529,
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
      "rank_p25": 149,
      "rank_p75": 177,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 169,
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
      "implied_value_usd": 3493953,
      "value_mid_usd": 7704117,
      "value_low_usd": 663585,
      "value_high_usd": 18396602,
      "odds": 0.454,
      "rank_score": 3493953,
      "likelihood": 0.454,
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
        "wide-band"
      ],
      "rank_p25": 146,
      "rank_p75": 181,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 170,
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
      "implied_value_usd": 3462127,
      "value_mid_usd": 5681475,
      "value_low_usd": 657540,
      "value_high_usd": 18229031,
      "odds": 0.609,
      "rank_score": 3462127,
      "likelihood": 0.609,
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
      "rank_p25": 146,
      "rank_p75": 183,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 171,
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
      "implied_value_usd": 3432213,
      "value_mid_usd": 8407782,
      "value_low_usd": 651859,
      "value_high_usd": 18071524,
      "odds": 0.408,
      "rank_score": 3432213,
      "likelihood": 0.408,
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
        "wide-band"
      ],
      "rank_p25": 164,
      "rank_p75": 174,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 172,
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
      "implied_value_usd": 3428690,
      "value_mid_usd": 7126231,
      "value_low_usd": 651190,
      "value_high_usd": 18052977,
      "odds": 0.481,
      "rank_score": 3428690,
      "likelihood": 0.481,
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
        "wide-band"
      ],
      "rank_p25": 164,
      "rank_p75": 172,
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
      "farm_verdict": "Verdict: about $2.24 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 173,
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
      "implied_value_usd": 3359094,
      "value_mid_usd": 5324136,
      "value_low_usd": 637972,
      "value_high_usd": 17686534,
      "odds": 0.631,
      "rank_score": 3359094,
      "likelihood": 0.631,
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
      "rank_p25": 140,
      "rank_p75": 188,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). strong candidate — the model gives this launch better-than-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 174,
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
      "implied_value_usd": 3320294,
      "value_mid_usd": 7838913,
      "value_low_usd": 630603,
      "value_high_usd": 17482239,
      "odds": 0.424,
      "rank_score": 3320294,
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
      "rank_p25": 159,
      "rank_p75": 180,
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
      "farm_verdict": "Verdict: about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 175,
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
      "implied_value_usd": 3254114,
      "value_mid_usd": 10111341,
      "value_low_usd": 618034,
      "value_high_usd": 17133784,
      "odds": 0.322,
      "rank_score": 3254114,
      "likelihood": 0.322,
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
      "rank_p25": 157,
      "rank_p75": 186,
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
      "farm_verdict": "Verdict: about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 176,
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
      "implied_value_usd": 3252628,
      "value_mid_usd": 9689110,
      "value_low_usd": 617752,
      "value_high_usd": 17125959,
      "odds": 0.336,
      "rank_score": 3252628,
      "likelihood": 0.336,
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
      "rank_p25": 161,
      "rank_p75": 181,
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
      "farm_verdict": "Verdict: about $2.04 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 177,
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
      "implied_value_usd": 3208727,
      "value_mid_usd": 10868279,
      "value_low_usd": 609414,
      "value_high_usd": 16894811,
      "odds": 0.295,
      "rank_score": 3208727,
      "likelihood": 0.295,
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
      "rank_p25": 154,
      "rank_p75": 185,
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
      "farm_verdict": "Verdict: about $5.00 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 178,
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
      "implied_value_usd": 3174811,
      "value_mid_usd": 5488236,
      "value_low_usd": 602972,
      "value_high_usd": 16716235,
      "odds": 0.578,
      "rank_score": 3174811,
      "likelihood": 0.578,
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
      "rank_p25": 167,
      "rank_p75": 181,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 179,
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
      "implied_value_usd": 3115632,
      "value_mid_usd": 7444488,
      "value_low_usd": 591733,
      "value_high_usd": 16404640,
      "odds": 0.419,
      "rank_score": 3115632,
      "likelihood": 0.419,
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
      "rank_p25": 162,
      "rank_p75": 185,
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
      "farm_verdict": "Verdict: about $3.00 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 180,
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
      "implied_value_usd": 3073987,
      "value_mid_usd": 5331959,
      "value_low_usd": 583823,
      "value_high_usd": 16185365,
      "odds": 0.577,
      "rank_score": 3073987,
      "likelihood": 0.577,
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
      "rank_p25": 155,
      "rank_p75": 192,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). worth farming — the model gives this launch near-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 181,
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
      "implied_value_usd": 3066638,
      "value_mid_usd": 10592066,
      "value_low_usd": 582428,
      "value_high_usd": 16146673,
      "odds": 0.29,
      "rank_score": 3066638,
      "likelihood": 0.29,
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
      "rank_p25": 150,
      "rank_p75": 189,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 182,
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
      "implied_value_usd": 2866639,
      "value_mid_usd": 9654693,
      "value_low_usd": 544443,
      "value_high_usd": 15093622,
      "odds": 0.297,
      "rank_score": 2866639,
      "likelihood": 0.297,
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
      "rank_p25": 178,
      "rank_p75": 182,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 183,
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
      "implied_value_usd": 2844651,
      "value_mid_usd": 7414520,
      "value_low_usd": 540267,
      "value_high_usd": 14977853,
      "odds": 0.384,
      "rank_score": 2844651,
      "likelihood": 0.384,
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
      "rank_p25": 177,
      "rank_p75": 183,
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
      "farm_verdict": "Verdict: about $2.40 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 184,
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
      "implied_value_usd": 2811246,
      "value_mid_usd": 7305363,
      "value_low_usd": 533923,
      "value_high_usd": 14801964,
      "odds": 0.385,
      "rank_score": 2811246,
      "likelihood": 0.385,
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
      "rank_p25": 176,
      "rank_p75": 185,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 185,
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
      "implied_value_usd": 2748395,
      "value_mid_usd": 8211137,
      "value_low_usd": 521986,
      "value_high_usd": 14471037,
      "odds": 0.335,
      "rank_score": 2748395,
      "likelihood": 0.335,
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
      "rank_p25": 178,
      "rank_p75": 188,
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
      "farm_verdict": "Verdict: about $4.62 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 186,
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
      "implied_value_usd": 2733672,
      "value_mid_usd": 9157469,
      "value_low_usd": 519190,
      "value_high_usd": 14393519,
      "odds": 0.299,
      "rank_score": 2733672,
      "likelihood": 0.299,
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
      "rank_p25": 177,
      "rank_p75": 186,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 187,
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
      "implied_value_usd": 2667512,
      "value_mid_usd": 14956055,
      "value_low_usd": 506624,
      "value_high_usd": 14045167,
      "odds": 0.178,
      "rank_score": 2667512,
      "likelihood": 0.178,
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
      "rank_p25": 174,
      "rank_p75": 188,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 188,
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
      "implied_value_usd": 2604495,
      "value_mid_usd": 10657592,
      "value_low_usd": 494656,
      "value_high_usd": 13713365,
      "odds": 0.244,
      "rank_score": 2604495,
      "likelihood": 0.244,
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
      "rank_p25": 180,
      "rank_p75": 190,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 189,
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
      "implied_value_usd": 2546207,
      "value_mid_usd": 14079827,
      "value_low_usd": 483585,
      "value_high_usd": 13406462,
      "odds": 0.181,
      "rank_score": 2546207,
      "likelihood": 0.181,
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
      "rank_p25": 171,
      "rank_p75": 191,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 190,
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
      "implied_value_usd": 2387907,
      "value_mid_usd": 9862586,
      "value_low_usd": 453520,
      "value_high_usd": 12572974,
      "odds": 0.242,
      "rank_score": 2387907,
      "likelihood": 0.242,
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
      "rank_p25": 175,
      "rank_p75": 193,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 191,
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
      "implied_value_usd": 2216477,
      "value_mid_usd": 20268156,
      "value_low_usd": 420962,
      "value_high_usd": 11670349,
      "odds": 0.109,
      "rank_score": 2216477,
      "likelihood": 0.109,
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
      "rank_p25": 180,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 192,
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
      "implied_value_usd": 1988446,
      "value_mid_usd": 12127812,
      "value_low_usd": 377653,
      "value_high_usd": 10469702,
      "odds": 0.164,
      "rank_score": 1988446,
      "likelihood": 0.164,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 193,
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
      "implied_value_usd": 1969022,
      "value_mid_usd": 7372223,
      "value_low_usd": 373964,
      "value_high_usd": 10367429,
      "odds": 0.267,
      "rank_score": 1969022,
      "likelihood": 0.267,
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
      "rank_p25": 188,
      "rank_p75": 193,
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
      "farm_verdict": "Verdict: about $1.57 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 194,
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
      "implied_value_usd": 1919938,
      "value_mid_usd": 5631497,
      "value_low_usd": 364642,
      "value_high_usd": 10108988,
      "odds": 0.341,
      "rank_score": 1919938,
      "likelihood": 0.341,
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
      "rank_p25": 187,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 195,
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
      "implied_value_usd": 1568018,
      "value_mid_usd": 6763259,
      "value_low_usd": 297804,
      "value_high_usd": 8256039,
      "odds": 0.232,
      "rank_score": 1568018,
      "likelihood": 0.232,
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
      "rank_p25": 193,
      "rank_p75": 195,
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
      "farm_verdict": "Verdict: about $1.72 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 196,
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
      "implied_value_usd": 1402356,
      "value_mid_usd": 9601637,
      "value_low_usd": 266341,
      "value_high_usd": 7383784,
      "odds": 0.146,
      "rank_score": 1402356,
      "likelihood": 0.146,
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
      "rank_p25": 195,
      "rank_p75": 198,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 197,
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
      "implied_value_usd": 1369689,
      "value_mid_usd": 9061941,
      "value_low_usd": 260137,
      "value_high_usd": 7211780,
      "odds": 0.151,
      "rank_score": 1369689,
      "likelihood": 0.151,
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
      "farm_verdict": "Verdict: about $7.69 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    },
    {
      "rank": 198,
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
      "implied_value_usd": 1223875,
      "value_mid_usd": 20514332,
      "value_low_usd": 232443,
      "value_high_usd": 6444029,
      "odds": 0.06,
      "rank_score": 1223875,
      "likelihood": 0.06,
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
      "farm_verdict": "Verdict: about $2.31 net per active hour (gas + slippage; your $50 position capital stays yours). farm only if it is cheap for you — the model gives this launch below-even odds.",
      "model": {
        "formula": "log10(mcap) = 4.011 + 0.512*log10(TVL) + -0.245*log10(1+age_days); odds = logistic(TVL, growth, age, category, top-15 chains); expected = implied x odds"
      }
    }
  ]
};
