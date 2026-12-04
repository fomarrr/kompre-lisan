# Analisis UX Kompre Lisan (sebelum revamp)

Tanggal: 2026-12-04 · versi yang diuji: `2026-12-04-2` · tidak ada kode aplikasi yang diubah.

> **Keputusan pemilik (2026-12-04):** tanpa perubahan fitur, struktur, atau tab. Yang diterapkan hanya tampilan: disamakan dengan Recall UKMPPD (versi `2026-12-04-3`, token di `docs/desain-token.md`). Opsi A–C di bawah tetap sebagai catatan.

**Metode.** Situs dijelajahi di server lokal pada 390 × 844 dan 1440 × 900, terang dan gelap, dengan penyimpanan kosong (origin `localhost`, jadi seperti pengguna baru) dan dengan jam digeser (`?now=+2d`). Kode `js/app.js`, `index.html`, dan `js/core.js` dibaca. Recall UKMPPD (`~/Developer/nottest`) dibaca saja sebagai pembanding. Skill yang dipakai: superpowers:brainstorming (menyusun opsi), apple-design (wayfinding, feedback, konsistensi, kesederhanaan), dan ui-ux-pro-max (prioritas: sentuhan, navigasi, state, tata letak). Skill frontend-design tidak terpasang.

Jumlah ketukan dihitung tanpa mengetik. "Layar" = tinggi viewport HP 844 px.

---

## 1. Lima masalah terbesar

1. **Tidak ada "langkah berikutnya".**
   - Beranda hanya menu tiga ubin dan angka progres yang tidak bisa diklik.
   - Pengguna yang kembali besok melihat "N kartu jatuh tempo", tetapi tidak ada tombol untuk mengulangnya. Kartu tersebar per kasus, jadi ia harus membuka Belajar, memindai lencana di 33 kasus, membuka tiap kasus, lalu menggulir ke atas untuk menekan Flashcard. Polanya terulang per kasus.
   - Sesi Pasien yang belum selesai tidak muncul di Beranda.
2. **Halaman kasus di Belajar terlalu panjang dan tanpa peta.**
   - Kasus k01 di HP setinggi 12.421 px (±15 layar): 12 bagian, sekitar 100 segmen.
   - Tidak ada daftar isi atau lompat bagian.
   - Tombol Flashcard hanya ada di kartu atas, jadi setelah selesai membaca pengguna harus menggulir 15 layar ke atas.
   - Lima tombol di atas berbobot sama, termasuk dua "Buka semua" (tingkat kasus dan bagian) dan dua label tutup yang berbeda ("Tutup semua" / "Tutup lagi").
3. **Tiga mode memakai bahasa dan pola yang berbeda.**
   - **Kosakata nilai:** Simulasi memakai Ingat/Sebagian/Lupa, flashcard Lagi/Sulit/Bisa, Pasien memakai skor kritis/rekomendasi.
   - **Debrief:** Simulasi memakai cincin + skor per bagian; Pasien memakai % + "Sudah baik/Perlu diperbaiki" + kategori.
   - **Waktu:** Simulasi masih memakai biaya waktu simulasi ("⏱ 15 dtk", "waktu simulasi 36:19"), padahal Pasien sudah memakai timer nyata.
   - **Tombol ulang:** "Ujian lagi" vs "Ulangi kasus".
   - **Banner sesi tertunda:** ada di tempat berbeda dan bentuknya berbeda.
4. **Ergonomi HP di dalam sesi.**
   - **Pasien:** dari 9 tab hanya 4 yang terlihat. Disposisi, yang kini wajib, ada di luar layar. Saat mengetik di kotak cari, keyboard menutupi Rekap, sehingga jawaban pasien tidak terlihat sampai keyboard ditutup.
   - **Simulasi:** tombol paling menonjol sejak awal adalah "Selesai bagian" (pil putih kanan atas), sebelum ada yang dikerjakan. Satu ujian butuh minimal **204 ketukan** (k03, 59 segmen).
   - **Header halaman konten:** dua baris setinggi 121 px (14% layar) dan menempel.
