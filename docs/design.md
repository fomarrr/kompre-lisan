# Desain: Belajar & Simulasi Ujian Komprehensif Lisan FKUI

Tanggal: 2026-12-02. Label **[Kamu]** = diputuskan pemilik. **[Claude]** = keputusan saya, silakan koreksi.

## Tujuan

Latihan ujian lisan berbasis kasus: penguji memberi satu kasus, lalu bertanya anamnesis, PF, penunjang, diagnosis/DD/diagnosis holistik, tatalaksana (farmako + nonfarmako dengan dosis), edukasi, 5 tingkat pencegahan, SKDI, dan pertanyaan lain. Dipakai di HP dan laptop, bisa dibagi ke teman.

**Bukan tujuan:** penilaian AI/API berbayar, akun pengguna, editor soal di aplikasi, fitur ala nottest lama.

**Gagal kalau:** isi medis sumber berubah diam-diam, tambahan Claude tidak bisa dibedakan dari sumber, progres hilang, atau tombol terpotong di browser Lens iOS.

## Sumber (hasil pemeriksaan)

- `source/Sitasi.pdf`, 547 halaman, tidak pernah di-commit. Sudah saya pindahkan dari root ke `source/`.
- 31 judul kasus bernomor (1–4, 6, 6, 7–31; nomor 5 tidak ada, 28 mendahului 27), ditambah satu vignette tanpa header di hlm. 334 yang dicek saat konversi. Peta halaman ada di `docs/plan.md`.
- Sekitar 140–165 halaman hampir tanpa teks (judul pemisah atau gambar).
- Mesin ini tidak punya `pdftotext`/pustaka PDF Python. Ekstraksi memakai PDFKit lewat skrip Swift (`tools/pdf.swift`).
- `../pt-study` sudah ada (commit `1e3fc78`), dipakai hanya baca. Strukturnya `index.html` + `questions*.js`, tanpa `data/cases/`.

## Keputusan

| Hal | Keputusan |
|---|---|
| Hosting | **[Kamu]** GitHub Pages publik (`fomarrr/`, nama repo usulan `kompre-lisan`). |
| Slide gambar | **[Kamu]** Dosis, kriteria, dan langkah algoritma disalin jadi teks sehingga kasus utuh tanpa gambar. Gambar senior di `img/` (publik); gambar eksternal di `img-private/` (di-gitignore, hanya tampil bila filenya ada). **Diubah 2026-12-02 [Kamu]:** semua gambar di `img/` dan semua slide di `slides/`, publik. |
| Checklist | **[Kamu]** 5–15 poin kunci per bagian; teks lengkap sumber tetap tampil. |
| Bagian yang tidak ada di sumber | **[Kamu]** Claude melengkapi: `tambahan: true`, `ditinjau: false`, badge **"Tambahan AI, belum diverifikasi"**. **Diubah 2026-12-03 [Kamu]:** disimpan di `data/cases` (publik) bersama data lain; `data-private/`, mode lengkap/publik, dan Mode tinjau dihapus. Default tampil; Pengaturan punya toggle untuk menyembunyikannya. |
| Id kasus | **[Kamu]** urutan kemunculan di PDF (`k01`, `k02`, …); nomor asli di `noSumber` (`null` bila tidak ada). |
| Footer | **[Kamu]** "Disusun dari catatan kasus angkatan sebelumnya", tanpa nama orang. |
| Worker | **[Kamu]** Claude tidak mencari atau men-deploy; Task 17 menulis `docs/worker-patch.md` untuk ditempel sendiri. |
| Tes | **[Kamu]** `node:test` bawaan, tanpa dependency. |
| Arsitektur, tiga mode, progres, batasan UI, aturan isi | **[Kamu]** sesuai permintaan awal. |

### Aturan tambahan Claude **[Claude]**

