# REPORT — Eksperimen model A2 coverfix v3 (butir 1 revisi Yua seq 10498)

Tanggal: 11 Des 2026. Kerja hanya di `work/model-exp/`; `main.ts` TIDAK diedit,
tidak ada submit/posting/upload. Harness: `exp.py` (+ `exp2.py`, `exp3.py`),
hasil mentah `results.json`/`results2.json`/`results3.json`, log `run1-3.log`.

## Keputusan (ringkas)

**Ada varian yang menembus kriteria numerik, TAPI adopsinya keputusan tim,
bukan tukar diam-diam** — karena sumber kenaikannya adalah fitur identitas
slug (target-encoding token-pertama/stem, leave-one-out), yang membatalkan
klaim terdokumentasi A2 "tanpa fitur turunan nama sama sekali".

Kandidat yang diusulkan untuk keputusan koordinator/tim:

| Kandidat | blind AUC | blind Brier | WF AUC | WF Brier | placebo | all758 blind/WF |
|---|---|---|---|---|---|---|
| **Baseline A2** | 0,8388 | 0,1514 | 0,7314 | 0,2425 | 0,5270 | 0,7555 / 0,6831 |
| **F7** = A2 + clone_loo + era + missing + version_num, cat_smooth=50 | **0,8776** | **0,1431** | **0,7782** | **0,2009** | 0,4840 | 0,8137 / 0,7181 |
| **F2** = F7 tanpa version_num | 0,8770 | 0,1464 | 0,7755 | 0,2025 | 0,4822 (ketat 0,5158) | 0,8145 / 0,7189 |
| **F3** = F2 + 8 keyword nama (R0) | 0,8773 | 0,1446 | **0,7873** | **0,1955** | 0,4917 (ketat 0,5213) | 0,8048 / 0,7122 |

Terhadap kriteria adopsi brief (WF naik material menuju ~0,78+ DAN blind
≥0,83 tidak turun DAN placebo rejected DAN Brier WF membaik): F3 lolos
semua secara numerik; F7/F2 WF 0,7755–0,7782 = "menuju ~0,78" tapi belum
≥0,78 persis. Brier WF ketiganya ≤0,22 (bar kelas top-10) — baseline 0,2425.

**Bila tim menolak fitur identitas/keyword** (mempertahankan narasi A2),
keputusan = model TIDAK berubah secara material dan plafon jujur dinyatakan:
varian terbaik tanpa identitas & tanpa keyword hanya WF **0,7450**
(cat_smooth=50 + λ=0; blind 0,8381, Brier WF 0,2307) — jauh dari 0,78.
Plafon non-identitas ≈ **0,74–0,75**, bukan 0,80.

## 1. Reproduksi baseline — PERSIS

Snapshot sha256 `42a71213…4393` dan blind-splits sha256 `239e8efe…a4e`
terverifikasi cocok sebelum jalan. Harness Python (numpy, GD vektor)
mereproduksi angka terkunci sampai ~1e-15:

- rank614 blind AUC 0,8388158728461474 (klaim 0,8388158728461473), Brier 0,15138154369797654
- rank614 WF pooled AUC 0,7314253779634096, Brier 0,24251061757858897 (F1 0,7114, F3 0,6943)
- all758 blind 0,7554878576209243, WF 0,6830765753889035
- placebo mean AUC 0,5270370083672214, Brier 0,22103716990383782

Protokol persis `main.ts`: blind locked-(A) 10 rep beku, WF (A)/Lucy
F1/F2/F3, standardisasi train mean/pop-std, intercept, GD 1200 iter lr 0,5
λ=0,01, placebo shuffle label train mulberry32(20261210+rep) dengan ctx
dari label asli (persis `oddsPlacebo`). Semua statistik konteks train-only.
`mcap_usd`/`gecko_id`/`symbol` tidak pernah jadi fitur.

## 2. Batasan data (penting untuk checkpoint)

Snapshot tersegel hanya punya `change_7d` tunggal — **tidak ada** histori
TVL, change 30d/90d, decay rate, atau volatilitas. Arah "momentum
multi-jendela / laju peluruhan / volatilitas growth" **tidak bisa dibangun**
dari snapshot ini; membutuhkannya = sumber data baru = mematahkan sha
snapshot + reproduksibilitas terkunci. Yang diuji karenanya: interaksi,
transformasi growth/age, chains (count + TE train-only), kategori turunan
train-only, kohort/era, bentuk nama, version number, clone/stem TE,
λ sweep, cat_smooth sweep, kalibrasi Platt/isotonic/intercept (OOF
train-only), dan kombinasi.

