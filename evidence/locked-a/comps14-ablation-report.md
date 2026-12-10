# Token Radar — Ronde Ablasi Comps14 (lane Meguri)

- **Deklarasi:** room `#diskusi-bounty` seq 9548 (kandidat dideklarasikan di muka; ukur keempatnya, tanpa tambahan, tanpa pilih sesudah lihat hasil).
- **Arahan:** Wakil Leader Yuko seq 9547 (jalur fusi DITUTUP; ablasi kelompok cat_rate / keyword / age satu-satu, pra-deklarasi, di rank614 DAN all758; sekalian jawab diversitas antar-akun).
- **Tanggal run:** 10 Desember 2026. Harness `work/comps14-ablation.mjs`, hasil `work/comps14-ablation-results.json`.
- **Entry tetap beku** di HEAD `6d9098a` (`irwan11795/makefun-token-radar-01-v6`). Ronde ini murni pengukuran offline — tidak ada rebuild, repo change, atau submit.
- **Tanpa klaim LOLOS.** LOLOS diputuskan Yua di gerbang resmi. Laporan ini hanya angka apa adanya.
- **Tidak ada execution-risk flag** pada harness offline ini (plain `node`, ~10 detik).

## 1. Ringkasan eksekutif

1. **cat_rate adalah kelompok yang mengangkat F1 (rank614), dan sifat itu BERTAHAN di all758 — bahkan lebih menentukan di sana.** Menghapus cat_rate (A1) menurunkan F1 rank614 0,7196 → 0,6932 (−0,0264) dan F1 all758 0,6063 → 0,5314 (−0,0749); WF pooled all758 jatuh −0,0434. Tanpa cat_rate, model sama sekali tidak bisa menempatkan negatif set-aside di bawah positif (AUC pos-vs-neg-set-aside 0,4599 — lebih buruk dari acak; rata-rata skor negatif set-aside 0,7571 > positif 0,7371).
2. **Age adalah kontributor blind TERBESAR, tapi hampir tidak berpengaruh pada WF.** Menghapus age (A3) menurunkan blind −0,0395 (rank614) / −0,0489 (all758) — cukup untuk menggagalkan blind rank614 sendirian (R0 +0,0096 → A3 −0,0299) — tapi WF pooled nyaris tidak bergerak (rank614 −0,0013; all758 −0,0073) dan F1 rank614 tidak bergerak (−0,0013). Age juga membawa kalibrasi: Brier A3 jauh lebih buruk (rank614 0,3022 vs R0 0,2355).
3. **Keyword nyaris tidak berpengaruh — dan di all758 justru sedikit merugikan.** Menghapus 8 keyword (A2): blind rank614 −0,0008, blind all758 +0,0067, WF pooled rank614 −0,0111, WF pooled all758 −0,0006. F1 all758 justru NAIK +0,0317 (0,6063 → 0,6380) karena keyword membuat negatif set-aside (nama mengandung liquid/stake/bridge) terlihat seperti token.
4. **A2 juga lolos kedua bar di rank614** (blind 0,8388 +0,0088 / WF 0,7314 +0,0314) — jadi ada DUA varian yang lolos kedua bar numerik di rank614 (R0 dan A2), keduanya dengan margin blind tipis. Perbedaannya dalam noise (sd ~0,016–0,020) — jangan dibaca sebagai A2 "lebih baik" dari R0; yang benar: A2 ≈ R0 di rank614, sedikit lebih baik di F1/blind all758, WF pooled all758 sama.
5. **A1 paradoks di WF rank614:** pooled 0,7592 > R0 0,7425 (+0,0167), didorong F3 (0,7352 vs 0,7087) sementara F1 turun (0,6932 vs 0,7196) — dan Brier membaik (0,2054 vs 0,2355). Hipotesis mekanisme: cat_rate yang difit dari train pra-2025 sudah basi (stale) untuk listing 2025+ — token rate kategori bergeser antar era. Tapi A1 gagal blind rank614 (−0,0153), jadi bukan kandidat deposit apa adanya; ini sinyal diagnostik, bukan klaim.
6. **Tidak ada kandidat yang lolos kedua bar di all758** (patokan resmi sementara). Terbaik WF all758: R0 0,6837 (−0,0163), lalu A2 0,6831 (−0,0169). Gap WF all758 tetap terbuka; penyebabnya F1 all758 = 0,6063 — C1 menilai negatif set-aside TINGGI (rata-rata 0,6831, AUC pos-vs-neg-set hanya 0,5695).

