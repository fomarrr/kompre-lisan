@k32
% Segmen yang isinya hanya mengulang label digabung ke segmen terkait (2026-12-05); id komponen yang tersisa tidak berubah.
#primary
Airway |  | p1 | 0
Breathing |  | p2 | 1
Circulation |  | p3 | 2
Disability |  | p4 | 3
Exposure |  | p5 | 4
% Semua baris primary survey adalah hasil pasien (A clear, RR 20, nadi 100, GCS 15, trauma dada kiri) → temuan; kuncinya label A–E.
#anamnesis
Kronologis kejadian | 0 | p1,p2,p3,p4,p6 | 3
Keluhan penyulit dada | 1 | p5
% Baris "Hasil" (ditembak saat naik motor, dada tidak tembus, lengan tembus, tindakan di klinik) → temuan Kronologis kejadian.
#pf
Keadaan umum dan tanda syok | 0 | p1
Pemeriksaan dada | 1 | p4
Tanda bahaya dan tindakan segera | 2 | p2,p3
Dinding dada: krepitasi dan luka terbuka | 3-4 | p5,p6
#lokalis
Luka di dada | 0 | p1,p2,p3,p4
Luka di lengan | 1 | p1,p2,p3,p7
! Pada deskripsi lengan atas tertulis '5 cm di atas pergelangan tangan', janggal untuk lengan atas.
Menilai jarak dan arah tembakan | 2 | p5,p6
% ⚠ Deskripsi luka pasien tetap kunci karena pertanyaannya meminta mendeskripsikan luka secara forensik.
#pp
Pemeriksaan darah | 0+2+3 | p1,p4,p5 |  | c1
Radiologi | 1 | p2,p3 |  | c2
#tatalaksana
Analgetik | 0 | p1,p2,p3
Profilaksis tetanus | 1 | p4
Antibiotik | 2 | p5,p6,p7
Perdarahan | 3 | p8
! Frekuensi parasetamol tertulis 1 x 1000 mg.
#rujuk
Indikasi rujuk | 0-1 | p1,p2
Indikasi torakotomi | 2 | p3
Tindakan sebelum rujuk | 3 | p4
Lokasi pemasangan drain | 4 | p5
#diagnosis
Luka di dada | 0 | p1
Luka di lengan | 1 | p2
Yang perlu disingkirkan | 2 | p3
#edukasi
Kondisi dan persetujuan | 0 | p1,p2
Tanda bahaya | 1 | p3
Aspek hukum | 2 | p4
#pencegahan
Health promotion | 0 | p1
Specific protection | 1 | p2
Early diagnosis and prompt treatment | 2 | p3
Disability limitation | 3 | p4
Rehabilitation | 4 | p5
#holistik
Aspek personal | 0 | p1
Aspek klinis | 1 | p2
Risiko internal | 2 | p3
Risiko eksternal dan psikososial | 3 | p4
Derajat fungsional | 4 | p5
#skdi
Kompetensi terkait | 0 | p1
