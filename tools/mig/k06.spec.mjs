export default {
  a: "a-onset=ku-onset a-sifat=rs-sesak a-dada=kv-nyeridada a-demam=um-demam,rs-batuk a-edema=kv-edema a-obat=ob-rutin,ob-kepatuhan a-ortopnea=kv-ortopnea,kv-pnd a-doe=kv-sesakaktivitas a-fungsi=um-adl a-rpd=rpd-ht,rpd-jantung a-rpk=rpk-jantung a-sosial=so-pekerjaan,kb-rokok a-trauma=ms-gerak a-bak=gu-volume",
  f: "f-ku=ku-umum,ku-gcs f-antro=an-bbtb f-ttv=TTV f-mata=mt-konj,kp-mulut f-jvp=lh-jvp f-dada=pr-inspeksi f-paru=pr-auskultasi f-jantung=jt-auskultasi f-abd=ab-hepar f-eks=ek-edema,ek-akral f-neuro=nr-gcs",
  p: "faal=ginjal,hati,albumin trop=troponin,ckmb bnp=ntprobnp ctkepala=ct-kepala",
  t: "o2=o2-nrm posisi=ps-semifowler ivline=cr-rl kateter=kt-urin furo=furosemid ntg=ntg morfin=morfin rujuk=@sp-kardio! guyur=cr-nacl diltiazem=diltiazem bisoprolol=bisoprolol spiro=spironolakton hct=hct aminofilin=aminofilin torniket=nf-torniket ceftri=seftriakson cvc=iv-cvc intubasi=jn-intubasi rujukdini=-",
  xt: { "iv-perifer": { nilai: "benar", alasan: "Pasang IV line (slide)." }, "o2-sm": { nilai: "netral", alasan: "Slide hanya menulis oksigen; dengan SpO2 86% dan distres napas NRM lebih tepat." } },
  e: "e1=gh-diet-gizi e2=bahaya-stroke e3=cegah-kambuh,obat-jangan-henti e4=cegah-konferensi e5=m-diuretik-henti e6=m-minum-banyak e7=m-makan-asin",
  lapor: ["⚠ Oksigen: slide tidak menyebut alat; NRM dipakai sebagai jawaban benar (sungkup sederhana netral).", "Rujuk untuk angiografi menjadi konsul kardiologi cito; aturan \"stabilkan dulu sebelum rujuk\" dan opsi \"rujuk sebelum stabilisasi\" tidak terbawa (konsul tidak punya aturan waktu)."],
  dx: {
    final: "gja",
    penyerta: [["stemi", "Etiologi (ADHF ec ACS): nyeri dada seperti ditindih 2 hari lalu, ST elevasi II, III, aVF, troponin I 2,8."]],
    dd: { 0: "ppok-eksaserbasi", 1: "asma-eksaserbasi", 2: "pneumonia", 3: "aki", 4: "emboli-paru" },
    pg: { 0: "gagal-jantung", 1: "syok-kardiogenik", 2: "ht-emergensi", 4: "tamponade", 6: "stroke-iskemik" },
  },
};
