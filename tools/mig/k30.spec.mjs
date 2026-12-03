export default {
  a: "a-gatal=kl-gatal,kl-ruam a-obat=ob-keluhan,ob-jamu a-sistemik=um-bb,um-lemas a-kel=rpk-serupa a-tumbuh=tk-sekolah,tk-motorik",
  f: "f-ku=TTV,ku-umum f-antro=an-bbtb f-kulit=kl-lesi f-cushing=en-cushing",
  p: "gds=gds skrining=kortisol-urin penyebab=hddst acth=acth",
  t: "taper=prednison antihis=cetirizin topikal=betametason kuku=nf-kuku ttv=ev-pantau-lab rujuk=@sp-anak stop=nf-stop-steroid lanjut=nf-lanjut-steroid deksa=deksametason ktm=ketokonazol hidrokortison=hidrokortison klobetasol=klobetasol ct=- salep=salep24 infus=cr-nacl o2=o2-nk",
  dosis: { prednison: "2–4 mg/minggu" },
  tanpaDosis: ["cetirizin", "betametason"],
  e: "e1=obat-tanpa-resep,obat-jangan-henti e2=rawat-kulit e3=bahaya-krisis-adrenal e4=m-obat-warung e5=m-henti-sehat e6=b-diet-ketat",
  lapor: ["⚠ Dosis setirizin 5 mg dan betametason dipropionat 0,05% dari opsi lama tidak ada di teks slide; tidak dinilai.", "Rujuk SpA endokrin dinilai lewat konsul sp-anak (aturan waktu hilang). CT adrenal (netral, berlebihan) dibuang; diwakili penunjang hddst."],
  dx: {
    final: "cushing",
    penyerta: [["liken-simpleks", "Plak likenifikasi gatal di tungkai sejak 2 tahun, makin tebal karena digaruk."]],
    dd: { 0: "psoriasis", 1: "dermatitis-atopik" },
    pg: { 0: "penyakit-cushing", 1: "obesitas", 2: "sindrom-metabolik", 3: "tumor-adrenal", 4: "hipotiroid", 5: "liken-planus", 6: "insufisiensi-adrenal", 7: "osteoporosis" },
  },
};