5. **Pengguna baru dan berbagi tidak dipandu.**
   - Tidak ada "Cara pakai". Disclaimer memakan ±180 px di layar pertama HP.
   - "Pindah Device" adalah tombol merah paling mencolok di header, padahal aksinya jarang. Begitu dibuka, ia langsung mengunggah progres untuk membuat kode.
   - Tidak ada cara membagikan situs. Satu-satunya tombol "Bagikan link" ada di Pindah Device dan membagikan **progres**, bukan situs.
   - Dua dari tiga ubin Beranda memakai ikon yang sama.

---

## 2. Temuan per perjalanan

Prioritas: **T** tinggi, **S** sedang, **R** rendah.

### a. Pengguna baru pertama kali membuka situs

Langkah: buka situs (0) → baca disclaimer → tutup disclaimer (1) → pilih salah satu ubin (1).

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| a1 | Tidak ada penjelasan urutan pakai. Tiga ubin setara tanpa saran "mulai dari sini"; deskripsinya memakai istilah internal ("segmen", "nilai ingatanmu"). | T | Kartu sambutan sekali tampil: tiga langkah (Pelajari kasus → Ulang kartu → Uji diri), satu tombol "Mulai dengan kasus pertama", dan tautan "Sudah belajar di perangkat lain? Terima progres" (pola Recall). |
| a2 | Disclaimer penuh ±180 px di HP mendorong ubin ke bawah lipatan; hanya 1½ ubin yang terlihat. | S | Satu baris ringkas + "Selengkapnya". Versi panjang di Cara pakai dan Pengaturan. Tetap selalu tampil sesuai aturan. |
| a3 | Progres "0/33 · 0 · 0 · 0/2717" untuk pengguna baru adalah empat nol tanpa arti. | R | Sembunyikan statistik sampai ada aktivitas; ganti dengan kartu sambutan. |
| a4 | Simulasi Ujian dan Pasien memakai ikon yang sama (gelembung chat). | R | Ikon berbeda: buku, mikrofon/penguji, stetoskop. |
| a5 | Header HP dua baris (nama + 3 tombol, lalu tab). "Pindah Device" merah adalah elemen paling menonjol. | S | Pindah Device masuk ke Pengaturan (pola Recall: "Kirim progres / Terima progres"). Header tinggal nama, tab, tema, pengaturan. |

### b. Mempelajari satu kasus di Belajar sampai flashcard-nya

Langkah: Belajar (1) → pilih kasus (1) → buka segmen (≈100 ketukan, atau "Buka semua" per bagian 12×, atau sekali di atas) → gulir 15 layar ke atas → Flashcard (1) → tiap kartu: Tampilkan + nilai (2) × 20 = 40 → Selesai → Kembali (1). **±56 ketukan dengan "Buka semua" per bagian.**

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| b1 | Halaman 12.421 px tanpa daftar isi; posisi dan sisa materi tidak terlihat. | T | Indeks bagian: chip yang bisa digulir di bawah kartu kasus (HP) atau kolom kiri menempel (laptop), dengan progres per bagian (mis. "Anamnesis 4/12"). |
| b2 | Flashcard hanya bisa dimulai dari atas. Saat pengguna selesai membaca (di bawah), tidak ada ajakan berikutnya. | T | Kartu penutup di akhir halaman: "Selesai membaca? Ulang 20 kartu kasus ini" + "Tandai sudah dipelajari" + "Uji kasus acak". |
| b3 | Lima tombol setara di kartu kasus; "Buka semua" muncul dua kali; "Tutup semua" vs "Tutup lagi". | S | Satu aksi utama (Flashcard). Lainnya ke menu "⋯" atau baris sekunder. Seragamkan menjadi "Buka semua / Tutup semua" di tiap bagian. |
| b4 | Placeholder "Ketuk untuk membuka" dengan bar abu-abu memenuhi layar; mudah dikira sedang memuat. | S | Label + satu baris petunjuk ("Ingat dulu, lalu ketuk"), tanpa bar skeleton yang mirip loading. |
| b5 | Di laptop daftar 33 kasus 400 px selalu tampil di kiri saat membaca; kolom kiri tidak membantu navigasi dalam kasus. | S | Saat kasus terbuka, kolom kiri menjadi indeks bagian kasus itu; daftar kasus bisa dibuka lewat "Daftar kasus". |
| b6 | Tag topik ("endokrin-metabolik") tampil di Belajar. Boleh di Belajar, tetapi jangan sampai ikut ke kartu yang dipakai Simulasi. | R | Pertahankan hanya di Belajar; dokumentasikan. |
| b7 | Flashcard menampilkan petunjuk keyboard di HP; letak tombol nilai bergeser sesuai panjang jawaban. | R | Petunjuk keyboard hanya untuk pointer halus; tombol nilai di posisi tetap setelah jawaban (bukan bar menempel). |

