# Laporan katalog Mode Pasien

Katalog dibangun dengan `node tools/katalog/bangun.mjs`; ringkasan obat dan penunjang di `docs/katalog-obat.md` dan `docs/katalog-penunjang.md`. Laporan ini ditulis ulang oleh `node tools/mig/laporan.mjs`. **⚠ = keputusan yang perlu dicek pemilik.**

## Jumlah item

| Katalog | Item | Ditambah saat migrasi |
|---|---|---|
| anamnesis | 187 | 15 |
| pf | 111 | 19 |
| penunjang | 154 | 49 |
| tindakan: stabilisasi | 54 | 9 |
| tindakan: obat | 274 | 45 |
| tindakan: prosedur | 116 | 86 |
| konsul | 31 | 0 |
| diagnosis | 405 | 54 |
| disposisi | 6 | – |
| edukasi | 194 | 0 |

Semua 33 kasus memakai format katalog (`format: 2`); dukungan format lama sudah dihapus dari aplikasi, validator, dan tools.

## Mekanisme yang ditambahkan

- `dosisDiterima`: dosis lain yang juga dinilai benar (k24 diazepam 5 mg; k26 epinefrin 0,01 mg/kg).
- `catatanDosis`: aturan dosis yang dijelaskan di debrief (k24 aturan BB; k26 dosis maksimal).
- `dosisDiluarSlide`: dosis kunci yang sengaja ditulis tidak persis teks slide, dengan alasan; validator memberi peringatan, bukan error (k26).
- Konsul `urgensi` `cito`/`elektif` menggantikan field `cito`; konsul benar dengan urgensi salah bernilai setengah dan tampil di debrief.
- Alasan disposisi ICU/operasi spesifik kasus (`tools/mig/disposisi.json`); kasus rawat jalan memakai teks pendek yang sama.

## ⚠ Keputusan umum

- ⚠ Daftar obat, penunjang, dan diagnosis disusun AI dari Fornas dan SKDI tanpa verifikasi per item. Dosis di chip katalog bukan kunci; kunci tetap dosis di data kasus yang dicek ke `data/cases`.
- ⚠ Chip katalog dinilai dengan mencocokkan tulisan. Chip yang artinya sama dengan dosis kasus tetapi beda tulisan akan dinilai salah, jadi beberapa chip katalog diseragamkan dengan tulisan slide (parasetamol, diazepam, epinefrin, difenhidramin, metilprednisolon, NaCl, morfin anak; asetazolamid).
- ⚠ Rujukan dinilai lewat konsul (spesialis tujuan + urgensi). Aturan urutan (mis. rujuk setelah stabilisasi) tidak bisa dibawa konsul, jadi opsi lama "rujuk sebelum X" dibuang dan diwakili target waktu tindakan X.
- ⚠ Obat benar yang dosisnya tidak tertulis di slide tidak dinilai dosisnya (peringatan validator "obat benar tanpa dosis benar").
- ⚠ Beberapa nilai normal pengisi ditambahkan agar grup konsistensi lengkap (GDS, DPL); dicatat per kasus.
- ⚠ Hasil default katalog bersifat normal; kasus wajib meng-override item yang relevan.
- ⚠ Data pasien dimuat dengan `fetch`, jadi Mode Pasien hanya jalan lewat http(s). Riwayat pasien hanya di perangkat ini.

### Urgensi konsul

- Konsul benar kini punya urgensi cito/elektif. Cito: k06, k07, k09, k11, k18, k32, k33 (dari opsi lama), ditambah k08 (Hb < 7, rujuk setelah transfusi), k25 (TB milier dengan gizi buruk), k27 (PD dan saraf: penurunan kesadaran), k28 (slide: gawat darurat, iridotomi). Elektif: k12, k13, k15, k19, k20, k30, k31.
- ⚠ k08, k25, k27 diubah ke cito atas pertimbangan klinis; slide tidak menulis kata cito/segera.

### Disposisi

- Alasan disposisi ICU dan operasi ditulis per kasus (tools/mig/disposisi.json); kasus rawat jalan tanpa kegawatan memakai teks pendek yang sama.

## Item katalog yang ditambahkan saat migrasi

**Anamnesis** (15): Identitas (`ku-identitas`), Kronologi kejadian (`ku-kronologi`), Riwayat kekerasan (`ku-kekerasan`), Rasa aman (`ku-aman`), Aktivitas harian (`um-adl`), Pencetus (`mt-pencetus`), Bercak mulut (`th-sariawan`), Nyeri wajah/sinus (`th-sinus`), Skor gejala hidung (`th-skor`), Skor IPSS (`gu-ipss`), Kekhawatiran (`ps-harapan`), Keluar jaringan (`og-jaringan`), Riwayat MPASI (`tk-mpasi`), Penyakit mata keluarga (`rpk-mata`), Kebiasaan higiene (`kb-higiene`)

**Pemeriksaan fisik** (19): Pediatric Assessment Triangle (`ku-pat`), Z-skor (kurva WHO) (`an-zskor`), Waterlow (% BB ideal) (`an-waterlow`), TIO (`mt-tio`), Lapang pandang (`mt-lapang`), Kornea dan BMD (`mt-kornea`), Nyeri tekan sinus (`th-sinus`), Rinoskopi posterior (`th-rinoposterior`), Skor TNSS dan ESS (`th-tnss`), Bruit karotis (`lh-bruit`), Inspeksi anus (`ab-anus`), Gait dan postur (`ek-gait`), Parut BCG (`kl-bcg`), Tanda Cushing (`en-cushing`), Look (`sl-look`), Feel (`sl-feel`), Move (`sl-move`), Derajat luka bakar (`lb-derajat`), Luas luka bakar (`lb-luas`)

