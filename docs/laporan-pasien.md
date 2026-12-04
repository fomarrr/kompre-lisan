# Laporan Mode Pasien (arsip format lama)

> Arsip. Format lama dihapus 2026-12-03; semua kasus kini format katalog (`docs/laporan-katalog.md`). Keputusan isi klinis di bawah tetap berlaku karena isi pasien dibawa saat migrasi; catatan tentang opsi, chip dosis, dan tampilan format lama tidak berlaku lagi.

Lima kasus contoh. Semua isi pasien buatan AI dari kunci slide; **⚠ = keputusan yang perlu dicek pemilik.**

## Pencarian, Rekap, timer nyata, debrief ringkas (2026-12-03)
Berlaku sekarang; menggantikan butir lama tentang jam simulasi, biaya aksi, dan skor tindakan di bawah.
- ⚠ Tingkat kritis/rekomendasi dan alasan item kritis dipilih AI per kasus (`tools/skor/kNN.txt`, 11–20 kritis per kasus); belum ditinjau pemilik.
- ⚠ Tindakan benar dengan dosis/rute salah, di luar urutan (`maksAksi`), atau konsul dengan urgensi salah dapat setengah kredit (½).
- ⚠ Penalti item tidak perlu/berbahaya pada kategori tanpa item kunci (mis. Stabilisasi pada kasus kronik) dibebankan ke skor keseluruhan, karena kategori itu tidak ikut rata-rata.
- ⚠ Pilihan salah, mitos, dan pengecoh edukasi dihitung "tidak perlu" (−5); hanya yang bernilai `berbahaya` dihitung berbahaya (−25).
- ⚠ Klasifikasi diagnosis ditampilkan BENAR/SALAH di kartu atas tetapi tidak mengubah angka skor.
- ⚠ `targetUrutan` hanya ditampilkan pada item terkait di detail kategori (tercapai/tidak), tidak dinilai.
- ⚠ Konversi menit ke aksi untuk transisi status: aksi = min(40, maks(5, bulat(menit/2))), dihitung sejak pasien masuk status saat ini; `maksMenit` → `maksAksi` (streptokinase 15, epinefrin 5).
- ⚠ Timer hanya berjalan saat halaman terlihat (tab di latar belakang tidak dihitung).
- ⚠ Pencarian fuzzy menoleransi 1 salah ketik untuk kata 4–7 huruf, 2 untuk ≥ 8 huruf, sehingga kadang memunculkan hasil jauh (mis. "diet" juga menemukan "ditetesi"). Hasil diurutkan menurut kecocokan, bukan kunci.
- ⚠ Sinonim katalog (±2–5 per item) ditulis AI; kata yang belum ada di katalog (mis. edukasi hipoglikemia) memberi hasil kosong.
- ⚠ Prasyarat hanya untuk IV (termasuk IO/CVC sebagai akses), NGT, dan IV line kedua. Penolakan tidak mengurangi skor dan tidak menghitung aksi; IV line yang tidak ada di kunci tetapi dipakai untuk obat IV tidak dihitung tidak perlu.
- ⚠ Obat dengan beberapa rute (mis. morfin IV/SC) hanya ditolak bila rute IV yang dipilih.
- ⚠ Riwayat format lama (sebelum 2026-12-03-24) dibuka dengan debrief baru; waktunya memakai jam simulasi lama.

## Umum
- ⚠ Data pasien dimuat dengan `fetch`, jadi Mode Pasien hanya jalan lewat http(s) (Pages atau server lokal), tidak lewat `file://`.
- ⚠ Riwayat pasien disimpan di perangkat ini saja (tidak ikut Pindah Device/sync).
- ⚠ Jam simulasi juga bertambah selama layar terbuka (seperti Full Code), selain biaya tiap aksi; status akut bisa memburuk saat membaca.
- ⚠ Skor tindakan: obat benar dengan dosis salah dihitung 0,5; tindakan salah/berbahaya tidak mengurangi angka, hanya dicatat di debrief.
- ⚠ Opsi dosis boleh punya `label` tampilan (mis. "175 mL/kg/hari") sementara `teks` mencocokkan kalimat slide untuk validator.
- ⚠ Status pasien tidak memperhitungkan urutan atau dosis (mis. pilokarpin sebelum TIO turun tetap dihitung).