- Hanya bagian **yang sama sekali tidak ada** dari daftar baku (anamnesis, pf, pp, diagnosis, holistik, tatalaksana, edukasi, pencegahan, skdi) yang diisi. Bagian sumber yang tipis (mis. tatalaksana tanpa dosis) tidak ditambal; beri `catatan`.
- Badge "Tambahan AI, belum diverifikasi" tampil di Belajar, Simulasi, dan Hafalan. Setelah pemilik mengubah `ditinjau: true`, badge menjadi "Tambahan, bukan dari sumber".
- Bagian tambahan ada di file kasus yang sama (`data/cases/kNN.js`), urut di tempatnya. Toggle "Tampilkan bagian tambahan AI" di Pengaturan (default menyala) berlaku untuk Belajar, Simulasi, dan Hafalan. Skornya tetap terpisah dari skor sumber.
- Bagian yang disusun ulang dari slide lain memberi `sumberHal: [halaman]`.
- Gambar yang asalnya meragukan dianggap `eksternal`. Halaman yang memuat screenshot web, buku, guideline, atau jurnal = `eksternal`.
- Skor total hanya dari bagian sumber; bagian tambahan dilaporkan terpisah.
- Kartu hafalan dari tambahan **mati secara default** (ada sakelar).
- Dosis atau angka SKDI yang tidak saya yakini tidak ditulis; bagian tambahan selalu disertai `catatan` "perlu diverifikasi".

## Pendekatan

1. **Satu `index.html` berisi semua** (persis pt-study). Paling mirip acuan, tapi logika skor/SRS/merge tidak bisa dites.
2. **`index.html` + `js/core.js`** (logika murni, dites `node --test`). Tetap statis tanpa build. **Dipilih [Claude]**: kehilangan progres adalah risiko terbesar, jadi logikanya harus bisa dites.
3. Framework/ES module + build. Ditolak: melanggar batasan, tidak jalan di `file://`.

## Struktur

```
index.html            UI + CSS inline
js/core.js            logika murni (window.KL + module.exports)
js/qr.js              pembuat QR (MIT, disalin dari pt-study)
img/kNN/pNNN.jpg      semua gambar (senior dan eksternal), publik
slides/pNNN.jpg                 semua slide asli, publik
data/cases/index.js   window.CASE_FILES = ["k01", ...]
data/cases/kNN.js     satu kasus per file
img/kNN/pNNN.jpg      gambar senior yang dirujuk, lebar maks 1280
version.json
tools/                pdf.swift, validate.mjs
test/                 node --test
source/               di-gitignore
```

## Format data

```js
(window.KASUS = window.KASUS || []).push({
  id: "k02", noSumber: "2",          // id = urutan di PDF; noSumber string atau null
  judul: "Laki-laki 47 th, tekanan darah tinggi saat cek rutin", // keluhan, TANPA diagnosis
  stase: "Ilmu Penyakit Dalam", topik: ["kardiovaskular"],      // sistem organ, bukan diagnosis
  hal: [16, 31],
  vignette: "…",
  // opsional: vignetteSimulasi: versi netral untuk Simulasi
  pertanyaanSumber: ["…"],          // daftar "Pertanyaan:" asli, boleh kosong
  catatan: "",
  bagian: [{                        // urutan array = urutan penguji bertanya
    id: "tatalaksana", jenis: "tatalaksana",
    tanya: "Bagaimana tatalaksananya, farmako dan nonfarmako?",
    // opsional: tanyaSimulasi: versi netral bila tanya menyebut diagnosis/topik (dipakai Simulasi saja)
    // hanya pada bagian buatan Claude: tambahan: true, ditinjau: false (true setelah diverifikasi pemilik)
    // bagian susunan ulang: sumberHal: [27, 28]
    isi: "teks lengkap, markdown ringan (baris, '- ' bullet 2 tingkat, **tebal**, tabel pipa)",
    poin: [{ id: "p1", t: "Poin checklist", q: "Dosis amlodipin?", jenis: "dosis" }],
    komponen: [{ id: "c1", label: "Lini pertama", isi: "potongan persis dari isi", poin: ["p1"] }],
    gambar: [{ src: "img/k02/p025.jpg", asal: "eksternal", ket: "Algoritma …" }], // asal hanya dicatat
    catatan: ""                     // typo/kejanggalan; isi TIDAK diubah
  }]
});
```