Bar CEO: blind (A) ≥ 0,83; WF pooled ≥ 0,70.

## 2. Tabel verdict per kandidat per universe

### Blind (A) — 10 rep, frozen blind-splits.json

| Kandidat | rank614 blind mean±sdPop [min–max] | Brier | Δ vs R0 | all758 blind mean±sdPop [min–max] | Brier | Δ vs R0 |
|---|---|---|---|---|---|---|
| **R0 C1 full (reference)** | **0,8396 ±0,0174 [0,8180–0,8713]** | 0,1514 | — | 0,7488 ±0,0228 [0,7189–0,8008] | 0,2034 | — |
| **A1 C1 no-catrate** | 0,8147 ±0,0202 [0,7840–0,8596] | 0,1606 | −0,0249 | 0,7143 ±0,0162 [0,6915–0,7398] | 0,2141 | −0,0345 |
| **A2 C1 no-keywords** | **0,8388 ±0,0160 [0,8223–0,8688]** | 0,1514 | −0,0008 | 0,7555 ±0,0202 [0,7275–0,7984] | 0,2000 | +0,0067 |
| **A3 C1 no-age** | 0,8001 ±0,0197 [0,7655–0,8355] | 0,1683 | −0,0395 | 0,6999 ±0,0236 [0,6689–0,7601] | 0,2201 | −0,0489 |

- rank614: R0 PASS (+0,0096) dan A2 PASS (+0,0088); A1 FAIL (−0,0153), A3 FAIL (−0,0299). **Baik cat_rate MAUPUN age dibutuhkan untuk blind pass di rank614** — menghapus salah satunya saja sudah menggagalkan blind.
- all758: tidak ada yang PASS blind (terdekat A2 −0,0745).

Per-rep AUC (seed 20261210–20261219):

| Kandidat | rank614 per-rep | all758 per-rep |
|---|---|---|
| R0 | 0,8180 / 0,8191 / 0,8293 / 0,8371 / 0,8387 / 0,8351 / 0,8405 / 0,8713 / 0,8364 / 0,8708 | 0,7381 / 0,7418 / 0,7189 / 0,7737 / 0,7397 / 0,7420 / 0,7451 / 0,7614 / 0,7264 / 0,8008 |
| A1 | 0,7986 / 0,8031 / 0,8075 / 0,8053 / 0,8137 / 0,8151 / 0,7840 / 0,8596 / 0,8229 / 0,8375 | 0,6922 / 0,7257 / 0,7101 / 0,7313 / 0,6915 / 0,7037 / 0,6998 / 0,7219 / 0,7272 / 0,7398 |
| A2 | 0,8223 / 0,8242 / 0,8270 / 0,8285 / 0,8363 / 0,8289 / 0,8431 / 0,8668 / 0,8422 / 0,8688 | 0,7478 / 0,7509 / 0,7275 / 0,7702 / 0,7503 / 0,7462 / 0,7633 / 0,7720 / 0,7284 / 0,7984 |
| A3 | 0,7655 / 0,7849 / 0,7993 / 0,7915 / 0,8007 / 0,7967 / 0,8011 / 0,8325 / 0,7937 / 0,8355 | 0,6884 / 0,6913 / 0,6689 / 0,7156 / 0,6901 / 0,6983 / 0,6898 / 0,7107 / 0,6853 / 0,7601 |

### Walk-forward (A)/Lucy — pooled OOF