## Revisi tampilan (baris reveal)
- ⚠ Label baris dan teks aksi ditulis AI; dicek manual supaya tidak membocorkan jawaban, tetapi label kategori (mis. "Gejala klasik", "Hipoglikemia") tetap menyebut topik pertanyaannya.
- ⚠ Respons tindakan yang tidak mengubah status pasien ditulis AI (field `respons`), mis. "Gatal berkurang", "Sesak bertambah".
- ⚠ Diagnosis kini hanya dipilih dari chip (pilihan ketik dihapus mengikuti permintaan); pencocokan sinonim tetap dipakai di skor.
- ⚠ Grup penunjang: Lab, EKG, Pencitraan, Mata, Alergi, Lain.
- ⚠ Flashcard per kasus memakai jatah kartu baru harian yang sama untuk semua kasus.

## k07: nyeri dada, IGD (akut)
- ⚠ Skenario dibuat "IGD RS tanpa cath lab, RS PCI > 2 jam" supaya fibrinolitik streptokinase (slide) menjadi tindakan benar; alteplase tidak dimasukkan sebagai pilihan.
- ⚠ TTV (TD 140/90, nadi 60, napas 24, SpO2 93%), S3 dan ronki basal dibuat AI agar sesuai Killip II; EKG, gambar EKG/CXR, dan lab (Hb, Ht, hs-troponin T 143, dst.) dari slide.
- ⚠ Target "EKG ≤ 10 menit" bukan dari slide; "door-to-needle < 30 menit" dari slide.
- ⚠ Ketorolak sebagai "berbahaya" dan NaCl guyur sebagai "salah" adalah penilaian AI.
- ⚠ DD (diseksi aorta, emboli paru) diambil dari daftar penyingkir di slide; pengecoh NSTEMI/angina stabil/kolik bilier buatan AI.
- Status: tanpa O2 5 menit → hipoksia; tanpa fibrinolitik 30 menit → syok kardiogenik (akhir); O2 + aspirin + clopidogrel + streptokinase → membaik (akhir).

## k01: DM, poli (kronik)
- ⚠ Lab dibuat AI dan konsisten: GDS 262, GDP 186, HbA1c 8,2% (dipilih < 9% agar sesuai algoritme slide "≥ 7,5% → kombinasi 2 obat"), sehingga metformin + glimepiride benar dan insulin "salah".
- ⚠ Pasien dibuat obesitas (IMT 32,5) dan hipertensi agar diagnosis lengkap sesuai format slide ("DM, HT, obesitas").
- ⚠ Simvastatin 1 x 10 mg benar karena dislipidemia buatan AI (LDL 154, TG 220).
- ⚠ DD (diabetes insipidus, hipertiroidisme) buatan AI; slide tidak memberi DD.
- Disposisi kontrol (rawat jalan, evaluasi HbA1c 3 bulan).

## k21: diare anak, puskesmas (akut)
- ⚠ BB 10,5 kg dipilih agar dosis KaEN 3B (175 mL/kg/hari) dan zinc 10 mg (slide: berat > 10 kg) berlaku.
- ⚠ Setting puskesmas rawat inap; elektrolit dan kultur "tidak tersedia, rujuk".
- ⚠ Loperamid "berbahaya" (kontraindikasi < 2 tahun) dan target "rehidrasi ≤ 30 menit" buatan AI.
- ⚠ DD intoleransi laktosa (feses asam, eritema natum di slide PF) dan ISK buatan AI; disposisi "rawat" karena slide memakai rehidrasi IV.
- Status: tanpa rehidrasi 30 menit → lemas; 60 menit → dehidrasi berat (akhir).

