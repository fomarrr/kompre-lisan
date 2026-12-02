(window.KASUS = window.KASUS || []).push({
 "id": "k33",
 "noSumber": null,
 "judul": "Pasien cedera saat atraksi dengan api",
 "stase": "Bedah",
 "topik": [
  "bedah plastik",
  "trauma",
  "kegawatdaruratan"
 ],
 "hal": [
  527,
  547
 ],
 "vignette": "Sumber tidak memuat teks soal, hanya rangkaian foto: seseorang menyemburkan api saat atraksi, kendaraan ambulans, sebuah klinik dengan pertanyaan \"Ada apa ya?\", dan kulit seorang anak yang tampak kemerahan dengan lepuh. Lakukan pendekatan dan tata laksana.",
 "vignetteSimulasi": "Seorang pasien datang setelah cedera saat atraksi menyemburkan api. Kulit tampak kemerahan dengan lepuh. Lakukan pendekatan dan tata laksana.",
 "pertanyaanSumber": [
  "Primary survey",
  "Secondary survey",
  "Wound dressing",
  "Terapi nutrisi",
  "Kriteria rujuk"
 ],
 "catatan": "Vignette disusun dari foto pada slide; sumber tidak menuliskan identitas atau keluhan.",
 "bagian": [
  {
   "id": "primary",
   "jenis": "tatalaksana",
   "sumberHal": [
    534,
    535,
    536,
    537
   ],
   "tanya": "Lakukan primary survey pada pasien luka bakar.",
   "tanyaSimulasi": "Lakukan primary survey pada pasien ini.",
   "isi": `**A (airway + servikal)**: tanda trauma inhalasi: luka bakar wajah, alis dan bulu hidung terbakar, edema mukosa bibir dan intraoral, lidah bengkak (ragu: laringoskopi); suara serak, wheezing, gargling; aliran udara menurun/tidak ada. Jaga patensi; bila ada 3 tanda terakhir pada look: intubasi; collar neck
**B (breathing)**: usaha napas, sianosis, tracheal tug, otot bantu, saturasi; keracunan CO (merah cherry, tidak bernapas); eskar melingkar dada → eskarotomi. Waspada napas < 10 atau > 30x/menit; oksigen 100% 12–15 L/menit NRM; nilai indikasi intubasi
**C (circulation)**: TD, CRT < 2 detik, hipovolemia, eskar melingkar ekstremitas → eskarotomi; IV 2 jalur besar (no. 16) di area tidak terbakar, bila tidak bisa vena seksi; ambil DPL, elektrolit, AGD, laktat; bolus kristaloid (RL); cari perdarahan lain (toraks, abdomen, pelvis, femur)
**D**: GCS, AVPU, refleks cahaya pupil
**E**: lepas aksesoris dan pakaian, miringkan untuk melihat sisi posterior, jaga hangat, hitung luas dengan rule of nines`,
   "poin": [
    {
     "id": "p1",
     "t": "Alis/bulu hidung terbakar, edema mukosa, suara serak",
     "q": "Tanda trauma inhalasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Tanda inhalasi berat → intubasi; collar neck",
     "q": "Tindakan airway?",
     "jenis": "algoritma"
    },
    {
     "id": "p3",
     "t": "Oksigen 100% 12–15 L/menit via NRM",
     "q": "Oksigen yang diberikan?",
     "jenis": "dosis"
    },
    {
     "id": "p4",
     "t": "Eskar melingkar dada/ekstremitas: eskarotomi",
     "q": "Indikasi eskarotomi?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "IV 2 jalur besar no. 16, RL",
     "q": "Akses dan cairan pada circulation?",
     "jenis": "dosis"
    },
    {
     "id": "p6",
     "t": "Pemeriksaan darah: DPL, elektrolit, AGD, laktat"
    },
    {
     "id": "p7",
     "t": "AVPU dan pupil",
     "q": "Penilaian disability?",
     "jenis": "kriteria"
    },
    {
     "id": "p8",
     "t": "Exposure, jaga hangat, rule of nines"
    }
   ],
   "gambar": [
    {
     "src": "img/k33/p534.jpg",
     "asal": "eksternal",
     "ket": "Airway"
    },
    {
     "src": "img/k33/p535.jpg",
     "asal": "eksternal",
     "ket": "Breathing"
    },
    {
     "src": "img/k33/p536.jpg",
     "asal": "eksternal",
     "ket": "Circulation"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Airway dan servikal",
     "isi": `**A (airway + servikal)**: tanda trauma inhalasi: luka bakar wajah, alis dan bulu hidung terbakar, edema mukosa bibir dan intraoral, lidah bengkak (ragu: laringoskopi); suara serak, wheezing, gargling; aliran udara menurun/tidak ada. Jaga patensi; bila ada 3 tanda terakhir pada look: intubasi; collar neck`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c2",
     "label": "Breathing",
     "isi": `**B (breathing)**: usaha napas, sianosis, tracheal tug, otot bantu, saturasi; keracunan CO (merah cherry, tidak bernapas); eskar melingkar dada → eskarotomi. Waspada napas < 10 atau > 30x/menit; oksigen 100% 12–15 L/menit NRM; nilai indikasi intubasi`,
     "poin": [
      "p3",
      "p4"
     ]
    },
    {
     "id": "c3",
     "label": "Circulation",
     "isi": `**C (circulation)**: TD, CRT < 2 detik, hipovolemia, eskar melingkar ekstremitas → eskarotomi; IV 2 jalur besar (no. 16) di area tidak terbakar, bila tidak bisa vena seksi; ambil DPL, elektrolit, AGD, laktat; bolus kristaloid (RL); cari perdarahan lain (toraks, abdomen, pelvis, femur)`,
     "poin": [
      "p4",
      "p5",
      "p6"
     ]
    },
    {
     "id": "c4",
     "label": "Disability",
     "isi": `**D**: GCS, AVPU, refleks cahaya pupil`,
     "poin": [
      "p7"
     ]
    },
    {
     "id": "c5",
     "label": "Exposure",
     "isi": `**E**: lepas aksesoris dan pakaian, miringkan untuk melihat sisi posterior, jaga hangat, hitung luas dengan rule of nines`,
     "poin": [
      "p8"
     ]
    }
   ]
  },
  {
   "id": "cairan",
   "jenis": "tatalaksana",
   "tanya": "Bagaimana resusitasi cairan, analgesia, dan pemasangan pipa? Sebutkan rumusnya.",
   "isi": `- Indikasi resusitasi: luas > 20% (dewasa), > 10% (anak)
- Parkland modifikasi: 3–4 ml/kgBB/% luas luka bakar; anak ditambah cairan rumatan; kristaloid (Hartmann/RL)
- Separuh dalam 8 jam pertama, sisanya 16 jam berikutnya; dihitung sejak saat trauma
- Monitor: produksi urin tiap jam, EKG, nadi, TD, napas, pulse oximetry, AGD; titrasi
- Analgesia: morfin IV 0,05–0,1 mg/kg, titrasi
- Pipa: NGT bila luas > 10% (anak) / > 20% (dewasa), cedera penyerta, atau dekompresi; kateter Foley untuk urin
- Radiologi: tulang servikal, toraks, panggul, lain sesuai indikasi
**Rumatan (Darrow)**: 10 kg pertama 100, 10 kg kedua 50, selanjutnya 20 ml/kgBB/24 jam
**Modifikasi Holliday-Segar**: 4, 2, 1 ml/kgBB/jam
**Tujuan terapi cairan**: resusitasi, rumatan, replacement, redistribusi`,
   "poin": [
    {
     "id": "p1",
     "t": "Dewasa > 20%, anak > 10%",
     "q": "Indikasi resusitasi cairan?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Parkland: 3–4 ml/kg/% luas",
     "q": "Rumus resusitasi cairan?",
     "jenis": "dosis"
    },
    {
     "id": "p3",
     "t": "½ dalam 8 jam, ½ dalam 16 jam sejak trauma",
     "q": "Pembagian waktu pemberian?",
     "jenis": "algoritma"
    },
    {
     "id": "p4",
     "t": "Monitor urin tiap jam dan titrasi"
    },
    {
     "id": "p5",
     "t": "Morfin IV 0,05–0,1 mg/kg",
     "q": "Analgesia dan dosis?",
     "jenis": "dosis"
    },
    {
     "id": "p6",
     "t": "NGT: anak > 10%, dewasa > 20%",
     "q": "Indikasi NGT?",
     "jenis": "kriteria"
    },
    {
     "id": "p7",
     "t": "Darrow: 100/50/20 ml/kgBB/24 jam",
     "q": "Rumus rumatan Darrow?",
     "jenis": "dosis"
    },
    {
     "id": "p8",
     "t": "4-2-1 ml/kgBB/jam",
     "q": "Rumus Holliday-Segar?",
     "jenis": "dosis"
    },
    {
     "id": "p9",
     "t": "Resusitasi, rumatan, replacement, redistribusi",
     "q": "Tujuan terapi cairan?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k33/p538.jpg",
     "asal": "eksternal",
     "ket": "Cairan, analgesia, pipa, dan rumus rumatan"
    }
   ],
   "catatan": "Slide menulis 'Harold-Segar' dan 'Darrow'.",
   "komponen": [
    {
     "id": "c1",
     "label": "Indikasi resusitasi",
     "isi": `- Indikasi resusitasi: luas > 20% (dewasa), > 10% (anak)`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Rumus resusitasi",
     "isi": `- Parkland modifikasi: 3–4 ml/kgBB/% luas luka bakar; anak ditambah cairan rumatan; kristaloid (Hartmann/RL)
- Separuh dalam 8 jam pertama, sisanya 16 jam berikutnya; dihitung sejak saat trauma`,
     "poin": [
      "p2",
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Pemantauan",
     "isi": `- Monitor: produksi urin tiap jam, EKG, nadi, TD, napas, pulse oximetry, AGD; titrasi`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c4",
     "label": "Analgesia",
     "isi": `- Analgesia: morfin IV 0,05–0,1 mg/kg, titrasi`,
     "poin": [
      "p5"
     ]
    },
    {
     "id": "c5",
     "label": "Pipa dan kateter",
     "isi": `- Pipa: NGT bila luas > 10% (anak) / > 20% (dewasa), cedera penyerta, atau dekompresi; kateter Foley untuk urin`,
     "poin": [
      "p6"
     ]
    },
    {
     "id": "c6",
     "label": "Radiologi",
     "isi": `- Radiologi: tulang servikal, toraks, panggul, lain sesuai indikasi`,
     "poin": []
    },
    {
     "id": "c7",
     "label": "Cairan rumatan",
     "isi": `**Rumatan (Darrow)**: 10 kg pertama 100, 10 kg kedua 50, selanjutnya 20 ml/kgBB/24 jam
**Modifikasi Holliday-Segar**: 4, 2, 1 ml/kgBB/jam`,
     "poin": [
      "p7",
      "p8"
     ],
     "catatan": "Slide menulis 'Harold-Segar' dan 'Darrow'."
    },
    {
     "id": "c8",
     "label": "Tujuan terapi cairan",
     "isi": `**Tujuan terapi cairan**: resusitasi, rumatan, replacement, redistribusi`,
     "poin": [
      "p9"
     ]
    }
   ]
  },
  {
   "id": "anamnesis",
   "jenis": "anamnesis",
   "sumberHal": [
    539
   ],
   "tanya": "Apa yang digali pada secondary survey?",
   "isi": `**AMPLE**: alergi; obat yang dikonsumsi; penyakit terdahulu; makan terakhir; peristiwa saat trauma
**Luka bakar**: durasi paparan, jenis pakaian, suhu dan kondisi air bila air panas, kecukupan pertolongan pertama
**Anak**: tambah riwayat kehamilan, kelahiran, tumbuh kembang, imunisasi`,
   "poin": [
    {
     "id": "p1",
     "t": "Allergy, Medicine, Past illness, Last meal, Event",
     "q": "Kepanjangan AMPLE?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Durasi paparan"
    },
    {
     "id": "p3",
     "t": "Jenis pakaian"
    },
    {
     "id": "p4",
     "t": "Suhu dan kondisi air"
    },
    {
     "id": "p5",
     "t": "Pertolongan pertama"
    },
    {
     "id": "p6",
     "t": "Tambahan pada anak"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Riwayat singkat trauma",
     "isi": `**AMPLE**: alergi; obat yang dikonsumsi; penyakit terdahulu; makan terakhir; peristiwa saat trauma`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Riwayat paparan",
     "isi": `**Luka bakar**: durasi paparan, jenis pakaian, suhu dan kondisi air bila air panas, kecukupan pertolongan pertama`,
     "poin": [
      "p2",
      "p3",
      "p4",
      "p5"
     ]
    },
    {
     "id": "c3",
     "label": "Tambahan pada anak",
     "isi": `**Anak**: tambah riwayat kehamilan, kelahiran, tumbuh kembang, imunisasi`,
     "poin": [
      "p6"
     ]
    }
   ]
  },
  {
   "id": "pf",
   "jenis": "pf",
   "sumberHal": [
    540,
    542,
    543
   ],
   "tanya": "Bagaimana menilai derajat, luas, dan berat luka bakar?",
   "tanyaSimulasi": "Bagaimana menilai derajat, luas, dan berat lukanya?",
   "isi": `- Secondary survey: pemeriksaan kepala sampai kaki setelah ancaman nyawa teratasi
- I (superfisial): epidermis; merah, kering, nyeri; hilang 48–72 jam tanpa cacat
- IIa: epidermis + sebagian dermis; merah muda, bula, bengkak, nyeri; sembuh 2 minggu, parut minimal
- IIb: dermis dalam; merah-pucat, basah, nyeri (-); sembuh minggu–bulan dengan parut
- III: seluruh dermis atau lebih; putih, eskar, tanpa perfusi dan sensasi; granulasi setelah minggu kedua → skin graft cegah kontraktur
**Rule of nines dewasa**: kepala 9; badan depan 18; belakang 18; tiap lengan 9; tiap tungkai 18; genital 1
**Anak**: kepala 18; badan depan 18; belakang 18; tiap lengan 9; tiap tungkai 14
**Berat**: ringan: II < 15%; sedang: II 15–25% atau III < 10% (kecuali wajah, tangan, kaki); berat: II > 25%, III > 10% atau di wajah/tangan/kaki, listrik, disertai trauma jalan napas, fraktur, jaringan lunak luas`,
   "poin": [
    {
     "id": "p1",
     "t": "I: epidermis, merah, kering, nyeri",
     "q": "Ciri derajat I?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "IIa: bula, nyeri, sembuh 2 minggu",
     "q": "Ciri derajat IIa?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "IIb: basah, pucat, tidak nyeri",
     "q": "Ciri derajat IIb?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "III: eskar putih, tanpa sensasi",
     "q": "Ciri derajat III?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Dewasa: 9-18-18-9-18-1",
     "q": "Rule of nines dewasa?",
     "jenis": "kriteria"
    },
    {
     "id": "p6",
     "t": "Anak: kepala 18, tungkai 14",
     "q": "Beda rule of nines anak?",
     "jenis": "kriteria"
    },
    {
     "id": "p7",
     "t": "Sedang: II 15–25% atau III < 10%",
     "q": "Kriteria luka bakar sedang?",
     "jenis": "kriteria"
    },
    {
     "id": "p8",
     "t": "Berat: II > 25%, III > 10%, area khusus, listrik, trauma penyerta",
     "q": "Kriteria luka bakar berat?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k33/p542.jpg",
     "asal": "eksternal",
     "ket": "Rule of nines"
    },
    {
     "src": "img/k33/p540.jpg",
     "asal": "eksternal",
     "ket": "Derajat luka bakar"
    },
    {
     "src": "img/k33/p541.jpg",
     "asal": "eksternal",
     "ket": "Kategori kedalaman luka bakar"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Pemeriksaan menyeluruh",
     "isi": `- Secondary survey: pemeriksaan kepala sampai kaki setelah ancaman nyawa teratasi`,
     "poin": []
    },
    {
     "id": "c2",
     "label": "Derajat I dan IIa",
     "isi": `- I (superfisial): epidermis; merah, kering, nyeri; hilang 48–72 jam tanpa cacat
- IIa: epidermis + sebagian dermis; merah muda, bula, bengkak, nyeri; sembuh 2 minggu, parut minimal`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Derajat IIb dan III",
     "isi": `- IIb: dermis dalam; merah-pucat, basah, nyeri (-); sembuh minggu–bulan dengan parut
- III: seluruh dermis atau lebih; putih, eskar, tanpa perfusi dan sensasi; granulasi setelah minggu kedua → skin graft cegah kontraktur`,
     "poin": [
      "p3",
      "p4"
     ]
    },
    {
     "id": "c4",
     "label": "Luas pada dewasa",
     "isi": `**Rule of nines dewasa**: kepala 9; badan depan 18; belakang 18; tiap lengan 9; tiap tungkai 18; genital 1`,
     "poin": [
      "p5"
     ]
    },
    {
     "id": "c5",
     "label": "Luas pada anak",
     "isi": `**Anak**: kepala 18; badan depan 18; belakang 18; tiap lengan 9; tiap tungkai 14`,
     "poin": [
      "p6"
     ]
    },
    {
     "id": "c6",
     "label": "Kategori berat",
     "isi": `**Berat**: ringan: II < 15%; sedang: II 15–25% atau III < 10% (kecuali wajah, tangan, kaki); berat: II > 25%, III > 10% atau di wajah/tangan/kaki, listrik, disertai trauma jalan napas, fraktur, jaringan lunak luas`,
     "poin": [
      "p7",
      "p8"
     ]
    }
   ]
  },
  {
   "id": "pp",
   "jenis": "pp",
   "sumberHal": [
    536,
    538
   ],
   "tanya": "Pemeriksaan penunjang apa yang diperlukan?",
   "isi": `- DPL, elektrolit, AGD, laktat
- EKG, pulse oximetry
- Radiologi: servikal, toraks, panggul, lain sesuai indikasi`,
   "poin": [
    {
     "id": "p1",
     "t": "DPL"
    },
    {
     "id": "p2",
     "t": "Elektrolit"
    },
    {
     "id": "p3",
     "t": "AGD dan laktat"
    },
    {
     "id": "p4",
     "t": "EKG dan pulse oximetry"
    },
    {
     "id": "p5",
     "t": "Foto servikal, toraks, panggul"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Darah",
     "isi": `- DPL, elektrolit, AGD, laktat`,
     "poin": [
      "p1",
      "p2",
      "p3"
     ]
    },
    {
     "id": "c2",
     "label": "Monitor jantung dan oksigen",
     "isi": `- EKG, pulse oximetry`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c3",
     "label": "Radiologi",
     "isi": `- Radiologi: servikal, toraks, panggul, lain sesuai indikasi`,
     "poin": [
      "p5"
     ]
    }
   ]
  },
  {
   "id": "diagnosis",
   "jenis": "diagnosis",
   "sumberHal": [
    540,
    542,
    543
   ],
   "tanya": "Bagaimana merumuskan diagnosisnya?",
   "isi": `- Luka bakar, sebut penyebab, derajat (I–III), luas (% TBSA), lokasi, dan kategori berat (ringan/sedang/berat)`,
   "poin": [
    {
     "id": "p1",
     "t": "Luka bakar dan penyebabnya"
    },
    {
     "id": "p2",
     "t": "Derajat"
    },
    {
     "id": "p3",
     "t": "Luas % TBSA"
    },
    {
     "id": "p4",
     "t": "Lokasi"
    },
    {
     "id": "p5",
     "t": "Kategori berat"
    }
   ],
   "gambar": [],
   "catatan": "Sumber tidak menuliskan diagnosis untuk pasien tertentu; rumusan disusun dari slide klasifikasi.",
   "komponen": [
    {
     "id": "c1",
     "label": "Unsur rumusan diagnosis",
     "isi": `- Luka bakar, sebut penyebab, derajat (I–III), luas (% TBSA), lokasi, dan kategori berat (ringan/sedang/berat)`,
     "poin": [
      "p1",
      "p2",
      "p3",
      "p4",
      "p5"
     ],
     "catatan": "Sumber tidak menuliskan diagnosis untuk pasien tertentu; rumusan disusun dari slide klasifikasi."
    }
   ]
  },
  {
   "id": "dressing",
   "jenis": "tatalaksana",
   "tanya": "Bagaimana perawatan lukanya?",
   "isi": `- IIa: transparent film dressing
- IIa–IIb: foam dressing, moist exposed burn ointment, tulle/kasa lembap
- III: nano-crystal silver, krim silver sulfadiazin, salep antibiotik
- Ganti balutan bila: terlepas, cairan tembus, eksudat bocor, bau busuk, demam tanpa penjelasan, bengkak jaringan perifer`,
   "poin": [
    {
     "id": "p1",
     "t": "IIa: transparent film",
     "q": "Balutan derajat IIa?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Foam dan moist ointment pada IIa–IIb"
    },
    {
     "id": "p3",
     "t": "III: silver sulfadiazin, nanokristal silver",
     "q": "Balutan derajat III?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Lepas, tembus, bocor, bau, demam, bengkak",
     "q": "Kapan balutan diganti?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k33/p544.jpg",
     "asal": "eksternal",
     "ket": "Pilihan balutan"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Derajat IIa–IIb",
     "isi": `- IIa: transparent film dressing
- IIa–IIb: foam dressing, moist exposed burn ointment, tulle/kasa lembap`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c2",
     "label": "Derajat III",
     "isi": `- III: nano-crystal silver, krim silver sulfadiazin, salep antibiotik`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Kapan ganti balutan",
     "isi": `- Ganti balutan bila: terlepas, cairan tembus, eksudat bocor, bau busuk, demam tanpa penjelasan, bengkak jaringan perifer`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "nutrisi",
   "jenis": "tatalaksana",
   "tanya": "Bagaimana terapi nutrisinya?",
   "isi": `- Hipermetabolik: nutrisi 2x lebih banyak
- Kalori 24 jam = (25 kkal x kgBB) + (40 kkal x %TBSA)
- Karbohidrat 30–40% (tidak lebih dari 5 mg/kgBB); protein 2,5–3 g/kg/hari; lemak 15–25 g/hari
- Antioksidan; vitamin A dan beta karoten 10.000 IU/hari; vitamin C 500–1000 mg/hari; vitamin E 100–400 IU/hari`,
   "poin": [
    {
     "id": "p1",
     "t": "(25 kkal x kgBB) + (40 kkal x %TBSA)",
     "q": "Rumus kebutuhan kalori 24 jam?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Protein 2,5–3 g/kg/hari",
     "q": "Kebutuhan protein?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Karbohidrat 30–40%; lemak 15–25 g/hari",
     "q": "Kebutuhan karbohidrat dan lemak?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Vit A 10.000 IU; C 500–1000 mg; E 100–400 IU",
     "q": "Dosis mikronutrien?",
     "jenis": "dosis"
    },
    {
     "id": "p5",
     "t": "Hipermetabolik"
    }
   ],
   "gambar": [],
   "catatan": "Batas karbohidrat tertulis '5 mg/kgBB' tanpa satuan waktu; janggal.",
   "komponen": [
    {
     "id": "c1",
     "label": "Kebutuhan kalori",
     "isi": `- Hipermetabolik: nutrisi 2x lebih banyak
- Kalori 24 jam = (25 kkal x kgBB) + (40 kkal x %TBSA)`,
     "poin": [
      "p1",
      "p5"
     ]
    },
    {
     "id": "c2",
     "label": "Makronutrien",
     "isi": `- Karbohidrat 30–40% (tidak lebih dari 5 mg/kgBB); protein 2,5–3 g/kg/hari; lemak 15–25 g/hari`,
     "poin": [
      "p2",
      "p3"
     ],
     "catatan": "Batas karbohidrat tertulis '5 mg/kgBB' tanpa satuan waktu; janggal."
    },
    {
     "id": "c3",
     "label": "Mikronutrien",
     "isi": `- Antioksidan; vitamin A dan beta karoten 10.000 IU/hari; vitamin C 500–1000 mg/hari; vitamin E 100–400 IU/hari`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "komplikasi",
   "jenis": "lain",
   "tanya": "Apa komplikasi lanjut luka bakar?",
   "isi": `- Parut hipertrofi: menebal, tidak rata, gelap, tidak melebihi batas luka
- Keloid: melebihi batas luka; deltoid, sternum, punggung, telinga
- Kontraktur: dapat menyebabkan deformitas; dibebaskan dengan graft atau flap`,
   "poin": [
    {
     "id": "p1",
     "t": "Hipertrofi: dalam batas luka",
     "q": "Beda parut hipertrofi dan keloid?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Predileksi keloid"
    },
    {
     "id": "p3",
     "t": "Kontraktur"
    },
    {
     "id": "p4",
     "t": "Tata laksana kontraktur: graft atau flap"
    },
    {
     "id": "p5",
     "t": "Deformitas"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Jaringan parut",
     "isi": `- Parut hipertrofi: menebal, tidak rata, gelap, tidak melebihi batas luka
- Keloid: melebihi batas luka; deltoid, sternum, punggung, telinga`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c2",
     "label": "Kontraktur",
     "isi": `- Kontraktur: dapat menyebabkan deformitas; dibebaskan dengan graft atau flap`,
     "poin": [
      "p3",
      "p4",
      "p5"
     ]
    }
   ]
  },
  {
   "id": "rujuk",
   "jenis": "tatalaksana",
   "tanya": "Kapan pasien dirujuk ke pusat luka bakar?",
   "isi": `- Usia < 1 tahun; 1–2 tahun dengan > 5% TBSA; > 2 tahun partial thickness > 10% TBSA
- Derajat III
- Wajah, jari tangan, jari kaki, genitalia, perineum; melingkari tangan atau dada
- Listrik/petir, kimia, inhalasi
- Penyakit penyulit, disertai trauma, anak dicurigai korban kekerasan, sepsis, tata laksana tidak tersedia di fasilitas primer`,
   "poin": [
    {
     "id": "p1",
     "t": "< 1 th; 1–2 th > 5%; > 2 th > 10%",
     "q": "Kriteria rujuk menurut usia dan luas?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Derajat III"
    },
    {
     "id": "p3",
     "t": "Wajah, jari, genitalia, perineum, melingkar",
     "q": "Area yang wajib dirujuk?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Listrik, kimia, inhalasi",
     "q": "Mekanisme yang wajib dirujuk?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Penyulit, trauma, sepsis"
    },
    {
     "id": "p6",
     "t": "Curiga kekerasan pada anak"
    },
    {
     "id": "p7",
     "t": "Fasilitas tidak memadai"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Usia dan luas",
     "isi": `- Usia < 1 tahun; 1–2 tahun dengan > 5% TBSA; > 2 tahun partial thickness > 10% TBSA`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Derajat dan lokasi",
     "isi": `- Derajat III
- Wajah, jari tangan, jari kaki, genitalia, perineum; melingkari tangan atau dada`,
     "poin": [
      "p2",
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Penyebab khusus",
     "isi": `- Listrik/petir, kimia, inhalasi`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c4",
     "label": "Kondisi penyerta",
     "isi": `- Penyakit penyulit, disertai trauma, anak dicurigai korban kekerasan, sepsis, tata laksana tidak tersedia di fasilitas primer`,
     "poin": [
      "p5",
      "p6",
      "p7"
     ]
    }
   ]
  },
  {
   "id": "skdi",
   "jenis": "skdi",
   "tanya": "SKDI berapa?",
   "isi": `- Luka bakar derajat 1 dan 2: 4A
- Luka bakar derajat 3 dan 4: 3B`,
   "poin": [
    {
     "id": "p1",
     "t": "Derajat 1–2: 4A",
     "q": "SKDI luka bakar derajat 1 dan 2?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Derajat 3–4: 3B",
     "q": "SKDI luka bakar derajat 3 dan 4?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Derajat 1–2",
     "isi": `- Luka bakar derajat 1 dan 2: 4A`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Derajat 3–4",
     "isi": `- Luka bakar derajat 3 dan 4: 3B`,
     "poin": [
      "p2"
     ]
    }
   ]
  },
  {
   "id": "edukasi",
   "jenis": "edukasi",
   "tambahan": true,
   "ditinjau": false,
   "tanya": "Edukasi apa yang Anda berikan?",
   "isi": `- Pertolongan pertama: dinginkan dengan air mengalir, jangan olesi bahan rumah tangga, jangan pecahkan lepuh
- Jaga balutan, kenali tanda infeksi, kontrol
- Asupan nutrisi dan latihan gerak`,
   "poin": [
    {
     "id": "p1",
     "t": "Pertolongan pertama"
    },
    {
     "id": "p2",
     "t": "Perawatan balutan"
    },
    {
     "id": "p3",
     "t": "Tanda infeksi"
    },
    {
     "id": "p4",
     "t": "Nutrisi dan latihan gerak"
    }
   ],
   "gambar": [],
   "catatan": "Tambahan, perlu diverifikasi.",
   "komponen": [
    {
     "id": "c1",
     "label": "Pertolongan pertama",
     "isi": `- Pertolongan pertama: dinginkan dengan air mengalir, jangan olesi bahan rumah tangga, jangan pecahkan lepuh`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Perawatan balutan dan tanda infeksi",
     "isi": `- Jaga balutan, kenali tanda infeksi, kontrol`,
     "poin": [
      "p2",
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Nutrisi dan latihan gerak",
     "isi": `- Asupan nutrisi dan latihan gerak`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "pencegahan",
   "jenis": "pencegahan",
   "tambahan": true,
   "ditinjau": false,
   "tanya": "Uraikan 5 tingkat pencegahan.",
   "isi": `- Health promotion: edukasi bahaya api
- Specific protection: alat pelindung, pengawasan anak, hindari atraksi berbahaya
- Early diagnosis and prompt treatment: pertolongan pertama dan resusitasi
- Disability limitation: cegah infeksi dan kontraktur
- Rehabilitation: fisioterapi, bedah rekonstruksi, dukungan psikologis`,
   "poin": [
    {
     "id": "p1",
     "t": "Health promotion"
    },
    {
     "id": "p2",
     "t": "Specific protection"
    },
    {
     "id": "p3",
     "t": "Early diagnosis and prompt treatment"
    },
    {
     "id": "p4",
     "t": "Disability limitation"
    },
    {
     "id": "p5",
     "t": "Rehabilitation"
    }
   ],
   "gambar": [],
   "catatan": "Tambahan, perlu diverifikasi.",
   "komponen": [
    {
     "id": "c1",
     "label": "Health promotion",
     "isi": `- Health promotion: edukasi bahaya api`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Specific protection",
     "isi": `- Specific protection: alat pelindung, pengawasan anak, hindari atraksi berbahaya`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Early diagnosis and prompt treatment",
     "isi": `- Early diagnosis and prompt treatment: pertolongan pertama dan resusitasi`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Disability limitation",
     "isi": `- Disability limitation: cegah infeksi dan kontraktur`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c5",
     "label": "Rehabilitation",
     "isi": `- Rehabilitation: fisioterapi, bedah rekonstruksi, dukungan psikologis`,
     "poin": [
      "p5"
     ]
    }
   ]
  },
  {
   "id": "holistik",
   "jenis": "holistik",
   "tambahan": true,
   "ditinjau": false,
   "tanya": "Uraikan diagnosis holistik pada kasus ini.",
   "isi": `- Aspek personal: nyeri, cemas akan bekas luka
- Aspek klinis: sesuai diagnosis
- Aspek risiko internal: usia, perilaku
- Aspek eksternal/psikososial: pengawasan, lingkungan, pembiayaan
- Derajat fungsional: sesuai keadaan`,
   "poin": [
    {
     "id": "p1",
     "t": "Aspek personal"
    },
    {
     "id": "p2",
     "t": "Aspek klinis"
    },
    {
     "id": "p3",
     "t": "Aspek risiko internal"
    },
    {
     "id": "p4",
     "t": "Aspek eksternal dan psikososial"
    },
    {
     "id": "p5",
     "t": "Derajat fungsional"
    }
   ],
   "gambar": [],
   "catatan": "Tambahan, perlu diverifikasi.",
   "komponen": [
    {
     "id": "c1",
     "label": "Aspek personal",
     "isi": `- Aspek personal: nyeri, cemas akan bekas luka`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Aspek klinis",
     "isi": `- Aspek klinis: sesuai diagnosis`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Risiko internal",
     "isi": `- Aspek risiko internal: usia, perilaku`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Risiko eksternal dan psikososial",
     "isi": `- Aspek eksternal/psikososial: pengawasan, lingkungan, pembiayaan`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c5",
     "label": "Derajat fungsional",
     "isi": `- Derajat fungsional: sesuai keadaan`,
     "poin": [
      "p5"
     ]
    }
   ]
  }
 ]
});
