export default {
  a: "a-telan=th-tenggorok a-rasa=ku-kualitas a-putih=th-sariawan a-maag=ob-keluhan,gi-ulu a-bb=um-bb,um-nafsu a-suara=th-suara,th-pendengaran a-seringsakit=hm-benjolan a-demam=um-demam a-diare=gi-diare a-dehidrasi=gu-volume,um-lemas a-kulit=kl-ruam,kl-gatal a-infeksi=ai-infeksi a-tb=rs-batuk,um-keringat a-neuro=nr-kejang,nr-lemahsisi a-hepatitis=gi-kuning,gu-keputihan a-rpk=rpk-tb,so-tinggal a-obat=ob-rutin a-penasun=kb-narkoba,ai-hiv a-seks=kb-seks a-transfusi=hm-transfusi a-kerja=so-pekerjaan,kb-rokok,kb-alkohol",
  f: "f-ku=TTV,ku-umum f-kulit=kl-lesi f-mulut=mt-konj,kp-mulut f-leher=lh-kgb f-dada=pr-auskultasi f-abd=ab-palpasi f-eks=ek-akral,kl-turgor f-genital=gn-eksterna,ab-rt f-neuro=nr-gcs",
  p: "cd4=cd4 vl=vl-hiv urin=urinalisis faal=ginjal,hati hcv=antihcv,sifilis endo=endoskopi ctkepala=ct-kepala",
  t: "konseling=ev-vct flukonazol=flukonazol ppk=kotrimoksazol oat=oat-kdt arv=arv-azt oralit=oralit pantau=ev-pantau-lab tesistri=ev-tes-pasangan nistatin=nistatin ketokonazol=ketokonazol itrakonazol=itrakonazol steroid=deksametason tundaarv=- arvdulu=- tanpaizin=- antibiotik=seftriakson herbal=- rujukpusat=-",
  e: "e1=obat-rutin,obat-pmo e2=kontrol-rutin,peny-emosional e3=obat-pantau-lab e4=cegah-keluarga,rujuk-bpjs e5=cegah-pasangan,cegah-kondom e6=m-tular-sentuh e7=m-henti-sehat e8=m-kondom-pasangan e9=m-hiv-sembuh",
  dosis: { "arv-azt": "AZT+3TC+EFV" },
  xt: { "arv-tle": { nilai: "netral", alasan: "Panduan nasional terbaru memakai TLE sebagai lini pertama; slide kasus ini memakai AZT + 3TC + EFV." } },
  lapor: ["⚠ ARV benar mengikuti slide (AZT + 3TC + EFV); TLE dinilai netral.", "Opsi lama dibuang: tunda ARV sampai CD4 < 50, ARV dulu baru OAT (diwakili aturan waktu ARV setelah OAT dan kotrimoksazol), tes HIV tanpa persetujuan, herbal pengganti ARV (diwakili edukasi), rujuk ke RS pusat."],
  dx: {
    final: "aids",
    penyerta: [["kandidiasis-esofagus", "Nyeri menelan dengan plak putih di lidah dan palatum yang berdarah bila dikerok (kandidiasis esofageal, slide)."], ["tb-paru", "Batuk berdahak > 1 bulan, keringat malam, kavitas apeks kanan, BTA SPS +2/+2/+1: dasar OAT."]],
    pg: { 0: "hiv", 2: "gerd", 5: "tonsilitis-kronik", 7: "toksoplasmosis", 8: "tb-ekstraparu" },
  },
};