## k26: anafilaksis, puskesmas (akut)
- TTV dari slide (TD 90/60, nadi 120, napas 30, BB 25 kg); SpO2 94% buatan AI.
- ⚠ Menurut batas hipotensi di slide (70 + 2 x usia = 86), TD 90 belum hipotensi; diagnosis tetap "syok anafilaksis" mengikuti slide.
- ⚠ "Dudukkan pasien" sebagai berbahaya dan target "epinefrin ≤ 5 menit" buatan AI.
- ⚠ Skin prick test dan IgE spesifik (kunci slide) dibuat "tidak tersedia, rujuk"; tetap dihitung sebagai item kunci.
- ⚠ DD (urtikaria akut dengan angioedema, asma eksaserbasi) dan pengecoh buatan AI.
- Status: tanpa epinefrin 10 menit → berat (stridor); 25 menit → henti napas (akhir); epinefrin + cairan → membaik (akhir).

## k28: mata merah, IGD (akut)
- ⚠ Setting IGD RS tanpa dokter spesialis mata: slit lamp dan gonioskopi "rujuk".
- ⚠ TIO 58 mmHg, visus 1/60, funduskopi CDR 0,7 buatan AI sesuai kriteria slide.
- ⚠ Segmen penunjang "bila keratitis/uveitis/endoftalmitis" diwakili item PF "tanda pembeda" (bukan pemeriksaan wajib); uji fluoresein dan ANA dibuat tidak perlu.
- ⚠ Tropikamid "berbahaya" dan target "asetazolamid ≤ 30 menit" buatan AI.
- ⚠ Edukasi hanya satu butir kunci (slide memang hanya satu).
- Status: asetazolamid + timolol atau manitol → TIO turun; lalu pilokarpin → terkendali (akhir); tanpa asetazolamid 60 menit → buruk (akhir).

## Revisi pengecoh (2026-12-03)
Semua kasus memakai aturan pengecoh baru (CLAUDE.md, design.md). Umum:
- ⚠ Jenis pengecoh, alasan, dan respons pasien untuk pengecoh ditulis AI; alasan medis di luar slide belum diverifikasi.
- ⚠ Aturan `waktu` (urutan atau batas menit) pada tindakan benar menghitung nilai ×0,5; batas menit ditulis AI bila slide tidak memberi angka.
- ⚠ Klasifikasi/derajat hanya dibuat bila kasus punya klasifikasi yang jelas; varian derajat juga muncul sebagai pengecoh diagnosis.
- ⚠ Opsi "rujuk" sebagai tindakan (kelompok Rujukan/konsultasi) dinilai terpisah dari pilihan disposisi.
- k07: ⚠ diagnosis kerja dipendekkan jadi "STEMI inferoposterolateral", Killip dipindah ke klasifikasi; rujuk PCI jadi tindakan benar setelah streptokinase; propranolol IV berbahaya (Killip II), nifedipin SL dan lidokain profilaksis usang.
- k01: ⚠ klasifikasi status gizi memakai kriteria IMT Asia-Pasifik (tidak ada di slide); neuropati tidak dipakai sebagai pengecoh karena monofilamen memang menurun; menunda OHO = pengecoh waktu (HbA1c ≥ 7,5%).
- k21: ⚠ oralit rencana B dinilai netral (baku WHO, tetapi kunci slide memakai KaEN 3B IV); klasifikasi = kategori WHO A/B/C; metoklopramid "salah" (bukan berbahaya).
- k26: ⚠ epinefrin punya batas 5 menit (aturan waktu) selain target waktu; auto-injector benar (slide: bila berisiko berulang), tanpa dosis karena slide tidak menulisnya; tanpa klasifikasi.
- k28: ⚠ pilokarpin dinilai tepat waktu bila diberikan setelah asetazolamid (slide: setelah TIO < 40); rujuk SpM benar setelah asetazolamid; tanpa klasifikasi.

## Kasus baru (2026-12-03)
Semua isi di luar temuan slide buatan AI. Hanya ⚠ yang khas per kasus yang ditulis.

