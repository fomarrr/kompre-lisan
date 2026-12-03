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

Simulasi pasien interaktif ala panel History/Exam di Full Code, di tab sendiri **Pasien** (`#/pasien` daftar, `#/pasien-sesi` layar pasien, `#/pasien-hasil/<id>` debrief). Isi pasien dibuat AI dari kunci slide; header berlabel "Kasus simulasi AI" dan halaman daftar memuat disclaimer.
- **Layar pasien**: header situs diganti header pasien yang menempel di atas (Keluar, identitas, jam, tempat, Selesai, monitor TTV gaya ICU yang berkedip saat status berubah); di bawahnya stase/tempat, keluhan utama, deskripsi status, "Tunggu 5 menit", dan kalimat pembuka sebagai kutipan. Tab isi di atas: Anamnesis · PF · Penunjang · Tindakan · Diagnosis · Edukasi & Disposisi.
- **Baris reveal**: tiap item satu baris (label pendek kiri, aksi + biaya waktu kanan); ketuk → jawaban/temuan/hasil muncul di baris itu (fade), tetap terbuka. Penunjang: "Menunggu hasil · mm:ss" lalu hasil + thumbnail. Tindakan: chip dosis di baris; setelah diberikan tampil menit, dosis, dan respons pasien (deskripsi status baru bila tindakan itu mengubah status, selain itu `respons`). Benar/salah hanya di debrief. Diagnosis, edukasi, disposisi: chip.