**Penunjang** (49): LDH (`ldh`), Lipoprotein(a) dan Apo B (`lpa`), Hitung CD4 (`cd4`), Viral load HIV (`vl-hiv`), Anti-Toxoplasma IgG/IgM (`toxo-igg`), Antigen kriptokokus (CrAg) serum (`crag`), Uji tuberkulin (Mantoux) (`mantoux`), Sistem skoring TB anak (`skor-tb`), Swab PCR SARS-CoV-2 (`swab-pcr`), Kultur feses (`kultur-feses`), Kultur dan uji kepekaan sekret (telinga/luka) (`kultur-sekret`), Swab dan kultur tenggorok (`swab-tenggorok`), Sediaan basah dan KOH duh vagina (`sediaan-basah`), pH vagina (`ph-vagina`), Whiff test (`whiff`), Kultur jamur (`kultur-jamur`), IgE total serum (`ige`), Triptase serum (`triptase`), IgA VCA dan EA EBV (`ebv`), Skin prick test (`skin-prick`), Peak nasal inspiratory flow (`pnif`), Elektroforesis hemoglobin (`elektroforesis-hb`), Analisis kromosom (kariotip) (`kariotip`), CEA (`cea`), Kortisol urin 24 jam / LDDST (`kortisol-urin`), CRH/HDDST dan pencitraan adrenal-hipofisis (`hddst`), ACTH plasma (`acth`), Foto humerus AP-lateral (`foto-humerus`), Foto servikal, toraks, panggul (serial trauma) (`foto-trauma`), USG Doppler arteri renalis (`usg-renal`), USG karotis (`usg-karotis`), Foto polos orbita (Waters) (`foto-orbita`), CT scan kepala dengan kontras (`ct-kepala-kontras`), CT scan sinus paranasal (`ct-sinus`), CT scan nasofaring dengan kontras (`ct-nasofaring`), CT urografi kontras (`ct-urografi`), CT scan tulang temporal (`ct-temporal`), MRI lumbosakral (`mri-lumbal`), MRI sendi (`mri-sendi`), Anoskopi (`anoskopi`), Slit lamp (konsul mata) (`slit-lamp`), Gonioskopi (konsul mata) (`gonioskopi`), Uji fluoresein (`fluoresein`), Swab dan Gram konjungtiva (`swab-konj`), Schirmer I dan TBUT (`schirmer`), Uji rose bengal (`rose-bengal`), Tes fenilefrin 10% (`fenilefrin-mata`), USG mata (`usg-mata`), OAE (otoacoustic emission) (`oae`)

