# Laporan segmen

Pembagian jawaban tiap bagian menjadi segmen (komponen) dan temuan, mengikuti aturan *Segmen* di `CLAUDE.md`. Per kasus: daftar segmen per bagian (label; "+temuan" = punya temuan pasien), jumlah baris yang dipindah ke temuan, dan catatan keputusan. **⚠ = masih meragukan, mohon dicek.**

Label k03–k33 dibuat baru (sebelumnya belum ada segmen). Untuk k01 dan k02, perubahan dari pembagian lama dicatat di bawah kasusnya.

## Ringkasan

33 kasus, 1589 segmen, 115 baris dipindah ke temuan (termasuk temuanBagian). Angka termasuk bagian tambahan AI.

Aturan tambahan yang diputuskan saat menyusun:
- Bila sumber hanya mencatat hasil tanpa teks kunci (mis. "TD 140/90", "JVP 5+2"), segmen dibuat **tanpa teks kunci**: labelnya adalah yang harus diminta, dan hasilnya jadi temuan. Belajar menampilkan "Sumber hanya mencatat hasilnya; kuncinya adalah meminta …". Segmen seperti ini tidak dibuat jadi kartu Hafalan.
- Baris yang mencampur kunci dan jawaban pasien dalam satu kalimat tetap kunci (teks tidak boleh diubah) dan ditandai ⚠.
- Angka pasien di alasan diagnosis, hitungan yang diminta pertanyaan ("hitung kebutuhan…"), dan pembacaan EKG/deskripsi luka yang diminta pertanyaan tetap kunci.
- Pertanyaan berbentuk "sebutkan N prinsip/langkah" memakai label bernomor ("Prinsip 1–2", "Langkah 3–5") supaya nama prinsip tidak bocor.
- Baris yang hanya judul tebal boleh tidak dipakai; judul yang berisi kunci (mis. nama diagnosis, "Hindari alergen") tetap dimasukkan ke segmen.

| Kasus | Segmen | Baris temuan |
|---|---:|---:|
| k01 | 70 | 0 |
| k02 | 64 | 16 |
| k03 | 59 | 14 |
| k04 | 76 | 3 |
| k05 | 45 | 1 |
| k06 | 50 | 3 |
| k07 | 55 | 1 |
| k08 | 50 | 7 |
| k09 | 48 | 4 |
| k10 | 37 | 0 |
| k11 | 47 | 6 |
| k12 | 35 | 1 |
| k13 | 53 | 10 |
| k14 | 43 | 2 |
| k15 | 37 | 11 |
| k16 | 60 | 1 |
| k17 | 43 | 3 |
| k18 | 42 | 6 |
| k19 | 44 | 1 |
| k20 | 38 | 0 |
| k21 | 49 | 1 |
| k22 | 40 | 0 |
| k23 | 54 | 0 |
| k24 | 55 | 2 |
| k25 | 55 | 4 |
| k26 | 42 | 1 |
| k27 | 46 | 6 |
| k28 | 49 | 0 |
| k29 | 36 | 1 |
| k30 | 38 | 4 |
| k31 | 33 | 0 |
| k32 | 43 | 6 |
| k33 | 53 | 0 |
| **Total** | **1589** | **115** |

## Daftar ⚠

- **k01**: ⚠ Id komponen k01 berubah arti; kartu Hafalan komponen k01 yang sudah pernah dinilai mulai dari jadwal yang tidak sesuai isi baru.
- **k01**: ⚠ Label golongan obat (Sulfonilurea, Penghambat glukosidase alfa) memberi tahu golongan yang ada di kunci; dibiarkan karena penguji biasa bertanya per golongan.
- **k01**: ⚠ Kalimat pengantar "Kerangka jawaban…" ikut di segmen Aspek personal karena bukan data pasien dan bukan judul.
- **k02**: ⚠ Id komponen k02 berubah arti; kartu Hafalan komponen k02 yang sudah pernah dinilai mulai dari jadwal yang tidak sesuai isi baru.
- **k02**: ⚠ Baris "RPSos: pekerjaan, stressor di pekerjaan? BPJS" ada di blok hasil tetapi berbentuk pertanyaan; dijadikan kunci segmen Riwayat sosial dan pembiayaan. "Merokok? Iya, berapa banyak, sejak kapan" dan "Usia berapa? Ada jantung juga kah?" campuran hasil dan pertanyaan; dijadikan temuan.
- **k02**: ⚠ Sumber tidak punya kunci "ukur BB/TB/IMT"; BB/TB dan IMT pasien ditempel ke segmen Antropometri (kuncinya lingkar perut).
- **k02**: ⚠ Angka pasien di alasan diagnosis (TG 250, GDP 125, IMT 24,8, LP 92) tetap di kunci karena pertanyaannya "beserta alasannya".
- **k03**: ⚠ Label "Kriteria mayor dan minor" dipilih supaya nama kriteria (yang menyebut gagal jantung) tidak bocor.
- **k03**: ⚠ Baris 0–11 hanya berisi hasil (KU, TTV, antropometri, JVP, jantung, paru) tanpa teks kunci; jadi segmen tanpa teks kunci (labelnya = yang harus diminta) dengan hasilnya sebagai temuan.
- **k03**: ⚠ BNP 35 / NT-proBNP 125 pg/mL dibaca sebagai nilai batas, bukan hasil pasien; tetap kunci.
- **k04**: ⚠ Baris hasil "Gejala yang sudah sangat spesifik ke TB. Diare kronik 2 bulan…" mencampur TB dan diare; ditempel ke segmen Diare.
- **k04**: ⚠ "Paru: normal di kasus" dan "nyeri tekan/lepas … (di kasus tidak)" memuat hasil pasien di dalam baris kunci; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **k05**: ⚠ Data pasien yang memenuhi kriteria (kaku 20 menit, LED 25, RF 1:80) tetap kunci karena pertanyaannya "kriteria yang dipenuhi".
- **k06**: ⚠ Baris Mata–Ekstremitas tetap kunci karena pertanyaannya "temuan apa yang diharapkan".
- **k07**: ⚠ Pembacaan EKG pasien (irama, ST elevasi, kesimpulan) tetap kunci karena pertanyaannya "laporkan interpretasinya"; gambar EKG-nya adalah temuan dari penguji.
- **k08**: ⚠ "(jarang)", "(sering)", dan "(1, buruh)" adalah jawaban pasien di dalam baris kunci; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **k08**: ⚠ "Cek HELLP syndrome: hepatomegali tidak ada, edema tidak ada" mencampur kunci dan hasil; tetap kunci.
- **k08**: ⚠ "dipstick negatif" pada baris urin tetap kunci (satu baris dengan nama pemeriksaan).
- **k09**: ⚠ "serviks terbuka (terbuka); jaringan konsepsi (ada)" memuat hasil di dalam baris kunci; tetap kunci.
- **k10**: ⚠ Hitungan dengan angka pasien (28 − 2 = 26 minggu) satu baris dengan rumus TFU; tetap kunci karena pertanyaannya meminta interpretasi TFU.
- **k11**: ⚠ "Keluhan lain (semua −)" dan "HT/DM tidak tahu … tidak pernah ANC" memuat jawaban pasien di dalam baris kunci; tetap kunci.
- **k13**: ⚠ Pertanyaan sumber berbunyi "Apa temuannya?", tetapi mengikuti aturan, hasil PF tetap temuan, bukan kunci.
- **k15**: ⚠ Baris sosial mencampur yang harus ditanyakan (ras, alkohol, ikan asin, asap, pembiayaan) dengan jawaban pasien (rokok 1 bungkus/hari, buruh, tukang kayu, rumah padat); tetap kunci.
- **k17**: ⚠ Baris faktor risiko memuat jawaban pasien ("minum 2 gelas/hari"); tetap kunci.
- **k18**: ⚠ Baris-baris itu berpola SOCRATES (site/karakter/waktu/severity) sehingga bisa juga dibaca sebagai kunci; dipilih temuan karena isinya jawaban pasien.
- **k20**: ⚠ Hampir tiap baris anamnesis memuat jawaban keluarga dalam kurung (ibu 17 tahun, ibu malu, sumbing di keluarga ayah, ANC 2x, USG 16 minggu, ASI tidak keluar); tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **k21**: ⚠ Pertanyaannya "sebutkan 5 prinsip", jadi label memakai nomor prinsip supaya nama prinsip tidak bocor.
- **k22**: ⚠ Interpretasi z-skor dengan angka pasien tetap kunci karena pertanyaannya meminta temuan antropometri (mahasiswa yang menghitung, bukan penguji yang memberi).
- **k22**: ⚠ Hitungan dengan angka pasien tetap kunci karena pertanyaannya "hitung kebutuhan energi dan cairan".
- **k23**: ⚠ Pertanyaannya meminta langkah-langkah, jadi label memakai nomor langkah supaya nama langkah tidak bocor.
- **k25**: ⚠ Baris RPK memuat jawaban keluarga "(ayah TB +, ibu dan kakak tidak diketahui)"; tetap kunci.
- **k27**: ⚠ Baris pungsi lumbal memuat hasil "(hasil normal)"; tetap kunci.
- **k29**: ⚠ Pertanyaan sumber "Data apa yang diperoleh?", tetapi mengikuti aturan, jawaban pasien tetap temuan.
- **k29**: ⚠ Baris visus–gerak bola mata dan kornea–lensa diakhiri hasil "normal"; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **k31**: ⚠ Baris kronologis dan keluhan setelah kejadian mencampur yang harus ditanyakan dengan jawaban pasien (dipukul 1x di mata kiri, tidak berdarah, perdarahan tidak ada); tetap kunci.
- **k31**: ⚠ Contoh deskripsi memar pasien tetap kunci karena pertanyaannya "bagaimana mendeskripsikan lukanya".
- **k32**: ⚠ Deskripsi luka pasien tetap kunci karena pertanyaannya meminta mendeskripsikan luka secara forensik.

