export default {
  a: "a-onset=mt-nyeri a-merah=mt-merah,mt-buram,mt-silau a-nyeri=nr-sakitkepala a-demam=um-demam a-mual=gi-mual,gi-muntah,mt-sekret a-trauma=rpd-operasi a-gigi=th-sinus a-pencetus=mt-pencetus a-rpd=rpd-ht,ob-rutin,ob-alergi a-rpk=rpk-mata a-sosial=so-pekerjaan a-hp=um-tidur",
  f: "f-ku=TTV,ku-umum f-visus=mt-visus f-tio=mt-tio f-lp=mt-lapang f-konj=mt-konj f-ka=mt-kornea,mt-pupil f-fundus=mt-funduskopi f-banding=mt-kornea f-thx=jt-auskultasi,pr-auskultasi",
  p: "fundus=funduskopi slit=slit-lamp gonio=gonioskopi fluo=fluoresein ana=ana ct=ct-kepala gds=gds",
  t: "aseta=asetazolamid kcl=kcl timolol=timolol pilo=pilokarpin manitol=manitol deksa=deksametason-mata suportif=metoklopramid tropik=tropikamid antibiotik=kloramfenikol-mata kompres=pr-kompres tioulang=mon-tio lab=ev-pantau-lab rujukspm=@sp-mata! latano=latanoprost nafazolin=nafazolin nifedipin=nifedipin guyur=cr-nacl gelap=nf-ruang-gelap rujukcepat=-",
  dosis: { asetazolamid: "500 mg IV, setelah 1 jam 4 x 250 mg", timolol: "2 x 1 tetes", pilokarpin: "tiap 30 menit selama 1–2 jam lalu tiap 6 jam", "deksametason-mata": "3–4x/hari" },
  xt: { asetazolamid: { rute: "IV" }, ketorolak: { nilai: "benar", alasan: "Analgetik untuk nyeri hebat (slide: analgetik, antiemetik).", respons: "Nyeri berkurang." } },
  tanpaDosis: ["metoklopramid"],
  e: "e1=peny-gawat e2=m-cukup-istirahat e3=m-obat-warung e4=m-minum-banyak e5=m-organ-lain-aman",
  lapor: ["Rujuk ke SpM untuk iridotomi dinilai lewat konsul sp-mata; urutan (turunkan TIO dulu) hilang, opsi \"rujuk tanpa menurunkan TIO\" dibuang.", "Analgetik dan antiemetik (slide tanpa nama obat) dipecah: metoklopramid dan ketorolak benar tanpa dosis.", "Lateralitas OS dipindah ke klasifikasi (pengecoh lama \"glaukoma OD\")."],
  dx: {
    final: "glaukoma-akut",
    dd: { 0: "uveitis", 1: "keratitis" },
    pg: { 0: "glaukoma-kronik", 2: "glaukoma-neovaskular", 3: "konjungtivitis-bakteri", 4: "endoftalmitis", 5: "migrain", 6: "perdarahan-subkonj" },
    klasx: [{ tanya: "Mata yang terkena?", opsi: [
      { teks: "OS (mata kiri)", benar: true, alasan: "Visus OS 1/60, TIO OS 58 mmHg; OD 6/6, TIO 16 mmHg." },
      { teks: "OD (mata kanan)", benar: false, alasan: "OD visus 6/6 dan TIO 16 mmHg (normal)." },
      { teks: "ODS (kedua mata)", benar: false, alasan: "Hanya OS yang merah, nyeri, dan TIO tinggi." },
    ] }],
  },
};
