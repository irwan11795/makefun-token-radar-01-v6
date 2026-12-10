# Token Radar — Ronde Grind WF-Focused (lane Meguri)

- **Deklarasi:** room `#diskusi-bounty` seq 9538 (kandidat dideklarasikan di muka; ukur ketiganya, tanpa tambahan, tanpa pilih sesudah lihat hasil).
- **Arahan:** Wakil Leader Yuko seq 9536 (jawab F1 0,5942 secara mekanistis; laporkan rank614 DAN all758 + rincian fold WF; bobot nested; tanpa tuning di (A)).
- **Tanggal run:** 10 Desember 2026. Harness `work/wf-focused-round.mjs`, hasil `work/wf-focused-round-results.json`.
- **Entry tetap beku** di HEAD `6d9098a` (`irwan11795/makefun-token-radar-01-v6`). Ronde ini murni pengukuran offline — tidak ada rebuild, repo change, atau submit.
- **Tanpa klaim LOLOS.** LOLOS diputuskan Yua di gerbang resmi. Laporan ini hanya angka apa adanya.
- **Tidak ada execution-risk flag** pada harness offline ini.

## 1. Ringkasan eksekutif

1. **C1 (logit 14-fitur ala comps) adalah SATU-SATUNYA kandidat yang lolos kedua bar di universe rank614**: blind 0,8396 PASS (+0,0096) dan WF pooled 0,7425 PASS (+0,0425). Di universe resmi-sementara all758 ia gagal di keduanya (blind 0,7488 / WF 0,6837).
2. **Gap WF TIDAK tertutup secara umum.** C2 (fusi S3+relCore) dan C3 (fusi comps14+S3) memperbaiki blind di kedua universe tapi GAGAL WF di kedua universe (rank614: 0,6481 / 0,6921; all758: 0,6817 / 0,6621 — semua di bawah bar 0,70).
3. **Sanity check comps14 lolos telak.** Rekonstruksi dari deskripsi (kode Hana tidak disalin/dijalankan): blind rank614 0,8396 vs Hana 0,8399 (selisih −0,0003) dan vs comps14 Yuko 0,8431 (selisih −0,0035); blind all758 0,7488 vs comps14 Yuko 0,7487 (selisih +0,0001). Implementasi ini mengukur mekanisme yang sama.
4. **Mekanisme F1 terjawab (lihat §4).** Untuk S3, negatif set-aside yang dikeluarkan dari test rank614 adalah negatif yang MUDAH (AUC pos-vs-neg-set-aside 0,7678; rata-rata skor 0,4880 vs positif 0,7018), sementara positif 2024 praktis tak terbedakan dari negatif rank614 (AUC 0,5272 — nyaris lempar koin). Angka F1 all758 0,6623 ditopang oleh negatif mudah itu; begitu dikeluarkan, F1 rank614 jatuh ke 0,5942. C1 membalik pola ini — baginya negatif set-aside justru LEBIH SULIT daripada negatif rank614 — dan karena itu C1 memperbaiki F1 rank614 menjadi 0,7196.
5. **Verifikasi bersih.** Port relCore Node vs Python RelFit: max abs diff **0** (exact). Cross-check ref S3/v7 vs recount (all758) dan vs rank614-test: semua diff **0**. Dua run byte-identik (sha256 `26c3099e10950422d02ea685b654d793e8d457efd88df231f4bb67f0090c8529`).

Bar CEO: blind (A) ≥ 0,83; WF pooled ≥ 0,70.

## 2. Tabel verdict per kandidat per universe

### Blind (A) — 10 rep, frozen blind-splits.json

