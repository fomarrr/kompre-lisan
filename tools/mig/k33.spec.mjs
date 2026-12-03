export default {
  a: "a-ample=ob-alergi,ob-rutin,ku-kronologi a-paparan=ku-kronologi a-anak=og-kelahiran,tk-motorik,im-dasar a-napas=th-suara,rs-sesak",
  f: "f-airway=ku-airway f-breath=ku-breathing f-circ=ku-circulation f-dis=ku-gcs,mt-pupil f-expo=sl-lokalis f-derajat=lb-derajat f-luas=lb-luas f-berat=lb-luas",
  p: "darah=dpl,elektrolit ekg=ekg,spo2 radio=foto-trauma",
  t: "dinginkan=pr-dinginkan o2=o2-nrm iv=iv-perifer rl=cr-rl morfin=morfin foley=kt-urin ngt=kt-ngt balut=pr-balut-lb hangat=ps-hangat rujuk=@sp-bplastik! es=nf-es pasta=nf-oles-pasta pecah=nf-pecah-bula ssd=silversulfadiazin abprofilaksis=seftriakson intubasi=jn-intubasi eskarotomi=pr-eskarotomi d5=cr-d5 rujukdulu=- ibuprofen=ibuprofen",
  dosis: { "cr-rl": "3–4 ml/kgBB/% luas luka bakar", morfin: "0,05–0,1 mg/kg" },
  xt: { "iv-kedua": { nilai: "benar", alasan: "Dua jalur IV besar di kulit sehat (slide).", respons: "Jalur IV kedua terpasang." }, morfin: { rute: "IV" } },
  e: "e1=rawat-luka-bakar e2=rawat-luka,bahaya-infeksi,kontrol-rutin e3=gh-diet-gizi,gh-latih-gerak e4=m-oles-bahan e5=m-pecah-lepuh e6=b-tidak-mandi",
  lapor: ["Rujuk ke unit luka bakar dinilai lewat konsul sp-bplastik (cito); opsi \"rujuk tanpa infus\" dibuang, diwakili target RL ≤ 30 menit.", "Pengecoh derajat/luas lama dipindah ke klasifikasi kedalaman dan luas."],
  dx: {
    final: "luka-bakar",
    pg: { 4: "luka-bakar-kimia", 5: "ssss", 6: "trauma-inhalasi", 7: "keracunan-co", 8: "syok-hipovolemik", 10: "kekerasan-anak" },
    klasx: [
      { tanya: "Kedalaman luka bakar?", opsi: [
        { teks: "Derajat I", benar: false, alasan: "Ada bula; derajat I hanya eritema tanpa bula." },
        { teks: "Derajat IIa (superfisial)", benar: true, alasan: "Merah muda, bula, dasar basah, sangat nyeri, pucat bila ditekan." },
        { teks: "Derajat IIb (dalam)", benar: false, alasan: "IIb lebih pucat/berbintik, nyeri berkurang, CRT melambat." },
        { teks: "Derajat III", benar: false, alasan: "Derajat III kering, putih/kecokelatan seperti kulit, tidak nyeri." },
      ] },
      { tanya: "Luas luka bakar (TBSA)?", opsi: [
        { teks: "18%", benar: true, alasan: "Lengan kanan 9% + separuh badan depan 9% (rule of nines)." },
        { teks: "27%", benar: false, alasan: "Badan depan dihitung penuh 18%, padahal hanya separuh yang terbakar." },
        { teks: "9%", benar: false, alasan: "Hanya menghitung lengan kanan." },
      ] },
    ],
  },
};