- **File**: `data/pasien/index.js` (`window.PASIEN_FILES`) + `data/pasien/kXX.json`, dimuat dengan `fetch` saat Mode Pasien dibuka. Sesi di localStorage `kompre_pasien`, riwayat di `kompre_pasien_riwayat` (perangkat ini saja, tidak ikut sync).
- **Skema**: `id`, `setting` (puskesmas/poli/IGD/bangsal), `keterangan`, `akut`, `identitas`, `keluhan`, `pembuka`, `vitalAwal` (kasus tanpa status), `anamnesis[{id, label, aksi, grup, tanya, jawab, kunci, segmen[], alasan?}]`, `pf[{id, label, aksi, grup, nama, temuan, kunci, segmen[], gambar?[{src}]}]`, `pp[{id, label, aksi, grup, tes, tersedia, waktuMenit, hasil, kunci, segmen[], gambar?, alasan?}]`, `tindakan[{id, label, aksi, nama, grup, tipe?, dosisOpsi[{teks, benar, label?, alasan?, jebakan?}], waktu?, nilai: benar|netral|salah|berbahaya, alasan, respons?, segmen?}]` (`label` 1–3 kata tanpa membocorkan jawaban; `tanya`/`nama`/`tes` tetap disimpan untuk debrief), `status[{id, vital{td,nadi,napas,suhu,spo2}, deskripsi, akhir?, transisi[{ke, menit?, tanpa?[], dengan?[]}]}]`, `diagnosis{kerja, sinonim[], dd[{teks, alasan}], pengecoh[{teks, jenis, alasan}], klasifikasi?, segmen[]}`, `edukasi[{id, teks, kunci, jenis?, alasan?, segmen?}]`, `disposisi{benar: pulang|kontrol|rawat|rujuk, alasanOpsi[{teks, benar, jenis, alasan?}], penjelasan{}}`, `targetWaktu[{id, label, jenis: pp|tindakan, ref, menit}]`, `catatan[]` (catatan slide yang tampil di debrief). `segmen` berbentuk `bagianId/komponenId` dari `data/cases`.
- **Jam**: detik simulasi; anamnesis +15 dtk, PF +30 dtk, pesan penunjang +30 dtk (rujuk tidak memakan waktu), tindakan +1 mnt, sekali per item; layar terbuka juga menambah waktu; "Tunggu 5 menit". Hasil penunjang muncul setelah `waktuMenit` berlalu.
- **Status**: transisi pertama yang syaratnya terpenuhi dijalankan, diulang sampai stabil (`menit`: jam ≥ menit; `tanpa`: belum diberi; `dengan`: sudah diberi). Status `akhir` tidak berubah lagi.
- **Skor**: per area = item kunci yang dikerjakan / total kunci (tindakan benar dengan dosis salah bernilai 0,5; tindakan salah/berbahaya dicatat di debrief); diagnosis = kerja (cocok lewat sinonim) + tiap DD; disposisi = pilihan + alasan. Debrief: terlewat beserta alasan/segmen dan tautan Belajar, pemeriksaan tidak perlu, tindakan buruk, target waktu, perjalanan pasien, catatan slide, satu tap memasukkan kartu segmen terkait ke Hafalan.
- **Skema pengecoh (2026-12-03)**: `tindakan[].grup` = `oksigen|cairan|obat|prosedur|monitoring|rujukan` (menggantikan `jenis`), `tipe` pada opsi yang bukan benar (`segolongan|kontraindikasi|berlebihan|usang|waktu|lain`), `dosisOpsi[{teks, benar, label?, alasan, jebakan?}]` (`jebakan`: `mg-mcg|dewasa-anak|harian-perkali|rute|frekuensi|dosis`), `waktu?{setelah?[], maksMenit?, alasan}` pada tindakan benar (diberikan sebelum `setelah` atau melewati `maksMenit` → nilai ×0,5 dan tercatat "Waktu"). `diagnosis.dd[{teks, alasan}]`, `diagnosis.pengecoh[{teks, jenis: lookalike|derajat|komplikasi|lain, alasan}]`, `diagnosis.klasifikasi?{tanya, opsi[{teks, benar, alasan}]}` (pilihan derajat terpisah, dihitung satu poin di area diagnosis). `edukasi[].alasan` + `jenis` (`mitos|keliru|berlebihan`) pada pengecoh. `disposisi.alasanOpsi[{teks, benar, jenis: tepat|ringan|berlebihan|lain, alasan}]` + `disposisi.penjelasan{pulang, kontrol, rawat, rujuk}` untuk pilihan yang salah. `tanpaBerbahaya` (teks) bila kasus memang tidak punya tindakan berbahaya yang relevan.
- **Aturan pengecoh**: tindakan 15–25 opsi dalam kelompok Oksigen & jalan napas · Cairan · Obat · Prosedur · Monitoring · Rujukan/konsultasi; opsi benar sesuai kunci slide (obat, dosis, urutan); pengecoh minimal satu per jenis yang relevan: (a) obat segolongan/mirip yang bukan pilihan, (b) obat benar dengan dosis/rute/frekuensi salah (chip dosis berisi jebakan mg vs mcg, dosis dewasa pada anak, harian vs per kali, IV vs IM/SC), (c) kontraindikasi spesifik pasien ini ("berbahaya"), (d) tidak perlu tapi tidak berbahaya, (e) praktik usang/mitos, (f) tindakan benar pada waktu salah. Diagnosis 10–15 opsi diacak tiap main: kerja + sinonim, DD slide, look-alike (dibedakan satu temuan kunci), varian klasifikasi/derajat/lokasi yang salah, komplikasi/penyerta yang belum terbukti; bila ada klasifikasi, pilihan derajat terpisah. Edukasi dan disposisi juga diberi pengecoh (mitos/keliru, terlalu ringan/berlebihan). Setiap pengecoh punya alasan; debrief menampilkan alasan setiap pengecoh yang dipilih (diagnosis: temuan pembedanya), dosis yang dipilih, banding slide yang terlewat, tindakan tidak perlu, edukasi dan disposisi yang keliru.
- **Urutan opsi**: tindakan (dalam kelompok), chip dosis, diagnosis, klasifikasi, edukasi, dan alasan disposisi diacak per sesi (seed id sesi), tetap selama sesi itu.
- **Aturan isi**: diagnosis, tata laksana, dan dosis "benar" sesuai `data/cases`; temuan slide dipakai persis, sisanya buatan AI dan konsisten; tiap segmen kunci anamnesis/PF/PP terwakili item kunci; obat berbahaya harus kontraindikasi nyata untuk pasien itu.
- **Flashcard per kasus**: tab Hafalan dihapus. Halaman kasus di Belajar punya tombol "Flashcard · N jatuh tempo" (kartu jatuh tempo lalu kartu baru hari ini, hanya kasus itu, SRS Lagi/Sulit/Bisa sama); daftar kasus menampilkan badge jumlah kartu jatuh tempo. "Masukkan ke Hafalan" di debrief membuat kartu jatuh tempo di kasusnya.
- **Validator** (`cekPasien` + `cekJumlahPasien` + `validatePasien`): jumlah minimal opsi (tindakan ≥ 15 di ≥ 3 kelompok, diagnosis ≥ 10, pengecoh edukasi ≥ 3, alasan disposisi ≥ 5 dengan opsi terlalu ringan dan berlebihan), tiap pengecoh beralasan, minimal satu tindakan berbahaya (atau `tanpaBerbahaya`), jenis pengecoh yang belum ada jadi peringatan; label 1–3 kata dan aksi di setiap baris, grup penunjang, rujukan id, segmen kunci terpetakan, pp kunci punya hasil, graf status tercapai dan punya akhir, dosis benar muncul di jawaban kasus, pasangan lab tidak bertentangan (GDP–HbA1c, Hb–Ht), gambar ada.

### Format 2: katalog universal (ala Full Code)