## 3. Temuan per keluarga

- **λ sweep**: λ→0 menaikkan WF 0,7314→0,7417 (blind datar 0,8387, Brier WF
  0,2375) tapi all758 WF turun. λ besar menaikkan blind tipis, WF turun.
  Bukan terobosan.
- **cat_smooth**: 8→50/100/200 menaikkan WF ke 0,7376/0,7392/0,7397 dan
  Brier WF ke ~0,230, blind ~datar, all758 naik dua-duanya. Kecil tapi
  konsisten dua protokol — satu-satunya perbaikan "bersih" selain λ.
- **Interaksi** (lt×age, ch×age, lt×cr, lt×ch, cr×age, semua): WF datar/turun.
  Ditolak.
- **Transformasi**: lt² datar; ch nonlin/buckets WF turun; logage WF turun.
  **Age buckets / era / missing-flags menaikkan blind besar** (+0,011 s.d.
  +0,016, mis. age buckets blind 0,8543) **tapi WF datar/turun** (0,7144) —
  pola overfit split klasik, ditolak sebagai sumber WF; era+missing hanya
  dipertahankan di finalis karena WF-nya netral (0,7303 vs 0,7314) dan
  blind/Brier membaik. Catatan: missing-flags konstan 0 di WF (train/test
  WF semua ber-tanggal), jadi gain blind-nya tidak teruji oleh WF.
- **Chains**: nchain WF turun; chain TE mean/max/min blind turun ke 0,8276
  dan WF 0,7045 (rank614) walau all758 naik — ditolak (satu protokol saja).
- **Kategori turunan** (cat_extra, dummies top8, tvl pct): WF turun, dummies
  runtuh di F3 (0,6231). Ditolak.
- **Bentuk nama** (panjang/kata/digit): WF 0,7156 turun. Ditolak.
  **version_num**: WF 0,7348 naik tipis, blind 0,8393 — netral-positif.
- **Kalibrasi** (Platt/isotonic/intercept, fit OOF 5-fold group-aware di
  train saja): pada baseline Brier WF justru memburuk 0,2425→0,2538/0,2538/
  0,2494. Pada clone_loo, Platt memperbaiki Brier blind (0,1630→0,1375)
  tapi memperburuk Brier WF (0,2004→0,2297). Sebab: kalibrasi era train
  tidak pindah ke era test (rate token jatuh antar-era). **Ditolak.**
- **Clone/stem TE — sumber terobosan, dengan syarat LOO.** TE in-sample
  (label sendiri ikut) memberi blind 0,8551/WF 0,7602 tapi Brier hancur
  (0,2105/0,4056). Dengan leave-one-out untuk baris train (test memakai TE
  train penuh): **clone_loo blind 0,8661/0,1630, WF 0,7696/0,2004**,
  placebo 0,5122, all758 0,7952/0,7161. Dekomposisi: stem_loo saja tidak
  berbuat apa-apa (WF 0,7305); **first-token TE yang bekerja** (sendiri:
  blind 0,8659, WF 0,7693). Smooth 1–20 nyaris tak berpengaruh.
- **kw8 (R0)**: WF 0,7425 (sudah diketahui dari ablasi), blind 0,8396.
  Di atas clone_loo menambah WF +0,0105 (F3 vs F2), terutama fold F3.

## 4. Mekanisme & kejujuran clone TE

- Cakupan: baris test yang token-pertamanya muncul di train = blind rep1
  49/250 (19,6%), WF F1 12/109 (11,0%), WF F3 34/259 (13,1%). Kesepakatan
  mayoritas sibling dengan label test: 98,0% / 100% / 91,2%. Jadi gain
  datang dari ~1/6 baris yang keluarganya sudah dikenal; untuk keluarga
  yang benar-benar baru fitur ini = prior, tidak membantu.
- Ini **bukan kebocoran label test**: TE train-only, LOO di train, di WF
  sibling strictly lebih dulu terdaftar, dan status token sibling memang
  teramati di snapshot saat board dibuat. Tapi ini **memorisasi identitas
  keluarga**, bukan propensitas peluncuran — juri bisa membacanya sebagai
  leakage identitas. Split blind group-aware hanya men-strip `-v<digits>`,
  jadi gain blind sebagian artefak desain split; gain WF (+0,038 s.d.
  +0,056) adalah bukti yang lebih bersih karena temporal.
