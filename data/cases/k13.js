(window.KASUS = window.KASUS || []).push({
 "id": "k13",
 "noSumber": "13",
 "judul": "Anak 6 tahun, demam tinggi dan nyeri pada kedua telinga",
 "stase": "THT-KL",
 "topik": [
  "THT",
  "anak",
  "infeksi"
 ],
 "hal": [
  186,
  210
 ],
 "vignette": "Anak, usia 6 tahun, datang dengan keluhan demam tinggi dan nyeri pada kedua telinga sejak 2 hari yang lalu.",
 "pertanyaanSumber": [
  "Anamnesis",
  "Pemeriksaan fisis",
  "Pemeriksaan penunjang",
  "Diagnosis",
  "Tata laksana"
 ],
 "catatan": "",
 "bagian": [
  {
   "id": "anamnesis",
   "jenis": "anamnesis",
   "sumberHal": [
    189,
    191
   ],
   "tanya": "Lakukan anamnesis pada pasien ini.",
   "isi": `**Demam**: onset, suhu diukur, pola, periode bebas demam, obat yang diminum
**Nyeri telinga**: kedua sisi, VAS, riwayat keluar cairan, terasa penuh, berdenging, penurunan dengar, sekret (warna, berdenyut), nyeri wajah/paralisis, gatal/benda asing, nyeri saat membuka mulut + KGB (furunkel), nyeri mastoid, nyeri kepala, keseimbangan, sulit menelan, terbangun tersedak
**Faktor risiko**: batuk pilek, nyeri tekan wajah, penciuman, hidung meler/tersumbat, sakit gigi, tonsilitis (nyeri alih N. V dan IX), mengorek telinga
**Komplikasi (OSA)**: mengorok, mengantuk siang, terbangun sesak/tersedak, konsentrasi turun, pusing pagi

**Hasil**: demam, batuk kering kadang, pilek, nyeri menelan 2 hari; nyeri kedua telinga VAS 7, belum keluar cairan, sulit tidur, mengorok, mengantuk pagi; sejak usia 4 tahun bersin pagi dan meler bila AC/debu, 2x/minggu tidak mengganggu; gosok hidung; tidak mengorek telinga; pertama kali; anak ke-3 dari 4, dua kakak batuk pilek seminggu lalu; ibu pil KB sering lupa`,
   "poin": [
    {
     "id": "p1",
     "t": "Karakteristik demam dan obat yang sudah diminum"
    },
    {
     "id": "p2",
     "t": "Nyeri telinga: VAS, cairan, pendengaran, tinitus"
    },
    {
     "id": "p3",
     "t": "Nyeri saat membuka mulut, KGB, mastoid"
    },
    {
     "id": "p4",
     "t": "Riwayat benda asing dan mengorek telinga"
    },
    {
     "id": "p5",
     "t": "Faktor risiko: ISPA, rhinitis, sinusitis"
    },
    {
     "id": "p6",
     "t": "Nyeri alih: gigi dan tonsil (N. V dan IX)",
     "q": "Sumber nyeri alih ke telinga?",
     "jenis": "kriteria"
    },
    {
     "id": "p7",
     "t": "OSA: mengorok, mengantuk siang, tersedak malam, konsentrasi turun",
     "q": "Gejala komplikasi OSA?",
     "jenis": "kriteria"
    },
    {
     "id": "p8",
     "t": "Riwayat alergi: bersin pagi, pencetus AC dan debu"
    },
    {
     "id": "p9",
     "t": "Keluarga: saudara dengan ISPA"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Demam",
     "isi": `**Demam**: onset, suhu diukur, pola, periode bebas demam, obat yang diminum`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Karakteristik nyeri telinga",
     "isi": `**Nyeri telinga**: kedua sisi, VAS, riwayat keluar cairan, terasa penuh, berdenging, penurunan dengar, sekret (warna, berdenyut), nyeri wajah/paralisis, gatal/benda asing, nyeri saat membuka mulut + KGB (furunkel), nyeri mastoid, nyeri kepala, keseimbangan, sulit menelan, terbangun tersedak`,
     "poin": [
      "p2",
      "p3",
      "p4"
     ]
    },
    {
     "id": "c3",
     "label": "Faktor risiko dan sumber nyeri alih",
     "isi": `**Faktor risiko**: batuk pilek, nyeri tekan wajah, penciuman, hidung meler/tersumbat, sakit gigi, tonsilitis (nyeri alih N. V dan IX), mengorek telinga`,
     "poin": [
      "p5",
      "p6",
      "p8",
      "p9"
     ]
    },
    {
     "id": "c4",
     "label": "Keluhan saat tidur",
     "isi": `**Komplikasi (OSA)**: mengorok, mengantuk siang, terbangun sesak/tersedak, konsentrasi turun, pusing pagi`,
     "poin": [
      "p7"
     ]
    }
   ],
   "temuanBagian": "**Hasil**: demam, batuk kering kadang, pilek, nyeri menelan 2 hari; nyeri kedua telinga VAS 7, belum keluar cairan, sulit tidur, mengorok, mengantuk pagi; sejak usia 4 tahun bersin pagi dan meler bila AC/debu, 2x/minggu tidak mengganggu; gosok hidung; tidak mengorek telinga; pertama kali; anak ke-3 dari 4, dua kakak batuk pilek seminggu lalu; ibu pil KB sering lupa"
  },
  {
   "id": "ddnyeri",
   "jenis": "lain",
   "sumberHal": [
    190
   ],
   "tanya": "Apa saja diagnosis banding nyeri telinga?",
   "isi": `**Telinga luar**: benda asing; impaksi serumen; keratosis obturans (nyeri berat, bilateral, terkait sinusitis dan bronkiektasis); kolesteatoma eksterna (otorea, nyeri kronis, unilateral, ulserasi); furunkel (nyeri hebat saat buka mulut, KGB); otitis eksterna difus (nyeri tekan tragus, MAE sempit); otomikosis (gatal); miringitis bulosa; herpes zoster otikus (vesikel dermatom)
**Telinga tengah**: OMA; obstruksi tuba; OMSK; otitis media efusi (glue ear); mastoiditis akut; abses ekstradural; barotrauma; neoplasma
**Nyeri alih**: N. V (karies, abses, TMJ, rongga mulut, neuralgia sfenopalatina); N. IX (tonsilitis, abses peritonsil, tonsilektomi); N. X (epiglotis, laring, esofagus); C2–C3 (spondilitis, trauma servikal)`,
   "poin": [
    {
     "id": "p1",
     "t": "Telinga luar: benda asing, serumen, otitis eksterna, otomikosis, herpes",
     "q": "DD nyeri telinga dari telinga luar?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Telinga tengah: OMA, OME, OMSK, mastoiditis, barotrauma",
     "q": "DD nyeri telinga dari telinga tengah?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Furunkel: nyeri saat buka mulut; difus: nyeri tekan tragus",
     "q": "Bedakan otitis eksterna sirkumskripta dan difus.",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Nyeri alih: N. V, IX, X, C2–C3",
     "q": "Saraf yang menghantarkan nyeri alih ke telinga?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Herpes zoster otikus: vesikel, paralisis wajah, tuli sensorineural",
     "q": "Ciri herpes zoster otikus?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k13/p190.jpg",
     "asal": "eksternal",
     "ket": "Diagnosis banding nyeri telinga"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Telinga luar",
     "isi": `**Telinga luar**: benda asing; impaksi serumen; keratosis obturans (nyeri berat, bilateral, terkait sinusitis dan bronkiektasis); kolesteatoma eksterna (otorea, nyeri kronis, unilateral, ulserasi); furunkel (nyeri hebat saat buka mulut, KGB); otitis eksterna difus (nyeri tekan tragus, MAE sempit); otomikosis (gatal); miringitis bulosa; herpes zoster otikus (vesikel dermatom)`,
     "poin": [
      "p1",
      "p3",
      "p5"
     ]
    },
    {
     "id": "c2",
     "label": "Telinga tengah",
     "isi": `**Telinga tengah**: OMA; obstruksi tuba; OMSK; otitis media efusi (glue ear); mastoiditis akut; abses ekstradural; barotrauma; neoplasma`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Nyeri alih",
     "isi": `**Nyeri alih**: N. V (karies, abses, TMJ, rongga mulut, neuralgia sfenopalatina); N. IX (tonsilitis, abses peritonsil, tonsilektomi); N. X (epiglotis, laring, esofagus); C2–C3 (spondilitis, trauma servikal)`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "pf",
   "jenis": "pf",
   "sumberHal": [
    193,
    194,
    195,
    196,
    197,
    199,
    200
   ],
   "tanya": "Lakukan pemeriksaan fisik. Apa temuannya?",
   "isi": `- KU tampak sakit sedang; TTV dalam batas normal; BB 22 kg, TB 123 cm
- Wajah: allergic shiner +, allergic salute +, nasal crease +, facies adenoid −
- KGB pre/retroaurikuler tidak membesar
- Telinga kanan: tidak ada furunkel/nyeri mastoid, liang hiperemis, MT intak **bulging + eksudat purulen**, refleks cahaya jam 5, belum perforasi; kiri dalam batas normal
- Tes penala: Rinne +, Weber tidak lateralisasi, Schwabach sama
- Hidung: edema konka inferior, sekret encer bening, sedikit livid; tidak ada sekret meatus media
- Tenggorok: Friedman II, geographic tongue +, cobblestone −, tonsil T1–T1
- Rinoskopi posterior: hipertrofi adenoid, faring posterior hiperemis

**Skoring**: TNSS total 5 (gatal 1, bersin 3, tersumbat 1); NOSE; ESS total 3 (kantuk siang normal rendah)
**Friedman**: I uvula, palatum mole, tonsil terlihat; II uvula terlihat, tonsil tidak; III hanya palatum mole; IV hanya palatum durum`,
   "poin": [
    {
     "id": "p1",
     "t": "Keadaan umum, TTV, status gizi"
    },
    {
     "id": "p2",
     "t": "Allergic shiner, salute, nasal crease",
     "q": "Tanda alergi pada wajah?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "KGB aurikuler dan mastoid"
    },
    {
     "id": "p4",
     "t": "MT intak, bulging, eksudat purulen",
     "q": "Temuan membran timpani pada kasus?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Tes penala"
    },
    {
     "id": "p6",
     "t": "Hidung: konka edema/livid, sekret encer"
    },
    {
     "id": "p7",
     "t": "Tenggorok dan rinoskopi posterior: hipertrofi adenoid"
    },
    {
     "id": "p8",
     "t": "TNSS, NOSE, ESS",
     "q": "Skor apa yang bisa dipakai?",
     "jenis": "kriteria"
    },
    {
     "id": "p9",
     "t": "Friedman I–IV menurut struktur yang terlihat",
     "q": "Jelaskan klasifikasi posisi lidah Friedman.",
     "jenis": "kriteria"
    }
   ],
   "gambar": [],
   "catatan": "Satu slide menulis geographic tongue (+), tabel mulut menulis tidak ada; slide mulut juga menulis jumlah gigi 32 pada anak 6 tahun.",
   "komponen": [
    {
     "id": "c1",
     "label": "Keadaan umum, tanda vital, antropometri",
     "isi": ``,
     "poin": [
      "p1"
     ],
     "temuan": "- KU tampak sakit sedang; TTV dalam batas normal; BB 22 kg, TB 123 cm"
    },
    {
     "id": "c2",
     "label": "Wajah",
     "isi": ``,
     "poin": [
      "p2"
     ],
     "temuan": "- Wajah: allergic shiner +, allergic salute +, nasal crease +, facies adenoid −"
    },
    {
     "id": "c3",
     "label": "KGB sekitar telinga",
     "isi": ``,
     "poin": [
      "p3"
     ],
     "temuan": "- KGB pre/retroaurikuler tidak membesar"
    },
    {
     "id": "c4",
     "label": "Telinga",
     "isi": ``,
     "poin": [
      "p4"
     ],
     "temuan": "- Telinga kanan: tidak ada furunkel/nyeri mastoid, liang hiperemis, MT intak **bulging + eksudat purulen**, refleks cahaya jam 5, belum perforasi; kiri dalam batas normal"
    },
    {
     "id": "c5",
     "label": "Tes penala",
     "isi": ``,
     "poin": [
      "p5"
     ],
     "temuan": "- Tes penala: Rinne +, Weber tidak lateralisasi, Schwabach sama"
    },
    {
     "id": "c6",
     "label": "Hidung",
     "isi": ``,
     "poin": [
      "p6"
     ],
     "temuan": "- Hidung: edema konka inferior, sekret encer bening, sedikit livid; tidak ada sekret meatus media"
    },
    {
     "id": "c7",
     "label": "Tenggorok",
     "isi": ``,
     "poin": [
      "p7"
     ],
     "temuan": "- Tenggorok: Friedman II, geographic tongue +, cobblestone −, tonsil T1–T1",
     "catatan": "Satu slide menulis geographic tongue (+), tabel mulut menulis tidak ada; slide mulut juga menulis jumlah gigi 32 pada anak 6 tahun."
    },
    {
     "id": "c8",
     "label": "Rinoskopi posterior",
     "isi": ``,
     "poin": [
      "p7"
     ],
     "temuan": "- Rinoskopi posterior: hipertrofi adenoid, faring posterior hiperemis"
    },
    {
     "id": "c9",
     "label": "Skor gejala hidung dan kantuk",
     "isi": ``,
     "poin": [
      "p8"
     ],
     "temuan": "**Skoring**: TNSS total 5 (gatal 1, bersin 3, tersumbat 1); NOSE; ESS total 3 (kantuk siang normal rendah)"
    },
    {
     "id": "c10",
     "label": "Klasifikasi tampakan orofaring",
     "isi": `**Friedman**: I uvula, palatum mole, tonsil terlihat; II uvula terlihat, tonsil tidak; III hanya palatum mole; IV hanya palatum durum`,
     "poin": [
      "p9"
     ]
    }
   ]
  },
  {
   "id": "pp",
   "jenis": "pp",
   "tanya": "Pemeriksaan penunjang apa yang diminta?",
   "isi": `- DPL (leukositosis)
- Skin prick test
- IgE total (darah atau sekret hidung)
- Rontgen sinus paranasal`,
   "poin": [
    {
     "id": "p1",
     "t": "DPL: leukositosis"
    },
    {
     "id": "p2",
     "t": "Skin prick test"
    },
    {
     "id": "p3",
     "t": "IgE total"
    },
    {
     "id": "p4",
     "t": "Rontgen paranasal"
    }
   ],
   "gambar": [],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Pemeriksaan darah",
     "isi": `- DPL (leukositosis)`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Uji etiologi keluhan hidung",
     "isi": `- Skin prick test
- IgE total (darah atau sekret hidung)`,
     "poin": [
      "p2",
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Radiologi sinus",
     "isi": `- Rontgen sinus paranasal`,
     "poin": [
      "p4"
     ]
    }
   ]
  },
  {
   "id": "diagnosis",
   "jenis": "diagnosis",
   "sumberHal": [
    205,
    206
   ],
   "tanya": "Apa diagnosisnya? Bagaimana klasifikasi rinitis alergi?",
   "tanyaSimulasi": "Apa diagnosisnya? Bagaimana klasifikasinya?",
   "isi": `- OMA aurikula dekstra stadium supurasi
- Rinitis alergi intermiten ringan
- Hipertrofi adenoid
- Suspek OSA

**ARIA**: intermiten < 4 hari/minggu atau < 4 minggu; persisten ≥ 4 hari/minggu dan ≥ 4 minggu; ringan: tidur, sekolah/kerja, aktivitas normal, gejala tidak mengganggu; sedang-berat: ≥ 1 terganggu`,
   "poin": [
    {
     "id": "p1",
     "t": "OMA AD stadium supurasi"
    },
    {
     "id": "p2",
     "t": "Rinitis alergi intermiten ringan"
    },
    {
     "id": "p3",
     "t": "Hipertrofi adenoid"
    },
    {
     "id": "p4",
     "t": "Suspek OSA"
    },
    {
     "id": "p5",
     "t": "Intermiten: < 4 hari/minggu atau < 4 minggu",
     "q": "Kriteria intermiten ARIA?",
     "jenis": "kriteria"
    },
    {
     "id": "p6",
     "t": "Persisten: ≥ 4 hari/minggu dan ≥ 4 minggu",
     "q": "Kriteria persisten ARIA?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k13/p206.jpg",
     "asal": "eksternal",
     "ket": "Klasifikasi rinitis alergi"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Masalah telinga",
     "isi": `- OMA aurikula dekstra stadium supurasi`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Masalah hidung",
     "isi": `- Rinitis alergi intermiten ringan`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Masalah nasofaring",
     "isi": `- Hipertrofi adenoid`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Masalah tidur",
     "isi": `- Suspek OSA`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c5",
     "label": "Klasifikasi rinitis alergi",
     "isi": `**ARIA**: intermiten < 4 hari/minggu atau < 4 minggu; persisten ≥ 4 hari/minggu dan ≥ 4 minggu; ringan: tidur, sekolah/kerja, aktivitas normal, gejala tidak mengganggu; sedang-berat: ≥ 1 terganggu`,
     "poin": [
      "p5",
      "p6"
     ]
    }
   ]
  },
  {
   "id": "stadium",
   "jenis": "lain",
   "sumberHal": [
    201,
    202,
    203
   ],
   "tanya": "Jelaskan stadium OMA beserta terapinya.",
   "isi": `| Stadium | Gambaran | Terapi |
| Oklusi | MT retraksi, tekanan negatif | buka tuba: tetes hidung HCl efedrin 0,5% (< 12 th) atau 1% (> 12 th); antibiotik bila bakteri |
| Hiperemis | pembuluh melebar, MT hiperemis, edema | penisilin/ampisilin 7 hari (alergi: eritromisin), analgetik, tetes hidung |
| Supurasi | edema, eksudat purulen, MT bulging, nyeri dan demam hebat | antibiotik + miringotomi bila MT utuh |
| Perforasi | MT ruptur, sekret berdenyut, pasien tenang | cuci telinga H2O2 3% 3–5 hari, antibiotik (koamoksiklav 2 x 500 mg dewasa) |
| Resolusi | MT kembali normal, sekret kering | bila tidak resolusi, antibiotik sampai 3 minggu |

> 3 minggu sekret: OM supuratif subakut; perforasi menetap dan sekret > 1,5–2 bulan: OMSK`,
   "poin": [
    {
     "id": "p1",
     "t": "Oklusi → hiperemis → supurasi → perforasi → resolusi",
     "q": "Urutan stadium OMA?",
     "jenis": "algoritma"
    },
    {
     "id": "p2",
     "t": "Oklusi: MT retraksi",
     "q": "Gambaran stadium oklusi?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Efedrin HCl 0,5% (< 12 th), 1% (> 12 th)",
     "q": "Tetes hidung pada stadium oklusi?",
     "jenis": "dosis"
    },
    {
     "id": "p4",
     "t": "Hiperemis: penisilin/ampisilin 7 hari (alergi: eritromisin), analgetik, tetes hidung",
     "q": "Terapi stadium hiperemis?"
    },
    {
     "id": "p5",
     "t": "Supurasi: MT bulging; terapi antibiotik + miringotomi",
     "q": "Ciri dan terapi stadium supurasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p6",
     "t": "Perforasi: H2O2 3% 3–5 hari + antibiotik",
     "q": "Terapi stadium perforasi?",
     "jenis": "dosis"
    },
    {
     "id": "p7",
     "t": "OM subakut > 3 minggu; OMSK > 1,5–2 bulan",
     "q": "Kapan disebut OMSK?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [
    {
     "src": "img/k13/p201.jpg",
     "asal": "eksternal",
     "ket": "Stadium oklusi dan hiperemis"
    },
    {
     "src": "img/k13/p202.jpg",
     "asal": "eksternal",
     "ket": "Stadium supurasi dan perforasi"
    },
    {
     "src": "img/k13/p203.jpg",
     "asal": "eksternal",
     "ket": "Stadium resolusi"
    }
   ],
   "catatan": "",
   "komponen": [
    {
     "id": "c1",
     "label": "Stadium 1–2",
     "isi": `| Stadium | Gambaran | Terapi |
| Oklusi | MT retraksi, tekanan negatif | buka tuba: tetes hidung HCl efedrin 0,5% (< 12 th) atau 1% (> 12 th); antibiotik bila bakteri |
| Hiperemis | pembuluh melebar, MT hiperemis, edema | penisilin/ampisilin 7 hari (alergi: eritromisin), analgetik, tetes hidung |`,
     "poin": [
      "p1",
      "p2",
      "p3",
      "p4"
     ]
    },
    {
     "id": "c2",
     "label": "Stadium 3",
     "isi": `| Supurasi | edema, eksudat purulen, MT bulging, nyeri dan demam hebat | antibiotik + miringotomi bila MT utuh |`,
     "poin": [
      "p5"
     ]
    },
    {
     "id": "c3",
     "label": "Stadium 4–5",
     "isi": `| Perforasi | MT ruptur, sekret berdenyut, pasien tenang | cuci telinga H2O2 3% 3–5 hari, antibiotik (koamoksiklav 2 x 500 mg dewasa) |
| Resolusi | MT kembali normal, sekret kering | bila tidak resolusi, antibiotik sampai 3 minggu |`,
     "poin": [
      "p6"
     ]
    },
    {
     "id": "c4",
     "label": "Bila sekret menetap",
     "isi": `> 3 minggu sekret: OM supuratif subakut; perforasi menetap dan sekret > 1,5–2 bulan: OMSK`,
     "poin": [
      "p7"
     ]
    }
   ]
  },
  {
   "id": "tatalaksana",
   "jenis": "tatalaksana",
   "sumberHal": [
    207
   ],
   "tanya": "Bagaimana tata laksana pasien ini? Sebutkan dosis.",
   "isi": `**OMA supurasi**: antibiotik penisilin 4 x 50–100 mg/kgBB selama 7 hari; miringotomi bila membran timpani utuh
**Rinitis alergi intermiten ringan**: loratadin dewasa 1 x 10 mg, anak 1 x 2,5 mg sirup (1 mg/mL); dan/atau dekongestan
- Intranasal oksimetazolin 0,05%/0,1%: anak 2 x 1 puff, dewasa 2 x 2 puff
- Oral pseudoefedrin HCl: anak 3 x 15 mg (4–5 th), 3 x 30 mg (6–12 th); dewasa 2 x 120 mg atau 3 x 80 mg
**Hipertrofi adenoid**: nilai indikasi operasi`,
   "poin": [
    {
     "id": "p1",
     "t": "Penisilin 4 x 50–100 mg/kgBB, 7 hari",
     "q": "Antibiotik OMA pada slide tata laksana?",
     "jenis": "dosis"
    },
    {
     "id": "p2",
     "t": "Miringotomi bila MT utuh"
    },
    {
     "id": "p3",
     "t": "Loratadin anak 1 x 2,5 mg sirup",
     "q": "Dosis loratadin anak?",
     "jenis": "dosis"
    },
    {
     "id": "p4",
     "t": "Oksimetazolin intranasal anak 2 x 1 puff",
     "q": "Dekongestan topikal anak?",
     "jenis": "dosis"
    },
    {
     "id": "p5",
     "t": "Pseudoefedrin anak 6–12 th 3 x 30 mg",
     "q": "Dosis pseudoefedrin anak 6–12 tahun?",
     "jenis": "dosis"
    },
    {
     "id": "p6",
     "t": "Evaluasi indikasi operasi adenoid"
    }
   ],
   "gambar": [],
   "catatan": "Slide menulis penisilin '4 x 50–100 mg/kgBB', sedangkan tabel stadium menulis 50–100 mg/kgBB per hari dibagi 4 dosis.",
   "komponen": [
    {
     "id": "c1",
     "label": "Infeksi telinga",
     "isi": `**OMA supurasi**: antibiotik penisilin 4 x 50–100 mg/kgBB selama 7 hari; miringotomi bila membran timpani utuh`,
     "poin": [
      "p1",
      "p2"
     ],
     "catatan": "Slide menulis penisilin '4 x 50–100 mg/kgBB', sedangkan tabel stadium menulis 50–100 mg/kgBB per hari dibagi 4 dosis."
    },
    {
     "id": "c2",
     "label": "Hidung: antihistamin",
     "isi": `**Rinitis alergi intermiten ringan**: loratadin dewasa 1 x 10 mg, anak 1 x 2,5 mg sirup (1 mg/mL); dan/atau dekongestan`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Hidung: dekongestan",
     "isi": `- Intranasal oksimetazolin 0,05%/0,1%: anak 2 x 1 puff, dewasa 2 x 2 puff
- Oral pseudoefedrin HCl: anak 3 x 15 mg (4–5 th), 3 x 30 mg (6–12 th); dewasa 2 x 120 mg atau 3 x 80 mg`,
     "poin": [
      "p4",
      "p5"
     ]
    },
    {
     "id": "c4",
     "label": "Adenoid",
     "isi": `**Hipertrofi adenoid**: nilai indikasi operasi`,
     "poin": [
      "p6"
     ]
    }
   ]
  },
  {
   "id": "tindakan",
   "jenis": "tatalaksana",
   "sumberHal": [
    208,
    209,
    210
   ],
   "tanya": "Jelaskan miringotomi, indikasi operasi, dan tata laksana bertahap rinitis alergi.",
   "isi": `**Miringotomi**: insisi pars tensa untuk drainase (beda dengan timpanosintesis: pungsi untuk mikrobiologi); kuadran posteroinferior; dilihat langsung, anak tenang; komplikasi: perdarahan liang telinga, dislokasi tulang pendengaran, trauma fenestra rotundum, N. fasialis, bulbus jugularis
**Operasi (indikasi absolut)**: hipertrofi tonsil dengan obstruksi napas, disfagia berat, gangguan tidur, komplikasi kardiopulmoner; abses peritonsil; tonsilitis dengan kejang demam; curiga keganasan
**Relatif**: tonsilitis berulang ≥ 3 kali; halitosis akibat tonsilitis kronik; karier Streptococcus beta hemolitikus
**ARIA**: intermiten ringan: antihistamin H1 oral/intranasal ± dekongestan atau LTRA; intermiten sedang-berat dan persisten ringan: tambah opsi steroid intranasal; persisten sedang-berat: steroid intranasal, evaluasi 2–4 minggu; hindari alergen; cek asma`,
   "poin": [
    {
     "id": "p1",
     "t": "Miringotomi: insisi pars tensa, kuadran posteroinferior",
     "q": "Lokasi miringotomi?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Komplikasi: perdarahan, dislokasi osikel, cedera N. VII, bulbus jugularis",
     "q": "Komplikasi miringotomi?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Absolut: obstruksi napas, disfagia, gangguan tidur, abses peritonsil, kejang demam, keganasan",
     "q": "Indikasi absolut operasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Relatif: tonsilitis ≥ 3x, halitosis, karier streptokokus",
     "q": "Indikasi relatif operasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "ARIA bertahap sesuai klasifikasi; steroid intranasal pada persisten sedang-berat",
     "q": "Terapi bertahap rinitis alergi menurut ARIA?",
     "jenis": "algoritma"
    }
   ],
   "gambar": [
    {
     "src": "img/k13/p208.jpg",
     "asal": "eksternal",
     "ket": "Miringotomi"
    },
    {
     "src": "img/k13/p209.jpg",
     "asal": "eksternal",
     "ket": "Algoritma ARIA"
    }
   ],
   "catatan": "Slide adenoid memakai judul tonsilektomi dan indikasinya untuk tonsil.",
   "komponen": [
    {
     "id": "c1",
     "label": "Miringotomi",
     "isi": `**Miringotomi**: insisi pars tensa untuk drainase (beda dengan timpanosintesis: pungsi untuk mikrobiologi); kuadran posteroinferior; dilihat langsung, anak tenang; komplikasi: perdarahan liang telinga, dislokasi tulang pendengaran, trauma fenestra rotundum, N. fasialis, bulbus jugularis`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c2",
     "label": "Indikasi absolut operasi",
     "isi": `**Operasi (indikasi absolut)**: hipertrofi tonsil dengan obstruksi napas, disfagia berat, gangguan tidur, komplikasi kardiopulmoner; abses peritonsil; tonsilitis dengan kejang demam; curiga keganasan`,
     "poin": [
      "p3"
     ],
     "catatan": "Slide adenoid memakai judul tonsilektomi dan indikasinya untuk tonsil."
    },
    {
     "id": "c3",
     "label": "Indikasi relatif operasi",
     "isi": `**Relatif**: tonsilitis berulang ≥ 3 kali; halitosis akibat tonsilitis kronik; karier Streptococcus beta hemolitikus`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c4",
     "label": "Terapi bertahap rinitis alergi",
     "isi": `**ARIA**: intermiten ringan: antihistamin H1 oral/intranasal ± dekongestan atau LTRA; intermiten sedang-berat dan persisten ringan: tambah opsi steroid intranasal; persisten sedang-berat: steroid intranasal, evaluasi 2–4 minggu; hindari alergen; cek asma`,
     "poin": [
      "p5"
     ]
    }
   ]
  },
  {
   "id": "edukasi",
   "jenis": "edukasi",
   "tambahan": true,
   "ditinjau": false,
   "tanya": "Edukasi apa yang Anda berikan kepada orang tua?",
   "isi": `- Habiskan antibiotik, kontrol; jangan memasukkan air atau benda ke telinga
- Hindari alergen: debu, AC kotor; cara pakai obat hidung
- Etika batuk dan isolasi dari saudara yang sakit
- Tanda bahaya: cairan keluar, bengkak belakang telinga, demam menetap, sesak saat tidur`,
   "poin": [
    {
     "id": "p1",
     "t": "Kepatuhan antibiotik dan kontrol"
    },
    {
     "id": "p2",
     "t": "Jaga telinga tetap kering"
    },
    {
     "id": "p3",
     "t": "Hindari alergen"
    },
    {
     "id": "p4",
     "t": "Cegah penularan ISPA"
    },
    {
     "id": "p5",
     "t": "Tanda bahaya"
    }
   ],
   "gambar": [],
   "catatan": "Tambahan, perlu diverifikasi.",
   "komponen": [
    {
     "id": "c1",
     "label": "Telinga dan antibiotik",
     "isi": `- Habiskan antibiotik, kontrol; jangan memasukkan air atau benda ke telinga`,
     "poin": [
      "p1",
      "p2"
     ]
    },
    {
     "id": "c2",
     "label": "Alergen dan obat hidung",
     "isi": `- Hindari alergen: debu, AC kotor; cara pakai obat hidung`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c3",
     "label": "Cegah penularan",
     "isi": `- Etika batuk dan isolasi dari saudara yang sakit`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c4",
     "label": "Tanda bahaya",
     "isi": `- Tanda bahaya: cairan keluar, bengkak belakang telinga, demam menetap, sesak saat tidur`,
     "poin": [
      "p5"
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
   "isi": `- Health promotion: PHBS, gizi
- Specific protection: imunisasi, hindari asap rokok dan alergen
- Early diagnosis and prompt treatment: obati ISPA dan OMA segera
- Disability limitation: miringotomi, cegah mastoiditis dan OMSK
- Rehabilitation: evaluasi pendengaran dan membran timpani`,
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
     "isi": `- Health promotion: PHBS, gizi`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Specific protection",
     "isi": `- Specific protection: imunisasi, hindari asap rokok dan alergen`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Early diagnosis and prompt treatment",
     "isi": `- Early diagnosis and prompt treatment: obati ISPA dan OMA segera`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Disability limitation",
     "isi": `- Disability limitation: miringotomi, cegah mastoiditis dan OMSK`,
     "poin": [
      "p4"
     ]
    },
    {
     "id": "c5",
     "label": "Rehabilitation",
     "isi": `- Rehabilitation: evaluasi pendengaran dan membran timpani`,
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
   "isi": `- Aspek personal: demam, nyeri telinga; kekhawatiran orang tua
- Aspek klinis: sesuai diagnosis kerja
- Aspek risiko internal: atopi, hipertrofi adenoid, usia anak
- Aspek eksternal/psikososial: saudara sakit ISPA, rumah dengan 4 anak, ibu sibuk, debu dan AC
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
     "isi": `- Aspek personal: demam, nyeri telinga; kekhawatiran orang tua`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Aspek klinis",
     "isi": `- Aspek klinis: sesuai diagnosis kerja`,
     "poin": [
      "p2"
     ]
    },
    {
     "id": "c3",
     "label": "Risiko internal",
     "isi": `- Aspek risiko internal: atopi, hipertrofi adenoid, usia anak`,
     "poin": [
      "p3"
     ]
    },
    {
     "id": "c4",
     "label": "Risiko eksternal dan psikososial",
     "isi": `- Aspek eksternal/psikososial: saudara sakit ISPA, rumah dengan 4 anak, ibu sibuk, debu dan AC`,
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
   "isi": `- Otitis media akut: 4A
- Rinitis alergi: 4A`,
   "poin": [
    {
     "id": "p1",
     "t": "OMA 4A",
     "q": "SKDI otitis media akut?"
    },
    {
     "id": "p2",
     "t": "Rinitis alergi 4A",
     "q": "SKDI rinitis alergi?"
    }
   ],
   "gambar": [],
   "catatan": "Tambahan, perlu diverifikasi terhadap daftar SKDI.",
   "komponen": [
    {
     "id": "c1",
     "label": "Masalah telinga",
     "isi": `- Otitis media akut: 4A`,
     "poin": [
      "p1"
     ]
    },
    {
     "id": "c2",
     "label": "Masalah hidung",
     "isi": `- Rinitis alergi: 4A`,
     "poin": [
      "p2"
     ]
    }
   ]
  }
 ]
});
