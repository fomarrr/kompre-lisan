# CLAUDE.md

Situs statis belajar & simulasi **Ujian Komprehensif Lisan FKUI**. Desain: `docs/design.md`. Rencana dan peta halaman kasus: `docs/plan.md` (centang task yang selesai).

## Aturan

- Seperti pt-study: `index.html` + `js/core.js` (logika murni, dites) + `js/app.js` (tampilan) + `data/cases/*.js` + `img/`. Tanpa framework, build step, atau API berbayar. Penilaian = self-check checklist. `../pt-study` hanya dibaca.
- Hosting: GitHub Pages **publik**, repo `fomarrr/kompre-lisan`. Hanya `source/` (PDF) yang tidak pernah di-commit. Semua gambar (`img/`) dan slide asli (`slides/`) publik: keputusan pemilik 2026-12-02, termasuk slide bernama/berfoto. Teks data tanpa token, email, atau nama orang dari slide.
- Tiga tab: Belajar (dengan flashcard per kasus), Simulasi Ujian, Pasien (simulasi pasien buatan AI, data di `data/pasien`). Tidak ada tab Hafalan; SRS tetap per kartu. Jangan menambah fitur tanpa diminta.
- UI: **tidak ada bar/tab menempel di bawah** (browser Lens iOS memotongnya), tanpa logo, light & dark, nyaman di HP dan laptop, posisi tombol konsisten.
- Isi kunci **mengikuti sumber apa adanya**. Jangan membetulkan isi medis; yang janggal ditulis di `catatan`.
- Hanya bagian baku yang sama sekali tidak ada boleh dilengkapi: `tambahan: true`, `ditinjau: false`, badge "Tambahan AI, belum diverifikasi". Disimpan di `data/cases` (publik) bersama bagian lain; default tampil, bisa disembunyikan lewat Pengaturan. Tidak ada mode lengkap/publik atau Mode tinjau.
- Bagian yang disusun ulang dari slide lain: `sumberHal: [halaman]`.
- Simulasi tidak menampilkan judul, topik, atau diagnosis sebelum ujian selesai; hanya vignette dan stase. Skor tambahan terpisah. Hanya pemilik yang mengubah `ditinjau`.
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

## Segmen (komponen)

Tiap bagian berisi jawaban dibagi jadi `komponen` (segmen) lewat `tools/komponen.mjs`; berlaku untuk Belajar (tap-to-reveal), Simulasi (segmen), dan Hafalan.

- **Kunci vs temuan.** Kunci = yang harus disebut mahasiswa (yang ditanyakan, diperiksa, diminta, diberikan, diedukasikan) → segmen yang dinilai. Temuan = data pasien yang diberikan penguji setelah diminta (hasil anamnesis, nilai TTV/antropometri, hasil PF, hasil lab/EKG/rontgen, contoh hitungan dengan angka pasien) → **bukan** segmen.
- Temuan disimpan di field `temuan` komponen kunci terkait (Profil lipid → "TG 250"). Yang tidak bisa dipetakan ke satu komponen → `temuanBagian` milik bagian.
- Tampilan: Simulasi menampilkan temuan sebagai kartu "Penguji:" setelah segmennya di-Cek (tanpa penilaian); `temuanBagian` muncul setelah "Selesai bagian". Belajar menampilkan temuan di bawah isi kunci dengan label "Temuan pada pasien".
- **Label segmen** harus bisa dijawab dari pertanyaan penguji + vignette saja, dan spesifik ("Profil lipid", "Gejala klasik", "Komplikasi mikrovaskular", "Lini pertama", "Edukasi minum obat"). Dilarang label generik/meta ("Hasil", "Lainnya", "Tambahan", "Catatan", "Catatan tulisan tangan", "Umum", "Lain-lain", "Data", "Slide X", "Diagnosis 1"), label sama dengan nama bagian, dan label yang membocorkan isi atau diagnosis.
- Bila sumber hanya mencatat hasil tanpa teks kunci, segmen boleh tanpa `isi` (labelnya = yang harus diminta) dengan hasilnya di `temuan`; tidak jadi kartu Hafalan. Baris yang mencampur kunci dan hasil dalam satu kalimat tetap kunci, tandai ⚠.
- Satu segmen = satu kategori yang wajar ditanya penguji: pisahkan yang mencampur dua kategori, gabungkan yang hanya satu kata dan tidak bisa berdiri sendiri. Uji tiap segmen: "Kalau penguji bertanya [pertanyaan bagian], bisakah mahasiswa menjawab segmen berlabel ini?"
- Alat: `node tools/segmen.mjs dump kNN` (baris bernomor untuk menulis spec), `node tools/segmen.mjs terapkan tools/segmen/kNN.spec` (menerapkan, memvalidasi, memperbarui `docs/laporan-segmen.md`). Spec semua kasus disimpan di `tools/segmen/` dan menghasilkan data yang sama persis; ubah spec lalu terapkan ulang, jangan edit komponen langsung.
- Validator: gabungan isi semua komponen + semua temuan + `temuanBagian` (dinormalisasi; baris yang hanya judul tebal boleh tidak dipakai) harus sama dengan jawaban bagian, dan label terlarang ditolak. Laporan: `docs/laporan-segmen.md` (⚠ = masih meragukan).