- `jenis` bagian: sembilan baku di atas + `lain` (mis. roleplay, primary survey, asuhan nutrisi).
- `jenis` poin: `dosis` | `kriteria` | `algoritma` | kosong. Tiga yang pertama wajib punya `q`.
- `id` kasus, bagian, poin, dan komponen adalah kunci progres: **tidak boleh diganti** setelah rilis.
- `komponen`: label kategori yang tidak membocorkan isi; gabungan semua `isi` + semua `temuan` + `temuanBagian` (spasi dan bullet dinormalisasi; baris yang hanya judul tebal boleh tidak dipakai) harus sama dengan jawaban bagian. `catatan` komponen (opsional) adalah potongan catatan bagian. Pembagian ditulis lewat `tools/komponen.mjs`.
- **Kunci vs temuan.** Kunci = yang harus disebut mahasiswa (yang ditanyakan, diperiksa, diminta, diberikan, diedukasikan) → jadi segmen yang dinilai. Temuan = data pasien yang diberikan penguji setelah diminta (hasil anamnesis, nilai TTV/antropometri, hasil PF, hasil lab/EKG/rontgen, contoh hitungan dengan angka pasien) → bukan segmen, disimpan di `temuan` komponen terkait (Profil lipid → "TG 250"; Gula darah → "GDP 125"; Tanda vital → "TD 150/95 mmHg"); yang tidak bisa dipetakan ke satu komponen di `temuanBagian`.
- **Label segmen**: bisa dijawab hanya dari pertanyaan penguji + vignette, spesifik ("Profil lipid", "Gejala klasik", "Komplikasi mikrovaskular", "Lini pertama", "Edukasi minum obat"). Dilarang generik/meta ("Hasil", "Lainnya", "Tambahan", "Catatan", "Catatan tulisan tangan", "Umum", "Lain-lain", "Data", "Slide X", "Diagnosis 1"), sama dengan nama bagian, atau membocorkan isi/diagnosis (validator menolak daftar terlarang). Bila sumber hanya mencatat hasil tanpa teks kunci, segmen boleh tanpa `isi` (labelnya adalah yang harus diminta; Belajar menulis "Sumber hanya mencatat hasilnya; kuncinya adalah meminta …"), hasilnya di `temuan`, dan segmen itu tidak jadi kartu Hafalan. Satu segmen = satu kategori yang wajar ditanya penguji: pisahkan campuran dua kategori, gabungkan yang hanya satu kata.
- Urutan bagian: ikuti `pertanyaanSumber` bila ada, selain itu urutan baku.
- Nama penulis, handle, dan nama orang di slide dibuang (situs publik). Foto yang mengenali pasien tidak disalin. **[Claude]**

## Mode

Navigasi tiga mode ada di **header atas**. Tidak ada elemen menempel di bawah, tidak ada logo.

**Belajar.** Daftar kasus (filter stase dan topik, cari teks di judul, vignette, dan isi). Buka kasus: vignette, lalu tiap bagian tertutup dengan "Coba jawab dulu" dan tombol **Buka jawaban**. Setelah dibuka hanya jawaban, gambar, dan catatan yang tampil; poin kunci tidak ditampilkan di Belajar (poin dipakai di Simulasi dan Hafalan).

**Komponen jawaban** (semua kasus). Satu bagian tampil sebagai kartu-kartu tap-to-reveal: label di atas, isi tertutup berupa placeholder (teks asli tidak dirender) sampai kartu diketuk atau Enter/Space; kartu terbuka tetap terbuka. Di atasnya "n/m dibuka", "Buka semua", dan "Tutup lagi". Baris pertama isi yang hanya mengulang label disembunyikan (tampilan saja). Label hanya kategori klinis; coretan atau tabel tulisan tangan digabung ke komponen terkait (urutan baris di dalam komponen tetap seperti sumber). Isi komponen adalah potongan jawaban yang persis sama; gambar, sumber halaman, dan catatan sisa tampil setelah semua komponen dibuka, catatan yang terkait tampil di dalam komponennya.
- Belajar: tanpa penilaian; komponen yang pernah dibuka tersimpan (`belajar[id].lihat`). Temuan tampil di bawah isi kunci setelah dibuka, berlabel "Temuan pada pasien"; `temuanBagian` tampil setelah semua komponen dibuka.
- Simulasi: tiap komponen adalah satu segmen (lihat Mode); skor Ingat 1, Sebagian 0,5, Lupa 0. Temuan muncul sebagai kartu kecil "Penguji:" setelah segmennya di-Cek, tanpa tombol penilaian; `temuanBagian` muncul setelah "Selesai bagian".
- Hafalan: selain kartu poin, satu kartu per komponen (depan: kasus dan label, belakang: isi); filter tipe kartu.