### k02: hipertensi, klinik kantor (kronik)
- ⚠ Captopril diberi aturan waktu "setelah ukur ulang TD" karena slide menulis hipertensi tegak setelah ≥ 2 kali pemeriksaan dalam 1 bulan; ini bisa terasa ketat di simulasi.
- ⚠ Lab selain TG 250 dan GDP 125 buatan AI (LDL 148, HDL 38, HbA1c 6,0%, TTGO 132) agar diagnosis tetap GDPT.
- ⚠ Pasien sebenarnya memenuhi 4 kriteria sindrom metabolik (LP 92, TG 250, TD 150/95, GDP 125); tidak dipakai sebagai pengecoh atau kunci karena slide tidak menyebutnya.
- ⚠ Tidak ada DD di slide, jadi `dd` kosong; ergotamin dan nifedipin SL sebagai "berbahaya".

### k03: gagal jantung kronik, poli (kronik)
- ⚠ Na diklofenak 2 x 25 mg ada di kunci slide tetapi dinilai **berbahaya** (NSAID pada gagal jantung) mengikuti aturan pemilik; dicatat di catatan debrief.
- ⚠ Ramipril (resep slide) dinilai salah bila diberikan bersama captopril (dua ACEi); captopril dipakai sebagai ACEi benar.
- ⚠ NYHA III (slide) dibuat klasifikasi; sesak jalan 50 m dan LVEF 35% di ekokardiografi buatan AI.
- ⚠ Alasan hipertensi tidak terkontrol (kepatuhan buruk) dimasukkan ke jawaban anamnesis obat.

### k04: HIV dengan kandidiasis esofagus dan TB, poli RSUD (kronik)
- ⚠ Setting dibuat poli RSUD dengan layanan PDP (bukan puskesmas di pertanyaan lanjutan) agar terapi OAT, PPK, ARV slide bisa dinilai; disposisi "kontrol" (rawat jalan), rawat inap dinilai salah. Pertanyaan lanjutan (puskesmas, rujuk RSUD) tidak disimulasikan.
- ⚠ Stadium klinis 4 (daftar masalah) dipakai sebagai kunci klasifikasi, walau slide ARV menulis stadium 3.
- ⚠ ARV satu tindakan dengan opsi regimen (AZT + 3TC + EFV benar); FDC TDF + 3TC + EFV di slide tidak dijadikan opsi karena validator hanya menerima satu opsi benar.
- ⚠ CD4 64, viral load, BTA +2, Hb 10,2 buatan AI; foto toraks memakai gambar slide.

### k05: OA lutut, poli (kronik)
- ⚠ Klasifikasi Kellgren-Lawrence grade 4 dari bacaan rontgen slide; IMT 29,1, ROM 100°, dan nyeri tekan medial buatan AI.
- ⚠ RF 1:80 (slide) tetap dipakai; alasan DD RA menjelaskan RF positif lemah pada lansia (penjelasan AI).
- ⚠ Injeksi steroid intraartikular "netral" karena lutut tidak bengkak; tramadol "salah" (risiko jatuh lansia).

### k06: ADHF ec ACS, IGD (akut)
- ⚠ Setting IGD RS tanpa cath lab dan ekokardiografi agar disposisi "rujuk" sesuai slide (rujuk untuk monitor gagal jantung).
- ⚠ Nitrogliserin memakai satuan slide "mg/menit" (janggal, lazimnya mcg/menit); dicatat di catatan, label dosis ditulis tanpa satuan tegas.
- ⚠ Bisoprolol, captopril, spironolakton (terapi lanjutan slide) tidak dinilai di IGD; bisoprolol saat akut = salah (waktu). Captopril tidak dijadikan opsi.
- ⚠ NYHA III (slide) sebagai klasifikasi berdasarkan riwayat sebulan; SpO2 86%, AGD, troponin, NT-proBNP, lipid buatan AI.
- ⚠ Seftriakson dinilai netral/berlebihan karena tanpa tanda infeksi (slide: bila infeksi).