**Tindakan** (140): Ukur ulang TIO berkala (`mon-tio`), KaEN 3B (`cr-kaen3b`), KaEN 1B (`cr-kaen1b`), Infus albumin (`cr-albumin`), Nutrisi parenteral perifer (`cr-parenteral`), Transfusi whole blood (`cr-wb`), Cross-match dan siapkan darah (`cr-siapdarah`), Baringkan dan hangatkan pasien (`ps-hangat`), Dudukkan atau berdirikan pasien (`ps-tegak`), Piroksikam (`piroksikam`), Pirimetamin (`pirimetamin`), Leukovorin (asam folinat) (`leukovorin`), OAT kategori 2 (dengan streptomisin) (`oat-kat2`), ARV (zidovudin-lamivudin-efavirenz) (`arv-azt`), Amfoterisin B (`amfoterisin`), Itrakonazol (`itrakonazol`), Diltiazem (`diltiazem`), Gemfibrozil (`gemfibrozil`), Probiotik (`probiotik`), Diosmin-hesperidin (`diosmin`), Supositoria antihemoroid (`supp-hemoroid`), Psyllium (ispaghula husk) (`psyllium`), Siproheptadin (perangsang nafsu makan) (`siproheptadin`), Pseudoefedrin (`pseudoefedrin`), Triamsinolon injeksi IM (`triamsinolon-im`), Montelukast (`montelukast`), Ergotamin-kafein (`ergotamin`), Progesteron (penguat kandungan) (`progesteron`), Magnesium sulfat rumatan (preeklamsia) (`mgso4-rumatan`), Vitamin C (`vitc`), Besi intravena (besi dekstran/sukrosa) (`besi-iv`), Glukosa 10% oral/NGT (`glukosa-oral`), ReSoMal (`resomal`), Formula F-75 (`f75`), Formula F-100 (`f100`), Mineral mix (K, Mg, Zn) dalam formula (`mineral-mix`), Susu kental manis sebagai makanan utama (`skm`), Teh manis di botol (`teh-botol`), Klotrimazol vaginal (`klotrimazol-vag`), Klobetasol 0,05% krim (`klobetasol`), Capsaicin krim (`capsaicin`), Lidokain gel/salep topikal (`lidokain-top`), Deksametason 0,1% tetes mata (`deksametason-mata`), Tropikamid 1% tetes mata (`tropikamid`), Latanoprost 0,005% tetes mata (`latanoprost`), Nafazolin tetes mata (`nafazolin`), Ofloksasin 0,3% tetes mata (`ofloksasin-mata`), Kloramfenikol 1% salep mata (`kloramfenikol-salep`), Asiklovir 3% salep mata (`asiklovir-mata`), Flutikason furoat semprot hidung (`flutikason-nasal`), Vaksin BCG (`bcg`), Tamsulosin (`tamsulosin`), Finasterid (`finasterid`), Glukosamin-kondroitin (`glukosamin`), Tampon posterior (Bellocq) (`pr-tampon-post`), Duduk condong ke depan, tekan cuping hidung 10 menit (`pr-epistaksis`), Biopsi jaringan di tempat (`pr-biopsi`), Ligasi pita karet (rubber band ligation) (`pr-rbl`), Dinginkan luka bakar dengan air mengalir suhu ruang 20 menit (`pr-dinginkan`), Tutup luka bakar dengan tulle/kasa lembap atau foam dressing (`pr-balut-lb`), Eskarotomi (`pr-eskarotomi`), Terminasi kehamilan (induksi) (`pr-terminasi`), Pemasangan AKDR (`pr-akdr`), Kuretase/aspirasi vakum manual (AVM) (`pr-kuret`), Imunoterapi alergen subkutan (`pr-imunoterapi`), Injeksi kortikosteroid intraartikular (`pr-injeksi-ia`), Perbaiki postur, hindari mengangkat beban berat (`nf-postur`), Program penurunan berat badan (`nf-turunbb`), Latihan low-impact dan penguatan otot (`nf-latihan`), Alat bantu jalan dan pelindung sendi (`nf-alatbantu`), Pijat/urut keras di area nyeri (`nf-urut`), Rotating tourniquet di keempat tungkai (`nf-torniket`), Bilas vagina dengan antiseptik atau sabun sirih (`nf-douching`), Kepala ditengadahkan dan berbaring telentang (`nf-tengadah`), Kompres alkohol seluruh badan (`nf-kompres-alkohol`), Balur bawang merah dan minyak di dada (`nf-balur`), Rangsang muntah dengan jari (`nf-muntah`), Restrain fisik ketat dan sumpal mulut (`nf-restrain`), Tempatkan pasien di ruang gelap (`nf-ruang-gelap`), Wajibkan APD (kacamata pelindung) saat bekerja (`nf-apd`), Bilas mata dengan air rebusan daun sirih (`nf-sirih-mata`), Potong kuku pendek, hindari menggaruk, pakai pelembap (`nf-kuku`), Kompres hangat segera (`nf-kompres-hangat`), Eksplorasi luka tembak dengan jari atau klem (`nf-probe`), Taburkan bubuk kopi pada luka (`nf-kopi`), Tempel es batu langsung di luka (`nf-es`), Oles pasta gigi, mentega, atau kecap pada luka (`nf-oles-pasta`), Pecahkan dan kupas semua bula (`nf-pecah-bula`), Hentikan steroid oral mendadak (`nf-stop-steroid`), Lanjutkan steroid warung tanpa tapering (`nf-lanjut-steroid`), Masukkan sendok atau jari ke mulut saat kejang (`nf-sendok`), Rendam duduk air hangat (`nf-rendam`), Puasa (persiapan operasi) (`nf-puasa`), Ajarkan teknik memberi minum (posisi tegak, dot di atas lidah) (`nb-teknik`), Dot khusus (Haberman) (`nb-haberman`), Konseling laktasi dan perah ASI (`nb-laktasi`), Tegakkan dan sendawakan setelah minum (`nb-sendawa`), Minum dalam posisi telentang (`nb-telentang`), Madu atau air gula pengganti ASI (`nb-madu`), Hentikan ASI, ganti susu formula (`nb-formula`), Dot biasa dengan lubang diperbesar (`nb-dotbiasa`), Lanjutkan ASI dan makan sedikit tapi sering (`nb-mpasi`), Optimalkan rute oral (`nb-oral`), ASI on demand tiap 2–3 jam (`nb-asi`), MPASI sesuai usia dengan protein hewani (`nb-mpasi-gizi`), Susun jadwal makan dan ASI harian (`nb-jadwal`), Bubur saring encer 2 kali sehari (`nb-bubur-encer`), Hindari dan eliminasi alergen (`nf-alergen`), Ukur ulang TD pada kunjungan berikutnya (`ev-td-ulang`), Hitung skor risiko kardiovaskular (Framingham/SCORE) (`ev-skor-kv`), Pemantauan TD ambulatori 24 jam (ABPM) (`ev-abpm`), Pantau berat badan harian dan kepatuhan obat (`ev-bb`), Jadwalkan pemantauan lab dan kontrol berkala (`ev-pantau-lab`), Konseling pra-tes dan persetujuan tes HIV (`ev-vct`), Tawarkan konseling dan tes untuk pasangan (`ev-tes-pasangan`), Evaluasi nyeri dan fungsi saat kontrol (`ev-nyeri`), Jadwalkan kontrol ANC sesuai usia kehamilan (`ev-anc`), Cek syarat MgSO4 (refleks patela, urin, siapkan Ca glukonas) (`ev-syarat-mg`), Jadwalkan kontrol untuk evaluasi respons terapi (`ev-kontrol`), Tunjuk PMO dan isi kartu pengobatan TB (`ev-pmo`), Skrining kontak serumah (`ev-skrining-kontak`), Pastikan sumber penularan berobat teratur dan bermasker (`ev-sumber-tb`), Rencanakan imunisasi kejar (`ev-imunisasi-kejar`), Isi resume klinis dan formulir rujukan (`ev-resume`), Resepkan epinefrin auto-injector dan rencana aksi alergi (`ev-rencana-alergi`), Koordinasi dengan K3 tempat kerja (ventilasi, APD) (`ev-k3`), Buat surat keterangan sakit (`ev-surat-sakit`), Lengkapi rekam medis dan surat keterangan medis (`ev-skm`), Psikoterapi suportif (`ev-psikoterapi`), Hubungkan ke PPT/unit PPA dan pendampingan korban (`ev-ppt`), Buat visum et repertum atas permintaan pasien (`ev-visum`), Telepon pelaku untuk menjemput pasien (`ev-panggil-pelaku`), Sarankan memaafkan pelaku dan tidak melapor (`ev-damai`), Laporkan pelaku ke polisi tanpa persetujuan pasien (`ev-lapor-tanpa-izin`), Simpan pakaian dan proyektil dalam amplop bersegel (`ev-bukti`), Gunting dan buang pakaian berdarah (`ev-buang-bukti`), Evaluasi dahak sesuai jadwal pengobatan TB (`ev-dahak`), Timbang berat badan berkala (`ev-timbang`), Konseling psikososial pasien dan keluarga (`ev-psikososial`), Nilai ulang derajat dehidrasi berkala (`ev-dehidrasi`)

