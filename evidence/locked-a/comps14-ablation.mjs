// Token Radar — RONDE ABLASI COMPS14 (deklarasi room seq 9548, arahan Yuko seq 9547).
// Jalur fusi DITUTUP (Yuko 9547); ronde ini ablasi mekanisme comps14, bukan fusi.
// Kandidat dideklarasikan di muka (seq 9548), satu spec per kandidat:
//   R0: C1 logit 14-fitur ala comps lengkap (definisi persis ronde WF-focused seq 9546).
//   A1: C1 tanpa cat_rate (cat_rate diganti prior global — tanpa info kategori train-only).
//   A2: C1 tanpa 8 keyword nama (liquid/dex/sol/bridge/stake/eth/yield/perp dihapus).
//   A3: C1 tanpa age + age^2 (age dihapus; null-age tidak lagi di-median-kan).
// Ablasi diimplementasikan sebagai fitur KONSTAN (nilai sama semua baris) supaya
// dimensi tetap 14, jalur standardisasi + fitLogit identik, dan yang diukur murni
// kontribusi kelompok fitur itu — bukan perubahan geometri kode.
// Protokol blind (A) + WF (A)/Lucy sama dengan recount seq 9382 / uji rank614 seq 9535 /
// ronde WF-focused seq 9546. Dilaporkan rank614 DAN all758 (transparansi) + rincian
// fold WF. Tanpa tuning di (A).
// Feature/model code S3/v7/comps14 copied VERBATIM from work/wf-focused-round.mjs
// (sama feats/makeCtx/fitLogit/mkLogit/comps14Raw/fitComps14/comps14Row/mkComps14,
// ditambah parameter ablation saja). relCore + nestedFusion dipertahankan verbatim
// tapi TIDAK dipakai ronde ini (jalur fusi ditutup); port check relCore tetap jalan
// sebagai verifikasi lingkungan harness.
// Snapshot sha256 42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393.
// blind-splits.json sha256 239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e.
// NEVER touches the frozen entry (HEAD 6d9098a). No upload, no room post, no submit.
import { readFileSync, writeFileSync } from 'node:fs';

const snap = JSON.parse(readFileSync(
  '/home/hatch/workspace/makefun/token-radar-01-kit-new/token-radar-01-kit/input/snapshot.json', 'utf8'));
const P = snap.protocols;
const BS = JSON.parse(readFileSync(
  '/home/hatch/workspace/makefun/token-radar-v6/work/locked-split/blind-splits.json', 'utf8'));
const LED = JSON.parse(readFileSync(
  '/home/hatch/workspace/makefun/token-radar-v6/ledger.json', 'utf8'));
const RANKED = new Set(LED.ranked);
const LIVE = new Set(LED.live_token);
const SET_ASIDE = new Set(LED.set_aside.map((d) => d.slug));
const RANK614 = new Set([...RANKED, ...LIVE]);
const ALL758 = new Set(P.map((p) => p.slug));
const UNIVERSES = { rank614: RANK614, all758: ALL758 };
const AS_OF = new Date(snap.as_of + 'T00:00:00Z');
const log10 = (x) => Math.log10(x);
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const sigmoid = (z) => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))));
const ageDays = (p) => p.listed_at ? Math.round((AS_OF - new Date(p.listed_at + 'T00:00:00Z')) / 86400000) : null;
const yearOf = (p) => p.listed_at ? parseInt(p.listed_at.slice(0, 4), 10) : null;
const winsorChange = (p) => p.change_7d === null ? null : clamp(p.change_7d, -50, 100);
const hasTok = (p) => (p.gecko_id || p.symbol) ? 1 : 0;
function auc(scores, labels) {
  const pos = [], neg = [];
  scores.forEach((s, i) => (labels[i] === 1 ? pos : neg).push(s));
  if (!pos.length || !neg.length) return NaN;
  let wins = 0, ties = 0;
  for (const a of pos) for (const b of neg) { if (a > b) wins++; else if (a === b) ties++; }
  return (wins + 0.5 * ties) / (pos.length * neg.length);
}
function brier(scores, labels) { return mean(scores.map((s, i) => (s - labels[i]) ** 2)); }
function sdPop(a) { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); }
function sdSamp(a) { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); }

const ODDS_CATS = ['Dexs', 'Lending', 'Liquid Staking', 'Bridge', 'CEX', 'Risk Curators', 'Yield', 'RWA'];
const ODDS_CHAINS15 = ['Ethereum', 'Arbitrum', 'Binance', 'Base', 'Solana', 'Avalanche', 'Polygon', 'Optimism', 'Bitcoin', 'Hyperliquid L1', 'Monad', 'Tron', 'Robinhood Chain', 'Linea', 'Plasma'];
const ALL_CATS = [...new Set(P.map((p) => p.category || '(null)'))];

