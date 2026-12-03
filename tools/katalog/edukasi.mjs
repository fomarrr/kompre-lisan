// Education catalog: statements told to the patient or family, grouped by category.
// Line: id | short label | statement (shown as the action) | jenis (optional: mitos/keliru/berlebihan) | reason (required with jenis)
// Myth and wrong items sit inside the normal categories so the list does not give them away. A case marks the required
// items (kunci) and may re-grade any item (salah/berbahaya/berlebihan/netral) with its own reason.
import { baris } from "./bangun.mjs";

const T = `
== Penyakit dan prognosis
peny-diagnosis | Diagnosis | Jelaskan nama penyakit dan penyebabnya dengan bahasa awam
peny-perjalanan | Proses penyakit | Jelaskan bagaimana penyakit terjadi (mis. degeneratif, infeksi, sumbatan)
peny-faktor-risiko | Faktor risiko | Jelaskan faktor risiko yang dimiliki pasien
peny-komplikasi | Komplikasi | Jelaskan komplikasi bila tidak diobati atau terlambat ditangani
peny-prognosis | Prognosis | Jelaskan prognosis dan kemungkinan berulang
peny-kronik | Penyakit kronik | Jelaskan bahwa penyakit ini kronik dan perlu pengobatan serta kontrol jangka panjang
peny-gawat | Kegawatan | Jelaskan bahwa ini kondisi gawat darurat yang harus segera ditangani
peny-rawat | Rawat inap | Jelaskan perlunya rawat inap
peny-tindakan | Rencana tindakan | Jelaskan rencana tindakan atau operasi beserta manfaat dan risikonya
peny-consent | Persetujuan | Minta persetujuan tindakan (informed consent) setelah penjelasan
peny-penolakan | Penolakan | Bila menolak, jelaskan risikonya dan minta tanda tangan penolakan tindakan
peny-penularan | Penularan | Jelaskan cara penularan dan hal yang tidak menularkan
peny-hamil | Kehamilan | Jelaskan pengaruh penyakit dan pengobatannya pada kehamilan dan janin
peny-emosional | Dukungan emosional | Beri dukungan emosional dan kesempatan bertanya
peny-bahasa | Bahasa awam | Sampaikan kondisi dengan bahasa awam, tanpa istilah medis
m-masuk-angin | Masuk angin | Keluhan ini karena masuk angin atau angin malam, cukup dikerok | mitos | Keluhan punya penyebab medis yang perlu diobati; kerokan tidak mengobati penyebabnya.
m-panas-dalam | Panas dalam | Keluhan ini karena panas dalam, cukup minum air kelapa | mitos | "Panas dalam" bukan diagnosis; penyebab sebenarnya perlu diperiksa dan diobati.
m-gaib | Guna-guna | Penyakit ini karena guna-guna atau gangguan makhluk halus | mitos | Ada penyebab medis yang bisa diperiksa dan diobati; keyakinan ini menunda pengobatan.
m-keturunan | Keturunan | Penyakit infeksi ini diturunkan dari orang tua | mitos | Infeksi ditularkan, bukan diturunkan; keluarga serumah tertular karena kontak.
m-pantangan-hamil | Pantangan hamil | Kelainan ini terjadi karena ibu melanggar pantangan atau terlalu banyak bekerja saat hamil | mitos | Tidak ada hubungan dengan pantangan; menyalahkan ibu menambah beban tanpa dasar.
m-makanan-penyebab | Makanan pemicu | Penyakit ini karena makan biji cabai, jambu, atau nanas | mitos | Tidak terbukti menjadi penyebab.
m-duduk-dingin | Duduk di lantai | Penyakit ini karena sering duduk di lantai dingin | mitos | Tidak terbukti; faktor risiko sebenarnya adalah konstipasi, mengedan, dan kurang serat.
m-tanda-janin | Tanda janin | Keluhan saat hamil menandakan jenis kelamin bayi | mitos | Keluhan tidak berhubungan dengan jenis kelamin janin.
m-kejang-bodoh | Kejang merusak otak | Kejang demam merusak otak dan membuat anak bodoh | mitos | Kejang demam sederhana tidak merusak otak dan prognosisnya baik.
m-alergi-hilang | Alergi pasti hilang | Alergi ini akan hilang sendiri atau sembuh total dengan obat sebulan | mitos | Alergi dikendalikan dengan menghindari pencetus; obat meredakan, tidak menyembuhkan total.
m-tidak-berbahaya | Tidak berbahaya | Penyakit ini tidak berbahaya selama tidak terasa nyeri | keliru | Tidak nyeri bukan berarti aman; komplikasi dapat berjalan diam-diam.
m-sembuh-sendiri | Hilang sendiri | Penyakit ini akan hilang sendiri, tidak perlu berobat ke RS | keliru | Tanpa penanganan, penyakit dapat memburuk dan menimbulkan komplikasi.
m-benjolan-jinak | Benjolan jinak | Benjolan yang tidak nyeri pasti jinak, tidak perlu diperiksa | keliru | Keganasan sering tidak nyeri; benjolan perlu dievaluasi.
m-tular-sentuh | Tertular sentuhan | Makan bersama, bersalaman, atau berbagi alat makan bisa menularkan penyakit ini | mitos | Tidak menular lewat kontak sosial sehari-hari (mis. HIV).
m-tidak-menular | Tidak menular | Penyakit ini tidak menular, jadi keluarga tidak perlu masker atau diperiksa | keliru | Kontak serumah berisiko tertular dan perlu diperiksa.
m-hiv-sembuh | HIV sembuh | HIV bisa sembuh total dengan obat beberapa bulan atau jamu | mitos | HIV belum bisa disembuhkan; ARV diminum seumur hidup untuk menekan virus.
m-tidak-boleh-hamil | Tidak boleh hamil | Setelah kejadian ini ibu tidak boleh hamil lagi selamanya | keliru | Kehamilan berikutnya umumnya bisa direncanakan dengan aman.
m-pasti-operasi | Pasti operasi | Penyakit ini pasti harus dioperasi sekarang juga | keliru | Banyak kasus ditangani konservatif dulu; operasi sesuai indikasi.
m-antibiotik-cukup | Cukup antibiotik | Cukup minum antibiotik, tindakan atau operasi tidak perlu | keliru | Antibiotik tidak menggantikan tindakan yang diindikasikan.
m-cukup-istirahat | Cukup istirahat | Cukup istirahat di rumah, besok juga membaik | keliru | Menunda penanganan memperburuk kondisi.
m-hanya-maag | Hanya maag | Keluhan ini kemungkinan hanya maag, cukup minum obat lambung | keliru | Keluhan dan temuan menunjukkan penyakit yang lebih serius; menyebutnya maag menunda terapi.
m-kdrt-pribadi | Urusan pribadi | Kekerasan dalam rumah tangga adalah urusan pribadi suami-istri, tidak perlu dibicarakan | mitos | KDRT adalah tindak pidana; korban berhak dilindungi dan didampingi.
m-benda-keluar | Keluar sendiri | Benda asing di dalam tubuh akan keluar sendiri | mitos | Benda asing perlu dievaluasi dan dikeluarkan sesuai indikasi.
m-organ-lain-aman | Sisi lain aman | Organ di sisi lain pasti aman, tidak perlu diperiksa | keliru | Sisi lain berisiko mengalami hal yang sama dan perlu diperiksa.
== Obat dan kepatuhan
obat-rutin | Minum rutin | Minum obat rutin setiap hari sesuai jadwal walaupun tidak ada keluhan
obat-habiskan | Habiskan antibiotik | Habiskan antibiotik atau obat sesuai lama yang diresepkan
obat-cara | Cara minum | Jelaskan cara dan waktu minum obat (sebelum atau sesudah makan, perut kosong)
obat-efek-samping | Efek samping | Jelaskan efek samping yang wajar dan yang perlu diwaspadai
obat-jangan-henti | Jangan berhenti sendiri | Jangan menghentikan atau mengubah dosis obat tanpa konsultasi
obat-pmo | Pengawas minum obat | Tunjuk pengawas minum obat dan rencanakan tempat serta jam minum obat
obat-semprot | Obat semprot | Ajarkan cara memakai obat semprot hidung atau inhaler
obat-cuci-hidung | Cuci hidung | Ajarkan cuci hidung dengan NaCl 0,9%
obat-tetes | Obat tetes | Ajarkan cara memakai obat tetes mata atau telinga
obat-rektal | Obat rektal | Ajarkan kapan dan cara memberi obat lewat dubur di rumah
obat-tanpa-resep | Obat tanpa resep | Jangan membeli atau meneruskan obat (mis. steroid) tanpa resep dokter
obat-besi | Tablet besi | Minum tablet tambah darah rutin; mual, sulit BAB, dan BAB hitam bisa terjadi
obat-oralit | Oralit | Beri oralit sesuai takaran setiap kali diare atau muntah
obat-interaksi | Interaksi obat | Jelaskan obat yang tidak boleh diminum bersamaan
obat-pantau-lab | Pemantauan lab | Jelaskan jadwal pemeriksaan lab untuk memantau pengobatan dan efek samping
m-obat-saat-gejala | Minum saat gejala | Obat darah tinggi atau gula cukup diminum saat ada keluhan | keliru | Obat penyakit kronik diminum rutin; tekanan darah atau gula tinggi sering tanpa gejala tetapi tetap merusak organ.
m-henti-sehat | Berhenti saat sehat | Obat boleh dihentikan begitu badan terasa sehat | keliru | Menghentikan obat sendiri membuat penyakit kambuh atau kuman kebal obat.
m-antibiotik-henti | Antibiotik dihentikan | Antibiotik dihentikan begitu demam turun | keliru | Antibiotik dihabiskan sesuai lama terapi agar tidak kambuh dan resisten.
m-jamu-ganti | Jamu pengganti | Jamu, herbal, jus, atau suplemen bisa menggantikan obat dokter | mitos | Tidak ada bukti dapat menggantikan obat; menunda terapi yang efektif.
m-obat-warung | Obat warung | Obat warung (pegal linu, antidiare, tetes mata merah) boleh dipakai rutin | keliru | Obat bebas tanpa pengawasan bisa menutupi gejala, berinteraksi, atau mengandung steroid tersembunyi.
m-steroid-semprot | Steroid semprot berbahaya | Obat semprot hidung steroid membuat kecanduan dan menghambat pertumbuhan | mitos | Steroid intranasal dosis anjuran aman dengan efek sistemik minimal.
m-besi-bahaya | Tablet besi berbahaya | Tablet besi membuat bayi terlalu besar; BAB hitam berarti perdarahan sehingga obat dihentikan | mitos | BAB hitam wajar saat minum besi; anemia justru membahayakan ibu dan janin.
m-diuretik-henti | Obat jantung dihentikan | Obat jantung dan obat kencing dihentikan begitu bengkak hilang | keliru | Obat gagal jantung diteruskan untuk mencegah kekambuhan dan rawat ulang.
m-obat-kuat | Obat kuat | Boleh minum obat kuat (sildenafil) kapan saja | keliru | Berbahaya bersama nitrat dan pada penyakit jantung tertentu.
m-antihistamin-cukup | Cukup antihistamin | Bila sesak atau bengkak alergi muncul lagi, cukup minum antihistamin di rumah | keliru | Reaksi berat butuh adrenalin dan pertolongan segera di fasilitas kesehatan.
m-oralit-teh | Pengganti oralit | Larutan teh dan garam cukup sebagai pengganti oralit | mitos | Komposisinya tidak sesuai; gunakan oralit.
m-oralit-sekaligus | Oralit sekaligus | Oralit diminum sekaligus banyak supaya cepat pulih | keliru | Diberikan sedikit-sedikit tetapi sering agar tidak muntah.
m-obat-hamil | Semua obat berbahaya | Semua obat berbahaya bagi janin, tunggu sampai melahirkan | keliru | Banyak obat aman saat hamil; penyakit yang tidak diobati justru membahayakan janin.
m-panas-suntik | Panas = alergi | Rasa panas setelah suntikan berarti alergi, minta obatnya dihentikan | keliru | Rasa panas atau hangat sesaat adalah efek yang wajar pada obat tertentu, bukan alergi.
m-pil-warung | Pil warung aman | Pil yang dijual bebas di warung pasti aman | mitos | Obat tanpa izin edar dapat mengandung steroid atau zat berbahaya.
== Gaya hidup dan diet
gh-diet-gizi | Diet seimbang | Makan gizi seimbang sesuai kebutuhan kalori
gh-rendah-garam | Rendah garam | Batasi garam (kurang dari 1 sendok teh sehari) dan makanan asin
gh-rendah-lemak | Rendah lemak | Kurangi lemak jenuh, gorengan, dan jeroan
gh-rendah-gula | Batasi gula | Batasi gula dan makanan atau minuman manis
gh-serat | Tinggi serat | Makan tinggi serat (sayur, buah, kacang) 25–30 g sehari
gh-minum-cukup | Minum cukup | Minum air cukup 6–8 gelas sehari
gh-batas-cairan | Batasi cairan | Batasi asupan cairan sesuai anjuran dokter
gh-tkpt | Tinggi kalori-protein | Makan tinggi kalori dan protein untuk penyembuhan
gh-besi | Sumber zat besi | Makan daging merah, hati, sayur hijau, dan buah sumber vitamin C; hindari teh dan kopi saat minum obat
gh-sering | Porsi kecil sering | Makan porsi kecil tetapi sering, makanan lunak yang mudah dicerna
gh-berat-badan | Turunkan berat badan | Turunkan berat badan bertahap sampai ideal
gh-olahraga | Aktivitas fisik | Aktivitas fisik teratur intensitas sedang 30 menit, 5 kali seminggu
gh-low-impact | Latihan sendi | Latihan low-impact dan penguatan otot paha
gh-latih-gerak | Latihan gerak | Latih gerak anggota tubuh agar tidak kaku
gh-rokok | Berhenti merokok | Berhenti merokok dan hindari asap rokok
gh-alkohol | Alkohol | Hindari alkohol
gh-istirahat | Istirahat cukup | Istirahat cukup dan kelola stres
gh-bab | Kebiasaan BAB | Jangan menahan BAB, hindari mengedan dan duduk lama di toilet
gh-bak | Kebiasaan BAK | Jangan menahan BAK
gh-pencetus | Hindari pencetus | Kenali dan hindari pencetus (alergen, makanan, obat)
gh-lingkungan | Lingkungan rumah | Bersihkan rumah dari debu dan tungau, bersihkan filter AC, jaga ventilasi
gh-awetan | Makanan diawetkan | Hindari ikan asin, makanan dibakar, dan makanan kaleng
gh-seks-aman | Seks aman | Perilaku seksual aman (ABCD): setia pada pasangan dan memakai kondom
gh-pakaian | Pakaian | Hindari pakaian ketat dan bahan iritan; jaga area tetap kering
gh-phbs | PHBS | Cuci tangan pakai sabun, air minum dimasak, BAB di jamban
gh-apd | Pelindung kerja | Pakai alat pelindung diri saat bekerja
m-minum-banyak | Minum sebanyak-banyaknya | Minum air sebanyak-banyaknya, minimal 3 liter sehari, supaya ginjal bersih | keliru | Pada gagal jantung atau ginjal cairan justru dibatasi.
m-garam-alami | Garam alami | Garam laut atau garam himalaya aman dipakai bebas | mitos | Semua garam mengandung natrium; asupan tetap dibatasi.
m-pantang-total | Pantang total | Pantang garam total dan jangan minum agar bengkak cepat hilang | mitos | Tidak sesuai anjuran; berisiko dehidrasi dan gangguan elektrolit.
m-makan-asin | Makan asin | Perbanyak makan asin supaya badan kuat | mitos | Garam memperberat retensi cairan dan tekanan darah.
m-manis-bebas | Manis bebas | Durian, tape, dan makanan manis boleh dimakan sepuasnya | mitos | Makanan tinggi gula dan "beralkohol" memperburuk kontrol penyakit metabolik.
m-jus-ajaib | Jus ajaib | Air kelapa muda atau jus tertentu tiap hari pasti menyembuhkan penyakit ini | mitos | Tidak ada bukti; boleh sebagai bagian diet sehat, bukan pengobatan.
m-ceker | Ceker ayam | Banyak makan ceker ayam untuk mengganti tulang rawan | mitos | Tidak terbukti memperbaiki tulang rawan.
m-pantang-protein | Pantang ikan-telur | Ibu hamil, ibu menyusui, atau bayi harus pantang ikan dan telur | mitos | Ikan dan telur adalah sumber protein penting dan tidak menyebabkan cacingan.
m-es-gorengan | Es dan gorengan | Alergi dan bersin karena minum es dan makan gorengan | mitos | Pencetus alergi adalah alergen (tungau, debu, bulu), bukan es atau gorengan.
m-puasa-diare | Puasa saat diare | Saat diare jangan diberi makan atau ASI agar usus istirahat | keliru | Makan dan ASI diteruskan untuk mencegah dehidrasi dan malnutrisi.
m-skm | Susu kental manis | Susu kental manis cukup sebagai pengganti susu | keliru | Susu kental manis tinggi gula dan rendah protein, bukan susu pertumbuhan.
m-asi-tidak-bergizi | ASI tidak bergizi | ASI ibu bekerja sudah tidak bergizi, ganti saja dengan formula | mitos | ASI tetap bergizi dan dapat diperah serta disimpan.
m-kurus-keturunan | Kurus keturunan | Anak kurus karena keturunan, nanti gemuk sendiri | mitos | Gizi kurang perlu ditangani; pertumbuhan tidak membaik sendiri.
m-olahraga-berat | Olahraga berat | Segera kembali bekerja berat dan olahraga keras untuk melatih tubuh | mitos | Aktivitas ditingkatkan bertahap sesuai kondisi; aktivitas berat terlalu cepat berbahaya.
m-gula-alami | Gula alami | Gula aren, madu, atau gula batu aman dikonsumsi bebas | mitos | Tetap gula sederhana yang menaikkan glukosa darah.
m-buah-bebas | Buah bebas | Buah boleh dimakan sebanyak-banyaknya karena manisnya alami | mitos | Buah tetap mengandung gula; porsinya diatur dalam jatah kalori.
b-makan-besar | Makan besar | Anak harus makan 6 kali makan besar sehari agar cepat gemuk | berlebihan | Jadwal makan 3 kali utama dan 2–3 kali selingan; porsi berlebihan memicu muntah dan menolak makan.
b-diet-ketat | Diet ketat | Anak harus diet ketat dan berhenti sekolah sampai kurus | berlebihan | Penurunan berat badan anak bertahap tanpa mengganggu sekolah dan tumbuh kembang.
== Tanda bahaya dan kapan kembali
bahaya-umum | Tanda bahaya | Kembali segera bila keluhan memberat atau muncul tanda bahaya
bahaya-sesak | Sesak | Segera ke IGD bila sesak, nyeri dada, atau batuk malam memberat
bahaya-stroke | Tanda stroke | Kenali tanda stroke (wajah mencong, lemah sesisi, bicara pelo) dan segera ke RS
bahaya-perdarahan | Perdarahan | Segera kembali bila terjadi perdarahan banyak
bahaya-infeksi | Tanda infeksi | Segera kembali bila demam tinggi, luka berbau, bernanah, atau bengkak
bahaya-dehidrasi | Dehidrasi | Kenali tanda dehidrasi (malas minum, lemas, jarang kencing) dan segera kembali
bahaya-kejang | Kejang | Ke RS bila kejang 5 menit atau lebih, berulang, sesisi, atau anak tidak sadar
bahaya-anafilaksis | Anafilaksis | Kenali tanda anafilaksis dan pertolongan awalnya
bahaya-krisis-adrenal | Krisis adrenal | Segera ke IGD bila lemas berat, muntah, atau pingsan
bahaya-hamil | Tanda bahaya hamil | Kenali tanda bahaya kehamilan (nyeri kepala hebat, pandangan kabur, perdarahan, gerak janin berkurang)
bahaya-ginjal | Tidak kencing | Segera kembali bila tidak kencing, nyeri hebat, atau kencing darah banyak
bahaya-mata | Mata memburuk | Segera kembali bila mata makin merah, nyeri, atau penglihatan menurun
bahaya-telinga | Telinga | Segera kembali bila keluar cairan atau bengkak di belakang telinga
kontrol-rutin | Kontrol rutin | Kontrol rutin sesuai jadwal
kontrol-evaluasi | Evaluasi terapi | Jelaskan jadwal evaluasi hasil pengobatan (mis. dahak, HbA1c, pencitraan)
kontrol-bb | Pantau berat badan | Timbang berat badan berkala dan catat
== Perawatan khusus
rawat-kaki | Perawatan kaki | Periksa kaki tiap hari, pakai alas kaki, potong kuku lurus
rawat-luka | Perawatan luka | Jaga luka atau balutan tetap bersih dan kering, ganti sesuai anjuran
rawat-luka-bakar | Pertolongan luka bakar | Dinginkan luka bakar dengan air mengalir; jangan olesi bahan rumah tangga atau pecahkan lepuh
rawat-asi | Menyusui | Ajarkan posisi dan pelekatan menyusui yang benar
rawat-asi-cukup | Kecukupan ASI | Kenali tanda lapar bayi, kosongkan payudara bergantian, nilai kecukupan ASI
rawat-asi-perah | ASI perah | Ajarkan memerah dan menyimpan ASI perah sesuai daya tahannya
rawat-makan-anak | Makanan anak | Ajarkan menyiapkan dan memberi makanan atau formula sesuai usia
rawat-dot | Teknik minum bayi | Ajarkan posisi tegak dan dot khusus saat memberi minum
rawat-sendawa | Sendawa | Tegakkan dan sendawakan bayi setelah minum
rawat-tersedak | Tersedak | Siapkan alat isap dan waspadai tersedak
rawat-catat-minum | Catat minum | Catat lama dan frekuensi minum atau makan
rawat-kejang | Saat kejang | Saat kejang: tetap tenang, miringkan, longgarkan pakaian, jangan masukkan apa pun ke mulut
rawat-catat-kejang | Catat kejang | Ukur suhu, catat lama dan pola kejang, rekam video bila bisa
rawat-imunisasi | Imunisasi | Lengkapi atau kejar imunisasi yang tertinggal
rawat-stimulasi | Stimulasi | Lakukan stimulasi tumbuh kembang sesuai usia
rawat-kulit | Perawatan kulit | Jangan menggaruk, potong kuku pendek, pakai pelembap
rawat-mata | Kebersihan mata | Jangan mengucek mata, cuci tangan sebelum menyentuh mata, jangan berbagi handuk
rawat-telinga | Kebersihan telinga | Jangan memasukkan air atau benda apa pun ke telinga
rawat-rendam | Rendam duduk | Rendam duduk air hangat 10–15 menit, 2–3 kali sehari
rawat-saring-urin | Saring urin | Saring urin untuk menampung batu yang keluar
rawat-alat-bantu | Alat bantu | Pakai alat bantu jalan dan pelindung sendi
rawat-anc | Periksa hamil | Periksa kehamilan rutin dan ikut kelas ibu hamil
rawat-kb | Kontrasepsi | Rencanakan kontrasepsi dan jarak kehamilan berikutnya
rawat-selang | Selang dan kateter | Jaga selang atau kateter, jangan dicabut sendiri
rawat-dampingi | Pendampingan anak | Dampingi anak saat olahraga atau aktivitas berisiko
m-oles-bahan | Oles bahan rumah | Luka atau bengkak cukup diolesi pasta gigi, mentega, atau minyak kayu putih | mitos | Bahan rumah tangga tidak mengobati dan dapat memperparah luka atau menunda pertolongan.
m-pecah-lepuh | Pecahkan lepuh | Lepuh harus dipecahkan supaya cairannya keluar dan cepat kering | keliru | Lepuh utuh melindungi luka dari infeksi.
m-tetes-alami | Tetes alami | Mata merah sembuh dengan ditetesi ASI atau air sirih | mitos | Tidak steril dan berisiko infeksi.
m-sabun-vagina | Sabun kewanitaan | Bersihkan bagian dalam vagina dengan sabun sirih tiap hari | keliru | Membilas bagian dalam mengganggu flora normal dan memicu infeksi.
m-cabut-selang | Cabut selang | Selang atau kateter boleh dicabut sendiri bila sudah terasa enak | keliru | Mencabut sendiri berisiko perdarahan, infeksi, dan kondisi kembali memburuk.
m-tanpa-tindakan | Keluar sendiri | Tidak perlu tindakan, sisa jaringan akan keluar sendiri dengan jamu | keliru | Sisa jaringan berisiko perdarahan dan infeksi; tindakan sesuai indikasi.
m-asi-dilarang | ASI dilarang | Bayi dengan kelainan bawaan tidak boleh diberi ASI | keliru | ASI tetap diberikan dengan teknik atau dot khusus.
m-rendam-panas | Rendam air panas | Kaki kesemutan atau pegal cukup direndam air panas | keliru | Kaki dengan sensasi berkurang mudah melepuh tanpa terasa; jangan rendam air panas.
b-tirah-total | Tirah baring total | Tirah baring total, jangan bergerak sama sekali sampai sembuh | berlebihan | Imobilisasi lama berisiko trombosis, kaku sendi, dan kelemahan otot.
b-tidak-mandi | Tidak boleh mandi | Tidak boleh mandi dan bergerak sampai sembuh total | berlebihan | Kebersihan justru mencegah infeksi.
== Pencegahan dan skrining keluarga
cegah-skrining | Skrining keluarga | Anjurkan keluarga memeriksakan faktor risiko (skrining)
cegah-kontak | Periksa kontak | Periksa orang serumah dan kontak erat
cegah-etika-batuk | Etika batuk | Etika batuk, pakai masker, jaga jarak dari yang sakit
cegah-ventilasi | Ventilasi | Buka jendela agar udara dan sinar matahari masuk
cegah-pasangan | Pasangan | Konseling dan tes untuk pasangan
cegah-kondom | Kondom | Pakai kondom saat berhubungan seksual
cegah-rahasia | Kerahasiaan | Jelaskan bahwa status dan rekam medis dijaga kerahasiaannya
cegah-keluarga | Dukungan keluarga | Libatkan keluarga untuk mendukung pengobatan
cegah-konferensi | Konferensi keluarga | Konferensi keluarga: faktor pendukung, penghambat, dan peran tiap anggota
cegah-kambuh | Cegah kambuh | Hindari pencetus kambuh (putus obat, infeksi)
m-kondom-pasangan | Pasangan tetap | Dengan pasangan tetap tidak perlu kondom | keliru | Pasangan tetap tetap berisiko tertular; kondom dipakai sampai status pasangan jelas.
b-isolasi | Isolasi keluarga | Keluarga harus pisah alat makan, tidak boleh menyentuh, atau pasien dipisahkan dari keluarga | berlebihan | Tidak perlu; stigma ini merugikan pasien. Cukup langkah pencegahan sesuai cara penularan.
b-bakar-barang | Bakar barang | Barang dan baju pasien harus dibakar | berlebihan | Cukup dicuci dan dijemur; kuman tidak menular lewat barang.
b-pindah-rumah | Pindah rumah | Keluarga harus pindah rumah agar sembuh | berlebihan | Cukup membersihkan lingkungan dan menghindari pencetus.
== Rujukan, BPJS, dan hak pasien
rujuk-perlu | Perlu rujukan | Jelaskan perlunya rujukan ke spesialis atau RS
rujuk-jenjang | Rujukan berjenjang | Jelaskan alur rujukan berjenjang ke RS yang mampu menangani
rujuk-bpjs | BPJS | Urus atau daftarkan BPJS/JKN
rujuk-jangan-pulang | Jangan pulang | Jangan pulang walaupun keluhan berkurang
rujuk-lapor | Lapor polisi | Jelaskan hak melapor ke polisi (unit PPA) dan perlindungan sebagai korban
rujuk-visum | Visum | Jelaskan bahwa visum dibuat atas permintaan penyidik
rujuk-aman | Rencana keselamatan | Buat rencana keselamatan dan kontak darurat
rujuk-dampingan | Pendampingan korban | Jelaskan layanan pendampingan korban yang tersedia
rujuk-surat | Surat keterangan | Beri surat keterangan sakit atau istirahat bila perlu
m-visum-langsung | Visum langsung | Visum bisa langsung dibuat dokter sekarang tanpa ke polisi | keliru | Visum et repertum dibuat atas permintaan tertulis penyidik.
m-pulang-reda | Pulang saat reda | Boleh pulang begitu keluhan reda | keliru | Keluhan yang reda belum berarti penyakit selesai; tetap perlu terapi dan pemantauan.
b-berhenti-kerja | Berhenti kerja | Berhenti bekerja atau sekolah sampai benar-benar sembuh | berlebihan | Cukup istirahat sesuai kondisi; berhenti total tidak perlu.
b-rawat-sampai | Rawat sampai sembuh | Harus dirawat di RS sampai benar-benar sembuh | berlebihan | Rawat jalan cukup bila kondisi stabil.
b-obat-setahun | Obat setahun | Minum obat pencegah setiap hari selama setahun | berlebihan | Profilaksis rutin tidak diindikasikan untuk kasus ini.
b-cerai | Bercerai | Harus segera bercerai hari ini juga | berlebihan | Keputusan ada pada korban; fokus pada keselamatan dan pendampingan.
b-amputasi | Amputasi | Anggota gerak harus diamputasi agar tidak infeksi | berlebihan | Tidak ada indikasi; tindakan sesuai temuan.
`;

const JENIS = ["mitos", "keliru", "berlebihan"];
export default baris(T).map(([grup, [id, label, teks, jenis, alasan]]) => {
  if (jenis && !JENIS.includes(jenis)) throw new Error(`edukasi ${id}: jenis tak dikenal ${jenis}`);
  return { id, grup, label, teks, ...(jenis ? { jenis, alasan } : {}) };
});