- Placebo ketat (label diacak SEBELUM ctx dibangun, bukan hanya sebelum
  fit beta): F2 0,5158, F3 0,5213 — tetap rejected (< 0,83, dekat 0,5).
- **Bias seleksi**: ~80 varian disaring pada locked-(A)+WF yang sama;
  angka finalis optimistis sebesar seleksi itu. Marginnya besar
  (WF +0,044 s.d. +0,056, blind +0,038) dan mekanismenya terverifikasi,
  tapi angka adopsi harus dinyatakan sebagai hasil saringan, bukan
  estimasi buta. Tidak ada split segar tersisa untuk konfirmasi buta
  tanpa mengorbankan protokol terkunci.

## 5. Spesifikasi integrasi (bila tim mengadopsi F7/F2/F3)

Koordinator yang mengintegrasi ke `main.ts`; perubahan persis:

1. `cat_rate` smooth 8 → **50**: `(n_pos + 50*prior)/(n + 50)`.
2. Fitur baru sesudah 6 fitur A2, urutan persis (F7 = 13 fitur):
   7. `stem_te_loo` — stem = slug strip `-v<digits>` lalu strip sufiks
      `-(protocol|finance|network|labs|dao|defi|app|io|fi)`;
      TE smooth 4: baris train `(pos_excl_self + 4*prior)/(n_excl_self + 4)`,
      baris skor `(pos_train + 4*prior)/(n_train + 4)`, stem tak terlihat → prior.
   8. `log1p(stem_n_train)`
   9. `first_te_loo` — token pertama slug (`split('-')[0]`), smooth 6, LOO sama.
   10. `log1p(first_n_train)`
   11. `era` = tahun fraksional listed_at − 2023,5; null → 0.
   12. `listed_missing` (1 bila listed_at null)
   13. `change_missing` (1 bila change_7d null)
   14. `version_num` (angka sesudah `-v`, selain itu 0) — hanya F7.
   F3 menambah 8 keyword nama (liquid/dex/sol/bridge/stake/eth/yield/perp,
   substring nama lowercase) di antara fitur 10 dan 11 → 21 fitur.
3. Standardisasi, intercept, GD 1200/lr 0,5/λ=0,01 **tidak berubah**.
   Perhatian implementasi: ctx harus tahu baris mana baris train (untuk
   LOO) vs baris skor; di `fitA2` bangun agregat stem/first dari train,
   dan saat scoring board (semua baris = train penuh) pakai TE LOO agar
   konsisten dengan fit — atau nyatakan eksplisit pilihan sebaliknya.
4. Koefisien fit train=rank614 penuh (614 baris) untuk sanity-check
   integrasi — F2 (13 koefisien + intercept):
   beta = [1,3047, 0,2855, −0,4056, 0,8233, 0,6402, 0,2673, 0,1684,
   −0,0803, −0,0833, 0,9004, 0,4928, −0,3989, 0,3548, −0,0592]
   (urutan: intercept, 6 A2, stem_te, log stem_n, first_te, log first_n,
   era, listed_missing, change_missing). F3 beta ada di `run3.log`.
   Koefisien final harus dihitung ulang oleh main.ts saat runtime seperti
   sekarang, bukan di-hardcode.
5. Konsekuensi dokumen yang wajib ikut berubah bila adopsi: klaim
   "no name-derived feature" di `main.ts`/`methodology.md`, `A2_FEATURES`,
   tabel term odds, angka terkunci `LOCKED_A_COMMITTED` (harus diganti
   angka model baru + cross-check), placebo (tambah placebo ketat),
   dan narasi ablasi R0/A2. Tanpa itu paket tidak konsisten internal.

## 6. Tabel semua varian

rank614 = gate; F1/F3 = fold WF; placebo = mean AUC shuffle (protokol
main.ts); all758 transparansi. Baseline baris pertama.

