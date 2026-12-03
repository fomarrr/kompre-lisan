export default {
  a: "a-diare=gi-diare a-penyakit=rs-batuk,rs-kontaktb,ai-hiv a-diet=tk-asi,kb-makan a-tumbuh=tk-kms,tk-motorik a-imunisasi=im-dasar,im-lanjutan a-sosial=so-tinggal,so-lingkungan",
  f: "f-klinis=ku-umum f-ttv=TTV f-antro=an-bbtb f-zskor=an-zskor f-mata=mt-konj f-paru=pr-auskultasi",
  p: "elektrolit=elektrolit,agd dpl=dpl,crp",
  t: "glukosa=glukosa-oral hangat=ps-hangat resomal=resomal f75=f75 mineral=mineral-mix vita=vita folat=asamfolat antibiotik=ampisilin pantau=mon-gds guyur=cr-rl f100=f100 besi=sf oralit=oralit loperamid=loperamid puasa=nf-puasa:salah albumin=cr-albumin susukental=skm rujukdini=- o2=o2-nk",
  e: "e1=rawat-makan-anak e2=gh-phbs,obat-oralit e3=kontrol-bb,rawat-imunisasi,rawat-stimulasi e4=m-kurus-keturunan e5=m-puasa-diare e6=m-skm e7=b-rawat-sampai",
  lapor: ["⚠ Antibiotik: slide hanya menulis \"antibiotik spektrum luas\"; ampisilin dipakai sebagai jawaban benar tanpa dosis.", "Formula gizi buruk (glukosa oral, ReSoMal, F-75, F-100, mineral mix) menjadi golongan obat baru \"Nutrisi khusus\" agar dosis bisa dinilai.", "Opsi lama dibuang: pulang dengan makanan tambahan (diwakili disposisi)."],
  dx: {
    final: "gizi-buruk",
    penyerta: [["gea", "Diare cair berulang sebulan, kini 3 hari 6 kali sehari tanpa darah (slide: dengan diare berulang)."]],
    pg: { 0: "kwashiorkor", 2: "gizi-kurang", 3: "stunting", 4: "diare-dehidrasi-berat", 6: "tb-paru", 7: "hiv", 8: "syok-hipovolemik" },
  },
};