### c. Simulasi ujian lisan satu kasus sampai debrief

Langkah: Simulasi (1) → Mulai ujian (1) → per segmen: buka (1) + Cek (1) + nilai (1) → Selesai bagian × 12 → kartu temuan Penguji (OK, 1) → putaran lanjutan → debrief. **Diukur: 204 ketukan minimum** untuk k03 (46 segmen + 13 tambahan).

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| c1 | "Selesai bagian" berwarna paling kontras sejak awal, sebelum ada yang dinilai; mudah terlewat bagian. | T | Tombol sekunder sampai semua segmen dinilai. Setelah itu baru jadi utama ("Lanjut ke Pemeriksaan fisik →"). |
| c2 | Masih memakai jam simulasi dan biaya per segmen ("⏱ 15 dtk", "waktu simulasi 36:19"), berbeda dengan Pasien yang memakai timer nyata. | T | Samakan: timer nyata mm:ss dengan target opsional, hapus biaya per segmen. |
| c3 | Tiga ketukan per segmen. Setelah Cek, pengguna harus memilih Ingat/Sebagian/Lupa sebelum lanjut. | S | Setelah nilai, otomatis buka segmen berikutnya yang belum dinilai (sudah disorot, tetapi belum dibuka). Pertimbangkan "Cek semua" untuk pengguna yang menjawab lisan. |
| c4 | Kosakata nilai berbeda dengan flashcard (Ingat/Sebagian/Lupa vs Lagi/Sulit/Bisa). | S | Satu kosakata di seluruh situs, mis. Lupa · Sebagian · Ingat (urutan kiri ke kanan sama, warna sama). |
| c5 | Temuan bagian muncul sebagai dialog modal yang harus di-OK; terasa seperti peringatan. | S | Tampilkan sebagai kartu "Penguji:" di halaman (seperti temuan segmen), tanpa modal. |
| c6 | Debrief berbeda bentuk dengan debrief Pasien; segmen Ingat tidak masuk SRS; aksi "Masukkan ke flashcard" tidak menonjol. | S | Komponen debrief bersama (lihat d5): kartu atas, Sudah baik / Perlu diperbaiki, baris per bagian → detail, tombol bawah yang sama. |
| c7 | Setelah ujian header muncul lagi, dan "Ujian lagi" langsung memulai kasus baru tanpa ringkasan pilihan sebelumnya. | R | "Ujian lagi (pengaturan sama)" + tautan "Atur ujian". |

### d. Mode Pasien satu kasus akut sampai debrief