**Diagnosis** (54): Hipertensi sekunder (`ht-sekunder`), Penyakit jantung hipertensi (`pjh`), Tuberkulosis milier (`tb-milier`), Hematotoraks masif (`hematotoraks-masif`), Open pneumothorax (sucking chest wound) (`open-pneumo`), Flail chest (`flail-chest`), Empiema (`empiema`), Otitis media efusi (`ome`), Mastoiditis akut (`mastoiditis`), Rinitis vasomotor (`rinitis-vasomotor`), Hipertrofi adenoid (`hipertrofi-adenoid`), Glaukoma neovaskular (`glaukoma-neovaskular`), Endoftalmitis (`endoftalmitis`), Konjungtivitis non-infeksi (iritan/toksik) (`konjungtivitis-iritan`), Sindrom mata kering (`dry-eye`), Episkleritis (`episkleritis`), Skleritis (`skleritis`), Konjungtivitis gonore (`konjungtivitis-gonore`), Celah bibir dan langit-langit (`celah-bibir-langit`), Celah bibir saja (labioskisis) (`labioskisis`), Celah langit-langit saja (palatoskisis) (`palatoskisis`), Sekuens Pierre Robin (`pierre-robin`), Penyakit Cushing (adenoma hipofisis) (`penyakit-cushing`), Tumor adrenal (`tumor-adrenal`), Gizi buruk tipe kwashiorkor (`kwashiorkor`), Gizi kurang (`gizi-kurang`), Ensefalitis toksoplasma (`ensefalitis-toksoplasma`), Meningitis kriptokokus (`meningitis-kriptokokus`), Abses otak (`abses-otak`), Limfoma SSP primer (`limfoma-ssp`), Progressive multifocal leukoencephalopathy (`pml`), Gangguan psikotik akibat zat (`psikotik-zat`), Kandidiasis esofagus (`kandidiasis-esofagus`), Liken simpleks kronikus (`liken-simpleks`), Liken planus (`liken-planus`), Luka bakar kimia (`luka-bakar-kimia`), Staphylococcal scalded skin syndrome (`ssss`), Trauma inhalasi (`trauma-inhalasi`), Keracunan CO (`keracunan-co`), Kekerasan pada anak (`kekerasan-anak`), Abortus komplit (`abortus-komplit`), Abortus insipiens (`abortus-insipiens`), Missed abortion (`missed-abortion`), Sindrom HELLP (`hellp`), Anafilaksis tanpa syok (`anafilaksis-ringan`), Angioedema herediter (`angioedema-herediter`), Sinkop vasovagal (`sinkop-vasovagal`), Kekerasan fisik dalam rumah tangga (permintaan visum) (`kdrt-fisik`), Luka tembak dada dengan hematopneumotoraks (`luka-tembak-dada`), Fraktur dasar orbita (blow-out) (`fraktur-blowout`), Hifema traumatik (`hifema`), Fraktur basis kranii (`fraktur-basis-kranii`), Selulitis preseptal (`selulitis-preseptal`), Kekerasan seksual (`kekerasan-seksual`)

## Catatan per kasus

k01 dan k07 dimigrasi lebih dulu dengan skrip sendiri (`tools/mig/k01.mjs`, `k07.mjs`); catatan migrasinya di bawah, keputusan isi klinisnya di arsip `docs/laporan-pasien.md`.

### k07 (nyeri dada, IGD)
- ⚠ Pengecoh lama "tunda reperfusi" dihapus. Ketepatan waktu dinilai lewat `waktu.maksMenit` streptokinase dan target door-to-needle < 30 menit.
- ⚠ Beberapa jawaban anamnesis sedikit diubah kata-katanya agar cocok dengan item katalog (perjalanan keluhan, mual + keringat dingin).
- ⚠ `cr-nacl` (cairan kristaloid bolus) dinilai "salah" karena pasien Killip II dengan ronki.
- ⚠ Override Hb POCT ditambahkan, diambil dari nilai Hb di DPL.

### k01 (DM, poli)
- ⚠ Hasil berikut ditambahkan AI demi konsistensi (tidak ada di slide): GD 2 jam PP 290, urin dipstik, UACR 18, tonometri 16, fungsi tiroid normal.
- ⚠ Item lama "evaluasi HbA1c" dan "tunda OHO" tidak dibawa. Alasannya dicatat di `catatan` kasus.
- ⚠ Obat antihipertensi dinilai netral, karena slide tidak memberi obat HT untuk pasien ini.
- ⚠ Neuropati diabetik tidak dijadikan penyerta wajib, meski sensasi monofilamen sedikit menurun.
- ⚠ Tidak ada konsul yang "benar". Konsul dinilai netral atau salah, sehingga area Konsul tidak muncul di skor.

### k02: Tekanan darah tinggi saat cek kesehatan rutin

- dosis benar ibuprofen: "200–400 mg bila nyeri" → "200–400 mg prn" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg0 Hipertensi grade II, dislipidemia, GDPT, tension type headache, overweight | pg5 Hipertensi, dislipidemia, GDPT, tension type headache kronik, overweight
- GDS 142 mg/dL ditambahkan agar konsisten dengan GDP 125 (tidak ada di slide).

### k03: Mudah lelah dan susah tidur

- dosis benar furosemid: "1 x 40 mg oral" → "1 x 40 mg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg2 Hipertensi resisten tanpa gagal jantung | pg3 Obstructive sleep apnea | pg4 Anemia
- Opsi lama dibuang: "hentikan semua obat 1 minggu" (waktu), "kirim ke IGD untuk furosemid IV", "rujuk ekokardiografi" (diwakili ekokardiografi tidak tersedia).

### k04: Nyeri menelan sejak 1 bulan

- dosis benar flukonazol: "1 x 50 mg/hari, 1–2 minggu" → "1 x 50 mg/hari" (mengikuti teks jawaban)
- dosis benar arv-azt: "AZT 2 x 300 mg + 3TC 2 x 150 mg + EFV 1 x 600 mg" → "AZT+3TC+EFV" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd0 Gangguan sistem imun | dd1 IBD | dd2 Keganasan | pg1 HIV stadium klinis 2 | pg3 Herpes esofagitis | pg4 Akalasia | pg6 Pneumocystis pneumonia
- ⚠ ARV benar mengikuti slide (AZT + 3TC + EFV); TLE dinilai netral.
- Opsi lama dibuang: tunda ARV sampai CD4 < 50, ARV dulu baru OAT (diwakili aturan waktu ARV setelah OAT dan kotrimoksazol), tes HIV tanpa persetujuan, herbal pengganti ARV (diwakili edukasi), rujuk ke RS pusat.

