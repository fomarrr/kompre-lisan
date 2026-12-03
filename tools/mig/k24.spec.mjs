export default {
  a: "a-sample=ku-identitas,ob-alergi,ob-keluhan a-kejang=nr-kejang a-demam=um-demam,gi-muntah,nr-lemahsisi a-fokus=th-telinga,rs-batuk,gi-diare,th-tenggorok a-riwayat=og-kelahiran,im-dasar a-trauma=nr-trauma",
  f: "f-pat=ku-pat f-airway=ku-airway f-breathing=ku-breathing f-circulation=ku-circulation f-disability=ku-avpu f-umum=TTV,ku-umum,an-bbtb f-neuro=nr-rangsang,nr-refleks",
  p: "lab=dpl,gds,elektrolit,urinalisis swab=swab-tenggorok lpindikasi=lcs eegindikasi=eeg ct=ct-kepala",
  t: "para=parasetamol posisi=ps-recovery diazrektal=diazepam pantau=mon-ttv diazIV=- fenitoin=fenitoin fenobarbital=fenobarbital aspirin=aspirin kompresalkohol=nf-kompres-alkohol sendok=nf-sendok ceftri=seftriakson ibuprofen=ibuprofen lp=- eeg=- intubasi=jn-intubasi guyur=cr-nacl",
  e: "e1=peny-prognosis e2=rawat-kejang e3=rawat-catat-kejang e4=obat-rektal e5=bahaya-kejang e6=m-kejang-bodoh e7=- e8=b-obat-setahun",
  dosis: { diazepam: "10 mg" },
  xt: { diazepam: { rute: "rektal", dosisDiterima: ["5 mg"], alasan: "Diazepam rektal prn kejang > 5 menit untuk dibawa pulang (slide).", catatanDosis: "Aturan berat badan di slide: diazepam rektal 5 mg bila BB < 12 kg, 10 mg bila BB ≥ 12 kg. Pasien BB 12 kg, jadi 10 mg; 5 mg (resep tube 5 mg di slide) juga diterima." } },
  lapor: ["Diazepam rektal: 10 mg dinilai benar (aturan BB ≥ 12 kg di slide, BB pasien 12 kg); 5 mg (contoh resep tube 5 mg di slide) juga diterima. Debrief menjelaskan aturan BB.", "Opsi lama dibuang: diazepam IV sekarang (bertabrakan dengan diazepam rektal yang benar), pungsi lumbal dan EEG sebagai tindakan (diwakili penunjang), edukasi \"beri kopi\" (tidak ada butir katalog)."],
  dx: {
    final: "kejang-demam",
    pg: { 0: "kejang-demam-kompleks", 1: "status-epileptikus", 2: "meningitis", 3: "ensefalitis", 4: "epilepsi", 6: "hipoglikemia", 7: "hiponatremia", 9: "oma" },
  },
};
