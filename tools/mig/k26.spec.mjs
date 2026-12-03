export default {
  a: "a-paparan=ai-pemicu,ai-gatal,ai-bengkak a-serangga=ai-pemicu a-organ=rs-sesak,kv-sinkop,gi-muntah a-demam=um-demam a-bak=gu-busa a-alergi=ai-atopi,rpd-asma a-imun=im-dasar a-obat=ob-keluhan,rpk-atopi a-sekolah=tk-sekolah",
  f: "f-pat=ku-pat f-a=ku-airway f-b=ku-breathing f-c=ku-circulation f-bb=an-bbtb f-kulit=kl-lesi f-abd=ab-palpasi f-edema=ek-edema",
  p: "spt=skin-prick ige=ige dpl=dpl triptase=triptase urin=urinalisis",
  t: "stop=nf-alergen posisi=ps-tungkai epi=epinefrin o2=o2-sm cairan=cr-nacl difen=difenhidramin mp=metilprednisolon duduk=ps-tegak steroidsaja=- amox=amoksisilin salbu=salbutamol-neb dopamin=dopamin ranitidin=ranitidin monitor=mon-ttv autoinj=ev-rencana-alergi loratadin=loratadin muntah=nf-muntah intubasi=jn-intubasi rujukdulu=-",
  dosis: { epinefrin: "0,3 mg (0,3 mL sediaan 1:1000)", "cr-nacl": "20 mL/kg dalam 1 jam", difenhidramin: "1–2 mg/kg", metilprednisolon: "1–2 mg/kg" },
  xt: { epinefrin: { rute: "IM", dosisDiterima: ["0,01 mg/kg"], dosisDiluarSlide: "ditulis eksplisit atas permintaan pemilik; slide: 0,01 mg/kg/kali, maks 0,3 mg (1 ampul = 1 mL)", catatanDosis: "Slide: epinefrin 1:1000 0,01 mg/kg/kali, maks 0,3 mg, IM paha anterolateral, boleh diulang tiap 10–15 menit (maks 2–3x). Kunci ditulis 0,3 mg (0,3 mL sediaan 1:1000); 0,01 mg/kg juga diterima." }, difenhidramin: { rute: "IM" }, metilprednisolon: { rute: "IV" } },
  e: "e1=peny-diagnosis,peny-komplikasi e2=gh-pencetus e3=rawat-dampingi e4=bahaya-anafilaksis e5=m-alergi-hilang e6=m-oles-bahan e7=m-antihistamin-cukup",
  lapor: ["⚠ Epinefrin ditulis \"0,3 mg (0,3 mL sediaan 1:1000)\" atas permintaan pemilik (di luar teks slide); hitungan 0,01 mg/kg x 25 kg = 0,25 mg. 0,01 mg/kg juga diterima.", "Opsi lama dibuang: kortikosteroid tanpa epinefrin (pengecoh epinefrin yang sama) dan rujuk sebelum epinefrin (konsul tidak bisa membawa aturan waktu); keduanya tercakup oleh target waktu epinefrin ≤ 5 menit.", "Chip anak epinefrin/difenhidramin/metilprednisolon/NaCl diseragamkan dengan teks slide (0,01 mg/kg; 1–2 mg/kg; 20 mL/kg dalam 1 jam)."],
  dx: {
    final: "anafilaksis",
    dd: { 0: "urtikaria", 1: "asma-eksaserbasi" },
    pg: { 0: "anafilaksis-ringan", 2: "angioedema-herediter", 3: "sinkop-vasovagal", 4: "syok-septik", 5: "keracunan-makanan", 6: "sindrom-nefrotik" },
  },
};
