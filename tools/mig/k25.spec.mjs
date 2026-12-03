export default {
  a: "a-batuk=rs-batuk,um-demam,um-keringat,um-bb a-kontak=rs-kontaktb,so-lingkungan a-keluarga=rpk-tb a-hiv=ai-hiv a-alergi=ob-alergi a-pilar=og-kelahiran,im-dasar,tk-motorik a-makan=tk-asi,tk-mpasi",
  f: "f-ku=TTV,ku-umum,an-bbtb f-fisik=mt-konj,lh-kgb,pr-auskultasi f-kurva=an-zskor f-bcg=kl-bcg f-neuro=nr-rangsang",
  p: "dpl=dpl,besi tcm=tcm mantoux=mantoux cxr=cxr dahak=bta,kultursputum skor=skor-tb hiv=hiv",
  t: "rujuk=@sp-anak! kontak=ev-skrining-kontak ayah=ev-sumber-tb mpasi=nb-mpasi-gizi imunisasi=ev-imunisasi-kejar tb05=ev-resume bcg=bcg oatpkm=oat-kdt steroid=prednison amoks=amoksisilin besi=sf f100=f100 kodein=kodein nebu=salbutamol-neb rawatpkm=- balur=nf-balur o2=o2-nk",
  e: "e1=gh-phbs,gh-diet-gizi e2=cegah-etika-batuk,cegah-ventilasi e3=cegah-kontak,cegah-skrining e4=obat-rutin,obat-pmo e5=m-tidak-menular e6=m-masuk-angin e7=b-isolasi",
  lapor: ["Rujuk ke SpA dinilai lewat konsul sp-anak; rawat inap puskesmas diwakili disposisi.", "Skoring TB anak dijadikan item penunjang skor-tb (hasil = rincian skor)."],
  dx: {
    final: "tb-milier",
    penyerta: [["gizi-buruk", "BB/PB < −3 SD (± 75% median): gizi buruk menyertai TB."]],
    pg: { 0: "tb-paru", 2: "tb-ro", 3: "pneumonia-anak", 4: "pertusis", 5: "bronkiolitis", 6: "talasemia", 7: "gizi-kurang", 8: "tb-meningitis", 9: "hiv" },
    klasx: [{ tanya: "Dasar diagnosis TB?", opsi: [
      { teks: "Terkonfirmasi klinis", benar: true, alasan: "BTA dan TCM negatif; diagnosis dari skoring, tuberkulin, dan foto toraks." },
      { teks: "Terkonfirmasi bakteriologis", benar: false, alasan: "BTA 2x dan TCM negatif, kultur masih menunggu." },
      { teks: "Infeksi TB laten", benar: false, alasan: "Ada gejala (batuk 5 minggu, demam, BB tidak naik) dan gambaran milier pada foto toraks." },
    ] }],
  },
};