function makeCtx(train, alpha = 5) {
  const sm = (n, y) => n >= 5 ? (y + alpha * 0.55) / (n + alpha) : 0.55;
  const catRates = {}, chainRates = {}, yearRates = {};
  const mc = {}, mh = {}, my = {};
  const catTvl = {};
  for (const p of train) {
    const c = p.category || '(null)'; mc[c] = mc[c] || { n: 0, y: 0 }; mc[c].n++; if (hasTok(p)) mc[c].y++;
    for (const ch of p.chains) { mh[ch] = mh[ch] || { n: 0, y: 0 }; mh[ch].n++; if (hasTok(p)) mh[ch].y++; }
    const y = yearOf(p); const yk = y === null ? 'null' : String(y);
    my[yk] = my[yk] || { n: 0, y: 0 }; my[yk].n++; if (hasTok(p)) my[yk].y++;
    (catTvl[c] = catTvl[c] || []).push(log10(p.tvl_usd));
  }
  for (const [c, v] of Object.entries(mc)) catRates[c] = sm(v.n, v.y);
  for (const [c, v] of Object.entries(mh)) chainRates[c] = sm(v.n, v.y);
  for (const [c, v] of Object.entries(my)) yearRates[c] = sm(v.n, v.y);
  for (const c of Object.keys(catTvl)) catTvl[c].sort((a, b) => a - b);
  return { catRates, chainRates, yearRates, catTvl, alpha, allTvl: train.map((p) => log10(p.tvl_usd)).sort((a, b) => a - b) };
}
function pctInSorted(sorted, v) {
  if (!sorted || !sorted.length) return 0.5;
  let lo = 0, hi = sorted.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (sorted[mid] <= v) lo = mid + 1; else hi = mid; }
  return lo / sorted.length;
}
function ageBuckets4(a) {
  if (a === null) return [0, 0, 0, 0];
  if (a < 365) return [1, 0, 0, 0];
  if (a < 730) return [0, 1, 0, 0];
  if (a < 1095) return [0, 0, 1, 0];
  return [0, 0, 0, 1];
}
function yearBuckets(y) {
  if (y === null) return [0, 0, 0, 0, 0];
  if (y <= 2022) return [1, 0, 0, 0, 0];
  if (y === 2023) return [0, 1, 0, 0, 0];
  if (y === 2024) return [0, 0, 1, 0, 0];
  if (y === 2025) return [0, 0, 0, 1, 0];
  return [0, 0, 0, 0, 1];
}
function feats(p, spec, ctx) {
  const row = [];
  const ch = winsorChange(p);
  const a = ageDays(p);
  const y = yearOf(p);
  const lt = (log10(p.tvl_usd) - 8) / 2;
  const la = a === null ? 0 : log10(1 + a) / 3;
  const catRate = (ctx.catRates[p.category || '(null)'] ?? 0.5) * 2 - 1;
  const rs = p.chains.map((c) => ctx.chainRates[c] ?? 0.55);
  const chainMean = mean(rs) * 2 - 1;
  const chainMax = Math.max(...rs) * 2 - 1;
  const era = y === null ? 0 : (y - 2023.5) / 2.5;
  if (spec.includes('BASE')) {
    row.push(1, lt);
    row.push(ch === null ? 0 : ch / 50, ch === null ? 1 : 0);
    row.push(la, a === null ? 1 : 0);
    for (const c of ODDS_CATS) row.push(p.category === c ? 1 : 0);
    for (const c of ODDS_CHAINS15) row.push(p.chains.includes(c) ? 1 : 0);
  }
  if (spec.includes('B4')) row.push(...ageBuckets4(a));
  if (spec.includes('PEER')) row.push(catRate, chainMean, chainMax);
  if (spec.includes('ERA')) { row.push(era, ...yearBuckets(y), y === null ? 1 : 0); }
  if (spec.includes('ERARATE')) row.push(((ctx.yearRates[y === null ? 'null' : String(y)] ?? 0.55) * 2) - 1);
  if (spec.includes('DIGIT')) row.push(/\d/.test(p.name) ? 1 : 0);
  if (spec.includes('NAME')) row.push(p.name.length / 15, p.name.trim().split(/\s+/).length / 3);
  if (spec.includes('NCHAIN')) {
    row.push(Math.log10(1 + p.chains.length) / 1);
    const n = p.chains.length;
    row.push(n === 1 ? 1 : 0, n === 2 ? 1 : 0, n >= 3 && n <= 4 ? 1 : 0, n >= 5 ? 1 : 0);
  }
  if (spec.includes('CHAIN2')) {
    const mn = Math.min(...rs) * 2 - 1;
    const sd = Math.sqrt(mean(rs.map((v) => (v - mean(rs)) ** 2))) * 2;
    row.push(mn, sd);
  }
  if (spec.includes('CATALL')) for (const c of ALL_CATS) row.push(p.category === c ? 1 : 0);
  if (spec.includes('INTER')) {
    row.push(lt * era, lt * catRate, la * era, lt * (ch === null ? 0 : ch / 50), (ch === null ? 0 : ch / 50) * la, catRate * chainMean);
  }
  if (spec.includes('TVL2')) row.push(lt * lt, (ch === null ? 0 : ch / 50) ** 2, ch === null ? 0 : Math.abs(ch) / 50);
  if (spec.includes('PCTCAT')) row.push(pctInSorted(ctx.catTvl[p.category || '(null)'], log10(p.tvl_usd)) * 2 - 1);
  if (spec.includes('TVLCAT')) for (const c of ODDS_CATS) row.push(p.category === c ? lt : 0);
  if (spec.includes('CHGB')) { const c = ch === null ? 0 : ch; row.push(c > 20 ? 1 : 0, c < -20 ? 1 : 0, c > 5 && c <= 20 ? 1 : 0, c >= -5 && c <= 5 ? 1 : 0, Math.abs(c) / 50); }
  if (spec.includes('KEYW')) { const nm = p.name.toLowerCase(); for (const kw of ['v2', 'lend', 'liquid', 'swap', 'eth', 'dex', 'ai', 'btc']) row.push(nm.includes(kw) ? 1 : 0); }
  if (spec.includes('RARECH')) { const TOP15 = new Set(ODDS_CHAINS15); const rc = p.chains.filter((c) => !TOP15.has(c)).length; row.push(rc / 4, rc >= 4 ? 1 : 0); }
  if (spec.includes('TVLPCT')) row.push(pctInSorted(ctx.allTvl, log10(p.tvl_usd)) * 2 - 1);
  if (spec.includes('NAMEKW')) {
    const nm = p.name.toLowerCase();
    for (const kw of ['dao', 'labs', 'finance', 'swap', 'farm', 'yield', 'stake', 'bridge', 'chain', 'protocol', 'network', 'vault']) row.push(nm.includes(kw) ? 1 : 0);
  }
  if (spec.includes('HASMCAP')) row.push(p.mcap_usd !== null && p.mcap_usd !== undefined ? 1 : 0);
  return row;
}
function fitLogit(X, y, iters = 1200, lr = 0.5, lambda = 0.01) {
  const d = X[0].length;
  const beta = new Array(d).fill(0);
  for (let it = 0; it < iters; it++) {
    const grad = new Array(d).fill(0);
    for (let i = 0; i < X.length; i++) {
      const e = sigmoid(dot(X[i], beta)) - y[i];
      for (let j = 0; j < d; j++) grad[j] += e * X[i][j];
    }
    for (let j = 0; j < d; j++) beta[j] -= lr * (grad[j] / X.length + lambda * beta[j]);
  }
  return beta;
}
function mkLogit(spec, lambda = 0.01, alpha = 5) {
  return (train) => {
    const ctx = makeCtx(train, alpha);
    const beta = fitLogit(train.map((p) => feats(p, spec, ctx)), train.map(hasTok), 1200, 0.5, lambda);
    return (p) => sigmoid(dot(feats(p, spec, ctx), beta));
  };
}

