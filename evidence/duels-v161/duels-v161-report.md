# H9 — Blind pairwise duels atas cover FINAL v161 (Token Radar v6, 10 Des 2026, ~18:16–18:39 WIB)

## Putusan jujur

- **H9 v161 TIDAK LOLOS.** Set A **5/10 label / 5/10 konten — TIDAK LOLOS** (gate ≥7/10). Set B **10/10 label / 10/10 konten — LOLOS**.
- H9 mensyaratkan KEDUA set ≥7/10. Satu set gagal = gate gagal. Tidak ada cherry-pick: angka di bawah ini adalah tally penuh 20 balot sah.
- Perbandingan dengan A2 (cover lama): Set A jatuh 9/10 → 5/10; Set B naik 8/10 label → 10/10 (konten tetap 10/10).

## Cover yang dinilai (FINAL — bukan cover pilot)

- `work/rebuild-a2-v161/screenshots/board.png`, **sha256 `48c1b8fedaf028435bd8126670c36e41acfb451f14df49f94469ecf2ac8aa5cc`**, 358.146 B, 1440×1060.
- Sha ini **BERBEDA** dari sha cover pilot yang VOID (`06dc06c2d81a7877b19312da75748e1ea5e5603365bd68ee233459520dd57ba2`). Semua 20 duel memakai board.png final ini (sha dicatat di tiap entri `duels-v161-assignments.json` sebagai `board_sha256`; lawan/split/pola tidak diubah).
- Isi cover final yang terbaca juri: KPI `0.8388 ±0.016 BLIND AUC · RANK614 (GATE)`, `0.7314 pooled WALK-FORWARD AUC`, `1.061 VALUE LOO MED-LOG-ERR`, `96 FARM · 42 MARGINAL · 60 SKIP`, placebo `0.5270 · rejected`, baris 1 Bittensor dTAO `Net +$51.09 MARGINAL $12.02/h`, baris 2 USDD `Net -$56.72 SKIP`.

## Protokol (replikasi 1:1 A2, kecuali panel juri — lihat Deviasi)