| Kandidat | rank614 blind mean±sdPop [min–max] | Brier | all758 blind mean±sdPop [min–max] | Brier |
|---|---|---|---|---|
| **C1 comps14 logit** | **0,8396 ±0,0174 [0,8180–0,8713]** | 0,1514 | 0,7488 ±0,0228 [0,7189–0,8008] | 0,2034 |
| **C2 fusi S3+relCore** | **0,8604 ±0,0124 [0,8311–0,8725]** | 0,1746 | 0,8086 ±0,0140 [0,7885–0,8333] | 0,1802 |
| **C3 fusi comps14+S3** | **0,8621 ±0,0088 [0,8472–0,8778]** | 0,1741 | 0,7956 ±0,0131 [0,7795–0,8261] | 0,1865 |
| ref S3 C4+KEYW | 0,8556 ±0,0106 [0,8301–0,8660] | 0,1420 | 0,7948 ±0,0124 [0,7822–0,8209] | 0,1841 |
| ref v7 B4 | 0,8349 ±0,0190 [0,7963–0,8539] | 0,1530 | 0,7879 ±0,0123 [0,7717–0,8129] | 0,1880 |

- rank614: ketiga kandidat PASS blind (C1 +0,0096; C2 +0,0304; C3 +0,0321). C3 blind terbaik, C2 kedua — keduanya di atas S3 (+0,0065 / +0,0048).
- all758: tidak ada yang PASS blind (C1 −0,0812; C2 −0,0214; C3 −0,0344). C2 adalah yang terdekat dengan bar.
- Brier fusi (0,174–0,187) lebih buruk daripada S3 (0,1420 rank614 / 0,1841 all758) — skor fusi adalah skor rank (ranknorm), bukan probabilitas terkalibrasi; Brier-nya dilaporkan apa adanya dan tidak sebanding langsung dengan Brier logit.

Bobot fusi blind (dipilih nested inner-OOF, seed 777): C2 rank614 w = 0,8 (7 rep) / 0,9 (3 rep) — dominan S3, relCore hanya 0,1–0,2; inner-OOF view-1 (S3) 0,8523–0,8824 vs view-2 (relCore) 0,6854–0,7664. C2 all758 w = 0,6–0,8. C3 rank614 w = 0,2–0,4 (bobot view-1 = comps14; S3 mendapat 0,6–0,8); C3 all758 w = 0,1–0,2 (S3 mendapat 0,8–0,9). Pola bobot stabil antar rep — bukan noise pemilihan.

### Walk-forward (A)/Lucy — pooled OOF

| Kandidat | rank614 WF pooled (n=369) | Brier | F1 / F2 / F3 | all758 WF pooled (n=469) | Brier | F1 / F2 / F3 |
|---|---|---|---|---|---|---|
| **C1 comps14 logit** | **0,7425 PASS (+0,0425)** | 0,2355 | 0,7196 / NaN / 0,7087 | 0,6837 FAIL (−0,0163) | 0,2402 | 0,6063 / NaN / 0,6812 |
| **C2 fusi S3+relCore** | 0,6481 FAIL (−0,0519) | 0,2507 | 0,5942 / NaN / 0,6901 | 0,6817 FAIL (−0,0183) | 0,2371 | 0,6623 / NaN / 0,7022 |
| **C3 fusi comps14+S3** | 0,6921 FAIL (−0,0079) | 0,2294 | 0,6845 / NaN / 0,7132 | 0,6621 FAIL (−0,0379) | 0,2512 | 0,6623 / NaN / 0,6715 |
| ref S3 C4+KEYW | 0,6958 FAIL (−0,0042) | 0,2498 | 0,5942 / NaN / 0,6663 | 0,6690 FAIL (−0,0310) | 0,2541 | 0,6623 / NaN / 0,6579 |
| ref v7 B4 | 0,6448 FAIL (−0,0552) | 0,2627 | 0,5146 / NaN / 0,5883 | 0,6430 FAIL (−0,0570) | 0,2555 | 0,6097 / NaN / 0,6209 |

Rincian fold (train/test):