**Simulasi.** Hanya kasus yang semua bagiannya sudah punya komponen yang bisa disimulasikan; sisanya tetap di Belajar. Sebelum ujian selesai hanya **vignette dan stase** yang tampil (vignette bisa dilipat jadi satu baris berisi jenis kelamin/inisial dan usia). Tiap bagian adalah daftar **segmen** (= komponen) yang dikerjakan dalam urutan bebas, satu terbuka pada satu waktu: kotak jawab kecil + Dikte + **Cek** → isi kunci → **Ingat / Sebagian / Lupa**; segmen belum dinilai berikutnya disorot. **Jam simulasi** di bar atas = waktu layar ujian terlihat + biaya aksi saat segmen pertama dibuka (anamnesis 15 dtk, PF 30 dtk, penunjang 1 mnt, lainnya 30 dtk; `waktuMenit` pada komponen atau bagian menggantikannya). Jam bukan batas waktu. **Selesai bagian** menanyakan sekali bila ada segmen belum dinilai (dihitung Lupa). **Mode sulit**: label jadi "Segmen n" sampai di-Cek, kategori ditulis dulu. Lalu satu ronde **pertanyaan lanjutan** dengan format segmen (tidak masuk skor), dan debrief: skor dan waktu per bagian serta total, segmen Lupa/Sebagian beserta kuncinya, satu tap ke Hafalan.

- Tombol aksi utama selalu di bar atas yang sticky (Keluar di kiri, Buka kunci/Lanjut di kanan), sehingga posisinya tetap. **[Claude]**
- Sesi berjalan disimpan, sehingga tab yang dimuat ulang bisa dilanjutkan. **[Claude]**
- Dikte: Web Speech API `id-ID`. Kalau tidak didukung, tombol tidak muncul; kalau gagal/izin ditolak, tampil pesan singkat dan ketik tetap jalan. Teks dikte tidak disimpan ke riwayat.

**Hafalan.** Satu kartu per poin ber-`q`; sisa poin satu bagian digabung jadi satu kartu "Sebutkan …". Tombol **Lagi / Sulit / Bisa**.

| Nilai | Jadwal |
|---|---|
| Lagi | jatuh tempo 10 menit, interval 0, ease −0,2 |
| Sulit | interval max(1, bulat(interval × 1,2)) hari, ease −0,15 |
| Bisa | 0 → 1 hari, 1 → 3 hari, selanjutnya bulat(interval × ease) |

Ease awal 2,5, minimum 1,3. Kartu baru maks 20/hari (bisa diubah). Filter stase dan jenis (dosis/kriteria/algoritma).

## Mode Pasien (data/pasien)

Simulasi pasien interaktif ala Full Code, di tab **Pasien** (`#/pasien` daftar, `#/pasien-sesi` layar pasien, `#/pasien-hasil/<id>` debrief). Isi pasien dibuat AI dari kunci slide; header berlabel "Kasus simulasi AI" dan halaman daftar memuat disclaimer. Semua kasus memakai satu katalog universal (format 2) sehingga pilihan tidak menyempit ke satu penyakit. Rencana awal: `docs/plan-katalog.md`; jumlah item, item tambahan, dan ⚠ di `docs/laporan-katalog.md`.