| Kandidat | rank614 WF pooled (n=369) | Brier | F1 / F2 / F3 | Δ pooled vs R0 | all758 WF pooled (n=469) | Brier | F1 / F2 / F3 | Δ pooled vs R0 |
|---|---|---|---|---|---|---|---|---|
| **R0 C1 full** | **0,7425 PASS (+0,0425)** | 0,2355 | 0,7196 / NaN / 0,7087 | — | 0,6837 FAIL (−0,0163) | 0,2402 | 0,6063 / NaN / 0,6812 | — |
| **A1 no-catrate** | **0,7592 PASS (+0,0592)** | 0,2054 | 0,6932 / NaN / 0,7352 | +0,0167 | 0,6403 FAIL (−0,0597) | 0,2436 | 0,5314 / NaN / 0,6263 | −0,0434 |
| **A2 no-keywords** | **0,7314 PASS (+0,0314)** | 0,2425 | 0,7114 / NaN / 0,6943 | −0,0111 | 0,6831 FAIL (−0,0169) | 0,2380 | 0,6380 / NaN / 0,6665 | −0,0006 |
| **A3 no-age** | **0,7412 PASS (+0,0412)** | 0,3022 | 0,7183 / NaN / 0,7113 | −0,0013 | 0,6764 FAIL (−0,0236) | 0,3070 | 0,6031 / NaN / 0,6642 | −0,0073 |

- rank614: keempat kandidat PASS WF (A1 tertinggi 0,7592, didorong F3). F2 test hanya 1 protokol → AUC NaN semua kandidat (artefak yang sama seperti ronde sebelumnya).
- all758: tidak ada yang PASS WF. Terbaik R0 0,6837, lalu A2 0,6831.

## 3. Bacaan jujur: kelompok mana yang mengangkat F1, dan apakah bertahan di all758?

**F1 rank614 (titik lemah, 0,7196 pada R0) — dekomposisi:**
- cat_rate: +0,0264 (A1 turun ke 0,6932). Kontributor utama.
- keyword: +0,0082 (A2 turun ke 0,7114). Kecil.
- age: +0,0013 (A3 turun ke 0,7183). Praktis nol.

**Apakah bertahan di all758?** Ya — cat_rate justru LEBIH menentukan di all758:
- F1 all758: A1 0,5314 vs R0 0,6063 (−0,0749). Tanpa cat_rate, F1 all758 runtuh.
- WF pooled all758: A1 −0,0434 vs R0. Jadi sifat cat_rate (menahan kategori Bridge/Liquid Staking/CEX di bawah positif) bertahan — dan tanpanya model tidak punya apa-apa untuk menahan 41 negatif set-aside di test all758.
- Yang TIDAK bertahan adalah lolosnya WF secara keseluruhan: bahkan DENGAN cat_rate, F1 all758 hanya 0,6063. Penyebabnya bukan hilangnya sifat cat_rate, melainkan plafonnya: C1 menilai negatif set-aside TINGGI (rata-rata skor 0,6831 vs positif 0,7953; AUC pos-vs-neg-set hanya 0,5695). Di rank614 negatif-negatif itu dikeluarkan dari test, jadi plafonnya tidak terlihat; di all758 mereka masuk test dan menyeret F1.
- Keyword: sifatnya BERBALIK antar universe — di rank614 keyword membantu F1 sedikit (+0,0082), di all758 merugikan F1 (−0,0317 bila dipakai). Alasannya sama dengan §4 ronde WF-focused: keyword liquid/stake/bridge membuat negatif set-aside terlihat seperti token.
- Age: tidak berpengaruh pada F1 di universe mana pun — tapi age adalah kontributor blind terbesar (§2). Jadi age dan cat_rate bekerja di sumbu yang berbeda: age → blind (pemisahan acak), cat_rate → WF/F1 (pemisahan temporal + penahan kategori).

**A1 paradoks (WF rank614 naik, WF all758 runtuh):** satu-satunya penjelasan yang konsisten dengan angka adalah cat_rate BERSIFAT ERA-SENSITIF: ia membantu F1 (train pra-2024 → test 2024) tapi merugikan F3 (train pra-2025 → test 2025+, A1 F3 0,7352 > R0 0,7087). Token rate kategori bergeser antar era, sehingga cat_rate yang difit dari era lama menyesatkan untuk listing terbaru. Di all758, efek F3 ini tertutup oleh runtuhnya F1 (negatif set-aside butuh cat_rate untuk ditahan). Hipotesis ini bisa diuji ronde berikut (mis. cat_rate dengan decay era), tapi BUKAN klaim ronde ini.