// ---- C1: logit 14-fitur ala comps (implementasi sendiri dari deskripsi) ----
// Deskripsi mekanisme Hana (Yuko seq 9530, verifikasi exact 0.8399): "logit
// terstandardisasi L2=3, 14 fitur terpangkas (log TVL, growth 7d clamp, cat_rate
// shrink n/(n+8) train-only, versioned, 8 keyword nama liquid/dex/sol/bridge/
// stake/eth/yield/perp, age + age²), konteks train-only". Kode Hana tidak disalin
// dan tidak dijalankan; ini rekonstruksi dari deskripsi itu. Pilihan yang TIDAK
// ada di deskripsi dan saya tetapkan di sini (terdokumentasi, bukan tuning):
//  - log TVL = log10(max(1,tvl)); growth = change_7d clamp(-50,100), null -> 0
//    (rentang clamp sama dengan harness Meguri).
//  - cat_rate = (n_pos + 8*prior)/(n + 8), prior = token rate train (= te_map
//    Yuri smooth=8); kategori tak terlihat di train -> prior.
//  - age dalam TAHUN sejak listed_at ke snapshot as_of; null -> median train
//    (upper median); age² = age^2. Standardisasi tiap fitur dengan train mean /
//    population-std (std=0 -> 0). Intercept 1 di depan, fitLogit harness yang
//    sama (lambda=0.01, 1200 iter) seperti S3 — "L2=3" Hana ada di parameterisasi
//    Python/Adam, sementara harness ini memakai parameterisasi Node; keduanya
//    berada di rezim regularisasi yang sama (lambda Node 0.01 ~ lam Python 3-4.5
//    pada n~450). Sanity check: blind rank614 C1 vs Hana 0.8399 / Yuko comps14
//    0.8431 dilaporkan di bawah, tanpa tuning.
const COMPS14_KW = ['liquid', 'dex', 'sol', 'bridge', 'stake', 'eth', 'yield', 'perp'];
function comps14Raw(p, ctx14, ablation = 'none') {
  const lt = Math.log10(Math.max(1, p.tvl_usd));
  const ch = p.change_7d === null || p.change_7d === undefined ? 0 : clamp(p.change_7d, -50, 100);
  const cat = p.category || 'Other';
  // A1: cat_rate diganti prior global (konstan semua baris -> 0 setelah standardisasi).
  const cr = ablation === 'no-catrate' ? ctx14.prior : (ctx14.catTe[cat] ?? ctx14.prior);
  const ver = /-v\d+$/.test(p.slug) ? 1 : 0;
  const nm = p.name.toLowerCase();
  // A2: 8 keyword dihapus (konstan 0 semua baris -> 0 setelah standardisasi).
  const kws = ablation === 'no-keywords' ? COMPS14_KW.map(() => 0) : COMPS14_KW.map((kw) => nm.includes(kw) ? 1 : 0);
  // A3: age + age^2 dihapus (konstan 0 semua baris -> 0 setelah standardisasi;
  // null-age tidak lagi di-median-kan karena age tidak dipakai sama sekali).
  const age = ablation === 'no-age' ? 0 : ctx14.ageOf(p);
  return [lt, ch, cr, ver, ...kws, age, age * age];
}
function fitComps14(train, ablation = 'none') {
  const prior = mean(train.map(hasTok));
  const catAgg = {};
  for (const p of train) { const c = p.category || 'Other'; catAgg[c] = catAgg[c] || { n: 0, y: 0 }; catAgg[c].n++; if (hasTok(p)) catAgg[c].y++; }
  const catTe = {};
  for (const [c, v] of Object.entries(catAgg)) catTe[c] = (v.y + 8 * prior) / (v.n + 8);
  const ages = train.filter((p) => p.listed_at).map((p) => Math.max(0, ageDays(p) / 365.25)).sort((a, b) => a - b);
  const medAge = ages.length ? ages[Math.floor(ages.length / 2)] : 0;
  const ageOf = (p) => p.listed_at ? Math.max(0, ageDays(p) / 365.25) : medAge;
  const ctx = { prior, catTe, medAge, ageOf };
  const raw = train.map((p) => comps14Raw(p, ctx, ablation));
  const mean14 = [], sd14 = [];
  for (let j = 0; j < 14; j++) { const col = raw.map((r) => r[j]); mean14.push(mean(col)); sd14.push(sdPop(col)); }
  return { ...ctx, mean14, sd14 };
}
function comps14Row(p, ctx, ablation = 'none') {
  const raw = comps14Raw(p, ctx, ablation);
  return raw.map((v, j) => ctx.sd14[j] === 0 ? 0 : (v - ctx.mean14[j]) / ctx.sd14[j]);
}
function mkComps14(ablation = 'none') {
  return (train) => {
    const ctx = fitComps14(train, ablation);
    const beta = fitLogit(train.map((p) => [1, ...comps14Row(p, ctx, ablation)]), train.map(hasTok), 1200, 0.5, 0.01);
    return (p) => sigmoid(dot([1, ...comps14Row(p, ctx, ablation)], beta));
  };
}

