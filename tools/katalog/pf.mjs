// Physical exam catalog: id | label | action | default finding ("dewasa ;; anak ;; bayi").
// {td} {nadi} {napas} {suhu} {spo2} are filled from the patient's current vital signs.
import { baris, perUsia } from "./bangun.mjs";

const T = `
== KU dan kesadaran
ku-umum | Keadaan umum | Nilai keadaan umum | Tampak sakit ringan. ;; Tampak sakit ringan, aktif. ;; Tampak sakit ringan, aktif, menangis kuat.
ku-pat | Pediatric Assessment Triangle | Nilai appearance, work of breathing, circulation to skin | Appearance baik, napas tanpa usaha tambahan, kulit merah muda.
ku-gcs | Kesadaran (GCS) | Nilai kesadaran (GCS) | Kompos mentis, GCS E4M6V5 = 15. ;; Kompos mentis, GCS 15. ;; Sadar, aktif, menangis kuat (GCS pediatrik 15).
ku-avpu | AVPU | Nilai AVPU | Alert. ;; Alert. ;; Alert.
ku-airway | Airway | Periksa jalan napas | Bebas, bicara lancar, tidak ada stridor atau gurgling. ;; Bebas, tidak ada stridor. ;; Bebas, menangis kuat, tidak ada stridor.
ku-breathing | Breathing | Periksa pernapasan (look, listen, feel) | Napas spontan {napas} x/menit, reguler, gerak dada simetris, tidak ada retraksi.
ku-circulation | Circulation | Periksa sirkulasi | Nadi {nadi} x/menit reguler, isi cukup; akral hangat, CRT < 2 detik.
ku-dehidrasi | Status hidrasi | Nilai status hidrasi | Mata tidak cekung, turgor kembali cepat, mukosa lembap. ;; Mata tidak cekung, air mata ada, turgor kembali cepat, mukosa lembap. ;; Ubun-ubun datar, mata tidak cekung, air mata ada, turgor kembali cepat.
== Tanda vital
ttv-td | Tekanan darah | Ukur tekanan darah | TD {td} mmHg.
ttv-nadi | Nadi | Hitung nadi | Nadi {nadi} x/menit, reguler, isi cukup.
ttv-napas | Laju napas | Hitung laju napas | Napas {napas} x/menit, reguler.
ttv-suhu | Suhu | Ukur suhu | Suhu {suhu} °C.
ttv-spo2 | Saturasi | Ukur saturasi oksigen | SpO2 {spo2}% udara ruang.
ttv-nyeri | Skala nyeri | Nilai skala nyeri | Tidak nyeri (0/10). ;; Tidak nyeri (FLACC 0). ;; Tidak tampak kesakitan (FLACC 0).
ttv-ortostatik | TD ortostatik | Ukur TD berbaring dan berdiri | Tidak ada penurunan TD ortostatik. ;; Tidak ada penurunan TD ortostatik. ;; Tidak dilakukan pada bayi.
== Antropometri
an-bbtb | BB, TB, IMT | Ukur BB, TB, hitung IMT | BB 60 kg, TB 165 cm, IMT 22,0 kg/m² (normal). ;; BB dan TB sesuai usia; BB/TB pada kurva WHO antara −2 dan +2 SD (gizi baik). ;; BB dan PB sesuai usia; BB/PB antara −2 dan +2 SD (gizi baik).
an-lp | Lingkar perut | Ukur lingkar perut | Lingkar perut 80 cm. ;; Tidak relevan untuk anak. ;; Tidak relevan untuk bayi.
an-lk | Lingkar kepala | Ukur lingkar kepala | Tidak relevan untuk dewasa. ;; Lingkar kepala normal pada kurva Nellhaus. ;; Lingkar kepala normal pada kurva WHO.
an-lila | LILA | Ukur lingkar lengan atas | LILA 27 cm. ;; LILA normal untuk usia. ;; LILA normal untuk usia.
an-zskor | Z-skor (kurva WHO) | Plot BB/U, PB/U, BB/PB pada kurva WHO | Z-skor dalam batas normal (−2 sampai +2 SD). ;; Z-skor dalam batas normal (−2 sampai +2 SD). ;; Z-skor dalam batas normal (−2 sampai +2 SD).
an-waterlow | Waterlow (% BB ideal) | Hitung BB aktual dibagi BB ideal | BB 100% dari BB ideal.
== Kepala
kp-bentuk | Kepala | Periksa bentuk kepala dan rambut | Normosefal, rambut tidak mudah dicabut. ;; Normosefal, rambut tidak mudah dicabut. ;; Normosefal, ubun-ubun besar datar.
kp-wajah | Wajah | Periksa wajah dan kesimetrisan | Simetris, tidak ada edema, tidak ada paresis fasialis.
kp-mulut | Mulut | Periksa bibir, mukosa, lidah, gigi | Bibir tidak sianosis, mukosa lembap, lidah bersih, gigi baik.
== Mata
mt-konj | Konjungtiva | Periksa konjungtiva | Konjungtiva tidak pucat, tidak hiperemis.
mt-sklera | Sklera | Periksa sklera | Sklera tidak ikterik.
mt-pupil | Pupil | Periksa pupil dan refleks cahaya | Pupil bulat isokor 3 mm/3 mm, refleks cahaya langsung dan tidak langsung positif.
mt-visus | Visus | Periksa visus | Visus 6/6 ODS. ;; Visus 6/6 ODS. ;; Mengikuti cahaya dan benda.
mt-funduskopi | Funduskopi | Lakukan funduskopi | Papil batas tegas, CDR 0,3, tidak ada perdarahan atau eksudat. ;; Papil batas tegas, retina normal. ;; Refleks merah (red reflex) positif kedua mata.
mt-gerak | Gerak bola mata | Periksa gerak bola mata | Gerak bola mata baik ke segala arah, tidak ada nistagmus.
mt-lensa | Lensa | Periksa kejernihan lensa | Lensa jernih.
mt-tio | TIO | Ukur TIO (palpasi atau tonometri Schiotz) | TIO normal pada palpasi kedua mata.
mt-lapang | Lapang pandang | Periksa lapang pandang konfrontasi | Lapang pandang normal kedua mata.
mt-kornea | Kornea dan BMD | Periksa kornea, bilik mata depan, iris | Kornea jernih, BMD dalam, iris normal.
== THT
th-telinga | Telinga | Periksa liang dan membran timpani | Liang telinga lapang, membran timpani intak, refleks cahaya positif.
th-hidung | Hidung | Periksa hidung | Tidak ada sekret, konka tidak hiperemis, septum di tengah.
th-faring | Faring | Periksa faring | Faring tidak hiperemis, tidak ada eksudat.
th-tonsil | Tonsil | Periksa tonsil | Tonsil T1–T1, tidak hiperemis, kripta tidak melebar.
th-garpu | Tes garpu tala | Lakukan tes Rinne, Weber, Schwabach | Rinne positif kedua telinga, Weber tidak ada lateralisasi, Schwabach sama dengan pemeriksa. ;; Rinne positif, Weber tidak lateralisasi. ;; Tidak dilakukan pada bayi.
th-sinus | Nyeri tekan sinus | Tekan sinus maksila dan frontal | Tidak ada nyeri tekan sinus.
th-rinoposterior | Rinoskopi posterior | Lakukan rinoskopi posterior | Adenoid tidak membesar, dinding faring posterior tenang.
th-tnss | Skor TNSS dan ESS | Hitung skor gejala hidung (TNSS) dan kantuk (ESS) | TNSS 0, ESS dalam batas normal.
== Leher
lh-kgb | KGB leher | Raba kelenjar getah bening | Tidak teraba pembesaran KGB.
lh-tiroid | Tiroid | Periksa tiroid | Tiroid tidak membesar, tidak ada nodul.
lh-jvp | JVP | Ukur JVP | JVP 5−2 cmH2O. ;; JVP tidak meningkat. ;; JVP sulit dinilai, tidak tampak distensi vena leher.
lh-trakea | Trakea | Periksa posisi trakea | Trakea di tengah.
lh-kaku | Kaku kuduk | Periksa kaku kuduk | Kaku kuduk negatif.
lh-bruit | Bruit karotis | Auskultasi bruit karotis | Tidak terdengar bruit karotis.
== Jantung
jt-inspeksi | Inspeksi-palpasi | Inspeksi dan palpasi prekordium | Iktus kordis tidak tampak, teraba di ICS V linea midklavikularis kiri, tidak ada thrill. ;; Iktus kordis teraba di ICS IV–V linea midklavikularis kiri, tidak ada thrill.
jt-perkusi | Perkusi | Perkusi batas jantung | Batas jantung dalam batas normal.
jt-auskultasi | Auskultasi | Auskultasi jantung | BJ I–II reguler, tidak ada murmur, tidak ada gallop.
== Paru
pr-inspeksi | Inspeksi | Inspeksi dada | Simetris statis dan dinamis, tidak ada retraksi.
pr-palpasi | Palpasi | Palpasi, fremitus taktil | Gerak napas simetris, fremitus taktil kanan sama dengan kiri.
pr-perkusi | Perkusi | Perkusi paru | Sonor di kedua lapang paru.
pr-auskultasi | Auskultasi | Auskultasi paru | Vesikuler kanan dan kiri, tidak ada ronki, tidak ada mengi.
== Abdomen
ab-inspeksi | Inspeksi | Inspeksi abdomen | Datar, tidak ada distensi, tidak ada jejas. ;; Datar, tidak ada distensi. ;; Supel, tali pusat kering (bila neonatus), tidak ada distensi.
ab-auskultasi | Bising usus | Auskultasi bising usus | Bising usus normal, 6–10 x/menit.
ab-palpasi | Palpasi | Palpasi nyeri tekan dan massa | Supel, tidak ada nyeri tekan, tidak teraba massa.
ab-hepar | Hepar | Palpasi hepar | Hepar tidak teraba. ;; Hepar tidak teraba. ;; Hepar teraba 1 cm di bawah arkus kosta, tepi tajam (normal untuk bayi).
ab-lien | Lien | Palpasi lien | Lien tidak teraba.
ab-perkusi | Perkusi | Perkusi abdomen, shifting dullness | Timpani, shifting dullness negatif.
ab-mcburney | Tanda apendisitis | Periksa McBurney, Rovsing, psoas, obturator | McBurney, Rovsing, psoas, dan obturator negatif.
ab-murphy | Murphy | Periksa tanda Murphy | Murphy negatif.
ab-rt | Colok dubur | Lakukan colok dubur | Tonus sfingter baik, mukosa licin, ampula tidak kolaps, tidak ada darah atau lendir pada sarung tangan. ;; Tidak dilakukan rutin pada anak. ;; Tidak dilakukan rutin pada bayi.
ab-anus | Inspeksi anus | Inspeksi regio perianal | Tidak tampak benjolan, fisura, atau skin tag.
== Genitalia
gn-eksterna | Genitalia eksterna | Periksa genitalia eksterna | Tidak ada kelainan, tidak ada duh atau lesi.
gn-inguinal | Inguinal | Periksa inguinal (hernia, KGB) | Tidak ada benjolan, tidak teraba pembesaran KGB.
gn-testis | Testis | Periksa testis | Kedua testis di skrotum, tidak nyeri, tidak membesar. ;; Kedua testis di skrotum. ;; Kedua testis sudah turun ke skrotum.
gn-inspekulo | Inspekulo | Lakukan pemeriksaan inspekulo | Porsio licin, ostium tertutup, tidak ada fluksus atau fluor. ;; Tidak dilakukan pada anak. ;; Tidak dilakukan pada bayi.
gn-bimanual | Bimanual | Lakukan pemeriksaan bimanual | Uterus normal, adneksa tidak teraba massa, tidak ada nyeri goyang porsio. ;; Tidak dilakukan pada anak. ;; Tidak dilakukan pada bayi.
== Punggung/CVA
pg-cva | Nyeri ketok CVA | Periksa nyeri ketok CVA | Nyeri ketok CVA negatif kanan dan kiri.
pg-vertebra | Vertebra | Periksa tulang belakang | Tidak ada deformitas, gibus, atau nyeri tekan vertebra.
pg-sakral | Sakral | Periksa edema sakral dan dekubitus | Tidak ada edema sakral atau luka tekan.
== Ekstremitas
ek-akral | Akral dan CRT | Periksa akral dan CRT | Akral hangat, CRT < 2 detik.
ek-edema | Edema | Periksa edema tungkai | Tidak ada edema.
ek-nadi | Pulsasi perifer | Raba pulsasi perifer | Pulsasi radialis, dorsalis pedis, tibialis posterior teraba kuat dan simetris.
ek-sendi | Sendi | Periksa sendi | Tidak ada bengkak, kemerahan, atau nyeri gerak sendi.
ek-kaki | Pemeriksaan kaki | Periksa kaki (kulit, kuku, luka, deformitas) | Kulit utuh, kuku normal, tidak ada luka, kalus, atau deformitas.
ek-monofilamen | Monofilamen | Tes sensasi monofilamen 10 g | Sensasi positif di 10 dari 10 titik kedua kaki. ;; Tidak dilakukan rutin pada anak. ;; Tidak dilakukan pada bayi.
ek-abi | ABI | Ukur ankle-brachial index | ABI 1,0–1,2 kanan dan kiri. ;; Tidak dilakukan pada anak. ;; Tidak dilakukan pada bayi.
ek-jari | Jari tabuh | Periksa jari tabuh dan sianosis | Tidak ada jari tabuh atau sianosis perifer.
ek-gait | Gait dan postur | Amati cara berjalan dan postur | Gait normal, postur tegak.
== Kulit
kl-umum | Kulit | Inspeksi kulit | Tidak ada ruam, ikterik, atau sianosis.
kl-turgor | Turgor | Periksa turgor | Turgor kembali cepat.
kl-ptekie | Ptekie | Periksa ptekie dan purpura | Tidak ada ptekie atau purpura.
kl-rumpeleede | Rumpel-Leede | Lakukan uji tourniquet | Uji tourniquet negatif (< 10 ptekie per inci persegi). ;; Uji tourniquet negatif. ;; Tidak dilakukan pada bayi.
kl-akantosis | Akantosis | Periksa lipatan kulit (akantosis nigrikans) | Tidak ada akantosis nigrikans.
kl-lesi | Lesi kulit | Deskripsikan lesi kulit (efloresensi) | Tidak ada lesi kulit.
kl-bcg | Parut BCG | Periksa parut BCG di lengan kanan atas | Parut BCG ada di lengan kanan atas.
en-cushing | Tanda Cushing | Periksa moon face, buffalo hump, striae, kelemahan otot proksimal | Tidak ada tanda Cushing.
== Neurologis
nr-gcs | Status mental | Nilai orientasi dan status mental | Orientasi orang, tempat, waktu baik. ;; Kontak baik, sesuai usia. ;; Kontak baik, menatap, mengikuti benda.
nr-rangsang | Rangsang meningeal | Periksa kaku kuduk, Brudzinski, Kernig | Kaku kuduk, Brudzinski I–II, dan Kernig negatif.
nr-kranial | Saraf kranial | Periksa saraf kranial | Saraf kranial I–XII dalam batas normal.
nr-motorik | Motorik | Periksa kekuatan dan tonus | Kekuatan 5555 di keempat ekstremitas, tonus normal. ;; Kekuatan 5555, tonus normal. ;; Gerak aktif simetris, tonus normal.
nr-sensorik | Sensorik | Periksa sensorik | Sensasi raba, nyeri, dan suhu baik dan simetris. ;; Sensorik baik. ;; Bereaksi terhadap rangsang raba simetris.
nr-refleks | Refleks fisiologis | Periksa refleks fisiologis | Refleks biseps, triseps, patela, Achilles ++/++.
nr-patologis | Refleks patologis | Periksa refleks patologis | Babinski dan Chaddock negatif. ;; Babinski negatif. ;; Babinski positif masih normal untuk usia < 1 tahun.
nr-koordinasi | Koordinasi | Periksa koordinasi dan keseimbangan | Tes jari-hidung dan tumit-lutut baik, Romberg negatif. ;; Koordinasi baik, jalan stabil. ;; Tidak dinilai pada bayi.
nr-primitif | Refleks primitif | Periksa refleks primitif | Tidak relevan untuk dewasa. ;; Refleks primitif sudah menghilang sesuai usia. ;; Refleks Moro, isap, dan genggam ada, simetris, sesuai usia.
== Status lokalis
sl-lokalis | Status lokalis | Periksa status lokalis keluhan | Tidak tampak kelainan pada regio yang dikeluhkan.
sl-luka | Luka | Deskripsikan luka | Tidak ada luka.
sl-look | Look | Inspeksi lokal (warna, bengkak, deformitas) | Tidak tampak kemerahan, bengkak, atau deformitas.
sl-feel | Feel | Palpasi lokal (hangat, nyeri tekan, krepitasi) | Tidak hangat, tidak ada nyeri tekan atau krepitasi.
sl-move | Move | Nilai gerak aktif dan pasif (ROM) | Gerak aktif dan pasif penuh, tidak nyeri.
lb-derajat | Derajat luka bakar | Nilai kedalaman luka bakar (warna, bula, nyeri, CRT) | Tidak ada luka bakar.
lb-luas | Luas luka bakar | Hitung luas luka bakar (rule of nines/telapak tangan) | Tidak ada luka bakar.
== Obstetri
ob-leopold | Leopold | Lakukan Leopold I–IV | Pasien tidak sedang hamil. ;; Tidak relevan. ;; Tidak relevan.
ob-djj | DJJ | Dengarkan denyut jantung janin | Pasien tidak sedang hamil. ;; Tidak relevan. ;; Tidak relevan.
ob-tfu | TFU | Ukur tinggi fundus uteri | Pasien tidak sedang hamil. ;; Tidak relevan. ;; Tidak relevan.
ob-his | His | Nilai his/kontraksi | Pasien tidak sedang hamil. ;; Tidak relevan. ;; Tidak relevan.
ob-vt | Pemeriksaan dalam | Lakukan pemeriksaan dalam (VT) | Pasien tidak sedang hamil. ;; Tidak relevan. ;; Tidak relevan.
`;

export default baris(T).map(([grup, [id, label, aksi, temuan]]) => ({ id, grup, label, aksi, temuan: perUsia(temuan) }));