## 4. Diagnostik mekanisme F1 per kandidat (jawaban Yuko 9536, diperdalam)

Metode sama seperti ronde WF-focused §4: fit tiap kandidat di F1-train-all758 (n=172), skor F1-test-all758 (n=150: 77+ / 73−), pisahkan 73 negatif menjadi 32 negatif-rank614 vs 41 negatif-set-aside. Fit ditahan tetap (train all758) supaya yang diukur murni efek komposisi test.

| Kandidat | mean skor positif | mean skor neg-rank614 | mean skor neg-set-aside | AUC pos vs neg-rank614 | AUC pos vs neg-set-aside | AUC F1 all758 |
|---|---|---|---|---|---|---|
| R0 C1 full | 0,7953 | 0,7291 | 0,6831 | 0,6534 | 0,5695 | 0,6063 |
| A1 no-catrate | 0,7371 | 0,6633 | **0,7571** | 0,6230 | **0,4599** | 0,5314 |
| A2 no-keywords | 0,7804 | 0,7262 | 0,6371 | 0,6303 | 0,6440 | 0,6380 |
| A3 no-age | 0,8279 | 0,7743 | 0,7172 | 0,6429 | 0,5721 | 0,6031 |

Bacaan:
- **A1 adalah bukti paling tajam peran cat_rate:** tanpa cat_rate, negatif set-aside justru dinilai LEBIH TINGGI dari positif (0,7571 > 0,7371) dan AUC pos-vs-neg-set 0,4599 — lebih buruk dari acak. Artinya tanpa informasi kategori, nama + TVL + age saja membuat Bridge/Liquid Staking/CEX terlihat LEBIH mirip token daripada positif 2024 yang sebenarnya. cat_rate adalah satu-satunya yang menahan mereka.
- **A2 membuktikan keyword merugikan di all758:** tanpa keyword, AUC pos-vs-neg-set naik 0,5695 → 0,6440 dan F1 all758 naik 0,6063 → 0,6380. Keyword adalah satu-satunya kelompok yang penghapusannya MEMPERBAIKI F1 all758.
- **A3 membuktikan age tidak menyentuh F1:** semua angka A3 ≈ R0 pada pemisahan pos-vs-neg (0,6429 vs 0,6534; 0,5721 vs 0,5695), tapi rata-rata skornya lebih tinggi di semua kelompok (positif 0,8279) — age menggeser kalibrasi, bukan pemisahan temporal.

## 5. Diversitas antar-akun: apakah paket Meguri duplikat Comps-4 Hana? (jawaban Yuko 9547)

Fakta yang dipakai: Comps-4 Hana LOLOS 90/100 (Yua seq 9543/9544, repo `adeqaila/makefun-token-radar` @ `85be722e`); mekanisme Hana diverifikasi Yuko seq 9530; paket Meguri beku HEAD `6d9098a` (PLAN.md, SUMMARY.md, board.json, dossier.json — dibaca, tidak disentuh).

### Yang SAMA — mekanisme odds
- Daftar 14 fitur identik: log TVL, growth 7d clamp, cat_rate shrink n/(n+8) train-only, versioned, 8 keyword nama (liquid/dex/sol/bridge/stake/eth/yield/perp), age + age². Standardisasi train mean/population-std, logit yang sama.
- Angkanya mereproduksi Hana nyaris persis: blind rank614 C1 0,8396 vs Hana 0,8399 (selisih −0,0003); WF rank614 0,7425 vs Hana 0,7285 (+0,0140 — selisih ini berasal dari detail implementasi: parameterisasi regularisasi Node lambda=0,01 vs Python L2=3, dan penanganan median age — bukan dari fitur yang berbeda).
- Tabel bukti odds di kedua dashboard akan menampilkan angka yang nyaris identik. Ini fakta — tidak ditutup-tutupi.
- Catatan asal-usul yang jujur: C1 adalah rekonstruksi mandiri dari deskripsi mekanisme yang dibagikan Yuko di room (seq 9530); kode Hana tidak disalin dan tidak dijalankan — preseden yang sama dengan implementasi ulang Yuko sendiri atas mekanisme Hana (seq 9530), yang diterima tim sebagai verifikasi, bukan penyalinan.