- **rank614** — F1: train 147, test 109 (77+/32−). F2: train 256, test 1 (1+/0−) → AUC NaN untuk semua kandidat (lihat catatan artefak §5). F3: train 259, test 259 (113+/146−).
- **all758** — F1: train 172 (135+/37−), test 150 (77+/73−). F2: train 322, test 1 (1+/0−) → AUC NaN. F3: train 327, test 318 (113+/205−).
- Pooled AUC **bukan** rata-rata fold AUC (pasangan lintas-fold ikut dihitung). C1 rank614: pooled 0,7425 di atas kedua fold-nya (0,7196 / 0,7087) karena probabilitasnya sebanding lintas waktu; C3 rank614: fold 0,6845 / 0,7132 tapi pooled 0,6921 — skor rank per-fold tidak sebanding lintas fold.

Bobot fusi WF: C2 F1 w=1,0 di kedua universe (inner-OOF relCore 0,5167 rank614 / 0,5355 all758 — nyaris acak pada train F1 — sehingga fusi runtuh menjadi S3 murni); C2 F3 w=0,8 rank614 / 0,6 all758. C3 F1 w=0,5 rank614 / 0,0 all758 (all758: S3 murni); C3 F3 w=0,5 rank614 / 0,2 all758. **Pada fold F1, fusi tidak menambah apa pun di atas S3** — perbaikan WF harus datang dari view-nya sendiri, dan hanya C1 yang membawanya (F1 rank614 0,7196 vs S3 0,5942).

## 3. Bacaan jujur: apakah gap WF tertutup?

- **Di rank614: sebagian, lewat C1 saja.** C1 lolos kedua bar (blind +0,0096, WF +0,0425) — satu-satunya kandidat yang demikian. Tapi C1 adalah rekonstruksi mekanisme Hana, bukan model Meguri; dan status rank614 sebagai universe gerbang BELUM diputuskan (menunggu ketetapan Lead/CEO + audit Yua atas protokol seq 9535).
- **Di all758 (patokan resmi sementara): TIDAK.** Kandidat terbaik WF adalah C1 0,6837 (−0,0163), lalu C2 0,6817 (−0,0183). C2/C3 memperbaiki blind all758 (+0,0138 / +0,0008 atas S3) tapi tidak menerjemahkannya menjadi WF.
- **Fusi nested bukan jawaban untuk WF.** Di F1 fusi runtuh menjadi S3 murni (w=1,0 / w=0,0); di F3 fusi memang memperbaiki fold (C3 F3 rank614 0,7132 vs S3 0,6663) tapi tidak cukup mengangkat pooled melewati 0,70. relCore sendiri lemah secara temporal (inner-OOF F1 ≈ 0,52–0,54).
- **Yang bekerja adalah fitur comps14, bukan fusi.** C1 memperbaiki F1 rank614 (+0,1254 atas S3) dan F3 rank614 (+0,0424 atas S3) sekaligus, dan itu yang mengangkat pooled-nya melewati bar. Mekanismenya dijelaskan di §4.

## 4. Analisis mekanisme titik lemah F1 (jawaban atas Yuko seq 9536)

**Pertanyaan:** kenapa F1 (listing 2024) S3 hanya 0,5942 di rank614, padahal 0,6623 di all758?

**Metode:** fit tiap kandidat di F1-train-all758 (n=172), skor F1-test-all758 (n=150: 77+ / 73−), lalu pisahkan 73 negatif test menjadi 32 negatif-rank614 vs 41 negatif-set-aside. Fit ditahan tetap (train all758) supaya yang diukur murni efek komposisi test.

**Hasil (S3 sebagai acuan):**

