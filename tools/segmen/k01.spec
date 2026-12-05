@k01
% Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
% Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
% Dibagi ulang. Sumber k01 tidak memuat hasil pemeriksaan pasien, jadi tidak ada temuan. Label lama "Tabel klasifikasi", "Alur dengan gejala", "Penyerta dan kelengkapan", "Fungsi organ dan profil lain", "Komplikasi lain", "Kebiasaan" diganti label spesifik; "Onset keluhan" digabung ke gejala klasik; komplikasi kronik dipisah jadi makro- dan mikrovaskular.
% ⚠ Id komponen k01 berubah arti; kartu Hafalan komponen k01 yang sudah pernah dinilai mulai dari jadwal yang tidak sesuai isi baru.
#anamnesis
Onset dan gejala klasik | 0-1 | p1,p2 |  | c1
Gejala tambahan | 2 | p3 |  | c2
Tanda komplikasi akut | 3-4 | p4 |  | c3
! Sumber menulis 'penkes' pada komplikasi akut; kemungkinan maksudnya penurunan kesadaran.
Komplikasi makrovaskular | 5 | p5 |  | c4
Komplikasi mikrovaskular | 6 | p6 |  | c5
Keluhan autonomik dan neurologis | 7+17 | p7 |  | c6
! Coretan tangan (glukosa < 50, membaik dengan gula, gejala) tampak seperti trias Whipple.
Riwayat penyakit dahulu | 9-12 | p9 |  | c8
Riwayat obstetri | 13 | p10 |  | c9
Riwayat keluarga | 14 | p11 |  | c10
Gaya hidup dan sosial ekonomi | 8+15 | p8,p12 |  | c11
Riwayat pengobatan | 16 | p13 |  | c12
#pf
Keadaan umum dan tanda vital | 0 | p1,p2
Mata | 1-2 | p3
Leher | 3 | p4
Paru dan jantung | 4-5 | p5
Abdomen | 6 | p6
Ekstremitas | 7 | p7,p8
#pp
Pemeriksaan darah | 0-1+2+3+4 | p1,p2,p3,p4 |  | c1
Urin | 5 | p5 |  | c5
Pemeriksaan mata | 6 | p6 |  | c6
Jantung dan radiologi | 7-8 | p7 |  | c7
Vaskular dan saraf tepi | 9-10 | p8 |  | c8
#diagnosis
Alur dengan gejala klasik | 0-3 | p7
! Alur 'normal → ulang 2x normal → OGTT' pada teks ketik tidak persis sama dengan gambar algoritma.
Alur tanpa gejala klasik | 4 | p8,p9
Rumusan diagnosis lengkap | 5+7 | p1
Sindrom metabolik | 6+20 | p10
! Teks ketik menulis HT sindrom metabolik >130/80 mmHg, coretan tangan 130/85. Batas lingkar pinggang di coretan (102/88 cm) berbeda dari batas Asia yang dipakai kasus lain di sumber (90/80 cm).
Kriteria diagnosis | 10-13 | p2,p3,p4,p5
! Kriteria diagnosis disalin dari tabel di slide.
Klasifikasi nilai glukosa | 15-18 | p6
#tata-nonfarmako
Komposisi makanan | 1-6 | p1,p2
Kebutuhan kalori dasar | 7-10 | p3,p4
Penyesuaian kalori | 11-16 | p5,p6,p7
! Slide tidak menulis tanda +/− untuk stres metabolik; ditulis 10–30%. Stres metabolik di slide ditulis 10–30% tanpa tanda +; kemungkinan maksudnya penambahan kalori.
Aktivitas fisik dan lama modifikasi gaya hidup | 18-19 | p8,p9
% "Modifikasi gaya hidup 3 bulan" (satu baris) digabung ke aktivitas fisik.
#tata-farmako
Lini pertama | 0 | p1
Sulfonilurea | 1-4 | p2,p3,p4
Penghambat glukosidase alfa | 5 | p5
Obat lipid | 6 | p6
Algoritme menurut HbA1c | 9-11 | p7,p8,p9
! Algoritme bertahun 2015.
Obat oral lain: dosis dan efek samping | 14-17 | p10,p11
! Dosis pioglitazone '1–3 x 15 mg' dan glibenclamide '5–20 mg' di tabel tangan berbeda dari kebiasaan/teks ketik.
Jenis insulin | 18 | p12
! Durasi insulin NPH dan regular pada foto kurang terbaca, tidak disalin.
% ⚠ Label golongan obat (Sulfonilurea, Penghambat glukosidase alfa) memberi tahu golongan yang ada di kunci; dibiarkan karena penguji biasa bertanya per golongan.
#tata-target
Target berat badan dan tekanan darah | 1-3 | p3,p6
Target glikemik | 4-6 | p1,p2
! Tabel tulisan tangan di hlm. 12 menulis target HbA1c < 6,5% (usia lanjut 7,5–8,5%), berbeda dari tabel ini (< 7%).
Target lipid | 7-9 | p4,p5
#hipoglikemia
Pasien sadar | 1-2 | p1,p2
Pemantauan dan cari penyebab | 3-4 | p2
! Slide menulis 'Petahankan' (salah ketik).
Pasien tidak sadar: langkah awal | 7-8 | p3,p4
Bolus ulang menurut GDS | 9-13 | p5,p6
Pemantauan lanjutan dan penghentian | 14-15 | p7
#edukasi
Perjalanan penyakit | 0 | p1 |  | c1
Edukasi komplikasi | 1 | p2 |  | c2
Efek samping obat | 2 | p3 |  | c3
Pola hidup, kontrol, dan perawatan diri | 3+4+5 | p4,p5,p6,p7 |  | c4
Cara minum obat | 6-9 | p8 |  | c7
#holistik
Aspek personal | 0-1 | p1
Aspek klinis | 2 | p2
Risiko internal | 3 | p3
Risiko eksternal dan psikososial | 4 | p4
Derajat fungsional | 5 | p5
% ⚠ Kalimat pengantar "Kerangka jawaban…" ikut di segmen Aspek personal karena bukan data pasien dan bukan judul.
#pencegahan
Promosi kesehatan | 0 | p1
Perlindungan khusus | 1 | p2
Diagnosis dini dan pengobatan segera | 2 | p3
Pembatasan disabilitas | 3 | p4
Rehabilitasi | 4 | p5
#skdi
Penyakit utama | 0 | p1
Hipoglikemia | 1-2 | p2