- Set A (vs top 1–3): #1 teman-rehanja, #2 kiencx, #3 beni-1997; split 3/3/4; gambar lawan sama seperti A2 (`work/duels/{teman-rehanja,kiencx,beni-1997}-0.webp`).
- Set B (vs Lead #2.202): gambar repo Lead `work/duels/lead-repo-1-board.jpg`; 10 duel.
- Kriteria juri (sama seperti A2): (1) ranking yang jelas dan terbaca, (2) bukti model yang jujur di cover (angka validasi held-out, bukan klaim), (3) panduan farm (apa yang di-farm, net $ dan $/jam per baris), (4) keterbacaan sekilas.
- Runner: `evidence/duels-v161/judge-runner.py` — prompt verdict-first ("reply MUST begin with the VERDICT line"), max_tokens 8000, temperature 0.7, kriteria terima = VERDICT + EVIDENCE + baris Cover A dan Cover B ada. JPEG juri diregenerasi dari sumber workspace di awal run.
- **Validasi pilot (tugas 1): LULUS.** 1 duel A1 dengan runner yang diperbaiki menghasilkan balot lengkap pada attempt 1: `VERDICT B, finish=stop, 5.613 token` (sebelumnya 5 panggilan pilot semua VOID karena finish=length tanpa VERDICT). Perbaikan verdict-first + max_tokens 8000 bekerja — tidak ada perbaikan runner lanjutan yang diperlukan.
- Tally: label = huruf VERDICT yang tercatat, dipetakan lewat assignment (`mine_is_A`). Konten = cover mana yang sebenarnya dipuji REASON + EVIDENCE, dikenali dari angka yang dikutip (mine: 0.8388/0.7314/+$51.09/$12.02/h/96-42-60; teman: 15 of 198/$3.14/RMSE; kiencx: 14 of 198/Brier 0.215/$4.36; beni: 10 of 198/Brier 0.193/−$19.82; Lead: median miss ×7.35/×2.33/46-73-115/$64.1M). Atribusi diperiksa per duel: **tidak ada inversi** pada run ini (berbeda dengan A2 B5/B7).

## Deviasi yang dicatat jujur (bukan ditutupi)

1. **Panel juri single-provider + single-model.** Semua 20 balot berasal dari satu model: Crowllm `nemotron-3.5-super-vl-120b-a12b:free`. Coarena **tidak bisa dijangkau** dari VM ini (api.coarena.ai empty reply / http=000 — dites 2x saat pilot dan dites ulang 10 Des ~18:39 WIB selama run ini, tetap 000). Ini deviasi dari A2 yang memakai 20 subagen juri independen: 20 balot di sini BUKAN 20 juri independen — satu model yang sama menilai 20 kali (temperature 0.7 memberi variasi, tapi bukan independensi). Implikasi: tally 5/10 dan 10/10 adalah hasil satu model, bukan konsensus panel. Jangan bandingkan angka ini 1:1 dengan A2 seolah-olah metodanya identik.
2. **Balot A6 lemah (tetap dihitung, tapi di-flag).** A6 finish=length; `content` terpotong pada cap 1200 karakter provider dan berisi deliberasi yang terpotong — di dalamnya ada satu blok VERDICT+REASON+EVIDENCE lengkap yang konsisten (alasan memuji A/kiencx, evidence A mengutip angka kiencx, evidence B mengutip angka mine). Dihitung sah per kriteria terima runner, tetapi ini balot paling tidak bersih dari 20. Tanpa A6 pun Set A tetap 5/10 → 4/9 bila A6 dibuang; kesimpulan TIDAK LOLOS tidak berubah.
3. **Satu retry VOID (A5 attempt 1).** A5 attempt 1 finish=length, tidak ada VERDICT (content 1200 karakter deliberasi murni); di-retry dan attempt 2 menghasilkan balot bersih (finish=stop). Total panggilan: 21 (20 balot sah + 1 retry VOID).
4. **File pilot di `raw/`.** `raw/A1.attempt2.json` dan `raw/A1.attempt3.json` adalah sisa PILOT (prompt lama, max_tokens 4000, cover lama) — VOID, bukan bagian run ini. Balot A1 yang sah adalah `raw/A1.attempt1.json` (ditulis ulang saat validasi ~18:16 WIB atas cover final).
5. **Provider memotong `content` di 1200 karakter** bila model masih berdeliberasi (terlihat pada A5 attempt 1, A6, dan A1 attempt 2/3 pilot). `reasoning_content` lengkap (7 ribu–27 ribu karakter per panggilan) tersimpan di file mentah `raw/*.json`; `duels-v161-results.json` menyimpan `content` verbatim tiap balot sah.

## Hasil — Set A (vs top 1–3): 5/10 label, 5/10 konten — TIDAK LOLOS

| Duel | Lawan | A | B | Verdict | Label | Konten | Atribusi |
|------|----------|---|---|---------|-------|--------|----------|
| A1 | teman-rehanja | mine | teman-rehanja | B | lawan | lawan | benar |
| A2 | teman-rehanja | mine | teman-rehanja | A | mine | mine | benar |
| A3 | teman-rehanja | teman-rehanja | mine | A | lawan | lawan | benar |
| A4 | kiencx | mine | kiencx | A | mine | mine | benar |
| A5 | kiencx | kiencx | mine | A | lawan | lawan | benar |
| A6 | kiencx | kiencx | mine | A | lawan | lawan | benar |
| A7 | beni-1997 | beni-1997 | mine | A | lawan | lawan | benar |
| A8 | beni-1997 | mine | beni-1997 | A | mine | mine | benar |
| A9 | beni-1997 | mine | beni-1997 | A | mine | mine | benar |
| A10 | beni-1997 | mine | beni-1997 | A | mine | mine | benar |

- Per lawan: teman-rehanja 1/3 (hanya A2); kiencx 1/3 (hanya A4); beni-1997 3/4 (A8, A9, A10; kalah A7).
- Lima kekalahan Set A — alasan verbatim juri (wajib per seq 9752–9754):
  - **A1** (vs teman-rehanja): *"Cover B uses a clean light layout with an explicit per-row Net/hour farm column and a dedicated held-out RMSE validation table, making it more readable at a glance than Cover A's dense dark interface."*
  - **A3** (vs teman-rehanja): *"Cover A wins because it shows more ranked rows, visible held-out validation tables, and explicit per-row net dollars plus dollars-per-hour farm guidance."*
  - **A5** (vs kiencx): *"Cover A shows a full ranked table with explicit per-row net fees and dollars-per-hour plus granular held-out validation, while Cover B displays only two rows and less actionable farm detail."*
  - **A6** (vs kiencx): *"Cover A shows a readable multi-row ranking with per-row net fees and $/hour farm guidance alongside held-out validation metrics, while Cover B's ranking table is cut to two rows despite richer validation panels."*
  - **A7** (vs beni-1997): *"Cover A wins because it shows a clear top ranking, provides farm guidance with net $ and $/hour per row across 11 visible entries, and offers better at-a-glance readability via large metric cards, while Cover B only exposes farm economics for two rows despite stronger held-out validation text."*

### Kenapa Set A jatuh dari 9/10 (A2) ke 5/10 (v161): tabel ranking hanya 2 baris

Temuan utama, terverifikasi langsung pada gambar (bukan hanya kata juri): **cover final v161 hanya menampilkan 2 baris ranking** — baris 1 Bittensor dTAO dan baris 2 USDD (terpotong di tepi bawah 1060px). Panel-panel baru (FARM PANEL, BOARD READING, VALUE MODEL, TOKEN ODDS, RANGE HONESTY, baris Ledger/Integrity, filter, rumus net, kalimat Reading) mendorong tabel ke bawah hingga hanya 2 baris yang muat. Tiga dari lima kekalahan (A5, A6, A7) menyebut ini secara eksplisit sebagai alasan penentu — tiga juri independen (satu model, tiga panggilan) dengan kata-kata berbeda: *"only two rows"*, *"cut to two rows"*, *"only exposes farm economics for two rows"*. Dua kekalahan lain (A1, A3) menyerang sumbu yang sama dari arah berbeda: *"more ranked rows"* (teman) dan *"dense dark interface"* vs layout terang teman.

Ini membalik keunggulan A2: pada A2, juri memuji "scannable ranking" dan baris FARM positif di puncak; pada v161, kriteria (1) — ranking yang jelas dan terbaca — justru menjadi titik kalah, karena lawan menampilkan 11–13 baris sementara mine 2 baris. Bukti model mine (0.8388/0.7314/placebo 0.5270) tetap diakui juri yang kalah sekalipun — A7 menulis *"despite stronger held-out validation text"* dan A6 *"despite richer validation panels"* — tetapi tidak cukup menutup defisit ranking di mata juri top-3. Kemenangan yang tersisa (A2, A4, A8, A9, A10) datang dari sumbu (2)+(3): angka blind/WF + net $/jam per baris, dan vs beni-1997 karena baris puncak lawan semuanya SKIP dengan net negatif (−$19.82) — sama seperti pola A2.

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
  - B1: *"Cover B provides explicit held-out validation metrics (walk-forward AUC, LOO log-error) and per-row farm guidance with net dollars and dollars-per-hour, while Cover A lacks hourly rates and shows only aggregate validation."*
  - B3: *"Cover A provides explicit held-out validation metrics such as blind and walk-forward AUC along with per-row hourly farm earnings, whereas Cover B's visible table omits per-hour guidance despite a cleaner layout."*
  - B9: *"Cover B shows detailed held-out validation metrics and explicit per-row net dollar and hourly farm earnings, while Cover A only presents gross expected value without fees or hourly rates."*
- Tidak ada balot Set B yang kalah atau imbang, jadi tidak ada kutipan kekalahan untuk set ini. Tidak ada inversi atribusi (berbeda dengan A2 B5/B7 yang labelnya kalah tapi kontennya menang — di sini label dan konten 10/10 sama).

## Bedah sumbu Set B secara khusus (wajib per seq 9752–9754)

Catatan metode dulu: runner ini **tidak memberi skor per-sumbu** — juri hanya memberi satu VERDICT holistik atas 4 kriteria plus satu kalimat REASON. Maka bedah di bawah ini adalah pembacaan kualitatif atas 10 REASON + EVIDENCE Set B (apa yang terukur dari balot), bukan angka sumbu — tidak ada angka sumbu yang dikarang.

**Sumbu demi sumbu, dari balot Set B v161:**

- **(2) Bukti model (transparency / odds-held-out) — sumbu penentu, mine menang telak 10/10.** Setiap balot Set B mengutip angka held-out mine (blind 0.8388, WF 0.7314, LOO 1.061, band coverage 74.8%, placebo 0.5270) melawan satu-satunya angka Lead: *"curve graded blind: median miss ×7.35 (size split), ×2.33 (leave-one-out)"* tanpa AUC, tanpa Brier, tanpa tabel term. B6 merangkumnya paling lengkap: *"Cover B provides held-out validation numbers (walk-forward AUC, LOO error, odds AUC, value-band coverage) … while Cover A only shows expected value and a blind median miss."* Di sumbu ini Lead tidak punya jawaban, dan v161 tidak kehilangan apa pun dari A2.
- **(3) Farm (guidance / tangibilitas) — sumbu penentu kedua, mine menang telak 10/10.** Setiap balot mengutip *"Net +$51.09 … $12.02/hour"* per baris mine vs Lead yang hanya menampilkan expected value kotor (*"$64.1M"*) dan label FARM/THIN/SKIP tanpa biaya: B9 — *"only presents gross expected value without fees or hourly rates"*. Re-base farm v161 ($10.000/12 minggu/carry $92,31, 96 FARM) terbaca juri lewat baris 1 yang MARGINAL positif — berbeda dengan A2 yang baris 1-nya FARM; di Set B ini tidak merugikan karena Lead tidak menampilkan net sama sekali.
- **(4) Keterbacaan (visual) — sumbu ini KALAH, tapi tidak membalik balot.** B3 dan B5 mencatat Lead *"cleaner layout"*; B1 menyebut Lead hanya kalah karena *"aggregate validation"*. Juri-juri Set B mengakui cover mine lebih padat/gelap, tetapi defisit keterbacaan tidak cukup membalik kemenangan di sumbu (2)+(3) karena jarak bukti Lead terlalu jauh.
- **(1) Ranking — imbang, bukan penentu di Set B.** Tidak satu pun balot Set B menjadikan jumlah baris ranking sebagai alasan penentu (berbeda tajam dengan Set A). Lead juga tidak menampilkan ranking yang dalam, sehingga kelemahan "2 baris" mine tidak dihukum di set ini.

**Kenapa Set B mentok ~4 di lane Yuri, dan apa yang membedakan entry yang lolos di sumbu itu:** dari data duel ini, Set B bukan menguji ranking — Set B menguji **jarak bukti**: menang bila cover menampilkan (a) angka held-out yang eksplisit dan bernama (blind AUC + WF AUC + LOO/Brier + tabel term) DAN (b) ekonomi farm per baris (net $ + $/jam setelah fee/carry) — keduanya sekaligus, karena Lead gagal di keduanya sekaligus. Entry yang lolos di Set B adalah entry yang membuat kedua kegagalan Lead itu terlihat dalam satu pandangan; entry yang mentok ~4 adalah entry yang hanya memperbaiki satu sisi (misalnya menambah angka validasi tetapi tetap tanpa net $/jam per baris, atau sebaliknya), sehingga juri masih bisa berdalih pada sumbu yang tersisa — apalagi bila keterbacaan ikut kalah, karena juri Set B sudah mencatat *"cleaner layout"* Lead sebagai satu-satunya pujian untuk Lead. Untuk lane Yuri: laporan terakhir yang tercatat menyebut duel H9 Dusk masih di bawah gate (terakhir dilaporkan 6,20/3,95) — arah perbaikannya konsisten dengan temuan ini: hibrida cover bersih + range digambar kembali + panel bukti + farm tangibel, yaitu menutup (2) dan (3) bersamaan sambil menjaga (4), bukan tuning lambda/odds lagi. Runner ini tidak mengukur skor sumbu Yuri, jadi perbandingan ini bersifat kualitatif dan tidak mengklaim angka sumbu Yuri.

**Kontras Set A vs Set B — pelajaran v161:** cover yang sama bisa 10/10 di Set B dan 5/10 di Set A, karena kedua set menguji kelemahan yang berbeda. Set B menghukum cover yang tidak punya bukti/ekonomi (Lead) — mine lolos mudah. Set A menghukum cover yang tidak menampilkan ranking yang dalam (mine v161) — mine kalah meski buktinya lebih kuat. Revisi yang hanya memperkuat (2)+(3) tidak akan memperbaiki Set A; yang dibutuhkan Set A adalah mengembalikan kedalaman ranking yang terlihat (lebih banyak baris dalam frame) tanpa mengorbankan panel bukti.

## Perbandingan dengan A2

| | A2 (cover lama) | v161 (cover final) |
|---|---|---|
| Set A label / konten | 9/10 / 9/10 | **5/10 / 5/10** |
| Set B label / konten | 8/10 / 10/10 | **10/10 / 10/10** |
| Inversi atribusi | 2 (B5, B7) | 0 |
| Panel juri | 20 subagen independen | 1 model (Crowllm nemotron VL) × 20 panggilan |
| Kekalahan Set A | 1 (A1, vs teman: band coverage + term-level held-out) | 5 (2 vs teman, 2 vs kiencx, 1 vs beni) |
| Penyebab kalah utama | — | tabel ranking hanya 2 baris; layout gelap/padat |

## Biaya / token / panggilan

- Model: Crowllm `nemotron-3.5-super-vl-120b-a12b:free` (satu-satunya model VL yang bekerja dari VM ini).
- Panggilan: 21 total (1 validasi A1 + 19 run + 1 retry VOID A5 attempt 1). Semua 20 duel menghasilkan balot sah; 19/20 pada attempt 1, A5 pada attempt 2.
- Token: 147.280 total (136.992 balot sah: prompt 43.800 + completion 93.192; retry VOID A5 attempt 1: 10.288). Biaya: **$0** (tier gratis Crowllm).
- Waktu: validasi ~35 detik; run penuh 19 duel ~22 menit (~60–90 detik/duel, sesuai estimasi).
- Kunci Crowllm dibaca dari `~/.crowllm/api-key` (mode 600); nilainya tidak ditampilkan/dilog di mana pun.

## Kualitas balot dan catatan juri

- 19/20 balot finish=stop dengan format VERDICT+REASON+EVIDENCE bersih. Satu-satunya pengecualian: A6 (finish=length, deliberasi terpotong berisi blok verdict lengkap — dihitung, di-flag di `duels-v161-results.json`).
- Juri membaca angka cover dengan cukup akurat: "1.105 baseline" (baris Size curve only di tabel VALUE MODEL), "96 Farm now - 42 Marginal - 60 Skip", placebo 0.5270 — semuanya sesuai cover. Salah baca kecil yang tidak memengaruhi tally: "RANK241"/"RANK14" (seharusnya RANK614), "RANK 0.7314" (B7), "Briber 0.193" (A8, seharusnya Brier) — artefak baca VL pada thumbnail 1152px.
- Juri A9 satu-satunya yang mengutip placebo: *"Placebo AUC 0.5270 rejected"* — bukti disclosure placebo terbaca, tetapi hanya 1 dari 20 juri yang menganggapnya penting.

## Verifikasi

- Tally dihitung ulang dari `duels-v161-results.json` (20 balot) dan dicocokkan dengan file mentah `raw/*.json`: Set A label 5/10, konten 5/10; Set B label 10/10, konten 10/10. `raw_content` tiap balot terverifikasi identik karakter-demi-karakter dengan `choices[0].message.content` di file mentah (termasuk perbaikan apostrof kurva B3 dan deliberasi A6 yang terpotong).
- Jumlah juri: 20 balot sah (A1–A10, B1–B10). Kedua set memakai board.png FINAL sha `48c1b8fe…` (berbeda dari sha pilot `06dc06c2…`).
- Raw output tiap juri tersimpan: `raw/<DUEL>.attempt1.json` (lengkap dengan `reasoning_content` + `usage`); `duels-v161-results.json` menyimpan `raw_content` verbatim + verdict/reason/evidence ter-parse per duel.
- Yang masih kurang: (a) panel juri bukan independen — satu model, satu provider; (b) A6 balot lemah (di-flag); (c) Set A gagal gate, jadi H9 v161 TIDAK LOLOS dan paket belum bisa dideposit ulang atas dasar duel ini tanpa revisi cover.

## Implikasi deposit ulang

**JANGAN deposit ulang atas dasar H9 ini.** Gate H9 (≥7/10 kedua set) tidak terpenuhi karena Set A 5/10. Revisi cover yang dibutuhkan sebelum duel ulang: kembalikan kedalaman ranking yang terlihat di frame pertama (lawan menampilkan 11–13 baris; mine 2 baris) — misalnya padatkan/pendekkan panel atas atau perpanjang frame agar tabel menampilkan lebih banyak baris — sambil mempertahankan panel bukti (2) dan ekonomi farm (3) yang membuat Set B 10/10. Setelah revisi cover, duel H9 harus diulang penuh (20 duel) atas cover baru; hasil v161 ini tidak berlaku untuk cover hasil revisi. Deadline setor ulang 12 Des 2026 22:00 WIB tetap berlaku; kuota Meguri masih can_submit FALSE (5/5) — bukan bagian tugas duel ini.

## File bukti

- `work/rebuild-a2-v161/evidence/duels-v161/duels-v161-results.json` — 20 balot + meta + tally (terverifikasi verbatim vs raw).
- `work/rebuild-a2-v161/evidence/duels-v161/duels-v161-report.md` — laporan ini.
- `work/rebuild-a2-v161/evidence/duels-v161/duels-v161-assignments.json` — assignment 1:1 A2 + `board_sha256` final per entri.
- `work/rebuild-a2-v161/evidence/duels-v161/raw/*.json` — respons API mentah lengkap per panggilan (21 file: 20 balot sah + 1 retry VOID A5 attempt 1; A1 attempt 2/3 adalah sisa pilot VOID).
- `work/rebuild-a2-v161/evidence/duels-v161/run-summary.json` — ringkasan run runner (ditulis otomatis).
- `work/rebuild-a2-v161/evidence/duels-v161/judge-runner.py` — runner + prompt (tidak diubah selama run ini; validasi lulus attempt 1).
- `work/rebuild-a2-v161/evidence/duels-v161/HOLD-note.md` — catatan HOLD + temuan pilot (tetap sebagai arsip; hasil pilot VOID tidak dipakai).