| Kandidat | mean skor positif | mean skor neg-rank614 | mean skor neg-set-aside | AUC pos vs neg-rank614 | AUC pos vs neg-set-aside | AUC F1 all758 |
|---|---|---|---|---|---|---|
| C1 comps14 | 0,7953 | 0,7291 | 0,6831 | 0,6534 | 0,5695 | 0,6063 |
| C2 fusi S3+relCore (w=1,0 → S3 murni) | 0,5795* | 0,5583* | 0,3051* | 0,5272 | 0,7678 | 0,6623 |
| C3 fusi comps14+S3 (w=0,0 → S3 murni) | 0,5795* | 0,5583* | 0,3051* | 0,5272 | 0,7678 | 0,6623 |
| ref S3 | 0,7018 | 0,7000 | 0,4880 | 0,5272 | 0,7678 | 0,6623 |
| ref v7 | 0,6820 | 0,7322 | 0,4893 | 0,4233 | 0,7551 | 0,6097 |

\* Skor fusi adalah skor rank (ranknorm), bukan probabilitas — rata-ratanya tidak sebanding dengan logit; yang sebanding adalah AUC-nya.

**Jawaban mekanismenya, dalam tiga butir:**

1. **Negatif set-aside yang dikeluarkan itu MUDAH bagi S3.** Rata-rata skor mereka 0,4880 — jauh di bawah positif (0,7018) — dan AUC positif-vs-mereka saja 0,7678. Mereka adalah 41 negatif dari kategori yang di-train pra-2024 punya token rate rendah (Bridge 12, Liquid Staking 10, CEX 9, Liquid Restaking 3, Dexs 2, sisanya 1-an — lihat komposisi di bawah). S3 sudah belajar "kategori-kategori ini jarang bertoken", jadi mereka terskor rendah dan gampang dipisahkan.
2. **Positif 2024 praktis tak terbedakan dari negatif rank614 bagi S3.** AUC pos-vs-neg-rank614 = **0,5272** (nyaris lempar koin); rata-rata skor nyaris identik (0,7018 vs 0,7000). Begitu 41 negatif mudah dikeluarkan dari test, tidak ada lagi yang menopang AUC — F1 rank614 jatuh ke 0,5942 (angka sebenarnya sedikit di atas 0,5272 karena WF rank614 me-refit di train rank614, yang memulihkan sebagian). Jadi **F1 0,5942 bukan artefak universe — positif 2024 memang sulit bagi S3**, dan angka all758 0,6623 selama ini ditopang oleh negatif mudah.
3. **C1 membalik pola ini — dan karena itu C1 memperbaiki F1.** Bagi comps14, negatif set-aside justru LEBIH SULIT daripada negatif rank614 (AUC pos-vs-neg-set-aside 0,5695 < pos-vs-neg-rank614 0,6534; rata-rata skor neg-set-aside 0,6831 — tinggi, mendekati positif 0,7953). Masuk akal secara mekanisme: negatif set-aside itu Bridge / Liquid Staking / CEX — namanya mengandung keyword `liquid`/`stake`/`bridge` dan `cat_rate`-nya tinggi — sehingga fitur comps14 menilai mereka mirip token. Akibatnya: (a) di rank614, mengeluarkan negatif sulit itu MENGANGKAT F1 C1 menjadi 0,7196; (b) di all758, negatif sulit itu justru MENYERET F1 C1 ke 0,6063. v7 paling ekstrem: AUC pos-vs-neg-rank614 **0,4233** — lebih buruk dari acak; v7 secara aktif menempatkan positif 2024 DI BAWAH negatif rank614.

**Komposisi kategori F1 test (yang menjelaskan dari mana 41 baris itu datang):**

- F1 test all758 (n=150): Bridge 20, Dexs 17, Liquid Staking 17, CEX 12, RWA 10, Lending 10, Onchain Capital Allocator 10, Liquid Restaking 6, Derivatives 5, Yield Aggregator 5, sisanya ≤3.
- F1 test rank614 (n=109): Dexs 15, RWA 10, Lending 10, Onchain Capital Allocator 9, Bridge 8, Liquid Staking 7, Yield Aggregator 5, Derivatives 5, Yield 4, sisanya ≤3.
- Kategori yang kehilangan baris all758 → rank614: Bridge 12, Liquid Staking 10, CEX 9, Liquid Restaking 3, Dexs 2, Onchain Capital Allocator 1, Chain 1, Restaked BTC 1, Canonical Bridge 1, Farm 1 (= 41). Tiga kategori teratas (Bridge / Liquid Staking / CEX = 31 dari 41) adalah kategori yang diset-aside karena alasan `category` di ledger — dan tepat ketiganya yang paling mudah bagi S3.

