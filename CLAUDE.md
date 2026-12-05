# CLAUDE.md

Situs statis belajar & simulasi **Ujian Komprehensif Lisan FKUI**. Desain: `docs/design.md`. Rencana dan peta halaman kasus: `docs/plan.md` (centang task yang selesai).

## Aturan

- Seperti pt-study: `index.html` + `js/core.js` (logika murni, dites) + `js/app.js` (tampilan) + `data/cases/*.js` + `img/`. Tanpa framework, build step, atau API berbayar. Penilaian = self-check checklist. `../pt-study` hanya dibaca.
- Hosting: GitHub Pages **publik**, repo `fomarrr/kompre-lisan`. Hanya `source/` (PDF) yang tidak pernah di-commit. Semua gambar (`img/`) dan slide asli (`slides/`) publik: keputusan pemilik 2026-12-02, termasuk slide bernama/berfoto. Teks data tanpa token, email, atau nama orang dari slide.
- Tiga tab: Belajar (dengan flashcard per kasus), Ujian (route `#/simulasi`), Simulasi (route `#/pasien`; simulasi pasien buatan AI; tiap kasus menampilkan "Selesai N×" dari `kompre_pasien_selesai`, hanya sesi yang diselesaikan, data di `data/pasien` + katalog `data/katalog`). Tidak ada tab Hafalan; SRS tetap per kartu. Jangan menambah fitur tanpa diminta.
- UI: **tidak ada bar/tab menempel di bawah** (browser Lens iOS memotongnya), tanpa logo, light & dark, nyaman di HP dan laptop, posisi tombol konsisten. Tampilan sama dengan Recall UKMPPD; warna dan ukuran hanya lewat token di `docs/desain-token.md` (target sentuh ≥ 44px, kontras AA).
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
- **Anti-spoiler** (sebelum diagnosis dijawab): pertanyaan klasifikasi di mode Pasien baru muncul setelah "Kunci diagnosis" (membekukan differential dan diagnosis final); `keterangan` hanya jenis fasilitas plus keterbatasan yang menentukan disposisi, tanpa nama tes, obat, atau tindakan yang mengarah; pertanyaan dan label segmen Simulasi sebelum bagian diagnosis tidak menyebut diagnosis. Validator memeriksa nama/sinonim diagnosis + kata petunjuk per kasus di `tools/bocor.json` (tambahkan kata untuk kasus baru); petunjuk halus tetap harus ditinjau manual.
- Progres: `localStorage`. Id kasus/bagian/poin dan key storage tidak diganti tanpa migrasi. Gabung antar-device hanya lewat `mergeState`.
- Pindah Device: kode pendek `/s`. Sync pribadi: ketik `syncdevice` di cari; Worker `recall-sync.farelldwipa.workers.dev`, path `/kompre`. Worker dipakai pt-study dan nottest; **jangan cari atau deploy**, cukup tulis `docs/worker-patch.md` (Task 17).
- Tiap rilis: naikkan versi yang sama di `APP_VERSION`, `version.json`, dan `?v=` (`YYYY-MM-DD-N`).
- Bahasa UI dan commit: Indonesia. Komentar kode: Inggris.

## Segmen (komponen)

Tiap bagian berisi jawaban dibagi jadi `komponen` (segmen) lewat `tools/komponen.mjs`; berlaku untuk Belajar (tap-to-reveal), Simulasi (segmen), dan Hafalan.

