export default {
  a: "a-kronologi=ku-kronologi a-dada=rs-sesak,kv-nyeridada,rs-batukdarah,kv-sinkop a-ample=ob-alergi,ob-rutin,im-tt",
  f: "f-primary=ku-airway,ku-breathing,ku-circulation,ku-gcs f-syok=ek-akral f-dada=pr-inspeksi,pr-perkusi,pr-auskultasi f-tension=lh-jvp,lh-trakea f-dinding=pr-palpasi f-lukadada=sl-luka f-lukalengan=sl-lokalis f-jarak=sl-luka",
  p: "dpl=dpl rontgen=cxr,foto-humerus agd=agd,elektrolit hemostasis=hemostasis ct=ct-toraks",
  t: "o2=o2-nk iv=cr-nacl darah=cr-siapdarah wsd=pr-wsd parasetamol=parasetamol tramadol=tramadol tt=tt htig=hti antibiotik=amoksiklav rawatluka=pr-rawatluka bukti=ev-bukti monitor=mon-ttv rujuktoraks=@sp-btkv! probe=nf-probe jahit=pr-jahit ketorolak=ketorolak morfin=morfin jarum=rs-needle rujuklangsung=- buang=ev-buang-bukti kopi=nf-kopi intubasi=jn-intubasi",
  dosis: { parasetamol: "1 x 1000 mg", tramadol: "50 mg/4 jam", hti: "3000 unit IM", amoksiklav: "3 x 1 g bolus lambat" },
  xt: { amoksiklav: { rute: "IV" } },
  e: "e1=peny-tindakan,peny-consent e2=bahaya-sesak,bahaya-infeksi e3=rujuk-visum e4=m-benda-keluar e5=m-cabut-selang e6=b-amputasi",
  lapor: ["⚠ Slide: imunoglobulin tetanus 3000 unit IM (dosis ATS); HTIG lazimnya 250–500 IU. Kunci mengikuti slide.", "Rujuk bedah toraks dinilai lewat konsul sp-btkv (cito); opsi \"rujuk tanpa WSD\" dibuang, diwakili target WSD ≤ 30 menit.", "Pengecoh lama tidak dibawa: luka tembak tembus dada, luka tembak jarak dekat (deskripsi luka, bukan diagnosis lain)."],
  dx: {
    final: "luka-tembak-dada",
    pg: { 0: "tension-pneumo", 1: "open-pneumo", 2: "hematotoraks-masif", 3: "tamponade", 4: "flail-chest", 5: "fraktur-terbuka", 6: "syok-hipovolemik", 9: "empiema" },
  },
};
