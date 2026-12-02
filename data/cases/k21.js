(window.KASUS = window.KASUS || []).push({
 "id": "k21",
 "noSumber": "21",
 "judul": "Anak 1,5 tahun, muntah dan BAB encer sejak 2 hari",
 "stase": "Ilmu Kesehatan Anak",
 "topik": [
  "anak",
  "gastrointestinal",
  "imunisasi"
 ],
 "hal": [
  317,
  332
 ],
 "vignette": "An. T, 1,5 tahun, dibawa ibunya karena muntah dan BAB encer sejak 2 hari SMRS.",
 "pertanyaanSumber": [
  "Anamnesis",
  "Pemeriksaan fisik",
  "Pemeriksaan penunjang",
  "Diagnosis",
  "Tata laksana"
 ],
 "catatan": "",
 "bagianPrivat": [
  "pencegahan",
  "holistik",
  "skdi"
 ],
 "bagian": [
  {
   "id": "anamnesis",
   "jenis": "anamnesis",
   "tanya": "Lakukan anamnesis pada pasien ini.",
   "isi": `**Cerita kasus**: muntah setiap diberi susu, isi sesuai makanan/minuman; BAB cair 5x/hari masih berampas, bau busuk, tanpa lendir/darah; demam tidak tinggi; BAK terakhir 3 jam lalu; hanya diberi teh dan garam; 3 bulan terakhir 2x sakit serupa
**Diare**: sejak kapan, jumlah, ampas vs cairan, warna, darah, pernah sebelumnya
**Penyerta**: demam, mual muntah, sesak, masih mau makan-minum, BAK terakhir
**Lain**: RPK; sosial ekonomi dan kebiasaan makan; kehamilan, kelahiran, imunisasi, tumbuh kembang`,
   "poin": [
    {
     "id": "p1",
     "t": "Onset, frekuensi, jumlah diare"
    },
    {
     "id": "p2",
     "t": "Ampas, warna, lendir, darah",
     "q": "Karakter feses yang ditanyakan?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Muntah dan demam"
    },
    {
     "id": "p4",
     "t": "Masih mau minum dan BAK terakhir",
     "q": "Pertanyaan untuk menilai dehidrasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Obat atau cairan yang sudah diberikan"
    },
    {
     "id": "p6",
     "t": "Riwayat serupa"
    },
    {
     "id": "p7",
     "t": "Kehamilan, kelahiran, imunisasi, tumbuh kembang"
    },
    {
     "id": "p8",
     "t": "Sosial ekonomi dan kebiasaan makan"
    }
   ],
   "gambar": [],
   "catatan": ""
  },
  {
   "id": "pf",
   "jenis": "pf",
   "tanya": "Pemeriksaan fisik apa yang dilakukan?",
   "isi": `- KU dan kesadaran; tanda vital dan antropometri
- Mata: air mata, mata cekung
- Mulut: mukosa
- Dada: ronki atau gallop
- Abdomen: turgor kulit
- Bokong: feses bau asam, eritema natum`,
   "poin": [
    {
     "id": "p1",
     "t": "KU dan kesadaran"
    },
    {
     "id": "p2",
     "t": "TTV dan antropometri"
    },
    {
     "id": "p3",
     "t": "Mata cekung, air mata",
     "q": "Tanda dehidrasi pada mata?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Mukosa mulut"
    },
    {
     "id": "p5",
     "t": "Dada: ronki, gallop"
    },
    {
     "id": "p6",
     "t": "Turgor kulit abdomen",
     "q": "Pemeriksaan turgor di mana?",
     "jenis": "kriteria"
    },
    {
     "id": "p7",
     "t": "Eritema natum, feses bau asam",
     "q": "Apa yang diperiksa di bokong?",
     "jenis": "kriteria"
    }
   ],
   "gambar": [],
   "catatan": ""
  },
  {
   "id": "pp",
   "jenis": "pp",
   "tanya": "Pemeriksaan penunjang apa yang diminta?",
   "isi": `- DPL: leukositosis bila bakteri
- Hitung jenis: shift to the left pada bakteri
- Urinalisis: ISK dan status rehidrasi
- Feses lengkap
- Elektrolit`,
   "poin": [
    {
     "id": "p1",
     "t": "DPL dan hitung jenis: shift to the left pada bakteri",
     "q": "Tanda infeksi bakteri pada darah?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Urinalisis"
    },
    {
     "id": "p3",
     "t": "Feses lengkap"
    },
    {
     "id": "p4",
     "t": "Elektrolit"
    }
   ],
   "gambar": [],
   "catatan": ""
  },
  {
   "id": "diagnosis",
   "jenis": "diagnosis",
   "sumberHal": [
    322
   ],
   "tanya": "Apa diagnosisnya? Bagaimana menentukan derajat dehidrasi?",
   "tanyaSimulasi": "Apa diagnosisnya? Bagaimana menentukan derajatnya?",
   "isi": `- DADRS (diare akut dengan dehidrasi ringan-sedang)

**Patogenesis**: virus merusak epitel dan memendekkan vili; bakteri adhesi, invasi, toksin; protozoa adhesi, mikroabses
**Etiologi**: rotavirus, ETEC, Shigella, C. jejuni, V. cholerae O1, Salmonella, Cryptosporidium
**WHO**: nilai kondisi, mata, air mata, mulut-lidah, haus, cubit kulit, ubun-ubun, ekstremitas, nadi, napas; timbang anak
- C: berat, kehilangan > 10% BB; B: ringan-sedang, 5–10%; A: tanpa dehidrasi, < 5%`,
   "poin": [
    {
     "id": "p1",
     "t": "Diare akut dengan dehidrasi ringan-sedang"
    },
    {
     "id": "p2",
     "t": "Tanpa dehidrasi < 5%; ringan-sedang 5–10%; berat > 10% BB",
     "q": "Derajat dehidrasi menurut kehilangan berat?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Kondisi, mata, air mata, mulut, haus, cubit kulit",
     "q": "Apa yang dinilai pada dehidrasi?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Virus: kerusakan vili",
     "q": "Patogenesis diare virus?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Etiologi: rotavirus, ETEC, Shigella, dll."
    }
   ],
   "gambar": [
    {
     "src": "img/k21/p322.jpg",
     "asal": "eksternal",
     "ket": "Patogenesis dan penilaian dehidrasi (WHO)"
    }
   ],
   "catatan": ""
  },
  {
   "id": "tatalaksana",
   "jenis": "tatalaksana",
   "sumberHal": [
    323
   ],
   "tanya": "Sebutkan 5 prinsip tata laksana diare beserta dosisnya.",
   "isi": `1. Rehidrasi: IV KaEN 3B: 3–10 kg 200 mL/kg/hari; 10–15 kg 175; > 15 kg 135. Lalu maintenance KaEN 1B (10 x 100, 10 x 50, sisa x 20)
2. Zinc: berat > 10 kg: 10 mg selama 14 hari
3. Nutrisi: lanjutkan MPASI
4. Antibiotik bila perlu (anak ini tidak perlu)
5. Edukasi`,
   "poin": [
    {
     "id": "p1",
     "t": "Rehidrasi, zinc, nutrisi, antibiotik selektif, edukasi"
    },
    {
     "id": "p2",
     "t": "KaEN 3B 3–10 kg: 200 mL/kg/hari; 10–15 kg: 175",
     "q": "Volume rehidrasi IV menurut berat?",
     "jenis": "dosis"
    },
    {
     "id": "p3",
     "t": "Maintenance 100/50/20 per kg bertingkat",
     "q": "Rumus cairan rumatan?",
     "jenis": "dosis"
    },
    {
     "id": "p4",
     "t": "Zinc 10 mg 14 hari untuk berat > 10 kg",
     "q": "Dosis dan lama zinc pada slide?",
     "jenis": "dosis"
    },
    {
     "id": "p5",
     "t": "Lanjutkan MPASI"
    },
    {
     "id": "p6",
     "t": "Antibiotik tidak diperlukan pada kasus ini"
    }
   ],
   "gambar": [],
   "catatan": "Dosis zinc ditulis 10 mg untuk berat > 10 kg."
  },
  {
   "id": "antibiotik",
   "jenis": "tatalaksana",
   "sumberHal": [
    324,
    325
   ],
   "tanya": "Kapan antibiotik atau antiparasit diberikan pada diare anak?",
   "isi": `**Faktor risiko indikasi antibiotik**: usia < 3 (atau 6) bulan; klinis berat; malnutrisi; penyakit kronik/imunodefisiensi; tempat penitipan/rumah sakit/institusi; traveler's diarrhea
**Kolera**: tetrasiklin atau doksisiklin (resisten: furazolidon, kotrimoksazol, kloramfenikol)
**Disentri** (diterapi sebagai shigellosis): sefiksim, asam nalidiksat
**Amebiasis**: metronidazol bila trofozoit E. histolytica mengandung eritrosit atau darah menetap setelah terapi shigellosis
**Giardiasis**: metronidazol bila diare > 14 hari atau Giardia pada feses`,
   "poin": [
    {
     "id": "p1",
     "t": "Usia sangat muda, berat, malnutrisi, imunodefisiensi",
     "q": "Faktor yang mendukung antibiotik?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Kolera: tetrasiklin/doksisiklin",
     "q": "Antibiotik kolera?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Disentri: sefiksim, asam nalidiksat",
     "q": "Antibiotik disentri?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Metronidazol: amebiasis dan giardiasis",
     "q": "Kapan metronidazol?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Traveler's diarrhea dan institusi"
    }
   ],
   "gambar": [
    {
     "src": "img/k21/p324.jpg",
     "asal": "eksternal",
     "ket": "Faktor risiko indikasi antibiotik"
    },
    {
     "src": "img/k21/p325.jpg",
     "asal": "eksternal",
     "ket": "Antibiotik dan antiparasit"
    }
   ],
   "catatan": ""
  },
  {
   "id": "edukasi",
   "jenis": "edukasi",
   "sumberHal": [
    323
   ],
   "tanya": "Edukasi apa yang Anda berikan kepada ibu?",
   "isi": `- Makan sedikit tapi sering
- Bila diare lagi: oralit 10 mL/kg tiap diare, 5 mL/kg tiap muntah
- Pisang halus, bubur
- Kejar imunisasi
- BAB di toilet; air minum bersih dan dimasak; PHBS`,
   "poin": [
    {
     "id": "p1",
     "t": "Small frequent feeding"
    },
    {
     "id": "p2",
     "t": "Oralit 10 mL/kg tiap diare",
     "q": "Dosis oralit tiap BAB cair?",
     "jenis": "dosis"
    },
    {
     "id": "p3",
     "t": "Oralit 5 mL/kg tiap muntah",
     "q": "Dosis oralit tiap muntah?",
     "jenis": "dosis"
    },
    {
     "id": "p4",
     "t": "Pisang halus dan bubur"
    },
    {
     "id": "p5",
     "t": "Catch up imunisasi"
    },
    {
     "id": "p6",
     "t": "Air bersih dimasak, BAB di toilet, PHBS"
    }
   ],
   "gambar": [],
   "catatan": ""
  },
  {
   "id": "imunisasi",
   "jenis": "lain",
   "sumberHal": [
    328,
    329,
    330
   ],
   "tanya": "Jelaskan imunisasi aktif-pasif, jenis vaksin, dan rantai dingin.",
   "isi": `- Pasif: transfer antibodi (ATS pada luka tusuk, HBIg pada bayi ibu HBsAg+); aktif: vaksin merangsang antibodi
- Edukasi orang tua: proteksi sekitar 90%, bila sakit lebih ringan
- Hidup dilemahkan: BCG, OPV, campak, mumps, rubella, varisela
- Inaktif: utuh (pertusis whole cell, IPV) atau fraksi (toksoid difteri dan tetanus, influenza, Hib, pneumokokus, tifoid, hepatitis A dan B); perlu 2–5 dosis
- Lemari es: rak I polio, campak, BCG; rak II DPT, hepatitis B; rak III DT, TT; cold pack menjaga suhu; catat suhu 2x sehari
- VVM: segi empat lebih terang dari lingkaran boleh dipakai; sama atau lebih gelap jangan dipakai`,
   "poin": [
    {
     "id": "p1",
     "t": "Pasif: ATS, HBIg; aktif: vaksin",
     "q": "Contoh imunisasi pasif?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "Hidup: BCG, OPV, campak, MMR, varisela",
     "q": "Sebutkan vaksin hidup dilemahkan.",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "Inaktif perlu 2–5 dosis",
     "q": "Mengapa vaksin inaktif perlu dosis berulang?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "Rak I: polio, campak, BCG; rak III: DT, TT",
     "q": "Penempatan vaksin di lemari es?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "VVM: dalam lebih gelap/sama jangan dipakai",
     "q": "Cara membaca VVM?",
     "jenis": "kriteria"
    },
    {
     "id": "p6",
     "t": "Proteksi sekitar 90%, bila sakit lebih ringan"
    }
   ],
   "gambar": [
    {
     "src": "img/k21/p330.jpg",
     "asal": "eksternal",
     "ket": "VVM dan lemari es vaksin"
    }
   ],
   "catatan": ""
  },
  {
   "id": "jadwal",
   "jenis": "lain",
   "sumberHal": [
    331,
    332
   ],
   "tanya": "Sebutkan jadwal imunisasi.",
   "isi": `- < 24 jam: HB-0
- 1 bulan: BCG, polio 1
- 2 bulan: DPT-HB-Hib 1, polio 2
- 3 bulan: DPT-HB-Hib 2, polio 3
- 4 bulan: DPT-HB-Hib 3, polio 4, IPV
- 9 bulan: campak/MR
- 18 bulan: DPT-HB-Hib dan MR lanjutan
- Kelas 1 SD: DT dan campak/MR; kelas 2 dan 5: Td
- Imunisasi dasar: hepatitis B, polio, BCG, DTP, campak`,
   "poin": [
    {
     "id": "p1",
     "t": "HB-0 < 24 jam",
     "q": "Imunisasi pertama dan waktunya?",
     "jenis": "kriteria"
    },
    {
     "id": "p2",
     "t": "1 bulan: BCG, polio 1",
     "q": "Imunisasi usia 1 bulan?",
     "jenis": "kriteria"
    },
    {
     "id": "p3",
     "t": "2, 3, 4 bulan: DPT-HB-Hib dan polio",
     "q": "Imunisasi usia 2–4 bulan?",
     "jenis": "kriteria"
    },
    {
     "id": "p4",
     "t": "9 bulan campak/MR; 18 bulan lanjutan",
     "q": "Imunisasi 9 dan 18 bulan?",
     "jenis": "kriteria"
    },
    {
     "id": "p5",
     "t": "Imunisasi sekolah: DT, MR, Td"
    }
   ],
   "gambar": [
    {
     "src": "img/k21/p331.jpg",
     "asal": "eksternal",
     "ket": "Jadwal imunisasi anak"
    }
   ],
   "catatan": ""
  }
 ]
});
