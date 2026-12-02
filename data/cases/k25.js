(window.KASUS = window.KASUS || []).push({
 "id": "k25",
 "noSumber": "24",
 "judul": "Anak laki-laki 8 bulan dengan batuk",
 "stase": "Ilmu Kesehatan Anak",
 "topik": [
  "anak",
  "respirasi",
  "gizi",
  "infeksi"
 ],
 "hal": [
  394,
  426
 ],
 "vignette": "Anak laki-laki 8 bulan, batuk.",
 "pertanyaanSumber": [
  "Anamnesis, PF, PP, diagnosis, tata laksana",
  "Kalau lingkungan banyak batuk mau melakukan apa?",
  "Cara edukasi TB ke keluarga",
  "Imunisasi bagaimana? Tumbuh kembang sesuai usia?",
  "Cara meningkatkan berat badan?",
  "Jelaskan tentang BPJS"
 ],
 "catatan": "",
 "bagian": [
  {
   "id": "anamnesis",
   "jenis": "anamnesis",
   "sumberHal": [
    398
   ],
   "tanya": "Lakukan anamnesis pada pasien ini.",
   "isi": `- Faktor risiko: kontak erat TB/TB-MDR, permukiman padat/kumuh/pengungsian, rumah sumpek ventilasi dan cahaya buruk, belum BCG, status HIV
- RPD: batuk sebelumnya, efek samping pengobatan
- RPK: penyakit serupa (ayah TB +, ibu dan kakak tidak diketahui), penyakit paru
- Alergi obat
- 4 pilar: kehamilan dan kelahiran, imunisasi, tumbuh, kembang`,
   "poin": [
    {
     "id": "p1",
     "t": "Kontak erat TB (ayah TB +)",
     "q": "Temuan kunci pada riwayat keluarga?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Lingkungan dan ventilasi rumah"
    },
    {
     "id": "p3",
     "t": "Imunisasi BCG"
    },
    {
     "id": "p4",
     "t": "Riwayat batuk dan pengobatan"
    },
    {
     "id": "p5",
     "t": "Status HIV"
    },
    {
     "id": "p6",
     "t": "Kehamilan, kelahiran, imunisasi, tumbuh kembang"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Faktor risiko kontak dan lingkungan",
     "isi": `- Faktor risiko: kontak erat TB/TB-MDR, permukiman padat/kumuh/pengungsian, rumah sumpek ventilasi dan cahaya buruk, belum BCG, status HIV`,
     "poin": [
      "p1",
      "p2",
      "p3",
      "p5"
     ]
    },
    {
     "id": "c2",
     "label": "Riwayat batuk dan pengobatan",
     "isi": `- RPD: batuk sebelumnya, efek samping pengobatan`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c3",
     "label": "Riwayat keluarga",
     "isi": `- RPK: penyakit serupa (ayah TB +, ibu dan kakak tidak diketahui), penyakit paru`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c4",
     "label": "Alergi obat",
     "isi": `- Alergi obat`,
     "poin": []
    },
    {
     "id": "c5",
     "label": "Riwayat kehamilan, imunisasi, tumbuh kembang",
     "isi": `- 4 pilar: kehamilan dan kelahiran, imunisasi, tumbuh, kembang`,
     "poin": [
      "p6"
     ]
    }
   ]
  },
  {
   "id": "skoring",
   "jenis": "lain",
   "sumberHal": [
    397
   ],
   "tanya": "Jelaskan sistem skoring TB anak.",
   "tanyaSimulasi": "Jelaskan sistem skoring yang dipakai untuk menegakkan diagnosis pada anak ini.",
   "isi": `| Parameter | 0 | 1 | 2 | 3 |
| Kontak TB | tidak jelas | | laporan keluarga/BTA − atau tidak jelas | BTA + |
| Tuberkulin | negatif | | | ≥ 10 mm (≥ 5 mm imunosupresi) |
| Gizi | | BB/TB < 90% atau BB/U < 80% | BB/TB < 70% atau BB/U < 60% | |
| Demam tanpa sebab | | ≥ 2 minggu | | |
| Batuk | | ≥ 3 minggu | | |
| KGB koli/aksila/inguinal | | ≥ 1 cm, ≥ 1, tidak nyeri | | |
| Bengkak tulang/sendi | | ada | | |
| Foto dada | normal | sugestif TB | | |

- TB bila skor ≥ 6 (maks 13); skrofuloderma langsung TB; reaksi cepat BCG < 7 hari dievaluasi skoring; balita skor 5 dirujuk; foto dada bukan alat utama`,
   "poin": [
    {
     "id": "p1",
     "t": "Skor ≥ 6 dari 13",
     "q": "Ambang diagnosis?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Gizi: BB/TB < 90% skor 1; < 70% skor 2",
     "q": "Skor status gizi?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Kontak BTA + skor 3; tuberkulin + skor 3",
     "q": "Parameter bernilai 3?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Demam ≥ 2 minggu, batuk ≥ 3 minggu"
    },
    {
     "id": "p5",
     "t": "Reaksi cepat BCG dievaluasi"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p397.jpg",
     "asal": "eksternal",
     "ket": "Sistem skoring TB anak"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Kontak dan uji tuberkulin",
     "isi": `| Parameter | 0 | 1 | 2 | 3 |
| Kontak TB | tidak jelas | | laporan keluarga/BTA − atau tidak jelas | BTA + |
| Tuberkulin | negatif | | | ≥ 10 mm (≥ 5 mm imunosupresi) |`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c2",
     "label": "Gizi, demam, batuk",
     "isi": `| Gizi | | BB/TB < 90% atau BB/U < 80% | BB/TB < 70% atau BB/U < 60% | |
| Demam tanpa sebab | | ≥ 2 minggu | | |
| Batuk | | ≥ 3 minggu | | |`,
     "poin": [
      "p2",
      "p4"
     ]
    },
    {
     "id": "c3",
     "label": "Kelenjar, tulang, foto dada",
     "isi": `| KGB koli/aksila/inguinal | | ≥ 1 cm, ≥ 1, tidak nyeri | | |
| Bengkak tulang/sendi | | ada | | |
| Foto dada | normal | sugestif TB | | |`,
     "poin": []
    },
    {
     "id": "c4",
     "label": "Batas skor dan pengecualian",
     "isi": `- TB bila skor ≥ 6 (maks 13); skrofuloderma langsung TB; reaksi cepat BCG < 7 hari dievaluasi skoring; balita skor 5 dirujuk; foto dada bukan alat utama`,
     "poin": [
      "p1",
      "p5"
     ]
    }
   ]
  },
  {
   "id": "pf",
   "jenis": "pf",
   "sumberHal": [
    400,
    401,
    402,
    403
   ],
   "tanya": "Pemeriksaan fisik apa yang dilakukan? Apa temuannya?",
   "isi": `- KU tampak sakit sedang, CM; BB 6,5 kg, TB 70 cm; TTV normal
- Konjungtiva anemis; pembesaran KGB leher; paru ronki
- Antropometri diplot pada kurva WHO (BB/U, PB/U, BB/PB)`,
   "poin": [
    {
     "id": "p1",
     "t": "KU dan kesadaran"
    },
    {
     "id": "p2",
     "t": "BB 6,5 kg, TB 70 cm diplot pada kurva WHO",
     "q": "Bagaimana menilai status gizi?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Konjungtiva anemis"
    },
    {
     "id": "p4",
     "t": "Pembesaran KGB leher"
    },
    {
     "id": "p5",
     "t": "Ronki paru"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p400.jpg",
     "asal": "eksternal",
     "ket": "Kurva BB menurut usia"
    },
    {
     "src": "img/k25/p401.jpg",
     "asal": "eksternal",
     "ket": "Kurva PB menurut usia"
    },
    {
     "src": "img/k25/p402.jpg",
     "asal": "eksternal",
     "ket": "Kurva BB menurut TB"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Keadaan umum, antropometri, tanda vital",
     "isi": ``,
     "poin": [
      "p1",
      "p2"
     ],
     "temuan": "- KU tampak sakit sedang, CM; BB 6,5 kg, TB 70 cm; TTV normal"
    },
    {
     "id": "c2",
     "label": "Konjungtiva, KGB leher, paru",
     "isi": ``,
     "poin": [
      "p3",
      "p4",
      "p5"
     ],
     "temuan": "- Konjungtiva anemis; pembesaran KGB leher; paru ronki"
    },
    {
     "id": "c3",
     "label": "Plot kurva pertumbuhan",
     "isi": `- Antropometri diplot pada kurva WHO (BB/U, PB/U, BB/PB)`,
     "poin": [
      "p2"
     ]
    }
   ]
  },
  {
   "id": "pp",
   "jenis": "pp",
   "sumberHal": [
    405,
    406
   ],
   "tanya": "Pemeriksaan penunjang apa dan hasilnya?",
   "isi": `- DPL dengan MCV, MCH, MCHC; status besi
- TCM: negatif
- Uji tuberkulin: > 10 mm
- Foto toraks
- Dahak: BTA 2x, induksi sputum NaCl + salbutamol 15 menit; kultur Lowenstein-Jensen; GeneXpert
**Alur**: gejala khas ≥ 2 minggu menetap → mikroskopis/TCM; positif → TB terkonfirmasi bakteriologis; negatif → skoring (≥ 6 → TB klinis; < 6 → tuberkulin + dan/atau kontak → TB klinis) → bila tidak, observasi 2 minggu`,
   "poin": [
    {
     "id": "p1",
     "t": "DPL, indeks eritrosit, status besi"
    },
    {
     "id": "p2",
     "t": "TCM negatif, tuberkulin > 10 mm",
     "q": "Hasil pemeriksaan pada kasus?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Foto toraks"
    },
    {
     "id": "p4",
     "t": "Induksi sputum: NaCl + salbutamol",
     "q": "Cara mendapatkan dahak pada bayi?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Kultur dan GeneXpert"
    },
    {
     "id": "p6",
     "t": "TCM negatif → skoring ≥ 6 → TB klinis",
     "q": "Alur bila TCM negatif?",
     "jenis": "algoritma"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p405.jpg",
     "asal": "eksternal",
     "ket": "Alur diagnosis TB anak"
    },
    {
     "src": "img/k25/p406.jpg",
     "asal": "eksternal",
     "ket": "Foto toraks",
     "stimulus": true
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Hematologi dan status besi",
     "isi": `- DPL dengan MCV, MCH, MCHC; status besi`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Tes cepat molekuler",
     "isi": ``,
     "poin": [
      "p2"
     ],
     "temuan": "- TCM: negatif"
    },
    {
     "id": "c3",
     "label": "Uji tuberkulin",
     "isi": ``,
     "poin": [
      "p2"
     ],
     "temuan": "- Uji tuberkulin: > 10 mm"
    },
    {
     "id": "c4",
     "label": "Foto toraks",
     "isi": `- Foto toraks`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c5",
     "label": "Pemeriksaan dahak",
     "isi": `- Dahak: BTA 2x, induksi sputum NaCl + salbutamol 15 menit; kultur Lowenstein-Jensen; GeneXpert`,
     "poin": [
      "p4",
      "p5"
     ]
    },
    {
     "id": "c6",
     "label": "Alur diagnosis",
     "isi": `**Alur**: gejala khas ≥ 2 minggu menetap → mikroskopis/TCM; positif → TB terkonfirmasi bakteriologis; negatif → skoring (≥ 6 → TB klinis; < 6 → tuberkulin + dan/atau kontak → TB klinis) → bila tidak, observasi 2 minggu`,
     "poin": [
      "p6"
     ]
    }
   ]
  },
  {
   "id": "diagnosis",
   "jenis": "diagnosis",
   "tanya": "Apa diagnosisnya?",
   "isi": `- TB milier anak terkonfirmasi klinis, kasus baru, status HIV belum diketahui
- Imunisasi tidak lengkap
- Gizi buruk
- Suspek anemia defisiensi besi`,
   "poin": [
    {
     "id": "p1",
     "t": "TB milier anak terkonfirmasi klinis, kasus baru, HIV belum diketahui"
    },
    {
     "id": "p2",
     "t": "Imunisasi tidak lengkap"
    },
    {
     "id": "p3",
     "t": "Gizi buruk"
    },
    {
     "id": "p4",
     "t": "Suspek anemia defisiensi besi"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Diagnosis utama",
     "isi": `- TB milier anak terkonfirmasi klinis, kasus baru, status HIV belum diketahui`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Status imunisasi",
     "isi": `- Imunisasi tidak lengkap`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Status gizi",
     "isi": `- Gizi buruk`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Masalah darah",
     "isi": `- Suspek anemia defisiensi besi`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "tatalaksana",
   "jenis": "tatalaksana",
   "sumberHal": [
    411,
    412
   ],
   "tanya": "Bagaimana tata laksananya? Sebutkan regimen dan dosis OAT anak.",
   "isi": `**RUJUK**

| Kategori | Intensif | Lanjutan |
| TB klinis, kelenjar, efusi pleura | 2HRZ | 4HR |
| Terkonfirmasi bakteriologis, kerusakan luas, ekstraparu lain | 2HRZE | 4HR |
| Tulang/sendi, milier, meningitis | 2HRZE | 10HR |

| Obat | mg/kg/hari | Maks | Efek samping |
| H | 10 (7–15) | 300 | hepatitis, neuritis perifer |
| R | 15 (10–20) | 600 | GI, kulit, hepatitis, trombositopenia, cairan oranye |
| Z | 35 (30–40) | - | hepar, artralgia, GI |
| E | 20 (15–25) | - | neuritis optik, buta warna merah-hijau |

**KDT anak** (RHZ 75/50/150; RH 75/50): 5–7 kg 1 tab; 8–11: 2; 12–16: 3; 17–22: 4; 23–30: 5; > 30 OAT dewasa`,
   "poin": [
    {
     "id": "p1",
     "t": "Rujuk"
    },
    {
     "id": "p2",
     "t": "TB milier: 2HRZE/10HR",
     "q": "Regimen TB milier anak?",
     "jenis": "algoritma"
    },
    {
     "id": "p3",
     "t": "TB klinis: 2HRZ/4HR",
     "q": "Regimen TB klinis tanpa penyulit?",
     "jenis": "algoritma"
    },
    {
     "id": "p4",
     "t": "H 10 mg/kg, maks 300",
     "q": "Dosis isoniazid anak?",
     "jenis": "dosis"
    },
    {
     "id": "p5",
     "t": "R 15 mg/kg, maks 600",
     "q": "Dosis rifampisin anak?",
     "jenis": "dosis"
    },
    {
     "id": "p6",
     "t": "Z 35 mg/kg; E 20 mg/kg",
     "q": "Dosis pirazinamid dan etambutol anak?",
     "jenis": "dosis"
    },
    {
     "id": "p7",
     "t": "KDT: 5–7 kg 1 tablet",
     "q": "Berapa tablet KDT untuk BB 6,5 kg?",
     "jenis": "dosis"
    },
    {
     "id": "p8",
     "t": "Etambutol: neuritis optik",
     "q": "Efek samping etambutol?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p411.jpg",
     "asal": "eksternal",
     "ket": "Dosis OAT dan KDT anak"
    },
    {
     "src": "img/k25/p412.jpg",
     "asal": "eksternal",
     "ket": "Paduan OAT anak"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Langkah pertama di layanan primer",
     "isi": `**RUJUK**`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Regimen menurut kategori",
     "isi": `| Kategori | Intensif | Lanjutan |
| TB klinis, kelenjar, efusi pleura | 2HRZ | 4HR |
| Terkonfirmasi bakteriologis, kerusakan luas, ekstraparu lain | 2HRZE | 4HR |
| Tulang/sendi, milier, meningitis | 2HRZE | 10HR |`,
     "poin": [
      "p2",
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Dosis dan efek samping",
     "isi": `| Obat | mg/kg/hari | Maks | Efek samping |
| H | 10 (7–15) | 300 | hepatitis, neuritis perifer |
| R | 15 (10–20) | 600 | GI, kulit, hepatitis, trombositopenia, cairan oranye |
| Z | 35 (30–40) | - | hepar, artralgia, GI |
| E | 20 (15–25) | - | neuritis optik, buta warna merah-hijau |`,
     "poin": [
      "p4",
      "p5",
      "p6",
      "p8"
     ]
    },
    {
     "id": "c4",
     "label": "Dosis kombinasi tetap",
     "isi": `**KDT anak** (RHZ 75/50/150; RH 75/50): 5–7 kg 1 tab; 8–11: 2; 12–16: 3; 17–22: 4; 23–30: 5; > 30 OAT dewasa`,
     "poin": [
      "p7"
     ]
    }
   ]
  },
  {
   "id": "lingkungan",
   "jenis": "lain",
   "sumberHal": [
    414
   ],
   "tanya": "Kalau di lingkungan banyak yang batuk, apa yang Anda lakukan?",
   "isi": `- Program puskesmas: sosialisasi dan skrining TB`,
   "poin": [
    {
     "id": "p1",
     "t": "Sosialisasi TB"
    },
    {
     "id": "p2",
     "t": "Skrining TB di lingkungan"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Program puskesmas",
     "isi": `- Program puskesmas: sosialisasi dan skrining TB`,
     "poin": [
      "p1",
      "p2"
     ]
    }
   ]
  },
  {
   "id": "edukasi",
   "jenis": "edukasi",
   "sumberHal": [
    416
   ],
   "tanya": "Bagaimana edukasi TB ke keluarga?",
   "isi": `- PHBS, nutrisi, aktivitas fisik
- Masker, ventilasi dan sinar matahari
- Keluarga: skoring TB anak lain, cek BTA orang serumah
- Terapi OAT teratur`,
   "poin": [
    {
     "id": "p1",
     "t": "PHBS dan nutrisi"
    },
    {
     "id": "p2",
     "t": "Masker dan ventilasi"
    },
    {
     "id": "p3",
     "t": "Skoring anak dan BTA orang serumah",
     "q": "Apa yang dilakukan pada keluarga?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Kepatuhan OAT"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Gaya hidup",
     "isi": `- PHBS, nutrisi, aktivitas fisik`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Cegah penularan",
     "isi": `- Masker, ventilasi dan sinar matahari`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Skrining keluarga",
     "isi": `- Keluarga: skoring TB anak lain, cek BTA orang serumah`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Kepatuhan obat",
     "isi": `- Terapi OAT teratur`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "imunisasi",
   "jenis": "lain",
   "sumberHal": [
    418,
    419
   ],
   "tanya": "Imunisasi apa yang harus dikejar dan bagaimana perkembangan sesuai usia?",
   "isi": `- Jadwal IDAI 2017: HB lahir, 2, 3, 4 bulan; polio 0–4; BCG sekali; DTP dan Hib 2, 3, 4 bulan; PCV 2, 4, 6; rotavirus; influenza mulai 6 bulan; campak 9 bulan
- Perkembangan 6–9 bulan: duduk sendiri, merangkak, belajar berdiri; memindahkan benda antar tangan, meraup benda kecil; takut pada orang asing, bermain cilukba; mencari mainan jatuh, tepuk tangan
- Stimulasi: ajari duduk, cilukba, memegang makanan, berdiri berpegangan, sering bicara`,
   "poin": [
    {
     "id": "p1",
     "t": "Kejar imunisasi sesuai jadwal"
    },
    {
     "id": "p2",
     "t": "HB lahir, 2, 3, 4 bulan; polio 0–4; BCG sekali; DTP-Hib 2, 3, 4 bulan; PCV 2, 4, 6",
     "q": "Imunisasi yang seharusnya sudah didapat?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "6–9 bulan: duduk sendiri, memindahkan benda, cilukba",
     "q": "Perkembangan usia 6–9 bulan?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Stimulasi di rumah"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p418.jpg",
     "asal": "eksternal",
     "ket": "Jadwal imunisasi IDAI"
    },
    {
     "src": "img/k25/p419.jpg",
     "asal": "eksternal",
     "ket": "Tabel perkembangan"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Jadwal imunisasi",
     "isi": `- Jadwal IDAI 2017: HB lahir, 2, 3, 4 bulan; polio 0–4; BCG sekali; DTP dan Hib 2, 3, 4 bulan; PCV 2, 4, 6; rotavirus; influenza mulai 6 bulan; campak 9 bulan`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c2",
     "label": "Perkembangan 6–9 bulan",
     "isi": `- Perkembangan 6–9 bulan: duduk sendiri, merangkak, belajar berdiri; memindahkan benda antar tangan, meraup benda kecil; takut pada orang asing, bermain cilukba; mencari mainan jatuh, tepuk tangan`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Stimulasi",
     "isi": `- Stimulasi: ajari duduk, cilukba, memegang makanan, berdiri berpegangan, sering bicara`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "gizi",
   "jenis": "tatalaksana",
   "sumberHal": [
    421
   ],
   "tanya": "Bagaimana cara meningkatkan berat badan: MPASI dan feeding rules?",
   "isi": `**MPASI**: mulai lunak, tekstur bertahap
- 6–8 bulan: bubur halus kental; 2–3 sdm sampai ½ mangkuk (125 mL); 2–3x + selingan 1–2x; ASI:MPASI 70:30
- 9–11 bulan: cincang halus/saring kasar, finger food; ½ mangkuk; 3–4x + selingan; 50:50
- 12–23 bulan: makanan keluarga; ¾–1 mangkuk; 3–4x + selingan; 30:70
**Feeding rules**: teratur 3 makan + 2 selingan, jarak 2–3 jam, susu 2–3x, makan < 30 menit; tanpa TV/gawai, bukan hadiah; porsi kecil padat dulu, air putih saja saat makan, biarkan makan sendiri, hentikan bila 10–15 menit menolak, jangan memaksa`,
   "poin": [
    {
     "id": "p1",
     "t": "6–8 bulan: 2–3x makan, sampai 125 mL, ASI:MPASI 70:30",
     "q": "MPASI usia 6–8 bulan?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "9–11 bulan: 3–4x, 50:50",
     "q": "MPASI usia 9–11 bulan?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Waktu makan < 30 menit, 3 utama + 2 selingan",
     "q": "Aturan jadwal makan?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Tanpa TV/gawai dan tidak memaksa",
     "q": "Aturan lingkungan makan?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Naikkan tekstur bertahap"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p421.jpg",
     "asal": "eksternal",
     "ket": "MPASI dan aturan pemberian makan"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Prinsip dan MPASI 6–8 bulan",
     "isi": `**MPASI**: mulai lunak, tekstur bertahap
- 6–8 bulan: bubur halus kental; 2–3 sdm sampai ½ mangkuk (125 mL); 2–3x + selingan 1–2x; ASI:MPASI 70:30`,
     "poin": [
      "p1",
      "p5"
     ]
    },
    {
     "id": "c2",
     "label": "MPASI 9–23 bulan",
     "isi": `- 9–11 bulan: cincang halus/saring kasar, finger food; ½ mangkuk; 3–4x + selingan; 50:50
- 12–23 bulan: makanan keluarga; ¾–1 mangkuk; 3–4x + selingan; 30:70`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Aturan makan",
     "isi": `**Feeding rules**: teratur 3 makan + 2 selingan, jarak 2–3 jam, susu 2–3x, makan < 30 menit; tanpa TV/gawai, bukan hadiah; porsi kecil padat dulu, air putih saja saat makan, biarkan makan sendiri, hentikan bila 10–15 menit menolak, jangan memaksa`,
     "poin": [
      "p3",
      "p4"
     ]
    }
   ]
  },
  {
   "id": "giziburuk",
   "jenis": "tatalaksana",
   "sumberHal": [
    422,
    423
   ],
   "tanya": "Jelaskan fase gizi buruk, cara memberi makan, dan kriteria pulang.",
   "isi": `- Awal (1–2 hari sampai 7): energi 80–100 kkal/kg, protein 1–1,5 g/kg, cairan 130 mL/kg (100 bila edema)
- Transisi (hari 3–7): 100–150 kkal, protein 2–3 g, cairan 150
- Rehabilitasi (minggu 2–6): 150–220 kkal, protein 3–4 g, cairan 150–200
- Tindak lanjut (minggu 7–26): kontrol minggu 1 dan 2, bulan 1, 3, 6
- Besi tidak diberikan pada fase stabilisasi
**Boleh pulang**: dulu BB −1 SD, sekarang kenaikan 15% dari awal; nafsu makan naik; infeksi teratasi; ibu bisa merawat; ada tenaga kesehatan (serah terima puskesmas)`,
   "poin": [
    {
     "id": "p1",
     "t": "Awal: 80–100 kkal, protein 1–1,5 g, cairan 130 mL/kg",
     "q": "Kebutuhan fase awal?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Transisi: 100–150 kkal, protein 2–3 g",
     "q": "Kebutuhan fase transisi?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Rehabilitasi: 150–220 kkal, protein 3–4 g",
     "q": "Kebutuhan fase rehabilitasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Pulang: kenaikan 15% BB, nafsu makan, infeksi teratasi",
     "q": "Kriteria pulang?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Ibu mampu merawat dan serah terima puskesmas"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p422.jpg",
     "asal": "eksternal",
     "ket": "10 langkah tata laksana gizi buruk"
    },
    {
     "src": "img/k25/p423.jpg",
     "asal": "senior",
     "ket": "Kriteria boleh pulang"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Fase awal",
     "isi": `- Awal (1–2 hari sampai 7): energi 80–100 kkal/kg, protein 1–1,5 g/kg, cairan 130 mL/kg (100 bila edema)
- Besi tidak diberikan pada fase stabilisasi`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Transisi",
     "isi": `- Transisi (hari 3–7): 100–150 kkal, protein 2–3 g, cairan 150`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Rehabilitasi dan tindak lanjut",
     "isi": `- Rehabilitasi (minggu 2–6): 150–220 kkal, protein 3–4 g, cairan 150–200
- Tindak lanjut (minggu 7–26): kontrol minggu 1 dan 2, bulan 1, 3, 6`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Kriteria pulang",
     "isi": `**Boleh pulang**: dulu BB −1 SD, sekarang kenaikan 15% dari awal; nafsu makan naik; infeksi teratasi; ibu bisa merawat; ada tenaga kesehatan (serah terima puskesmas)`,
     "poin": [
      "p4",
      "p5"
     ]
    }
   ]
  },
  {
   "id": "bpjs",
   "jenis": "lain",
   "sumberHal": [
    425
   ],
   "tanya": "Jelaskan tentang BPJS/JKN.",
   "isi": `- JKN diselenggarakan BPJS Kesehatan (UU 40/2004, Sistem Jaminan Sosial Nasional)
- Wajib bagi setiap penduduk termasuk orang asing yang bekerja ≥ 6 bulan
- Hak: kartu peserta dan pelayanan di faskes kerja sama
- Kewajiban: membayar iuran, melapor saat pindah domisili atau kerja
- Berlaku bertahap sejak 1 Januari 2014`,
   "poin": [
    {
     "id": "p1",
     "t": "JKN oleh BPJS Kesehatan"
    },
    {
     "id": "p2",
     "t": "Wajib, termasuk WNA bekerja ≥ 6 bulan",
     "q": "Siapa yang wajib menjadi peserta?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Hak peserta"
    },
    {
     "id": "p4",
     "t": "Kewajiban iuran dan lapor"
    }
   ],
   "gambar": [
    {
     "src": "img/k25/p425.jpg",
     "asal": "eksternal",
     "ket": "Poster JKN"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Penyelenggara dan dasar hukum",
     "isi": `- JKN diselenggarakan BPJS Kesehatan (UU 40/2004, Sistem Jaminan Sosial Nasional)
- Berlaku bertahap sejak 1 Januari 2014`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Kepesertaan",
     "isi": `- Wajib bagi setiap penduduk termasuk orang asing yang bekerja ≥ 6 bulan`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Hak dan kewajiban",
     "isi": `- Hak: kartu peserta dan pelayanan di faskes kerja sama
- Kewajiban: membayar iuran, melapor saat pindah domisili atau kerja`,
     "poin": [
      "p3",
      "p4"
     ]
    }
   ]
  },
  {
   "id": "pencegahan",
   "jenis": "pencegahan",
   "sumberHal": [
    416
   ],
   "tanya": "Uraikan pencegahannya.",
   "isi": `- Health promotion: PHBS, nutrisi, aktivitas fisik
- Specific protection: masker, ventilasi matahari
- Early diagnosis and prompt treatment: skoring TB anak, BTA orang serumah
- Disability limitation: terapi OAT`,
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
     "t": "Early diagnosis and prompt treatment pada keluarga"
    },
    {
     "id": "p4",
     "t": "Disability limitation: OAT"
    }
   ],
   "gambar": [],
   "catatan": "Rehabilitasi tidak disebut di sumber.",
   "komponen": [
    {
     "id": "c1",
     "label": "Health promotion",
     "isi": `- Health promotion: PHBS, nutrisi, aktivitas fisik`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Specific protection",
     "isi": `- Specific protection: masker, ventilasi matahari`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Early diagnosis and prompt treatment",
     "isi": `- Early diagnosis and prompt treatment: skoring TB anak, BTA orang serumah`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Disability limitation",
     "isi": `- Disability limitation: terapi OAT`,
     "poin": [
      "p4"
     ],
     "catatan": "Rehabilitasi tidak disebut di sumber."
    }
   ]
  },
  {
   "id": "holistik",
   "jenis": "holistik",
   "tambahan": true,
   "ditinjau": false,
   "tanya": "Uraikan diagnosis holistik pada kasus ini.",
   "isi": `- Aspek personal: batuk anak, kekhawatiran orang tua
- Aspek klinis: TB milier, gizi buruk, imunisasi tidak lengkap
- Aspek risiko internal: usia bayi
- Aspek eksternal/psikososial: kontak ayah TB, ventilasi, ekonomi, pola asuh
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
     "isi": `- Aspek personal: batuk anak, kekhawatiran orang tua`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Aspek klinis",
     "isi": `- Aspek klinis: TB milier, gizi buruk, imunisasi tidak lengkap`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Risiko internal",
     "isi": `- Aspek risiko internal: usia bayi`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Risiko eksternal dan psikososial",
     "isi": `- Aspek eksternal/psikososial: kontak ayah TB, ventilasi, ekonomi, pola asuh`,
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
  },
  {
   "id": "skdi",
   "jenis": "skdi",
   "tambahan": true,
   "ditinjau": false,
   "tanya": "SKDI berapa?",
   "isi": `- TB dengan komplikasi/milier pada anak: 3B
- Malnutrisi energi-protein: 4A`,
   "poin": [
    {
     "id": "p1",
     "t": "TB milier anak 3B",
     "q": "SKDI TB berat pada anak?"
    },
    {
     "id": "p2",
     "t": "Malnutrisi 4A",
     "q": "SKDI malnutrisi?"
    }
   ],
   "gambar": [],
   "catatan": "Tambahan, perlu diverifikasi terhadap daftar SKDI.",
   "komponen": [
    {
     "id": "c1",
     "label": "Infeksi utama",
     "isi": `- TB dengan komplikasi/milier pada anak: 3B`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Status gizi",
     "isi": `- Malnutrisi energi-protein: 4A`,
     "poin": [
      "p2"
     ]
    }
   ]
  }
 ]
});
