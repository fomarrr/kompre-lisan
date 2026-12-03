export default {
  a: "a-onset=nr-sakitkepala,ps-tidur,ps-halusinasi,nr-kejang a-hivtb=rs-batuk,um-bb,um-keringat,gi-diare a-rpd=rpd-tb,rpk-serupa a-sosial=so-pekerjaan,kb-narkoba,kb-seks a-zat=kb-alkohol",
  f: "f-gcs=ku-gcs f-airway=ku-airway f-ttv=TTV f-mata=mt-pupil,mt-konj,nr-rangsang f-generalis=jt-auskultasi,pr-auskultasi,ab-palpasi,kp-mulut f-psikiatri=nr-gcs f-neuro=nr-kranial,nr-motorik,nr-refleks,nr-patologis",
  p: "lab=dpl,led,gds,elektrolit hiv=hiv,cd4 paru=cxr,tcm ct=ct-kepala-kontras lp=lcs toxo=toxo-igg crag=crag",
  t: "airway=ps-miringkiri o2=o2-nk ivline=cr-nacl para=parasetamol pirimetamin=pirimetamin klinda=klindamisin leukovorin=leukovorin deksa=deksametason rawat=@sp-pd! arv=arv-tle haloperidol=haloperidol d5=cr-d5 ampho=amfoterisin acyclovir=asiklovir ceftri=seftriakson rujukjiwa=@sp-jiwa kotri=kotrimoksazol intubasi=jn-intubasi ikat=nf-restrain pulang=-",
  xt: { "jn-suction": { nilai: "benar", alasan: "Ada suara mengorok dan lendir di mulut: suction untuk membebaskan jalan napas (slide).", respons: "Lendir disedot, suara mengorok berkurang." }, "jn-manuver": { nilai: "benar", alasan: "Head tilt–chin lift pada pasien GCS 8 dengan suara mengorok (slide).", respons: "Jalan napas lebih bebas." } },
  xk: { "sp-saraf": { nilai: "benar", urgensi: "cito", alasan: "Lesi intrakranial dengan penurunan kesadaran: konsultasi neurologi (slide)." } },
  dosis: { pirimetamin: "3 x 25 mg" },
  e: "e1=peny-diagnosis,peny-rawat e2=obat-rutin,obat-jangan-henti e3=cegah-rahasia,cegah-pasangan,cegah-kondom e4=m-gaib e5=m-hiv-sembuh e6=m-tular-sentuh",
  lapor: ["Dosis pirimetamin dinilai \"3 x 25 mg\" (BB 60 kg, > 50 kg); loading 200 mg tetap di alasan.", "Rawat inap dinilai lewat disposisi; konsultasi PD dan saraf lewat konsul. Rawat jalan dengan obat oral diwakili disposisi."],
  dx: {
    final: "ensefalitis-toksoplasma",
    penyerta: [["hiv", "HIV reaktif 3 metode, CD4 45 sel/µL."], ["tb-paru", "Batuk 2 bulan, infiltrat apeks kanan, GeneXpert MTB detected."]],
    dd: { 0: "meningitis-kriptokokus", 1: "tb-meningitis", 2: "ensefalitis", 4: "meningitis" },
    pg: { 0: "psikotik-zat", 1: "limfoma-ssp", 2: "abses-otak", 3: "stroke-iskemik", 4: "pml" },
  },
};