## Per kasus

<!-- k01 -->
### k01: Perempuan 55 tahun, lemas sejak 3 bulan

64 segmen, 0 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- Dibagi ulang. Sumber k01 tidak memuat hasil pemeriksaan pasien, jadi tidak ada temuan. Label lama "Tabel klasifikasi", "Alur dengan gejala", "Penyerta dan kelengkapan", "Fungsi organ dan profil lain", "Komplikasi lain", "Kebiasaan" diganti label spesifik; "Onset keluhan" digabung ke gejala klasik; komplikasi kronik dipisah jadi makro- dan mikrovaskular.
- ⚠ Id komponen k01 berubah arti; kartu Hafalan komponen k01 yang sudah pernah dinilai mulai dari jadwal yang tidak sesuai isi baru.
- **anamnesis**: Onset dan gejala klasik · Gejala tambahan · Tanda komplikasi akut · Komplikasi makrovaskular · Komplikasi mikrovaskular · Keluhan autonomik dan neurologis · Riwayat penyakit dahulu · Riwayat obstetri · Riwayat keluarga · Gaya hidup dan sosial ekonomi · Riwayat pengobatan
- **pf**: Keadaan umum dan tanda vital · Mata · Leher · Paru dan jantung · Abdomen · Ekstremitas
- **pp**: Pemeriksaan darah · Urin · Pemeriksaan mata · Jantung dan radiologi · Vaskular dan saraf tepi
- **diagnosis**: Alur dengan gejala klasik · Alur tanpa gejala klasik · Rumusan diagnosis lengkap · Sindrom metabolik · Kriteria diagnosis · Klasifikasi nilai glukosa
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
  - ⚠ Kalimat pengantar "Kerangka jawaban…" ikut di segmen Aspek personal karena bukan data pasien dan bukan judul.
- **tata-nonfarmako**: Komposisi makanan · Kebutuhan kalori dasar · Penyesuaian kalori · Aktivitas fisik dan lama modifikasi gaya hidup
  - "Modifikasi gaya hidup 3 bulan" (satu baris) digabung ke aktivitas fisik.
- **tata-farmako**: Lini pertama · Sulfonilurea · Penghambat glukosidase alfa · Obat lipid · Algoritme menurut HbA1c · Obat oral lain: dosis dan efek samping · Jenis insulin
  - ⚠ Label golongan obat (Sulfonilurea, Penghambat glukosidase alfa) memberi tahu golongan yang ada di kunci; dibiarkan karena penguji biasa bertanya per golongan.
- **tata-target**: Target berat badan dan tekanan darah · Target glikemik · Target lipid
- **hipoglikemia**: Pasien sadar · Pemantauan dan cari penyebab · Pasien tidak sadar: langkah awal · Bolus ulang menurut GDS · Pemantauan lanjutan dan penghentian
- **edukasi**: Perjalanan penyakit · Edukasi komplikasi · Efek samping obat · Pola hidup, kontrol, dan perawatan diri · Cara minum obat
- **pencegahan** (tambahan AI): Promosi kesehatan · Perlindungan khusus · Diagnosis dini dan pengobatan segera · Pembatasan disabilitas · Rehabilitasi
- **skdi** (tambahan AI): Penyakit utama · Hipoglikemia
<!-- /k01 -->

<!-- k02 -->
### k02: Laki-laki 47 tahun, tekanan darah tinggi saat cek kesehatan rutin

56 segmen, 16 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- Dibagi ulang. Label lama "Hasil: keluhan utama", "Hasil: kebiasaan", "Hasil: RPK", "Hasil: sosial dan lain-lain", "Hasil pemeriksaan", "Hasil", "Diagnosis 1–5", "Temuan lain 1–3" dihapus; isinya jadi temuan atau segmen berlabel spesifik.
- ⚠ Id komponen k02 berubah arti; kartu Hafalan komponen k02 yang sudah pernah dinilai mulai dari jadwal yang tidak sesuai isi baru.
- **anamnesis**: Gejala hipertensi (+temuan) · Gaya hidup (+temuan) · Riwayat berat badan · Riwayat keluarga (+temuan) · Sindrom metabolik · Kerusakan organ target · Faktor risiko aterosklerotik (+temuan) · Riwayat penyakit dahulu · Penyakit dan obat penyerta · Riwayat sosial dan pembiayaan (+temuan)
  - Hasil anamnesis (baris 1–8, 10) dipindah ke temuan: keluhan nyeri kepala → Gejala hipertensi; makan/olahraga → Gaya hidup; merokok/alkohol → Faktor risiko aterosklerotik; RPK ayah → Riwayat keluarga; kebiasaan menyetir, keluarga, kegiatan sosial → Riwayat sosial.
  - ⚠ Baris "RPSos: pekerjaan, stressor di pekerjaan? BPJS" ada di blok hasil tetapi berbentuk pertanyaan; dijadikan kunci segmen Riwayat sosial dan pembiayaan. "Merokok? Iya, berapa banyak, sejak kapan" dan "Usia berapa? Ada jantung juga kah?" campuran hasil dan pertanyaan; dijadikan temuan.
- **pf**: Keadaan umum, tanda vital, antropometri (+temuan) · Jantung dan tiroid · Neurologis · Ekstremitas · Pembuluh darah leher · Tanda penyebab sekunder · temuanBagian 1 baris
  - TD, BB/TB, IMT, LP dipindah ke temuan (Tanda vital, Antropometri); "Lain-lain DBN" jadi temuanBagian.
  - ⚠ Sumber tidak punya kunci "ukur BB/TB/IMT"; BB/TB dan IMT pasien ditempel ke segmen Antropometri (kuncinya lingkar perut).
- **pp**: Pemeriksaan laboratorium (+temuan) · Pemeriksaan jantung · Pencitraan
  - Segmen "Hasil" dihapus: TG 250 → temuan Profil lipid, GDP 125 → temuan Gula darah.
- **holistik**: Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **diagnosis**: Tekanan darah · Profil lipid · Gula darah puasa · Nyeri kepala · Status gizi · Penegakan hipertensi · Klasifikasi derajat hipertensi · Data pendukung lipid · Kriteria nyeri kepala · Kriteria bentuk kronik
  - Label "Diagnosis 1–5" diganti label masalah (Tekanan darah, Profil lipid, Gula darah puasa, Nyeri kepala, Status gizi) supaya tidak membocorkan diagnosis. Judul "Temuan lain: …" di sumber sebenarnya berisi kriteria, jadi tetap kunci.
  - ⚠ Angka pasien di alasan diagnosis (TG 250, GDP 125, IMT 24,8, LP 92) tetap di kunci karena pertanyaannya "beserta alasannya".
- **pencegahan**: Health promotion · Specific protection · Diet hipertensi · Diet dislipidemia · Kriteria skrining lipid keluarga · Early diagnosis & prompt treatment · Disability limitation dan rehabilitasi
  - Rehabilitation (isi "-") digabung dengan Disability limitation.
- **tatalaksana**: Obat tekanan darah · Obat penurun lipid · Penilaian risiko kardiovaskular · Obat nyeri kepala · Terapi inisial hipertensi · Langkah lanjut hipertensi · Indikasi beta bloker · Intensitas statin
- **edukasi**: Diet dan berat badan · Merokok dan aktivitas fisik · Edukasi komplikasi dan keluarga
- **skdi** (tambahan AI): Tekanan darah · Lipid · Nyeri kepala · Status gizi
<!-- /k02 -->

<!-- k03 -->
### k03: Perempuan 54 tahun, mudah lelah dan susah tidur

54 segmen, 14 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Gejala kardiorespirasi · Komplikasi hipertensi · Komorbid dan kebiasaan · Kriteria mayor dan minor · temuanBagian 1 baris
  - "Semuanya ada, tapi tidak ada komplikasi; ada keluhan nyeri pinggang bawah" = jawaban pasien → temuanBagian.
  - ⚠ Label "Kriteria mayor dan minor" dipilih supaya nama kriteria (yang menyebut gagal jantung) tidak bocor.
- **pf**: Keadaan umum dan tanda vital (+temuan) · Antropometri (+temuan) · Tekanan vena jugularis (+temuan) · Pemeriksaan jantung (+temuan) · Pemeriksaan paru (+temuan) · Mata · Ginjal · Pinggang bawah
  - ⚠ Baris 0–11 hanya berisi hasil (KU, TTV, antropometri, JVP, jantung, paru) tanpa teks kunci; jadi segmen tanpa teks kunci (labelnya = yang harus diminta) dengan hasilnya sebagai temuan.
