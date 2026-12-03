export default {
  a: "a-onset=ku-onset,og-perdarahan a-jaringan=og-jaringan a-nyeri=gi-nyeriperut a-penyerta=um-demam,ms-trauma a-hpht=og-haid,og-hamil a-abortus=og-paritas,ob-jamu a-risiko=kb-rokok a-keputihan=gu-keputihan",
  f: "f-abcde=ku-airway,ku-breathing,ku-circulation f-ttv=TTV f-mata=mt-konj,mt-sklera f-umum=ku-umum f-syok=ek-akral f-tfu=ob-tfu f-leopold=ob-leopold,ob-djj f-inspeksi=gn-eksterna f-vt=gn-inspekulo,ob-vt f-abd=ab-palpasi",
  p: "dpl=dpl,goldar usg=usg-obs kultur=kulturdarah,hemostasis ct=ct-abd",
  t: "ivline=iv-perifer ampi=ampisilin genta=gentamisin metro=metronidazol ttv=mon-ttv rujuk=@sp-og! kiri=ps-hangat kuret=pr-kuret progesteron=progesteron tirahbaring=nf-tirah ergometrin=metilergometrin oksi=oksitosin cipro=siprofloksasin guyur=cr-rl transfusi=cr-prc kateter=kt-urin o2=o2-nk rujukdini=-",
  e: "e1=peny-diagnosis,rujuk-perlu,peny-tindakan e2=bahaya-perdarahan,bahaya-infeksi e3=peny-emosional,rawat-kb e4=m-makanan-penyebab e5=m-tanpa-tindakan e6=m-tidak-boleh-hamil",
  lapor: ["Rujuk untuk evakuasi sisa konsepsi menjadi konsul SpOG cito; aturan waktu rujuk setelah IV line dan antibiotik, serta opsi \"langsung rujuk tanpa IV line\", tidak terbawa.", "Kristaloid 2 L dalam 1 jam dipetakan ke Ringer laktat (netral)."],
  dx: {
    final: "abortus-inkomplit",
    dd: { 0: "abortus-komplit", 1: "mola", 2: "kehamilan-ektopik" },
    pg: { 0: "abortus-iminens", 1: "abortus-insipiens", 2: "missed-abortion", 3: "syok-hipovolemik", 5: "plasenta-previa" },
  },
};