## Mode Pasien

Sumber kebenaran: `data/pasien/kNN.json` (skema di `docs/design.md`, keputusan dan ⚠ di `docs/laporan-pasien.md`). Untuk menulis kasus baru pakai helper `tools/pasien.mjs` (`A`, `F`, `P`, `T`, `X`, `V`, `G`, `DD`, `PG`, `KO`, `EK`, `EX`, `AO`, `simpan`); lihat kasus dengan `node tools/pasien.mjs kasus kNN`, cek satu kasus dengan `node tools/pasien.mjs cek kNN`, ringkasan semua dengan `node tools/pasien.mjs daftar`. Ragu = putuskan dan tandai ⚠ di laporan.

**Format 2 (katalog universal):** opsi berasal dari `data/katalog/*.json` (dibangun dari `tools/katalog/*.mjs` dengan `node tools/katalog/bangun.mjs`; jangan edit JSON langsung). Kasus `format: 2` hanya berisi override yang merujuk id katalog (skema di `docs/design.md`, ⚠ di `docs/laporan-katalog.md`). Kasus format lama tetap terbaca sampai dimigrasi; aturan opsi/pengecoh di bawah berlaku untuk format lama.

- Label baris 1–3 kata dan aksi pendek, tanpa membocorkan jawaban; temuan konsisten antar item; kunci slide acuan; kasus akut punya status pasien.
- **Tindakan** 15–25 opsi, `grup`: `oksigen` (Oksigen & jalan napas), `cairan`, `obat`, `prosedur`, `monitoring`, `rujukan` (Rujukan/konsultasi). Opsi benar sesuai kunci slide (obat, dosis, urutan). Pengecoh (`tipe`), minimal satu per jenis yang relevan: `segolongan` (obat segolongan/mirip yang bukan pilihan), dosis salah lewat chip dosis obat benar (`jebakan`: `mg-mcg`, `dewasa-anak`, `harian-perkali`, `rute`, `frekuensi`, `dosis`), `kontraindikasi` (berbahaya untuk pasien ini, mis. NSAID pada gagal jantung, beta-blocker pada asma), `berlebihan` (tidak perlu tapi tidak berbahaya), `usang` (praktik usang/mitos), `waktu` (tindakan benar pada waktu salah: opsi tersendiri, atau aturan `waktu: {setelah, maksMenit, alasan}` pada tindakan benar, mis. rujuk sebelum stabilisasi). Setiap opsi dan setiap chip dosis salah punya `alasan`. Nilai: benar / netral / salah / berbahaya.
- **Diagnosis** 10–15 opsi, diacak tiap main: kerja + `sinonim`; `dd` dari slide (`{teks, alasan}`); `pengecoh` (`{teks, jenis, alasan}`): `lookalike` (keluhan dan sebagian temuan sama, dibedakan satu temuan kunci kasus ini), `derajat` (varian klasifikasi/lokasi/derajat yang salah), `komplikasi` (komplikasi/penyerta yang belum terbukti), `lain`. Kasus berklasifikasi punya `klasifikasi {tanya, opsi[{teks, benar, alasan}]}` terpisah setelah diagnosis. `alasan` = temuan yang membedakan, tampil di debrief.
- **Edukasi**: pengecoh (`jenis`: `mitos`, `keliru`, `berlebihan`) minimal 3, masing-masing beralasan. **Disposisi**: `alasanOpsi` minimal 5 (`jenis`: `tepat`, `ringan`, `berlebihan`, `lain`; minimal satu terlalu ringan dan satu berlebihan), `penjelasan` untuk tiap pilihan disposisi yang salah.
- Validator: jumlah minimal per area, kelompok tindakan ≥ 3, semua pengecoh beralasan, minimal satu tindakan `berbahaya` (kalau memang tidak relevan isi `tanpaBerbahaya` dengan alasan dan tandai ⚠), dosis benar ada di jawaban `data/cases`.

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