- **pp**: Pemeriksaan darah (+temuan) · Rekam jantung · Pemeriksaan saraf · Radiologi dada · Alasan pemeriksaan laboratorium
  - "DPL → normal" dipindah ke temuan (segmen Darah perifer lengkap).
  - ⚠ BNP 35 / NT-proBNP 125 pg/mL dibaca sebagai nilai batas, bukan hasil pasien; tetap kunci.
- **diagnosis**: Masalah utama · Tekanan darah · Status gizi · Nyeri pinggang · Klasifikasi kapasitas fungsional
- **tata-chf**: Penghambat RAAS dan beta bloker · Diuretik · Diet · Terapi alat · Perawatan diri dan gaya hidup · Indikasi tiap golongan obat
- **tata-komorbid**: Komorbid hipertensi · Komorbid DM atau CKD · Hiperurisemia · Nyeri pinggang: obat · Nyeri pinggang: nonfarmakologi
- **tak-terkontrol**: Alasan dari pasien · Alasan dari penyakit
  - Tiga alasan satu baris dikelompokkan jadi dua segmen (pasien vs penyakit).
- **edukasi**: Perjalanan penyakit dan kepatuhan obat · Gaya hidup · Edukasi komplikasi · Tanda bahaya
- **resep**: Resep penghambat RAAS · Resep beta bloker
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **pencegahan** (tambahan AI): Promosi kesehatan · Perlindungan khusus · Diagnosis dini dan pengobatan segera · Pembatasan disabilitas · Rehabilitasi
- **skdi** (tambahan AI): Masalah utama · Tekanan darah · Status gizi
<!-- /k03 -->

<!-- k04 -->
### k04: Laki-laki 23 tahun, nyeri menelan sejak 1 bulan

72 segmen, 3 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- **anamnesis**: Karakteristik nyeri menelan · Keluhan penyerta dan riwayat maag · Gejala sistemik · Gejala konstitusional kronik · Kelainan kulit · Infeksi berulang · Gejala neurologis · Faktor risiko perilaku · Diare (+temuan) · Demam · Penyakit penyerta · Riwayat penyakit dahulu · Riwayat keluarga dan pernikahan (+temuan) · Riwayat pengobatan · Riwayat sosial dan perilaku (+temuan)
  - Hasil anamnesis (3 baris) dipindah ke temuan: diare kronik → Diare; pekerjaan dan riwayat narkoba suntik → Riwayat sosial; ayah dan tempat tinggal → Riwayat keluarga.
  - ⚠ Baris hasil "Gejala yang sudah sangat spesifik ke TB. Diare kronik 2 bulan…" mencampur TB dan diare; ditempel ke segmen Diare.
- **pf**: Keadaan umum, tanda vital, antropometri · Kulit · Mata dan mulut · Leher · Dada, paru, jantung · Abdomen · Ekstremitas · Anogenital dan colok dubur · Penanda klinis derajat awal · Penanda klinis derajat lanjut
  - ⚠ "Paru: normal di kasus" dan "nyeri tekan/lepas … (di kasus tidak)" memuat hasil pasien di dalam baris kunci; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **pp**: Pemeriksaan laboratorium · Radiologi dada · Strategi tiga tahap · Interpretasi hasil tes · Pemeriksaan dahak
- **diagnosis**: Masalah utama · Mulut · Diare dan hidrasi · Masalah paru · Masalah kulit dan darah · Diagnosis banding
- **tata-awal**: Prinsip tes dan konseling · Jenis pendekatan tes · Infeksi mulut ringan · Infeksi mulut sedang–berat dan alternatif
- **tata-ppk**: Jenis profilaksis · Indikasi dan penghentian · Dosis dewasa dan bayi · Efek samping · Profilaksis sekunder dan waktu mulai
- **tata-arv**: Indikasi mulai ARV · Regimen pasien ini · Kombinasi lini pertama · Waktu mulai bila ada TB · Resep obat terpisah · Resep kombinasi dosis tetap
- **edukasi**: Penyakit dan cara minum obat · Kontrol dan dukungan · Jadwal pemantauan · Keluarga dan pembiayaan
- **lanjutan**: Menyampaikan kabar buruk · Rujukan · Tindakan awal di puskesmas · Edukasi keluarga
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **pencegahan** (tambahan AI): Promosi kesehatan · Perlindungan khusus · Diagnosis dini dan pengobatan segera · Pembatasan disabilitas · Rehabilitasi
- **skdi** (tambahan AI): Infeksi utama tanpa komplikasi · Infeksi utama dengan komplikasi · Infeksi mulut
<!-- /k04 -->

<!-- k05 -->
### k05: Perempuan 67 tahun, nyeri lutut sejak 5 bulan

44 segmen, 1 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- **anamnesis**: Pembukaan dan identitas · Karakteristik nyeri · Membedakan artikular dan non-artikular · Akut atau kronik, inflamasi atau tidak · Pekerjaan dan trauma · Faktor risiko sendi · Penyerta untuk pemilihan obat · Riwayat keluarga dan merokok
- **pf**: Persiapan, tanda vital, antropometri · Inspeksi berdiri dan berjalan · Look · Feel · Move
- **pp**: Pemeriksaan darah · Radiologi lutut (+temuan) · Klasifikasi derajat radiologis
  - Bacaan rontgen pasien ("severe loss of joint space … sugestif osteoarthritis grade 4") dipindah ke temuan Radiologi lutut.
- **diagnosis**: Diagnosis dan kriteria pada pasien · Kriteria klinis dan laboratoris · Diagnosis banding
  - ⚠ Data pasien yang memenuhi kriteria (kaku 20 menit, LED 25, RF 1:80) tetap kunci karena pertanyaannya "kriteria yang dipenuhi".
- **tata-nonfarmako**: Edukasi dan berat badan · Latihan fisik · Alat bantu · Nyeri dan indikasi operasi
- **tata-farmako**: Analgetik oral pertama · Obat topikal · Antiinflamasi nonsteroid · Injeksi intraartikular · Alasan pilihan obat pada pasien · Resep
- **edukasi**: Penjelasan penyakit · Faktor risiko · Berat badan dan latihan · Alat bantu
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **pencegahan** (tambahan AI): Promosi kesehatan · Perlindungan khusus · Diagnosis dini dan pengobatan segera · Pembatasan disabilitas · Rehabilitasi
- **skdi** (tambahan AI): Penyakit sendi
<!-- /k05 -->

<!-- k06 -->
### k06: Laki-laki 75 tahun, sesak napas mendadak sejak 2 hari

49 segmen, 3 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Pembukaan dan karakteristik sesak · Gejala penyerta dan penyingkir DD · Pencetus · Faktor pemberat dan peringan · Derajat keterbatasan · Riwayat penyakit dahulu dan keluarga · Sosial ekonomi
  - "Intro" (satu kata) digabung ke segmen pertama.
- **pf**: Keadaan umum dan kesadaran (+temuan) · Antropometri (+temuan) · Tanda vital (+temuan) · Mata dan mulut · Leher · Inspeksi dada · Paru · Jantung · Abdomen · Ekstremitas
  - KU, BB/TB, dan TTV pasien dipindah ke temuan (segmen tanpa teks kunci).
  - ⚠ Baris Mata–Ekstremitas tetap kunci karena pertanyaannya "temuan apa yang diharapkan".
- **pp**: Rekam jantung · Panel laboratorium · Radiologi dada · Pencitraan dan uji jantung lanjutan · Evolusi perubahan EKG
- **diagnosis**: Diagnosis utama dan kelas fungsional · Diagnosis banding
- **tata-akut**: Oksigen dan akses IV · Pemantauan urin · Diuretik · Vasodilator · Antibiotik bila infeksi · Algoritma lini pertama · Lini kedua dan lanjutan
- **tata-lanjut**: Obat setelah stabil · Gaya hidup dan rujukan · Obat pulang
- **edukasi**: Edukasi penyakit dan gaya hidup · Hindari pencetus · Konferensi keluarga
- **pencegahan**: Early diagnosis and prompt treatment · Disability limitation · Rehabilitation · Health promotion · Specific protection
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyebab dasar · Kondisi akut utama
<!-- /k06 -->

<!-- k07 -->
### k07: Laki-laki 48 tahun, nyeri tengah dada seperti tertimpa beban

54 segmen, 1 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- **tata-primer**: Survei primer · Langkah setelah ABC aman
- **anamnesis**: Karakteristik nyeri · Gejala penyerta · Faktor risiko kardiovaskular · Riwayat penyakit, keluarga, dan obat · Diagnosis banding mengancam nyawa · Diagnosis banding nyeri pleuritik dan pencernaan
  - Judul "Obat yang sudah diminum untuk keluhan ini" (berisi kunci) digabung ke segmen riwayat.
