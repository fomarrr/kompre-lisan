@k03
% Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
% Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
#anamnesis
Gejala kardiorespirasi | 1-5 | p1,p2,p3,p4,p5
Komplikasi hipertensi | 8-11 | p6,p7
Komorbid dan kebiasaan | 13 | p8,p9
Kriteria mayor dan minor | 16-18 | p10,p11,p12
>> 14
% "Semuanya ada, tapi tidak ada komplikasi; ada keluhan nyeri pinggang bawah" = jawaban pasien → temuanBagian.
% ⚠ Label "Kriteria mayor dan minor" dipilih supaya nama kriteria (yang menyebut gagal jantung) tidak bocor.
#pf
Keadaan umum dan tanda vital |  | p1 | 0-1
Antropometri |  | p2 | 2
Tekanan vena jugularis |  | p3 | 3
Pemeriksaan jantung |  | p4,p5 | 4-10
Pemeriksaan paru |  | p5 | 11
Mata | 14 | p6
Ginjal | 15 | p7
Pinggang bawah | 16-18 | p8,p9
% ⚠ Baris 0–11 hanya berisi hasil (KU, TTV, antropometri, JVP, jantung, paru) tanpa teks kunci; jadi segmen tanpa teks kunci (labelnya = yang harus diminta) dengan hasilnya sebagai temuan.
#pp
Pemeriksaan darah | 1+2+3+7+8 | p1,p2,p3,p4,p7 | 0 | c1
! Slide menulis 'Peptine natriuretik'.
Rekam jantung | 4 | p5 |  | c5
Pemeriksaan saraf | 5 | p8 |  | c6
Radiologi dada | 6 | p6 |  | c7
Alasan pemeriksaan laboratorium | 11-14+17-19 | p9,p10 |  | c9
! Alasan HbA1c ditulis 'seberapa mampu Hb ikat oksigen'.
% "DPL → normal" dipindah ke temuan (segmen Darah perifer lengkap).
% ⚠ BNP 35 / NT-proBNP 125 pg/mL dibaca sebagai nilai batas, bukan hasil pasien; tetap kunci.
#diagnosis
Masalah utama | 0 | p1
Tekanan darah | 1 | p2
Status gizi | 2 | p3
Nyeri pinggang | 3 | p4
Klasifikasi kapasitas fungsional | 6-9 | p5,p6
#tata-chf
Penghambat RAAS dan beta bloker | 0-1 | p1,p2
Diuretik | 2-3 | p3,p4
Diet | 4 | p5
! Diet DASH di slide menulis Na < 8 g/hari.
Terapi alat | 7 | p7
Perawatan diri dan gaya hidup | 8-12 | p6,p12
Indikasi tiap golongan obat | 15-21 | p8,p9,p10,p11
! Indikasi ACE-I ditulis 'LVEF ≥ 40%', berbeda arah dengan indikasi obat lain.
#tata-komorbid
Komorbid hipertensi | 1-3 | p1
Komorbid DM atau CKD | 6-9 | p2,p3,p4
Hiperurisemia | 12 | p5
Nyeri pinggang: obat | 15 | p6
! Pemberian Na diklofenak (NSAID) pada pasien gagal jantung ditulis apa adanya.
Nyeri pinggang: nonfarmakologi | 16-18 | p7
#tak-terkontrol
Alasan dari pasien | 0-1 | p1,p2
Alasan dari penyakit | 2 | p3
% Tiga alasan satu baris dikelompokkan jadi dua segmen (pasien vs penyakit).
#edukasi
Perjalanan penyakit dan kepatuhan obat | 0-1 | p1,p2
Gaya hidup | 2 | p3
Edukasi komplikasi | 3 | p4
Tanda bahaya | 4 | p5
#resep
Resep penghambat RAAS | 0-1 | p1
! Resep memakai ramipril, sedangkan rencana terapi menulis captopril.
Resep beta bloker | 3-4 | p2
#holistik
Aspek personal | 0 | p1
Aspek klinis | 1 | p2
Risiko internal | 2 | p3
Risiko eksternal dan psikososial | 3 | p4
Derajat fungsional | 4 | p5
#pencegahan
Promosi kesehatan | 0 | p1
Perlindungan khusus | 1 | p2
Diagnosis dini dan pengobatan segera | 2 | p3
Pembatasan disabilitas | 3 | p4
Rehabilitasi | 4 | p5
#skdi
Masalah utama | 0 | p1
Tekanan darah | 1 | p2
Status gizi | 2 | p3
