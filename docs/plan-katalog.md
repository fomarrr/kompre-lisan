# Katalog Universal Mode Pasien: Rencana Implementasi

> **Untuk agen:** dikerjakan inline (pemilik minta tanpa bertanya, langsung ke `main`). Langkah memakai checkbox (`- [ ]`).

**Tujuan:** Mode Pasien memakai katalog global yang sama untuk semua kasus (gaya Full Code), sehingga pilihan tidak menyempit ke satu penyakit; data per kasus hanya override.

**Arsitektur:** Katalog di `data/katalog/*.json` dibangun dari tabel ringkas di `tools/katalog/*.mjs` (sumber kebenaran tabel, keluaran JSON di-commit). Kasus format baru (`format: 2`) di `data/pasien/kNN.json` merujuk id katalog. Logika murni (resolusi default/override, jam, skor, validator) di `js/core.js`; tampilan di `js/app.js` (cabang baru, format lama tetap jalan).

**Tech stack:** HTML/CSS/JS tanpa framework, `node:test`, tanpa dependency.

**Spec:** permintaan pemilik 2026-12-03 ("Rombak Mode Pasien supaya seperti game Full Code"), `docs/design.md` (Mode Pasien), `CLAUDE.md`.

## Global Constraints

- Tanpa framework, build step, atau API berbayar. Bahasa UI dan commit Indonesia; komentar kode Inggris.
- Tidak ada elemen yang menempel di bawah layar; light & dark; HP (390px) dan laptop (1440px).
- Kunci slide = acuan: dosis benar harus ada di opsi dosis katalog **dan** di jawaban `data/cases`.
- Simulasi tidak membocorkan diagnosis sebelum selesai (label katalog netral; diagnosis hanya dipilih mahasiswa).
- Format pasien lama tetap terbaca untuk kasus yang belum dimigrasi.
- Tiap rilis: versi sama di `APP_VERSION`, `version.json`, `?v=`.
- Ragu → putuskan, tandai ⚠ di `docs/laporan-katalog.md`.

## Review Focus

1. Item katalog yang tidak di-override pada pasien abnormal (mis. DM tanpa override HbA1c) → nilai normal yang bertentangan. Validator: grup konsistensi (glukosa) wajib di-override bersama.
2. Pasien anak/bayi meminta item yang hanya punya normal dewasa → harus ada nilai untuk tiap kelompok usia (validator katalog).
3. Pemeriksaan tidak tersedia di setting (mis. troponin di puskesmas) → ditandai, tidak memakan waktu, tidak memberi hasil.
4. Diagnosis final dipilih tanpa differential → disposisi menampilkan state kosong, bukan error.
5. Sesi lama (format 1) di localStorage saat kasus sudah format 2 → dibuang dengan aman, tidak crash.

---

## Struktur file

- `tools/katalog/bangun.mjs` + `tools/katalog/{anamnesis,pf,penunjang,tindakan,konsul,diagnosis,disposisi}.mjs`: tabel ringkas → `data/katalog/*.json`.
- `data/katalog/index.js`: `window.KATALOG_FILES`.
- `js/core.js`: bagian "katalog" (lihat Interfaces).
- `js/app.js`: `vPasien2`, `vPasienHasil2`, start card, log, toggle skor.
- `tools/validate.mjs`, `tools/pasien.mjs`: dukung format 2 + validasi katalog.
- `test/katalog.test.mjs`.
- `docs/laporan-katalog.md`, `docs/design.md`, `CLAUDE.md`.

## Interfaces (core.js)

- `kelompokUsia(tahun) -> "bayi"|"anak"|"dewasa"` (< 1, 1–17, ≥ 18).
- `pilihUsia(v, kelompok, jk) -> string`: v string atau `{dewasa, anak, bayi}`; tiap nilai boleh `{L, P}`. Fallback anak→dewasa hanya untuk anamnesis.
- `indeksKatalog(kat) -> {anamnesis: Map, pf: Map, penunjang: Map, tindakan: Map, konsul: Map, diagnosis: Map, disposisi: Map}`.
- `jawabAnamnesis(p, kat, id)`, `temuanPF(p, kat, id, vital)`, `hasilNormal(p, kat, id)`, `teksHasil(p, kat, id)`.
- `mulaiPasien2(p, t)`, `aksiKatalog(ses, p, kat, jenis, id, extra)`, `majuJam2`, `hasilPenunjang2(ses, p, kat, id)`, `sisaHasil2`.
- `skorKatalog(ses, p, kat) -> {area, total, terlewat, tidakPerlu, berbahaya, salah, dosisSalah, waktuSalah, ddTerlewat, finalOk, klas, penyerta, konsul, disposisi, target}`.
- `cekKatalog(kat) -> {errors, warnings}`; `cekPasien2(p, kat, kasus) -> {errors, warnings}`.
- Biaya waktu: anamnesis 15 dtk, PF 30, penunjang 30 (pesan), tindakan/stabilisasi/obat 60, konsul 60.

## Tasks

### Task 1: Katalog global
- [x] Tabel ringkas per katalog + `bangun.mjs` → JSON.
- [x] Jumlah: anamnesis ≥ 150, PF ≥ 70, penunjang ≈ 80, obat ≈ 150, stabilisasi ≥ 30, prosedur ≥ 15, konsul ≥ 20, diagnosis ≈ 250, disposisi 6.
- [x] Commit `data: katalog global Mode Pasien`.

### Task 2: Mesin katalog + tes (TDD)
- [x] Tes gagal dulu di `test/katalog.test.mjs`: `kelompokUsia`, `pilihUsia` (L/P, fallback), resolusi default vs override, penunjang menunggu/ada/tidak tersedia, jam & biaya sekali per item, transisi status pada id katalog, skor (kunci, dosis salah, tidak perlu = penalti kecil, berbahaya, DD wajib, final & klasifikasi, konsul cito/elektif, disposisi), `cekKatalog` (normal tiap kelompok usia), `cekPasien2` (id override tak dikenal, kunci penunjang tanpa hasil, dosis tidak di katalog/kasus, kontradiksi GDP–HbA1c & Hb–Ht, grup glukosa, graf status).
- [x] Implementasi minimal sampai hijau; suite penuh hijau.

### Task 3: Migrasi k07 dan k01
- [x] Tulis `data/pasien/k07.json` dan `k01.json` format 2 dari data lama + slide.
- [x] `node tools/validate.mjs` 0 error.

### Task 4: Validator & alat
- [x] `tools/validate.mjs` menjalankan `cekKatalog` sekali dan `cekPasien2` untuk format 2; format 1 tetap `cekPasien`.
- [x] `tools/pasien.mjs cek kNN` mendukung format 2.

### Task 5: Tampilan
- [x] Kartu laporan awal + Mulai; header + Log kasus + toggle skor; 8 tab; dua panel di ≥ 1000px; kategori yang bisa dibuka + cari; panel Hasil; Differential → final di Disposisi; debrief baru + flashcard satu tap.

### Task 6: Cek, rilis
- [x] Simulasi penuh k07 & k01 di 390/1440 light/dark sampai debrief; versi; commit; push; laporan.
