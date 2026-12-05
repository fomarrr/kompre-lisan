@k02
% Pemeriksaan darah/laboratorium yang terpecah digabung jadi satu segmen (2026-12-05) agar label tidak membocorkan jenis tes.
% Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
% Dibagi ulang. Label lama "Hasil: keluhan utama", "Hasil: kebiasaan", "Hasil: RPK", "Hasil: sosial dan lain-lain", "Hasil pemeriksaan", "Hasil", "Diagnosis 1–5", "Temuan lain 1–3" dihapus; isinya jadi temuan atau segmen berlabel spesifik.
% ⚠ Id komponen k02 berubah arti; kartu Hafalan komponen k02 yang sudah pernah dinilai mulai dari jadwal yang tidak sesuai isi baru.
#anamnesis
Gejala hipertensi | 13 | p6,p1 | 1-2
Gaya hidup | 14 | p2 | 3-4
Riwayat berat badan | 15+24 | p8
Riwayat keluarga | 16+23 | p4 | 7-8
Sindrom metabolik | 17 | p8
Kerusakan organ target | 18 | p7
Faktor risiko aterosklerotik | 21-22+25 | p9,p3 | 5-6
! Batas usia di sini (pria > 40, wanita > 50) berbeda dari batas skrining profil lipid di slide pencegahan (≥ 45 dan ≥ 55).
Riwayat penyakit dahulu | 26 | p10
Penyakit dan obat penyerta | 27 | p11
Riwayat sosial dan pembiayaan | 9 | p5 | 10
% Hasil anamnesis (baris 1–8, 10) dipindah ke temuan: keluhan nyeri kepala → Gejala hipertensi; makan/olahraga → Gaya hidup; merokok/alkohol → Faktor risiko aterosklerotik; RPK ayah → Riwayat keluarga; kebiasaan menyetir, keluarga, kegiatan sosial → Riwayat sosial.
% ⚠ Baris "RPSos: pekerjaan, stressor di pekerjaan? BPJS" ada di blok hasil tetapi berbentuk pertanyaan; dijadikan kunci segmen Riwayat sosial dan pembiayaan. "Merokok? Iya, berapa banyak, sejak kapan" dan "Usia berapa? Ada jantung juga kah?" campuran hasil dan pertanyaan; dijadikan temuan.
#pf
Keadaan umum, tanda vital, antropometri | 8+17 | p1,p2,p3 | 1+2-4 | c2
Jantung dan tiroid | 9-11 | p4 |  | c3
Neurologis | 12 | p5 |  | c4
Ekstremitas | 13 | p6 |  | c5
Pembuluh darah leher | 16 | p7 |  | c6
Tanda penyebab sekunder | 18 | p8 |  | c7
! 'LP' juga tercantum di daftar penyebab dislipidemia sekunder; maksudnya tidak jelas.
>> 5
% TD, BB/TB, IMT, LP dipindah ke temuan (Tanda vital, Antropometri); "Lain-lain DBN" jadi temuanBagian.
% ⚠ Sumber tidak punya kunci "ukur BB/TB/IMT"; BB/TB dan IMT pasien ditempel ke segmen Antropometri (kuncinya lingkar perut).
#pp
Pemeriksaan laboratorium | 5+6+7+8+9-11+15 | p1,p2,p3,p4,p5,p8 | 1+2 | c1
% Segmen "Hasil" dihapus: TG 250 → temuan Profil lipid, GDP 125 → temuan Gula darah.
Pemeriksaan jantung | 12 | p6 |  | c6
Pencitraan | 13-14 | p7 |  | c7
#holistik
Aspek personal | 0-3 | p1,p2,p3
Aspek klinis | 4 | p4
Risiko internal | 5 | p5
Risiko eksternal dan psikososial | 6 | p6
Derajat fungsional | 7 | p7
#diagnosis
Tekanan darah | 0 | p1
Profil lipid | 1-3 | p2
Gula darah puasa | 4-5 | p3
Nyeri kepala | 6 | p4
Status gizi | 7-9 | p5,p6
! IMT tepat 25 tidak tercakup ('23–24,9 over, > 25 obese').
Penegakan hipertensi | 12 | p7
Klasifikasi derajat hipertensi | 13-14 | p8,p9
! Slide menulis stage III dengan tanda ≥ bergaris bawah.
Data pendukung lipid | 17-19 |
Kriteria nyeri kepala | 22-25 | p10,p11
Kriteria bentuk kronik | 26-27 | p12
! Kriteria TTH kronik 'selama setidaknya 6 bulan' ditulis apa adanya.
% Label "Diagnosis 1–5" diganti label masalah (Tekanan darah, Profil lipid, Gula darah puasa, Nyeri kepala, Status gizi) supaya tidak membocorkan diagnosis. Judul "Temuan lain: …" di sumber sebenarnya berisi kriteria, jadi tetap kunci.
% ⚠ Angka pasien di alasan diagnosis (TG 250, GDP 125, IMT 24,8, LP 92) tetap di kunci karena pertanyaannya "beserta alasannya".
#pencegahan
Health promotion | 0-1 | p1
Specific protection | 2 | p2,p3,p4
Diet hipertensi | 8-9 |
! 'Beralkohol (durian, tape)' dan 'gula merah' sebagai penambah rasa ditulis apa adanya.
Diet dislipidemia | 12-15 |
Kriteria skrining lipid keluarga | 18-22 | p8
Early diagnosis & prompt treatment | 3 | p5
Disability limitation dan rehabilitasi | 4-5 | p6,p7
% Rehabilitation (isi "-") digabung dengan Disability limitation.
#tatalaksana
Obat tekanan darah | 0 | p1,p2
Obat penurun lipid | 1 | p3,p4
Penilaian risiko kardiovaskular | 2 | p7
Obat nyeri kepala | 3 | p5,p6
Terapi inisial hipertensi | 6+10 | p8,p9
! Teks menulis captopril tunggal, sedangkan algoritma di gambar menganjurkan kombinasi dua obat sebagai terapi inisial.
Langkah lanjut hipertensi | 7-8 | p10,p11
Indikasi beta bloker | 9 | p12
Intensitas statin | 13-16 | p13,p14
#edukasi
Diet dan berat badan | 1 | p2,p3 |  | c2
Merokok dan aktivitas fisik | 2+3 | p4,p5 |  | c4
Edukasi komplikasi dan keluarga | 0+4 | p1,p6 |  | c5
#skdi
Tekanan darah | 0 | p1
Lipid | 1 | p2
Nyeri kepala | 2 | p3
Status gizi | 3 | p4
