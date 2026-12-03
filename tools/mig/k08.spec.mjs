export default {
  a: "a-anc=og-anc a-ttd=ob-rutin,ob-kepatuhan a-bb=um-bb a-makan=kb-makan a-gejala=um-lemas,kv-berdebar a-infeksi=um-demam a-pe=nr-sakitkepala a-hiperemesis=gi-muntah a-darah=og-perdarahan a-rpd=rpd-rawat,rpk-serupa a-haid=og-haid,og-paritas a-kb=og-kb a-sosial=so-pekerjaan,so-biaya,kb-rokok a-cacing=so-lingkungan",
  f: "f-ttv=TTV,ku-umum f-antro=an-bbtb f-mata=mt-konj,mt-sklera f-hellp=ab-hepar,ek-edema f-tfu=ob-tfu,ob-djj f-leopold=ob-leopold f-inspekulo=gn-inspekulo f-kuku=ek-akral f-jantung=jt-auskultasi",
  p: "adt=apusan fe=besi urin=urinalisis hemostasis=hemostasis,hati swab=swab-pcr abo=goldar hiv=hiv,sifilis,hbsag hbelek=elektroforesis-hb usg=usg-obs",
  t: "besi=sf folat=asamfolat vitc=vitc rujuk=@sp-og! ivline=cr-nacl djj=mon-ttv transpusk=cr-wb besiiv=besi-iv sf=ttd:salah b12=vitb12 teh=- hati=- o2=o2-nk induksi=pr-terminasi besidulu=- kb=pr-akdr antibiotik=amoksisilin",
  xt: { "iv-perifer": { nilai: "benar", alasan: "Pasang IV line sebelum rujuk (slide)." } },
  e: "e1=obat-besi,obat-efek-samping e2=gh-besi e3=rawat-anc e4=rawat-kb e5=m-besi-bahaya e6=- e7=m-pantang-protein e8=b-tirah-total",
  lapor: ["Rujuk ke RS untuk transfusi PRC menjadi konsul SpOG (puskesmas).", "Tablet tambah darah 1 tablet/hari (dosis pencegahan) dinilai salah; besi terapi memakai sulfas ferosus dengan dosis slide.", "Opsi lama dibuang: besi bersama teh, jamu penambah darah (diwakili edukasi), besi lalu kontrol 1 bulan tanpa rujuk; edukasi \"BAB hitam berarti perdarahan\" digabung ke butir mitos tablet besi."],
  dx: {
    final: "anemia-defisiensi-besi",
    penyerta: [["hamil-normal", "G1P0A0 hamil 30 minggu, janin presentasi kepala tunggal hidup (JPKTH)."]],
    dd: { 0: "preeklamsia-berat", 1: "hipoglikemia", 3: "anemia-penyakit-kronik", 4: "talasemia", 5: "leukemia-akut" },
    pg: { 0: "anemia-megaloblastik", 3: "gagal-jantung", 4: "hiperemesis" },
    klasx: [{ tanya: "Derajat anemia pada kehamilan (WHO)?", opsi: [{ teks: "Ringan (Hb 10–10,9)", alasan: "Hb 6,8 g/dL." }, { teks: "Sedang (Hb 7–9,9)", alasan: "Hb 6,8 g/dL, di bawah 7." }, { teks: "Berat (Hb < 7)", benar: true }] }],
  },
  lapor2: [],
};