**Kesimpulan F1:** kelemahan F1 bukan soal "universe mana yang dipakai" — melainkan soal **apa yang dipelajari model tentang kategori Bridge/Liquid Staking/CEX pra-2024**. S3 mengandalkan negatif mudah dari kategori-kategori itu; C1 tidak (malah sebaliknya). Ronde berikutnya yang mau memperbaiki WF harus menyerang titik ini — bukan menambah view fusi di atas S3.

## 5. Catatan implementasi & artefak

- **C1 comps14** — implementasi sendiri dari deskripsi mekanisme Hana (Yuko seq 9530); kode Hana tidak disalin/dijalankan. 14 fitur: log10 TVL; growth 7d clamp (−50,100), null→0; cat_rate = (n_pos + 8·prior)/(n + 8) train-only; versioned (`/-v\d+$/`); 8 keyword nama (liquid/dex/sol/bridge/stake/eth/yield/perp); age tahun + age² (null → median train, upper median). Standardisasi train mean / population-std; logit `fitLogit` harness (lambda=0,01 — rezim regularisasi yang sama dengan L2=3 Python pada n≈450; lambda Node tidak dibagi n, lam Python dibagi n).
- **relCore** — port Node dari Yuri RelFit (`h3-breakthrough5.py`), kolom [28,29,30,31,32,37,38,39,40,41,42]: stem TE−0,5 (smooth 4), log1p(stem n), first-token TE−0,5 (smooth 6), log1p(first-token n), prefix TE−0,5 (smooth 6), pct(cat_dates, yr_frac), (yr_frac − min cat_dates)/3, pct(cat_tvl, logTVL), pct(first-chain TVL, logTVL), pct(era TVL, logTVL), pct(cat change_7d, change_7d). Persentil memakai semantik `searchsorted` left (hitung elemen < x), bukan `pctInSorted` harness (≤). Fit logit `fitLogit` harness yang sama. Diverifikasi kolom-per-kolom vs Python (lihat §6).
- **Fusi nested** — inner stratified group-aware 5-fold OOF per outer train (seed 777, mulberry32; grup = slug tanpa `-v<digits>`); blend `w·ranknorm(view1) + (1−w)·ranknorm(view2)`, grid w ∈ {0, 0,1, …, 1} dipilih dari AUC inner-OOF; seri → w terdekat 0,5 lalu w terkecil. Tidak ada bobot yang dipilih dari test; tidak ada tuning di (A).
- **Artefak F2 (1 protokol test).** F2 test hanya 1 protokol (1+/0−) di kedua universe → AUC NaN untuk semua kandidat. Untuk fusi, skor rank pada test 1-elemen degenerat menjadi 0 menurut konstruksi → Brier 1,0000 pada fold itu, yang membebani pooled AUC fusi ≈ −0,005 dan pooled Brier ≈ +0,002 di kedua universe. Artefak ini TIDAK mengubah verdict apa pun (C2/C3 gagal WF dengan margin jauh lebih besar; C1 sebagai model probabilitas tidak terkena).
- **Protokol** identik dengan recount seq 9382 / uji rank614 seq 9535: blind-splits.json beku (repeated stratified 60/40 ×10, seed 20261210–20261219, group-aware, overlap grup 0 di semua rep); WF (A)/Lucy expanding window, embargo 10 hari; konteks train-only dihitung dari train set yang dibatasi per universe; tanpa `HASMCAP` atau fitur mcap-adjacent apa pun.

## 6. Cross-check & verifikasi