// ---- relCore: port Yuri RelFit (h3-breakthrough5.py), kolom cohort-rank+clone ----
// Kolom RelFit yang dipakai (indeks di transform()): 28 stem_te-0.5, 29 log1p(stem_n),
// 30 first_tok_te-0.5, 31 log1p(first_tok_n), 32 prefix_te-0.5, 37 pct(cat_dates),
// 38 (yr-min(cat_dates))/3, 39 pct(cat_tvl), 40 pct(first_tvl), 41 pct(era_tvl),
// 42 pct(cat_chg). "cohort-rank+clone" persis definisi Yuko seq 9516 (ablasi:
// dropping cohortrank -> 0.7566, dropping clone -> 0.7702).
// te_map Yuri: TE = (a + smooth*prior)/(b + smooth), prior = token rate train.
// _pct Yuri = np.searchsorted(arr, x)/len (side left = hitung elemen < x) —
// di-port sebagai pctLeft di bawah (bukan pctInSorted harness yang menghitung <=).
// stem(): strip -v<digits> lalu strip sufiks -(protocol|finance|network|labs|dao|
// defi|app|io|fi). yr_frac: tahun + (bulan-1)/12 + (hari-1)/365, null bila tanpa
// listed_at. Semua statistik fit dari train saja. Diverifikasi kolom-per-kolom
// terhadap Python RelFit (dump /tmp/relcore-py-rep1.json + wf-f1) sebelum evaluasi.
function stemOf(slug) { return slug.replace(/-v\d+$/, '').replace(/-(protocol|finance|network|labs|dao|defi|app|io|fi)$/, ''); }
function yrFrac(p) {
  if (!p.listed_at) return null;
  return parseInt(p.listed_at.slice(0, 4), 10) + (parseInt(p.listed_at.slice(5, 7), 10) - 1) / 12 + (parseInt(p.listed_at.slice(8, 10), 10) - 1) / 365;
}
function teMapRel(train, keyFn, smooth) {
  const agg = {}; let ysum = 0;
  for (const p of train) { const y = hasTok(p); ysum += y; for (const k of keyFn(p)) { agg[k] = agg[k] || { a: 0, b: 0 }; agg[k].a += y; agg[k].b += 1; } }
  const prior = ysum / train.length;
  const te = {};
  for (const [k, v] of Object.entries(agg)) te[k] = (v.a + smooth * prior) / (v.b + smooth);
  return { te, prior };
}
function pctLeft(sorted, v) {
  if (!sorted || !sorted.length) return 0.5;
  let lo = 0, hi = sorted.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (sorted[mid] < v) lo = mid + 1; else hi = mid; }
  return lo / sorted.length;
}
function fitRelCore(train) {
  const prior = mean(train.map(hasTok));
  const stemTe = teMapRel(train, (p) => [stemOf(p.slug)], 4);
  const firstTokTe = teMapRel(train, (p) => [p.slug.split('-')[0]], 6);
  const prefixTe = teMapRel(train, (p) => [p.slug.replace(/[^a-z]/g, '').slice(0, 4)], 6);
  const stemN = {}, firstTokN = {};
  for (const p of train) { const s = stemOf(p.slug); stemN[s] = (stemN[s] || 0) + 1; const f = p.slug.split('-')[0]; firstTokN[f] = (firstTokN[f] || 0) + 1; }
  const catDates = {}, catTvl = {}, firstTvl = {}, eraTvl = {}, catChg = {};
  for (const p of train) {
    const cat = p.category || 'Other';
    const lt = Math.log10(Math.max(1, p.tvl_usd));
    (catTvl[cat] = catTvl[cat] || []).push(lt);
    (catChg[cat] = catChg[cat] || []).push(p.change_7d || 0);
    if (p.chains && p.chains.length) (firstTvl[p.chains[0]] = firstTvl[p.chains[0]] || []).push(lt);
    const y = yrFrac(p);
    if (y !== null) {
      (catDates[cat] = catDates[cat] || []).push(y);
      (eraTvl[p.listed_at.slice(0, 4)] = eraTvl[p.listed_at.slice(0, 4)] || []).push(lt);
    }
  }
  for (const d of [catDates, catTvl, firstTvl, eraTvl, catChg]) for (const k of Object.keys(d)) d[k].sort((a, b) => a - b);
  return { prior, stemTe: stemTe.te, stemN, firstTokTe: firstTokTe.te, firstTokN, prefixTe: prefixTe.te, catDates, catTvl, firstTvl, eraTvl, catChg };
}
function relCoreRow(p, ctx) {
  const cat = p.category || 'Other';
  const ch = p.chains || [];
  const lt = Math.log10(Math.max(1, p.tvl_usd));
  const y = yrFrac(p);
  const stem = stemOf(p.slug);
  const firstTok = p.slug.split('-')[0];
  const prefix = p.slug.replace(/[^a-z]/g, '').slice(0, 4);
  const f28 = (ctx.stemTe[stem] ?? ctx.prior) - 0.5;
  const f29 = Math.log1p(ctx.stemN[stem] || 0);
  const f30 = (ctx.firstTokTe[firstTok] ?? ctx.prior) - 0.5;
  const f31 = Math.log1p(ctx.firstTokN[firstTok] || 0);
  const f32 = (ctx.prefixTe[prefix] ?? ctx.prior) - 0.5;
  const f37 = y === null ? 0.5 : pctLeft(ctx.catDates[cat], y);
  const f38 = (y !== null && ctx.catDates[cat] && ctx.catDates[cat].length) ? (y - ctx.catDates[cat][0]) / 3 : 0.0;
  const f39 = pctLeft(ctx.catTvl[cat], lt);
  const f40 = pctLeft(ch.length ? ctx.firstTvl[ch[0]] : undefined, lt);
  const f41 = pctLeft(p.listed_at ? ctx.eraTvl[p.listed_at.slice(0, 4)] : undefined, lt);
  const f42 = pctLeft(ctx.catChg[cat], p.change_7d || 0);
  return [f28, f29, f30, f31, f32, f37, f38, f39, f40, f41, f42];
}
function mkRelCore() {
  return (train) => {
    const ctx = fitRelCore(train);
    const beta = fitLogit(train.map((p) => [1, ...relCoreRow(p, ctx)]), train.map(hasTok), 1200, 0.5, 0.01);
    return (p) => sigmoid(dot([1, ...relCoreRow(p, ctx)], beta));
  };
}

