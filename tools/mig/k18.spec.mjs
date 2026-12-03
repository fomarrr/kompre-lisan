export default {
  a: "a-nyeri=ku-lokasi,ku-penjalaran,ku-pemberat a-penyerta=um-demam,gi-mual,gi-muntah,um-nafsu,gi-bab a-gine=og-haid,og-kb,gu-keputihan a-rpd=rpd-operasi,rpk-serupa,kb-makan a-sosial=so-pekerjaan,so-biaya,ps-harapan a-ample=ob-alergi,ob-keluhan",
  f: "f-abcd=ku-airway,ku-breathing,ku-circulation f-ttv=TTV f-generalis=ku-umum f-inspeksi=ab-inspeksi f-palpasi=ab-palpasi f-manuver=ab-mcburney f-auskultasi=ab-perkusi,ab-auskultasi f-vt=gn-bimanual",
  p: "dpl=dpl,hitjenis,led usg=usg-abd urin=urinalisis ct=ct-abd",
  t: "ivline=cr-rl puasa=nf-puasa ceftri=seftriakson tramadol=tramadol para=parasetamol ondan=ondansetron rujuk=@sp-bedah! pencahar=bisakodil kompres=pr-kompres ketorolak=ketorolak morfin=morfin metro=metronidazol observasi=- pulangAnalgetik=- ngt=kt-ngt kateter=kt-urin o2=o2-nk guyur=-",
  xt: { "iv-perifer": { nilai: "benar", alasan: "Pasang IV line (slide)." } },
  e: "e1=rujuk-jenjang e2=peny-gawat,peny-bahasa e3=peny-komplikasi e4=rujuk-jangan-pulang,peny-penolakan e5=m-makanan-penyebab e6=m-antibiotik-cukup e7=b-tirah-total",
  ubah(p) {
    for (const s of p.status) for (const tr of s.transisi || []) if ((tr.tanpa || []).includes("@sp-bedah")) tr.tanpa = ["seftriakson"];
  },
  lapor: ["⚠ Status: \"perforasi bila 180 menit tanpa rujuk\" diganti \"tanpa seftriakson\" karena rujukan menjadi konsul bedah cito (konsul tidak bisa menjadi syarat status).", "Opsi lama dibuang: observasi 24 jam sebelum rujuk, pulang dengan analgetik oral (diwakili disposisi), RL 2 L diguyur (bertabrakan dengan IV line RL)."],
  dx: {
    final: "apendisitis",
    dd: { 0: "kehamilan-ektopik", 1: "pid" },
    pg: { 0: "apendisitis-perforasi", 2: "peritonitis", 3: "isk", 4: "torsio-ovarium", 5: "gea", 6: "urolitiasis" },
  },
};