### k05: Nyeri lutut kanan sejak 5 bulan

- dosis benar capsaicin: "Krim 0,1% 3x/hari" → "0,1% 3x/hari" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg0 Osteoarthritis genu sinistra | pg1 Osteoarthritis genu bilateral | pg3 Pseudogout | pg4 Bursitis prepatela | pg5 Ruptur meniskus | pg6 Artritis reaktif | pg7 Efusi sendi lutut
- Opsi lama dibuang: cek SGOT/SGPT tiap minggu karena parasetamol.

### k06: Sesak napas mendadak sejak 2 hari

- dosis benar ntg: "10–20 /menit (dititrasi, slide: mg)" → "10–20 mg/menit" (mengikuti teks jawaban)
- dosis benar morfin: "2–4 mg IV" → "2–4 mg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg3 ADHF ec infeksi | pg5 Sindrom obesitas hipoventilasi
- ⚠ Oksigen: slide tidak menyebut alat; NRM dipakai sebagai jawaban benar (sungkup sederhana netral).
- Rujuk untuk angiografi menjadi konsul kardiologi cito; aturan "stabilkan dulu sebelum rujuk" dan opsi "rujuk sebelum stabilisasi" tidak terbawa (konsul tidak punya aturan waktu).

### k08: Lemas dan pusing berkunang-kunang

- dosis benar asamfolat: "250 mcg/hari" → "250 mcg" (mengikuti teks jawaban)
- dosis benar vitc: "60 mg bersama besi" → "60 mg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd2 Infeksi menular seksual | pg1 Anemia fisiologis kehamilan | pg2 Anemia defisiensi besi ringan
- Rujuk ke RS untuk transfusi PRC menjadi konsul SpOG (puskesmas).
- Tablet tambah darah 1 tablet/hari (dosis pencegahan) dinilai salah; besi terapi memakai sulfas ferosus dengan dosis slide.
- Opsi lama dibuang: besi bersama teh, jamu penambah darah (diwakili edukasi), besi lalu kontrol 1 bulan tanpa rujuk; edukasi "BAB hitam berarti perdarahan" digabung ke butir mitos tablet besi.

### k09: Perdarahan banyak dari jalan lahir saat hamil muda

- dosis benar ampisilin: "2 g IV, lalu 1 g tiap 6 jam" → "2 g IV" (mengikuti teks jawaban)
- dosis benar gentamisin: "5 mg/kgBB IV tiap 24 jam" → "5 mg/kg IV" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg4 Perforasi uterus | pg6 Polip serviks
- Rujuk untuk evakuasi sisa konsepsi menjadi konsul SpOG cito; aturan waktu rujuk setelah IV line dan antibiotik, serta opsi "langsung rujuk tanpa IV line", tidak terbawa.
- Kristaloid 2 L dalam 1 jam dipetakan ke Ringer laktat (netral).

### k10: Keputihan gatal

- dosis benar ttd: "Besi 60 mg + folat 400 mcg, 1x/hari" → "60 mg elemental" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg1 Keputihan fisiologis kehamilan | pg4 Kandidosis vulvovaginal rekuren | pg5 Korioamnionitis
- DPL: slide hanya menulis Hb 11,6; Ht, leukosit, trombosit diisi nilai normal.
- Opsi lama dibuang: antijamur rutin untuk suami tanpa keluhan, tunda TT sampai setelah melahirkan.

### k11: Sakit kepala

- dosis benar mgso4: "4 g (10 mL MgSO4 40%) + 10 mL akuades IV pelan 20 menit" → "4 g (10 mL MgSO4 40%)" (mengikuti teks jawaban)
- dosis benar mgso4-rumatan: "6 g (15 mL) dalam 500 mL RL, 28 tpm 6 jam" → "6 g (15 mL) dalam 500 mL RL" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd2 Hipertensi kronik superimposed preeklampsia | pg2 Kardiomiopati peripartum | pg3 Sindrom nefrotik pada kehamilan
- MgSO4 rumatan menjadi item katalog tersendiri (mgso4-rumatan) agar dosis awal dan rumatan dinilai terpisah.
- Rujuk ke RS dengan SpOG menjadi konsul SpOG cito; aturan waktu dan opsi "langsung rujuk tanpa MgSO4" tidak terbawa.

### k12: Bersin-bersin dan hidung mampet sejak 1 tahun

- dosis benar mometason-nasal: "1 x 2 puff tiap lubang" → "1 x 2 puff" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg1 Common cold | pg2 Polip nasi | pg3 Deviasi septum | pg4 Benda asing hidung | pg5 Rhinosinusitis bakterial akut | pg9 Rhinitis medikamentosa
- DPL: slide hanya menulis leukosit dan eosinofil (dipindah ke hitung jenis); Hb, Ht, trombosit diisi nilai normal anak.
- Opsi lama dibuang: adenoidektomi tanpa terapi medis (bertabrakan dengan konsul THT), pantang susu-telur-ikan (diwakili edukasi).

### k13: Demam tinggi dan nyeri kedua telinga sejak 2 hari

- dosis benar ampisilin: "50–100 mg/kgBB/hari dibagi 4 dosis, 7 hari" → "4 x 50–100 mg/kgBB" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd1 Furunkel liang telinga | dd2 Miringitis bulosa | pg0 OMA bilateral | pg1 OMA stadium perforasi | pg4 Herpes zoster otikus
- Opsi lama dibuang: adenotonsilektomi segera (bertabrakan dengan konsul THT), tetes minyak kelapa dan cotton bud (diwakili edukasi jangan memasukkan benda ke telinga).

### k14: Hidung tersumbat tiap pagi selama 1 tahun