- **Kunci vs temuan.** Kunci = yang harus disebut mahasiswa (yang ditanyakan, diperiksa, diminta, diberikan, diedukasikan) → segmen yang dinilai. Temuan = data pasien yang diberikan penguji setelah diminta (hasil anamnesis, nilai TTV/antropometri, hasil PF, hasil lab/EKG/rontgen, contoh hitungan dengan angka pasien) → **bukan** segmen.
- Temuan disimpan di field `temuan` komponen kunci terkait (Profil lipid → "TG 250"). Yang tidak bisa dipetakan ke satu komponen → `temuanBagian` milik bagian.
- Tampilan: Simulasi menampilkan temuan sebagai kartu "Penguji:" setelah segmennya di-Cek (tanpa penilaian); `temuanBagian` muncul setelah "Selesai bagian". Belajar menampilkan temuan di bawah isi kunci dengan label "Temuan pada pasien".
- **Label segmen** harus bisa dijawab dari pertanyaan penguji + vignette saja, dan spesifik ("Pemeriksaan darah", "Gejala klasik", "Komplikasi mikrovaskular", "Lini pertama", "Edukasi minum obat"). Dilarang label generik/meta ("Hasil", "Lainnya", "Tambahan", "Catatan", "Catatan tulisan tangan", "Umum", "Lain-lain", "Data", "Slide X", "Diagnosis 1"), label sama dengan nama bagian, dan label yang membocorkan isi atau diagnosis.
- Bila sumber hanya mencatat hasil tanpa teks kunci, segmen boleh tanpa `isi` (labelnya = yang harus diminta) dengan hasilnya di `temuan`; tidak jadi kartu Hafalan. Baris yang mencampur kunci dan hasil dalam satu kalimat tetap kunci, tandai ⚠.
- **Setiap segmen harus punya guna**: isi yang hanya mengulang label ("Pola makan" → "Pola makan") ditolak validator; gabungkan dengan segmen terkait (spec: kolom ke-5 = id komponen, agar id yang tersisa tidak bergeser dan progres tetap cocok; ubah juga rujukan `segmen` di `data/pasien`).
- Pemeriksaan darah (DPL, gula, lipid, fungsi ginjal/hati, hemostasis, serologi) = **satu** segmen di bagian penunjang; memecahnya membocorkan jenis tes. Labelnya netral ("Pemeriksaan darah" / "Pemeriksaan laboratorium"), tidak menyebut nama tes (validator menolak keduanya).\n- Satu segmen = satu kategori yang wajar ditanya penguji: pisahkan yang mencampur dua kategori, gabungkan yang hanya satu kata dan tidak bisa berdiri sendiri. Uji tiap segmen: "Kalau penguji bertanya [pertanyaan bagian], bisakah mahasiswa menjawab segmen berlabel ini?"
- Alat: `node tools/segmen.mjs dump kNN` (baris bernomor untuk menulis spec), `node tools/segmen.mjs terapkan tools/segmen/kNN.spec` (menerapkan, memvalidasi, memperbarui `docs/laporan-segmen.md`). Spec semua kasus disimpan di `tools/segmen/` dan menghasilkan data yang sama persis; ubah spec lalu terapkan ulang, jangan edit komponen langsung.
- Validator: gabungan isi semua komponen + semua temuan + `temuanBagian` (dinormalisasi; baris yang hanya judul tebal boleh tidak dipakai) harus sama dengan jawaban bagian, dan label terlarang ditolak. Laporan: `docs/laporan-segmen.md` (⚠ = masih meragukan).

## Mode Pasien

Sumber kebenaran: `data/pasien/kNN.json`, semuanya `format: 2` (override id katalog; skema di `docs/design.md`, keputusan dan ⚠ di `docs/laporan-katalog.md`). Opsi berasal dari `data/katalog/*.json`, dibangun dari `tools/katalog/*.mjs` dengan `node tools/katalog/bangun.mjs` (jangan edit JSON langsung). Cek satu kasus `node tools/pasien.mjs cek kNN`, ringkasan `node tools/pasien.mjs daftar`, lihat kasus `node tools/pasien.mjs kasus kNN`. Skrip migrasi dan catatannya di `tools/mig/` (spec per kasus `kNN.spec.mjs`, `node tools/mig/conv.mjs kNN`). Ragu = putuskan dan tandai ⚠ di laporan.