Langkah: Pasien (1) → kasus (1) → target (opsional 1) → Mulai (1) → tiap aksi: tab (1) + ketik + Enter → obat: + rute + dosis + Berikan (3) → Konsul/Differential/Disposisi (geser tab, 1–2) → diagnosis final + klasifikasi + disposisi (3–4) → Selesai (1) + konfirmasi (1) → debrief → detail kategori (1). **±35–50 ketukan untuk kasus akut.**

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| d1 | Di HP hanya 4 dari 9 tab terlihat; Disposisi (wajib) di luar layar; tab digeser horizontal. | T | Kelompokkan jadi 3 langkah: **Periksa** (Pasien, PF, Penunjang) · **Tangani** (Stabilisasi, Obat, Edukasi, Konsul) · **Putuskan** (Differential, Disposisi). Subtab di dalamnya, atau satu kotak cari lintas kategori. |
| d2 | Keyboard HP menutupi Rekap; respons pasien tidak terlihat saat mengetik. | T | Tampilkan respons terakhir tepat di bawah kotak cari ("Pasien: …") selama ±4 detik atau sampai aksi berikutnya. Rekap tetap riwayat lengkap. |
| d3 | Header sesi berisi timer, TTV, chip stase/setting/AI, Log kasus, toggle skor, keluhan, lalu tab: kotak cari baru di y ≈ 394 px. | S | Ringkas: TTV satu baris yang bisa dilipat, chip dipindah ke laporan awal, Log kasus dan skor ke menu "⋯". |
| d4 | Penolakan (IV belum terpasang) dan isian wajib sudah baik, tetapi "Selesai" di header tidak menunjukkan berapa isian yang kurang. | R | Lencana kecil di Selesai ("2 belum diisi"). |
| d5 | Debrief Pasien sudah ringkas dan jelas: jadikan pola untuk Simulasi. | S | Ekstrak menjadi komponen bersama. |

### e. Kembali besok: melanjutkan progres, kartu jatuh tempo

Langkah: Beranda (lihat "N kartu jatuh tempo", tidak bisa diklik) → Belajar (1) → pindai lencana di daftar 33 kasus → kasus (1) → Flashcard di atas (1) → ulang → Kembali (1) → kasus berikutnya … **3–4 ketukan tambahan per kasus**, ditambah memindai.

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| e1 | Tidak ada "ulang semua kartu jatuh tempo". Aturan "flashcard per kasus" membuat review harian terpecah. | T | Tombol Beranda "Ulang kartu · N" yang memutar antrean jatuh tempo **semua kasus** (SRS tetap per kartu; kartu tetap milik kasusnya dan tetap bisa dimulai dari halaman kasus). Ini bukan tab Hafalan baru. |
| e2 | Sesi tertunda: Beranda hanya memberi tahu ujian Simulasi, tidak sesi Pasien. | S | Satu kartu "Lanjutkan" di Beranda untuk sesi apa pun (Simulasi/Pasien/kartu), dengan tombol Buang di detail. |
| e3 | Tidak ada jejak "terakhir dibuka". | S | "Lanjutkan membaca: Perempuan 55 tahun… (Anamnesis)" di Beranda. |
| e4 | Hasil Simulasi tidak memengaruhi kartu kecuali pengguna menekan "Masukkan ke flashcard". | R | Tetap manual (sesuai keputusan), tetapi tampilkan sebagai aksi utama debrief bila ada yang lemah. |

### f. Pindah Device dan sync

Langkah: Pindah Device (1) → modal langsung membuat kode (unggah progres) → QR/kode → di perangkat lain: Pindah Device (1) → ketik kode → Gabung (1).

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| f1 | Membuka modal langsung mengunggah progres untuk membuat kode, padahal pengguna mungkin hanya ingin **menerima**. | T | Dua pilihan dulu: "Kirim progres dari perangkat ini" dan "Terima progres". Kode baru dibuat setelah memilih Kirim (pola Recall). |
| f2 | Tombol header merah untuk aksi yang jarang; nama "Pindah Device" campur bahasa. | S | Pindah ke Pengaturan → "Pindah perangkat"; tetap tersedia di kartu sambutan untuk pengguna baru. |
| f3 | Penjelasan "digabung, yang terbaru menang" sudah baik. | – | Pertahankan. |
| f4 | Sync pribadi hanya lewat `syncdevice` di cari Belajar; kotak cari Pasien tidak mengenalinya. | R | Cukup didokumentasikan (fitur pemilik). |

### g. Membagikan situs ke teman

Langkah: salin URL dari bilah alamat → teman membuka Beranda.