- dosis benar flutikason-nasal: "Anak 1 x 1 puff tiap lubang" → "1 x 1 puff" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd1 Rinitis medikamentosa | dd3 Rinitis simpleks | dd4 Deviasi septum | pg1 Polip nasi | pg2 Rinitis alergi intermiten
- Opsi lama dibuang: pantang telur-susu-ikan-ayam (diwakili edukasi), cuci hidung dengan air keran.
- Imunoterapi sublingual dipetakan ke imunoterapi alergen (katalog hanya subkutan).

### k15: Mimisan hidung kanan sejak 2 jam

- diagnosis lama tidak dibawa: dd0 Polip nasal | pg0 Angiofibroma nasofaring juvenil | pg2 Epistaksis ec hipertensi | pg4 KNF dengan metastasis jauh | pg5 Anemia akibat perdarahan
- Opsi lama dibuang: eksisi KGB leher (bertabrakan dengan biopsi di puskesmas), observasi benjolan 3 bulan, edukasi "benjolan dikempiskan dengan pijat atau tusuk jarum" (tidak ada butir katalog).

### k16: Batuk selama 1 bulan

- dosis benar oat-kdt: "4KDT 3 tablet/hari (BB 48 kg), intensif 56 hari" → "38–54 kg 3" (mengikuti teks jawaban)
- dosis oat-kdt tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca
- diagnosis lama tidak dibawa: dd1 Bronkitis kronis | pg3 TB paru terkonfirmasi klinis
- ⚠ Dosis OAT (slide: "38–54 kg 3") tidak dinilai karena teks slide tidak cocok dengan chip "3 tablet (BB 38–54 kg)".
- Opsi lama dibuang: rawat isolasi di RS (diwakili disposisi), pantang ikan-telur-ayam (diwakili edukasi).

### k17: BAB perih

- dosis benar diosmin: "500 mg 2x/hari, 8 minggu" → "500 mg 2x/hari" (mengikuti teks jawaban)
- dosis benar supp-hemoroid: "Supositoria 2 g per rektal" → "2 g" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd1 Divertikulosis berdarah | dd2 Angiodisplasia | dd3 Kolitis infeksius | dd4 Penyakit Crohn | pg1 Hemoroid eksterna | pg2 Hemoroid eksterna trombosis | pg3 Prolaps rekti
- Hemoroidektomi menjadi konsul bedah (netral); rujuk kolonoskopi menjadi konsul gastroenterologi (netral). Opsi lama dibuang: oles daun sirih dan balsem.

### k18: Nyeri perut kanan bawah makin berat

- dosis benar seftriakson: "2 g IV dosis tunggal" → "2 g dosis tunggal" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd2 Kolitis ulseratif | dd3 Divertikulosis | pg1 Abses periapendikular
- ⚠ Status: "perforasi bila 180 menit tanpa rujuk" diganti "tanpa seftriakson" karena rujukan menjadi konsul bedah cito (konsul tidak bisa menjadi syarat status).
- Opsi lama dibuang: observasi 24 jam sebelum rujuk, pulang dengan analgetik oral (diwakili disposisi), RL 2 L diguyur (bertabrakan dengan IV line RL).

### k19: Nyeri pinggang kanan memberat 1 minggu

- dosis benar tamsulosin: "0,4 mg 1x/hari" → "0,2–0,4 mg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd0 Ureterolitiasis | dd1 Vesikolitiasis | dd2 Uretrolitiasis | pg2 Striktur uretra | pg3 Batu staghorn struvit | pg5 CKD stadium 5
- Opsi lama dibuang: CT urografi kontras sekarang (diwakili penunjang tidak tersedia), ESWL sekarang dan pielolitotomi (bertabrakan dengan konsul urologi), pantang susu dan kalsium, minum bir.

### k20: Bibir sumbing

- diagnosis lama tidak dibawa: pg2 Uvula bifida | pg3 Celah palatum submukosa | pg5 Celah wajah Tessier | pg6 Sindrom Patau
- Opsi lama dibuang: labioplasti segera usia 2 hari dan tunda operasi sampai 2 tahun (jadwal operasi dinilai lewat edukasi "terapi sebelum 10 bulan" dan konsul bedah plastik).

### k21: Muntah dan BAB encer sejak 2 hari

- dosis benar cr-kaen3b: "175 mL/kg/hari (± 1.840 mL/hari)" → "10–15 kg 175" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd0 Intoleransi laktosa | pg1 Diare akut tanpa dehidrasi | pg2 Diare persisten
- Opsi lama dibuang: rujuk ke rumah sakit (diwakili disposisi).
- Dosis KaEN 3B mengikuti teks slide "10–15 kg 175" (mL/kg/hari).

### k22: Diare berulang, tampak sangat kurus

- dosis benar f75: "8 x 100 mL (tiap 3 jam)" → "8 x 100 mL" (mengikuti teks jawaban)
- dosis benar vita: "200.000 IU oral" → "200.000 IU" (mengikuti teks jawaban)
- dosis benar asamfolat: "5 mg hari pertama, lalu 1 mg/hari" → "5 mg hari pertama" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg1 Marasmik-kwashiorkor | pg5 Intoleransi laktosa | pg9 Xeroftalmia
- ⚠ Antibiotik: slide hanya menulis "antibiotik spektrum luas"; ampisilin dipakai sebagai jawaban benar tanpa dosis.
- Formula gizi buruk (glukosa oral, ReSoMal, F-75, F-100, mineral mix) menjadi golongan obat baru "Nutrisi khusus" agar dosis bisa dinilai.
- Opsi lama dibuang: pulang dengan makanan tambahan (diwakili disposisi).

### k23: Berat badan sulit naik

- dosis benar nf-gizi: "8,5 kg x 110 = 935 kkal/hari" → "935 kkal/hari" (mengikuti teks jawaban)
- dosis nf-gizi tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca
- diagnosis lama tidak dibawa: pg2 Gizi baik | pg4 Gangguan makan struktural
- ⚠ Hitungan kalori (8,5 kg x 110 = 935 kkal/hari) tidak bisa menjadi chip dosis pada terapi gizi; tetap ada di alasan.
- Opsi lama dibuang: rawat inap untuk tata laksana gizi (diwakili disposisi).

