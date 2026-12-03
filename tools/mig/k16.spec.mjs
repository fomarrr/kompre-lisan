export default {
  a: "a-batuk=rs-batuk,rs-dahak,rs-batukdarah a-konstitusi=um-demam,um-keringat,um-nafsu,um-bb a-sesak=rs-sesak,rs-nyeripleura a-kontak=rs-kontaktb,so-lingkungan a-dd=kb-rokok,rpd-asma,gi-ulu a-komorbid=rpd-dm,ai-hiv a-rpd=rpd-tb,rpk-kanker,ob-alergi a-sosial=so-pekerjaan,kb-narkoba,kb-seks a-hamil=og-hamil,og-kb",
  f: "f-ku=TTV,ku-umum,an-bbtb f-paru=pr-auskultasi f-kgb=lh-kgb f-jantung=jt-auskultasi",
  p: "dpl=dpl,hitjenis,led faal=ginjal,hati,asamurat kultur=kultursputum ct=ct-toraks",
  t: "oat=oat-kdt pmo=ev-pmo kontak=ev-skrining-kontak evaluasi=ev-dahak efek=ev-kontrol kat2=oat-kat2 mono=rifampisin levo=levofloksasin amoks=amoksisilin steroid=deksametason kodein=kodein rawat=- piridoksin=piridoksin susu=- bcg=bcg o2=o2-nk",
  e: "e1=peny-diagnosis,peny-penularan e2=obat-cara,obat-rutin,obat-efek-samping e3=cegah-etika-batuk,cegah-ventilasi,cegah-kontak e4=gh-diet-gizi,gh-rokok e5=kontrol-evaluasi,kontrol-rutin e6=m-henti-sehat e7=m-keturunan e8=b-bakar-barang",
  tanpaDosis: ["oat-kdt"],
  lapor: ["⚠ Dosis OAT (slide: \"38–54 kg 3\") tidak dinilai karena teks slide tidak cocok dengan chip \"3 tablet (BB 38–54 kg)\".", "Opsi lama dibuang: rawat isolasi di RS (diwakili disposisi), pantang ikan-telur-ayam (diwakili edukasi)."],
  dx: {
    final: "tb-paru",
    dd: { 0: "bronkiektasis", 2: "asma", 3: "ca-paru" },
    pg: { 0: "pneumonia", 1: "ppok", 2: "tb-ro", 4: "efusi-pleura", 5: "hiv" },
  },
};