### k08: anemia defisiensi besi pada kehamilan remaja, puskesmas (kronik)
- ⚠ Setting dibuat puskesmas tanpa bank darah: Hb 6,8 bergejala → rujuk untuk transfusi PRC (slide "lalu rujuk"); transfusi di puskesmas dinilai berbahaya.
- ⚠ Vitamin C 60 mg dipakai sebagai dosis benar (slide ragu 60/180 mg).
- ⚠ Tanpa klasifikasi terpisah (slide tidak memberi derajat); "ADB ringan" sebagai pengecoh derajat.
- ⚠ Ferritin 8, SI, TIBC, MCV 68, BB pra-hamil 42 kg buatan AI; Hb 6,8, Ht 20%, Leopold dari slide.
- ⚠ Swab PCR dibuat item "Persiapan persalinan" (slide menulis "menjelang kehamilan").

### k09: abortus inkomplit dengan demam, klinik kabupaten (akut)
- ⚠ Demam 38,4 °C dan sisa jaringan berbau ditafsirkan sebagai indikasi regimen antibiotik slide (ampisilin, gentamisin, metronidazol) walau pasien tidak syok; resusitasi 2 L dinilai berlebihan.
- ⚠ Jenis abortus lain dijadikan pengecoh derajat, bukan klasifikasi terpisah (diagnosis kerja sudah jenisnya).
- ⚠ Usia hamil 12 minggu, Hb 9,2, leukosit 16.400, USG buatan AI; TTV dan temuan serviks dari slide.
- ⚠ Ergometrin dan oksitosin drip (untuk insipiens di slide) dinilai netral.

### k10: kandidosis vulvovaginalis pada kehamilan, puskesmas (kronik)
- ⚠ Itrakonazol 2 x 200 mg (tercantum di slide) dinilai **salah** karena azol oral dihindari pada kehamilan; flukonazol dan ketokonazol berbahaya.
- ⚠ Usia kehamilan 26 minggu dari coretan slide (28 − 2); status TT "tidak diketahui" dibuat AI agar TT 0,5 mL IM menjadi tindakan benar.
- ⚠ Suplemen besi 60 mg + folat 400 mcg dinilai benar (ANC rutin slide); Hb 11,6 dan lab ANC lain buatan AI.

### k11: preeklampsia berat, puskesmas PONED (akut)
- ⚠ Ronki di slide ditafsirkan edema paru ringan (foto toraks buatan AI); cairan guyur dinilai berbahaya.
- ⚠ Usia kehamilan 33 minggu buatan AI (vignette "8 bulan"); terminasi di puskesmas dinilai salah (waktu).
- ⚠ Klasifikasi derajat (PE tanpa/dengan gejala berat, eklampsia, HELLP) memakai kriteria slide; lab fungsi hati-ginjal normal buatan AI.
- ⚠ Status "meninggal" bila kejang 20 menit tanpa MgSO4: penyederhanaan AI.

### k12: rinitis alergi dengan hipertrofi adenoid dan otitis media, puskesmas (kronik)
- ⚠ Disposisi "rujuk" (THT untuk adenoid dan otitis media efusi dengan gangguan dengar); slide tidak menyebut rujukan, keputusan AI.
- ⚠ Otitis media ditafsirkan sebagai otitis media efusi (tanpa nyeri/demam, tuli konduktif); otoskopi kunci tanpa segmen karena PF slide tidak memuat telinga.
- ⚠ Pseudoefedrin 3 x 120 mg (dosis dewasa di slide) dinilai berbahaya untuk anak 8 tahun.
- ⚠ Klasifikasi ARIA persisten sedang-berat dari gangguan tidur dan sekolah (cerita buatan AI); eosinofil 9%, IgE 420 buatan AI.

### k13: OMA stadium supurasi dengan rinitis alergi dan hipertrofi adenoid, puskesmas (kronik)
- ⚠ Setting puskesmas: antibiotik dimulai, miringotomi dan evaluasi adenoid/OSA lewat rujukan THT (disposisi "rujuk"); slide tidak menyebut tempat miringotomi.
- ⚠ Dosis penisilin mengikuti tabel stadium (50–100 mg/kgBB/hari dibagi 4); teks slide "4 x 50–100 mg/kgBB" ambigu.
- ⚠ Loratadin anak 1 x 2,5 mg sirup mengikuti slide (lazimnya 5 mg untuk 6 tahun).
- ⚠ Kodein (suspek OSA) dan aspirin (Reye) sebagai berbahaya; tidak dari slide. Leukosit 15.800 dan hasil uji alergi buatan AI.

