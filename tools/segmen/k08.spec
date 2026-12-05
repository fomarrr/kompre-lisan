@k08
% Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
% Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
#anamnesis
Usia kehamilan, ANC, dan berat badan | 2+4 | p1,p4 | 1 | c1
Suplemen kehamilan | 3 | p2 |  | c2
Pola makan dan minum | 5 | p3 |  | c4
Riwayat lemas dan gejala penyerta | 6-7 | p5 |  | c5
Tanda infeksi | 8 | p6 |  | c6
Tekanan darah dan tanda bahaya | 9 | p7 |  | c7
Mual muntah awal kehamilan | 10 | p8 |  | c8
Perdarahan dan abortus | 11 | p9 |  | c9
Riwayat penyakit dahulu dan keluarga | 13-14 | p10 |  | c10
Menstruasi dan obstetri | 15-16 | p11 |  | c11
Kontrasepsi | 17 | p12 |  | c12
Sosial ekonomi | 18 | p13 |  | c13
% "HPHT lupa, kira-kira hamil 7–8 bulan" = jawaban pasien → temuan Usia kehamilan dan ANC.
% ⚠ "(jarang)", "(sering)", dan "(1, buruh)" adalah jawaban pasien di dalam baris kunci; tidak bisa dipisah tanpa mengubah teks, jadi tetap kunci.
#pf
Keadaan umum dan tanda vital |  | p1 | 0-1
Antropometri | 2 | p2
Mata |  | p3 | 3
Tanda komplikasi hipertensi kehamilan | 4 | p4
Tinggi fundus dan DJJ | 7-8 | p5,p6
Leopold |  | p7 | 9
Pemeriksaan jalan lahir | 10 | p8
% KU/TTV, konjungtiva pucat, dan hasil Leopold dipindah ke temuan (segmen tanpa teks kunci).
% ⚠ "Cek HELLP syndrome: hepatomegali tidak ada, edema tidak ada" mencampur kunci dan hasil; tetap kunci.
#pp
Pemeriksaan darah | 2+4+5 | p1,p2,p3,p4,p6,p7 | 0+1 | c1
Urin | 3 | p5 |  | c4
Persiapan persalinan | 6 |  |  | c7
! 'Rencana swab PCR menjelang kehamilan' kemungkinan maksudnya menjelang persalinan.
% Hasil DPL (Hb 6,8 dst.) dan apusan (mikrositik hipokrom) dipindah ke temuan.
% ⚠ "dipstick negatif" pada baris urin tetap kunci (satu baris dengan nama pemeriksaan).
#diagnosis
Status kehamilan | 0 | p1
Masalah darah | 1 | p2
Masalah sosial | 2 | p3
Diagnosis banding | 3 | p5,p6
Batas Hb pada kehamilan | 5 | p4
#tatalaksana
Indikasi transfusi dan dosis | 1-2 | p1,p2
! Syarat transfusi ditulis 'jika Ht > 20%' (arah tanda janggal).
Terapi oral lanjutan | 5-7 | p3,p4,p5
Vitamin C | 8 | p6
! Dosis vitamin C ditandai ragu oleh penulis sumber.
#pencegahan
Health promotion | 0 | p1
Specific protection | 1 | p2,p3
Early diagnosis | 2+6 | p4,p5
Prompt treatment | 3 | p6
Rehabilitasi | 4 | p7
#edukasi
Suplemen dan efek sampingnya | 0 | p1,p2 |  | c1
Pola makan | 1 | p3,p4 |  | c2
Pendampingan dan rencana kehamilan berikutnya | 2+3 | p5,p6 |  | c4
#skdi
Masalah utama | 0 | p1
#holistik
Aspek personal | 0 | p1
Aspek klinis | 1 | p2
Risiko internal | 2 | p3
Risiko eksternal dan psikososial | 3 | p4
Derajat fungsional | 4 | p5