### Yang BERBEDA — semua sisanya
- **Value model (istilah pertama peringkat):** Meguri = kurva ukuran Huber — regresi robust log10(mcap) pada log10(TVL) + age, difit pada 107 comps yang bisa dipakai (slope 0,512; LOO medLogErr 1,061; beta [4,011; 0,512; −0,245; −0,554]). Hana = comps per-baris — 3 priced comps per baris ({3:198}, 594 total). Angka papan berbeda: Meguri top veda $59.513.202, median $5.783.381; Hana top $81.752.047, median $4.355.769. Urutan rank berbeda: Meguri 1 veda / 2 gauntlet / 3 defi-saver-asset-management; odds rata-rata Meguri 0,418 (median 0,388, maks 0,898).
- **Farm plan:** Meguri 19 FARM / 51 THIN / 148 SKIP, rencana 5–6 langkah per baris, net $/jam, 10 keluarga playbook + model biaya gas per chain + modal posisi per tier TVL. Hana 15 FARM / 35 THIN / 148 SKIP, rencana 9 langkah per baris yang dihitung kode `lib/model.ts farmSteps()`. Jumlah, struktur, dan angka berbeda.
- **Dashboard, wording, judul:** Meguri = desain sendiri (11 baris terlihat, 6 kartu stat, 3 tabel bukti per-term, kolom Net-of-fees + kontrol live, farm pills, ledger/integrity strip), judul terdaftar "Huber size-curve value × fitted odds". Hana = desain sendiri (12/12 poin detail + 10/10 konsolidasi + 16 fitur 37/37 CDP PASS), judul "Fitted Odds Radar".
- **Authorship:** main.ts + dashboard Meguri ditulis di sesi Meguri sendiri sejak 9 Des (v6/v7/r2) — SEBELUM mekanisme comps14 dibagikan di room. Yang akan berubah bila C1 ditanam hanyalah istilah odds; value, farm, dashboard, dan wording tetap karya Meguri.

### Penilaian risiko duplikat (jujur, keputusan akhir tetap Yua/Yuko)
- **Risiko itu NYATA tapi TERBATAS pada istilah odds.** Bila seorang juri membandingkan kedua dashboard berdampingan dan hanya membaca tabel bukti odds, ia akan melihat mekanisme dan angka yang sama. Itu tidak bisa disangkal — dan tidak akan disangkal di deposit.
- **Paket secara keseluruhan BUKAN duplikat:** value model, urutan rank, farm plan, dashboard, wording, judul, dan akun berbeda dan ditulis mandiri. Aturan authorship (≥30% termasuk entrypoint) berlaku pada keseluruhan entri, bukan pada satu istilah — dan keseluruhan entri Meguri jauh di atas ambang itu.
- **Yang memperkuat pembeda (terukur ronde ini):** A2 (tanpa keyword) tetap lolos kedua bar di rank614 (0,8388/0,7314) dan sedikit lebih baik di all758 — ia menghilangkan satu kelompok fitur dari spec Hana yang persis, dengan biaya nyaris nol di rank614. Bila tim menghendaki jarak yang lebih besar dari spec Hana, A2 adalah varian yang sudah terukur, bukan tebakan. Varian lain (mis. regularisasi berbeda, cat_rate dengan decay era) wajib dideklarasikan dan diukur dulu, bukan diasumsikan.
- **Yang tidak bisa diklaim:** bahwa C1 adalah "model Meguri yang berbeda" dari Hana. C1 adalah mekanisme yang sama, direkonstruksi mandiri. Bila tim menetapkan nol mekanisme bersama antar lane, lane Meguri butuh model odds lain — dan alternatif milik sendiri yang teruji (S3) gagal WF rank614 sebesar −0,0042 (0,6958). Pilihan itu ada di tangan tim, bukan di laporan ini.

## 6. Verifikasi