- **pf**: Keadaan umum dan tanda vital · Inspeksi–perkusi dan generalis · Auskultasi dan tanda komplikasi mekanik · Klasifikasi kongesti dan syok
- **tata-mona**: Prinsip terapi awal · Monitor, oksigen, akses IV · Nitrat · Antiplatelet · Analgetik opioid
- **resep**: Resep antiplatelet · Resep nitrat · Resep opioid, alat, dan identitas pasien
- **pp**: Pembacaan EKG pasien · Kesimpulan EKG · Laboratorium dan pencitraan lanjutan (+temuan) · Kriteria perubahan segmen ST · Lokasi kelainan menurut lead
  - Hasil lab pasien (Hb, leukosit, hs-troponin T 143, ureum, kreatinin, GDS) dipindah ke temuan segmen lab.
  - ⚠ Pembacaan EKG pasien (irama, ST elevasi, kesimpulan) tetap kunci karena pertanyaannya "laporkan interpretasinya"; gambar EKG-nya adalah temuan dari penguji.
- **diagnosis**: Diagnosis, onset, dan kelas · Pembeda menurut EKG dan marker
- **reperfusi**: Indikasi dan pilihan reperfusi · Target waktu · Fibrinolitik non-spesifik fibrin · Fibrinolitik spesifik fibrin · Setelah fibrinolitik dan bila gagal · Onset lebih dari 12 jam · Pilihan stent dan akses · Antiplatelet pasca-PCI · Kontraindikasi fibrinolitik
- **edukasi**: Diagnosis dan rencana · Bila dirujuk PCI · Kontrol faktor risiko
- **nstemi**: Risiko sangat tinggi · Risiko tinggi · Risiko rendah
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **pencegahan** (tambahan AI): Promosi kesehatan · Perlindungan khusus · Diagnosis dini dan pengobatan segera · Pembatasan disabilitas · Rehabilitasi
- **skdi** (tambahan AI): Diagnosis utama · Kelompok sindrom
<!-- /k07 -->

<!-- k08 -->
### k08: Perempuan 16 tahun, hamil, lemas dan pusing berkunang-kunang

44 segmen, 7 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Usia kehamilan, ANC, dan berat badan (+temuan) · Suplemen kehamilan · Pola makan dan minum · Riwayat lemas dan gejala penyerta · Tanda infeksi · Tekanan darah dan tanda bahaya · Mual muntah awal kehamilan · Perdarahan dan abortus · Riwayat penyakit dahulu dan keluarga · Menstruasi dan obstetri · Kontrasepsi · Sosial ekonomi
  - "HPHT lupa, kira-kira hamil 7–8 bulan" = jawaban pasien → temuan Usia kehamilan dan ANC.
  - ⚠ "(jarang)", "(sering)", dan "(1, buruh)" adalah jawaban pasien di dalam baris kunci; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **pf**: Keadaan umum dan tanda vital (+temuan) · Antropometri · Mata (+temuan) · Tanda komplikasi hipertensi kehamilan · Tinggi fundus dan DJJ · Leopold (+temuan) · Pemeriksaan jalan lahir
  - KU/TTV, konjungtiva pucat, dan hasil Leopold dipindah ke temuan (segmen tanpa teks kunci).
  - ⚠ "Cek HELLP syndrome: hepatomegali tidak ada, edema tidak ada" mencampur kunci dan hasil; tetap kunci.
- **pp**: Pemeriksaan darah (+temuan) · Urin · Persiapan persalinan
  - Hasil DPL (Hb 6,8 dst.) dan apusan (mikrositik hipokrom) dipindah ke temuan.
  - ⚠ "dipstick negatif" pada baris urin tetap kunci (satu baris dengan nama pemeriksaan).
- **diagnosis**: Status kehamilan · Masalah darah · Masalah sosial · Diagnosis banding · Batas Hb pada kehamilan
- **tatalaksana**: Indikasi transfusi dan dosis · Terapi oral lanjutan · Vitamin C
- **pencegahan**: Health promotion · Specific protection · Early diagnosis · Prompt treatment · Rehabilitasi
- **edukasi**: Suplemen dan efek sampingnya · Pola makan · Pendampingan dan rencana kehamilan berikutnya
- **skdi**: Masalah utama
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k08 -->

<!-- k09 -->
### k09: Perempuan 35 tahun G2P0A1, perdarahan banyak pada kehamilan muda

46 segmen, 4 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Prioritas sebelum anamnesis · Karakteristik perdarahan · Keluhan penyerta · Riwayat kehamilan · Faktor risiko
- **pf**: Survei primer (+temuan) · Tanda vital (+temuan) · Mata (+temuan) · Pemeriksaan kepala sampai kaki (+temuan) · Tanda syok · Tinggi fundus · Leopold dan DJJ · Pemeriksaan jalan lahir
  - ABCDE, TTV (suhu 38,4), konjungtiva pucat, dan head to toe pasien dipindah ke temuan (segmen tanpa teks kunci).
  - ⚠ "serviks terbuka (terbuka); jaringan konsepsi (ada)" memuat hasil di dalam baris kunci; tetap kunci.
- **diagnosis**: Diagnosis utama · Diagnosis banding · Ciri pembeda tiap jenis · Ciri diagnosis banding lain
  - Ciri mola dan KET digabung jadi satu segmen supaya label tidak menyebut diagnosis banding.
- **syok**: Syok: langkah awal · Syok: resusitasi cairan · Syok: pemantauan · Sepsis: antibiotik dan lamanya
- **abortus**: Prinsip rujukan · Iminens · Insipiens · Inkomplit · Komplit · Missed
- **pencegahan**: Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **skdi**: Jenis mengancam · Jenis inkomplit · Jenis komplit
- **pp** (tambahan AI): Pemeriksaan laboratorium · Tes kehamilan · Pencitraan
- **edukasi** (tambahan AI): Diagnosis dan rujukan · Tanda bahaya · Dukungan dan kontrasepsi
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k09 -->

<!-- k10 -->
### k10: Perempuan 30 tahun hamil anak pertama dengan keputihan gatal

37 segmen, 0 baris temuan.

- Hasil pasien (TFU 28 cm, pseudohifa) sudah ada di vignette, jadi tidak ada temuan yang dipindah.
- **hamil**: Taksiran persalinan · Interpretasi tinggi fundus · Tanda pasti kehamilan · Tanda tidak pasti kehamilan
  - ⚠ Hitungan dengan angka pasien (28 − 2 = 26 minggu) satu baris dengan rumus TFU; tetap kunci karena pertanyaannya meminta interpretasi TFU.
- **anamnesis**: Anamnesis antenatal · Faktor risiko perilaku seksual · Gejala penyerta keputihan
- **pf**: Status umum dan generalis · Status obstetri · Tanda pada vulva dan vagina
- **pp**: Pemeriksaan duh · Lab kunjungan pertama · Lab sesuai indikasi · USG kehamilan
- **diagnosis**: Diagnosis utama · Diagnosis banding
- **tatalaksana**: Antijamur · Pasangan dan skrining · Penyulit yang perlu diwaspadai
- **anc**: Jadwal ANC · Suplemen besi dan folat · Anemia pada kehamilan · Pencegahan preeklampsia · Imunisasi tetanus
- **edukasi**: Perilaku seksual aman · Faktor predisposisi dan pakaian
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k10 -->

<!-- k11 -->
### k11: Perempuan 44 tahun hamil 8 bulan dengan sakit kepala

45 segmen, 6 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- **anamnesis**: Karakteristik nyeri kepala (+temuan) · Keluhan penyerta · Riwayat penyakit, kehamilan, keluarga, sosial
  - Baris karakteristik nyeri kepala hanya berisi jawaban pasien (2 hari, terus-menerus, VAS 8) → temuan; segmennya tanpa teks kunci.
  - ⚠ "Keluhan lain (semua −)" dan "HT/DM tidak tahu … tidak pernah ANC" memuat jawaban pasien di dalam baris kunci; tetap kunci.
- **pf**: Keadaan umum dan tanda vital (+temuan) · Status generalis · Paru (+temuan) · Ekstremitas (+temuan) · Status obstetri
  - KU, TTV (TD 160/90), ronki, dan edema dipindah ke temuan.
- **pp**: Urinalisis (+temuan) · Laboratorium dan radiologi · Kesejahteraan janin
  - "Sudah ada: urinalisis protein +3" → temuan segmen Urinalisis.
- **diagnosis**: Diagnosis utama · Dasar diagnosis · Diagnosis banding · Kriteria tanda berat · Kriteria komplikasi hematologis dan hati · Faktor risiko
- **prinsip**: Tanpa tanda berat · Dengan tanda berat · Eklampsia · Rencana pada pasien ini
- **mgso4**: Syarat dan persiapan · Dosis awal · Rumatan · Pemantauan
- **antiht**: Pilihan obat dan dosis · Hipertensi berat akut
- **edukasi**: Informasi penyakit dan tanda bahaya · ANC dan keluarga · Rujukan dan pembiayaan
- **bpjs**: Jalur pendaftaran · Syarat luring · Syarat daring
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Kondisi sebelum kejang · Kondisi dengan kejang
<!-- /k11 -->

<!-- k12 -->
### k12: Anak 8 tahun, bersin-bersin dan hidung mampet sejak 1 tahun

