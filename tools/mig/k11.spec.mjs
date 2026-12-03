export default {
  a: "a-nyeri=nr-sakitkepala a-penyerta=mt-buram,gi-ulu,gi-mual a-anc=og-anc,og-haid a-rpd=rpd-ht a-rpk=rpk-serupa,so-pekerjaan,so-biaya a-gerak=og-gerakjanin",
  f: "f-ttv=TTV,ku-umum f-generalis=an-bbtb,nr-refleks f-paru=pr-auskultasi f-eks=ek-edema f-obstetri=ob-leopold,ob-tfu f-funduskopi=mt-funduskopi",
  p: "urin=dipstik dpl=dpl,apusan faal=ginjal,hati,ldh ctg=ctg,usg-obs ctkepala=ct-kepala",
  t: "ivline=iv-perifer syarat=ev-syarat-mg kateter=kt-urin mgso4=mgso4 rumatan=mgso4-rumatan nife=nifedipin pantau=mon-ttv rujuk=@sp-og! captopril=kaptopril guyur=cr-rl diazepam=diazepam metildopa=metildopa furosemid=furosemid tirah=nf-tirah:salah terminasi=oksitosin rujukdini=- o2=o2-nk parasetamol=parasetamol intubasi=jn-intubasi cagluk=ca-glukonas",
  e: "e1=peny-diagnosis,bahaya-hamil e2=rawat-anc,cegah-keluarga e3=rujuk-perlu,rujuk-bpjs e4=m-sembuh-sendiri e5=m-panas-suntik e6=m-pantang-total e7=m-gaib",
  lapor: ["MgSO4 rumatan menjadi item katalog tersendiri (mgso4-rumatan) agar dosis awal dan rumatan dinilai terpisah.", "Rujuk ke RS dengan SpOG menjadi konsul SpOG cito; aturan waktu dan opsi \"langsung rujuk tanpa MgSO4\" tidak terbawa."],
  dx: {
    final: "preeklamsia-berat",
    penyerta: [["hamil-normal", "G1 hamil 33 minggu, janin tunggal hidup presentasi kepala."]],
    dd: { 0: "ht-gestasional", 1: "hipertensi" },
    pg: { 0: "tth", 1: "migrain", 4: "hellp", 5: "solusio", 6: "stroke-hemoragik" },
  },
};