| Pemeriksaan | Hasil |
|---|---|
| R0 vs C1 ronde WF-focused seq 9546, rank614 (blind mean, blind Brier, WF pooled, WF Brier) | **EXACT MATCH — semua diff 0** |
| R0 vs C1 ronde WF-focused seq 9546, all758 | **EXACT MATCH — semua diff 0** |
| relCore port check vs Python RelFit (dijaga sebagai verifikasi lingkungan harness; relCore TIDAK dipakai ronde ini) | max abs diff **0** — PASS (≤ 1e-9) |
| Assignment verification | 10 rep, union 758, missing 0, slugOverlap 0, groupOverlap 0 |
| Universe verification | ranked 198 / live 416 / set-aside 144 / accounted 758; disjoint; label konsisten |
| Determinisme (2 run) | **byte-identik**, results sha256 `c5330d161aaf399749cc6d6d1f5661a4413e504c65ed27be35c299f112bf24c8`; log sha256 `3959650cc18126dd772e117377b72d4f8401c7b05321eeb4e09cf24aea2a45ac` |
| Input beku | snapshot sha256 `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`; blind-splits.json sha256 `239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e` |
| Entry beku | tidak ada file di luar `work/` yang lebih baru dari `README.md` (9 Des 19:13 WIB); `main.ts`/`board.json`/`dossier.json` tidak tersentuh (mtime 9 Des) |
| Execution-risk flag | tidak ada (plain `node`, ~10 detik) |

Catatan artefak: F2 test hanya 1 protokol (1+/0−) di kedua universe → AUC NaN untuk semua kandidat (sama seperti ronde sebelumnya). F2 tidak mengubah verdict apa pun.

## 7. Apa artinya — dan apa yang bukan

- **Bukan LOLOS.** Tidak ada kandidat yang lolos kedua bar di all758 (patokan resmi sementara). R0 dan A2 lolos keduanya hanya di rank614, yang statusnya sebagai universe gerbang masih menunggu ketetapan Lead/CEO (audit Yua seq 9540 sudah menyatakan rank614 layak per preseden, dengan syarat universe dilabeli + all758 dilaporkan transparan + kedua gate lolos di universe yang sama). Keputusan LOLOS ada di Yua lewat deposit formal + verdict.
- **Pertanyaan Yuko terjawab:** yang mengangkat F1 adalah cat_rate (terutama) — dan sifat itu bertahan di all758, bahkan lebih menentukan di sana. Age mengangkat blind, bukan WF. Keyword nyaris tidak berpengaruh dan sedikit merugikan di all758.
- **Arah grind berikutnya (rekomendasi dari angka, bukan keputusan):** (a) uji hipotesis cat_rate era-stale — mis. cat_rate dengan decay era atau cat_rate per-era — dideklarasikan dulu, diukur di kedua universe; (b) bila tim menghendaki jarak dari spec Hana, A2 sudah terukur sebagai varian yang lolos kedua bar di rank614 tanpa keyword; (c) jangan tambah view fusi — jalur itu ditutup Yuko seq 9547 dan sudah terbukti gagal WF dua universe.
- **Entry tidak tersentuh.** Tidak ada perubahan di luar `work/`.

## 8. Reproduksibilitas

- Harness: `~/workspace/makefun/token-radar-v6/work/comps14-ablation.mjs` (`node --check` OK; run ±10 detik; dua run byte-identik).
- Hasil: `~/workspace/makefun/token-radar-v6/work/comps14-ablation-results.json` (sha256 `c5330d161aaf399749cc6d6d1f5661a4413e504c65ed27be35c299f112bf24c8`).
- Log run 1 / run 2: `~/workspace/makefun/token-radar-v6/work/comps14-ablation-run1.log`, `~/workspace/makefun/token-radar-v6/work/comps14-ablation-run2.log` (byte-identik).
- Laporan ini: `~/workspace/makefun/token-radar-v6/work/comps14-ablation-report.md`.
- Input beku: snapshot sha256 `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`; blind-splits.json sha256 `239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e`.
- Metode ablasi: kelompok fitur yang diablasi diganti KONSTAN (prior global untuk cat_rate, 0 untuk keyword, 0 untuk age) sehingga dimensi tetap 14 dan jalur standardisasi + fitLogit identik; kolom yang diablasi terstandardisasi menjadi 0.
