# Mode Pasien Implementation Plan

> Arsip rencana format lama (dihapus 2026-12-03). Format yang berlaku: `docs/design.md` bagian Mode Pasien.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Simulasi pasien interaktif ala Full Code (anamnesis, PF, penunjang, tindakan, diagnosis, edukasi/disposisi, debrief) untuk lima kasus contoh.

**Architecture:** Logika murni (jam, status pasien, hasil penunjang, skor, validasi data pasien) di `js/core.js` dengan tes `node:test`; tampilan di `js/app.js` (rute `#/pasien` dan `#/pasien-hasil/<id>`); data pasien per kasus di `data/pasien/kXX.json` (daftar di `data/pasien/index.js`), dimuat lewat `fetch` saat Mode Pasien dibuka. Validator `tools/validate.mjs` ikut memeriksa data pasien terhadap `data/cases`.

**Tech Stack:** HTML/CSS/JS tanpa framework, `node:test`, GitHub Pages.

**Spec:** permintaan pemilik 2026-12-03 (Mode Pasien), `docs/design.md`, `CLAUDE.md`.

## Global Constraints

- Tanpa framework, build step, atau API berbayar; tanpa elemen yang menempel di bawah layar; light & dark; 390px dan 1440px.
- Bahasa UI dan commit Indonesia; komentar kode Inggris.
- Kunci slide adalah acuan: diagnosis, tatalaksana, dosis "benar" harus ada di `data/cases` kasus itu; catatan slide yang janggal tampil di debrief.
- Temuan yang ada di slide dipakai persis; sisanya buatan AI dan konsisten antar item.
- Setiap segmen kunci anamnesis/PF/PP di `data/cases` terwakili minimal satu item kunci pasien.
- Semua isi pasien ditandai "Kasus simulasi AI" (header) + disclaimer di setup.
- Satu commit per kasus contoh; versi naik di `APP_VERSION`, `version.json`, `?v=`.

## Review Focus

1. Sesi pasien dilanjutkan setelah reload: jam, pesanan penunjang, status pasien harus pulih persis.
2. Status akut: transisi berbasis waktu harus terevaluasi juga saat "Tunggu" melompati beberapa ambang sekaligus.
3. Diagnosis diketik dengan ejaan/spasi berbeda harus cocok lewat sinonim; teks acak tidak boleh cocok.
4. Penunjang "tidak tersedia" di puskesmas tidak memberi hasil, tetapi tercatat sebagai rujukan.
5. Kasus tanpa data pasien tidak muncul di pilihan Mode Pasien; fetch gagal tidak merusak Simulasi segmen.

---

### Task 1: Mesin pasien di core

**Files:** Modify `js/core.js` (bagian "patient simulation"); Test `test/pasien.test.mjs`.

**Interfaces — Produces:**
- `BIAYA_PASIEN = { anamnesis: 15, pf: 30, pp: 30, tindakan: 60 }` (detik).
- `mulaiPasien(p, now) → ses` `{ caseId, jam: 0, tanya: [], pf: [], pp: {id: tPesan}, tindakan: [{id, dosis, t}], status, riwayatStatus: [{id, t}], diagnosis: {kerja: "", dd: []}, edukasi: [], disposisi: {pilih: "", alasan: ""}, mulai, selesai: false }`.
- `aksiPasien(ses, p, jenis, id, extra) → ses` — mencatat aksi, menambah biaya waktu sekali per item, lalu `evaluasiStatus`.
- `majuJam(ses, p, detik)` — memajukan jam lalu `evaluasiStatus`.
- `evaluasiStatus(ses, p)` — transisi `{ke, menit?, tanpa?: [tindakanId], dengan?: [tindakanId]}`: syarat terpenuhi bila semua kunci yang ada benar (`menit`: jam ≥ menit·60; `tanpa`: belum diberi; `dengan`: sudah diberi). Diulang sampai stabil (maks 20 langkah).
- `hasilPP(ses, p, id) → {status: "belum"|"menunggu"|"ada"|"tidak-tersedia", sisaDetik}`.
- `cocokDiagnosis(teks, daftar) → bool` (normalisasi huruf kecil, tanda baca, spasi).
- `skorPasien(ses, p) → { area: {anamnesis, pf, pp, tindakan, diagnosis, edukasi, disposisi}: {kena, total, persen}, total, terlewat: [{jenis, id}], tidakPerlu: [id], tindakanBuruk: [id], target: [{id, ok, menit}] }`.
- `cekPasien(p, kasus) → {errors, warnings}`.

- [ ] Tes: biaya waktu sekali per item; `majuJam` melompati dua ambang status; status akhir tidak berubah lagi; `hasilPP` menunggu → ada setelah `waktuMenit`; tidak tersedia; `cocokDiagnosis` sinonim; skor area dan target waktu; `cekPasien` menolak rujukan id hilang, segmen kunci tak terpetakan, pp kunci tanpa hasil, status tak tercapai/tanpa akhir, dosis benar tak ada di kasus, pasangan lab bertentangan (GDP–HbA1c, Hb–Ht).
- [ ] Jalankan, lihat gagal; implementasi; lulus; commit `feat: mesin Mode Pasien di core`.

### Task 2: Validator dan pemuat data

**Files:** Modify `tools/validate.mjs`, `test/validate.test.mjs`; Create `data/pasien/index.js`.

- [ ] Validator membaca `data/pasien/index.js` + `kXX.json`, menjalankan `cekPasien` terhadap kasus sumber, dan memastikan file terdaftar ada. Tes satu kasus rusak → error.

### Task 3: Tampilan

**Files:** Modify `js/app.js`, `index.html` (CSS), `docs/design.md`.

- [ ] Setup Simulasi: pilihan "Ujian lisan (segmen)" / "Pasien (interaktif)"; daftar kasus pasien (stase, tempat), disclaimer AI.
- [ ] `#/pasien`: bar atas (Keluar · jam · Selesai), header (identitas, tempat, keluhan, label "Kasus simulasi AI", kartu TTV + deskripsi status), bubble pembuka, tab Anamnesis · PF · Penunjang · Tindakan · Diagnosis · Edukasi & Disposisi; tombol "Tunggu 5 menit"; sesi di localStorage `kompre_pasien`.
- [ ] `#/pasien-hasil/<id>`: skor per area, terlewat + alasan + tautan Belajar, tidak perlu, tindakan salah/berbahaya, target waktu, diagnosis, catatan slide, satu tap ke Hafalan (kartu komponen segmen terkait). Riwayat pasien di localStorage `kompre_pasien_riwayat`.

### Task 4–8: Kasus contoh k07, k01, k21, k26, k28

**Files:** Create `data/pasien/kXX.json`; Modify `data/pasien/index.js`, `docs/laporan-pasien.md`.

- [ ] Untuk tiap kasus: baca `data/cases/kXX.js` (isi + komponen), tulis pasien sesuai Aturan Isi, `node tools/validate.mjs`, commit `data: pasien kXX`.

### Task 9: Cek dan rilis

- [ ] Browser 390/1440, terang/gelap: k07 penuh sampai debrief, termasuk pasien memburuk bila tindakan terlambat; tanpa error console.
- [ ] Naikkan versi, commit, push, cek Pages.