### k24: Kejang 1 jam sebelum masuk RS

- dosis benar parasetamol: "10–15 mg/kg/kali (± 150 mg) tiap 4–6 jam" → "10–15 mg/kg/kali" (mengikuti teks jawaban)
- dosis benar diazepam: "5 mg rektal prn kejang > 5 menit, sekali" → "10 mg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg5 Menggigil (rigor) | pg8 Hiperpireksia
- Diazepam rektal: 10 mg dinilai benar (aturan BB ≥ 12 kg di slide, BB pasien 12 kg); 5 mg (contoh resep tube 5 mg di slide) juga diterima. Debrief menjelaskan aturan BB.
- Opsi lama dibuang: diazepam IV sekarang (bertabrakan dengan diazepam rektal yang benar), pungsi lumbal dan EEG sebagai tindakan (diwakili penunjang), edukasi "beri kopi" (tidak ada butir katalog).

### k25: Batuk

- diagnosis lama tidak dibawa: pg1 TB terkonfirmasi bakteriologis
- Rujuk ke SpA dinilai lewat konsul sp-anak; rawat inap puskesmas diwakili disposisi.
- Skoring TB anak dijadikan item penunjang skor-tb (hasil = rincian skor).

### k26: Bengkak seluruh tubuh, kelopak mata, dan bibir 30 menit setelah makan udang

- dosis benar epinefrin: "0,25 mg (0,25 mL) IM paha anterolateral" → "0,3 mg (0,3 mL sediaan 1:1000)" (mengikuti teks jawaban)
- dosis benar cr-nacl: "500 mL (20 mL/kg) dalam 1 jam" → "20 mL/kg dalam 1 jam" (mengikuti teks jawaban)
- dosis benar difenhidramin: "25–50 mg IM (1–2 mg/kg)" → "1–2 mg/kg" (mengikuti teks jawaban)
- dosis benar metilprednisolon: "25–50 mg IV (1–2 mg/kg)" → "1–2 mg/kg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg1 Urtikaria akut | pg7 Edema laring | pg8 Reaksi anafilaksis bifasik
- ⚠ Epinefrin ditulis "0,3 mg (0,3 mL sediaan 1:1000)" atas permintaan pemilik (di luar teks slide); hitungan 0,01 mg/kg x 25 kg = 0,25 mg. 0,01 mg/kg juga diterima.
- Opsi lama dibuang: kortikosteroid tanpa epinefrin (pengecoh epinefrin yang sama) dan rujuk sebelum epinefrin (konsul tidak bisa membawa aturan waktu); keduanya tercakup oleh target waktu epinefrin ≤ 5 menit.
- Chip anak epinefrin/difenhidramin/metilprednisolon/NaCl diseragamkan dengan teks slide (0,01 mg/kg; 1–2 mg/kg; 20 mL/kg dalam 1 jam).

### k27: Bicara meracau sejak 2 hari

- dosis benar pirimetamin: "Loading 200 mg, lalu 3 x 25 mg (BB 60 kg)" → "3 x 25 mg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: dd3 Ensefalitis bakterial | pg5 Herniasi otak
- Dosis pirimetamin dinilai "3 x 25 mg" (BB 60 kg, > 50 kg); loading 200 mg tetap di alasan.
- Rawat inap dinilai lewat disposisi; konsultasi PD dan saraf lewat konsul. Rawat jalan dengan obat oral diwakili disposisi.

### k28: Nyeri mata kiri sejak 1 hari, mata merah, pandangan turun

- dosis benar asetazolamid: "500 mg IV, lalu 4 x 250 mg setelah 1 jam" → "500 mg IV, setelah 1 jam 4 x 250 mg" (mengikuti teks jawaban)
- dosis benar timolol: "0,5% 2 x 1 tetes" → "2 x 1 tetes" (mengikuti teks jawaban)
- dosis benar pilokarpin: "2% tiap 30 menit 1–2 jam, lalu tiap 6 jam" → "tiap 30 menit selama 1–2 jam lalu tiap 6 jam" (mengikuti teks jawaban)
- dosis benar manitol: "2 g/kg (BB 60 kg)" → "20% 2 g/kg" (mengikuti teks jawaban)
- dosis benar deksametason-mata: "1 tetes 3–4x/hari" → "3–4x/hari" (mengikuti teks jawaban)
- dosis metoklopramid tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca
- diagnosis lama tidak dibawa: pg1 Glaukoma sudut tertutup akut OD | pg7 Glaukoma absolut
- Rujuk ke SpM untuk iridotomi dinilai lewat konsul sp-mata; urutan (turunkan TIO dulu) hilang, opsi "rujuk tanpa menurunkan TIO" dibuang.
- Analgetik dan antiemetik (slide tanpa nama obat) dipecah: metoklopramid dan ketorolak benar tanpa dosis.
- Lateralitas OS dipindah ke klasifikasi (pengecoh lama "glaukoma OD").

### k29: Mata merah sejak 2 bulan

- Rujuk segera ke SpM (netral, berlebihan) dinilai lewat konsul sp-mata.
- Tetes vasokonstriktor (tetrahidrozolin) diwakili nafazolin.

### k30: Gatal-gatal sejak 2 tahun

- dosis benar prednison: "Turunkan 2–4 mg/minggu sampai dosis fisiologis" → "2–4 mg/minggu" (mengikuti teks jawaban)
- dosis benar cetirizin: "Setirizin 5 mg 1x malam" → "cetirizine" (mengikuti teks jawaban)
- dosis cetirizin tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca
- dosis benar betametason: "Betametason dipropionat 0,05% krim 2x sehari, hanya pada plak" → "betametason dipropionat" (mengikuti teks jawaban)
- dosis betametason tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca
- diagnosis lama tidak dibawa: pg8 Insufisiensi adrenal primer (Addison)
- ⚠ Dosis setirizin 5 mg dan betametason dipropionat 0,05% dari opsi lama tidak ada di teks slide; tidak dinilai.
- Rujuk SpA endokrin dinilai lewat konsul sp-anak (aturan waktu hilang). CT adrenal (netral, berlebihan) dibuang; diwakili penunjang hddst.

