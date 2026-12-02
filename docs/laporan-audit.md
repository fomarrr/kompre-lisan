# Laporan audit poin

Dibuat oleh `node tools/audit-poin.mjs --terapkan <perbaikan.json>`. Jawaban (`isi`) dianggap benar karena salinan slide; poin disesuaikan dengan jawaban.

Pemeriksaan:

- **Angka/satuan**: setiap angka dan satuan di poin harus ada di jawaban bagian yang sama.
- **Komentar penyusun**: `(sumber: …)`, `(kemungkinan …)`, `(slide …)`, `(?)` di jawaban atau poin dipindah ke `catatan`.
- **Label jenis**: `dosis` hanya untuk obat, cairan, atau sediaan dengan dosis, rute, atau frekuensi. Diet, kalori, aktivitas, target, dan cut-off menjadi `kriteria`.
- **Slide**: nilai bertanda `+`/`±` di jawaban dibandingkan dengan teks PDF halaman kasus. Angka biasa tidak dibandingkan karena banyak slide berupa gambar (tabel, tulisan tangan) tanpa lapisan teks.

## Per jenis masalah

| Masalah | Jumlah perubahan |
|---|---|
| Angka/satuan poin ≠ jawaban | 4 |
| Komentar penyusun | 22 |
| Label dosis → kriteria | 39 |
| Tanda + tidak ada di slide | 0 |
| **Poin yang diubah** | **49** |

Angka/satuan, komentar, dan slide dihitung per perubahan teks; label jenis per poin. Satu poin bisa terkena lebih dari satu masalah.

## Per kasus

| Kasus | Angka/satuan | Komentar | Label jenis | Slide | Poin diubah |
|---|---|---|---|---|---|
| k01 | 1 | 2 | 7 | 0 | 8 |
| k02 | 0 | 1 | 1 | 0 | 1 |
| k03 | 0 | 0 | 2 | 0 | 2 |
| k04 | 0 | 0 | 1 | 0 | 1 |
| k07 | 0 | 0 | 1 | 0 | 1 |
| k10 | 0 | 3 | 0 | 0 | 2 |
| k11 | 0 | 1 | 0 | 0 | 0 |
| k13 | 1 | 1 | 1 | 0 | 2 |
| k16 | 0 | 1 | 0 | 0 | 0 |
| k17 | 0 | 0 | 2 | 0 | 2 |
| k18 | 0 | 1 | 0 | 0 | 1 |
| k19 | 0 | 0 | 1 | 0 | 1 |
| k20 | 0 | 1 | 0 | 0 | 1 |
| k21 | 1 | 1 | 0 | 0 | 2 |
| k22 | 0 | 0 | 3 | 0 | 3 |
| k23 | 0 | 0 | 11 | 0 | 11 |
| k24 | 0 | 1 | 0 | 0 | 0 |
| k25 | 1 | 0 | 5 | 0 | 6 |
| k26 | 0 | 2 | 0 | 0 | 0 |
| k28 | 0 | 3 | 0 | 0 | 0 |
| k29 | 0 | 1 | 0 | 0 | 0 |
| k30 | 0 | 3 | 0 | 0 | 1 |
| k32 | 0 | 0 | 1 | 0 | 1 |
| k33 | 0 | 0 | 3 | 0 | 3 |

## Sisa temuan (dibiarkan)

- k03/diagnosis (komentar): (FC di soal tidak diketahui kelasnya karena tidak jelas) — keterangan ini tertulis di slide
- k08/pf (slide): ± 2 — dari slide gambar
- k08/pf (slide): ± 32 — dari slide gambar
- k08/tatalaksana (slide): + 60 — penghubung (besi + vitamin C), bukan tanda
- k20/edukasi (slide): ± 35 — dari slide gambar
- k23/pf (slide): +2 — z-score WHO dari slide gambar
- k23/pf (slide): +3 — z-score WHO dari slide gambar
- k23/regimen (slide): ± 700 — slide: 701 ml (dibulatkan jadi 700 ml)
- k23/regimen (slide): + 2 — penghubung (3 x 150 + 2 x 125 mL), bukan tanda
- k23/regimen (slide): + 1 — penghubung (3 makan + 1 selingan), bukan tanda
- k25/gizi (slide): + 2 — penghubung (3 makan + 2 selingan), bukan tanda
- k26/lengkap (komentar): (?) — tanda tanya tertulis di slide
- k26/diagnosis (slide): + 2 — rumus 70 + 2x usia dari tulisan tangan
- k28/anamnesis (slide): ± 60 — dari slide gambar
- k28/diagnosis (slide): + 3 — penghubung (2 gejala + 3 tanda), bukan tanda
