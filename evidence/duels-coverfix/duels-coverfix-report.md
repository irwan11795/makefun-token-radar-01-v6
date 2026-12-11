# H9 — Blind pairwise duels atas cover COVERFIX (Token Radar v6, 10 Des 2026, ~19:11–19:36 WIB)

## Putusan jujur

- **H9 coverfix LOLOS.** Set A **8/10 label / 8/10 konten — LOLOS** (gate ≥7/10). Set B **10/10 label / 10/10 konten — LOLOS**.
- H9 mensyaratkan KEDUA set ≥7/10. Kedua set lolos. Angka di bawah ini adalah tally penuh 20 balot sah, dihitung dari `duels-coverfix-results.json` (bukan dari total tertulis juri — tidak ada total tertulis juri di balot ini).
- Perbandingan dengan v161: Set A naik 5/10 → **8/10**; Set B tetap **10/10**. Perbandingan dengan A2 (cover lama): Set A 9/10 → 5/10 (v161) → 8/10 (coverfix); Set B 8/10 label → 10/10 (v161) → 10/10 (coverfix).

## Cover yang dinilai

- `work/rebuild-a2-v161-coverfix/screenshots/board.png`, **sha256 `b53ef944410fad120481b55d87777cc96c1276a87c5c7efb69c6c3038e3742dc`**, 443.936 B, 1440×1060.
- Perubahan vs v161 (yang diuji duel ini): **12 baris ranking penuh terlihat** (baris 1–12, baris 13 sebagian di tepi bawah) vs 2 baris di v161; "rank p10–p90" kini inline sesudah nilai implied tebal (sel Implied 2 baris, bukan 3); kelima panel + integrity strip + controls + board-reading sentence tetap ada di frame 1. Model odds, farm re-base, dan semua angka board TIDAK berubah (blind 0.8388 / WF 0.7314 / LOO 1.061 / placebo 0.5270 / 96 FARM · 42 MARGINAL · 60 SKIP / baris 1 Net +$51.09 MARGINAL $12.02/h).
- Semua 20 duel memakai board.png ini (sha dicatat di tiap entri `duels-coverfix-assignments.json` sebagai `board_sha256`).

## Protokol (replikasi 1:1 v161)

