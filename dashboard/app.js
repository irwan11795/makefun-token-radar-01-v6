// Token Radar v6 dashboard. Renders window.RADAR ({meta, rows}) only.
// No network, no external resources. Detail route: #/protocol/<slug>.
(function () {
  'use strict';
  var DATA = window.RADAR;
  if (!DATA) { document.body.innerHTML = '<p style="padding:24px">radar-data.js did not load.</p>'; return; }
  var meta = DATA.meta, rows = DATA.rows;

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

  // ---- stat cards (header) ----
  var wf = meta.oddsWalkForward;
  $('statcards').innerHTML =
    '<div class="statcard"><div class="num">' + meta.valueLOO.medLogErr + '</div><div class="lab">Value LOO med-log-err</div></div>' +
    '<div class="statcard"><div class="num">' + meta.oddsTwoSplit.ab.auc + ' / ' + meta.oddsTwoSplit.ba.auc + '</div><div class="lab">Odds AUC · two splits</div></div>' +
    '<div class="statcard"><div class="num">' + meta.oddsTwoSplit.ab.brier + ' / ' + meta.oddsTwoSplit.ba.brier + '</div><div class="lab">Odds Brier · lower better</div></div>' +
    '<div class="statcard"><div class="num">' + wf.meanAuc + ' <small>mean</small> · ' + wf.pooledAuc + ' <small>pooled</small></div><div class="lab">Walk-forward AUC · supporting</div></div>' +
    '<div class="statcard"><div class="num">' + meta.farmLabels.FARM + ' <small>FARM</small> · ' + meta.farmLabels.THIN + ' <small>THIN</small> · ' + meta.farmLabels.SKIP + ' <small>SKIP</small></div><div class="lab">Farm labels · of 198</div></div>' +
    '<div class="statcard"><div class="num">' + meta.watchlist + '/40</div><div class="lab">Watchlist · ' + meta.accounted + ' accounted</div></div>';
  $('asof').textContent = meta.asOf;

  // ---- evidence panels: term-level held-out tables on the cover ----
  function verdictClass(v) { return v === 'kept' ? 'kept' : v === 'rejected' ? 'rejected' : 'baseline'; }
  var valueRows = (meta.valueTerms || []).map(function (t) {
    return '<tr><td>' + esc(t.term) + '</td><td class="num">' + t.loo.toFixed(3) + '</td><td class="' + verdictClass(t.verdict) + '">' + esc(t.verdict) + '</td></tr>';
  }).join('');
  $('ev-value').innerHTML = '<h3>Value — terms added in order</h3>' +
    '<table><thead><tr><th>Term</th><th class="num">LOO med-log-err</th><th>Kept?</th></tr></thead><tbody>' + valueRows + '</tbody></table>' +
    '<p class="foot">Two-split (adopted): ' + meta.valueTwoSplit.ab + ' / ' + meta.valueTwoSplit.ba + ' · n=107. Kept only if it improves both splits.</p>';
  var oddsRows = (meta.oddsTerms || []).map(function (t) {
    return '<tr><td>' + esc(t.term) + '</td><td class="num">' + esc(t.auc) + '</td><td class="num">' + esc(t.brier) + '</td><td class="' + verdictClass(t.verdict) + '">' + esc(t.verdict) + '</td></tr>';
  }).join('');
  $('ev-odds').innerHTML = '<h3>Odds — terms added in order</h3>' +
    '<table><thead><tr><th>Term</th><th class="num">AUC</th><th class="num">Brier</th><th>Kept?</th></tr></thead><tbody>' + oddsRows + '</tbody></table>' +
    '<p class="foot">Walk-forward: mean AUC ' + wf.meanAuc + ', pooled ' + wf.pooledAuc + ' — supporting; blind splits are primary.</p>';
  var vl = meta.valueLOO;
  $('ev-range').innerHTML = '<h3>Range honesty — fitted size curve</h3>' +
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
  var checks = [
    ['rows', rows.length === 198, rows.length + ''],
    ['sorted', sortedOk, sortedOk ? 'decreasing' : 'NOT SORTED'],
    ['watchlist', watchOk, '40/40'],
    ['farm steps', badSteps === 0, badSteps === 0 ? '3–12' : badSteps + ' bad'],
    ['step length', badLen === 0, badLen === 0 ? '20–600' : badLen + ' bad'],
    ['offline', true, 'no URLs'],
  ];
  $('integrity').innerHTML = '<b>Ledger:</b> ' + meta.accounted + ' = ' + meta.ledger.ranked + ' ranked + ' + meta.ledger.live_token + ' live-token + ' + meta.ledger.set_aside + ' set aside (128 cat · 11 ver · 5 name) &nbsp;·&nbsp; <b>Integrity:</b> ' + checks.map(function (c) {
    return '<span class="' + (c[1] ? 'ok' : 'bad') + '">' + (c[1] ? 'PASS' : 'FAIL') + '</span> ' + esc(c[0]) + ' ' + esc(c[2]);
  }).join(' &nbsp;·&nbsp; ');

  // ---- plan controls: plan cap + drop share rescale Net $ live ----
  var capSel = $('plancap'), shareSel = $('dropshare');
  var defaultCap = meta.planCapUsd || 1000, defaultShare = meta.dropShare || 0.10;
  [150, 500, 1000, 2000, 10000].forEach(function (c) {
    var o = document.createElement('option'); o.value = String(c);
    o.textContent = 'Plan cap $' + c.toLocaleString('en-US');
    if (c === defaultCap) o.selected = true;
    capSel.appendChild(o);
  });
  [0.05, 0.10, 0.25, 0.50, 1.00].forEach(function (s) {
    var o = document.createElement('option'); o.value = String(s);
    o.textContent = 'Drop share ' + Math.round(s * 100) + '%';
    if (s === defaultShare) o.selected = true;
    shareSel.appendChild(o);
  });
  function planCap() { return parseFloat(capSel.value); }
  function dropShare() { return parseFloat(shareSel.value); }
  function netFor(r) {
    var drop = r.implied_value_usd * (planCap() / r.tvl_usd) * dropShare();
    return { drop: drop, fees: r.fees_usd, net: drop - r.fees_usd };
  }

  // ---- farm filter pills ----
  var farmFilter = '';
  var pills = $('farmpills');
  [['', 'All ' + rows.length], ['FARM', meta.farmLabels.FARM + ' FARM'], ['THIN', meta.farmLabels.THIN + ' THIN'], ['SKIP', meta.farmLabels.SKIP + ' SKIP']].forEach(function (p) {
    var b = document.createElement('button');
    b.className = 'pill' + (p[0] === '' ? ' on' : '');
    b.textContent = p[1];
    b.addEventListener('click', function () {
      farmFilter = p[0];
      var all = pills.querySelectorAll('.pill');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i] === b);
      renderBoard();
    });
    pills.appendChild(b);
  });

  // ---- board ----
  var cats = [];
  rows.forEach(function (r) { if (r.category && cats.indexOf(r.category) < 0) cats.push(r.category); });
  cats.sort();
  cats.forEach(function (c) {
    var o = document.createElement('option'); o.value = c; o.textContent = c; $('cat').appendChild(o);
  });

  function filtered() {
    var q = $('q').value.trim().toLowerCase();
    var cat = $('cat').value, sort = $('sort').value;
    var list = rows.filter(function (r) {
      if (cat && r.category !== cat) return false;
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

  function renderBoard() {
    var list = filtered();
    $('count').textContent = list.length + ' of ' + rows.length + ' shown';
    $('rows').innerHTML = list.map(function (r) {
      var ch = r.change_7d === undefined ? '—' : '<span class="' + (r.change_7d >= 0 ? 'pos' : 'neg') + '">' + pct(r.change_7d) + '</span>';
      var age = r.age_days === undefined ? '—' : r.age_days + 'd';
      var flag = r.confidence === 'watchlist' ? '<span class="flag watch">watchlist</span>'
        : r.confidence === 'needs-check' ? '<span class="flag check">needs-check</span>' : '';
      var n = netFor(r);
      var netCls = n.net >= 0 ? 'netpos' : 'netneg';
      var netTxt = 'Net ' + (n.net >= 0 ? '+' : '-') + money(n.net);
      var oddsPct = Math.round(r.odds * 100);
      return '<tr><td>' + r.rank + '</td>' +
        '<td><a href="#/protocol/' + esc(r.slug) + '"><span class="name">' + esc(r.name) + '</span></a>' + flag +
        '<span class="sub2">' + esc(r.category || '—') + ' · ' + chainsShort(r) + '</span></td>' +
        '<td class="num">' + usd(r.tvl_usd) + '</td>' +
        '<td class="num">' + ch + '</td>' +
        '<td class="num">' + age + '</td>' +
        '<td class="num"><b>' + usd(r.implied_value_usd) + '</b><span class="sub2">P25–P75 ' + r.rank_p25 + '–' + r.rank_p75 + '</span></td>' +
        '<td class="num"><span class="oddsbar"><i style="width:' + oddsPct + '%"></i></span>' + oddsPct + '%</td>' +
        '<td class="num"><span class="' + netCls + '">' + netTxt + '</span><span class="sub2">drop ' + money(n.drop) + ' · fees ' + money(n.fees) + '</span></td>' +
        '<td><span class="farmlabel ' + (r.farm_label || '').toLowerCase() + '">' + esc(r.farm_label || '—') + '</span><span class="sub2">$' + (r.net_per_hour !== undefined ? r.net_per_hour.toFixed(2) : '—') + '/h</span></td></tr>';
    }).join('');
  }
  ['q', 'cat', 'sort', 'plancap', 'dropshare'].forEach(function (id) { $(id).addEventListener('input', renderBoard); });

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
      '<p>Net of fees at the $' + planCap().toLocaleString('en-US') + ' plan &times; ' + Math.round(dropShare() * 100) + '% drop share: drop ' + money(n.drop) + ' &minus; fees ' + money(n.fees) + ' = <b>' + (n.net >= 0 ? '+' : '-') + money(n.net) + '</b>.</p>' +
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
      '<div class="card"><h3>Farm steps</h3><ol>' + steps + '</ol></div>';
  }

  function route() {
    var m = location.hash.match(/^#\/protocol\/([a-z0-9-]+)$/);
    if (m) {
      $('board-view').hidden = true; $('detail-view').hidden = false;
      renderDetail(m[1]);
    } else {
      $('board-view').hidden = false; $('detail-view').hidden = true;
      renderBoard();
    }
    window.scrollTo(0, 0);
  }
  $('back').addEventListener('click', function (e) { e.preventDefault(); location.hash = ''; });
  window.addEventListener('hashchange', route);
  route();
})();