### k14: rinitis alergi, puskesmas (kronik)
- ⚠ Klasifikasi ARIA persisten ringan ditetapkan dari cerita pasien buatan AI (slide tidak memuat diagnosis akhir/klasifikasi); terapi mengikuti baris "persisten ringan" slide (loratadin + fluticasone furoate).
- ⚠ Hasil skin prick test dari slide; TNSS 6, eosinofil 8%, IgE 380, PNIF buatan AI.
- ⚠ Steroid oral 2 x 4 mg (slide: bila tetap tersumbat setelah evaluasi) dinilai salah tipe waktu.

### k15: suspek karsinoma nasofaring dengan epistaksis, puskesmas (kronik)
- ⚠ Tidak ada jebakan dosis: slide tidak memberi dosis obat apa pun (peringatan validator dibiarkan).
- ⚠ Sisi tuli konduktif dibuat kanan (konsisten dengan temuan lain), walau slide audiometri menulis kiri.
- ⚠ Perdarahan sudah berhenti saat datang (slide: bekuan tanpa perdarahan baru); tampon anterior dinilai benar sebagai kunci slide.
- ⚠ KGB 3 cm level II, LED 38, BB turun 8 kg, pekerjaan penggergajian kayu buatan AI.

### k16: TB paru terkonfirmasi bakteriologis kasus baru, puskesmas (kronik)
- ⚠ Diagnosis kerja memakai "HIV negatif" karena tes HIV dikerjakan dalam simulasi; versi slide "status HIV tidak diketahui" diterima sebagai sinonim.
- ⚠ BB 48 kg buatan AI agar dosis KDT (38–54 kg: 3 tablet) bisa dinilai; TCM, BTA +2/+1, LED 62, foto toraks kavitas buatan AI.
- ⚠ Item pp cairan pleura, kultur, dan biopsi ekstraparu dibuat kunci (segmen slide) dengan hasil "tidak ada efusi/lesi".
- ⚠ Rifampisin monoterapi dan deksametason sebagai berbahaya (bukan dari slide).

### k17: hemoroid interna derajat 1, puskesmas (kronik)
- ⚠ Perdarahan merah segar sedikit dibuat ada agar diosmin-hesperidin (slide: untuk perdarahan) menjadi tindakan benar.
- ⚠ Anoskopi dikerjakan di puskesmas (jam 3, 7, 11) buatan AI; kolonoskopi kunci tetapi tidak dilakukan karena tanpa tanda bahaya.
- ⚠ Ketorolak sebagai berbahaya berdasarkan "hindari NSAID" di slide; pektin kaolin (bertanda tanya di slide) netral/usang.

### k18: apendisitis akut, IGD puskesmas (akut)
- ⚠ Regimen pertama slide (tramadol 3 x 50 mg, parasetamol, seftriakson 2 g dosis tunggal) dipakai sebagai kunci; ketorolak 30 mg (slide lain) netral.
- ⚠ Pencahar dan "pulang dengan analgetik" sebagai berbahaya (slide: jangan pulang walau nyeri berkurang).
- ⚠ Leukosit 16.200, USG apendiks 9 mm, status "perforasi" bila tidak dirujuk 180 menit: buatan AI.

### k19: nefrolitiasis kanan dengan LUTS dan AKI dd CKD, poli RS tipe D (kronik)
- ⚠ NSAID supositoria (kunci konservatif slide) dinilai **berbahaya** karena kreatinin 1,8; parasetamol dipakai sebagai analgetik benar (bukan dari slide).
- ⚠ Batu pelvis renal kanan 4 mm radiolusen (asam urat) buatan AI agar terapi konservatif slide (air, tamsulosin, Na bikarbonat) dan allopurinol berlaku; disposisi "rujuk" urologi karena hidronefrosis dan fungsi ginjal turun (keputusan AI).
- ⚠ IPSS 12 (sedang) sebagai klasifikasi; kreatinin, asam urat, USG buatan AI.