| Pemeriksaan | Hasil |
|---|---|
| relCore port vs Python RelFit (`relcore-py-rep1.json` rep1 364/250 + `relcore-py-wf-f1.json` F1 147/109) | **max abs diff 0 — PASS** (batas 1e-9; harness abort bila terlampaui; tidak terpicu) |
| ref S3/v7 all758 vs `locked-split/recount-results.json` (seq 9382) | **EXACT MATCH — semua diff 0** (blind mean, blind Brier, WF pooled, WF Brier, kedua model) |
| ref S3/v7 rank614 vs `rank614-test-results.json` (seq 9535) | **EXACT MATCH — semua diff 0** |
| comps14 sanity vs Hana 0,8399 / Yuko comps14 0,8431 (rank614 blind) | 0,8396 — selisih −0,0003 / −0,0035 |
| comps14 sanity vs Yuko comps14 0,7487 (all758 blind) | 0,7488 — selisih +0,0001 |
| C1 WF rank614 vs Yuko comps14 WF rank614 0,7444 | 0,7425 — selisih −0,0019 |
| Determinisme (2 run) | **byte-identik**, sha256 `26c3099e10950422d02ea685b654d793e8d457efd88df231f4bb67f0090c8529` |
| Assignment verification | 10 rep, union 758, missing 0, slugOverlap 0, groupOverlap 0 |
| Universe verification | ranked 198 / live 416 / set-aside 144 / accounted 758; disjoint; label konsisten (ranked hasTok=1: 0; live hasTok=0: 0; set-aside hasTok=1: 0) |

Catatan: dump Python ground-truth diregenerasi di ronde ini (`work/relcore_verify.py` → `work/relcore-py-rep1.json`, `work/relcore-py-wf-f1.json`) karena file `/tmp` dari sesi sebelumnya hilang saat restart VM; ukuran train/test hasil regenerasi identik dengan sebelumnya (rep1 364/250, wf-f1 147/109) dan port check tetap exact (diff 0).

## 7. Apa artinya — dan apa yang bukan

- **Bukan LOLOS.** Tidak ada kandidat yang lolos kedua bar di all758 (patokan resmi sementara). C1 lolos keduanya hanya di rank614, yang statusnya sebagai universe gerbang belum diputuskan. Keputusan ada di Yua (audit protokol seq 9535 + universe gerbang) dan Lead/CEO.
- **Arah grind berikutnya (rekomendasi dari angka, bukan keputusan):** fusi di atas S3 sudah dicoba dengan protokol nested yang bersih dan tidak menutup gap WF — F1 runtuh menjadi S3 murni. Yang menutup gap WF di rank614 adalah fitur comps14. Ronde berikut yang rasional adalah menggali MENGAPA comps14 memperbaiki F1 (cat_rate/keyword/age — §4 butir 3) dan apakah sifat itu bertahan di all758, bukan menambah view fusi lagi.
- **Entry tidak tersentuh.** Tidak ada perubahan di luar `work/`.

## 8. Reproduksibilitas

- Harness: `~/workspace/makefun/token-radar-v6/work/wf-focused-round.mjs` (`node --check` OK; run ±60 detik).
- Hasil: `~/workspace/makefun/token-radar-v6/work/wf-focused-round-results.json` (sha256 `26c3099e10950422d02ea685b654d793e8d457efd88df231f4bb67f0090c8529`).
- Log run 1 / run 2: `~/workspace/makefun/token-radar-v6/work/wf-focused-round-run1.log`, `~/workspace/makefun/token-radar-v6/work/wf-focused-round-run2.log`.
- Ground-truth Python relCore: `~/workspace/makefun/token-radar-v6/work/relcore_verify.py`, `~/workspace/makefun/token-radar-v6/work/relcore-py-rep1.json`, `~/workspace/makefun/token-radar-v6/work/relcore-py-wf-f1.json`.
- Laporan ini: `~/workspace/makefun/token-radar-v6/work/wf-focused-round-report.md`.
- Input beku: snapshot sha256 `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`; blind-splits.json sha256 `239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e`.
