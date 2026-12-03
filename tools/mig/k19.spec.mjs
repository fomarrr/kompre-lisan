export default {
  a: "a-utama=gu-pinggang,ku-kualitas a-storage=gu-frekuensi a-voiding=gu-pancaran a-penyerta=gu-darah,um-demam,gi-mual,um-bb a-ipss=gu-ipss a-risiko=kb-makan a-eksklusi=ms-trauma,rpd-operasi a-obat=ob-rutin a-rpd=rpd-dm,rpk-serupa a-sosial=kb-rokok,kb-alkohol,kb-seks",
  f: "f-umum=TTV,an-bbtb f-ginjal=pg-cva f-buli=ab-palpasi f-genital=gn-eksterna f-rt=ab-rt",
  p: "faal=ginjal,asamurat urin=urinalisis,kulturuin usg=usg-abd ctu=ct-urografi",
  t: "minum=nf-hidrasi tamsulosin=tamsulosin bikarbonat=bikarbonat allopurinol=alopurinol para=parasetamol rujuk=@sp-uro nsaid=diklofenak ctkontras=- kotrimoksazol=kotrimoksazol siprofloksasin=siprofloksasin finasterid=finasterid eswl=- operasi=- kalsium=- bir=- kateter=kt-urin o2=o2-nk",
  e: "e1=gh-minum-cukup,gh-bak e2=rawat-saring-urin e3=bahaya-ginjal e4=kontrol-evaluasi e5=m-jus-ajaib e6=m-tidak-berbahaya e7=b-berhenti-kerja",
  lapor: ["Opsi lama dibuang: CT urografi kontras sekarang (diwakili penunjang tidak tersedia), ESWL sekarang dan pielolitotomi (bertabrakan dengan konsul urologi), pantang susu dan kalsium, minum bir."],
  dx: {
    final: "urolitiasis",
    penyerta: [["aki", "Ureum 52, kreatinin 1,8 (eGFR ± 42) dengan hidronefrosis kanan (slide: AKI dd CKD)."]],
    ddx: [["ckd", "Slide menulis AKI dd CKD: perlu data kreatinin sebelumnya atau ukuran ginjal untuk membedakan."]],
    pg: { 0: "bph", 1: "ca-prostat", 4: "pielonefritis" },
  },
};