35 segmen, 1 baris temuan.

- **anamnesis**: Gejala hidung, mata, dan riwayat alergi (+temuan) · Lama keluhan dan gejala sinus · Tanda infeksi bakteri
  - "Cerita kasus" (bersin pagi-malam, AC, mainan dan komik, TV dikeraskan) = jawaban pasien → temuan segmen pertama.
- **pf**: Hidung, wajah, dan rongga mulut · Tanda radang sinus
- **pp**: Pemeriksaan darah · Pencitraan sinus
- **diagnosis**: Masalah hidung · Masalah nasofaring · Masalah telinga · Klasifikasi menurut waktu · Klasifikasi menurut berat
- **tatalaksana**: Prinsip pada alergi · Prinsip pada sinus · Simtomatik · Pasca-virus · Bakterial · Alergi: obat oral · Rinorea hebat
- **edukasi** (tambahan AI): Hindari pencetus · Cara pakai obat hidung · Kontrol
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Masalah hidung · Masalah sinus · Masalah telinga
<!-- /k12 -->

<!-- k13 -->
### k13: Anak 6 tahun, demam tinggi dan nyeri pada kedua telinga

53 segmen, 10 baris temuan.

- **anamnesis**: Demam · Karakteristik nyeri telinga · Faktor risiko dan sumber nyeri alih · Keluhan saat tidur · temuanBagian 1 baris
  - Baris "Hasil" (jawaban pasien: demam, batuk pilek, VAS 7, mengorok, bersin pagi, kakak batuk pilek, ibu lupa pil KB) → temuanBagian karena mencakup banyak segmen.
- **ddnyeri**: Telinga luar · Telinga tengah · Nyeri alih
- **pf**: Keadaan umum, tanda vital, antropometri (+temuan) · Wajah (+temuan) · KGB sekitar telinga (+temuan) · Telinga (+temuan) · Tes penala (+temuan) · Hidung (+temuan) · Tenggorok (+temuan) · Rinoskopi posterior (+temuan) · Skor gejala hidung dan kantuk (+temuan) · Klasifikasi tampakan orofaring
  - Semua hasil PF pasien (baris 0–7 dan skor TNSS/ESS) dipindah ke temuan; kuncinya label (daerah yang diperiksa).
  - ⚠ Pertanyaan sumber berbunyi "Apa temuannya?", tetapi mengikuti aturan, hasil PF tetap temuan, bukan kunci.
- **pp**: Pemeriksaan darah · Uji etiologi keluhan hidung · Radiologi sinus
- **diagnosis**: Masalah telinga · Masalah hidung · Masalah nasofaring · Masalah tidur · Klasifikasi rinitis alergi
- **stadium**: Stadium 1–2 · Stadium 3 · Stadium 4–5 · Bila sekret menetap
  - Label memakai nomor stadium supaya nama stadium tidak bocor.
- **tatalaksana**: Infeksi telinga · Hidung: antihistamin · Hidung: dekongestan · Adenoid
- **tindakan**: Miringotomi · Indikasi absolut operasi · Indikasi relatif operasi · Terapi bertahap rinitis alergi
- **edukasi** (tambahan AI): Telinga dan antibiotik · Alergen dan obat hidung · Cegah penularan · Tanda bahaya
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Masalah telinga · Masalah hidung
<!-- /k13 -->

<!-- k14 -->
### k14: Anak laki-laki 8 tahun, hidung tersumbat tiap pagi selama 1 tahun

42 segmen, 2 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Keluhan hidung · Keluhan telinga · Keluhan tenggorok · Karakteristik keluhan · Kuesioner dan skor · Riwayat atopi · Ciri pola keluhan
- **pf**: Tanda vital (+temuan) · Wajah · Palpasi sinus · Rinoskopi anterior · Rinoskopi posterior · Rongga mulut · Tanda infeksi
  - "Tanda vital dalam batas normal" → temuan.
- **diagnosis**: Diagnosis utama · Diagnosis banding non-infeksi · Diagnosis banding infeksi · Diagnosis banding anatomis dan telinga
- **pp**: Uji in vitro · Uji in vivo (+temuan) · Uji fungsi hidung (spesialis)
  - Hasil skin prick test pasien (D. pteronyssinus +4, dst.) → temuan segmen Uji in vivo.
- **tatalaksana**: Intermiten ringan · Intermiten sedang-berat · Persisten ringan · Persisten sedang-berat · Evaluasi dan penyesuaian · Dengan asma
- **rujuk**: Kriteria rujuk · Komplikasi pada adenoid · Komplikasi pada telinga tengah
- **edukasi**: Perawatan hidung dan lingkungan
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k14 -->

<!-- k15 -->
### k15: Laki-laki 42 tahun, mimisan hidung kanan sejak 2 jam

37 segmen, 11 baris temuan.

- **anamnesis**: Kepala dan wajah · Benjolan leher (+temuan) · Hidung · Mata · Telinga · Tenggorok · Gejala umum · Riwayat penyakit dahulu dan keluarga (+temuan) · Riwayat sosial dan pajanan
  - Jawaban pasien (benjolan sebesar telur puyuh membesar 6 bulan; DM/HT tidak ada, RPK negatif) → temuan.
  - ⚠ Baris sosial mencampur yang harus ditanyakan (ras, alkohol, ikan asin, asap, pembiayaan) dengan jawaban pasien (rokok 1 bungkus/hari, buruh, tukang kayu, rumah padat); tetap kunci.
- **pf**: Keadaan umum dan antropometri (+temuan) · Tanda vital (+temuan) · Wajah dan mata (+temuan) · Leher (+temuan) · Rinoskopi anterior (+temuan) · Rinoskopi posterior (+temuan) · Faring (+temuan) · Otoskopi (+temuan) · Tes penala dan interpretasinya (+temuan)
  - Semua hasil PF pasien (KU, TTV, wajah, KGB, rinoskopi, otoskopi, hasil penala) → temuan; kuncinya label dan tabel interpretasi penala.
- **pp**: Pemeriksaan darah · Pencitraan · Patologi anatomi · Audiometri
- **diagnosis**: Diagnosis utama · Diagnosis banding
- **tatalaksana**: Atasi perdarahan dan nyeri · Rujukan
- **edukasi**: Penjelasan penyakit dan gejalanya · Pola makan · Kebiasaan merokok
- **pencegahan**: Health promotion · Early detection and prompt treatment
- **skdi**: Penyakit utama
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k15 -->

<!-- k16 -->
### k16: Perempuan 25 tahun, batuk selama 1 bulan

58 segmen, 1 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Gejala respiratorik dan konstitusional (+temuan) · Faktor risiko lingkungan dan kontak · Penyingkir diagnosis banding · Komorbid · Riwayat penyakit dahulu dan keluarga · Riwayat sosial · Kategori hasil pengobatan sebelumnya
  - "Cerita kasus" (jawaban pasien) → temuan segmen gejala.
- **skoringanak**: Riwayat kontak dan uji kulit · Gizi, demam, batuk · Kelenjar, tulang, foto dada · Batas skor dan pengecualian · Alur diagnosis
- **pf**: Keadaan umum dan tanda vital · Paru · Kelenjar getah bening leher
- **pp**: Pemeriksaan darah · Pemeriksaan dahak · Radiologi dada · Cairan pleura · Kultur · Ekstraparu
- **diagnosis**: Diagnosis lengkap · Diagnosis banding · Klasifikasi lokasi, riwayat, HIV · Klasifikasi kepekaan obat
- **tatalaksana**: Kategori 1 · Kategori 2 · Dosis per kg · Dosis tetap kategori 1 · Dosis tetap kategori 2
- **efek**: Efek samping mayor · Efek samping minor
- **khusus**: Dengan DM · Dengan HIV
- **formtb**: Formulir pasien · Formulir pemeriksaan dan rujukan
- **edukasi**: Penyakit dan penularan · Cara minum obat · Pencegahan penularan di rumah · Rokok dan nutrisi · Evaluasi selama terapi · Jadwal pemeriksaan dahak
- **pencegahan**: Health promotion · Specific protection · Early diagnosis pada pasien · Early diagnosis pada keluarga · Disability limitation
- **rujuk**: Gagal atau tidak konversi · Riwayat obat tidak standar, kambuh, putus · Kontak dan koinfeksi · Kegawatan dan curiga keganasan
- **skdi** (tambahan AI): Penyakit utama tanpa komplikasi · Dengan koinfeksi
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k16 -->

<!-- k17 -->
### k17: Wanita 42 tahun, keluhan BAB perih

43 segmen, 3 baris temuan.

- **anamnesis**: Karakteristik keluhan (+temuan) · Kebiasaan di toilet · Perdarahan dari anus · Keluhan benjolan dan iritasi · Gejala akibat perdarahan · Faktor risiko
  - "BAB perih sejak 2 minggu … gatal, VAS 5" = jawaban pasien → temuan Karakteristik keluhan.
  - ⚠ Baris faktor risiko memuat jawaban pasien ("minum 2 gelas/hari"); tetap kunci.