- Override hanya bila berbeda dari default katalog; temuan konsisten antar item; kunci slide acuan; kasus akut punya status pasien.
- Tindakan benar: obat, dosis (`dosis`, ada di chip katalog dan di teks `data/cases`), rute, urutan/waktu (`waktu`). Dosis lain yang juga benar → `dosisDiterima`; aturan dosis untuk debrief → `catatanDosis`; dosis kunci yang sengaja tidak persis teks slide → `dosisDiluarSlide` (alasan).
- Pengecoh tindakan dari katalog dinilai `salah`/`berbahaya` (kontraindikasi pasien ini, mis. NSAID pada gagal jantung) atau `netral`, selalu dengan `alasan`. Chip dosis katalog yang mirip dosis kasus tetapi beda tulisan dinilai salah: samakan tulisan chip katalog.
- Konsul benar punya `urgensi` `cito` (slide menyebut segera/cito/gawat darurat) atau `elektif`.
- Diagnosis: `final`, `dd` dari slide (`{id, alasan}`), `penyerta`, `pengecoh` (id: alasan pembeda, tampil di debrief), `klasifikasi[{tanya, opsi[{teks, benar, alasan}]}]`.
- Edukasi: kunci dari slide + override pengecoh (mitos/keliru/berbahaya) beralasan. Disposisi: `benar` + `penjelasan` spesifik kasus untuk pilihan salah (ICU/operasi: alasan kasus bila relevan, selain itu teks pendek yang sama; `tools/mig/disposisi.json`).
- Validator: id katalog dikenal, kunci penunjang punya hasil, dosis benar terverifikasi, konsistensi lab, graf status tercapai.
- **Pencarian, bukan daftar.** Tab Pasien, PF, Stabilisasi, Penunjang, Tindakan & Obat, Edukasi = satu kotak cari (mulai 3 huruf, maks 6 hasil, fuzzy + sinonim, tanpa label kategori atau tanda kunci; Enter/ketuk memilih dan mengosongkan). Konsul, Differential, Disposisi tetap daftar. Sinonim di `tools/katalog/sinonim/*.txt` (`id | a; b; c`, ≥ 2–3 per item); item katalog baru wajib diberi sinonim lalu `bangun.mjs`.
- **Rekap** (per tab, terbaru di atas) satu-satunya tempat respons/hasil tampil. Laptop kolom kanan, HP di bawah kotak cari. Di laptop kedua kolom punya scroll sendiri (halaman hanya menggulung info kasus; footer tidak tampil selama sesi); HP satu scroll halaman.
- **Timer nyata** mm:ss dengan target bebas/15/20/30 menit; tidak ada jam simulasi, biaya waktu, atau Tunggu. Transisi status memakai `aksi` (dihitung sejak masuk status saat ini), batas tindakan `maksAksi`, target urutan `targetUrutan` (ditampilkan, tidak dinilai).
- **Skor**: tiap item kunci punya `tingkat` kritis/rekomendasi, kritis wajib `alasan`, minimal 1 kritis di Anamnesis, PF, Penunjang. Tulis di `tools/skor/kNN.txt` lalu `node tools/skor/skor.mjs terapkan kNN` (`dump kNN` untuk melihat item kunci). Rumus di `docs/design.md`; jangan diubah tanpa mengubah tes. Selama sesi skor tampil default (besar, bisa disembunyikan) sebagai **skor proses** (`skorProses`): tanpa Differential dan tanpa penalti diagnosis/disposisi, supaya naik sejak anamnesis dan tidak membocorkan diagnosis.
- **Prasyarat**: obat/cairan IV butuh akses IV, rute NGT butuh NGT (`prasyaratTindakan`); penolakan tampil sebagai jawaban perawat di Rekap/log, tanpa menghitung aksi. **Wajib isi** sebelum Selesai: diagnosis final, tiap klasifikasi (setelah diagnosis dikunci, `diagnosisTerkunci`), disposisi (`kurangSelesai`).
- Skrip `tools/mig/` historis: jangan dijalankan ulang (menimpa `tingkat`, `aksi`, `targetUrutan`).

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
