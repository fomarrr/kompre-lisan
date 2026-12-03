// Anamnesis catalog: id | label (1–3 words) | action | default answer (negative/normal; "dewasa ;; anak ;; bayi")
// The informant for children and infants is the parent, so answers are written to fit both voices.
import { baris, perUsia } from "./bangun.mjs";

const T = `
== Keluhan utama
ku-identitas | Identitas | Tanyakan nama, usia, alamat, pekerjaan, pembiayaan | Sudah saya sebutkan di pendaftaran, Dok.
ku-kronologi | Kronologi kejadian | Tanyakan waktu, tempat, pelaku, dan mekanisme kekerasan | Tidak ada kejadian kekerasan, Dok.
ku-kekerasan | Riwayat kekerasan | Tanyakan kekerasan sebelumnya (fisik, seksual, psikis) | Tidak pernah, Dok.
ku-aman | Rasa aman | Tanyakan rasa aman dan tempat tinggal yang aman | Aman, Dok.
ku-onset | Onset | Tanyakan sejak kapan keluhan muncul | Seperti yang tadi saya ceritakan, Dok.
ku-lokasi | Lokasi | Tanyakan lokasi keluhan | Seperti yang tadi saya ceritakan, Dok.
ku-kualitas | Kualitas | Tanyakan sifat keluhan | Susah dijelaskan, Dok.
ku-durasi | Durasi | Tanyakan lama dan pola keluhan | Hilang timbul, Dok.
ku-skala | Skala | Tanyakan seberapa berat (skala 0–10) | Sedang, Dok, sekitar lima.
ku-penjalaran | Penjalaran | Tanyakan penjalaran keluhan | Tidak menjalar, Dok.
ku-pemberat | Pemberat | Tanyakan faktor yang memperberat | Tidak ada yang khusus, Dok.
ku-peringan | Peringan | Tanyakan faktor yang memperingan | Belum tahu, Dok.
ku-berulang | Riwayat serupa | Tanyakan apakah pernah seperti ini | Baru kali ini, Dok.
ku-upaya | Upaya berobat | Tanyakan sudah berobat ke mana | Belum berobat ke mana-mana, Dok.
== Umum/konstitusi
um-demam | Demam | Tanyakan demam | Tidak demam, Dok.
um-menggigil | Menggigil | Tanyakan menggigil | Tidak, Dok.
um-lemas | Lemas | Tanyakan lemas atau mudah lelah | Tidak terlalu, Dok. ;; Masih aktif main, Dok. ;; Masih aktif, Dok.
um-bb | Perubahan BB | Tanyakan perubahan berat badan | Berat badan tetap, Dok. ;; Berat badannya naik sesuai umur, Dok.
um-nafsu | Nafsu makan | Tanyakan nafsu makan | Nafsu makan biasa, Dok. ;; Makannya biasa, Dok. ;; Menyusu biasa, kuat, Dok.
um-keringat | Keringat malam | Tanyakan keringat malam | Tidak, Dok.
um-tidur | Pola tidur | Tanyakan gangguan tidur | Tidur nyenyak, Dok.
um-adl | Aktivitas harian | Tanyakan kemampuan aktivitas sehari-hari | Masih bisa beraktivitas seperti biasa, Dok.
== Mata
mt-buram | Pandangan kabur | Tanyakan pandangan kabur | Tidak, Dok, pandangan jelas. ;; Tidak ada keluhan melihat, Dok.
mt-merah | Mata merah | Tanyakan mata merah | Tidak merah, Dok.
mt-nyeri | Nyeri mata | Tanyakan nyeri mata | Tidak, Dok.
mt-sekret | Kotoran mata | Tanyakan kotoran atau berair | Tidak ada, Dok.
mt-ganda | Penglihatan ganda | Tanyakan penglihatan ganda | Tidak, Dok.
mt-silau | Silau | Tanyakan silau atau melihat pelangi | Tidak, Dok.
mt-pencetus | Pencetus | Tanyakan pencetus (ruang gelap, obat tetes baru) | Tidak ada pencetus, Dok.
== THT
th-pendengaran | Pendengaran | Tanyakan gangguan pendengaran | Pendengaran baik, Dok.
th-telinga | Nyeri telinga | Tanyakan nyeri atau cairan telinga | Tidak ada, Dok.
th-pilek | Pilek | Tanyakan pilek atau hidung tersumbat | Tidak pilek, Dok.
th-mimisan | Mimisan | Tanyakan mimisan | Tidak pernah, Dok.
th-tenggorok | Nyeri telan | Tanyakan nyeri tenggorok atau nyeri telan | Tidak, Dok.
th-suara | Suara serak | Tanyakan suara serak | Tidak, Dok.
th-sariawan | Bercak mulut | Tanyakan sariawan atau bercak putih di mulut | Tidak ada, Dok.
th-tinitus | Telinga berdenging | Tanyakan telinga berdenging | Tidak, Dok.
th-vertigo | Pusing berputar | Tanyakan pusing berputar | Tidak, Dok.
th-sinus | Nyeri wajah/sinus | Tanyakan nyeri wajah, ingus kental, penciuman | Tidak ada, Dok.
th-skor | Skor gejala hidung | Tanyakan kuesioner gejala hidung (TNSS, NOSE, ESS) | Tidak ada keluhan berarti, Dok.
== Kardiovaskular
kv-nyeridada | Nyeri dada | Tanyakan nyeri dada | Tidak ada nyeri dada, Dok.
kv-berdebar | Berdebar | Tanyakan dada berdebar | Tidak, Dok.
kv-sesakaktivitas | Sesak aktivitas | Tanyakan sesak saat aktivitas | Tidak, Dok, naik tangga kuat. ;; Tidak, Dok, main lari-lari kuat. ;; Tidak, Dok, menyusu tidak terputus-putus.
kv-ortopnea | Ortopnea | Tanyakan sesak saat berbaring dan jumlah bantal | Tidur dengan satu bantal, tidak sesak, Dok.
kv-pnd | Terbangun sesak | Tanyakan terbangun malam karena sesak | Tidak pernah, Dok.
kv-edema | Bengkak kaki | Tanyakan bengkak kaki | Tidak bengkak, Dok.
kv-klaudikasio | Nyeri tungkai jalan | Tanyakan nyeri betis saat berjalan | Tidak, Dok.
kv-sinkop | Pingsan | Tanyakan pingsan | Tidak pernah, Dok.
kv-biru | Kebiruan | Tanyakan bibir atau ujung jari kebiruan | Tidak, Dok.
== Respirasi
rs-batuk | Batuk | Tanyakan batuk | Tidak batuk, Dok.
rs-dahak | Dahak | Tanyakan dahak dan warnanya | Tidak berdahak, Dok.
rs-batukdarah | Batuk darah | Tanyakan batuk darah | Tidak, Dok.
rs-sesak | Sesak napas | Tanyakan sesak napas | Tidak sesak, Dok.
rs-mengi | Mengi | Tanyakan napas berbunyi ngik-ngik | Tidak, Dok.
rs-nyeripleura | Nyeri saat napas | Tanyakan nyeri dada saat menarik napas | Tidak, Dok.
rs-kontaktb | Kontak TB | Tanyakan kontak dengan penderita batuk lama/TB | Tidak ada, Dok.
rs-ngorok | Mendengkur | Tanyakan mendengkur atau henti napas saat tidur | Tidak, Dok.
== Gastrointestinal
gi-mual | Mual | Tanyakan mual | Tidak mual, Dok.
gi-muntah | Muntah | Tanyakan muntah dan isinya | Tidak muntah, Dok. ;; Tidak muntah, Dok. ;; Tidak muntah, gumoh sedikit sesudah menyusu saja, Dok.
gi-nyeriperut | Nyeri perut | Tanyakan nyeri perut | Tidak ada nyeri perut, Dok.
gi-ulu | Nyeri ulu hati | Tanyakan nyeri ulu hati, hubungannya dengan makan | Tidak, Dok.
gi-bab | Pola BAB | Tanyakan frekuensi dan konsistensi BAB | BAB sekali sehari, lembek, Dok. ;; BAB sekali sehari, Dok. ;; BAB 2–3 kali sehari, kuning, lembek, Dok.
gi-diare | Diare | Tanyakan BAB cair | Tidak diare, Dok.
gi-darah | BAB darah | Tanyakan BAB berdarah atau hitam | Tidak, Dok.
gi-konstipasi | Sulit BAB | Tanyakan sulit BAB | Tidak, Dok.
gi-kuning | Kuning | Tanyakan mata atau kulit kuning | Tidak kuning, Dok.
gi-disfagia | Sulit menelan | Tanyakan sulit menelan | Tidak, Dok.
gi-kembung | Kembung | Tanyakan perut kembung atau membesar | Tidak, Dok.
gi-flatus | Kentut | Tanyakan masih bisa kentut | Masih bisa kentut, Dok.
== Genitourinaria
gu-frekuensi | Frekuensi BAK | Tanyakan frekuensi BAK, termasuk malam | BAK 5–6 kali sehari, malam jarang, Dok. ;; BAK biasa, Dok. ;; Popok basah 6–8 kali sehari, Dok.
gu-nyeri | Nyeri BAK | Tanyakan nyeri atau anyang-anyangan | Tidak, Dok.
gu-darah | Kencing darah | Tanyakan kencing merah atau berdarah | Tidak, Dok.
gu-busa | Kencing berbusa | Tanyakan kencing berbusa | Tidak, Dok.
gu-pancaran | Pancaran kencing | Tanyakan pancaran lemah atau mengedan | Lancar, Dok.
gu-volume | Jumlah kencing | Tanyakan jumlah kencing berkurang | Jumlahnya biasa, Dok.
gu-pinggang | Nyeri pinggang | Tanyakan nyeri pinggang | Tidak, Dok.
gu-keputihan | Keputihan/duh | Tanyakan keputihan atau duh dari kelamin | Tidak ada, Dok.
gu-ereksi | Disfungsi ereksi | Tanyakan gangguan ereksi | Tidak ada masalah, Dok. ;; Tidak relevan untuk anak. ;; Tidak relevan untuk bayi.
gu-ipss | Skor IPSS | Tanyakan kuesioner IPSS dan kualitas hidup | Skor IPSS 3, kualitas hidup baik.
== Neurologi
nr-sakitkepala | Sakit kepala | Tanyakan sakit kepala | Tidak sakit kepala, Dok.
nr-kejang | Kejang | Tanyakan kejang | Tidak pernah kejang, Dok.
nr-lemahsisi | Lemah sesisi | Tanyakan kelemahan satu sisi tubuh | Tidak, Dok.
nr-pelo | Bicara pelo | Tanyakan bicara pelo atau mulut mencong | Tidak, Dok.
nr-kesemutan | Kesemutan | Tanyakan kesemutan atau baal | Tidak, Dok.
nr-kesadaran | Penurunan kesadaran | Tanyakan pernah tidak sadar atau mengantuk terus | Tidak, Dok, sadar terus.
nr-penglihatan | Gangguan lapang pandang | Tanyakan pandangan tiba-tiba hilang sebagian | Tidak, Dok.
nr-tremor | Gemetar | Tanyakan tangan gemetar | Tidak, Dok.
nr-kakukuduk | Leher kaku | Tanyakan leher kaku | Tidak, Dok.
nr-trauma | Trauma kepala | Tanyakan riwayat benturan kepala | Tidak ada, Dok.
== Hematologi
hm-pucat | Pucat | Tanyakan tampak pucat | Tidak pucat, Dok.
hm-perdarahan | Mudah berdarah | Tanyakan gusi berdarah atau sulit berhenti berdarah | Tidak, Dok.
hm-memar | Mudah memar | Tanyakan lebam tanpa sebab | Tidak, Dok.
hm-benjolan | Benjolan | Tanyakan benjolan di leher, ketiak, lipat paha | Tidak ada, Dok.
hm-transfusi | Riwayat transfusi | Tanyakan riwayat transfusi | Belum pernah, Dok.
== Endokrin
en-haus | Sering haus | Tanyakan sering haus | Tidak, Dok.
en-poliuri | Sering kencing | Tanyakan banyak kencing | Tidak, Dok.
en-lapar | Sering lapar | Tanyakan cepat lapar | Tidak, Dok.
en-panas | Tidak tahan panas | Tanyakan tidak tahan panas atau dingin | Tidak, Dok.
en-leher | Benjolan leher | Tanyakan benjolan di leher depan | Tidak ada, Dok.
en-luka | Luka sulit sembuh | Tanyakan luka lama sembuh | Tidak, Dok.
en-hipo | Gejala hipoglikemia | Tanyakan keringat dingin, gemetar, lapar mendadak | Tidak pernah, Dok.
== Kulit
kl-ruam | Ruam | Tanyakan ruam atau bercak | Tidak ada ruam, Dok.
kl-gatal | Gatal | Tanyakan gatal | Tidak gatal, Dok.
kl-luka | Luka | Tanyakan luka di kulit | Tidak ada luka, Dok.
kl-rambut | Rambut rontok | Tanyakan rambut rontok | Tidak, Dok.
kl-kuku | Kelainan kuku | Tanyakan perubahan kuku | Tidak, Dok.
kl-bercak | Bercak mati rasa | Tanyakan bercak kulit yang mati rasa | Tidak ada, Dok.
== Muskuloskeletal
ms-sendi | Nyeri sendi | Tanyakan nyeri sendi dan sendi mana | Tidak, Dok.
ms-bengkak | Sendi bengkak | Tanyakan sendi bengkak atau merah | Tidak, Dok.
ms-kaku | Kaku pagi | Tanyakan kaku sendi pagi hari dan lamanya | Tidak, Dok.
ms-punggung | Nyeri punggung | Tanyakan nyeri punggung atau pinggang bawah | Tidak, Dok.
ms-otot | Nyeri otot | Tanyakan nyeri otot | Tidak, Dok.
ms-trauma | Riwayat trauma | Tanyakan jatuh atau cedera | Tidak ada, Dok.
ms-gerak | Keterbatasan gerak | Tanyakan sulit menggerakkan anggota gerak | Tidak, Dok.
== Alergi/imun
ai-gatal | Biduran | Tanyakan biduran atau bentol gatal | Tidak, Dok.
ai-bengkak | Bengkak bibir/mata | Tanyakan bengkak bibir, kelopak mata | Tidak, Dok.
ai-atopi | Atopi | Tanyakan asma, eksim, rinitis alergi | Tidak ada, Dok.
ai-pemicu | Pemicu alergi | Tanyakan pemicu (makanan, debu, obat, sengatan) | Tidak tahu ada pemicu, Dok.
ai-infeksi | Infeksi berulang | Tanyakan sering sakit atau infeksi berulang | Tidak, Dok.
ai-hiv | Faktor risiko HIV | Tanyakan perilaku berisiko, jarum suntik, transfusi | Tidak ada, Dok. ;; Tidak ada, Dok. ;; Ibunya sehat, tidak ada risiko, Dok.
== Psikiatri
ps-mood | Suasana hati | Tanyakan sedih atau kehilangan minat | Biasa saja, Dok.
ps-cemas | Cemas | Tanyakan cemas atau khawatir berlebihan | Agak khawatir dengan sakitnya saja, Dok.
ps-tidur | Sulit tidur | Tanyakan sulit tidur atau terbangun dini | Tidak, Dok.
ps-halusinasi | Halusinasi | Tanyakan mendengar suara atau melihat hal yang orang lain tidak lihat | Tidak, Dok.
ps-bunuhdiri | Ide bunuh diri | Tanyakan pikiran menyakiti diri | Tidak, Dok.
ps-stres | Stresor | Tanyakan masalah keluarga, pekerjaan, sekolah | Tidak ada masalah besar, Dok.
ps-harapan | Kekhawatiran | Tanyakan kekhawatiran dan harapan pasien | Ingin tahu sakit saya apa dan bagaimana mengobatinya, Dok.
== Obstetri-ginekologi
og-haid | Riwayat haid | Tanyakan menarche, siklus, HPHT | Haid teratur tiap bulan, Dok. ;; Belum relevan. ;; Belum relevan.
og-menopause | Menopause | Tanyakan sudah menopause | Belum, Dok. ;; Belum relevan. ;; Belum relevan.
og-hamil | Kemungkinan hamil | Tanyakan kemungkinan hamil, telat haid | Tidak sedang hamil, Dok. ;; Belum relevan. ;; Belum relevan.
og-paritas | Paritas | Tanyakan jumlah kehamilan, persalinan, keguguran | Anak dua, lahir normal, Dok. ;; Belum relevan. ;; Belum relevan.
og-bblahir | BB bayi dilahirkan | Tanyakan berat bayi yang pernah dilahirkan | Berat anak-anak saya sekitar 3 kilo, Dok. ;; Belum relevan. ;; Belum relevan.
og-kb | Kontrasepsi | Tanyakan kontrasepsi | Pakai KB suntik, Dok. ;; Belum relevan. ;; Belum relevan.
og-perdarahan | Perdarahan vagina | Tanyakan perdarahan di luar haid | Tidak, Dok. ;; Belum relevan. ;; Belum relevan.
og-jaringan | Keluar jaringan | Tanyakan keluar jaringan atau gumpalan dari jalan lahir | Tidak ada, Dok.
og-anc | Antenatal | Tanyakan pemeriksaan kehamilan (ANC) | Tidak sedang hamil, Dok. ;; Belum relevan. ;; Ibu rutin periksa ke bidan waktu hamil, Dok.
og-gerakjanin | Gerak janin | Tanyakan gerak janin | Tidak sedang hamil, Dok. ;; Belum relevan. ;; Belum relevan.
og-kelahiran | Riwayat kelahiran | Tanyakan riwayat kelahiran (cukup bulan, cara, BBL) | Lahir normal cukup bulan, Dok. ;; Lahir normal cukup bulan, berat 3 kilo, langsung menangis, Dok.
== Tumbuh-kembang
tk-motorik | Motorik | Tanyakan perkembangan motorik | Tidak relevan untuk dewasa. ;; Sesuai teman sebayanya, Dok. ;; Sudah bisa sesuai umurnya, Dok.
tk-bicara | Bicara | Tanyakan perkembangan bicara dan bahasa | Tidak relevan untuk dewasa. ;; Bicara lancar sesuai umur, Dok. ;; Sudah mengoceh sesuai umurnya, Dok.
tk-sosial | Sosial | Tanyakan interaksi sosial | Tidak relevan untuk dewasa. ;; Main dengan teman biasa, Dok. ;; Sudah senyum dan menatap, Dok.
tk-kms | Kurva BB (KMS) | Tanyakan grafik BB di buku KIA/KMS | Tidak relevan untuk dewasa. ;; Garis di buku KIA naik terus, Dok.
tk-asi | ASI/makan | Tanyakan riwayat ASI dan MPASI | Tidak relevan untuk dewasa. ;; ASI eksklusif 6 bulan, sekarang makan menu keluarga, Dok. ;; ASI saja, kuat menyusu, Dok.
tk-mpasi | Riwayat MPASI | Tanyakan usia mulai, jenis, frekuensi MPASI | Mulai 6 bulan, bubur sesuai usia 3 kali sehari, Dok. ;; Mulai 6 bulan, bubur sesuai usia 3 kali sehari, Dok. ;; Mulai 6 bulan, bubur sesuai usia, Dok.
tk-sekolah | Prestasi sekolah | Tanyakan prestasi sekolah | Tidak relevan untuk dewasa. ;; Di sekolah biasa saja, naik kelas terus, Dok. ;; Belum sekolah.
== Riwayat penyakit dahulu
rpd-ht | Hipertensi | Tanyakan riwayat darah tinggi | Tidak pernah dibilang darah tinggi, Dok. ;; Tidak pernah, Dok.
rpd-dm | Diabetes | Tanyakan riwayat kencing manis | Tidak pernah, Dok. Gula belum pernah dicek. ;; Tidak pernah, Dok.
rpd-jantung | Penyakit jantung | Tanyakan riwayat sakit jantung | Tidak pernah, Dok.
rpd-stroke | Stroke | Tanyakan riwayat stroke | Tidak pernah, Dok.
rpd-asma | Asma | Tanyakan riwayat asma | Tidak ada, Dok.
rpd-tb | TB | Tanyakan riwayat TB atau minum obat 6 bulan | Tidak pernah, Dok.
rpd-ginjal | Penyakit ginjal | Tanyakan riwayat sakit ginjal | Tidak pernah, Dok.
rpd-hati | Penyakit hati | Tanyakan riwayat sakit kuning atau hati | Tidak pernah, Dok.
rpd-kolesterol | Kolesterol | Tanyakan riwayat kolesterol tinggi | Belum pernah dicek, Dok. ;; Tidak pernah, Dok.
rpd-operasi | Operasi | Tanyakan riwayat operasi | Belum pernah dioperasi, Dok.
rpd-rawat | Rawat inap | Tanyakan riwayat dirawat di RS | Belum pernah dirawat, Dok.
rpd-kejang | Kejang demam | Tanyakan riwayat kejang, termasuk kejang demam | Tidak pernah, Dok.
== Riwayat penyakit keluarga
rpk-dm | Diabetes keluarga | Tanyakan keluarga dengan kencing manis | Tidak ada, Dok.
rpk-ht | Hipertensi keluarga | Tanyakan keluarga dengan darah tinggi | Tidak ada, Dok.
rpk-jantung | Jantung keluarga | Tanyakan keluarga dengan sakit jantung atau meninggal mendadak | Tidak ada, Dok.
rpk-kanker | Kanker keluarga | Tanyakan keluarga dengan kanker | Tidak ada, Dok.
rpk-atopi | Alergi keluarga | Tanyakan keluarga dengan asma atau alergi | Tidak ada, Dok.
rpk-serupa | Keluhan serupa | Tanyakan keluarga atau tetangga dengan keluhan serupa | Tidak ada, Dok.
rpk-tb | TB keluarga | Tanyakan keluarga serumah yang batuk lama | Tidak ada, Dok.
rpk-mata | Penyakit mata keluarga | Tanyakan keluarga dengan glaukoma atau penyakit mata | Tidak ada, Dok.
== Sosial-ekonomi
so-pekerjaan | Pekerjaan | Tanyakan pekerjaan | Karyawan swasta, Dok. ;; Masih sekolah, Dok. ;; Di rumah dengan ibunya, Dok.
so-tinggal | Tinggal dengan | Tanyakan tinggal dengan siapa dan kondisi rumah | Tinggal dengan keluarga, rumah permanen, Dok. ;; Tinggal dengan orang tua, Dok.
so-biaya | Pembiayaan | Tanyakan pembiayaan (BPJS) | Pakai BPJS, Dok.
so-lingkungan | Lingkungan | Tanyakan sanitasi, air minum, lingkungan | Air PAM, lingkungan bersih, Dok.
so-pendidikan | Pendidikan | Tanyakan pendidikan terakhir | SMA, Dok. ;; Masih sekolah, Dok. ;; Belum sekolah.
so-perjalanan | Perjalanan | Tanyakan bepergian ke daerah endemis | Tidak bepergian, Dok.
== Kebiasaan
kb-rokok | Merokok | Tanyakan merokok (batang/hari, lama) | Tidak merokok, Dok. ;; Tidak, Dok. Di rumah juga tidak ada yang merokok.
kb-alkohol | Alkohol | Tanyakan minum alkohol | Tidak, Dok. ;; Tidak, Dok.
kb-olahraga | Olahraga | Tanyakan aktivitas fisik dan olahraga | Jalan pagi kadang-kadang, Dok. ;; Main di luar tiap hari, Dok. ;; Tidak relevan.
kb-makan | Pola makan | Tanyakan pola makan | Makan tiga kali sehari, biasa, Dok. ;; Makan tiga kali sehari, Dok. ;; ASI, Dok.
kb-narkoba | NAPZA | Tanyakan penggunaan NAPZA | Tidak, Dok. ;; Tidak, Dok. ;; Tidak relevan.
kb-seks | Perilaku seksual | Tanyakan perilaku seksual berisiko | Tidak ada, Dok. ;; Tidak relevan. ;; Tidak relevan.
kb-higiene | Kebiasaan higiene | Tanyakan cara membersihkan area kelamin dan jenis pakaian | Biasa saja, Dok, mandi dua kali sehari.
== Obat dan alergi
ob-rutin | Obat rutin | Tanyakan obat rutin | Tidak minum obat rutin, Dok.
ob-keluhan | Obat untuk keluhan ini | Tanyakan obat yang sudah diminum untuk keluhan ini | Belum minum obat apa-apa, Dok.
ob-jamu | Jamu | Tanyakan jamu atau suplemen | Tidak, Dok.
ob-alergi | Alergi obat | Tanyakan alergi obat atau makanan | Tidak ada alergi, Dok.
ob-kepatuhan | Kepatuhan | Tanyakan kepatuhan minum obat | Tidak ada obat rutin, Dok.
ob-pde5 | Obat kuat | Tanyakan obat kuat (sildenafil/tadalafil) | Tidak, Dok. ;; Tidak relevan. ;; Tidak relevan.
== Imunisasi
im-dasar | Imunisasi dasar | Tanyakan imunisasi dasar | Seingat saya lengkap waktu kecil, Dok. ;; Lengkap sesuai buku KIA, Dok. ;; Sesuai jadwal di buku KIA, Dok.
im-lanjutan | Imunisasi lanjutan | Tanyakan imunisasi lanjutan dan dewasa | Belum pernah imunisasi dewasa, Dok. ;; Ikut imunisasi di sekolah, Dok. ;; Belum waktunya, Dok.
im-tt | Imunisasi TT | Tanyakan imunisasi tetanus | Lupa, Dok. ;; Lengkap waktu sekolah, Dok. ;; Belum waktunya, Dok.
`;

export default baris(T).map(([grup, [id, label, aksi, jawab]]) => ({ id, grup, label, aksi, jawab: perUsia(jawab) }));