Rencana: `docs/plan-katalog.md`; jumlah item dan ⚠ di `docs/laporan-katalog.md`. Kasus berformat 2 (`format: 2`) memakai katalog yang sama untuk semua pasien sehingga pilihan tidak menyempit ke satu penyakit; kasus lama tetap terbaca sampai dimigrasi (saat ini k07 dan k01).
- **Katalog** `data/katalog/{anamnesis,pf,penunjang,tindakan,konsul,diagnosis,disposisi}.json`, dibangun dari tabel ringkas `tools/katalog/*.mjs` dengan `node tools/katalog/bangun.mjs` (jangan edit JSON langsung). Respons/hasil default bisa per kelompok usia (`dewasa`/`anak`/`bayi`, ambang < 1 dan < 18 tahun) dan per jenis kelamin (`L`/`P`); penunjang punya `waktuMenit`, `tersedia` per setting (puskesmas/poli/igd), dan nilai rujukan; obat punya rute dan chip dosis dewasa/anak.
- **Data kasus** hanya override yang merujuk id katalog: `setting`, `identitas`, `laporanAwal`, `rps`, `anamnesis`/`pf`/`penunjang` (`jawab`/`temuan`/`hasil`, `kunci`, `segmen`), `tindakan` (`nilai` benar/netral/salah/berbahaya, `dosis`, `rute`, `alasan`, `waktu`, `respons`), `konsul` (`nilai`, `cito`), `diagnosis` (`final`, `dd`, `penyerta`, `pengecoh`, `klasifikasi`), `disposisi` (`benar`, `penjelasan`), `status`, `targetWaktu`, `catatan`. Yang tidak di-override memakai default katalog.
- **Tampilan**: kartu laporan awal + Mulai; header pasien + "Log kasus" (timeline bertimestamp) + toggle "Tampilkan skor" (default mati). Tab: Pasien · PF · Stabilisasi · Penunjang · Tindakan & Obat · Konsul · Differential · Disposisi. Kategori bisa dibuka + kotak cari; penunjang yang tidak tersedia di setting ditandai; hasil muncul di panel "Hasil" (kolom kanan di layar ≥ 1000 px, di atas daftar di HP). Differential = pilih semua yang mungkin; Disposisi = diagnosis final dari differential, klasifikasi, disposisi.
- **Skor** (`skorKatalog`): per area = kunci yang dikerjakan; item tidak perlu −0,25, salah −0,5, berbahaya −1; dosis/waktu salah, DD dan penyerta terlewat, pengecoh, diagnosis final dan klasifikasi, konsul, disposisi, target waktu. Debrief menautkan ke segmen Belajar dan satu tap memasukkan yang terlewat ke flashcard kasus itu.
- **Validator** (`cekKatalog`, `cekPasien2`): semua id override ada di katalog, kunci penunjang punya hasil abnormal atau `normal: true`, dosis benar ada di chip katalog dan di jawaban `data/cases`, default lengkap untuk tiap kelompok usia, pasangan konsistensi (kasus DM wajib override GDS, GDP, HbA1c; override DPL wajib override Hb POCT), pasangan lab tidak bertentangan, graf status tercapai.

## Progres, pindah device, versi

- `localStorage`: `kompre_v1` (progres), `kompre_sesi` (sesi berjalan, tidak disinkron), `kompre_theme`, `kompre_psync`, `kompre_short`.
- Penggabungan antar-device selalu lewat fungsi murni `mergeState` (gabungan; yang terbaru menang; reset tidak "hidup lagi").
- **Pindah Device:** kode 8 karakter lewat `POST https://recall-sync.farelldwipa.workers.dev/s`, dengan link panjang + QR sebagai cadangan.
- **Sync pribadi:** ketik persis `syncdevice` di kolom cari. `GET/PUT <worker>/kompre`, header `Authorization: Bearer`, `X-Enc: gzip|none`, protokol sama dengan path `/pt` di pt-study. Token hanya di localStorage.
- **Versi:** `APP_VERSION` di `index.html`, `version.json`, dan `?v=` script harus sama (`YYYY-MM-DD-N`); banner "Muat ulang" bila berbeda.

## Tampilan

Gaya mengikuti pt-study (Inter, kartu, slate) dan prinsip apple-design, tetapi CSS sendiri tanpa Tailwind CDN **[Claude]**. Light/dark (ikut sistem, bisa diganti). Satu kolom di HP; di laptop daftar kasus di samping isi. Gambar bisa diketuk untuk diperbesar.

Footer (di akhir halaman, tidak menempel): *"Disusun dari catatan kasus angkatan sebelumnya"*.

Disclaimer selalu tampil di atas: *"Kunci berasal dari catatan angkatan sebelumnya, bisa berbeda dengan penguji atau guideline terbaru. Bagian berlabel 'Tambahan' dibuat AI dan belum diverifikasi."*

## Risiko dan hal yang butuh kamu

1. **Path `/kompre` di Worker.** Kamu menempel sendiri dari `docs/worker-patch.md` (Task 17).
2. **Publik:** gambar eksternal tidak ikut tayang, tetapi teks catatan (termasuk poin yang disalin dari tabel) publik.
3. **Bagian tambahan** bisa salah. Periksa daftarnya sebelum dibagikan.
4. Batas ukuran `/s` belum diketahui; diuji di Fase 3.