- **pf**: Keadaan umum, tanda vital, antropometri (+temuan) · Mata dan abdomen (+temuan) · Inspeksi anus · Palpasi anus
  - KU, TTV, BB/TB, konjungtiva, dan abdomen pasien → temuan.
- **dd**: Penyebab kolon tanpa nyeri · Keganasan dan pascatindakan · Penyebab anorektal · Kolitis dan inflamasi usus · Asal saluran cerna atas
- **pp**: Pemeriksaan darah · Pemeriksaan kanal anus · Pemeriksaan kolon
- **diagnosis**: Diagnosis utama · Pembagian menurut letak · Derajat menurut prolaps
- **skdi**: Derajat 1 dan 2 · Derajat 3 dan 4
- **tatalaksana**: Terapi medis: indikasi dan obat lokal · Melancarkan defekasi · Atasi keluhan · Perdarahan · Pada derajat 1 · Bedah
- **edukasi**: Serat · Cairan · Kebiasaan BAB · Rendam duduk
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k17 -->

<!-- k18 -->
### k18: Wanita 32 tahun, nyeri perut kanan bawah yang makin berat

42 segmen, 6 baris temuan.

- **anamnesis**: Karakteristik nyeri (+temuan) · Gejala penyerta · Riwayat ginekologi dan kehamilan · Riwayat penyakit, keluarga, kebiasaan · Sosial dan harapan
  - Baris lokasi, karakter, waktu, dan skala nyeri berisi jawaban pasien (kanan bawah, awalnya epigastrium, 1 hari, VAS 7) → temuan; segmen Karakteristik nyeri tanpa teks kunci.
  - ⚠ Baris-baris itu berpola SOCRATES (site/karakter/waktu/severity) sehingga bisa juga dibaca sebagai kunci; dipilih temuan karena isinya jawaban pasien.
- **pf**: Tanda vital (+temuan) · Status generalis (+temuan) · Inspeksi abdomen · Palpasi abdomen · Manuver provokasi nyeri · Perkusi dan auskultasi
  - TTV (suhu 38,4) dan status generalis normal → temuan.
- **pp**: Pemeriksaan darah · Tes kehamilan · Pencitraan
- **diagnosis**: Diagnosis utama · Diagnosis banding · Ciri pembeda diagnosis banding
- **tatalaksana**: Survei primer dan riwayat singkat · Analgetik dan antipiretik · Antibiotik · Terapi definitif · Regimen alternatif · Tata laksana nyeri menurut skala
- **resep**: Resep analgetik · Resep antibiotik dan pelarut · Resep antiemetik · Kelengkapan resep
- **edukasi**: Alur rujukan · Penyampaian kegawatan · Risiko bila ditunda · Jangan pulang dan bila menolak
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k18 -->

<!-- k19 -->
### k19: Laki-laki 57 tahun, nyeri pinggang kanan memberat 1 minggu

43 segmen, 1 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- **anamnesis**: Karakteristik keluhan utama (+temuan) · Keluhan berkemih fase penyimpanan · Keluhan berkemih fase pengosongan · Keluhan penyerta · Faktor risiko · Penyingkir diagnosis banding · Obat yang memperberat · Riwayat penyakit dahulu dan keluarga · Riwayat sosial · Skor gejala berkemih
  - "Catatan slide: keluhan utama sulit berkemih sejak 1 bulan SMRS" = data pasien → temuan Karakteristik keluhan utama.
- **dd**: Lokasi ginjal dan ureter · Lokasi kandung kemih dan uretra · Jenis penyebab utama dan faktornya
- **pf**: Tanda vital dan status generalis · Ginjal · Kandung kemih · Genitalia eksterna · Colok dubur
- **pp**: Pemeriksaan darah · Urin · Radiologi konvensional · Pencitraan potong lintang dan USG
- **diagnosis**: Keluhan berkemih dan penyebabnya · Fungsi ginjal
- **tatalaksana**: Pilihan menurut ukuran · Konservatif · Intervensi ureter dan ginjal · Antibiotik · Batu di kandung kemih
- **pencegahan**: Batu asam urat · Batu kalsium fosfat · Batu kalsium oksalat
- **edukasi** (tambahan AI): Asupan cairan dan berkemih · Saring urin · Tanda bahaya · Kontrol berkala
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Kondisi tanpa kolik · Kolik
<!-- /k19 -->

<!-- k20 -->
### k20: Bayi usia 2 hari dengan kelainan pada bibir

37 segmen, 0 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Identitas bayi dan orang tua · Pengantar dan kondisi psikososial · Urutan anak dan riwayat keluarga · Riwayat kehamilan dan kelahiran · Masalah setelah lahir
  - ⚠ Hampir tiap baris anamnesis memuat jawaban keluarga dalam kurung (ibu 17 tahun, ibu malu, sumbing di keluarga ayah, ANC 2x, USG 16 minggu, ASI tidak keluar); tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **pf**: Inspeksi celah · Lokasi dan luas celah · Klasifikasi celah wajah
- **diagnosis**: Diagnosis utama · Etiologi · Patogenesis dan waktu penutupan · Angka kejadian
- **masalah**: Jenis masalah · Komplikasi
- **tatalaksana**: Tahap bayi (0–6 bulan) · Tahap 1–5 tahun · Tahap usia sekolah · Syarat operasi
- **edukasi**: Nutrisi dan alat bantu minum · Teknik menyusui · Setelah minum · Bila tersedak atau susu keluar hidung · Lama dan frekuensi minum · Waktu terapi
- **pp** (tambahan AI): Darah pra-operasi · Skrining penyerta
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Kelainan utama
<!-- /k20 -->

<!-- k21 -->
### k21: Anak 1,5 tahun, muntah dan BAB encer sejak 2 hari

43 segmen, 1 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Karakteristik diare (+temuan) · Keluhan penyerta dan hidrasi · Riwayat keluarga, sosial, kehamilan, tumbuh kembang
  - "Cerita kasus" (muntah tiap diberi susu, BAB cair 5x, BAK 3 jam lalu, diberi teh-garam, 2x sakit serupa) = jawaban ibu → temuan Karakteristik diare.
- **pf**: Status umum, mata, dan mulut · Dada · Abdomen · Bokong
- **pp**: Pemeriksaan laboratorium
- **diagnosis**: Diagnosis utama · Patogenesis · Etiologi · Penilaian derajat dehidrasi
- **tatalaksana**: Prinsip 1–2 beserta dosis · Prinsip 3–5
  - ⚠ Pertanyaannya "sebutkan 5 prinsip", jadi label memakai nomor prinsip supaya nama prinsip tidak bocor.
- **antibiotik**: Indikasi antibiotik · Kolera · Disentri · Amebiasis dan giardiasis
- **edukasi**: Pola makan · Oralit di rumah · Pencegahan di rumah
- **imunisasi**: Pasif dan aktif · Efektivitas vaksin · Vaksin hidup · Vaksin inaktif · Penyimpanan di lemari es · Membaca VVM
- **jadwal**: Usia 0–1 bulan · Usia 2–4 bulan · Usia 9 dan 18 bulan · Usia sekolah · Imunisasi dasar
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k21 -->

<!-- k22 -->
### k22: Anak laki-laki 15 bulan, diare berulang dan tampak sangat kurus

37 segmen, 0 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Penyakit dasar dan asupan
- **pf**: Tanda klinis · Pengukuran antropometri · Interpretasi z-skor
  - ⚠ Interpretasi z-skor dengan angka pasien tetap kunci karena pertanyaannya meminta temuan antropometri (mahasiswa yang menghitung, bukan penguji yang memberi).
- **pp**: Laboratorium menurut indikasi
- **diagnosis**: Status gizi · Keluhan penyerta
- **tatalaksana**: Langkah 1–3 · Langkah 4–6 · Langkah 7–10 · Fase dan waktunya · Kegawatan dan penyakit dasar
- **energi**: Kebutuhan ideal menurut height age · Kebutuhan cairan · Kebutuhan energi awal · Formula dan volume · Frekuensi pemberian · Transisi · Target per fase · Pencegahan refeeding
  - ⚠ Hitungan dengan angka pasien tetap kunci karena pertanyaannya "hitung kebutuhan energi dan cairan".
- **mikro**: Jenis mikronutrien · Dosis vitamin A dan folat · Pemantauan
- **edukasi** (tambahan AI): Pemberian makan · Higiene · Kontrol, imunisasi, stimulasi
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Masalah utama
<!-- /k22 -->

<!-- k23 -->
### k23: Anak laki-laki 9 bulan, berat badan sulit naik

51 segmen, 0 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Tidak ada hasil pemeriksaan dari penguji selain di vignette; tidak ada temuan.
- **anp**: Langkah 1–2 · Langkah 3–5
  - ⚠ Pertanyaannya meminta langkah-langkah, jadi label memakai nomor langkah supaya nama langkah tidak bocor.