### k20: celah bibir dan langit-langit pada bayi 2 hari, puskesmas (kronik)
- ⚠ Tidak ada obat di kunci slide: tidak ada jebakan dosis (peringatan validator dibiarkan); tindakan benar berupa teknik menyusui, dot Haberman, timbang BB, dan rujukan.
- ⚠ Unilateral kiri komplet buatan AI (slide tidak menyebut sisi/luas pasien); dipakai sebagai klasifikasi.
- ⚠ DD kosong karena slide tidak memuat DD; madu dan minum telentang sebagai berbahaya. TD bayi tidak diukur ("—").
- ⚠ BB 2.850 g, GDS 58, DPL neonatus buatan AI.

### k22: gizi buruk marasmik dengan diare berulang, IGD RS (akut)
- ⚠ Hipoglikemia (GDS 48), hipotermia (35,4 °C), dan K 2,9 buatan AI agar langkah 1–4 bisa dinilai; glukosa 10% 50 mL dan ReSoMal bukan dari slide (slide hanya menyebut langkahnya).
- ⚠ Antibiotik dinilai benar karena penanda infeksi buatan AI (leukosit 14.200, CRP 18); jenis antibiotik tidak disebut di slide.
- ⚠ Cairan IV cepat dan F-100 penuh hari pertama sebagai berbahaya; disposisi "rawat" (RS punya ruang gizi buruk).
- ⚠ DD kosong (slide tidak memuat DD); marasmus dipilih karena tanpa edema.

### k23: gizi kurang pada bayi 9 bulan, puskesmas (kronik)
- ⚠ "Dosis" yang dinilai adalah kebutuhan kalori (8,5 x 110 = 935 kkal/hari) pada tindakan grup prosedur; jebakan memakai BB aktual dan RDA salah.
- ⚠ Cerita (ibu bekerja, ASI 3–4x/hari, MPASI mulai 8 bulan encer) buatan AI; antropometri dari slide.
- ⚠ Item pp (albumin, penanda infeksi, anemia) kunci tetapi hasilnya "tidak diindikasikan" sesuai slide "lab tidak rutin".
- ⚠ Madu dan nutrisi parenteral sebagai berbahaya; DD kosong (slide tanpa DD).

### k24: kejang demam sederhana, IGD (akut)
- ⚠ Diazepam rektal 5 mg mengikuti resep slide, walau algoritma slide menulis 10 mg untuk BB ≥ 12 kg (BB pasien 12 kg).
- ⚠ Seftriakson 2 x 750 mg IV (slide "infeksi") dinilai netral karena fokus hanya faringitis ringan.
- ⚠ Disposisi "pulang" (resep pulang slide); kontrol dinilai salah ringan dengan penjelasan. Status akut hanya soal demam (tanpa kejang ulang) agar diagnosis tetap KDS.
- ⚠ Keputusan pungsi lumbal dan EEG dibuat item pp "keputusan" (kunci); pungsi lumbal sebagai tindakan netral. DD kosong; slide tidak memuat DD.

### k25: TB milier anak dengan gizi buruk, puskesmas (kronik)
- ⚠ Kunci layanan primer "RUJUK" (slide), jadi tidak ada obat benar dan tidak ada jebakan dosis (peringatan validator dibiarkan); regimen 2HRZ/4HR di puskesmas sebagai pengecoh segolongan.
- ⚠ BCG sekarang (TB aktif, HIV belum diketahui), steroid tanpa OAT, dan kodein sebagai berbahaya.
- ⚠ Hasil skoring 12, Hb 8,9, ferritin 9, foto toraks milier (gambar slide) sebagian buatan AI; TCM negatif dan tuberkulin > 10 mm dari slide.
- ⚠ DD kosong (slide tanpa DD).