| # | Temuan | P | Rekomendasi |
|---|---|---|---|
| g1 | Tidak ada tombol bagikan situs. "Bagikan link" di Pindah Device membagikan **progres** pribadi; berisiko salah kirim. | T | "Bagikan situs" di Pengaturan/Cara pakai (`navigator.share` dengan URL dasar, tanpa progres). Ganti label tombol progres menjadi "Kirim kode progres". |
| g2 | Teman baru tidak mendapat panduan (lihat a1). | T | Kartu sambutan + "Cara pakai" seperti `BACA DULU.txt` di Recall. |
| g3 | Tidak ada pratinjau tautan (judul/deskripsi/og:image). | R | Tambah meta Open Graph (ikon sudah ada). |

---

## 3. Temuan per halaman

| Halaman | Temuan | P | Rekomendasi |
|---|---|---|---|
| Header (semua) | 2 baris di HP (121 px, menempel); Pindah Device merah; nama situs = tautan Beranda yang tersembunyi. | S | Satu baris: nama · tab · ⚙. Beranda sebagai tab eksplisit ("Hari ini") atau nama yang jelas bisa diketuk. |
| Beranda | Menu statis; statistik tidak bisa diklik; tidak ada lanjutkan/jatuh tempo. | T | Lihat Opsi A. |
| Belajar, daftar | Cari + filter stase baik. Status hanya titik hijau dan lencana; tidak ada filter "jatuh tempo" atau "belum dipelajari". | S | Chip filter: Semua · Belum · Jatuh tempo. |
| Belajar, kasus | Lihat b1–b5. | T | Indeks bagian + kartu penutup. |
| Flashcard | Bersih. Kosakata nilai beda; petunjuk keyboard di HP. | R | c4, b7. |
| Simulasi, setup | Satu tombol besar + "Atur ujian (opsional)": pola baik (sama dengan Recall). Daftar "Pilih kasus" memuat vignette panjang. | R | Pertahankan; ringkas daftar pilihan. |
| Simulasi, ujian | c1–c5. | T | |
| Simulasi, debrief | c6. | S | Komponen debrief bersama. |
| Pasien, daftar | Grid laptop sudah baik. Belum ada filter stase/setting/akut, dan judul kasus Pasien berbeda dengan judul di Belajar (inisial + keluhan). | S | Filter chip (Akut, stase); pertahankan format inisial. |
| Pasien, sesi | d1–d3. | T | |
| Pasien, debrief | Sudah menjadi pola terbaik di situs. | – | Jadikan acuan. |
| Pengaturan | Isi sedikit (tambahan AI, kartu baru/hari, penyimpanan, versi, reset). | R | Tambah Pindah perangkat, Bagikan situs, Cara pakai. |
| State | Kosong dan error ada di daftar (pesan "Tidak ada kasus yang cocok…"). "Memuat…" di Pasien baik. Tidak ada state "selesai hari ini" di Beranda. | S | Pesan selesai: "Semua kartu hari ini beres. Coba simulasi satu kasus?" |

---

## 4. Analisis lintas halaman

**Arsitektur informasi.**
- Tiga mode + flashcard per kasus logis bagi pembuatnya, tetapi bagi pengguna kartu itu tersembunyi di dalam Belajar: tidak ada tempat di tingkat atas untuk "mengulang".
- Hubungan antar mode tidak terlihat. Kasus yang sama muncul di Belajar (judul), Simulasi (tanpa judul, disengaja), dan Pasien (inisial + keluhan).

**Hierarki.**
- Kartu kasus Belajar dan header Pasien menumpuk banyak elemen setara.
- Debrief Pasien adalah contoh hierarki yang benar: satu angka besar, ringkasan, lalu detail lewat chevron.