- **anamnesis**: Identitas dan keluhan utama · Riwayat ASI · Riwayat MPASI · Kesulitan makan · Susu formula · Berat badan, BAK, BAB · Tanda bahaya · Perkembangan · Riwayat penyakit, keluarga, sosial, imunisasi
- **asimpasi**: Prinsip ASI · Tanda lapar · Prinsip MPASI
- **pf**: Pemeriksaan klinis · Kurva menurut usia · Batas z-skor · Klasifikasi Waterlow
- **pp**: Indikasi dan jenis pemeriksaan
- **diagnosis**: Berat menurut umur · Tinggi menurut umur · Berat menurut tinggi
- **kebutuhan**: Rumus kebutuhan kalori · BB ideal dan height age · Kebutuhan kalori pasien ini · RDA menurut usia · Rute pemberian
- **regimen**: Komposisi ASI dan MPASI · MPASI menurut usia · Kemampuan makan · Rencana pada pasien ini · Jadwal harian
- **monitor**: Akseptabilitas dan toleransi · Kenaikan berat badan · Tanda kecukupan
- **edukasi**: Posisi menyusui · Jadwal dan kecukupan ASI · Memerah ASI · Daya tahan ASI perah · Dukungan
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Masalah utama
<!-- /k23 -->

<!-- k24 -->
### k24: Anak laki-laki 15 bulan, kejang 1 jam sebelum masuk rumah sakit

54 segmen, 2 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **pat**: Tiga komponen penilaian · Interpretasi pola
- **primary**: Airway · Breathing · Circulation · Disability dan exposure
- **algoritma**: Prarumah sakit (0–10 menit) · Di IGD (menit 10) · Menit 20 · Menit 30 · Refrakter (≥ 60 menit) · Rumatan setelah berhenti
- **anamnesis**: Karakteristik kejang · Gejala penyerta · Fokus infeksi · Identitas dan riwayat pasien · temuanBagian 1 baris
  - Baris "Hasil" anamnesis (jawaban orang tua) → temuanBagian karena mencakup banyak segmen.
- **pf**: Keadaan umum dan fokus infeksi · Pemeriksaan neurologis · temuanBagian 1 baris
  - Baris "Hasil" PF (TTV, suhu 39,5, BB 12 kg, UUB, faring hiperemis, meningeal −) → temuanBagian.
- **pp**: Laboratorium dasar · Sesuai fokus infeksi · Pungsi lumbal menurut usia · Indikasi pungsi lumbal · EEG dan pencitraan · Keputusan pungsi lumbal pada pasien ini
- **diagnosis**: Diagnosis utama · Definisi · Pembagian jenis · Membedakan kejang dari bukan kejang
- **obatdemam**: Antipiretik · Profilaksis intermiten: dosis · Indikasi profilaksis intermiten · Indikasi rumatan · Obat rumatan dan lamanya
- **rawat**: Antibiotik · Indikasi rawat · Indikasi ICU
- **resep**: Resep antipiretik · Resep antikejang
- **edukasi**: Prognosis · Saat kejang di rumah · Pemantauan kejang · Obat kejang di rumah: kapan dan cara · Kapan ke rumah sakit
- **pencegahan**: Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k24 -->

<!-- k25 -->
### k25: Anak laki-laki 8 bulan dengan batuk

53 segmen, 4 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **anamnesis**: Faktor risiko kontak dan lingkungan · Riwayat dahulu dan obat · Riwayat keluarga · Riwayat kehamilan, imunisasi, tumbuh kembang
  - ⚠ Baris RPK memuat jawaban keluarga "(ayah TB +, ibu dan kakak tidak diketahui)"; tetap kunci.
- **skoring**: Riwayat kontak dan uji kulit · Gizi, demam, batuk · Kelenjar, tulang, foto dada · Batas skor dan pengecualian
- **pf**: Keadaan umum, antropometri, tanda vital (+temuan) · Konjungtiva, KGB leher, paru (+temuan) · Plot kurva pertumbuhan
  - Hasil PF pasien (KU, BB 6,5 kg, TB 70 cm, TTV, konjungtiva anemis, KGB leher, ronki) → temuan.
- **pp**: Pemeriksaan darah · Pemeriksaan dahak molekuler (+temuan) · Uji kulit (+temuan) · Pemeriksaan toraks dan dahak · Alur diagnosis
  - Hasil TCM (negatif) dan tuberkulin (> 10 mm) → temuan.
- **diagnosis**: Diagnosis utama · Status imunisasi · Status gizi · Masalah darah
- **tatalaksana**: Langkah pertama di layanan primer · Regimen menurut kategori · Dosis dan efek samping · Dosis kombinasi tetap
- **lingkungan**: Program puskesmas
- **edukasi**: Gaya hidup · Cegah penularan · Skrining keluarga · Kepatuhan obat
- **imunisasi**: Jadwal imunisasi · Perkembangan 6–9 bulan · Stimulasi
- **gizi**: Prinsip dan MPASI 6–8 bulan · MPASI 9–23 bulan · Aturan makan
- **giziburuk**: Fase awal · Transisi · Rehabilitasi dan tindak lanjut · Kriteria pulang
- **bpjs**: Penyelenggara dan dasar hukum · Kepesertaan · Hak dan kewajiban
- **pencegahan**: Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Infeksi utama · Status gizi
<!-- /k25 -->

<!-- k26 -->
### k26: Anak perempuan 8 tahun, bengkak seluruh tubuh setelah makan udang

40 segmen, 1 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **awal**: Tindakan pertama · Tiga komponen penilaian awal · Survei primer ABC (+temuan)
  - TTV pasien (TD 90/60, nadi 120, napas 30, BB 25 kg) → temuan segmen Survei primer ABC.
- **emergensi**: Obat lini pertama · Cairan · Antihistamin · Evaluasi dan observasi
- **lengkap**: Posisi, obat lini pertama, cairan · Antihistamin dan steroid · Bronkodilator dan vasopresor · Lama observasi · Gejala cerna dan sebelum pulang
- **diagnosis**: Diagnosis utama · Penyebab · Kriteria 1 · Kriteria 2 dan 3 · Batas hipotensi anak
- **gejala**: Gejala · Pencetus · Faktor risiko
- **edukasi**: Penjelasan penyakit · Pencegahan serangan sehari-hari · Kenali tanda dan pertolongan awal
- **pp**: Rujukan dan uji alergi
- **anamnesis** (tambahan AI): Paparan dan urutan gejala · Gejala organ · Riwayat alergi · Obat, keluarga, tindakan awal
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Reaksi tanpa syok · Reaksi dengan syok
<!-- /k26 -->

<!-- k27 -->
### k27: Laki-laki 37 tahun, bicara meracau sejak 2 hari

44 segmen, 6 baris temuan.

- Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
- **anamnesis**: Onset dan gejala neurologis · Gejala infeksi kronik · Riwayat penyakit dahulu dan keluarga · Sosial dan perilaku berisiko · temuanBagian 1 baris
  - Baris "Hasil" (jawaban keluarga: melamun, sakit kepala 3 bulan, tidak tidur, ganja, perilaku seksual) → temuanBagian.
- **pendekatan**: Onset akut menurut penyerta · Onset gradual · Tanpa lateralisasi dan metabolik · Infeksi SSP
- **pf**: Kesadaran dan gizi (+temuan) · Tanda vital (+temuan) · Mata dan leher (+temuan) · Status generalis (+temuan) · Status psikiatri · Pemeriksaan neurologis (+temuan)
  - Hasil PF pasien (GCS 8, suhu 39,5, kaku kuduk, Babinski +, hemiparesis kiri) → temuan; daftar status psikiatri tetap kunci.
- **pp**: Pemeriksaan darah · Skrining infeksi paru · Pungsi lumbal · Pencitraan kepala
  - ⚠ Baris pungsi lumbal memuat hasil "(hasil normal)"; tetap kunci.
- **css**: Tekanan, warna, sel · Protein, glukosa, Gram · Ciri klinis
- **diagnosis**: Diagnosis utama · Sindrom klinis · Penyakit penyerta · Diagnosis banding
- **tatalaksana**: Sikap dan nonfarmakologis · Terapi fase akut · Rumatan · Profilaksis · Terapi tambahan
- **skdi**: Penyakit utama
- **edukasi** (tambahan AI): Penyakit dan rujukan · Kepatuhan pengobatan · Konseling dan perilaku aman
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k27 -->

<!-- k28 -->
### k28: Wanita 52 tahun, nyeri mata kiri disertai mata merah dan penglihatan turun

48 segmen, 0 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- Tidak ada hasil pasien di luar vignette; PF ditanyakan sebagai "temuan yang diharapkan", jadi tetap kunci.
- **anamnesis**: Onset dan lateralitas · Mata merah dan visus · Karakteristik nyeri · Gejala penyerta dan riwayat mata · Riwayat penyakit, obat, keluarga, sosial · Pencetus · Faktor risiko
- **dd**: Infeksi dan inflamasi segmen anterior · Gangguan aliran akueous · Infeksi intraokular
- **pf**: Keadaan umum dan tanda vital · Visus · Tekanan intraokular · Lapang pandang · Palpebra dan konjungtiva · Kornea, BMD, iris, pupil · Funduskopi · Pembeda diagnosis banding
- **pp**: Pemeriksaan mata dengan alat · Penilaian sudut bilik mata depan · Bila keratitis · Bila uveitis · Bila endoftalmitis
- **diagnosis**: Diagnosis utama · Kriteria diagnosis · Patofisiologi · Mekanisme penutupan sudut · Bentuk intermiten
- **tatalaksana**: Penghambat produksi akueous sistemik · Tetes penurun produksi akueous · Tetes penambah aliran keluar · Agen hiperosmotik · Antiinflamasi tetes · Suportif
- **bedah**: Pilihan menurut TIO · Terapi definitif dan pemantauan
- **edukasi**: Kegawatan kondisi
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k28 -->