- Set A (vs top 1–3): #1 teman-rehanja, #2 kiencx, #3 beni-1997; split 3/3/4; gambar lawan sama seperti v161 (`/tmp/duels-v161/img/{teman-rehanja,kiencx,beni-1997}-0.jpg`, diregenerasi dari `work/duels/*.webp`).
- Set B (vs Lead #2.202): gambar repo Lead `work/duels/lead-repo-1-board.jpg`; 10 duel.
- Kriteria juri (sama seperti v161/A2): (1) ranking yang jelas dan terbaca, (2) bukti model yang jujur di cover (angka validasi held-out, bukan klaim), (3) panduan farm (apa yang di-farm, net $ dan $/jam per baris), (4) keterbacaan sekilas.
- Runner: `evidence/duels-coverfix/judge-runner.py` — salinan `evidence/duels-v161/judge-runner.py` dengan path EVID/IMG diubah ke coverfix (prompt verdict-first, max_tokens 8000, temperature 0.7, kriteria terima = VERDICT + EVIDENCE + baris Cover A dan Cover B ada). JPEG juri diregenerasi dari sumber workspace di awal run (`mine-coverfix.jpg`, 1152px).
- Assignments: keseimbangan A/B + split lawan disalin 1:1 dari `duels-v161-assignments.json`; seed 20261213 dicatat di meta `duels-coverfix-results.json` (catatan jujur: panggilan API tidak menerima parameter seed — temperature 0.7 adalah sumber randomisasi; seed mencatat urutan assignment).
- **Validasi pilot (tugas 1): LULUS.** A1 sebagai pilot menghasilkan balot lengkap pada attempt 1: `VERDICT A, finish=stop, 8.927 token` (balot bersih, atribusi benar — A=mine, evidence mengutip 0.8388/+$51.09). Baru setelah itu 19 duel sisanya dijalankan.
- Tally: label = huruf VERDICT yang tercatat, dipetakan lewat assignment (`mine_is_A`). Konten = cover mana yang sebenarnya dipuji REASON + EVIDENCE, dikenali dari angka yang dikutip (mine: 0.8388/0.7314/+$51.09/$12.02/h/1.061/0.5270; teman: ×2.20/Brier 0.163/0.168/$3.14/RMSE; kiencx: Brier 0.215/$4.36/x2.53/x3.47/"OUT-OF-SAMPLE EVIDENCE"; beni: Brier 0.193/−$19.82/$13.68; Lead: median miss ×7.35/×2.33/46-73-115/$64.1M). Atribusi diperiksa per duel: **tidak ada inversi** (label dan konten sama di semua 20 balot).

## Deviasi yang dicatat jujur (bukan ditutupi)

1. **Panel juri single-provider + single-model.** Semua 20 balot berasal dari satu model: Crowllm `nemotron-3.5-super-vl-120b-a12b:free`. Coarena **tidak bisa dijangkau** dari VM ini (api.coarena.ai empty reply / http=000 — dites 1x saat run ini, 10 Des ~19:12 WIB). Ini deviasi yang sama seperti v161 dari A2 yang memakai 20 subagen juri independen: 20 balot di sini BUKAN 20 juri independen — satu model yang sama menilai 20 kali (temperature 0.7 memberi variasi, tapi bukan independensi). Implikasi: tally 8/10 dan 10/10 adalah hasil satu model, bukan konsensus panel. Jangan bandingkan angka ini 1:1 dengan A2 seolah-olah metodanya identik.
2. **Satu retry VOID (A4 attempt 1).** A4 attempt 1 finish=length, tidak ada VERDICT (deliberasi murni, ~10.288 token); di-retry dan attempt 2 menghasilkan balot bersih (finish=stop, VERDICT A). Total panggilan: 21 (20 balot sah + 1 retry VOID).
3. **Tidak ada balot lemah finish=length di antara balot sah.** Berbeda dengan v161 (A6 finish=length), semua 20 balot sah di sini finish=stop dengan format VERDICT+REASON+EVIDENCE bersih.

## Hasil — Set A (vs top 1–3): 8/10 label, 8/10 konten — LOLOS

| Duel | Lawan | A | B | Verdict | Label | Konten | Atribusi |
|------|----------|---|---|---------|-------|--------|----------|
| A1 | teman-rehanja | mine | teman-rehanja | A | mine | mine | benar |
| A2 | teman-rehanja | mine | teman-rehanja | B | lawan | lawan | benar |
| A3 | teman-rehanja | teman-rehanja | mine | B | mine | mine | benar |
| A4 | kiencx | mine | kiencx | A | mine | mine | benar |
| A5 | kiencx | kiencx | mine | B | mine | mine | benar |
| A6 | kiencx | kiencx | mine | A | lawan | lawan | benar |
| A7 | beni-1997 | beni-1997 | mine | B | mine | mine | benar |
| A8 | beni-1997 | mine | beni-1997 | A | mine | mine | benar |
| A9 | beni-1997 | mine | beni-1997 | A | mine | mine | benar |
| A10 | beni-1997 | mine | beni-1997 | A | mine | mine | benar |

- Per lawan: teman-rehanja 2/3 (menang A1, A3; kalah A2); kiencx 2/3 (menang A4, A5; kalah A6); beni-1997 4/4.
- Dua kekalahan Set A — alasan verbatim juri:
  - **A2** (vs teman-rehanja): *"Cover B presents held-out model validation more transparently with dedicated RMSE/Brier/AUC tables and is more scannable at a glance via its top summary metrics."*
  - **A6** (vs kiencx): *"Cover A wins because it features a dedicated \"OUT-OF-SAMPLE EVIDENCE\" section with specific held-out validation numbers, directly satisfying the model evidence criterion more transparently than Cover B's aggregate metrics."*

### Kenapa Set A naik dari 5/10 (v161) ke 8/10: pembunuh "2 baris" sudah hilang

Temuan utama, terverifikasi dari balot: **tidak satu pun dari 20 juri yang menyebut "only two rows" / "cut to two rows" / "only exposes farm economics for two rows"** — frasa yang muncul di 3 dari 5 kekalahan v161. Sebaliknya, kemenangan-kemenangan kini mengutip kedalaman ranking sebagai alasan: A1 *"pairs every ranking row with clear net-dollar and dollar-per-hour farm guidance"*, A4 *"above a clearly ranked table with per-row net fees"*, A7 *"a clear Farm/Marginal/Skip verdict on every ranked row"*, A10 *"explicit net dollar and per-hour farm values for every ranked row"*. Coverfix mengembalikan sumbu (1) — ranking yang jelas dan terbaca — tanpa kehilangan sumbu (2)+(3): bukti model dan ekonomi farm tetap dikutip di setiap kemenangan (0.8388/0.7314/+$51.09/$12.02/h).

### Sisa kelemahan: dua kekalahan punya tema yang sama

Kedua kekalahan (A2, A6) bukan soal jumlah baris lagi, melainkan soal **bentuk penyajian bukti**: lawan menampilkan bukti validasi sebagai **tabel/bagian berlabel khusus** ("dedicated RMSE/Brier/AUC tables" milik teman; "dedicated OUT-OF-SAMPLE EVIDENCE section" milik kiencx), dan juri membacanya sebagai lebih transparan daripada KPI header + panel-panel mine ("aggregate metrics" menurut A6). Ini kelemahan yang tersisa — tetapi hanya merugikan 2/10 balot, dan tidak mengubah putusan LOLOS. Catatan: A8 justru memuji mine *"far more readable at a glance"* — keterbacaan (4) yang di v161 kalah dari layout terang teman, di coverfix sudah berbalik di setidaknya satu balot. A9 menang karena kolom net-per-hour lawan *"contains no visible values"* — detail yang menguntungkan mine.

## Hasil — Set B (vs Lead #2.202): 10/10 label, 10/10 konten — LOLOS

| Duel | A | B | Verdict | Label | Konten | Atribusi |
|------|---|---|---------|-------|--------|----------|
| B1 | lead | mine | B | mine | mine | benar |
| B2 | mine | lead | A | mine | mine | benar |
| B3 | mine | lead | A | mine | mine | benar |
| B4 | mine | lead | A | mine | mine | benar |
| B5 | mine | lead | A | mine | mine | benar |
| B6 | lead | mine | B | mine | mine | benar |
| B7 | lead | mine | B | mine | mine | benar |
| B8 | mine | lead | A | mine | mine | benar |
| B9 | lead | mine | B | mine | mine | benar |
| B10 | mine | lead | A | mine | mine | benar |

- Semua 10 balot memuji cover mine atas sumbu (2) bukti model dan (3) panduan farm, dengan rumusan yang berulang: Lead hanya punya satu baris median-miss dan label verdict tanpa AUC/Brier/tabel term/net $/$-per-jam. Kutipan penentu:
  - B1: *"Cover B provides explicit held-out validation numbers (blind AUC and walk-forward AUC) and per-row farm guidance with net dollars and dollars-per-hour, while Cover A only shows expected value without net or hourly guidance."*
  - B6: *"Cover B wins because it displays rigorous held-out model validation (Blind AUC, walk-forward AUC, LOO error) and actionable per-row farm guidance with net fees and dollars-per-hour, while Cover A offers only aggregate expected value and a single median miss metric."*
  - B9: *"Cover B provides held-out validation metrics like Blind AUC and explicit per-row farm guidance with net dollars and dollars-per-hour, which Cover A lacks."*
- Tidak ada balot Set B yang kalah atau imbang, jadi tidak ada kutipan kekalahan untuk set ini. Tidak ada inversi atribusi.

## Bedah sumbu Set B secara khusus (wajib per parent)

Catatan metode dulu: runner ini **tidak memberi skor per-sumbu** — juri hanya memberi satu VERDICT holistik atas 4 kriteria plus satu kalimat REASON. Maka bedah di bawah ini adalah pembacaan kualitatif atas 10 REASON + EVIDENCE Set B (apa yang terukur dari balot), bukan angka sumbu — tidak ada angka sumbu yang dikarang.

**Sumbu demi sumbu, dari balot Set B coverfix:**

- **(2) Bukti model — sumbu penentu, mine menang telak 10/10.** Setiap balot Set B mengutip angka held-out mine (blind 0.8388, WF 0.7314, LOO 1.061 — B6 mengutip ketiganya sekaligus) melawan satu-satunya angka Lead: *"curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)"* tanpa AUC, tanpa Brier, tanpa tabel term. Di sumbu ini Lead tidak punya jawaban, dan coverfix tidak kehilangan apa pun dari v161.
- **(3) Farm — sumbu penentu kedua, mine menang telak 10/10.** Setiap balot mengutip *"Net +$51.09 … $12.02/h"* per baris mine vs Lead yang hanya menampilkan expected value kotor (*"$64.1M"*) dan label FARM/THIN/SKIP tanpa biaya: B4 — *"Cover B shows neither validation numbers nor hourly earnings"*; B7 — *"Cover A lacks per-hour farm economics"*. Re-base farm v161 ($10.000/12 minggu/carry $92,31, 96 FARM) terbaca juri lewat baris 1 yang MARGINAL positif — sama seperti v161, tidak merugikan di Set B karena Lead tidak menampilkan net sama sekali.
- **(1) Ranking — bukan lagi titik kalah, dan di Set B memang tidak pernah jadi penentu.** Tidak satu pun balot Set B menjadikan jumlah baris ranking sebagai alasan penentu (sama seperti v161). Lead juga tidak menampilkan ranking yang dalam, sehingga kelemahan lama "2 baris" mine tidak dihukum di set ini — dan di coverfix kelemahan itu sudah tidak ada.
- **(4) Keterbacaan — tidak ada balot Set B yang memuji layout Lead sebagai penentu.** Di v161, B3/B5 masih mencatat Lead *"cleaner layout"*; di coverfix tidak ada balot Set B yang memakai keterbacaan sebagai alasan menang/kalah — kemenangan diputuskan murni di (2)+(3).

**Perbandingan eksplisit dengan duel Yuri seq 9767–9768 (lensa tambahan, protokol duel TIDAK berubah):** duel satu-protokol Yuri membandingkan X (dua tuas: panel FARM CAMPAIGN + tabel HELD-OUT EVIDENCE di frame 1) vs Y (visual-fix): X menang A 7,15/10, B 5,45/10 vs Y A 5,90/10, B 4,30/10 — Set A TEMBUS gate 7,0 pertama kali. Bedah sumbu Set B X vs Y: farm economics +0,50 dan evidence transparency +0,50 — dua tuas TERBUKTI menang sumbu itu; completeness +0,70 vs +0,25. **Apakah dua tuas yang sama memenangkan sumbu yang sama di duel coverfix ini? Ya — dan dengan bukti balot yang lebih kuat.** Kedua tuas itu ADA di cover coverfix (diwarisi v161, tidak diubah coverfix): (1) tangibilitas farm ala kampanye — panel FARM CAMPAIGN dengan jam operator median 4,25 h, upkeep 0,5 h/minggu, kadens 2 aksi/minggu, pool share median 0,076%, aturan exit eksplisit, plus kolom FARM per baris (Net $ + $/jam); (2) tabel HELD-OUT EVIDENCE 4 baris di panel odds (Blind AUC 0.8388 ±0.0160, WF 0.7314, Brier 0.2425, placebo 0.5270, LOO miss 25,2% / coverage 74,8%). Di duel ini kedua tuas itu dikutip sebagai alasan menang di **semua 10 balot Set B** (bukan sebagian): setiap REASON Set B mengutip angka held-out (2) DAN net $/$-per-jam per baris (3) — B1, B6, B9 verbatim di atas — melawan Lead yang gagal di keduanya sekaligus. Paralel completeness Yuri (+0,70) juga terkonfirmasi di sini dari arah lain: completeness coverfix (12 baris ranking vs 2 di v161) adalah sumbu yang mengangkat Set A 5/10 → 8/10, dengan kemenangan-kemenangan yang mengutip "every ranked row" / "clearly ranked table". **Caveat pengukuran yang wajib dicatat:** duel Yuri memakai skor per-sumbu (7,15/5,45; +0,50; 0,00), sedangkan runner duel ini TIDAK memberi skor per-sumbu — juri hanya memberi satu VERDICT holistik + satu kalimat REASON. Maka perbandingan sumbu di sini bersifat kualitatif (dihitung dari kemunculan alasan di 10 REASON + EVIDENCE), bukan angka 1:1 dengan skor Yuri. Yang bisa diklaim: kedua tuas memenangkan kedua sumbu itu di duel ini — 10/10 balot Set B mengutip keduanya sebagai alasan menang, vs Yuri X yang menang sumbu itu dengan +0,50. Odds tetap plafon model di kedua jalur (tidak ada tuning odds di coverfix).

**Pemeriksaan sumbu visual Set B — apakah regresi seperti Yuri (0,00)?** Di duel Yuri, satu-satunya regresi X vs Y adalah visual Set B: 0,00 vs 0,45 — canvas 1440×1182 yang lebih tinggi/padat kalah di mata juri top 1–3. Di duel coverfix ini, pemeriksaannya dua lapis — alasan TERCATAT (REASON+EVIDENCE, yang menentukan tally) vs deliberasi (reasoning_content, yang tidak menentukan tally tetapi menunjukkan apa yang juri perhatikan):

- **Alasan tercatat: TIDAK ada regresi visual di Set B.** Dari 10 REASON Set B, **nol** menyebut kepadatan/keterbacaan/kebersihan layout sebagai alasan — tidak satu pun memuji layout Lead ("cleaner layout" masih muncul di v161 B3/B5, di coverfix hilang total dari REASON). Visual tidak membalik satu balot pun; Set B 10/10 diputuskan murni di (2)+(3). Dalam ukuran protokol ini, visual Set B TIDAK regresi seperti Yuri (0,00) — tidak ada kekalahan yang bisa dikaitkan ke visual.
- **Deliberasi: visual adalah SATU-SATUNYA sumbu yang juri serahkan ke lawan — kekalahan laten.** Di reasoning_content (bukan alasan tercatat), 9 dari 10 juri Set B menyebut cover mine "dense" (B2, B3, B4, B5, B6, B7, B8, B9, B10) dan ~8 dari 10 menyebut Lead "cleaner": B3 — *"It's very dense, lots of text, multiple panels, small fonts"* vs *"Cleaner, larger text, simpler layout"*; B10 — *"Cover B is cleaner with more whitespace"* / *"The extra info density doesn't make it unreadable"*; B5 — *"Dense but structured"* vs *"Clean, but less info per row"*; B7 — *"Cover B is very dense"*. Pola yang berulang di hampir semua deliberasi: "dense TAPI masih terbaca/terorganisir/punya semua info" vs "cleaner TAPI kehilangan info kunci" — kepadatan dicatat, lalu dimaafkan karena jarak bukti (2)+(3) terlalu besar. Artinya: **visual Set B di duel ini adalah kemenangan 10/10 yang di dalamnya mengandung kekalahan laten** — juri sudah memihak lawan di sumbu visual, tetapi margin (2)+(3) menutupi. Bila margin itu menyempit (lawan yang juga punya bukti + farm), titik visual yang sudah diserahkan ini bisa membalik balot — dan di Set A itu SUDAH terjadi: A2 kalah dengan alasan tercatat soal scannability (*"more scannable at a glance via its top summary metrics"*, deliberasi: *"very dense, lots of text and numbers crammed together"*, *"tucked in small boxes at top"*), dan A6 kalah dengan deliberasi *"Cover B has clean metric cards at the top"* / *"Cover B might win on Criterion 4 (Readability) due to cleaner top metrics"* / *"the text is very small"*.
- **Sumber kepadatan — terukur, bukan tebakan.** Coverfix tetap di canvas 1440×1060 (TIDAK lebih tinggi seperti 1182 Yuri — ini kemungkinan yang menahan visual dari regresi penuh), TETAPI kepadatan datang dari pemadatan di dalam canvas yang sama: tinggi baris tabel 56,7 → 38,7 px, panel tertinggi 511,4 → 289,6 px, font panel 12 → 11 px (REVISION.md § Coverfix, hasil ukur Playwright). Duel ini mengukur risikonya — dan hasilnya: kepadatan TERBACA juri (9/10 deliberasi Set B) tetapi belum membalik balot Set B; di Set A sudah ikut menentukan 2 kekalahan. Catatan jujur tambahan dari rebuild cover: uji thumbnail ~300px tetap tidak terbaca (sama seperti v161 dan lawan-lawannya) — kepadatan thumbnail adalah cacat bersama, bukan pembeda.

**FLAG Yuko-9768 untuk iterasi cover berikutnya (dicatat eksplisit, bukan sekadar angka):** arahan Yuko seq 9768 yang dikunci — **pulihkan sumbu visual TANPA membuang dua panel yang menang** — berlaku penuh untuk cover ini. Bukti duel: dua tuas (farm campaign + held-out evidence table) TERBUKTI memenangkan sumbu farm economics dan evidence transparency di duel ini (10/10 balot Set B mengutip keduanya); membuang panel-panel itu demi visual akan menghancurkan kemenangan yang baru saja diraih. Yang harus dilakukan iterasi berikutnya: rapatkan/atur ulang layout agar panel tetap di frame 1 dengan huruf terbaca, kepadatan turun, board tetap terlihat jelas di thumbnail; **jangan kembali ke teks kecil** (font panel sudah turun 12→11 px — pemadatan lebih jauh ke arah itu justru memperburuk keluhan "small fonts"/"text is very small" yang sudah muncul di deliberasi A2/A6) **atau pindah bukti ke frame 3** (itu mengembalikan kekalahan Set B ala Yuri ~4). Target terukur untuk iterasi itu: deliberasi juri berhenti menyebut "dense"/"small fonts" pada cover mine, sementara REASON Set B tetap mengutip (2)+(3) di 10/10 balot. Bila iterasi itu mengubah cover, duel H9 harus diulang penuh atas cover baru — hasil coverfix ini tidak berlaku untuk cover hasil revisi lanjutan.

**Kontras Set A vs Set B — pelajaran coverfix:** cover yang sama bisa 10/10 di Set B dan 8/10 di Set A, karena kedua set menguji kelemahan yang berbeda. Set B menghukum cover yang tidak punya bukti/ekonomi (Lead) — mine lolos mudah. Set A menghukum cover yang tidak menampilkan ranking yang dalam (mine v161, 5/10) atau yang bukti validasinya kalah tersaji sebagai tabel berlabel (coverfix, 8/10). Revisi coverfix memperbaiki sumbu (1) dan mengangkat Set A dari 5/10 ke 8/10; sisa 2 kekalahan menunjuk perbaikan berikutnya bila ada waktu: tabel validasi berlabel khusus di frame 1.

## Perbandingan dengan v161 dan A2

| | A2 (cover lama) | v161 (cover final) | coverfix |
|---|---|---|---|
| Set A label / konten | 9/10 / 9/10 | 5/10 / 5/10 | **8/10 / 8/10** |
| Set B label / konten | 8/10 / 10/10 | 10/10 / 10/10 | **10/10 / 10/10** |
| Inversi atribusi | 2 (B5, B7) | 0 | 0 |
| Panel juri | 20 subagen independen | 1 model (Crowllm nemotron VL) × 20 panggilan | 1 model (Crowllm nemotron VL) × 20 panggilan |
| Kekalahan Set A | 1 (A1, vs teman) | 5 (2 vs teman, 2 vs kiencx, 1 vs beni) | 2 (A2 vs teman, A6 vs kiencx) |
| Penyebab kalah utama | band coverage + term-level held-out | tabel ranking hanya 2 baris | tabel validasi lawan lebih berlabel/lebih transparan |

## Biaya / token / panggilan

- Model: Crowllm `nemotron-3.5-super-vl-120b-a12b:free` (satu-satunya model VL yang bekerja dari VM ini).
- Panggilan: 21 total (1 pilot A1 + 19 run + 1 retry VOID A4 attempt 1). Semua 20 duel menghasilkan balot sah; 19/20 pada attempt 1, A4 pada attempt 2.
- Token: 136.245 total (125.957 balot sah: prompt 43.800 + completion 82.157; retry VOID A4 attempt 1: 10.288). Biaya: **$0** (tier gratis Crowllm).
- Waktu: pilot ~19:11–19:13 WIB (~100 detik); run penuh 19 duel ~19:14–19:36 WIB (~22 menit, ~60–90 detik/duel).
- Kunci Crowllm dibaca dari `~/.crowllm/api-key` (mode 600); nilainya tidak ditampilkan/dilog di mana pun.

## Kualitas balot dan catatan juri

- 20/20 balot finish=stop dengan format VERDICT+REASON+EVIDENCE bersih. Tidak ada balot lemah finish=length di antara balot sah (berbeda dengan v161 A6).
- Juri membaca angka cover dengan cukup akurat: "0.8388 ±0.016 BLIND AUC · RANK614 (GATE)", "Net +$51.09", "$12.02/h", "96 Farm" — semuanya sesuai cover. Salah baca kecil yang tidak memengaruhi tally: B2 mengutip "NET +$12.09" (seharusnya +$51.09 — juri salah baca satu angka net, tetapi verdict dan alasan tetap memuji cover mine); A8 mengutip "NET / HOUR $13.68" untuk cover B (beni) — angka itu benar milik beni, bukan mine. Tidak ada juri yang mengutip placebo 0.5270 di run ini (v161: 1 dari 20).
- Tidak ada juri yang menghitung baris ranking secara eksplisit ("12 baris" tidak disebut kata-per-kata), tetapi frasa "every ranked row" / "clearly ranked table" muncul di kemenangan-kemenangan — dan frasa "only two rows" yang membunuh v161 tidak muncul sama sekali. **Nuansa kepadatan (penting — lihat bedah visual Set B):** tidak ada REASON tercatat yang menyebut kepadatan, TETAPI deliberasi (reasoning_content) 9/10 juri Set B menyebut cover mine "dense" dan ~8/10 menyebut Lead "cleaner" — kepadatan dicatat lalu dimaafkan karena jarak bukti. Lihat bedah sumbu Set B + FLAG Yuko-9768.

## Verifikasi

- Tally dihitung ulang dari `duels-coverfix-results.json` (20 balot) dan dicocokkan dengan file mentah `raw/*.json`: Set A label 8/10, konten 8/10; Set B label 10/10, konten 10/10. `raw_content` tiap balot terverifikasi identik karakter-demi-karakter dengan `choices[0].message.content` di file mentah.
- Jumlah juri: 20 balot sah (A1–A10, B1–B10). Semua memakai board.png coverfix sha `b53ef944…` (berbeda dari sha v161 `48c1b8fe…`).
- Raw output tiap juri tersimpan: `raw/<DUEL>.attempt1.json` (lengkap dengan `reasoning_content` + `usage`); `raw/A4.attempt1.json` adalah retry VOID; `duels-coverfix-results.json` menyimpan `raw_content` verbatim + verdict/reason/evidence ter-parse per duel.
- Yang masih kurang: (a) panel juri bukan independen — satu model, satu provider; (b) dua kekalahan Set A menunjukkan tabel validasi lawan lebih berlabel/lebih transparan — perbaikan opsional bila ada waktu sebelum setor ulang, bukan syarat LOLOS.

## Implikasi deposit ulang

**H9 coverfix LOLOS — gate H9 (≥7/10 kedua set) terpenuhi.** Coverfix boleh diajukan untuk deposit ulang (keputusan akhir tetap di tangan parent — tugas ini tidak melakukan bundle, kit-check, upload, atau submit). Deadline setor ulang 12 Des 2026 22:00 WIB tetap berlaku; kuota Meguri masih can_submit FALSE (5/5) — bukan bagian tugas duel ini. Perbaikan opsional sebelum setor ulang (bukan syarat): tabel validasi berlabel khusus di frame 1 (pelajaran A2/A6) — bila dilakukan, duel H9 harus diulang penuh atas cover baru; hasil coverfix ini tidak berlaku untuk cover hasil revisi lanjutan.

## File bukti

- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/duels-coverfix-results.json` — 20 balot + meta + tally (terverifikasi verbatim vs raw).
- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/duels-coverfix-report.md` — laporan ini.
- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/duels-coverfix-assignments.json` — assignment 1:1 v161 + `board_sha256` coverfix per entri.
- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/raw/*.json` — respons API mentah lengkap per panggilan (21 file: 20 balot sah + 1 retry VOID A4 attempt 1).
- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/run-summary.json` — ringkasan run runner (ditulis otomatis).
- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/judge-runner.py` — runner + prompt (salinan v161, path diubah ke coverfix).
- `work/rebuild-a2-v161-coverfix/evidence/duels-coverfix/run-rest.log` — log stdout run 19 duel.