### k27: ensefalitis toksoplasma pada HIV dengan TB paru, IGD RS tipe B (akut)
- ⚠ Setting RS tipe B agar terapi akut slide (pirimetamin, klindamisin, leukovorin) bisa dinilai; disposisi "rawat" walau SKDI 2 (slide: rujuk).
- ⚠ BB 60 kg (dosis pirimetamin 3 x 25 mg), CD4 45, CT lesi multipel, GeneXpert positif, IgG toksoplasma positif buatan AI; CSS normal dari slide.
- ⚠ Kotrimoksazol profilaksis dinilai netral (waktu) saat fase akut; ARV hari ini salah (waktu, risiko IRIS) — keduanya keputusan AI.
- ⚠ Deksametason benar karena CT menunjukkan edema vasogenik (slide: steroid bila edema).

### k29: mata merah kronik pekerja las, poli klinik perusahaan (kronik)
- ⚠ Slide menulis "konjungtivitis ec infeksi dd/ non-infeksi"; dipilih non-infeksi (iritan pajanan kerja) karena perih dominan, membaik saat libur, swab tanpa bakteri. Antibiotik dinilai salah, asiklovir/setirizin netral.
- ⚠ Tidak ada obat benar berdosis (air mata buatan tanpa dosis di slide), jadi tidak ada jebakan dosis; dosis ofloksasin/kloramfenikol hanya muncul sebagai pengecoh segolongan.
- ⚠ Steroid tetes jangka panjang tanpa kontrol dinilai berbahaya (fluorometolon ada di slide untuk alergi berat; tidak ditawarkan dengan dosis slide).

### k30: sindrom Cushing iatrogenik + LSK anak, puskesmas (kronik)
- ⚠ "Pil hijau 5 mg" tidak dijelaskan slide; dianggap kortikosteroid oral. Tapering 2–4 mg/minggu mengikuti slide meski dosis awal hanya 5 mg/hari.
- ⚠ Dosis setirizin 5 mg anak dan betametason dipropionat 0,05% 2x sehari hanya label tampilan (slide hanya menyebut nama obat dan potensi).
- ⚠ Disposisi rujuk (SKDI Cushing 3B) dengan aturan waktu: tapering dimulai sebelum rujuk.
- ⚠ Hasil lab (GDS, kortisol pagi 2,1, ACTH < 5) buatan AI; slide tidak memberi angka.

### k31: KDRT, memar periorbita, IGD (non-akut)
- ⚠ Slide tidak memberi DD; diagnosis dalam format medikolegal (3 komponen), pengecoh disusun dari mekanisme, look-alike, dan komplikasi trauma orbita.
- ⚠ Derajat luka ringan dipakai sebagai langkah klasifikasi.
- ⚠ Dosis parasetamol 500 mg 3x hanya label tampilan; slide hanya "Analgetik bila nyeri".
- ⚠ "Lapor polisi tanpa persetujuan korban" dinilai salah (tipe waktu); dokter memberi informasi, korban dewasa memutuskan.

### k32: luka tembak dada dan lengan, IGD (akut)
- ⚠ Hasil rontgen (proyektil tertinggal + hematopneumotoraks kiri sedang) buatan AI agar WSD dan rujuk torakotomi di slide bisa dinilai; status memburuk jadi tension bila WSD tidak dipasang dalam 40 menit.
- ⚠ Imunoglobulin tetanus 3000 unit IM mengikuti slide (lebih tinggi dari dosis profilaksis lazim 250–500 IU).
- ⚠ Ketorolak ada di slide tetapi dinilai netral (risiko perdarahan); morfin bolus cepat 10 mg dinilai salah (slide: titrasi pelan).
- ⚠ Parasetamol slide "1 x 1000 mg" dipakai apa adanya.

### k33: luka bakar api pada anak, puskesmas (akut)
- ⚠ Slide hanya foto tanpa identitas; anak 6 tahun 20 kg, IIa 18% TBSA (separuh badan depan + lengan kanan) disusun AI agar rumus Parkland, rumatan, dan kriteria rujuk bisa dinilai.
- ⚠ Oksigen NRM 100% dinilai benar mengikuti slide primary survey walau tanpa tanda inhalasi.
- ⚠ Silver sulfadiazin dinilai netral (slide: untuk derajat III); antibiotik sistemik profilaksis dinilai salah (bukan dari slide).
