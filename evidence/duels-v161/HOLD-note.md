# H9 duels v161 — HOLD note (koordinator, Lead seq 9729, 10 Des 2026 ~17:36 WIB)

## Status: DITAHAN — judging dihentikan, menunggu go-ahead cover final

Cover v161 sedang diubah lagi oleh subagen dashboard 1d (range P25–P75 kembali
digambar di frame 1 + rank p10–p90 + panel farm dipadatkan). Duel HANYA atas
cover final (board.png hasil render ulang). Semua yang di bawah ini TIDAK
dipakai dan duel akan diulang penuh atas cover final.

## Panggilan juri yang sudah jalan (atas cover LAMA — VOID)

Cover lama: `work/rebuild-a2-v161/screenshots/board.png`,
sha256 `06dc06c2d81a7877b19312da75748e1ea5e5603365bd68ee233459520dd57ba2`
(render 10 Des 10:17 WIB; 96 FARM / 42 MARGINAL / 60 SKIP; Bittensor row 1
MARGINAL $12.02/h, Net +$51.09).

Duel-judge calls (Crowllm `nemotron-3.5-super-vl-120b-a12b:free`, semua duel A1
vs teman-rehanja, mine_is_A=true) — total **5 panggilan, 0 balot sah**:

| # | Prompt | Hasil | Bukti mentah |
|---|--------|-------|--------------|
| 1 | v1 (format bebas, max_tokens 2000) | VERDICT B, finish=length, EVIDENCE terpotong | HILANG (raw di /tmp, terhapus saat runtime restart) |
| 2 | v1 (max_tokens 4000) | VERDICT B, finish=length, EVIDENCE terpotong | HILANG (idem) |
| 3–5 | v2 ringkas (max_tokens 4000) | finish=length, TIDAK ADA verdict bersih | `raw/A1.attempt1/2/3.json` (tersimpan) |

Bukan balot: tidak ada satu pun dari 5 panggilan yang menghasilkan
VERDICT+REASON+EVIDENCE lengkap. `run-summary.json` mencatat A1 verdict null.
**Tidak ada tally, tidak ada klaim LOLOS/TIDAK — duel belum berjalan.**

Panggilan tes vision (bukan balot duel): 3 panggilan — glm-4.6v-flash:free
(error: model tidak terima gambar), nemotron-3.5-super-vl:free (baca judul OK,
kepanjangan reasoning), nemotron-3.5-super-vl-120b-a12b:free (baca judul OK).

## Temuan teknis dari pilot (untuk run ulang nanti)

- Coarena **tidak bisa dijangkau** dari VM ini (api.coarena.ai: empty reply /
  http=000, 2x percobaan). Juri yang bekerja hanya Crowllm.
- Model nemotron VL berpikir keras di `content` (bukan hanya
  `reasoning_content`): ~12.000 karakter reasoning, lalu tidak sampai ke blok
  VERDICT dalam 4000 token. Prompt ringkas saja TIDAK cukup.
- Perbaikan yang sudah ditulis ke `judge-runner.py` (BELUM diuji — tidak boleh
  ada panggilan juri selama HOLD): max_tokens 4000 → 8000; prompt
  verdict-first ("reply MUST begin with the VERDICT line"); kriteria terima
  = VERDICT + EVIDENCE + kedua baris Cover A/B ada (bukan finish=stop saja);
  runner kini me-regenerasi JPEG juri dari sumber workspace di awal run
  (tahan /tmp wipe).
- Estimasi waktu run penuh: ~60–90 detik per duel × 20 ≈ 20–30 menit.

## Yang sudah siap (persiapan selesai, tinggal go-ahead)

- `duels-v161-assignments.json` — replikasi 1:1 assignment A2 (lawan, split
  3/3/4 Set A, A/B pattern sama), hanya `mine_image` → board.png v161.
  sha256 `85a46d49134b735b6a91bc045be88781c8432c70af081db283d73bfb2717771c`
- `judge-runner.py` — runner + prompt juri (4 kriteria sama seperti A2).
  sha256 `8c27f0301f314de106a3dfb07ecdc3168a1a2457dff4f2da529e3758e3e1215b`
- Artefak rival terverifikasi tersedia: `work/duels/{teman-rehanja,kiencx,
  beni-1997}-0.webp`, `work/duels/lead-repo-1-board.jpg`; keempat cover rival
  dibaca visual langsung oleh subagen ini.
- Metode A2 dibaca penuh (assignments, results, report).

## Yang masih kurang / perlu saat go-ahead

1. Cover final (board.png render ulang) + sha barunya — duel hanya atas itu.
2. Validasi ulang pilot A1 dengan runner yang diperbaiki (1 panggilan) sebelum
   run 20 duel penuh — perbaikan verdict-first/max_tokens 8000 belum teruji.
3. Setelah run penuh: `duels-v161-results.json`, `duels-v161-report.md`,
   append REVISION.md (belum ditulis — menunggu hasil sah).
4. Catatan: panel juri akhirnya single-provider + single-model (Crowllm /
   nemotron-3.5-super-vl-120b-a12b:free) karena Coarena unreachable — deviasi
   dari A2 (20 subagen independen) yang harus dicatat jujur di laporan akhir.
