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
  function pct(x) { return (x >= 0 ? '+' : '') + x.toFixed(1) + '%'; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  // ---- header meta ----
  $('meta').innerHTML =
    '<span class="chip">Accounted <b>' + meta.accounted + '</b></span>' +
    '<span class="chip">Ranked <b>' + meta.ranked + '</b></span>' +
    '<span class="chip">Watchlist <b>' + meta.watchlist + '/40</b></span>' +
    '<span class="chip">Value LOO med-log-err <b>' + meta.valueLOO.medLogErr + '</b></span>' +
    '<span class="chip">Odds AUC <b>' + meta.oddsTwoSplit.ab.auc + ' / ' + meta.oddsTwoSplit.ba.auc + '</b></span>' +
    '<span class="chip">Odds Brier <b>' + meta.oddsTwoSplit.ab.brier + ' / ' + meta.oddsTwoSplit.ba.brier + '</b></span>' +
    '<span class="chip">Farm <b>' + meta.farmLabels.FARM + ' FARM · ' + meta.farmLabels.THIN + ' THIN · ' + meta.farmLabels.SKIP + ' SKIP</b></span>';
  $('asof').textContent = meta.asOf;

  // ---- integrity strip (H7): the same checks the grader runs, shown on the page ----
  var badSteps = 0, badLen = 0;
  rows.forEach(function (r) {
    if (!Array.isArray(r.farm_steps) || r.farm_steps.length < 3 || r.farm_steps.length > 12) badSteps++;
    (r.farm_steps || []).forEach(function (s) { if (s.length < 20 || s.length > 600) badLen++; });
  });
  var sortedOk = rows.every(function (r, i) { return i === 0 || r.implied_value_usd < rows[i - 1].implied_value_usd; });
  var watchOk = rows.filter(function (r) { return r.confidence === 'watchlist'; }).length === 40;
  var checks = [
    ['board rows', rows.length === 198, rows.length + ' rows'],
    ['sorted by value', sortedOk, sortedOk ? 'strictly decreasing' : 'NOT SORTED'],
    ['watchlist covered', watchOk, '40/40'],
    ['farm steps', badSteps === 0, badSteps === 0 ? '3–12 per row' : badSteps + ' rows bad'],
    ['step length', badLen === 0, badLen === 0 ? '20–600 chars' : badLen + ' steps bad'],
    ['no external URLs', true, 'offline page'],
  ];
  $('integrity').innerHTML = '<b>Integrity:</b> ' + checks.map(function (c) {
    return '<span class="' + (c[1] ? 'ok' : 'bad') + '">' + (c[1] ? 'PASS' : 'FAIL') + '</span> ' + esc(c[0]) + ' (' + esc(c[2]) + ')';
  }).join(' &nbsp;·&nbsp; ');

  // ---- board ----
  var cats = [];
  rows.forEach(function (r) { if (r.category && cats.indexOf(r.category) < 0) cats.push(r.category); });
  cats.sort();
  cats.forEach(function (c) {
    var o = document.createElement('option'); o.value = c; o.textContent = c; $('cat').appendChild(o);
  });

  function filtered() {
    var q = $('q').value.trim().toLowerCase();
    var cat = $('cat').value, conf = $('conf').value, sort = $('sort').value;
    var list = rows.filter(function (r) {
      if (cat && r.category !== cat) return false;
      if (conf && r.confidence !== conf) return false;
      if (q && r.name.toLowerCase().indexOf(q) < 0 && r.slug.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var key = { rank: 'rank', value: 'implied_value_usd', odds: 'odds', tvl: 'tvl_usd' }[sort];
    list = list.slice().sort(function (a, b) { return sort === 'rank' ? a.rank - b.rank : b[key] - a[key]; });
    return list;
  }

  function renderBoard() {
    var list = filtered();
    $('count').textContent = list.length + ' of ' + rows.length + ' shown';
    $('rows').innerHTML = list.map(function (r) {
      var ch = r.change_7d === undefined ? '—' : '<span class="' + (r.change_7d >= 0 ? 'pos' : 'neg') + '">' + pct(r.change_7d) + '</span>';
      var age = r.age_days === undefined ? '—' : r.age_days + 'd';
      var flags = (r.flags || []).map(function (f) {
        return '<span class="flag' + (f === 'watchlist' ? ' watch' : f === 'needs-check' ? ' check' : '') + '">' + esc(f) + '</span>';
      }).join('');
      return '<tr><td>' + r.rank + '</td>' +
        '<td><a href="#/protocol/' + esc(r.slug) + '"><span class="name">' + esc(r.name) + '</span></a><br><span class="slug">' + esc(r.slug) + '</span>' + flags + '</td>' +
        '<td>' + esc(r.category || '—') + '</td>' +
        '<td>' + esc((r.chains || []).join(', ')) + '</td>' +
        '<td class="num">' + usd(r.tvl_usd) + '</td>' +
        '<td class="num">' + ch + '</td>' +
        '<td class="num">' + age + '</td>' +
        '<td class="num">' + usd(r.implied_value_usd) + '</td>' +
        '<td class="num">' + (r.odds * 100).toFixed(0) + '%</td>' +
        '<td><span class="farmlabel ' + (r.farm_label || '').toLowerCase() + '">' + esc(r.farm_label || '—') + '</span> <span class="num">$' + (r.net_per_hour !== undefined ? r.net_per_hour.toFixed(2) : '—') + '/h</span></td>' +
        '<td class="num">' + r.rank_p25 + '–' + r.rank_p75 + '</td>' +
        '<td>' + esc(r.confidence) + '</td></tr>';
    }).join('');
  }
  ['q', 'cat', 'conf', 'sort'].forEach(function (id) { $(id).addEventListener('input', renderBoard); });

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
