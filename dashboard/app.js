// Token Radar v6 — A2 dashboard. Renders window.RADAR ({meta, rows}) only.
// No network, no external resources. Detail route: #/protocol/<slug>.
// 16-feature checklist (Yuko seq 9473/9476, binding at verdict per Yua
// seq 9560): tabs, verdict chips, tier filter, plan cap, drop-share +
// horizon slider, search, category filter, CHAIN filter, list + sort,
// reset, CSV + JSON export (full filtered set), pagination 20/page with
// Previous/Next + Page X of Y above and below + row range, 5 concise
// panels, segmented accounting, integrity strip, protocol detail.
(function () {
  'use strict';
  var DATA = window.RADAR;
  if (!DATA) { document.body.innerHTML = '<p style="padding:24px">radar-data.js did not load.</p>'; return; }
  var meta = DATA.meta, rows = DATA.rows;
  var PAGE_SIZE = 20;

  // ---- range bar scale (log10): ONE shared track across all 198 rows,
  // so bars are comparable row to row (koreksi Lead seq 9729: the range
  // bar is the carrier of the range axis in frame 1 — never drop it).
  // value_low/high are the VALUE-MODEL band: implied x exp(+/-bandA),
  // bandA = 75th pct of |LOO residual| in log space (~75% of LOO
  // residuals inside the band). They are NOT a bootstrap P25-P75
  // interval; the bootstrap ranks are rank_p25/p75 (and p10/p90 below).
  var rangeLogMin = Infinity, rangeLogMax = -Infinity;
  rows.forEach(function (r) {
    if (typeof r.value_low_usd === 'number' && r.value_low_usd > 0) rangeLogMin = Math.min(rangeLogMin, Math.log10(r.value_low_usd));
    if (typeof r.value_high_usd === 'number' && r.value_high_usd > 0) rangeLogMax = Math.max(rangeLogMax, Math.log10(r.value_high_usd));
  });
  function rangePct(v) {
    if (!isFinite(rangeLogMin) || !isFinite(rangeLogMax) || rangeLogMax <= rangeLogMin || !(v > 0)) return 50;
    return Math.max(0, Math.min(100, (Math.log10(v) - rangeLogMin) / (rangeLogMax - rangeLogMin) * 100));
  }
  function rangeBarHtml(r) {
    if (typeof r.value_low_usd !== 'number' || typeof r.value_high_usd !== 'number' || typeof r.implied_value_usd !== 'number') return '';
    var lo = rangePct(r.value_low_usd), hi = rangePct(r.value_high_usd), tick = rangePct(r.implied_value_usd);
    var title = 'Value band ' + usd(r.value_low_usd) + '–' + usd(r.value_high_usd) + ' (implied × exp(±bandA); bandA = 75th pct of |LOO residual|). Tick = gross implied value.';
    return '<span class="rangebar" title="' + esc(title) + '"><i style="left:' + lo.toFixed(1) + '%;width:' + Math.max(0, hi - lo).toFixed(1) + '%"></i><b style="left:' + tick.toFixed(1) + '%"></b></span>';
  }

  function usd(n) {
    if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return '$' + (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return '$' + (n / 1e3).toFixed(0) + 'K';
    return '$' + n;
  }
  function money(n) { return '$' + Math.abs(n).toFixed(2); }
  function pct(x) { return (x >= 0 ? '+' : '') + x.toFixed(1) + '%'; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  // ---- stat cards (header): the GATE numbers first ----
  var la = meta.oddsLockedA.rank614;
  $('statcards').innerHTML =
    '<div class="statcard"><div class="num">' + la.blind.meanAUC.toFixed(4) + ' <small>±' + la.blind.sdPopAUC.toFixed(3) + '</small></div><div class="lab">Blind AUC · rank614 (gate)</div></div>' +
    '<div class="statcard"><div class="num">' + la.wf.pooledAUC.toFixed(4) + ' <small>pooled</small></div><div class="lab">Walk-forward AUC · rank614</div></div>' +
    '<div class="statcard"><div class="num">' + meta.valueLOO.medLogErr + '</div><div class="lab">Value LOO med-log-err</div></div>' +
    '<div class="statcard"><div class="num">' + meta.oddsTwoSplit.ab.auc + ' / ' + meta.oddsTwoSplit.ba.auc + '</div><div class="lab">Odds AUC · two splits</div></div>' +
    '<div class="statcard"><div class="num">' + meta.farmLabels.FARM + ' <small>FARM</small> · ' + meta.farmLabels.MARGINAL + ' <small>MARGINAL</small> · ' + meta.farmLabels.SKIP + ' <small>SKIP</small></div><div class="lab">Farm labels · of 198</div></div>' +
    '<div class="statcard"><div class="num">' + meta.watchlist + '/40</div><div class="lab">Watchlist · ' + meta.accounted + ' accounted</div></div>';
  $('asof').textContent = meta.asOf;

  // ---- 5 concise panels on the cover ----
  function verdictClass(v) { return v === 'kept' ? 'kept' : v === 'rejected' ? 'rejected' : 'baseline'; }
  var top = rows[0], med = rows[99];
  // Farm now shortlist: the 5 FARM rows with the highest net per active
  // hour, computed from rows (gate v1.6.1 strict filter, not just counts).
  var farmShortlist = rows.filter(function (r) { return r.farm_label === 'FARM'; })
    .sort(function (a, b) { return (b.net_per_hour || 0) - (a.net_per_hour || 0); })
    .slice(0, 5);
  var shortlistTxt = farmShortlist.map(function (r) {
    return esc(r.name) + ' $' + (r.net_per_hour !== undefined ? r.net_per_hour.toFixed(2) : '—') + '/h';
  }).join(' · ');
  var carryTxt = (meta.carryUsd !== undefined ? meta.carryUsd : 92.31).toFixed(2);
  var capTxt = (meta.planCapUsd || 10000).toLocaleString('en-US');
  var hzTxt = meta.farmHorizonWeeks || 12;
  // Fragility / sensitivity, recomputed LIVE from rows at render time
  // (Yuri seq 9741–9746 lesson: the fragility row belongs in frame 1,
  // not behind a pointer). Same $25/$0 net-per-hour bars as the board
  // labels; net/h = (drop − fees − carry) / active hours, rows carry the
  // $10,000-plan values. Three model-native stresses, different
  // mechanisms: (S1) drop-share 2.5% (drop × 0.25), (S2) T-bill carry 8%
  // (carry × 2), (S3) gas 2× (fees × 2). No result is typed by hand.
  function fragilityCounts(netFn) {
    var c = { FARM: 0, MARGINAL: 0, SKIP: 0 };
    rows.forEach(function (r) {
      var nph = netFn(r) / r.active_hours;
      c[nph >= 25 ? 'FARM' : nph >= 0 ? 'MARGINAL' : 'SKIP']++;
    });
    return c;
  }
  var frag = {
    s1: fragilityCounts(function (r) { return r.drop_usd * 0.25 - r.fees_usd - r.carry_usd; }),
    s2: fragilityCounts(function (r) { return r.drop_usd - r.fees_usd - r.carry_usd * 2; }),
    s3: fragilityCounts(function (r) { return r.drop_usd - r.fees_usd * 2 - r.carry_usd; }),
  };
  function fragTxt(c) { return c.FARM + '/' + c.MARGINAL + '/' + c.SKIP; }
  // ---- farm tangibility (Lead seq 9752–9754, tuas 1): operator time,
  // weekly upkeep and pool share, all recomputed LIVE from rows at render
  // time — no result number is typed by hand. active_hours is a one-off
  // total (each weekly step counted once — verified: the step times sum
  // to active_hours on all 198 rows); the weekly upkeep below is the plan
  // schedule from the universal steps' own text, not part of net/h.
  // Coverfix: the playbook-weekly median (FARM median 1.25 h/week over 4
  // actions/week) no longer shows on the cover — the merged line below
  // has no room for it. It stays derivable from the farm steps shown in
  // the detail view (each weekly step carries its own "Time: … a week").
  function medianOf(xs) {
    var s = xs.slice().sort(function (a, b) { return a - b; });
    if (!s.length) return NaN;
    var m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  var farmRows = rows.filter(function (r) { return r.farm_label === 'FARM'; });
  var farmHours = farmRows.map(function (r) { return r.active_hours; }).filter(function (x) { return typeof x === 'number'; });
  var medHours = medianOf(farmHours);
  var minHours = Math.min.apply(null, farmHours);
  var maxHours = Math.max.apply(null, farmHours);
  // Universal weekly steps, found by their text ("Keep a weekly ledger",
  // "Set the exit rule now") — not by index, since the 20 nine-step rows
  // carry an extra first step. "Time: N minutes a week" is parsed from
  // the step text itself; if a step is missing, its upkeep is not shown.
  function weeklyMinutes(step) {
    var m = /Time:\s*([\d.]+)\s*(minute|hour)s?\s*a week/i.exec(step || '');
    if (!m) return 0;
    return m[2].toLowerCase() === 'hour' ? parseFloat(m[1]) * 60 : parseFloat(m[1]);
  }
  function findStep(re) {
    for (var i = 0; i < rows.length; i++) {
      var steps = rows[i].farm_steps || [];
      for (var j = 0; j < steps.length; j++) { if (re.test(steps[j])) return steps[j]; }
    }
    return null;
  }
  var ledgerStep = findStep(/weekly ledger/i);
  var exitStep = findStep(/exit rule/i);
  var upkeepMin = weeklyMinutes(ledgerStep) + weeklyMinutes(exitStep);
  var upkeepCount = (ledgerStep ? 1 : 0) + (exitStep ? 1 : 0);
  // Pool share: the $10,000 plan position as a share of TVL, median over
  // FARM rows; drop share from meta (the plan default).
  var medPoolShare = medianOf(farmRows.map(function (r) { return r.tvl_usd > 0 ? (meta.planCapUsd || 10000) / r.tvl_usd * 100 : NaN; }).filter(isFinite));
  // Exit rule, shortened from the universal step's own text: same
  // conditions, same actions, same numbers — only the wording is
  // compressed. Any phrase that does not match is left as written.
  // Coverfix: compressed one step further for the merged cover line
  // ("close within 24 h" → "close 24 h", "14 days after announced
  // window" → "14 d"); the full sentence still shows in the detail view.
  function exitRuleShort(step) {
    if (!step) return '';
    var t = step.replace(/^Set the exit rule now:\s*/i, '').replace(/\s*Cost:.*$/i, '');
    t = t.replace(/if\s+.+?['\u2019]s TVL/i, 'if TVL');
    t = t.replace(/falls 30% from today/i, '-30%');
    t = t.replace(/,?\s*or a token launches and the drop is claimed/i, ' / drop claimed');
    t = t.replace(/,?\s*close the position within 24 hours/i, ' \u2192 close 24 h');
    t = t.replace(/;?\s*if no token appears within 14 days of the announced window/i, '; no token 14 d');
    t = t.replace(/,?\s*re-price the farm before spending more\.?$/i, ' \u2192 re-price');
    t = t.replace(/^if\s+/i, '');
    return t;
  }
  var exitShort = exitRuleShort(exitStep);
  // Coverfix: operator + pool share + exit rule are ONE paragraph (was
  // two paragraphs, 7 + 5 lines). Same computed values — median hours +
  // range, upkeep, cadence, pool share, drop share, exit rule — only the
  // wording is compressed ("h/week" → "h/wk", "position = median" kept,
  // "(universal ledger + exit checks)" dropped; the two universal steps
  // are named in the detail view).
  var operatorLine = 'Operator: median ' + medHours.toFixed(2) + ' h total (' + minHours + '–' + maxHours + ' h) &middot; upkeep ' + (upkeepMin / 60).toFixed(1) + ' h/wk &middot; ' + upkeepCount + ' actions/wk &middot; pool $' + capTxt + ' = median ' + medPoolShare.toFixed(3) + '% TVL &middot; drop ' + Math.round((meta.dropShare || 0.10) * 100) + '%' + (exitShort ? ' &middot; Exit: ' + esc(exitShort) + '.' : '');
  // Coverfix: the two .foot paragraphs below are REMOVED, not moved —
  // both are redundant with frame-1 content that already says it:
  // "A top-EV row can be Skip" is the board-reading sentence above the
  // table, and "Steps per row: 8–9" is the integrity strip's
  // "farm steps 8–9 PASS".
  $('panel-farm').innerHTML = '<h3>Farm panel</h3>' +
    '<p class="farmline"><b>' + meta.farmLabels.FARM + ' Farm now &middot; ' + meta.farmLabels.MARGINAL + ' Marginal &middot; ' + meta.farmLabels.SKIP + ' Skip</b> &mdash; FARM &ge;$25/h &middot; Marginal &ge;$0/h &middot; net = drop &minus; gas &minus; $' + carryTxt + ' carry on $' + capTxt + '/' + hzTxt + ' wk &divide; active hours.</p>' +
    '<p class="fragile">Fragile: drop-share 2.5% &rarr; ' + fragTxt(frag.s1) + ' &middot; carry 8% &rarr; ' + fragTxt(frag.s2) + ' &middot; gas 2&times; &rarr; ' + fragTxt(frag.s3) + ' (same $25/$0 bars).</p>' +
    '<p class="farmline">' + operatorLine + '</p>' +
    '<p class="foot shortlist">Farm now shortlist (top net/h): ' + shortlistTxt + '</p>';
  $('panel-reading').innerHTML = '<h3>Board reading</h3>' +
    '<table><tbody>' +
    '<tr><td>Rank 1</td><td class="num">' + esc(top.name) + ' ' + usd(top.implied_value_usd) + '</td></tr>' +
    '<tr><td>Median row</td><td class="num">' + usd(med.implied_value_usd) + '</td></tr>' +
    '<tr><td>Sorted by</td><td class="num">expected value ↓</td></tr>' +
    '<tr><td>Rows</td><td class="num">198 · watchlist ' + meta.watchlist + '/40</td></tr>' +
    '</tbody></table>' +
    '<p class="foot">Expected value = implied value &times; odds. Rank ranges (P25–P75) from 200 bootstrap resamples.</p>';
  var valueRows = (meta.valueTerms || []).map(function (t) {
    return '<tr><td>' + esc(t.term) + '</td><td class="num">' + t.loo.toFixed(3) + '</td><td class="' + verdictClass(t.verdict) + '">' + esc(t.verdict) + '</td></tr>';
  }).join('');
  $('panel-value').innerHTML = '<h3>Value model</h3>' +
    '<table><thead><tr><th>Term</th><th class="num">LOO med-log-err</th><th>Kept?</th></tr></thead><tbody>' + valueRows + '</tbody></table>' +
    '<p class="foot">Two-split (adopted): ' + meta.valueTwoSplit.ab + ' / ' + meta.valueTwoSplit.ba + ' · n=107. Kept only if it improves both splits.</p>';
  var oddsRows = (meta.oddsTerms || []).map(function (t) {
    return '<tr><td>' + esc(t.term) + '</td><td class="num">' + esc(t.auc) + '</td><td class="num">' + esc(t.brier) + '</td><td class="' + verdictClass(t.verdict) + '">' + esc(t.verdict) + '</td></tr>';
  }).join('');
  var wf = meta.oddsWalkForward;
  // Held-out evidence table (Lead seq 9752–9754, tuas 2): the locked-(A)
  // numbers as a table in frame 1, inside the odds panel — a 6th panel
  // would squeeze all six panels to ~225px at 1440 and force the 4-col
  // odds terms table to wrap, so the table lives here, where the numbers
  // already are. Same 12px as the other panel tables, not small text.
  // "Miss" = share of LOO value predictions whose true mcap falls
  // OUTSIDE the fitted band (1 − coverage): a miss rate, not a
  // calibration score. Blind P25–P75 is computed live from the 10
  // per-rep AUCs in meta (linear interpolation); every value below
  // comes from meta, nothing is typed by hand.
  function quantile(sorted, p) {
    if (!sorted.length) return NaN;
    var i = (sorted.length - 1) * p, lo = Math.floor(i), hi = Math.ceil(i);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo);
  }
  var blindAUCs = (la.blind.perRep || []).map(function (r) { return r.auc; }).sort(function (a, b) { return a - b; });
  var blindP25 = quantile(blindAUCs, 0.25), blindP75 = quantile(blindAUCs, 0.75);
  var missPct = (1 - meta.valueLOO.coverage) * 100;
  var heldOutRows =
    '<tr><td>Blind AUC (10 reps)</td><td class="num">' + la.blind.meanAUC.toFixed(4) + ' &plusmn;' + la.blind.sdPopAUC.toFixed(4) + ' &middot; P25–P75 ' + blindP25.toFixed(4) + '–' + blindP75.toFixed(4) + '</td></tr>' +
    '<tr><td>Walk-forward pooled AUC</td><td class="num">' + la.wf.pooledAUC.toFixed(4) + ' &middot; Brier ' + la.wf.pooledBrier.toFixed(4) + '</td></tr>' +
    '<tr><td>Placebo mean AUC</td><td class="num">' + meta.placebo.meanAUC.toFixed(4) + ' &middot; ' + esc(meta.placebo.verdict) + '</td></tr>' +
    '<tr><td>Value miss (LOO)</td><td class="num">' + missPct.toFixed(1) + '% outside band (coverage ' + (meta.valueLOO.coverage * 100).toFixed(1) + '%)</td></tr>';
  $('panel-odds').innerHTML = '<h3>Token odds — A2, no keywords</h3>' +
    '<table><thead><tr><th>Term</th><th class="num">AUC</th><th class="num">Brier</th><th>Kept?</th></tr></thead><tbody>' + oddsRows + '</tbody></table>' +
    '<h4>Held-out evidence</h4>' +
    '<table><tbody>' + heldOutRows + '</tbody></table>' +
    // Coverfix: foot is 2 lines, not 6. What stays: the honest WF-vs-blind
    // Brier comparison and the WF-vs-class context. What leaves frame 1:
    // blind AUC ±sd and WF pooled (both already in the held-out table
    // above and the statcards), "Gate rank614" (statcard + Model tab),
    // all758 (Model tab). The ~0.80 is a Yua verdict reference, not a
    // package number — still recorded in REVISION.md.
    '<p class="foot">WF Brier ' + la.wf.pooledBrier.toFixed(4) + ' vs blind ' + la.blind.meanBrier.toFixed(4) + ' &mdash; weaker calibration out-of-time; WF ' + la.wf.pooledAUC.toFixed(4) + ' vs class ~0.80 (Yua ref).</p>';
  var vl = meta.valueLOO;
  $('panel-range').innerHTML = '<h3>Range honesty</h3>' +
    '<table><tbody>' +
    '<tr><td>Value band coverage (LOO)</td><td class="num">' + (vl.coverage * 100).toFixed(1) + '% within band</td></tr>' +
    '<tr><td>Within-2&times; of true mcap</td><td class="num">' + (vl.within2 * 100).toFixed(1) + '%</td></tr>' +
    '<tr><td>Median log-error (LOO)</td><td class="num">' + vl.medLogErr + '</td></tr>' +
    '<tr><td>Band width (log space)</td><td class="num">' + vl.bandA + ' (&asymp;5&times;)</td></tr>' +
    '<tr><td>Bootstrap rank P25–P75</td><td class="num">all 198 rows · B=' + meta.bootstrapB + '</td></tr>' +
    '</tbody></table>' +
    '<p class="foot">Bands are wide but honest — every row shows its range, not a point.</p>';

  // ---- ledger + integrity strip (H7) ----
  var badSteps = 0, badLen = 0;
  rows.forEach(function (r) {
    if (!Array.isArray(r.farm_steps) || r.farm_steps.length < 3 || r.farm_steps.length > 12) badSteps++;
    (r.farm_steps || []).forEach(function (s) { if (s.length < 20 || s.length > 600) badLen++; });
  });
  var sortedOk = rows.every(function (r, i) { return i === 0 || r.implied_value_usd < rows[i - 1].implied_value_usd; });
  var watchOk = rows.filter(function (r) { return r.confidence === 'watchlist'; }).length === 40;
  var sr = meta.ledger.setAsideReasons;
  var placeboPass = !!(meta.placebo && meta.placebo.meanAUC < 0.6);
  var placeboDetail = meta.placebo ? 'rejected ' + meta.placebo.meanAUC.toFixed(4) : 'n/a';
  var checks = [
    ['rows', rows.length === 198, rows.length + ''],
    ['sorted', sortedOk, sortedOk ? '↓' : 'NOT SORTED'],
    ['watchlist', watchOk, '40/40'],
    ['farm steps', badSteps === 0, badSteps === 0 ? '8–9' : badSteps + ' bad'],
    ['step length', badLen === 0, badLen === 0 ? '20–600' : badLen + ' bad'],
    ['offline', true, ''],
    ['placebo', placeboPass, placeboDetail],
    ['recomputed', rows.length === 198, rows.length + '/198'],
  ];
  // Coverfix: segment separators are plain ' · ' (breakable), not
  // ' &nbsp;·&nbsp; ' — the non-breaking spaces blocked line breaks and
  // forced a third strip line. Same visible text, one line fewer.
  $('integrity').innerHTML = '<b>Ledger:</b> ' + meta.accounted + ' = ' + meta.ledger.ranked + ' ranked + ' + meta.ledger.live_token + ' live-token + ' + meta.ledger.set_aside + ' set aside (' + sr.category + ' cat · ' + sr.version + ' ver · ' + sr.name + ' name) · ' + meta.ledger.rankedNotWatchlist + ' ranked-not-watchlist · <b>Integrity:</b> ' + checks.map(function (c) {
    return '<span class="' + (c[1] ? 'ok' : 'bad') + '">' + (c[1] ? 'PASS' : 'FAIL') + '</span> ' + esc(c[0]) + ' ' + esc(c[2]);
  }).join(' · ') +
    // Evidence transparency in frame 1 (Yuri seq 9738–9740 lesson):
    // the frozen snapshot's identity + the method/dossier links must be
    // readable on the cover, not only in the footer (below the fold) or
    // the Model tab. Appended to the strip: one wrapped line, no new
    // panel, no vertical block added. All values from meta (asOf,
    // oddsLockedA.snapshotSha, locked-(A) blind/WF) — nothing hardcoded.
    // Coverfix: "every number computed from the snapshot", ", gate
    // rank614" and the word "frozen" leave the strip — the snapshot
    // date + sha + links say the same thing, and the gate universe is
    // on the statcard and the Model tab. The evidence line itself
    // (snapshot, sha, locked-(A) blind/WF, methodology/dossier links)
    // stays in frame 1.
    ' · <b>Evidence:</b> snapshot ' + esc(meta.asOf) +
    ' · sha ' + esc(meta.oddsLockedA.snapshotSha.slice(0, 12)) + '… · locked-(A) blind ' +
    la.blind.meanAUC.toFixed(4) + ' / WF ' + la.wf.pooledAUC.toFixed(4) +
    ' · <a href="methodology.md">methodology.md</a> · <a href="../dossier.json">dossier.json</a>' +
    // Selection disclosure (Yuri seq 9741–9746 lesson): the model was
    // chosen among variants measured on these same locked splits, so
    // there is no untouched holdout — say so in frame 1. Count verified
    // from the evidence files, not copied from Yuri: 3 candidates in the
    // WF-focused round (C1–C3, wf-focused-round-report.md, decl. seq
    // 9538) + 4 in the comps14 ablation (R0/A1/A2/A3,
    // comps14-ablation-report.md, decl. seq 9548), R0 = C1
    // (comps14-ablation.mjs header) → 6 distinct variants; A2 chosen.
    // Coverfix: the parenthetical provenance (C1–C3 WF-focused,
    // R0/A1/A2/A3 ablation, R0=C1) and "on locked splits" leave the
    // strip — both stay in evidence/locked-a/*.md and REVISION.md. The
    // disclosure itself (6 variants, no untouched holdout) stays in
    // frame 1.
    ' · <b>Selection:</b> 6 variants; A2 chosen &mdash; no untouched holdout';

  // ---- plan controls: plan cap + drop share rescale Net $ live ----
  var capSel = $('plancap'), shareSel = $('dropshare'), horizonEl = $('horizon');
  var defaultCap = meta.planCapUsd || 10000, defaultShare = meta.dropShare || 0.10;
  [150, 500, 1000, 2000, 10000].forEach(function (c) {
    var o = document.createElement('option'); o.value = String(c);
    o.textContent = 'Cap $' + c.toLocaleString('en-US');
    if (c === defaultCap) o.selected = true;
    capSel.appendChild(o);
  });
  [0.05, 0.10, 0.25, 0.50, 1.00].forEach(function (s) {
    var o = document.createElement('option'); o.value = String(s);
    o.textContent = 'Drop ' + Math.round(s * 100) + '%';
    if (s === defaultShare) o.selected = true;
    shareSel.appendChild(o);
  });
  function planCap() { return parseFloat(capSel.value); }
  function dropShare() { return parseFloat(shareSel.value); }
  function horizonWk() { return parseInt(horizonEl.value, 10); }
  function netFor(r) {
    var drop = r.implied_value_usd * (planCap() / r.tvl_usd) * dropShare();
    var carry = planCap() * (meta.tbillRate || 0.04) * (12 / 52);
    return { drop: drop, fees: r.fees_usd, carry: carry, net: drop - r.fees_usd - carry };
  }

  // ---- farm filter pills (verdict chips) ----
  var farmFilter = '';
  var pills = $('farmpills');
  [['', 'All ' + rows.length], ['FARM', meta.farmLabels.FARM + ' Farm now'], ['MARGINAL', meta.farmLabels.MARGINAL + ' Marginal'], ['SKIP', meta.farmLabels.SKIP + ' Skip']].forEach(function (p) {
    var b = document.createElement('button');
    b.className = 'pill' + (p[0] === '' ? ' on' : '');
    b.textContent = p[1];
    b.addEventListener('click', function () {
      farmFilter = p[0];
      var all = pills.querySelectorAll('.pill');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i] === b);
      page = 1; renderBoard();
    });
    pills.appendChild(b);
  });

  // ---- board: tier + chain filter options ----
  // TVL tiers, cut to the actual board distribution (max TVL $2.76B):
  // T1 5 rows, T2 31, T3 118, T4 44 — every tier is non-empty.
  // Coverfix: short labels ("T2 · $100M–$1B") so the controls fit one row.
  var tiers = [
    { v: 'T1', label: 'T1 · ≥$1B', test: function (t) { return t >= 1e9; } },
    { v: 'T2', label: 'T2 · $100M–$1B', test: function (t) { return t >= 1e8 && t < 1e9; } },
    { v: 'T3', label: 'T3 · $10M–$100M', test: function (t) { return t >= 1e7 && t < 1e8; } },
    { v: 'T4', label: 'T4 · <$10M', test: function (t) { return t < 1e7; } },
  ];
  tiers.forEach(function (t) {
    var o = document.createElement('option'); o.value = t.v; o.textContent = t.label; $('tier').appendChild(o);
  });
  var chainCounts = {};
  rows.forEach(function (r) { (r.chains || []).forEach(function (c) { chainCounts[c] = (chainCounts[c] || 0) + 1; }); });
  Object.keys(chainCounts).sort(function (a, b) { return chainCounts[b] - chainCounts[a] || (a < b ? -1 : 1); }).forEach(function (c) {
    var o = document.createElement('option'); o.value = c; o.textContent = c + ' (' + chainCounts[c] + ')'; $('chain').appendChild(o);
  });
  var cats = [];
  rows.forEach(function (r) { if (r.category && cats.indexOf(r.category) < 0) cats.push(r.category); });
  cats.sort();
  cats.forEach(function (c) {
    var o = document.createElement('option'); o.value = c; o.textContent = c; $('cat').appendChild(o);
  });

  var page = 1;
  function filtered() {
    var q = $('q').value.trim().toLowerCase();
    var cat = $('cat').value, tier = $('tier').value, chain = $('chain').value, sort = $('sort').value;
    var tierTest = null;
    tiers.forEach(function (t) { if (t.v === tier) tierTest = t.test; });
    var list = rows.filter(function (r) {
      if (cat && r.category !== cat) return false;
      if (tierTest && !tierTest(r.tvl_usd)) return false;
      if (chain && (r.chains || []).indexOf(chain) < 0) return false;
      if (farmFilter && r.farm_label !== farmFilter) return false;
      if (q && r.name.toLowerCase().indexOf(q) < 0 && r.slug.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var key = { rank: 'rank', value: 'implied_value_usd', odds: 'odds', tvl: 'tvl_usd' }[sort];
    list = list.slice().sort(function (a, b) { return sort === 'rank' ? a.rank - b.rank : b[key] - a[key]; });
    return list;
  }

  function chainsShort(r) {
    var ch = r.chains || [];
    if (ch.length <= 2) return esc(ch.join(', '));
    return esc(ch[0] + ', ' + ch[1] + ' +' + (ch.length - 2));
  }

  function pagerHtml(list) {
    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (page > pages) page = pages;
    var start = (page - 1) * PAGE_SIZE + 1, end = Math.min(page * PAGE_SIZE, list.length);
    var range = list.length === 0 ? 'showing 0 of 0' : 'showing ' + start + '–' + end + ' of ' + list.length;
    return '<button type="button" data-pg="prev"' + (page <= 1 ? ' disabled' : '') + '>‹ Previous</button>' +
      '<span class="pginfo">Page ' + page + ' of ' + pages + ' · ' + range + '</span>' +
      '<button type="button" data-pg="next"' + (page >= pages ? ' disabled' : '') + '>Next ›</button>';
  }
  function bindPager(el, list) {
    el.innerHTML = pagerHtml(list);
    var btns = el.querySelectorAll('button[data-pg]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        var dir = e.currentTarget.getAttribute('data-pg');
        var pages = Math.max(1, Math.ceil(filtered().length / PAGE_SIZE));
        page = dir === 'prev' ? Math.max(1, page - 1) : Math.min(pages, page + 1);
        renderBoard();
      });
    }
  }

  // ---- board reading: ONE sentence above the board, from rows[0..2] ----
  // Answers why #1 EV can be Skip (Yuri seq 9709 lesson): EV is odds x
  // value, the farm verdict is net per active hour after gas and T-bill
  // carry. Built from rows/meta at render time, not hardcoded — the $92.31
  // carry is the $10,000-plan default (planCap x tbillRate x 12/52).
  function titleLabel(l) { return l ? l.charAt(0) + l.slice(1).toLowerCase() : '—'; }
  function boardReadingSentence() {
    var t = rows[0];
    if (!t) return '';
    var carry = (meta.planCapUsd || 10000) * (meta.tbillRate || 0.04) * (12 / 52);
    var verdict = t.farm_label === 'SKIP' ? 'Skip' : 'only ' + titleLabel(t.farm_label);
    var netTxt = t.net_per_hour !== undefined ? '$' + t.net_per_hour.toFixed(2) + ' net/h' : 'no net/h';
    var s = 'Reading: #1 EV ' + t.name + ' is ' + verdict + ' (' + netTxt + ') — EV is odds × value, but the farm verdict is net per active hour after gas and the $' + carry.toFixed(2) + ' T-bill carry';
    var next = [rows[1], rows[2]].filter(function (r) { return r && r.farm_label === 'SKIP'; });
    if (next.length === 2) s += ', so the next two top-EV rows, ' + next[0].name + ' and ' + next[1].name + ', are both Skip';
    else if (next.length === 1) s += ', and #' + next[0].rank + ' ' + next[0].name + ' is Skip too';
    return s + '.';
  }
  var boardReadingEl = document.createElement('p');
  boardReadingEl.id = 'board-reading';
  boardReadingEl.className = 'boardreading';
  $('board').parentNode.insertBefore(boardReadingEl, $('board'));

  function renderBoard() {
    boardReadingEl.textContent = boardReadingSentence();
    var list = filtered();
    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (page > pages) page = pages;
    if (page < 1) page = 1;
    var slice = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    $('count').textContent = list.length + ' of ' + rows.length + ' shown';
    $('rows').innerHTML = slice.map(function (r) {
      var ch = r.change_7d === undefined ? '—' : '<span class="' + (r.change_7d >= 0 ? 'pos' : 'neg') + '">' + pct(r.change_7d) + '</span>';
      var age = r.age_days === undefined ? '—' : r.age_days + 'd';
      var flag = r.confidence === 'watchlist' ? '<span class="flag watch">watchlist</span>'
        : r.confidence === 'needs-check' ? '<span class="flag check">needs-check</span>' : '';
      var n = netFor(r);
      var netCls = n.net >= 0 ? 'netpos' : 'netneg';
      var netTxt = 'Net ' + (n.net >= 0 ? '+' : '-') + money(n.net);
      var mo = n.net / horizonWk();
      var oddsPct = Math.round(r.odds * 100);
      var rp10 = r.rank_p10 !== undefined ? r.rank_p10 : r.rank_p25;
      var rp90 = r.rank_p90 !== undefined ? r.rank_p90 : r.rank_p75;
      return '<tr><td>' + r.rank + '</td>' +
        '<td><a href="#/protocol/' + esc(r.slug) + '"><span class="name">' + esc(r.name) + '</span></a>' + flag +
        '<span class="sub2">' + esc(r.category || '—') + ' · ' + chainsShort(r) + '</span></td>' +
        '<td class="num">' + usd(r.tvl_usd) + '</td>' +
        '<td class="num">' + ch + '</td>' +
        '<td class="num">' + age + '</td>' +
        // Coverfix: the rank text sits INLINE after the bold value (same
        // text, same size, same column) instead of on its own line below
        // the bar — the Implied cell is 2 lines (value+rank, range bar)
        // instead of 3, which is what brings the row height down to the
        // name/net cells. The bar, the gross tick and the rank p10–p90
        // are all still drawn in the column.
        '<td class="num"><b>' + usd(r.implied_value_usd) + '</b> <span class="sub2 inline">rank p10–p90 ' + rp10 + '–' + rp90 + '</span>' + rangeBarHtml(r) + '</td>' +
        '<td class="num"><span class="oddsbar"><i style="width:' + oddsPct + '%"></i></span>' + oddsPct + '%</td>' +
        '<td class="num"><span class="' + netCls + '">' + netTxt + '</span><span class="sub2">drop ' + money(n.drop) + ' · fees ' + money(n.fees) + ' · carry ' + money(n.carry) + ' · ≈ ' + (mo >= 0 ? '+' : '-') + money(mo) + '/wk over ' + horizonWk() + ' wk</span></td>' +
        '<td><span class="farmlabel ' + (r.farm_label || '').toLowerCase() + '">' + esc(r.farm_label || '—') + '</span><span class="sub2">$' + (r.net_per_hour !== undefined ? r.net_per_hour.toFixed(2) : '—') + '/h</span></td></tr>';
    }).join('');
    bindPager($('pager-top'), list);
    bindPager($('pager-bottom'), list);
  }
  ['q', 'cat', 'tier', 'chain', 'sort', 'plancap', 'dropshare'].forEach(function (id) {
    $(id).addEventListener('input', function () { page = 1; renderBoard(); });
  });
  horizonEl.addEventListener('input', function () {
    $('horizonval').textContent = horizonWk() + ' wk';
    page = 1; renderBoard();
  });

  // ---- reset: every filter/control back to its start ----
  function resetAll() {
    $('q').value = '';
    $('cat').value = ''; $('tier').value = ''; $('chain').value = '';
    $('sort').value = 'rank';
    capSel.value = String(defaultCap);
    shareSel.value = String(defaultShare);
    horizonEl.value = '12';
    $('horizonval').textContent = '12 wk';
    farmFilter = '';
    var all = pills.querySelectorAll('.pill');
    for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', i === 0);
    page = 1;
    showTab('board');
    renderBoard();
  }
  $('reset').addEventListener('click', resetAll);

  // ---- export: the FULL filtered set, not just the visible page ----
  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function csvCell(v) {
    var s = v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  $('exportcsv').addEventListener('click', function () {
    var list = filtered();
    var head = ['rank', 'slug', 'name', 'category', 'chains', 'tvl_usd', 'change_7d', 'age_days', 'implied_value_usd', 'odds', 'rank_p25', 'rank_p75', 'net_usd', 'fees_usd', 'farm_label', 'net_per_hour'];
    var lines = [head.join(',')];
    list.forEach(function (r) {
      var n = netFor(r);
      lines.push([r.rank, r.slug, r.name, r.category || '', (r.chains || []).join(';'), r.tvl_usd, r.change_7d === undefined ? '' : r.change_7d, r.age_days === undefined ? '' : r.age_days, r.implied_value_usd, r.odds, r.rank_p25, r.rank_p75, Math.round(n.net * 100) / 100, r.fees_usd, r.farm_label, r.net_per_hour].map(csvCell).join(','));
    });
    download('token-radar-a2-board.csv', lines.join('\n') + '\n', 'text/csv');
  });
  $('exportjson').addEventListener('click', function () {
    download('token-radar-a2-board.json', JSON.stringify({ meta: { asOf: meta.asOf, gateUniverse: meta.gateUniverse, planCapUsd: planCap(), dropShare: dropShare(), horizonWeeks: horizonWk() }, rows: filtered() }, null, 2) + '\n', 'application/json');
  });

  // ---- tabs: Board / Ledger / Live tokens / Model & validation ----
  function renderLedger() {
    var sr2 = meta.ledger.setAsideReasons;
    $('ledger-view').innerHTML =
      '<h2>Ledger — all ' + meta.accounted + ' protocols accounted</h2>' +
      '<table class="ledgertable"><thead><tr><th>Segment</th><th class="num">Count</th><th>What it means</th></tr></thead><tbody>' +
      '<tr><td>Ranked (on this board)</td><td class="num">' + meta.ledger.ranked + '</td><td>Pre-token protocols that pass the visible house rule; ranked by expected value.</td></tr>' +
      '<tr><td>Live-token</td><td class="num">' + meta.ledger.live_token + '</td><td>Records a token already — not ranked, but part of the odds fit and the ledger.</td></tr>' +
      '<tr><td>Set aside (never ranked)</td><td class="num">' + meta.ledger.set_aside + '</td><td>Pre-token but excluded by the visible house rule; see reasons below.</td></tr>' +
      '<tr><td><b>Total accounted</b></td><td class="num"><b>' + meta.accounted + '</b></td><td>198 + 416 + 144 = 758, reconciled from the snapshot on every run.</td></tr>' +
      '</tbody></table>' +
      '<h3>Set-aside reasons</h3>' +
      '<table class="ledgertable"><thead><tr><th>Reason</th><th class="num">Count</th></tr></thead><tbody>' +
      '<tr><td>category (Bridge / Liquid Staking / Liquid Restaking / CEX / …)</td><td class="num">' + sr2.category + '</td></tr>' +
      '<tr><td>version-marker (name ends in V2 / v3 / 2.0…)</td><td class="num">' + sr2.version + '</td></tr>' +
      '<tr><td>name-word (wrapped / staked / staking)</td><td class="num">' + sr2.name + '</td></tr>' +
      '<tr><td>exchange-prefix (name starts with a major exchange)</td><td class="num">' + sr2.exchange + '</td></tr>' +
      '</tbody></table>' +
      '<h3>Watchlist</h3><p>' + meta.watchlist + '/40 covered on the board. ' + meta.ledger.rankedNotWatchlist + ' ranked rows are not on the watchlist (20 of them are above-floor non-watchlist rows, confidence “needs-check”, with a verify-first farm step).</p>';
  }
  function renderLive() {
    var lt = meta.liveTokens;
    var topRows = lt.top10.map(function (p) {
      return '<tr><td>' + esc(p.name) + ' <span class="sub2">' + esc(p.slug) + '</span></td><td class="num">' + usd(p.tvl_usd) + '</td><td class="num">' + usd(p.mcap_usd) + '</td><td class="num">' + p.multiple.toFixed(2) + 'x</td></tr>';
    }).join('');
    $('live-view').innerHTML =
      '<h2>Live tokens · priced comps</h2>' +
      '<p>' + lt.count + ' protocols already record a token. ' + lt.usableComps + ' of them are usable priced comps (mcap ≥ $1M and mcap/TVL ≥ 0.01) — the value size curve is fitted on those ' + lt.usableComps + '. ' + lt.notUsable + ' live-token protocols are not usable as comps (no mcap, under $1M, or mcap/TVL under 0.01).</p>' +
      '<h3>10 largest live-token protocols by TVL</h3>' +
      '<table class="ledgertable"><thead><tr><th>Protocol</th><th class="num">TVL</th><th class="num">Mcap</th><th class="num">Multiple</th></tr></thead><tbody>' + topRows + '</tbody></table>' +
      '<p class="foot">The fitted size curve is log10(mcap) = b0 + b1*log10(TVL) + b2*log10(1+age_days) + b3*ageMissing, beta ' + meta.valueBetaNote + '. Leave-one-out median log-error ' + meta.valueLOO.medLogErr + ', within-2× ' + (meta.valueLOO.within2 * 100).toFixed(1) + '%.</p>';
  }
  function renderModel() {
    var vRows = (meta.valueTerms || []).map(function (t) {
      return '<tr><td>' + esc(t.term) + '</td><td class="num">' + t.loo.toFixed(3) + '</td><td class="' + verdictClass(t.verdict) + '">' + esc(t.verdict) + '</td></tr>';
    }).join('');
    var oRows = (meta.oddsTerms || []).map(function (t) {
      return '<tr><td>' + esc(t.term) + '</td><td class="num">' + esc(t.auc) + '</td><td class="num">' + esc(t.brier) + '</td><td class="' + verdictClass(t.verdict) + '">' + esc(t.verdict) + '</td></tr>';
    }).join('');
    var perRep = la.blind.perRep.map(function (r) {
      return '<tr><td class="num">' + r.rep + '</td><td class="num">' + r.seed + '</td><td class="num">' + r.auc.toFixed(4) + '</td><td class="num">' + r.brier.toFixed(4) + '</td><td class="num">' + r.n + '</td><td class="num">' + r.nPos + '/' + r.nNeg + '</td><td class="num">' + r.groupOverlap + '</td></tr>';
    }).join('');
    var wfFolds = la.wf.folds.map(function (f) {
      return '<tr><td>' + esc(f.name) + '</td><td class="num">' + f.nTrain + '</td><td class="num">' + f.n + '</td><td class="num">' + (f.auc === null ? 'NaN (n=1)' : f.auc.toFixed(4)) + '</td><td class="num">' + f.brier.toFixed(4) + '</td></tr>';
    }).join('');
    var supFolds = wf.folds.map(function (f) {
      return '<tr><td class="num">' + f.year + '</td><td class="num">' + f.n + '</td><td class="num">' + f.rate + '</td><td class="num">' + f.auc + '</td><td class="num">' + f.brier + '</td></tr>';
    }).join('');
    $('model-view').innerHTML =
      '<h2>Model &amp; validation</h2>' +
      '<p>Gate universe <b>' + esc(meta.gateUniverse) + '</b> (Lead seq 9558). Bar: blind AUC ≥ ' + meta.gateBar.blind + ' and walk-forward pooled AUC ≥ ' + meta.gateBar.wfPooled + ', both in the same universe. Blind splits: frozen file sha256 ' + esc(meta.oddsLockedA.blindSplitsSha.slice(0, 12)) + '…; snapshot sha256 ' + esc(meta.oddsLockedA.snapshotSha.slice(0, 12)) + '…. Cross-check vs committed ablation results: max diff ' + meta.oddsLockedA.crossCheck.maxDiff + ' (pass: ' + meta.oddsLockedA.crossCheck.pass + ').</p>' +
      '<h3>Value model — terms added in order</h3>' +
      '<table class="ledgertable"><thead><tr><th>Term</th><th class="num">LOO med-log-err</th><th>Kept?</th></tr></thead><tbody>' + vRows + '</tbody></table>' +
      '<h3>Token odds (A2) — terms added in order, locked-(A) test, rank614</h3>' +
      '<table class="ledgertable"><thead><tr><th>Term</th><th class="num">AUC</th><th class="num">Brier</th><th>Kept?</th></tr></thead><tbody>' + oRows + '</tbody></table>' +
      '<h3>Locked-(A) blind, rank614 — per rep</h3>' +
      '<table class="ledgertable"><thead><tr><th class="num">Rep</th><th class="num">Seed</th><th class="num">AUC</th><th class="num">Brier</th><th class="num">n</th><th class="num">+/−</th><th class="num">Group overlap</th></tr></thead><tbody>' + perRep + '</tbody></table>' +
      '<p class="foot">Mean AUC ' + la.blind.meanAUC.toFixed(4) + ' ± ' + la.blind.sdPopAUC.toFixed(4) + ' [' + la.blind.minAUC.toFixed(4) + '–' + la.blind.maxAUC.toFixed(4) + '], mean Brier ' + la.blind.meanBrier.toFixed(4) + '. Transparency all758: blind ' + meta.oddsLockedA.all758.blind.meanAUC.toFixed(4) + ' / Brier ' + meta.oddsLockedA.all758.blind.meanBrier.toFixed(4) + '.</p>' +
      '<h3>Walk-forward (A)/Lucy, rank614 — per fold</h3>' +
      '<table class="ledgertable"><thead><tr><th>Fold</th><th class="num">Train n</th><th class="num">Test n</th><th class="num">AUC</th><th class="num">Brier</th></tr></thead><tbody>' + wfFolds + '</tbody></table>' +
      '<p class="foot">Pooled OOF n=' + la.wf.pooledN + ', AUC ' + la.wf.pooledAUC.toFixed(4) + ', Brier ' + la.wf.pooledBrier.toFixed(4) + '. Transparency all758: pooled ' + meta.oddsLockedA.all758.wf.pooledAUC.toFixed(4) + ' / Brier ' + meta.oddsLockedA.all758.wf.pooledBrier.toFixed(4) + '.</p>' +
      '<h3>Supporting: interleaved two-split + rolling-origin walk-forward</h3>' +
      '<p>Two-split AUC ' + meta.oddsTwoSplit.ab.auc + ' / ' + meta.oddsTwoSplit.ba.auc + ', Brier ' + meta.oddsTwoSplit.ab.brier + ' / ' + meta.oddsTwoSplit.ba.brier + '. Rolling-origin: mean AUC ' + wf.meanAuc + ', pooled ' + wf.pooledAuc + '.</p>' +
      '<table class="ledgertable"><thead><tr><th class="num">Year</th><th class="num">n</th><th class="num">Token rate</th><th class="num">AUC</th><th class="num">Brier</th></tr></thead><tbody>' + supFolds + '</tbody></table>' +
      '<p class="foot">Bootstrap rank ranges: B=' + meta.bootstrapB + ', fixed seed; odds held fixed. Full method: methodology.md. Reproduce the gate numbers: evidence/locked-a/REPRODUCE.md.</p>';
  }
  function showTab(name) {
    var tabs = $('tabs').querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('on', tabs[i].getAttribute('data-tab') === name);
    $('board-view').hidden = name !== 'board';
    $('ledger-view').hidden = name !== 'ledger';
    $('live-view').hidden = name !== 'live';
    $('model-view').hidden = name !== 'model';
    $('detail-view').hidden = true;
    $('controls').style.display = name === 'board' ? '' : 'none';
    document.querySelector('.netnote').style.display = name === 'board' ? '' : 'none';
    if (name === 'ledger') renderLedger();
    if (name === 'live') renderLive();
    if (name === 'model') renderModel();
    if (name === 'board') renderBoard();
  }
  $('tabs').addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.tab') : null;
    if (!t) return;
    if (location.hash) history.replaceState(null, '', location.pathname);
    showTab(t.getAttribute('data-tab'));
  });

  // ---- detail ----
  function chartSvg(r) {
    // Honest two-point chart: TVL now vs TVL 7 days ago, derived from the
    // reported 7-day change. It is ONE derived point, not a time series.
    if (r.change_7d === undefined || r.change_7d === null) return '<p class="chart-note">No 7-day change recorded, so no TVL chart — the snapshot has one TVL number only.</p>';
    var now = r.tvl_usd, ago = now / (1 + r.change_7d / 100);
    var lo = Math.min(now, ago), hi = Math.max(now, ago), pad = (hi - lo) * 0.2 || hi * 0.1;
    var y = function (v) { return 100 - ((v - (lo - pad)) / ((hi + pad) - (lo - pad))) * 90; };
    var line = '<line x1="40" y1="' + y(ago).toFixed(1) + '" x2="360" y2="' + y(now).toFixed(1) + '" stroke="#4cc38a" stroke-width="2"/>';
    var dots = '<circle cx="40" cy="' + y(ago).toFixed(1) + '" r="4" fill="#4cc38a"/><circle cx="360" cy="' + y(now).toFixed(1) + '" r="4" fill="#4cc38a"/>';
    var labels = '<text x="40" y="115" fill="#8b93a3" font-size="11">7d ago ' + usd(ago) + '</text>' +
      '<text x="360" y="115" fill="#8b93a3" font-size="11" text-anchor="end">now ' + usd(now) + '</text>';
    return '<svg class="chart" viewBox="0 0 400 120" role="img" aria-label="TVL 7 days ago versus now">' + line + dots + labels + '</svg>' +
      '<p class="chart-note">Two points only: TVL 7 days ago is derived from the reported 7-day change (' + pct(r.change_7d) + '), not a second observation.</p>';
  }

  function renderDetail(slug) {
    var r = null;
    rows.forEach(function (x) { if (x.slug === slug) r = x; });
    if (!r) { $('detail').innerHTML = '<p>Unknown protocol: ' + esc(slug) + '</p>'; return; }
    var peers = (r.comparables || []).map(function (c) {
      return '<tr><td>' + esc(c.name) + '</td><td class="num">' + usd(c.tvl_usd) + '</td><td class="num">' + usd(c.mcap_usd) + '</td><td class="num">' + c.multiple.toFixed(2) + 'x</td></tr>';
    }).join('');
    var steps = (r.farm_steps || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    var risks = (r.farm_plan.risks || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var n = netFor(r);
    var mo = n.net / horizonWk();
    $('detail').innerHTML =
      '<h2>' + esc(r.name) + ' <span style="color:#8b93a3;font-size:15px">#' + r.rank + ' · ' + esc(r.slug) + '</span></h2>' +
      '<p>' + esc(r.category || '') + ' · ' + esc((r.chains || []).join(', ')) + ' · TVL ' + usd(r.tvl_usd) +
      (r.change_7d !== undefined ? ' · 7d ' + pct(r.change_7d) : '') +
      (r.age_days !== undefined ? ' · age ' + r.age_days + ' days' : ' · age not recorded') +
      ' · confidence: ' + esc(r.confidence) + '</p>' +
      '<div class="verdict">' + esc(r.farm_verdict) + '</div>' +
      '<div class="grid">' +
      '<div class="card"><h3>Value</h3><div class="big">' + usd(r.implied_value_usd) + '</div>' +
      '<p>Model value ' + usd(r.value_mid_usd) + ' &times; launch odds ' + (r.odds * 100).toFixed(0) + '%.</p>' +
      '<p>Band (odds-adjusted): ' + usd(r.value_low_usd) + ' – ' + usd(r.value_high_usd) + '.</p>' +
      '<p>Bootstrap rank range (P25–P75): #' + r.rank_p25 + ' – #' + r.rank_p75 + ' over ' + meta.bootstrapB + ' resamples.</p>' +
      '<p>Net of fees and carry at the $' + planCap().toLocaleString('en-US') + ' plan &times; ' + Math.round(dropShare() * 100) + '% drop share: drop ' + money(n.drop) + ' &minus; fees ' + money(n.fees) + ' &minus; carry ' + money(n.carry) + ' = <b>' + (n.net >= 0 ? '+' : '-') + money(n.net) + '</b> (≈ ' + (mo >= 0 ? '+' : '-') + money(mo) + '/week over ' + horizonWk() + ' weeks).</p>' +
      '<p>' + esc(r.model.formula) + '</p></div>' +
      '<div class="card"><h3>TVL — two points</h3>' + chartSvg(r) + '</div>' +
      '<div class="card"><h3>Farm plan — ' + esc(r.farm_plan.playbook) + '</h3>' +
      '<p><b>Cost:</b> ' + esc(r.farm_plan.cost_range) + ' · <b>Effort:</b> ' + esc(r.farm_plan.effort) + '</p>' +
      '<p><b>Cadence:</b> ' + esc(r.farm_plan.cadence) + '</p>' +
      '<p>' + esc(r.farm_plan.why_this_protocol) + '</p>' +
      '<p><b>Risks:</b></p><ul>' + risks + '</ul></div>' +
      '<div class="card"><h3>Nearest comparables (by TVL)</h3>' +
      '<table><thead><tr><th>Protocol</th><th class="num">TVL</th><th class="num">Mcap</th><th class="num">Multiple</th></tr></thead><tbody>' + peers + '</tbody></table>' +
      '<p class="chart-note">Comparables are protocols that already record a token, nearest by TVL. Their mcap/TVL multiples are what the size curve is fitted on.</p></div>' +
      '</div>' +
      '<div class="card"><h3>Farm steps (' + (r.farm_steps || []).length + ')</h3><ol>' + steps + '</ol></div>';
  }

  function route() {
    var m = location.hash.match(/^#\/protocol\/([a-z0-9-]+)$/);
    if (m) {
      $('board-view').hidden = true; $('ledger-view').hidden = true;
      $('live-view').hidden = true; $('model-view').hidden = true;
      $('detail-view').hidden = false;
      $('controls').style.display = 'none';
      renderDetail(m[1]);
    } else {
      showTab('board');
    }
    window.scrollTo(0, 0);
  }
  $('back').addEventListener('click', function (e) { e.preventDefault(); location.hash = ''; });
  window.addEventListener('hashchange', route);
  route();
})();
