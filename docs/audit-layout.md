# Audit tata letak

Tanggal: 2026-12-05. Alat: `tools/audit-layout.mjs` (35 keadaan × 390/1440 px × terang/gelap = 140). Playwright dipasang di luar repo:

```bash
mkdir -p ~/.cache/kompre-audit && cd ~/.cache/kompre-audit && npm i playwright && npx playwright install --only-shell chromium
```

```bash
node tools/audit-layout.mjs --out /tmp/audit.json
```

Opsi: `--grup 1|2|3`, `--only nama,nama`, `--shot folder`.

## Hasil (temuan unik, versi script yang sama)

| Kategori | Sebelum | Sesudah |
|---|---|---|
| Nilai di luar skala | 104 | 0 |
| Jarak antar elemen terlalu sempit | 16 | 2 |
| Target sentuh < 44 px | 4 | 0 |
| Teks menempel tepi kotak | 2 | 0 |
| Tumpang tindih / terpotong / scroll horizontal | 0 | 0 |

## Keputusan skala (konsultasi Opus)

- Skala 2/4/6 (rapat di dalam kelompok) dan 8/12/16/20/24/32/40 (antar kotak), kartu `--pad-card` 18 px. Lihat `desain-token.md`.
- Padding dalam kontrol tidak dibulatkan: tampilan harus tetap sama dengan Recall UKMPPD.
- Wadah yang memutus `.card + .card` memakai `.cards`; callout bertumpuk diberi jarak sekali di CSS.
- Hanya pola inline yang tidak konsisten dijadikan kelas khusus (baris kembali, kepala halaman, judul kartu); spacing inline lain dipindah ke kelas utilitas.

## Disengaja

- Debrief ujian, "Skor per bagian": label dan batang skornya berjarak 4 px karena satu pasangan.
- Deretan tag (`.chip`) berjarak 6 px; kontrol segmen (tab, monitor, langkah ujian) rapat.
- 1 px sebagai koreksi optik; gutter halaman mengikuti `--tepi`.