<!-- k29 -->
### k29: Laki-laki 29 tahun, mata merah sejak 2 bulan

36 segmen, 1 baris temuan.

- **anamnesis**: Karakteristik mata merah (+temuan) · Faktor risiko · Riwayat penyakit dan keluarga · Riwayat sosial dan pekerjaan
  - "Data pasien" (kedua mata, perih, membaik saat libur, las tanpa APD, bahan kimia) → temuan Karakteristik mata merah.
  - ⚠ Pertanyaan sumber "Data apa yang diperoleh?", tetapi mengikuti aturan, jawaban pasien tetap temuan.
- **pf**: Tekanan darah · Fungsi visual dan gerak bola mata · Palpebra · Konjungtiva · Segmen anterior lain
  - ⚠ Baris visus–gerak bola mata dan kornea–lensa diakhiri hasil "normal"; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
- **pp**: Bila curiga infeksi konjungtiva · Uji mata kering · Pewarnaan permukaan mata · Membedakan episkleritis dan skleritis · Pencitraan
- **diagnosis**: Diagnosis utama · Diagnosis banding
- **tatalaksana**: Bila gatal dominan · Bakteri · Virus · Alergi · Gonore · Terapi suportif
- **edukasi**: Kebiasaan menyentuh mata · Kontrol · APD dan pencegahan penularan
- **pencegahan**: Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit utama
<!-- /k29 -->

<!-- k30 -->
### k30: Anak 8 tahun, gatal-gatal sejak 2 tahun

38 segmen, 4 baris temuan.

- **anamnesis**: Lokasi awal dan perjalanan gatal (+temuan) · Riwayat pengobatan (+temuan) · Gejala sistemik lain · Riwayat keluarga
  - Jawaban pasien (awal di tungkai, digaruk lalu menebal; pil hijau 1 x 5 mg selama 2 tahun) → temuan; segmennya tanpa teks kunci.
- **pf**: Keadaan umum dan tanda vital (+temuan) · Antropometri (+temuan) · Status generalis dan kulit · Tanda sistemik yang dicari
  - KU/TTV dan BB 45 kg/TB 110 cm → temuan. Status generalis dan kulit menjadi kunci karena foto klinis tampil sebagai stimulus (2026-12-03).
- **pp**: Skrining · Mencari penyebab · Alur lanjutan menurut hasil hormon
- **diagnosis**: Diagnosis utama · Diagnosis banding
- **patof**: Aksis hormon · Efek kelebihan kortisol
- **tatalaksana**: Prinsip · Cara penghentian · Yang diwaspadai · Ekivalensi dosis · Alur pemantauan kortisol
- **lsk**: Antigatal · Steroid topikal · Potensi steroid topikal
- **edukasi** (tambahan AI): Penggunaan steroid · Perawatan kulit · Tanda bahaya
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Penyakit kulit · Kelainan hormonal
<!-- /k30 -->

<!-- k31 -->
### k31: Perempuan 23 tahun, dipukul suami 7 jam sebelum datang

33 segmen, 0 baris temuan.

- **anamnesis**: Identitas · Kronologis kejadian · Keluhan setelah kejadian · Riwayat kekerasan sebelumnya
  - ⚠ Baris kronologis dan keluhan setelah kejadian mencampur yang harus ditanyakan dengan jawaban pasien (dipukul 1x di mata kiri, tidak berdarah, perdarahan tidak ada); tetap kunci.
- **pf**: Status generalis · Status lokalis · Deskripsi luka pasien
  - ⚠ Contoh deskripsi memar pasien tetap kunci karena pertanyaannya "bagaimana mendeskripsikan lukanya".
- **pp**: Pencitraan bila perlu
- **diagnosis**: Status permintaan · Jenis luka · Mekanisme kejadian
- **kdrt**: Bentuk kekerasan · Siklus kekerasan · Ruang lingkup · Penyebab
- **tatalaksana**: Aspek medikolegal · Terapi medis dan psikologis · Konsultasi · Tindak lanjut dan keluarga
- **edukasi** (tambahan AI): Hak melapor · Rencana keselamatan · Pendampingan dan kerahasiaan
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Kompetensi terkait
<!-- /k31 -->

<!-- k32 -->
### k32: Laki-laki 23 tahun, datang ke IGD karena luka tembak 5 jam lalu

41 segmen, 6 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- **primary**: Airway (+temuan) · Breathing (+temuan) · Circulation (+temuan) · Disability (+temuan) · Exposure (+temuan)
  - Semua baris primary survey adalah hasil pasien (A clear, RR 20, nadi 100, GCS 15, trauma dada kiri) → temuan; kuncinya label A–E.
- **anamnesis**: Kronologis kejadian (+temuan) · Keluhan penyulit dada
  - Baris "Hasil" (ditembak saat naik motor, dada tidak tembus, lengan tembus, tindakan di klinik) → temuan Kronologis kejadian.
- **pf**: Keadaan umum dan tanda syok · Pemeriksaan dada · Tanda bahaya dan tindakan segera · Dinding dada: krepitasi dan luka terbuka
- **lokalis**: Luka di dada · Luka di lengan · Menilai jarak dan arah tembakan
  - ⚠ Deskripsi luka pasien tetap kunci karena pertanyaannya meminta mendeskripsikan luka secara forensik.
- **pp**: Pemeriksaan darah · Radiologi
- **diagnosis** (tambahan AI): Luka di dada · Luka di lengan · Yang perlu disingkirkan
- **tatalaksana**: Analgetik · Profilaksis tetanus · Antibiotik · Perdarahan
- **rujuk**: Indikasi rujuk · Indikasi torakotomi · Tindakan sebelum rujuk · Lokasi pemasangan drain
- **edukasi** (tambahan AI): Kondisi dan persetujuan · Tanda bahaya · Aspek hukum
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
- **skdi** (tambahan AI): Kompetensi terkait
<!-- /k32 -->

<!-- k33 -->
### k33: Pasien cedera saat atraksi dengan api

52 segmen, 0 baris temuan.

- Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
- Sumber tidak memuat data pasien tertentu, jadi tidak ada temuan.
- **primary**: Airway dan servikal · Breathing · Circulation · Disability · Exposure
- **cairan**: Indikasi resusitasi · Rumus resusitasi · Pemantauan · Analgesia · Pipa dan kateter · Radiologi · Cairan rumatan · Tujuan terapi cairan
- **anamnesis**: Riwayat singkat trauma · Riwayat paparan · Tambahan pada anak
- **pf**: Pemeriksaan menyeluruh · Derajat I dan IIa · Derajat IIb dan III · Luas pada dewasa · Luas pada anak · Kategori berat
- **pp**: Pemeriksaan darah · Monitor jantung dan oksigen · Radiologi
- **diagnosis**: Unsur rumusan diagnosis
- **dressing**: Derajat IIa–IIb · Derajat III · Kapan ganti balutan
- **nutrisi**: Kebutuhan kalori · Makronutrien · Mikronutrien
- **komplikasi**: Jaringan parut · Kontraktur
- **rujuk**: Usia dan luas · Derajat dan lokasi · Penyebab khusus · Kondisi penyerta
- **skdi**: Derajat 1–2 · Derajat 3–4
- **edukasi** (tambahan AI): Pertolongan pertama · Perawatan lanjutan di rumah
- **pencegahan** (tambahan AI): Health promotion · Specific protection · Early diagnosis and prompt treatment · Disability limitation · Rehabilitation
- **holistik** (tambahan AI): Aspek personal · Aspek klinis · Risiko internal · Risiko eksternal dan psikososial · Derajat fungsional
<!-- /k33 -->

## Gambar stimulus (2026-12-03)

Gambar bertanda `stimulus` tampil sebelum segmen dijawab (Simulasi: di kartu Penguji tanpa keterangan; Belajar: di bawah pertanyaan).
- k07 pp: EKG pasien, EKG lead posterior, foto toraks.
- k22 pf: foto klinis pasien (dipotong dari slide hlm. 335, tanpa teks).
- k25 pp: foto toraks.
- k30 pf: foto klinis pasien (dipotong dari hlm. 492); temuan status generalis/kulit dipindah jadi kunci.
- k31 pf: foto luka pasien (dipotong dari hlm. 510).
- ⚠ k13 pf: sumber tidak punya foto klinis/otoskopi pasien (slide PF berupa tabel hasil, slide stadium hanya teks), jadi dibiarkan seperti sebelumnya.
- ⚠ Belum dipasang: k16 pp (foto toraks menyatu dengan bagan alur), k23 diagnosis dan k25 pf (kurva pertumbuhan mungkin berisi coretan jawaban), k28 pf (foto berlabel diagnosis), k32 lokalis (bagan berisi teks jawaban).
