export default {
  a: "a-ortopnea=kv-ortopnea a-pnd=kv-pnd a-batuk=rs-batuk a-dada=kv-nyeridada a-edema=kv-edema a-doe=kv-sesakaktivitas a-mata=mt-buram a-kepala=nr-sakitkepala a-bak=gu-frekuensi a-dm=rpd-dm a-paru=rpd-asma,rpd-tb a-rokok=kb-rokok a-makan=kb-makan a-olahraga=kb-olahraga a-kerja=so-pekerjaan a-obat=ob-rutin,ob-kepatuhan a-pinggang=ms-punggung a-redflag=- a-rpk=rpk-ht",
  f: "f-ku=TTV,ku-umum f-antro=an-bbtb f-jvp=lh-jvp f-jantung=jt-perkusi f-paru=pr-auskultasi f-mata=mt-visus,mt-funduskopi f-ginjal=pg-cva f-lbp=pg-vertebra f-eks=ek-edema f-abd=ab-palpasi",
  p: "a1c=hba1c bnp=ntprobnp urin=urinalisis ctlumbal=mri-lumbal",
  t: "capto=kaptopril biso=bisoprolol furo=furosemid spiro=spironolakton diet=nf-rendahgaram pantaubb=ev-bb postur=nf-postur ramipril=ramipril valsartan=valsartan propranolol=propranolol diklofenak=diklofenak diltiazem=diltiazem pioglitazon=pioglitazon digoksin=digoksin allopurinol=alopurinol metformin=metformin antibiotik=amoksisilin stopobat=- furoiv=- icd=@sp-kardio ekorujuk=-",
  e: "e1=peny-kronik,obat-rutin,kontrol-rutin e2=gh-rendah-garam,gh-olahraga,gh-rokok e3=peny-komplikasi e4=bahaya-sesak e5=m-minum-banyak e6=m-diuretik-henti e7=m-obat-kuat e8=b-tirah-total:salah",
  dosis: { furosemid: "1 x 40 mg" },
  lapor: ["Opsi lama dibuang: \"hentikan semua obat 1 minggu\" (waktu), \"kirim ke IGD untuk furosemid IV\", \"rujuk ekokardiografi\" (diwakili ekokardiografi tidak tersedia)."],
  dx: {
    final: "gagal-jantung",
    penyerta: [["pjh", "Etiologi: hipertensi lama tidak terkontrol dengan LVH di EKG dan hipertrofi konsentrik (CHF ec HHD, slide)."]],
    dd: { 0: "urolitiasis", 1: "ckd" },
    pg: { 0: "gja", 1: "pjk", 5: "ppok", 6: "sindrom-nefrotik", 7: "hnp", 8: "nefropati-dm", 9: "retinopati-ht" },
  },
};