### k31: Dipukul suami 7 jam yang lalu

- dosis benar parasetamol: "Parasetamol 500 mg 3x sehari bila nyeri" → "Analgetik bila nyeri" (mengikuti teks jawaban)
- dosis parasetamol tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca
- diagnosis lama tidak dibawa: pg5 Kecelakaan rumah tangga (jatuh) | pg8 Assault by sharp object | pg9 Request for medical certificate only, tanpa mekanisme
- Dosis parasetamol (500 mg 3x sehari) tidak ada di teks slide; tidak dinilai.
- Rawat inap observasi diwakili disposisi.

### k32: Luka tembak 5 jam lalu

- dosis benar parasetamol: "Parasetamol 1000 mg IV/oral" → "1 x 1000 mg" (mengikuti teks jawaban)
- dosis benar tramadol: "Tramadol 50 mg tiap 4 jam" → "50 mg/4 jam" (mengikuti teks jawaban)
- dosis benar hti: "3000 unit IM" → "3000 unit IM" (mengikuti teks jawaban)
- dosis benar amoksiklav: "1 g IV bolus lambat tiap 8 jam" → "3 x 1 g bolus lambat" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg7 Luka tembak tembus dada | pg8 Luka tembak jarak dekat
- ⚠ Slide: imunoglobulin tetanus 3000 unit IM (dosis ATS); HTIG lazimnya 250–500 IU. Kunci mengikuti slide.
- Rujuk bedah toraks dinilai lewat konsul sp-btkv (cito); opsi "rujuk tanpa WSD" dibuang, diwakili target WSD ≤ 30 menit.
- Pengecoh lama tidak dibawa: luka tembak tembus dada, luka tembak jarak dekat (deskripsi luka, bukan diagnosis lain).

### k33: Tersambar api saat menonton atraksi semburan api 30 menit lalu

- dosis benar cr-rl: "3–4 mL × 20 kg × 18% = 1080–1440 mL/24 jam, separuh dalam 8 jam sejak trauma + rumatan 1500 mL/24 jam" → "3–4 ml/kgBB/% luas luka bakar" (mengikuti teks jawaban)
- dosis benar morfin: "0,05–0,1 mg/kg IV (1–2 mg), titrasi" → "0,05–0,1 mg/kg" (mengikuti teks jawaban)
- diagnosis lama tidak dibawa: pg0 Luka bakar derajat I 18% | pg1 Luka bakar derajat IIb 18% | pg2 Luka bakar derajat III 18% | pg3 Luka bakar derajat IIa 27% | pg9 Infeksi luka bakar
- Rujuk ke unit luka bakar dinilai lewat konsul sp-bplastik (cito); opsi "rujuk tanpa infus" dibuang, diwakili target RL ≤ 30 menit.
- Pengecoh derajat/luas lama dipindah ke klasifikasi kedalaman dan luas.

## Daftar ⚠ per kasus

- ⚠ k07: Pengecoh lama "tunda reperfusi" dihapus. Ketepatan waktu dinilai lewat `waktu.maksMenit` streptokinase dan target door-to-needle < 30 menit.
- ⚠ k07: Beberapa jawaban anamnesis sedikit diubah kata-katanya agar cocok dengan item katalog (perjalanan keluhan, mual + keringat dingin).
- ⚠ k07: `cr-nacl` (cairan kristaloid bolus) dinilai "salah" karena pasien Killip II dengan ronki.
- ⚠ k07: Override Hb POCT ditambahkan, diambil dari nilai Hb di DPL.
- ⚠ k01: Hasil berikut ditambahkan AI demi konsistensi (tidak ada di slide): GD 2 jam PP 290, urin dipstik, UACR 18, tonometri 16, fungsi tiroid normal.
- ⚠ k01: Item lama "evaluasi HbA1c" dan "tunda OHO" tidak dibawa. Alasannya dicatat di `catatan` kasus.
- ⚠ k01: Obat antihipertensi dinilai netral, karena slide tidak memberi obat HT untuk pasien ini.
- ⚠ k01: Neuropati diabetik tidak dijadikan penyerta wajib, meski sensasi monofilamen sedikit menurun.
- ⚠ k01: Tidak ada konsul yang "benar". Konsul dinilai netral atau salah, sehingga area Konsul tidak muncul di skor.
- ⚠ k04: ARV benar mengikuti slide (AZT + 3TC + EFV); TLE dinilai netral.
- ⚠ k06: Oksigen: slide tidak menyebut alat; NRM dipakai sebagai jawaban benar (sungkup sederhana netral).
- ⚠ k16: Dosis OAT (slide: "38–54 kg 3") tidak dinilai karena teks slide tidak cocok dengan chip "3 tablet (BB 38–54 kg)".
- ⚠ k18: Status: "perforasi bila 180 menit tanpa rujuk" diganti "tanpa seftriakson" karena rujukan menjadi konsul bedah cito (konsul tidak bisa menjadi syarat status).
- ⚠ k22: Antibiotik: slide hanya menulis "antibiotik spektrum luas"; ampisilin dipakai sebagai jawaban benar tanpa dosis.
- ⚠ k23: Hitungan kalori (8,5 kg x 110 = 935 kkal/hari) tidak bisa menjadi chip dosis pada terapi gizi; tetap ada di alasan.
- ⚠ k26: Epinefrin ditulis "0,3 mg (0,3 mL sediaan 1:1000)" atas permintaan pemilik (di luar teks slide); hitungan 0,01 mg/kg x 25 kg = 0,25 mg. 0,01 mg/kg juga diterima.
- ⚠ k30: Dosis setirizin 5 mg dan betametason dipropionat 0,05% dari opsi lama tidak ada di teks slide; tidak dinilai.
- ⚠ k32: Slide: imunoglobulin tetanus 3000 unit IM (dosis ATS); HTIG lazimnya 250–500 IU. Kunci mengikuti slide.