**Konsistensi.**
- Kosakata nilai, bentuk debrief, waktu, dan banner tertunda berbeda (masalah #3).
- Letak "Selesai": kanan atas di Simulasi dan Pasien, tetapi bentuknya berbeda.
- Tombol "Kembali" berlabel beragam: "Daftar kasus", "Simulasi", "Pasien", "Kembali".

**Beban kognitif.**
- Halaman kasus 15 layar.
- Pasien punya 9 tab dan 6 kotak cari dengan placeholder berbeda.
- Simulasi minimal 204 ketukan untuk satu ujian penuh.

**Feedback dan state.**
- Toast dan Rekap di Pasien baik.
- Tidak ada indikator progres membaca di Belajar.
- Simulasi tidak memberi tahu sisa bagian kecuali dari bar segmen tipis di atas.

**Alur kembali/keluar.**
- Back browser berfungsi karena rute hash, dan sesi tersimpan.
- Keluar dari ujian/Pasien memakai tombol kiri atas "Keluar" (konsisten).

**HP.**
- Aksi utama berada di atas (jauh dari jempol), tetapi aturan melarang bar menempel di bawah.
- Solusinya: aksi utama di akhir konten (kartu penutup) dan respons di dekat kotak input.
- Target sentuh tab Pasien (tinggi ±40 px) sedikit di bawah 44 px.

**Heuristik Nielsen (ringkas).**

| Heuristik | Status | Catatan |
|---|---|---|
| 1 Visibilitas status | Sedang | Progres membaca, kartu jatuh tempo, dan sesi tertunda kurang terlihat. |
| 2 Cocok dengan dunia nyata | Baik | Bahasa klinis tepat; "segmen" dan "Tambahan" perlu penjelasan. |
| 3 Kontrol dan kebebasan | Baik | Keluar, Buang, dan Kembali ada. Pindah Device langsung mengunggah. |
| 4 Konsistensi | Lemah | Masalah #3. |
| 5 Pencegahan error | Membaik | Isian wajib dan prasyarat IV baru. "Selesai bagian" terlalu menonjol. |
| 6 Kenali, bukan ingat | Sedang | Pasien sengaja tanpa daftar; Belajar tanpa indeks. |
| 7 Fleksibilitas | Baik | Keyboard di flashcard, Atur ujian opsional. |
| 8 Estetika minimal | Sedang | Kartu kasus dan header Pasien padat. |
| 9 Pemulihan error | Baik | Pesan kosong dan error jelas. |
| 10 Bantuan | Lemah | Tidak ada Cara pakai. |

---

## 5. Perbandingan dengan Recall UKMPPD

| Pola Recall | Di Kompre Lisan | Saran |
|---|---|---|
| Beranda "Hari ini": satu tombol **Mulai belajar** + tautan "Atur sesi sendiri" | Menu tiga ubin | **Samakan** (Opsi A). |
| Onboarding singkat (target) + "Terima progres" di layar pertama | Tidak ada | **Samakan** versi ringan (tanpa target tanggal). |
| "Cara pakai" berupa satu lembar fitur | Tidak ada | **Samakan.** |
| Pindah perangkat di Pengaturan: Kirim / Terima, kode dibuat setelah memilih Kirim | Tombol header merah, langsung membuat kode | **Samakan.** |
| Sheet bawah di HP / dialog di laptop | Modal tengah | Opsional; sheet bawah boleh karena bukan bar menempel permanen. |
| "Lanjut" mode terakhir | Tidak ada | **Samakan** sebagai kartu Lanjutkan. |
| Laptop "Hari ini" dua kolom (rencana · progres) | Beranda satu kolom | Samakan pada Opsi A. |
| Nilai kartu Lupa / Sulit / Ingat / Mudah | Lagi / Sulit / Bisa | Pertimbangkan menyamakan kosakata agar teman yang memakai keduanya tidak bingung. |
| Streak, heatmap, target harian | Tidak ada | Tidak perlu sekarang (jangan menambah fitur tanpa diminta). |

---

## 6. Opsi arah perombakan

Wireframe: buka `docs/wireframe/index.html`. Tiap opsi menggambar Beranda, halaman kasus, sesi Pasien, dan debrief, versi HP plus Beranda laptop. Tidak ada bar yang menempel di bawah.

### Opsi A: Beranda "Hari ini" (pola Recall), struktur tetap

**Navigasi:** tab Hari ini · Belajar · Simulasi · Pasien (4 tab); Pindah perangkat ke Pengaturan.

**Beranda (Hari ini):**
- kartu Lanjutkan (sesi tertunda / terakhir dibaca);
- **Ulang kartu · N** (semua kasus);
- "Uji kasus acak" dan "Pasien acak";
- progres ringkas;
- untuk pengguna baru: kartu sambutan + Terima progres.

**Halaman kasus:** indeks bagian (chip di HP, kolom kiri di laptop), satu aksi utama, kartu penutup "Ulang kartu kasus ini".

**Pasien:** tab dikelompokkan Periksa · Tangani · Putuskan; respons terakhir di bawah kotak cari.

**Debrief:** satu komponen untuk Simulasi dan Pasien.

- **Kelebihan:**
  - Perubahan paling kecil.
  - Menyelesaikan masalah #1, #2, dan #5 langsung.
  - Teman pemakai Recall langsung paham.
  - Rute dan id tidak berubah.
- **Kekurangan:**
  - Tiga mode tetap terpisah, dan hubungannya masih harus dijelaskan.
  - Empat tab di HP lebih sempit (masih muat di 390 px).

### Opsi B: Kasus sebagai pusat

**Navigasi:** Beranda · Kasus · Riwayat.

**Halaman kasus:** satu tempat untuk semua mode kasus itu, dengan tab Pelajari · Kartu · Pasien · Riwayat. Simulasi lisan acak tetap dimulai dari Beranda.

- **Kelebihan:**
  - Hubungan antar mode jelas.
  - Progres per kasus terkumpul di satu tempat.
  - Cocok untuk belajar per stase.
- **Kekurangan:**
  - **Bertentangan dengan aturan "Simulasi tidak menampilkan judul/diagnosis"** bila ujian dimulai dari halaman kasus. Simulasi harus tetap acak dari Beranda, sehingga modelnya tidak murni.
  - Pasien dari halaman kasus juga membocorkan diagnosis.
  - Perombakan rute besar; risiko migrasi.

### Opsi C: Dua ruang, Belajar dan Latihan

**Navigasi:** Hari ini · Belajar · Latihan.

**Latihan:** menggabungkan Simulasi Ujian dan Pasien sebagai dua format ("Ujian lisan" dan "Pasien"), dengan satu layar mulai (format, stase, target waktu), satu riwayat, dan satu debrief.

- **Kelebihan:**
  - Model mental paling sederhana: baca lalu uji diri.
  - Konsistensi paling tinggi.
  - Riwayat dan skor menyatu.
- **Kekurangan:**
  - Perombakan terbesar: dua mesin sesi berbeda harus berbagi setup dan debrief.
  - Pasien kehilangan "rumah" sendiri; perlu menyatukan skala skor yang berbeda (segmen vs kritis/rekomendasi).

---

## 7. Rekomendasi

**Opsi A, ditambah dua bagian dari C: debrief bersama dan kosakata nilai yang seragam.**

- Masalah terbesar (tidak tahu harus apa, kartu jatuh tempo tersebar, halaman kasus tanpa peta) diselesaikan oleh Beranda "Hari ini" dan indeks bagian. Keduanya tidak menyentuh id, key storage, atau rute yang ada.
- Pola ini sudah dikenal teman-teman dari Recall UKMPPD (aturan Familiarity apple-design: pakai yang sudah dikenal).
- Opsi B melanggar aturan anti-bocor. Opsi C bisa dicapai bertahap setelah A, dengan menyatukan debrief lebih dulu.

**Urutan kerja yang disarankan kalau Opsi A dipilih:**
1. Beranda Hari ini + Ulang kartu semua kasus + Lanjutkan.
2. Indeks bagian + kartu penutup di halaman kasus.
3. Pindah perangkat ke Pengaturan (Kirim/Terima) + Bagikan situs + Cara pakai.
4. Simulasi: timer nyata, "Selesai bagian" sekunder, temuan tanpa modal.
5. Debrief bersama + kosakata nilai.
6. Pasien: tab dikelompokkan + respons di bawah kotak cari.

**Yang perlu Anda putuskan:** opsi mana. Kalau A, apakah tombol "Ulang kartu · N" lintas kasus di Beranda boleh. Ini bukan tab Hafalan, tetapi memang antrean global.
