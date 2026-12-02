# CLAUDE.md

Situs statis belajar & simulasi **Ujian Komprehensif Lisan FKUI**. Desain: `docs/design.md`. Rencana dan peta halaman kasus: `docs/plan.md` (centang task yang selesai).

## Aturan

- Seperti pt-study: `index.html` + `js/core.js` (logika murni, dites) + `js/app.js` (tampilan) + `data/cases/*.js` + `img/`. Tanpa framework, build step, atau API berbayar. Penilaian = self-check checklist. `../pt-study` hanya dibaca.
- Hosting: GitHub Pages **publik**, repo `fomarrr/kompre-lisan`. Hanya `source/` (PDF) dan `data-private/` yang tidak pernah di-commit. Semua gambar (`img/`) dan slide asli (`slides/`) publik: keputusan pemilik 2026-12-02, termasuk slide bernama/berfoto. Teks data tanpa token, email, atau nama orang dari slide.
- Tiga mode saja: Belajar, Simulasi Ujian, Hafalan. Jangan menambah fitur tanpa diminta.
- UI: **tidak ada bar/tab menempel di bawah** (browser Lens iOS memotongnya), tanpa logo, light & dark, nyaman di HP dan laptop, posisi tombol konsisten.
- Isi kunci **mengikuti sumber apa adanya**. Jangan membetulkan isi medis; yang janggal ditulis di `catatan`.
- Hanya bagian baku yang sama sekali tidak ada boleh dilengkapi: `tambahan: true`, `ditinjau: false`, badge "Tambahan, belum ditinjau". Disimpan di `data-private/tambahan/kXX.json` (gitignore); loader menggabungkan hanya bila file ada. Setelah ditinjau, pindahkan ke `data/cases` dengan `ditinjau:true`.
- Bagian yang disusun ulang dari slide lain: `sumberHal: [halaman]`.
- Simulasi tidak menampilkan judul, topik, atau diagnosis sebelum ujian selesai; hanya vignette dan stase. Skor terpisah, kartu hafalan default mati. Hanya pemilik yang mengubah `ditinjau`.
- Gambar wajib punya `asal`: `senior` atau `eksternal` (buku/guideline/jurnal/screenshot web; ragu = eksternal), hanya dicatat; semua file di `img/`. Poin kunci selalu disalin jadi teks.
- Simulasi memakai `tanyaSimulasi`/`vignetteSimulasi` (versi netral) bila teks asli membocorkan diagnosis/topik; Belajar memakai teks asli. Daftarnya di `docs/laporan-konversi.md`.
- Id kasus = urutan di PDF (`k01`, …); nomor asli di `noSumber` (`null` bila tidak ada).
- Footer: "Disusun dari catatan kasus angkatan sebelumnya", tanpa nama orang.
- Disclaimer sumber selalu tampil di atas.
- Judul dan tag kasus tidak boleh membocorkan diagnosis.
- Progres: `localStorage`. Id kasus/bagian/poin dan key storage tidak diganti tanpa migrasi. Gabung antar-device hanya lewat `mergeState`.
- Pindah Device: kode pendek `/s`. Sync pribadi: ketik `syncdevice` di cari; Worker `recall-sync.farelldwipa.workers.dev`, path `/kompre`. Worker dipakai pt-study dan nottest; **jangan cari atau deploy**, cukup tulis `docs/worker-patch.md` (Task 17).
- Tiap rilis: naikkan versi yang sama di `APP_VERSION`, `version.json`, dan `?v=` (`YYYY-MM-DD-N`).
- Bahasa UI dan commit: Indonesia. Komentar kode: Inggris.

## Konversi

"Lanjutkan konversi" = kerjakan dari kasus pertama yang belum dicentang di bagian *Status konversi* `docs/plan.md`, tanpa bertanya di antara kasus; keraguan diputuskan dan dicatat. Satu kasus: tulis spec (format di kepala `tools/kasus.mjs`) di scratchpad → `node tools/kasus.mjs spec.txt` (menulis data, memvalidasi, menulis `docs/laporan-konversi.md`, mencentang) → commit `data: kasus kNN`. Lihat slide dari `slides/` (`tools/bin/pdf grid`), hanya halaman tanpa teks.

## Hemat token

Jangan membaca seluruh PDF. Pakai `tools/bin/pdf` per rentang satu kasus (tidak ada `pdftotext` di mesin ini; bangun dengan `mkdir -p tools/bin && swiftc -O tools/pdf.swift -o tools/bin/pdf`). Fase 1: ±6 kasus per sesi. File besar (`../pt-study/index.html`): grep dulu.

## Cek

Tes: `node:test` bawaan, tanpa dependency.

```bash
node --test && node tools/validate.mjs
```

(Tersedia setelah Task 1.)