- **File**: `data/pasien/index.js` (`window.PASIEN_FILES`) + `data/pasien/kXX.json` (`format: 2`), dimuat dengan `fetch`. Sesi di localStorage `kompre_pasien`, riwayat di `kompre_pasien_riwayat` (perangkat ini saja, tidak ikut sync). Sesi atau hasil yang tersimpan sebelum format katalog dibuang/ditampilkan sebagai skor saja.
- **Katalog** `data/katalog/{anamnesis,pf,penunjang,tindakan,konsul,diagnosis,disposisi,edukasi}.json`, dibangun dari tabel ringkas `tools/katalog/*.mjs` dengan `node tools/katalog/bangun.mjs` (jangan edit JSON langsung). Respons/hasil default per kelompok usia (`dewasa`/`anak`/`bayi`, ambang < 1 dan < 18 tahun) dan per jenis kelamin (`L`/`P`); penunjang punya `waktuMenit`, `tersedia` per setting (puskesmas/poli/igd), dan nilai rujukan; obat punya rute dan chip dosis dewasa/anak (dosis kasus ikut digabung lewat `tools/katalog/dosis-kasus.json`). Edukasi ±80 butir global per kategori + mitos/keliru. Ringkasan untuk dibaca cepat: `docs/katalog-obat.md`, `docs/katalog-penunjang.md` (`node tools/katalog/dokumen.mjs`).
- **Data kasus** hanya override yang merujuk id katalog: `setting`, `identitas{nama, umur, jk}`, `laporanAwal`, `keluhan`, `pembuka`, `rps`, `anamnesis`/`pf`/`penunjang` (`jawab`/`temuan`/`hasil`, `kunci`, `segmen`, `gambar`, `tersedia: false`), `tindakan` (`nilai` benar/netral/salah/berbahaya, `dosis`, `dosisDiterima[]` (dosis lain yang juga benar), `catatanDosis` (aturan dosis untuk debrief), `dosisDiluarSlide` (alasan bila dosis kunci sengaja tidak persis teks slide), `rute`, `alasan`, `waktu{setelah?, maksAksi?, alasan}`, `respons`), `konsul` (`nilai`, `urgensi`: `cito`/`elektif`, `alasan`), `edukasi` (`kunci`, `segmen`, `detail`; atau `nilai` salah/berbahaya/berlebihan + `alasan`), `diagnosis` (`final`, `dd`, `penyerta`, `pengecoh`, `klasifikasi[]`), `disposisi` (`benar`, `penjelasan` per pilihan salah), `status[{id, vital, deskripsi, akhir?, transisi[{ke, menit?, tanpa?[], dengan?[]}]}]`, `targetWaktu`, `catatan`. `segmen` berbentuk `bagianId/komponenId` dari `data/cases`. Yang tidak di-override memakai default katalog. Tiap item kunci (anamnesis/pf/penunjang/edukasi `kunci`, tindakan/konsul `nilai: benar`, `diagnosis.dd`) punya `tingkat`: `kritis` atau `rekomendasi`; item kritis wajib punya `alasan` satu kalimat. `tingkat` dan alasan ditulis lewat spec `tools/skor/kNN.txt` (`<kategori> <id> | <alasan>`; yang tidak tercantum = rekomendasi) dengan `node tools/skor/skor.mjs terapkan [kNN]`.
- **Timer**: waktu nyata mm:ss sejak Mulai, hanya berjalan saat halaman terlihat (`pas.detik`). Target dipilih di layar Mulai: bebas / 15 / 20 / 30 menit (`pas.target`); saat tercapai warna timer berubah dan simulasi tetap berjalan. Tidak ada jam simulasi, biaya waktu, atau tombol Tunggu; hasil penunjang langsung keluar. Log memakai stempel waktu nyata (`{t, n, jenis, id, info}`, `n` = nomor aksi).
- **Status**: transisi pertama yang syaratnya terpenuhi dijalankan, diulang sampai stabil (`aksi`: jumlah aksi sejak pasien masuk status saat ini ≥ nilai; `tanpa`: belum diberi; `dengan`: sudah diberi). Status `akhir` tidak berubah lagi. `waktu.maksAksi` = tindakan harus diberikan paling lambat pada aksi ke-n. `targetUrutan` ("Epinefrin sebagai tindakan pertama", "Furosemid dalam 3 tindakan pertama") ditampilkan pada item terkait di detail debrief, tidak menambah skor.
- **Prasyarat tindakan** (`prasyaratTindakan`): obat/cairan rute IV ditolak sebelum ada akses (`iv-perifer`, `iv-kedua`, `iv-io`, `iv-cvc`), rute NGT sebelum `kt-ngt`, `iv-kedua` sebelum IV line pertama. Penolakan tidak menghitung aksi, dicatat di log (`jenis: "tolak"`) dan tampil di Rekap sebagai jawaban perawat ("IV line belum terpasang, Dok. …"). Akses yang dipakai untuk obat IV/NGT tidak dihitung tidak perlu.
- **Wajib isi** (`kurangSelesai`): diagnosis final, tiap klasifikasi, dan disposisi harus terisi sebelum Selesai; bila kosong, Selesai membuka tab Disposisi, menandai bagian kosong ("Belum diisi.") dan tidak menyelesaikan kasus.
- **Kunci diagnosis** (anti-spoiler): pertanyaan klasifikasi menyebut ranah penyakit, jadi tidak tampil sebelum pengguna menekan "Kunci diagnosis" (butuh diagnosis final, dengan konfirmasi). Sesudahnya differential dan diagnosis final beku (`finalKunci`, `diagnosisTerkunci`; sesi lama yang klasifikasinya sudah terisi dianggap terkunci). Sebelum terkunci, daftar isian kurang hanya menyebut "Klasifikasi (setelah diagnosis dikunci)".
- **Pemeriksaan bocoran** (`cekBocor` + `tools/bocor.json`, dijalankan validator): `keterangan`, `laporanAwal`, `keluhan`, `rps`, `pembuka`, serta pertanyaan dan label segmen Simulasi sebelum bagian diagnosis tidak boleh memuat nama/sinonim diagnosis akhir dan penyerta atau kata petunjuk kasus, kecuali kata yang sudah ada di vignette.
- **Tampilan**: kartu laporan awal + target waktu + Mulai; header pasien + timer + monitor TTV + toggle "Tampilkan skor" (default nyala; pilihan mati diingat). Saat nyala, header memuat **skor proses** besar berwarna menurut pita (merah/kuning/hijau) dengan bilah kemajuan: `KL.skorProses` = rata-rata kategori selain Differential, tanpa penalti diagnosis/disposisi, agar angkanya naik sejak anamnesis dan tidak bisa dipakai menebak diagnosis. Skor akhir di debrief tetap memakai rumus penuh. Tab: Pasien · PF · Stabilisasi · Penunjang · Tindakan & Obat · Edukasi · Konsul · Differential · Disposisi. **Tab pencarian** (Pasien, PF, Stabilisasi, Penunjang, Tindakan & Obat, Edukasi): satu kotak cari besar dengan placeholder sendiri dan baris bantuan "Daftar sengaja disembunyikan. Seperti ujian lisan, sebutkan sendiri apa yang ingin Anda …"; hasil muncul mulai 3 huruf, maksimal 6, fuzzy (typo, awalan, sinonim; `KL.cariKatalog`), tanpa label kategori atau tanda kunci; Enter/ketuk memilih dan mengosongkan kotak. Obat: setelah dipilih muncul rute + chip dosis, lalu Berikan/Batal. Sinonim tiap item katalog (≥ 2–3) di `tools/katalog/sinonim/*.txt` (`id | a; b; c`). Konsul (Cito/Elektif), Differential (pilih semua yang mungkin), dan Disposisi (diagnosis final dari differential, klasifikasi, disposisi) tetap daftar. **Rekap** menggantikan panel Hasil: dikelompokkan per tab, terbaru di atas, tiap entri dengan respons/hasilnya; respons hanya tampil di Rekap. Laptop: kolom kanan; HP: di bawah kotak cari, tiap grup bisa dilipat. Urutan chip dosis dan pilihan diacak tetap per kasus.
- **Skor** (`skorKatalog`, `rumusSkorKategori`, `rumusSkorTotal`, dites): kategori anamnesis, pf, stabilisasi, penunjang, tindakan, edukasi, konsul, dd. Per kategori = (2 × kritis didapat + rekomendasi didapat) / (2 × total kritis + total rekomendasi) × 100, −5 per item tidak perlu (maks −20), −25 per item berbahaya, minimal 0. Tindakan benar dengan dosis/rute/urutan salah atau konsul dengan urgensi salah dapat setengah. Keseluruhan = rata-rata kategori yang punya item kunci, −10 bila diagnosis final salah, −10 bila disposisi salah, minimal 0. **Debrief** ringkas: kartu atas (skor %, diagnosis final BENAR/SALAH + klasifikasi, disposisi BENAR/SALAH, waktu total); "Sudah baik" (kategori ≥ 80%); "Perlu diperbaiki" maks 3 dengan urutan berbahaya → kritis terlewat → DD terlewat → kategori < 50%; baris kategori dengan % berwarna (hijau ≥ 80, kuning 50–79, merah < 50) + chevron → detail `#/pasien-hasil/<id>/<kategori>` (Kembali; Kritis x/y, Direkomendasikan x/y, Tidak perlu n, Berbahaya n; daftar ✓/✗ dengan alasan dan "Lihat di Belajar"). Tombol bawah: Ulangi kasus, Masukkan yang terlewat ke flashcard, Selesai. Riwayat disimpan `format: 3` (`detik`, `target`, `ses`); debrief menghitung ulang dari `ses`.
- **Validator** (`cekKatalog`, `cekPasien2`, dijalankan `tools/validate.mjs` dan `node tools/pasien.mjs cek kNN`): file wajib `format: 2`; semua id override ada di katalog; kunci penunjang punya hasil; dosis benar dan `dosisDiterima` ada di chip katalog, dosis benar ada di jawaban `data/cases` (kecuali `dosisDiluarSlide`, jadi peringatan); `urgensi` hanya cito/elektif; default lengkap untuk tiap kelompok usia; pasangan konsistensi (kasus DM wajib override grup glukosa; override DPL wajib override Hb POCT); pasangan lab tidak bertentangan (GDP–HbA1c, Hb–Ht); graf status tercapai; edukasi kunci/pengecoh beralasan; tiap item kunci punya `tingkat`, item kritis punya `alasan`, minimal 1 kritis di Anamnesis, PF, dan Penunjang; gambar ada.
- **Aturan isi**: diagnosis, tata laksana, dan dosis "benar" sesuai `data/cases`; temuan slide dipakai persis, sisanya buatan AI dan konsisten; obat berbahaya harus kontraindikasi nyata untuk pasien itu; ragu = putuskan dan tandai ⚠ di `docs/laporan-katalog.md`.
- **Flashcard per kasus**: halaman kasus di Belajar punya tombol "Flashcard · N jatuh tempo"; "Masukkan ke flashcard" di debrief membuat kartu segmen terkait jatuh tempo.