// ---- Fusi nested: bobot dipilih HANYA dari inner-OOF train (seed 777) ----
// Inner folds: stratified 5-fold, group-aware (grup = slug tanpa -v<digits>;
// satu grup satu fold), shuffle grup per label dengan mulberry32(777).
// Blend: ranknorm Yuri (rank 0..n-1 / (n-1) di dalam set yang dinilai), bobot w
// di grid simplex {0, 0.1, ..., 1} dipilih dari AUC inner-OOF; seri -> w paling
// dekat 0.5, lalu w terkecil. Brier fusi dihitung atas skor rank (bukan
// probabilitas terkalibrasi) — dilaporkan apa adanya dengan catatan ini.
function mulberry32(seed) { let a = seed >>> 0; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function innerFolds(train, k = 5, seed = 777) {
  const groups = new Map();
  train.forEach((p, i) => {
    const g = grp(p.slug);
    if (!groups.has(g)) groups.set(g, { rows: [], labels: new Set() });
    groups.get(g).rows.push(i);
    groups.get(g).labels.add(hasTok(p));
  });
  let mixedGroups = 0;
  const byLabel = { 0: [], 1: [] };
  for (const [g, v] of [...groups.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    if (v.labels.size > 1) mixedGroups++;
    const lab = v.labels.size === 1 ? [...v.labels][0] : (v.rows.reduce((s, i) => s + hasTok(train[i]), 0) / v.rows.length >= 0.5 ? 1 : 0);
    byLabel[lab].push(v.rows);
  }
  const rng = mulberry32(seed);
  const folds = Array.from({ length: k }, () => []);
  for (const lab of [0, 1]) {
    const arr = byLabel[lab].slice();
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; }
    arr.forEach((rows, idx) => { for (const r of rows) folds[idx % k].push(r); });
  }
  return { folds, mixedGroups, nGroups: groups.size };
}
function ranknorm(scores) {
  const idx = scores.map((_, i) => i).sort((a, b) => scores[a] - scores[b]);
  const r = new Array(scores.length);
  idx.forEach((orig, rank) => { r[orig] = rank / Math.max(1, scores.length - 1); });
  return r;
}
function nestedFusion(viewA, viewB, train, test) {
  const { folds, mixedGroups } = innerFolds(train, 5, 777);
  const oofA = new Array(train.length), oofB = new Array(train.length);
  folds.forEach((foldIdx) => {
    const inSet = new Set(foldIdx);
    const innerTrain = train.filter((_, i) => !inSet.has(i));
    const fA = viewA(innerTrain), fB = viewB(innerTrain);
    for (const i of foldIdx) { oofA[i] = fA(train[i]); oofB[i] = fB(train[i]); }
  });
  const rnA = ranknorm(oofA), rnB = ranknorm(oofB);
  const yTr = train.map(hasTok);
  let bestW = 0.5, bestAUC = -Infinity;
  for (let wi = 0; wi <= 10; wi++) {
    const w = wi / 10;
    const blended = rnA.map((a, i) => w * a + (1 - w) * rnB[i]);
    const a = auc(blended, yTr);
    if (a > bestAUC + 1e-12) { bestAUC = a; bestW = w; }
    else if (Math.abs(a - bestAUC) <= 1e-12 && Math.abs(w - 0.5) < Math.abs(bestW - 0.5)) { bestW = w; }
  }
  const fA = viewA(train), fB = viewB(train);
  const sA = test.map((p) => fA(p)), sB = test.map((p) => fB(p));
  const rA = ranknorm(sA), rB = ranknorm(sB);
  const blended = rA.map((a, i) => bestW * a + (1 - bestW) * rB[i]);
  return { scores: blended, w: bestW, innerOOF_AUC: bestAUC, innerOOF_AUC_A: auc(rnA, yTr), innerOOF_AUC_B: auc(rnB, yTr), mixedGroups };
}

// ---- models (identical specs to blind-lift report) ----
const B4 = ['BASE', 'B4'];
const CORE = [...B4, 'PEER', 'DIGIT', 'NCHAIN', 'PCTCAT'];
const RICH = [...CORE, 'INTER', 'CHAIN2'];
const C4 = [...RICH, 'NAMEKW'];
// ---- views + candidates (deklarasi seq 9538 — ukur ketiganya, jangan tambah) ----
const VIEWS = {
  S3: mkLogit([...C4, 'KEYW'], 0.01, 5),
  v7: mkLogit(B4, 0.01, 5),
  comps14: mkComps14(),
  relCore: mkRelCore(),
};
const CANDIDATES = {
  // Deklarasi seq 9548 — ukur keempatnya, jangan tambah, jangan pilih sesudah lihat hasil.
  'R0 C1 full (reference)': { type: 'single', view: mkComps14('none') },
  'A1 C1 no-catrate': { type: 'single', view: mkComps14('no-catrate') },
  'A2 C1 no-keywords': { type: 'single', view: mkComps14('no-keywords') },
  'A3 C1 no-age': { type: 'single', view: mkComps14('no-age') },
};
function evalCand(cand, train, test) {
  if (cand.type === 'single') {
    const f = cand.view(train);
    return { scores: test.map((p) => f(p)) };
  }
  return nestedFusion(cand.viewA, cand.viewB, train, test);
}
function evalScores(scores, test) {
  return { auc: auc(scores, test.map(hasTok)), brier: brier(scores, test.map(hasTok)), n: test.length,
    nPos: test.filter(hasTok).length, nNeg: test.length - test.filter(hasTok).length };
}

const bySlug = new Map(P.map((p) => [p.slug, p]));
// ---- 0. universe verification (rank614 vs all758) ----
{
  const inSnap = (s) => bySlug.has(s);
  const pos = (s) => hasTok(bySlug.get(s)) === 1;
  console.log('UNIVERSE VERIFICATION');
  console.log(`  ledger: ranked=${RANKED.size} live=${LIVE.size} set_aside=${SET_ASIDE.size} accounted=${LED.accounted}`);
  console.log(`  disjoint: ranked&live=${[...RANKED].filter((s) => LIVE.has(s)).length} ranked&set_aside=${[...RANKED].filter((s) => SET_ASIDE.has(s)).length} live&set_aside=${[...LIVE].filter((s) => SET_ASIDE.has(s)).length}`);
  console.log(`  union ranked+live+set_aside=${new Set([...RANKED, ...LIVE, ...SET_ASIDE]).size} (expect 758); all in snapshot=${[...RANKED, ...LIVE, ...SET_ASIDE].every(inSnap)}`);
  console.log(`  labels: ranked hasTok=1: ${[...RANKED].filter(pos).length} (expect 0); live hasTok=0: ${[...LIVE].filter((s) => !pos(s)).length} (expect 0); set_aside hasTok=1: ${[...SET_ASIDE].filter(pos).length} (expect 0)`);
  console.log(`  rank614 size=${RANK614.size} (expect 614); all758 size=${ALL758.size} (expect 758)`);
  const reasonCounts = {};
  for (const d of LED.set_aside) { const k = d.reason.split(':')[0]; reasonCounts[k] = (reasonCounts[k] || 0) + 1; }
  console.log(`  set_aside reasons: ${JSON.stringify(reasonCounts)}`);
}

const grp = (s) => s.replace(/-v\d+$/, '');
const fmt = (x, d = 4) => Number.isNaN(x) ? 'NaN' : x.toFixed(d);

// ---- 1. assignment verification ----
const verif = { reps: [] };
for (const r of BS.repetitions) {
  const trSet = new Set(r.train), teSet = new Set(r.test);
  const missing = [...r.train, ...r.test].filter((s) => !bySlug.has(s));
  const slugOverlap = [...trSet].filter((s) => teSet.has(s)).length;
  const gTr = new Set(r.train.map(grp)), gTe = new Set(r.test.map(grp));
  const groupOverlap = [...gTr].filter((g) => gTe.has(g)).length;
  const posTr = r.train.filter((s) => hasTok(bySlug.get(s))).length;
  const posTe = r.test.filter((s) => hasTok(bySlug.get(s))).length;
  verif.reps.push({ rep: r.rep, seed: r.seed, nTrain: r.train.length, nTest: r.test.length,
    union: new Set([...r.train, ...r.test]).size, missing: missing.length,
    slugOverlap, groupOverlap, posTrain: posTr, posTest: posTe });
}
console.log('ASSIGNMENT VERIFICATION (per rep: train/test/union/missing/slugOverlap/groupOverlap/posTr/posTe)');
for (const v of verif.reps) console.log(`rep ${v.rep} seed ${v.seed}: ${v.nTrain}/${v.nTest} union=${v.union} missing=${v.missing} slugOverlap=${v.slugOverlap} groupOverlap=${v.groupOverlap} pos ${v.posTrain}/${v.posTest}`);

// ---- 1b. relCore port check: Node port must match Python RelFit column-for-column ----
// Ground truth: work/relcore-py-rep1.json + work/relcore-py-wf-f1.json (regenerated
// by work/relcore_verify.py from Yuri RelFit; rep1 train 364/test 250, wf-f1
// train 147/test 109). Abort loudly if max abs diff > 1e-9 — no fusion numbers
// may be reported from a broken port.
{
  let maxDiff = 0, worst = '';
  for (const label of ['rep1', 'wf-f1']) {
    const py = JSON.parse(readFileSync(`/home/hatch/workspace/makefun/token-radar-v6/work/relcore-py-${label}.json`, 'utf8'));
    const train = py.train.map((s) => bySlug.get(s));
    const test = py.test.map((s) => bySlug.get(s));
    const ctx = fitRelCore(train);
    test.forEach((p, i) => relCoreRow(p, ctx).forEach((v, j) => {
      const d = Math.abs(v - py.rows[i][j]);
      if (d > maxDiff) { maxDiff = d; worst = `${label} test[${i}] (${p.slug}) col${py.cols[j]} node=${v} py=${py.rows[i][j]}`; }
    }));
  }
  console.log(`\nRELCORE PORT CHECK vs Python RelFit: max abs diff ${maxDiff}${worst ? ` (worst: ${worst})` : ''}`);
  if (maxDiff > 1e-9) {
    console.error('*** RELCORE PORT CHECK FAIL: Node relCore != Python RelFit — aborting, no fusion numbers reported.');
    process.exit(1);
  }
  console.log('  => relCore port check PASS (<= 1e-9).');
  verif.relCorePortCheck = { maxAbsDiff: maxDiff, worst, pass: true };
}

// ---- 2. blind (A): frozen assignment, 10 reps, per universe ----
// rank614: train/test restricted to rank614 slugs (fit + evaluasi hanya 198+416).
// all758: transparency (reproduces recount-results.json — cross-check below).
function evalSplit(factory, train, test) {
  const f = factory(train);
  const s = test.map((p) => f(p));
  return { auc: auc(s, test.map(hasTok)), brier: brier(s, test.map(hasTok)), n: test.length,
    nPos: test.filter(hasTok).length, nNeg: test.length - test.filter(hasTok).length };
}
const blind = {};
for (const [uname, uset] of Object.entries(UNIVERSES)) {
  blind[uname] = {};
  for (const [name, cand] of Object.entries(CANDIDATES)) {
    const perRep = [];
    for (const r of BS.repetitions) {
      const train = r.train.filter((s) => uset.has(s)).map((s) => bySlug.get(s));
      const test = r.test.filter((s) => uset.has(s)).map((s) => bySlug.get(s));
      // group-overlap check on the restricted split (subset of a no-overlap assignment)
      const gTr = new Set(r.train.filter((s) => uset.has(s)).map(grp));
      const gTe = new Set(r.test.filter((s) => uset.has(s)).map(grp));
      const go = [...gTr].filter((g) => gTe.has(g)).length;
      const ev = evalCand(cand, train, test);
      perRep.push({ rep: r.rep, seed: r.seed, groupOverlap: go, ...evalScores(ev.scores, test),
        ...(ev.w !== undefined ? { w: ev.w, innerOOF_AUC: ev.innerOOF_AUC, innerOOF_AUC_A: ev.innerOOF_AUC_A, innerOOF_AUC_B: ev.innerOOF_AUC_B, mixedGroups: ev.mixedGroups } : {}) });
    }
    const aucs = perRep.map((x) => x.auc), brs = perRep.map((x) => x.brier);
    blind[uname][name] = { perRep,
      meanAUC: mean(aucs), sdPopAUC: sdPop(aucs), sdSampAUC: sdSamp(aucs),
      minAUC: Math.min(...aucs), maxAUC: Math.max(...aucs),
      meanBrier: mean(brs), minBrier: Math.min(...brs), maxBrier: Math.max(...brs) };
    console.log(`\nBLIND (A) [${uname}] ${name}`);
    for (const x of perRep) console.log(`  rep ${x.rep} seed ${x.seed}: AUC ${fmt(x.auc)} Brier ${fmt(x.brier)} n=${x.n} (${x.nPos}+/${x.nNeg}-) groupOverlap=${x.groupOverlap}${x.w !== undefined ? ` w=${x.w.toFixed(1)} innerOOF=${fmt(x.innerOOF_AUC)} (A ${fmt(x.innerOOF_AUC_A)} / B ${fmt(x.innerOOF_AUC_B)})` : ''}`);
    console.log(`  => mean AUC ${fmt(blind[uname][name].meanAUC)} ± sdPop ${fmt(blind[uname][name].sdPopAUC)} (sdSamp ${fmt(blind[uname][name].sdSampAUC)}) min ${fmt(blind[uname][name].minAUC)} max ${fmt(blind[uname][name].maxAUC)} | mean Brier ${fmt(blind[uname][name].meanBrier)}`);
  }
}

// ---- 3. walk-forward (A)/Lucy, per universe ----
// Same fold construction as recount (reproduces Yuri seq 9364 fold sizes on all758).
// rank614: train/test restricted to rank614 slugs (fit + evaluasi hanya 198+416).
const WF_FOLDS = [
  { name: 'F1 cutoff 2023-12-31', train: (p) => p.listed_at && p.listed_at <= '2023-12-31', test: (p) => p.listed_at && p.listed_at >= '2024-01-01' && p.listed_at <= '2024-12-31' },
  { name: 'F2 cutoff 2024-12-31', train: (p) => p.listed_at && p.listed_at <= '2024-12-31', test: (p) => p.listed_at && p.listed_at >= '2025-01-11' && p.listed_at <= '2025-01-13' },
  { name: 'F3 boundary 2025-01-13/23', train: (p) => p.listed_at && p.listed_at <= '2025-01-13', test: (p) => p.listed_at && p.listed_at >= '2025-01-23' },
];
const wf = {};
for (const [uname, uset] of Object.entries(UNIVERSES)) {
  wf[uname] = {};
  for (const [name, cand] of Object.entries(CANDIDATES)) {
    const folds = [];
    let pooledS = [], pooledY = [];
    for (const f of WF_FOLDS) {
      const train = P.filter((p) => f.train(p) && uset.has(p.slug));
      const test = P.filter((p) => f.test(p) && uset.has(p.slug));
      const ev = evalCand(cand, train, test);
      const r = evalScores(ev.scores, test);
      folds.push({ name: f.name, nTrain: train.length, ...r,
        ...(ev.w !== undefined ? { w: ev.w, innerOOF_AUC: ev.innerOOF_AUC, innerOOF_AUC_A: ev.innerOOF_AUC_A, innerOOF_AUC_B: ev.innerOOF_AUC_B, mixedGroups: ev.mixedGroups } : {}) });
      pooledS = pooledS.concat(ev.scores);
      pooledY = pooledY.concat(test.map(hasTok));
    }
    const defined = folds.filter((x) => !Number.isNaN(x.auc));
    wf[uname][name] = { folds,
      pooledAUC: auc(pooledS, pooledY), pooledBrier: brier(pooledS, pooledY), pooledN: pooledY.length,
      meanFoldAUC: mean(defined.map((x) => x.auc)), worstFoldAUC: Math.min(...defined.map((x) => x.auc)),
      meanFoldBrier: mean(folds.map((x) => x.brier)) };
    console.log(`\nWALK-FORWARD (A)/Lucy [${uname}] ${name}`);
    for (const x of folds) console.log(`  ${x.name}: train ${x.nTrain} test ${x.n} (${x.nPos}+/${x.nNeg}-) AUC ${fmt(x.auc)} Brier ${fmt(x.brier)}${x.w !== undefined ? ` w=${x.w.toFixed(1)} innerOOF=${fmt(x.innerOOF_AUC)} (A ${fmt(x.innerOOF_AUC_A)} / B ${fmt(x.innerOOF_AUC_B)})` : ''}`);
    console.log(`  => pooled OOF n=${wf[uname][name].pooledN} AUC ${fmt(wf[uname][name].pooledAUC)} Brier ${fmt(wf[uname][name].pooledBrier)} | mean fold AUC ${fmt(wf[uname][name].meanFoldAUC)} | worst fold AUC ${fmt(wf[uname][name].worstFoldAUC)}`);
  }
}

// ---- 4. (skipped: stability (B) out of scope for this rank614 test) ----

// ---- 5. verdict vs CEO bar, per universe ----
const BAR = { blind: 0.83, wfPooled: 0.70, blindBrier: 0.17, wfBrier: 0.22 };
const verdict = {};
for (const uname of Object.keys(UNIVERSES)) {
  verdict[uname] = {};
  for (const name of Object.keys(CANDIDATES)) {
    verdict[uname][name] = {
      blindPass: blind[uname][name].meanAUC >= BAR.blind,
      wfPass: wf[uname][name].pooledAUC >= BAR.wfPooled,
      blindGap: blind[uname][name].meanAUC - BAR.blind,
      wfGap: wf[uname][name].pooledAUC - BAR.wfPooled,
    };
    console.log(`\nVERDICT [${uname}] ${name}: blind ${fmt(blind[uname][name].meanAUC)} vs >=0.83 -> ${verdict[uname][name].blindPass ? 'PASS' : 'FAIL'} (gap ${verdict[uname][name].blindGap >= 0 ? '+' : ''}${fmt(verdict[uname][name].blindGap)}) | WF pooled ${fmt(wf[uname][name].pooledAUC)} vs >=0.70 -> ${verdict[uname][name].wfPass ? 'PASS' : 'FAIL'} (gap ${verdict[uname][name].wfGap >= 0 ? '+' : ''}${fmt(verdict[uname][name].wfGap)})`);
  }
}

// ---- 6. cross-checks: ref S3/v7 must reproduce recount (all758) and rank614-test exactly ----
const REFNAME = { 'R0 C1 full (reference)': 'C1 comps14 logit' };
function crossCheck(resultsFile, uname, label) {
  const ref = JSON.parse(readFileSync(resultsFile, 'utf8'));
  // wf-focused-round-results.json keys blind/wf by UNIVERSE then model.
  const blindRef = ref.blind[uname];
  const wfRef = ref.wf[uname];
  const cross = {};
  for (const [refName, baseName] of Object.entries(REFNAME)) {
    cross[refName] = {
      blindMeanDiff: blind[uname][refName].meanAUC - blindRef[baseName].meanAUC,
      blindBrierDiff: blind[uname][refName].meanBrier - blindRef[baseName].meanBrier,
      wfPooledDiff: wf[uname][refName].pooledAUC - wfRef[baseName].pooledAUC,
      wfBrierDiff: wf[uname][refName].pooledBrier - wfRef[baseName].pooledBrier,
    };
  }
  console.log(`\nCROSS-CHECK ${uname} vs ${label} (expect all diffs = 0):`);
  for (const [name, c] of Object.entries(cross)) console.log(`  ${name}: blindMean ${c.blindMeanDiff} blindBrier ${c.blindBrierDiff} wfPooled ${c.wfPooledDiff} wfBrier ${c.wfBrierDiff}`);
  const ok = Object.values(cross).every((c) => Object.values(c).every((v) => v === 0));
  console.log(`  => cross-check ${ok ? 'EXACT MATCH' : 'MISMATCH — INVESTIGATE'}`);
  return { diffs: cross, exact: ok };
}
verdict.crossCheckRank614VsWFRound = crossCheck('/home/hatch/workspace/makefun/token-radar-v6/work/wf-focused-round-results.json', 'rank614', 'wf-focused-round-results.json (C1)');
verdict.crossCheckAll758VsWFRound = crossCheck('/home/hatch/workspace/makefun/token-radar-v6/work/wf-focused-round-results.json', 'all758', 'wf-focused-round-results.json (C1)');

// ---- 7. F1 mechanism diagnostics (Yuko seq 9536: F1 0.5942 harus dijawab mekanismenya) ----
// F1-test all758 = 150 (77+ / 73-); F1-test rank614 = 109 (77+ / 32-); 41 set-aside
// negatif dikeluarkan dari test rank614. Hipotesis yang diuji: negatif yang
// dikeluarkan itu "mudah" (skor rendah) sehingga AUC rank614 mekanis turun.
// Uji: fit tiap kandidat di F1-train-all758, skor F1-test-all758, lalu (a) rata-rata
// skor per kelompok (pos / neg-rank614 / neg-set-aside), (b) AUC pos vs neg-set-aside
// saja, (c) AUC pos vs neg-rank614 saja, (d) komposisi kategori per universe + kategori
// yang paling banyak kehilangan baris all758 -> rank614.
{
  const F1 = WF_FOLDS[0];
  const trainA = P.filter((p) => F1.train(p));
  const testA = P.filter((p) => F1.test(p));
  const f1diag = { train_all758: { n: trainA.length, nPos: trainA.filter(hasTok).length },
    test_all758: { n: testA.length, nPos: testA.filter(hasTok).length, nNeg: testA.length - testA.filter(hasTok).length },
    test_rank614: { n: testA.filter((p) => RANK614.has(p.slug)).length, nPos: testA.filter((p) => RANK614.has(p.slug) && hasTok(p)).length },
    removedSetAsideNeg: testA.filter((p) => !RANK614.has(p.slug) && !hasTok(p)).length };
  const catLoss = {};
  for (const p of testA) if (!RANK614.has(p.slug)) catLoss[p.category || 'Other'] = (catLoss[p.category || 'Other'] || 0) + 1;
  f1diag.categories_lost_test = Object.entries(catLoss).sort((a, b) => b[1] - a[1]);
  const f1cats = {};
  for (const uname of Object.keys(UNIVERSES)) {
    const t = testA.filter((p) => UNIVERSES[uname].has(p.slug));
    const comp = {};
    for (const p of t) comp[p.category || 'Other'] = (comp[p.category || 'Other'] || 0) + 1;
    f1cats[uname] = { n: t.length, categories: comp };
  }
  f1diag.test_category_composition = f1cats;
  f1diag.perCandidate = {};
  for (const [name, cand] of Object.entries(CANDIDATES)) {
    const ev = evalCand(cand, trainA, testA);
    const scores = ev.scores;
    const grp = (pred) => { const s = testA.filter(pred).map((p, i) => scores[testA.indexOf(p)]); return { n: s.length, meanScore: mean(s) }; };
    const pos = testA.filter(hasTok);
    const negR = testA.filter((p) => RANK614.has(p.slug) && !hasTok(p));
    const negS = testA.filter((p) => !RANK614.has(p.slug) && !hasTok(p));
    const aucPosVs = (negs) => auc(pos.map((p) => scores[testA.indexOf(p)]).concat(negs.map((p) => scores[testA.indexOf(p)])),
      pos.map(() => 1).concat(negs.map(() => 0)));
    f1diag.perCandidate[name] = {
      meanScorePositives: grp(hasTok).meanScore,
      meanScoreNegativesRank614: grp((p) => RANK614.has(p.slug) && !hasTok(p)).meanScore,
      meanScoreNegativesSetAside: grp((p) => !RANK614.has(p.slug) && !hasTok(p)).meanScore,
      aucPosVsNegativesRank614: aucPosVs(negR),
      aucPosVsNegativesSetAside: aucPosVs(negS),
      aucAll758: evalScores(scores, testA).auc,
      ...(ev.w !== undefined ? { w: ev.w, innerOOF_AUC: ev.innerOOF_AUC } : {}),
    };
  }
  verdict.f1Diagnostics = f1diag;
  console.log('\nF1 MECHANISM DIAGNOSTICS (fit F1-train-all758, score F1-test-all758):');
  console.log(`  test all758 n=${f1diag.test_all758.n} (${f1diag.test_all758.nPos}+/${f1diag.test_all758.nNeg}-) | rank614 n=${f1diag.test_rank614.n} | removed set-aside neg=${f1diag.removedSetAsideNeg}`);
  console.log(`  categories lost (all758->rank614, F1 test): ${JSON.stringify(f1diag.categories_lost_test)}`);
  for (const [name, d] of Object.entries(f1diag.perCandidate)) console.log(`  ${name}: meanScore pos=${fmt(d.meanScorePositives)} neg-rank614=${fmt(d.meanScoreNegativesRank614)} neg-setAside=${fmt(d.meanScoreNegativesSetAside)} | AUC pos-vs-negRank614=${fmt(d.aucPosVsNegativesRank614)} pos-vs-negSetAside=${fmt(d.aucPosVsNegativesSetAside)} | AUC all758=${fmt(d.aucAll758)}${d.w !== undefined ? ` w=${d.w.toFixed(1)}` : ''}`);
}

writeFileSync('/home/hatch/workspace/makefun/token-radar-v6/work/comps14-ablation-results.json',
  JSON.stringify({ header: { test: 'Comps14 ablation round (deklarasi room seq 9548, arahan Yuko seq 9547): R0 C1 full + A1 no-catrate + A2 no-keywords + A3 no-age; jalur fusi DITUTUP', universe_rank614: '198 ranked + 416 live_token; 144 set_aside excluded from fit+evaluation; ledger 758 reported', universe_all758: 'transparency (same protocol as recount seq 9382)', definition: BS.definition, snapshot_sha256: BS.snapshot_sha256, snapshot_as_of: BS.snapshot_as_of, blind_splits_sha256: '239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e', label: BS.label, stratification: BS.stratification, group_aware: BS.group_aware, implementation: BS.implementation, score: BS.score, walk_forward: BS.walk_forward, mcap_adjacent: BS.mcap_adjacent, ablation_method: 'ablated feature group replaced by a CONSTANT (prior for cat_rate, 0 for keywords, 0 for age) so dimension stays 14 and standardization/fitLogit paths are identical; the ablated column standardizes to 0', relcore_port_check: 'relCore code kept verbatim but NOT used this round (fusion path closed); port check still runs as harness-environment verification vs work/relcore-py-rep1.json + work/relcore-py-wf-f1.json, max abs diff <= 1e-9 (abort if exceeded); see verification section' },
    verification: verif, blind, wf, verdict, bar: BAR }, null, 1));
console.log('\nResults written to work/comps14-ablation-results.json');