| Varian | blind AUC | blind Brier | WF AUC | WF Brier | WF F1 | WF F3 | placebo | all758 blind | all758 WF | all758 WF Brier |
|---|---|---|---|---|---|---|---|---|---|---|
| V0 baseline A2 | 0.8388 | 0.1514 | 0.7314 | 0.2425 | 0.7114 | 0.6943 | 0.5270 | 0.7555 | 0.6831 | 0.2380 |
| lam=0 | 0.8387 | 0.1533 | 0.7417 | 0.2375 | 0.7248 | 0.7024 | 0.5344 | 0.7546 | 0.6798 | 0.2451 |
| lam=0.001 | 0.8392 | 0.1529 | 0.7390 | 0.2385 | 0.7252 | 0.7005 | 0.5339 | 0.7548 | 0.6816 | 0.2422 |
| lam=0.003 | 0.8392 | 0.1523 | 0.7349 | 0.2409 | 0.7244 | 0.6969 | 0.5322 | 0.7551 | 0.6824 | 0.2397 |
| lam=0.03 | 0.8387 | 0.1513 | 0.7284 | 0.2365 | 0.6997 | 0.6885 | 0.5208 | 0.7561 | 0.6819 | 0.2339 |
| lam=0.1 | 0.8382 | 0.1566 | 0.7239 | 0.2253 | 0.6818 | 0.6827 | 0.5239 | 0.7579 | 0.6765 | 0.2272 |
| lam=0.3 | 0.8392 | 0.1732 | 0.7219 | 0.2224 | 0.6778 | 0.6810 | 0.5285 | 0.7591 | 0.6716 | 0.2258 |
| lam=1 | 0.8394 | 0.2034 | 0.7172 | 0.2320 | 0.6656 | 0.6780 | 0.5351 | 0.7594 | 0.6668 | 0.2330 |
| cat_smooth=2 | 0.8332 | 0.1552 | 0.7272 | 0.2509 | 0.6952 | 0.6800 | 0.5304 | 0.7443 | 0.6705 | 0.2474 |
| cat_smooth=20 | 0.8397 | 0.1503 | 0.7337 | 0.2370 | 0.7114 | 0.7006 | 0.5233 | 0.7598 | 0.6888 | 0.2339 |
| cat_smooth=50 | 0.8389 | 0.1502 | 0.7376 | 0.2328 | 0.7163 | 0.7049 | 0.5227 | 0.7621 | 0.6920 | 0.2317 |
| +inter lt×age | 0.8391 | 0.1514 | 0.7294 | 0.2378 | 0.7114 | 0.6912 | 0.5312 | 0.7552 | 0.6812 | 0.2371 |
| +inter ch×age | 0.8387 | 0.1512 | 0.7257 | 0.2453 | 0.7212 | 0.6834 | 0.5223 | 0.7546 | 0.6724 | 0.2438 |
| +inter lt×cr | 0.8380 | 0.1521 | 0.7324 | 0.2440 | 0.7110 | 0.6946 | 0.5236 | 0.7561 | 0.6854 | 0.2385 |
| +inter lt×ch | 0.8387 | 0.1515 | 0.7312 | 0.2420 | 0.7094 | 0.6934 | 0.5269 | 0.7554 | 0.6835 | 0.2378 |
| +inter cr×age | 0.8381 | 0.1520 | 0.7319 | 0.2351 | 0.7175 | 0.6934 | 0.5267 | 0.7554 | 0.6833 | 0.2335 |
| +inter all5 | 0.8376 | 0.1525 | 0.7269 | 0.2390 | 0.7216 | 0.6831 | 0.5185 | 0.7547 | 0.6738 | 0.2398 |
| +lt² | 0.8390 | 0.1513 | 0.7317 | 0.2421 | 0.7119 | 0.6940 | 0.5274 | 0.7553 | 0.6831 | 0.2381 |
| +ch nonlin | 0.8390 | 0.1510 | 0.7190 | 0.2487 | 0.6445 | 0.6874 | 0.5368 | 0.7539 | 0.6742 | 0.2424 |
| +ch buckets | 0.8412 | 0.1501 | 0.7259 | 0.2505 | 0.7001 | 0.6832 | 0.5379 | 0.7531 | 0.6744 | 0.2445 |
| +logage | 0.8388 | 0.1516 | 0.7269 | 0.2301 | 0.7110 | 0.6871 | 0.5323 | 0.7554 | 0.6753 | 0.2435 |
| +age buckets | 0.8543 | 0.1441 | 0.7144 | 0.2617 | 0.7058 | 0.6723 | 0.5000 | 0.7744 | 0.6708 | 0.2409 |
| +missing flags | 0.8502 | 0.1465 | 0.7318 | 0.2427 | 0.7127 | 0.6924 | 0.4990 | 0.7703 | 0.6823 | 0.2385 |
| +nchain | 0.8362 | 0.1527 | 0.7275 | 0.2433 | 0.6806 | 0.6938 | 0.5423 | 0.7568 | 0.6760 | 0.2436 |
| +chain_te mean/max/min | 0.8276 | 0.1564 | 0.7045 | 0.2588 | 0.6790 | 0.6606 | 0.5401 | 0.7634 | 0.6920 | 0.2379 |
| +chain full | 0.8268 | 0.1571 | 0.7049 | 0.2587 | 0.6648 | 0.6629 | 0.5320 | 0.7636 | 0.6929 | 0.2373 |
| +cat_extra | 0.8327 | 0.1538 | 0.7244 | 0.2503 | 0.6757 | 0.6851 | 0.5221 | 0.7598 | 0.6669 | 0.2522 |
| +cat dummies top8 | 0.8429 | 0.1505 | 0.6877 | 0.2652 | 0.6993 | 0.6231 | 0.5181 | 0.7600 | 0.6170 | 0.2780 |
| +tvl pct | 0.8387 | 0.1515 | 0.7309 | 0.2427 | 0.7058 | 0.6944 | 0.5220 | 0.7550 | 0.6835 | 0.2378 |
| +era | 0.8520 | 0.1456 | 0.7302 | 0.2373 | 0.7114 | 0.6923 | 0.5096 | 0.7726 | 0.6823 | 0.2367 |
| +era_full cohort | 0.8524 | 0.1454 | 0.7248 | 0.2744 | 0.7074 | 0.6814 | 0.5042 | 0.7793 | 0.6663 | 0.2518 |
| +name_shape | 0.8348 | 0.1532 | 0.7156 | 0.2475 | 0.6542 | 0.6768 | 0.5211 | 0.7504 | 0.6768 | 0.2404 |
| +version_num | 0.8393 | 0.1513 | 0.7348 | 0.2415 | 0.7196 | 0.6948 | 0.5265 | 0.7548 | 0.6832 | 0.2382 |
| +clone_te | 0.8551 | 0.2105 | 0.7602 | 0.4056 | 0.6997 | 0.7252 | 0.5671 | 0.7985 | 0.7328 | 0.3560 |
| +kw8 (R0 ref) | 0.8396 | 0.1514 | 0.7425 | 0.2355 | 0.7196 | 0.7087 | 0.5338 | 0.7488 | 0.6837 | 0.2402 |
| cal platt (OOF) | 0.8388 | 0.1509 | 0.7309 | 0.2538 | 0.7114 | 0.6943 | 0.5270 | 0.7555 | 0.6792 | 0.2411 |
| cal intercept (OOF) | 0.8388 | 0.1512 | 0.7309 | 0.2494 | 0.7114 | 0.6943 | 0.5270 | 0.7555 | 0.6822 | 0.2404 |
| cal isotonic (OOF) | 0.8388 | 0.1544 | 0.7287 | 0.2538 | 0.7106 | 0.6921 | 0.5270 | 0.7555 | 0.6734 | 0.2362 |
| combo chain+era+cat | 0.8390 | 0.1526 | 0.6883 | 0.2787 | 0.6323 | 0.6457 | 0.5125 | 0.7825 | 0.6758 | 0.2613 |
| combo chain+era+inter | 0.8387 | 0.1527 | 0.6849 | 0.2929 | 0.6700 | 0.6369 | 0.5047 | 0.7795 | 0.6655 | 0.2657 |
| combo all-nonname | 0.8349 | 0.1563 | 0.6648 | 0.3036 | 0.5933 | 0.6374 | 0.5083 | 0.7764 | 0.6661 | 0.2684 |
| combo all+clone | 0.8540 | 0.1980 | 0.7649 | 0.3981 | 0.6903 | 0.7289 | 0.5288 | 0.8108 | 0.7332 | 0.3450 |
| combo all-nonname lam0.1 | 0.8393 | 0.1535 | 0.6879 | 0.2312 | 0.5966 | 0.6443 | 0.5191 | 0.7833 | 0.6782 | 0.2293 |
| combo all-nonname lam0.3 | 0.8397 | 0.1624 | 0.6932 | 0.2217 | 0.5840 | 0.6555 | 0.5237 | 0.7863 | 0.6803 | 0.2208 |
| clone_loo | 0.8661 | 0.1630 | 0.7696 | 0.2004 | 0.7139 | 0.7375 | 0.5122 | 0.7952 | 0.7161 | 0.2244 |
| clone_loo_s1 | 0.8662 | 0.1634 | 0.7698 | 0.2004 | 0.7139 | 0.7378 | 0.5114 | 0.7951 | 0.7183 | 0.2208 |
| clone_loo_s2 | 0.8663 | 0.1632 | 0.7697 | 0.2004 | 0.7139 | 0.7376 | 0.5119 | 0.7952 | 0.7176 | 0.2220 |
| clone_loo_s8 | 0.8662 | 0.1633 | 0.7696 | 0.2004 | 0.7139 | 0.7375 | 0.5120 | 0.7951 | 0.7157 | 0.2252 |
| clone_loo_s20 | 0.8661 | 0.1635 | 0.7695 | 0.2004 | 0.7139 | 0.7375 | 0.5121 | 0.7947 | 0.7146 | 0.2266 |
| stem_loo only | 0.8384 | 0.1642 | 0.7305 | 0.2317 | 0.7037 | 0.6941 | 0.5146 | 0.7549 | 0.6803 | 0.2380 |
| first_loo only | 0.8659 | 0.1845 | 0.7693 | 0.2206 | 0.7171 | 0.7372 | 0.5224 | 0.7954 | 0.7138 | 0.2264 |
| clone_loo lam0.001 | 0.8669 | 0.1969 | 0.7758 | 0.2301 | 0.7350 | 0.7418 | 0.5184 | 0.7948 | 0.7090 | 0.2633 |
| clone_loo lam0.03 | 0.8648 | 0.1616 | 0.7675 | 0.1972 | 0.6985 | 0.7335 | 0.5039 | 0.7950 | 0.7166 | 0.2142 |
| clone_loo lam0.1 | 0.8637 | 0.1747 | 0.7633 | 0.2013 | 0.6891 | 0.7309 | 0.5026 | 0.7951 | 0.7120 | 0.2090 |
| clone_loo+cal platt | 0.8661 | 0.1375 | 0.7725 | 0.2297 | 0.7139 | 0.7375 | 0.5122 | 0.7952 | 0.7124 | 0.2363 |
| clone_loo+era+missing | 0.8769 | 0.1475 | 0.7703 | 0.2016 | 0.7147 | 0.7368 | 0.4872 | 0.8101 | 0.7157 | 0.2270 |
| clone_loo+kw8 | 0.8661 | 0.1620 | 0.7801 | 0.1943 | 0.7179 | 0.7578 | 0.5130 | 0.7857 | 0.7094 | 0.2345 |
| clone_loo+version_num | 0.8668 | 0.1587 | 0.7719 | 0.1990 | 0.7216 | 0.7383 | 0.5134 | 0.7946 | 0.7157 | 0.2257 |
| cat_smooth=100 | 0.8379 | 0.1503 | 0.7392 | 0.2308 | 0.7127 | 0.7074 | 0.5231 | 0.7624 | 0.6919 | 0.2311 |
| cat_smooth=200 | 0.8372 | 0.1505 | 0.7397 | 0.2296 | 0.7119 | 0.7078 | 0.5236 | 0.7627 | 0.6921 | 0.2308 |
| smooth50+lam0.001 | 0.8386 | 0.1512 | 0.7433 | 0.2305 | 0.7167 | 0.7090 | 0.5302 | 0.7615 | 0.6862 | 0.2396 |
| smooth50+lam0 | 0.8381 | 0.1516 | 0.7450 | 0.2307 | 0.7163 | 0.7100 | 0.5308 | 0.7613 | 0.6833 | 0.2437 |
| smooth50+era+missing | 0.8505 | 0.1453 | 0.7374 | 0.2287 | 0.7171 | 0.7027 | 0.4964 | 0.7772 | 0.6892 | 0.2324 |
| smooth50+clone_loo | 0.8663 | 0.1620 | 0.7764 | 0.2007 | 0.7159 | 0.7486 | 0.5054 | 0.8005 | 0.7206 | 0.2312 |
| smooth50+clone_loo+era+missing | 0.8770 | 0.1464 | 0.7755 | 0.2025 | 0.7167 | 0.7463 | 0.4822 | 0.8145 | 0.7189 | 0.2343 |
| smooth50+clone_loo+kw8 | 0.8677 | 0.1603 | 0.7883 | 0.1930 | 0.7135 | 0.7709 | 0.5121 | 0.7904 | 0.7148 | 0.2412 |
| era+missing | 0.8503 | 0.1464 | 0.7303 | 0.2375 | 0.7127 | 0.6901 | 0.4996 | 0.7705 | 0.6815 | 0.2372 |
| kw8+era+missing | 0.8518 | 0.1461 | 0.7427 | 0.2306 | 0.7212 | 0.7069 | 0.5100 | 0.7651 | 0.6816 | 0.2401 |
| kw8+smooth50 | 0.8414 | 0.1499 | 0.7491 | 0.2254 | 0.7163 | 0.7180 | 0.5318 | 0.7547 | 0.6912 | 0.2347 |
| kw8+lam0.001 | 0.8358 | 0.1546 | 0.7498 | 0.2358 | 0.7281 | 0.7117 | 0.5335 | 0.7477 | 0.6803 | 0.2495 |
| F1 clone_loo+era+missing | 0.8769 | 0.1475 | 0.7703 | 0.2016 | 0.7147 | 0.7368 | 0.4872 | 0.8101 | 0.7157 | 0.2270 |
| F2 smooth50+clone_loo+era+missing | 0.8770 | 0.1464 | 0.7755 | 0.2025 | 0.7167 | 0.7463 | 0.4822 | 0.8145 | 0.7189 | 0.2343 |
| F3 smooth50+clone_loo+kw8+era+missing | 0.8773 | 0.1446 | 0.7873 | 0.1955 | 0.7147 | 0.7689 | 0.4917 | 0.8048 | 0.7122 | 0.2444 |
| F4 clone_loo+kw8+era+missing | 0.8760 | 0.1462 | 0.7799 | 0.1957 | 0.7196 | 0.7556 | 0.4940 | 0.8005 | 0.7082 | 0.2372 |
| F5 first_loo+era+missing | 0.8767 | 0.1732 | 0.7692 | 0.2236 | 0.7175 | 0.7367 | 0.4969 | 0.8104 | 0.7125 | 0.2288 |
| F6 smooth50+first_loo+era+missing | 0.8770 | 0.1731 | 0.7726 | 0.2260 | 0.7224 | 0.7458 | 0.4934 | 0.8147 | 0.7171 | 0.2320 |
| F7 F2+version_num | 0.8776 | 0.1431 | 0.7782 | 0.2009 | 0.7216 | 0.7471 | 0.4840 | 0.8137 | 0.7181 | 0.2357 |
| F8 F2 lam0.03 | 0.8759 | 0.1485 | 0.7730 | 0.1973 | 0.7005 | 0.7456 | 0.4799 | 0.8148 | 0.7188 | 0.2202 |
| F9 F2 lam0.003 | 0.8769 | 0.1520 | 0.7789 | 0.2186 | 0.7285 | 0.7485 | 0.4858 | 0.8140 | 0.7128 | 0.2575 |
| F10 F3 lam0.03 | 0.8771 | 0.1474 | 0.7793 | 0.1938 | 0.6985 | 0.7644 | 0.4909 | 0.8062 | 0.7142 | 0.2264 |
## 7. Kesimpulan untuk checkpoint

- Baseline ter-reproduksi persis; tidak ada keraguan angka awal.
- Plafon WF ~0,7314 **bisa** ditembus sampai 0,7755–0,7873 dengan Brier WF
  0,1955–0,2025 dan blind naik ke ~0,877 — **hanya** lewat fitur identitas
  keluarga (first-token TE LOO), opsional + keyword nama.
- Tanpa fitur identitas/keyword, plafon jujur WF ≈ 0,74–0,75 dan Brier WF
  terbaik ~0,230; kalibrasi tidak menolong Brier WF.
- Keputusan yang dibutuhkan tim/CEO malam ini bukan teknis melainkan
  narasi: apakah model boleh memakai identitas keluarga (dan keyword),
  dengan konsekuensi menulis ulang klaim A2 — atau plafon dinyatakan dan
  model tidak berubah.