## Progres, pindah device, versi

- `localStorage`: `kompre_v1` (progres), `kompre_sesi` (sesi berjalan, tidak disinkron), `kompre_theme`, `kompre_psync`, `kompre_short`.
- Penggabungan antar-device selalu lewat fungsi murni `mergeState` (gabungan; yang terbaru menang; reset tidak "hidup lagi").
- **Pindah Device:** kode 8 karakter lewat `POST https://recall-sync.farelldwipa.workers.dev/s`, dengan link panjang + QR sebagai cadangan.
- **Sync pribadi:** ketik persis `syncdevice` di kolom cari. `GET/PUT <worker>/kompre`, header `Authorization: Bearer`, `X-Enc: gzip|none`, protokol sama dengan path `/pt` di pt-study. Token hanya di localStorage.
- **Versi:** `APP_VERSION` di `index.html`, `version.json`, dan `?v=` script harus sama (`YYYY-MM-DD-N`); banner "Muat ulang" bila berbeda.

## Tampilan

Gaya visual sama dengan Recall UKMPPD (permukaan bergaya Apple yang dikelompokkan, font sistem, header kaca, tombol pil 44 px, tombol utama hitam) dengan prinsip apple-design; CSS sendiri tanpa Tailwind CDN. Semua warna, bentuk, dan tipografi lewat CSS variables yang dicatat di `docs/desain-token.md` (pemilik, 2026-12-04). Light/dark (ikut sistem, bisa diganti). Satu kolom di HP; di laptop lebar konten maksimal 1640px dengan tepi 20–40px, daftar kasus di samping isi, daftar pasien berupa grid, debrief dan detail kategori dua kolom. Gambar bisa diketuk untuk diperbesar.

Footer (di akhir halaman, tidak menempel): *"Disusun dari catatan kasus angkatan sebelumnya"*.

Disclaimer selalu tampil di atas: *"Kunci berasal dari catatan angkatan sebelumnya, bisa berbeda dengan penguji atau guideline terbaru. Bagian berlabel 'Tambahan' dibuat AI dan belum diverifikasi."*

## Risiko dan hal yang butuh kamu

1. **Path `/kompre` di Worker.** Kamu menempel sendiri dari `docs/worker-patch.md` (Task 17).
2. **Publik:** gambar eksternal tidak ikut tayang, tetapi teks catatan (termasuk poin yang disalin dari tabel) publik.
3. **Bagian tambahan** bisa salah. Periksa daftarnya sebelum dibagikan.
4. Batas ukuran `/s` belum diketahui; diuji di Fase 3.
