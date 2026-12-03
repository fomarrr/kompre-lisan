// Treatment catalog: stabilisation, drugs (Fornas-style), procedures.
// Line: id | name | routes (comma, optional) | adult dose chips ("; " separated, optional) | child dose chips (optional)
// Dose chips are common doses; a case marks the right one (it must also appear in the case answer text).
import { baris } from "./bangun.mjs";

const daftar = (s) => String(s || "").split("; ").map((x) => x.trim()).filter(Boolean);
const bangun = (teks, kunci) => baris(teks).map(([grup, [id, nama, rute, dewasa, anak]]) => {
  const x = { id, [kunci]: grup, nama };
  if (daftar(rute).length) x.rute = rute.split(",").map((r) => r.trim()).filter(Boolean);
  if (daftar(dewasa).length || daftar(anak).length) x.dosis = { dewasa: daftar(dewasa), ...(daftar(anak).length ? { anak: daftar(anak) } : {}) };
  return x;
});

const STABIL = `
== Monitoring
mon-ekg | Pasang monitor EKG kontinu
mon-spo2 | Pasang pulse oksimetri kontinu
mon-ttv | Observasi TTV tiap 15 menit
mon-urin | Pantau produksi urin per jam
mon-gds | Pantau GDS berkala
mon-tio | Ukur ulang TIO berkala
== Oksigen dan jalan napas
o2-nk | Oksigen nasal kanul | inhalasi | 2 L/menit; 4 L/menit | 1 L/menit; 2 L/menit
o2-sm | Oksigen simple mask | inhalasi | 6 L/menit; 8 L/menit; 10 L/menit | 6 L/menit
o2-nrm | Oksigen NRM | inhalasi | 10 L/menit; 15 L/menit | 10 L/menit
o2-bvm | Ventilasi bag-valve-mask | inhalasi | 10–12 x/menit dengan O2 15 L/menit | 20–30 x/menit dengan O2 15 L/menit
jn-manuver | Head tilt–chin lift / jaw thrust
jn-suction | Suction jalan napas
jn-opa | Pasang OPA
jn-npa | Pasang NPA
jn-siap | Siapkan alat intubasi dan antidot
jn-intubasi | Intubasi endotrakeal
jn-lma | Pasang LMA
jn-krikotiroid | Krikotiroidotomi
jn-servikal | Imobilisasi servikal (neck collar)
== Akses vaskular
iv-perifer | Pasang IV line perifer (kateter besar)
iv-kedua | Pasang IV line kedua
iv-io | Akses intraoseus
iv-cvc | Pasang kateter vena sentral
== Cairan dan darah
cr-nacl | NaCl 0,9% | IV | 500 mL bolus; 1.000 mL diguyur; rumatan 20 tpm; 1.500 mL/24 jam | 20 mL/kg dalam 1 jam; 10 mL/kg bolus; rumatan sesuai Holliday-Segar
cr-rl | Ringer laktat | IV | 500 mL bolus; 1.000 mL diguyur; rumatan 20 tpm | 20 mL/kg bolus; 30 mL/kg dalam 1 jam lalu 70 mL/kg dalam 5 jam (rencana C); rumatan sesuai Holliday-Segar
cr-d5 | Dekstrosa 5% | IV | rumatan 20 tpm; 500 mL/8 jam | rumatan sesuai Holliday-Segar
cr-d10 | Dekstrosa 10% | IV | 1 kolf/6 jam; 500 mL/8 jam | 2 mL/kg bolus; rumatan
cr-d5ns | D5 ½NS / D5 ¼NS | IV | rumatan 20 tpm | rumatan sesuai Holliday-Segar
cr-kaen3b | KaEN 3B | IV
cr-kaen1b | KaEN 1B | IV
cr-koloid | Koloid (gelatin) | IV | 500 mL bolus | 10 mL/kg bolus
cr-prc | Transfusi PRC | IV | 1 kantong; 2 kantong | 10 mL/kg; 15 mL/kg
cr-tc | Transfusi trombosit | IV | 4 kantong; 6 kantong | 10 mL/kg
cr-ffp | Transfusi FFP | IV | 2 kantong; 10–15 mL/kg | 10–15 mL/kg
cr-albumin | Infus albumin | IV | 20% 1 g/kg
cr-parenteral | Nutrisi parenteral perifer | IV
cr-wb | Transfusi whole blood | IV | 1 kantong; 2 kantong cepat
cr-siapdarah | Cross-match dan siapkan darah | IV
== Posisi
ps-semifowler | Posisi semi-Fowler
ps-recovery | Posisi recovery
ps-tungkai | Posisi syok (tungkai diangkat)
ps-miringkiri | Posisi miring kiri
ps-logroll | Log roll dan alas keras
ps-hangat | Baringkan dan hangatkan pasien
ps-tegak | Dudukkan atau berdirikan pasien
== Kateter dan selang
kt-urin | Pasang kateter urin
kt-ngt | Pasang NGT
kt-dekompresi | NGT untuk dekompresi lambung
== Resusitasi
rs-rjp | RJP (kompresi dada)
rs-defib | Defibrilasi | | 200 J bifasik; 360 J monofasik | 2 J/kg; 4 J/kg
rs-kardioversi | Kardioversi tersinkronisasi | | 50–100 J bifasik; 120–200 J bifasik | 0,5–1 J/kg
rs-pacu | Pacu jantung transkutan
rs-needle | Dekompresi jarum (needle thoracocentesis)
rs-hentiperdarahan | Balut tekan / hentikan perdarahan
`;

const OBAT = `
== Analgetik dan antipiretik
parasetamol | Parasetamol | PO, IV, rektal | 3 x 500 mg; 4 x 1.000 mg; 1 g IV drip 15 menit | 10–15 mg/kg/kali; 7,5 mg/kg/kali IV
ibuprofen | Ibuprofen | PO | 3 x 400 mg; 3 x 800 mg | 5–10 mg/kg/kali tiap 6–8 jam
mefenamat | Asam mefenamat | PO | 3 x 500 mg; 500 mg dosis tunggal
diklofenak | Natrium diklofenak | PO | 2 x 50 mg; 3 x 50 mg
ketorolak | Ketorolak | IV, IM | 30 mg IV; 3 x 30 mg IV; 10 mg PO
metamizol | Metamizol | IV, PO | 1 g IV; 3 x 500 mg PO
meloksikam | Meloksikam | PO | 1 x 7,5 mg; 1 x 15 mg
piroksikam | Piroksikam | PO | 1 x 20 mg; 1 x 10 mg
celecoxib | Celecoxib | PO | 1–2 x 100 mg; 1 x 200 mg
tramadol | Tramadol | PO, IV | 50 mg PO; 100 mg IV; 3 x 50 mg
kodein | Kodein | PO | 3 x 10 mg; 3 x 20 mg
morfin | Morfin | IV, SC | 2 mg dalam 10–30 menit; 1–5 mg IV; 10 mg bolus IV cepat | 0,05–0,1 mg/kg
petidin | Petidin | IM, IV | 50 mg IM; 25 mg IV
fentanil | Fentanil | IV | 1 mcg/kg IV; 50–100 mcg IV | 1 mcg/kg IV
== Antibiotik
amoksisilin | Amoksisilin | PO | 3 x 500 mg; 3 x 1 g; 2 x 875 mg | 25–50 mg/kg/hari dibagi 3; 80–90 mg/kg/hari dibagi 2
amoksiklav | Amoksisilin-klavulanat | PO, IV | 3 x 625 mg; 2 x 1 g; 3 x 1,2 g IV | 25–45 mg/kg/hari dibagi 2
ampisilin | Ampisilin | IV | 4 x 1 g IV; 4 x 2 g IV | 50 mg/kg/kali tiap 6 jam; 100 mg/kg/kali tiap 6 jam (meningitis)
ampisulbaktam | Ampisilin-sulbaktam | IV | 3 x 1,5 g IV; 4 x 3 g IV | 50 mg/kg/kali tiap 6 jam
sefadroksil | Sefadroksil | PO | 2 x 500 mg; 1 x 1 g | 30 mg/kg/hari dibagi 2
sefiksim | Sefiksim | PO | 2 x 200 mg; 1 x 400 mg | 8 mg/kg/hari dibagi 2
seftriakson | Seftriakson | IV, IM | 1 x 2 g IV; 2 x 1 g IV; 250 mg IM dosis tunggal | 50–80 mg/kg/hari; 100 mg/kg/hari (meningitis)
sefotaksim | Sefotaksim | IV | 3 x 1 g IV; 3 x 2 g IV | 50 mg/kg/kali tiap 8 jam
seftazidim | Seftazidim | IV | 3 x 1 g IV; 3 x 2 g IV | 50 mg/kg/kali tiap 8 jam
meropenem | Meropenem | IV | 3 x 1 g IV; 3 x 2 g IV | 20 mg/kg/kali tiap 8 jam; 40 mg/kg/kali tiap 8 jam (meningitis)
gentamisin | Gentamisin | IV, IM | 5 mg/kg/hari IV; 2 x 80 mg IV | 7,5 mg/kg/hari
amikasin | Amikasin | IV | 15 mg/kg/hari IV | 15 mg/kg/hari
azitromisin | Azitromisin | PO, IV | 1 x 500 mg 3 hari; 1 g dosis tunggal; 500 mg hari 1 lalu 250 mg | 10 mg/kg/hari 3 hari
eritromisin | Eritromisin | PO | 4 x 500 mg; 4 x 250 mg | 30–50 mg/kg/hari dibagi 4
klaritromisin | Klaritromisin | PO | 2 x 500 mg; 2 x 250 mg | 15 mg/kg/hari dibagi 2
siprofloksasin | Siprofloksasin | PO, IV | 2 x 500 mg; 2 x 750 mg; 2 x 400 mg IV
levofloksasin | Levofloksasin | PO, IV | 1 x 500 mg; 1 x 750 mg
kotrimoksazol | Kotrimoksazol | PO | 2 x 960 mg; 2 x 480 mg | TMP 4–6 mg/kg/kali tiap 12 jam
metronidazol | Metronidazol | PO, IV | 3 x 500 mg; 2 g dosis tunggal; 3 x 500 mg IV | 7,5 mg/kg/kali tiap 8 jam
doksisiklin | Doksisiklin | PO | 2 x 100 mg; 1 x 100 mg
klindamisin | Klindamisin | PO, IV | 3 x 300 mg; 4 x 300 mg; 3 x 600 mg IV | 10–13 mg/kg/kali tiap 8 jam
pirimetamin | Pirimetamin | PO, NGT | 3 x 25 mg; 2 x 25 mg; 1 x 50 mg | 1 mg/kg/hari
leukovorin | Leukovorin (asam folinat) | PO, IV | 10–20 mg/hari; 1 x 50 mg
kloramfenikol | Kloramfenikol | PO, IV | 4 x 500 mg; 4 x 1 g IV | 50–100 mg/kg/hari dibagi 4
tiamfenikol | Tiamfenikol | PO | 3 x 500 mg; 4 x 500 mg | 50 mg/kg/hari dibagi 3
bpg | Benzatin penisilin G | IM | 2,4 juta IU IM dosis tunggal; 1,2 juta IU IM tiap 4 minggu | 50.000 IU/kg IM; 600.000 IU IM (< 27 kg)
prokainpen | Prokain penisilin | IM | 600.000 IU IM 1 x sehari; 1,2 juta IU IM | 50.000 IU/kg/hari IM
vankomisin | Vankomisin | IV | 2 x 1 g IV; 15 mg/kg tiap 12 jam | 15 mg/kg/kali tiap 6 jam
nitrofurantoin | Nitrofurantoin | PO | 2 x 100 mg; 4 x 50 mg
fosfomisin | Fosfomisin | PO | 3 g dosis tunggal
== Antituberkulosis
oat-kdt | OAT KDT kategori 1 (2RHZE/4RH) | PO | 2 tablet (BB 30–37 kg); 3 tablet (BB 38–54 kg); 4 tablet (BB 55–70 kg); 5 tablet (BB > 70 kg) | KDT anak sesuai BB (2RHZ/4RH)
oat-kat2 | OAT kategori 2 (dengan streptomisin) | PO, IM | 2(HRZE)S/(HRZE)/5(HR)3E3
isoniazid | Isoniazid | PO | 1 x 300 mg; 5 mg/kg/hari | 10 mg/kg/hari (7–15)
rifampisin | Rifampisin | PO | 1 x 450 mg; 1 x 600 mg | 15 mg/kg/hari (10–20)
pirazinamid | Pirazinamid | PO | 25 mg/kg/hari; 1 x 1.500 mg | 35 mg/kg/hari (30–40)
etambutol | Etambutol | PO | 15 mg/kg/hari; 1 x 1.000 mg | 20 mg/kg/hari (15–25)
inh-profilaksis | INH profilaksis (TPT) | PO | 1 x 300 mg 6 bulan | 10 mg/kg/hari 6 bulan
== Antivirus, antijamur, antiparasit
asiklovir | Asiklovir | PO, IV | 5 x 800 mg 7 hari; 5 x 400 mg 5 hari; 3 x 10 mg/kg IV | 20 mg/kg/kali 4 x sehari
oseltamivir | Oseltamivir | PO | 2 x 75 mg 5 hari | 2 x 30–75 mg sesuai BB
arv-tle | ARV (tenofovir-lamivudin-efavirenz) | PO | 1 x 1 tablet malam
arv-azt | ARV (zidovudin-lamivudin-efavirenz) | PO | AZT 2 x 300 mg + 3TC 2 x 150 mg + EFV 1 x 600 mg
flukonazol | Flukonazol | PO, IV | 150 mg dosis tunggal; 1 x 200 mg; 1 x 400 mg IV | 6 mg/kg/hari
amfoterisin | Amfoterisin B | IV | 0,7–1 mg/kg/hari IV | 0,7–1 mg/kg/hari IV
nistatin | Nistatin oral | PO | 4 x 500.000 IU | 4 x 1 mL (100.000 IU) dioles di mulut
griseofulvin | Griseofulvin | PO | 1 x 500 mg; 2 x 500 mg | 10–20 mg/kg/hari
ketokonazol | Ketokonazol oral | PO | 1 x 200 mg
itrakonazol | Itrakonazol | PO | 2 x 100 mg; 1 x 200 mg
albendazol | Albendazol | PO | 400 mg dosis tunggal; 1 x 400 mg 3 hari | 200 mg dosis tunggal (1–2 tahun); 400 mg dosis tunggal (> 2 tahun)
pirantel | Pirantel pamoat | PO | 10 mg/kg dosis tunggal | 10 mg/kg dosis tunggal
mebendazol | Mebendazol | PO | 2 x 100 mg 3 hari; 500 mg dosis tunggal | 2 x 100 mg 3 hari
dhp | Dihidroartemisinin-piperakuin | PO | 1 x 3 tablet 3 hari (BB 41–59 kg); 1 x 4 tablet 3 hari (BB 60–79 kg) | sesuai BB 1 x sehari 3 hari
primakuin | Primakuin | PO | 0,25 mg/kg/hari 14 hari; 0,75 mg/kg dosis tunggal | 0,25 mg/kg/hari 14 hari
artesunat | Artesunat IV | IV | 2,4 mg/kg IV jam 0, 12, 24 lalu tiap 24 jam | 3 mg/kg IV (BB < 20 kg)
== Antihipertensi dan diuretik
amlodipin | Amlodipin | PO | 1 x 5 mg; 1 x 10 mg | 0,1 mg/kg/hari
diltiazem | Diltiazem | PO | 3 x 30 mg; 1 x 180 mg SR
nifedipin | Nifedipin | PO, SL | 3 x 10 mg; 1 x 30 mg lepas lambat; 10 mg SL; 10 mg PO tiap 15 menit (tokolitik, maks 40 mg)
kaptopril | Kaptopril | PO, SL | 2 x 12,5 mg; 3 x 25 mg; 25 mg SL | 0,1–0,5 mg/kg/kali
lisinopril | Lisinopril | PO | 1 x 5 mg; 1 x 10 mg
ramipril | Ramipril | PO | 1 x 2,5 mg; 1 x 5 mg; 1 x 10 mg
candesartan | Candesartan | PO | 1 x 8 mg; 1 x 16 mg
valsartan | Valsartan | PO | 1 x 80 mg; 1 x 160 mg
losartan | Losartan | PO | 1 x 50 mg; 1 x 100 mg
bisoprolol | Bisoprolol | PO | 1 x 1,25 mg; 1 x 2,5 mg; 1 x 5 mg
propranolol | Propranolol | PO, IV | 3 x 10 mg; 2 x 40 mg; 1 mg IV | 0,5–1 mg/kg/hari dibagi 3
metoprolol | Metoprolol | PO, IV | 2 x 25 mg; 2 x 50 mg; 5 mg IV
hct | Hidroklorotiazid | PO | 1 x 12,5 mg; 1 x 25 mg | 1 mg/kg/hari
spironolakton | Spironolakton | PO | 1 x 25 mg; 1 x 100 mg | 1–3 mg/kg/hari
furosemid | Furosemid | IV, PO | 40 mg IV; 2 x 40 mg IV; 1 x 40 mg PO | 1 mg/kg IV
klonidin | Klonidin | PO, IV | 3 x 0,15 mg; 0,15 mg IV pelan
nikardipin | Nikardipin drip | IV | 5 mg/jam IV, naik 2,5 mg/jam tiap 5–15 menit
metildopa | Metildopa | PO | 2 x 250 mg; 3 x 500 mg
manitol | Manitol | IV | 0,5–1 g/kg IV dalam 20 menit | 0,5–1 g/kg IV
== Kardiovaskular dan antitrombotik
aspirin | Aspirin | PO | 160–325 mg dikunyah; 80 mg ditelan; 1 x 80 mg; 500 mg ditelan | 80–100 mg/kg/hari dibagi 4 (Kawasaki); 3–5 mg/kg/hari
clopidogrel | Clopidogrel | PO | 300 mg; 600 mg; 1 x 75 mg
ticagrelor | Ticagrelor | PO | 180 mg loading; 2 x 90 mg
isdn | Isosorbid dinitrat (ISDN) | SL, PO | 5 mg SL; 10 mg SL; 3 x 5 mg PO; 3 x 10 mg PO
ntg | Nitrogliserin drip | IV | 10–20 mcg/menit IV, titrasi
streptokinase | Streptokinase | IV | 1,5 juta unit dalam 100 cc NS/D5 selama 30–60 menit; 250.000 unit bolus IV; 1,5 juta unit bolus IV cepat
alteplase | Alteplase | IV | bolus 15 mg IV lalu 0,75 mg/kg dalam 30 menit lalu 0,5 mg/kg dalam 60 menit; 0,9 mg/kg (stroke iskemik); 100 mg bolus IV cepat
heparin | Heparin (UFH) | IV, SC | bolus 5.000 IU IV; 60 IU/kg bolus lalu 12 IU/kg/jam; 2 x 5.000 IU SC
enoksaparin | Enoksaparin | SC, IV | 2 x 1 mg/kg SC; 1 x 40 mg SC; 0,3 cc IV lalu 0,6 cc SC tiap 12 jam
fondaparinux | Fondaparinux | IV, SC | 2,5 mg IV bolus; 1 x 2,5 mg SC; 7,5 mg SC
warfarin | Warfarin | PO | 1 x 2 mg; 1 x 5 mg
atorvastatin | Atorvastatin | PO | 1 x 20 mg; 1 x 40 mg; 1 x 80 mg
simvastatin | Simvastatin | PO | 1 x 10 mg; 1 x 20 mg; 1 x 40 mg; 3 x 10 mg
fenofibrat | Fenofibrat | PO | 1 x 160 mg; 1 x 300 mg
gemfibrozil | Gemfibrozil | PO | 2 x 600 mg
digoksin | Digoksin | PO, IV | 1 x 0,25 mg; 0,25–0,5 mg IV | 8–10 mcg/kg/hari
amiodaron | Amiodaron | IV, PO | 150 mg IV dalam 10 menit; 300 mg IV bolus (henti jantung); 3 x 200 mg PO | 5 mg/kg IV
adenosin | Adenosin | IV | 6 mg IV cepat lalu 12 mg | 0,1 mg/kg IV cepat
== Vasoaktif dan resusitasi
atropin | Sulfas atropin | IV | 0,5 mg IV (ulang tiap 3–5 menit, maks 3 mg); 1 mg IV; 1–2 mg IV ulang sampai atropinisasi (organofosfat) | 0,02 mg/kg IV
epinefrin | Epinefrin | IV, IM | 1 mg IV tiap 3–5 menit (henti jantung); 0,3–0,5 mg IM (1:1.000) paha anterolateral; 0,05–0,5 mcg/kg/menit drip | 0,01 mg/kg; 0,01 mg/kg IV (henti jantung)
norepinefrin | Norepinefrin | IV | 0,05–0,5 mcg/kg/menit IV | 0,05–1 mcg/kg/menit
dobutamin | Dobutamin | IV | 2–20 mcg/kg/menit IV | 2–20 mcg/kg/menit
dopamin | Dopamin | IV | 5–20 mcg/kg/menit IV | 5–20 mcg/kg/menit
lidokain | Lidokain IV | IV | 1–1,5 mg/kg IV; 1 mg/kg IV profilaksis aritmia | 1 mg/kg IV
bikarbonat | Natrium bikarbonat | IV, PO | 1 mEq/kg IV; 50 mEq IV | 1 mEq/kg IV
== Antidiabetik
metformin | Metformin | PO | 3 x 500 mg pc; 2 x 500 mg; 2 x 850 mg; 3 x 1.000 mg ac; 1 x 3.000 mg
glibenklamid | Glibenklamid | PO | 1 x 2,5 mg; 1 x 5 mg; 2 x 5 mg
glimepiride | Glimepiride | PO | 1 mg; 1 x 2 mg; 1 x 4 mg; 8 mg; 3 x 4 mg
gliklazid | Gliklazid | PO | 1 x 80 mg; 2 x 80 mg
gliquidon | Gliquidon | PO | 1 x 30 mg; 3 x 30 mg
acarbose | Acarbose | PO | 3 x 50 mg; 3 x 100 mg
pioglitazon | Pioglitazon | PO | 1 x 15 mg; 1 x 30 mg
sitagliptin | Sitagliptin | PO | 1 x 25 mg; 1 x 50 mg; 1 x 100 mg
insulin-rapid | Insulin kerja cepat (aspart/lispro) | SC | 4–6 unit SC sebelum makan; sliding scale | 0,1 unit/kg SC
insulin-regular | Insulin regular | IV, SC | 0,1 unit/kg/jam IV (drip); 0,1 unit/kg IV bolus | 0,05–0,1 unit/kg/jam IV
insulin-basal | Insulin basal (glargine) | SC | 1 x 10 unit SC malam; 0,1–0,2 unit/kg/hari SC | 0,2–0,3 unit/kg/hari
insulin-nph | Insulin NPH | SC | 2 x 10 unit SC; 0,2 unit/kg/hari
d40 | Dekstrosa 40% | IV | D40% 2 flakon (50 mL) bolus IV; D40% 1 flakon (25 mL) bolus IV | D10% 2 mL/kg IV
== Respirasi
salbutamol-neb | Salbutamol nebulisasi | nebul | 2,5 mg nebul; 5 mg nebul; 2,5 mg nebul tiap 20 menit 3 kali | 2,5 mg nebul; 0,15 mg/kg nebul
salbutamol-po | Salbutamol oral | PO | 3 x 2 mg; 3 x 4 mg | 0,1 mg/kg/kali 3 x sehari
ipra-salbu | Ipratropium-salbutamol nebulisasi | nebul | 1 respul nebul; 1 respul tiap 20 menit 3 kali | ½–1 respul nebul
budesonid-neb | Budesonid nebulisasi | nebul | 0,5 mg nebul; 1 mg nebul | 0,25–0,5 mg nebul
budeform | Budesonid-formoterol inhaler | inhalasi | 2 x 1 hirup (160/4,5); 2 x 2 hirup (160/4,5)
aminofilin | Aminofilin | IV | 5 mg/kg IV bolus pelan; 0,5 mg/kg/jam drip | 5 mg/kg IV bolus pelan
teofilin | Teofilin | PO | 2 x 150 mg; 2 x 300 mg
mgso4-asma | Magnesium sulfat (asma) | IV | 2 g IV dalam 20 menit | 25–50 mg/kg IV dalam 20 menit
ambroksol | Ambroksol | PO | 3 x 30 mg | 0,5 mg/kg/kali 3 x sehari
nac | N-asetilsistein | PO | 3 x 200 mg; 1 x 600 mg
dmp | Dekstrometorfan | PO | 3 x 15 mg
ggs | Gliseril guaiakolat | PO | 3 x 100 mg
== Gastrointestinal
omeprazol | Omeprazol | PO, IV | 2 x 20 mg; 1 x 40 mg IV; 80 mg IV bolus lalu 8 mg/jam | 1 mg/kg/hari
lansoprazol | Lansoprazol | PO | 1 x 30 mg; 2 x 30 mg
pantoprazol | Pantoprazol | IV, PO | 1 x 40 mg IV; 1 x 40 mg PO
ranitidin | Ranitidin | PO, IV | 2 x 150 mg; 2 x 50 mg IV | 2–4 mg/kg/hari dibagi 2
antasida | Antasida | PO | 3 x 1 sdm (15 mL); 3 x 1 tablet kunyah | 0,5 mL/kg/kali
sukralfat | Sukralfat | PO | 4 x 1 g; 3 x 1 g
metoklopramid | Metoklopramid | PO, IV | 3 x 10 mg; 10 mg IV | 0,1 mg/kg/kali
domperidon | Domperidon | PO | 3 x 10 mg | 0,25 mg/kg/kali 3 x sehari
ondansetron | Ondansetron | IV, PO | 4 mg IV; 8 mg IV; 2 x 4 mg PO | 0,15 mg/kg IV
oralit | Oralit | PO | 200 mL tiap BAB cair; 2 L/hari | 50–100 mL tiap BAB cair (< 1 tahun); 100–200 mL tiap BAB cair (1–4 tahun); 75 mL/kg dalam 3 jam (rencana B)
zinc | Zinc | PO | 1 x 20 mg | 1 x 10 mg 10 hari (< 6 bulan); 1 x 20 mg 10 hari (≥ 6 bulan)
loperamid | Loperamid | PO | 4 mg lalu 2 mg tiap BAB cair (maks 16 mg)
attapulgit | Attapulgit | PO | 2 tablet tiap BAB cair
probiotik | Probiotik | PO | 1 x 1 sachet
laktulosa | Laktulosa | PO | 3 x 15 mL; 3 x 30 mL | 1 mL/kg/hari
bisakodil | Bisakodil | PO, rektal | 1 x 5–10 mg PO; 10 mg supositoria | 5 mg supositoria
diosmin | Diosmin-hesperidin | PO | 3 x 1.000 mg (4 hari pertama)
supp-hemoroid | Supositoria antihemoroid | per rektal | 2 x 1 supositoria
psyllium | Psyllium (ispaghula husk) | PO | 1–3 x 1 sachet
hiosin | Hiosin butilbromida | PO, IV | 3 x 10 mg; 20 mg IV | 0,3–0,6 mg/kg/kali
ursodeoksikolat | Asam ursodeoksikolat | PO | 2 x 250 mg; 3 x 250 mg | 10–15 mg/kg/hari
oktreotid | Oktreotid | IV | 50 mcg IV bolus lalu 50 mcg/jam
== Alergi dan kortikosteroid
ctm | Klorfeniramin maleat (CTM) | PO | 3 x 4 mg | 0,35 mg/kg/hari dibagi 3–4
siproheptadin | Siproheptadin (perangsang nafsu makan) | PO | 3 x 2 mg
cetirizin | Cetirizin | PO | 1 x 10 mg | 2 x 2,5 mg (2–6 tahun); 1 x 10 mg (≥ 12 tahun)
pseudoefedrin | Pseudoefedrin | PO | 3 x 60 mg; 3 x 120 mg
triamsinolon-im | Triamsinolon injeksi IM | IM | 40 mg IM tiap bulan
loratadin | Loratadin | PO | 1 x 10 mg | 1 x 5 mg (2–12 tahun, < 30 kg)
montelukast | Montelukast | PO | 1 x 10 mg; 1 x 4 mg kunyah
difenhidramin | Difenhidramin | IV, IM | 10–20 mg IV/IM; 50 mg IV | 1–2 mg/kg
deksametason | Deksametason | IV, IM, PO | 5 mg IV; 10 mg IV; 3 x 0,5 mg PO; 2 x 6 mg IM 2 hari (pematangan paru) | 0,15–0,6 mg/kg IV; 0,6 mg/kg PO dosis tunggal (croup)
metilprednisolon | Metilprednisolon | IV, PO | 125 mg IV; 40 mg IV; 3 x 4 mg PO; 1 g IV 3 hari (pulse) | 1–2 mg/kg
hidrokortison | Hidrokortison | IV | 100 mg IV; 200 mg IV | 4 mg/kg IV
prednison | Prednison | PO | 1 x 40 mg 5 hari; 1 x 5–10 mg; 1 mg/kg/hari | 1–2 mg/kg/hari (maks 40 mg)
== Antikonvulsan dan neurologi
diazepam | Diazepam | IV, rektal, PO | 10 mg IV pelan; 10 mg rektal; 3 x 2 mg PO | 0,3–0,5 mg/kg IV pelan (maks 10 mg); 5 mg; 10 mg
midazolam | Midazolam | IV, IM, bukal | 5 mg IV; 10 mg IM; 1–2 mg IV (sedasi) | 0,2 mg/kg IM/bukal; 0,1–0,2 mg/kg IV
fenitoin | Fenitoin | IV, PO | 20 mg/kg IV dalam 20 menit; 3 x 100 mg PO | 20 mg/kg IV dalam 20 menit; 5–8 mg/kg/hari PO
fenobarbital | Fenobarbital | IV, PO | 20 mg/kg IV; 2 x 30 mg PO | 20 mg/kg IV; 3–5 mg/kg/hari PO
valproat | Asam valproat | PO | 2 x 250 mg; 2 x 500 mg | 10–15 mg/kg/hari dibagi 2
karbamazepin | Karbamazepin | PO | 2 x 100 mg; 2 x 200 mg | 10–20 mg/kg/hari dibagi 2
levetirasetam | Levetirasetam | PO, IV | 2 x 500 mg; 2 x 1.000 mg | 10–20 mg/kg/kali 2 x sehari
amitriptilin | Amitriptilin | PO | 1 x 12,5 mg malam; 1 x 25 mg malam
gabapentin | Gabapentin | PO | 1 x 300 mg malam; 3 x 300 mg
flunarizin | Flunarizin | PO | 1 x 5 mg malam; 1 x 10 mg malam
ergotamin | Ergotamin-kafein | PO | 1 tablet (1 mg/100 mg) saat serangan, maks 6 tablet/hari
betahistin | Betahistin | PO | 3 x 6 mg; 3 x 12 mg
piridostigmin | Piridostigmin | PO | 3 x 60 mg
== Psikiatri
haloperidol | Haloperidol | PO, IM | 2 x 1,5 mg; 2 x 5 mg; 5 mg IM
risperidon | Risperidon | PO | 2 x 1 mg; 2 x 2 mg
klorpromazin | Klorpromazin | PO, IM | 3 x 25 mg; 25–50 mg IM
fluoksetin | Fluoksetin | PO | 1 x 20 mg pagi
sertralin | Sertralin | PO | 1 x 50 mg
alprazolam | Alprazolam | PO | 1 x 0,25 mg; 2 x 0,5 mg
lorazepam | Lorazepam | PO, IV | 1 x 1 mg; 2 mg IV
== Obstetri
oksitosin | Oksitosin | IM, IV | 10 IU IM (manajemen aktif kala III); 20 IU dalam 500 mL drip 40 tpm; 10 IU dalam 500 mL drip mulai 8 tpm (induksi)
misoprostol | Misoprostol | PO, SL, pervaginam | 600 mcg PO; 800 mcg SL; 25 mcg pervaginam tiap 6 jam
metilergometrin | Metilergometrin | IM | 0,2 mg IM
progesteron | Progesteron (penguat kandungan) | PO | 2 x 200 mg; 3 x 10 mg
mgso4 | Magnesium sulfat (preeklamsia) | IV, IM | 4 g IV dalam 15–20 menit lalu 1 g/jam; 4 g IV lalu 10 g IM (5 g tiap bokong); 2 g IV bolus cepat
mgso4-rumatan | Magnesium sulfat rumatan (preeklamsia) | IV | 1 g/jam; 6 g/jam
asamfolat | Asam folat | PO | 1 x 400 mcg; 1 x 1 mg; 1 x 5 mg
ttd | Tablet tambah darah (Fe + folat) | PO | 1 x 1 tablet; 2 x 1 tablet
kalsium-hamil | Kalsium (suplemen hamil) | PO | 1 x 1 g; 1,5–2 g/hari
== Vitamin, mineral, elektrolit
vita | Vitamin A | PO | 200.000 IU (nifas) | 100.000 IU (6–11 bulan); 200.000 IU
vitbkomp | Vitamin B kompleks | PO | 1 x 1 tablet; 3 x 1 tablet
tiamin | Tiamin (vitamin B1) | IV, PO | 100 mg IV; 1 x 100 mg PO
piridoksin | Piridoksin (vitamin B6) | PO | 1 x 10 mg; 1 x 25 mg | 1 x 10 mg
vitb12 | Vitamin B12 (sianokobalamin) | IM, PO | 1.000 mcg IM; 1 x 50 mcg PO
vitc | Vitamin C | PO | 1 x 60 mg; 1 x 100 mg; 2 x 500 mg
besi-iv | Besi intravena (besi dekstran/sukrosa) | IV | 100 mg IV; 200 mg IV
sf | Sulfas ferosus | PO | 3 x 200 mg; 1 x 200 mg | 3 mg/kg/hari Fe elemental; 6 mg/kg/hari Fe elemental (anemia)
vitk | Vitamin K (fitomenadion) | IV, IM | 10 mg IV pelan; 10 mg IM | 1 mg IM (bayi baru lahir); 2–3 mg IV
vitd | Vitamin D | PO | 1 x 1.000 IU; 1 x 5.000 IU | 400 IU/hari
kalsium-karbonat | Kalsium karbonat | PO | 3 x 500 mg
ca-glukonas | Kalsium glukonas 10% | IV | 10 mL IV pelan dalam 10 menit; 30 mL IV pelan | 0,5 mL/kg IV pelan
kcl | Kalium klorida | PO, IV | KSR 3 x 600 mg; KCl 25 mEq dalam 500 mL NaCl 0,9% drip | 0,5–1 mEq/kg IV pelan
== Nutrisi khusus
glukosa-oral | Glukosa 10% oral/NGT | PO, NGT | 50 mL
resomal | ReSoMal | PO, NGT | 5 mL/kg tiap 30 menit (2 jam pertama)
f75 | Formula F-75 | PO, NGT
f100 | Formula F-100 | PO, NGT
mineral-mix | Mineral mix (K, Mg, Zn) dalam formula | PO, NGT
skm | Susu kental manis sebagai makanan utama | PO
teh-botol | Teh manis di botol | PO
== Topikal kulit
permetrin | Permetrin 5% krim | topikal | oles seluruh tubuh, diamkan 8–12 jam, ulang 1 minggu | oles seluruh tubuh (> 2 bulan), diamkan 8 jam
salep24 | Salep 2-4 | topikal | 2 x oles 3 hari
mikonazol | Mikonazol 2% krim | topikal | 2 x oles 2–4 minggu
klotrimazol-vag | Klotrimazol vaginal | per vaginam | 1 g per vaginam; 100 mg per vaginam 6 hari
ketokonazol-top | Ketokonazol 2% krim/sampo | topikal | 2 x oles; sampo 2 x seminggu
hidrokortison-top | Hidrokortison 1–2,5% krim | topikal | 2 x oles tipis
betametason | Betametason 0,1% krim | topikal | 2 x oles tipis
klobetasol | Klobetasol 0,05% krim | topikal | 2 x oles tipis
mupirosin | Mupirosin 2% salep | topikal | 3 x oles 5–10 hari
asiklovir-top | Asiklovir 5% krim | topikal | 5 x oles
kalamin | Kalamin losion | topikal | 2–3 x oles
capsaicin | Capsaicin krim | topikal | 0,1% 3x/hari
silversulfadiazin | Silver sulfadiazin 1% krim | topikal | 1–2 x oles pada luka bakar
podofilin | Podofilin 25% | topikal | oles lesi, cuci 4 jam kemudian, ulang tiap minggu
tca | Asam trikloroasetat 80–90% | topikal | oles lesi tiap minggu
asamsalisilat | Asam salisilat 2% salep | topikal | 2 x oles
lidokain-top | Lidokain gel/salep topikal | topikal | Oles 2–3 x sehari
== Mata dan THT
kloramfenikol-mata | Kloramfenikol tetes mata 0,5% | tetes mata | 4–6 x 1 tetes; 1 tetes tiap 2 jam
levofloksasin-mata | Levofloksasin tetes mata 0,5% | tetes mata | 4 x 1 tetes; 1 tetes tiap 2 jam
gentamisin-mata | Gentamisin tetes/salep mata | tetes mata | 4 x 1 tetes; 3 x oles salep
timolol | Timolol 0,5% tetes mata | tetes mata | 2 x 1 tetes
deksametason-mata | Deksametason 0,1% tetes mata | tetes mata | 3–4x/hari; 1 tetes tiap jam
tropikamid | Tropikamid 1% tetes mata | tetes mata | 1 tetes
latanoprost | Latanoprost 0,005% tetes mata | tetes mata | 1 x 1 tetes malam
nafazolin | Nafazolin tetes mata | tetes mata | 3 x 1 tetes
pilokarpin | Pilokarpin 2% tetes mata | tetes mata | 1 tetes tiap 15 menit 4 kali; 4 x 1 tetes
asetazolamid | Asetazolamid | PO, IV | 3 x 250 mg; 2 x 500 mg
airmata | Air mata buatan | tetes mata | 4–6 x 1 tetes
ofloksasin-mata | Ofloksasin 0,3% tetes mata | tetes mata | 4 x 1 tetes 10 hari; 1 tetes tiap 2 jam
kloramfenikol-salep | Kloramfenikol 1% salep mata | salep mata | 1 x oles malam; 3 x oles
asiklovir-mata | Asiklovir 3% salep mata | salep mata | 5x/hari 10 hari
ofloksasin-telinga | Ofloksasin tetes telinga | tetes telinga | 2 x 5 tetes; 2 x 10 tetes
karbogliserin | Karbogliserin 10% tetes telinga | tetes telinga | 3 x 3–5 tetes 3 hari
h2o2 | H2O2 3% tetes telinga | tetes telinga | 3 x 5 tetes
dekongestan | Oksimetazolin semprot hidung | semprot hidung | 2 x 1–2 semprot (maks 3–5 hari)
mometason-nasal | Mometason semprot hidung | semprot hidung | 1 x 2 semprot tiap lubang
flutikason-nasal | Flutikason furoat semprot hidung | intranasal | 1 x 2 puff tiap lubang
nacl-nasal | NaCl 0,9% semprot/cuci hidung | semprot hidung | 3 x 2 semprot
== Antidot dan lainnya
nalokson | Nalokson | IV, IM | 0,4 mg IV; 2 mg IV | 0,1 mg/kg IV
flumazenil | Flumazenil | IV | 0,2 mg IV
pralidoksim | Pralidoksim | IV | 1–2 g IV dalam 30 menit | 25–50 mg/kg IV
nac-iv | N-asetilsistein IV (antidot parasetamol) | IV | 150 mg/kg IV dalam 1 jam, lalu 50 mg/kg 4 jam, lalu 100 mg/kg 16 jam
karbonaktif | Karbon aktif | PO | 1 g/kg PO (maks 50 g) | 1 g/kg PO
traneksamat | Asam traneksamat | IV, PO | 1 g IV dalam 10 menit; 3 x 500 mg PO | 15 mg/kg IV
tt | Tetanus toksoid/Td | IM | 0,5 mL IM | 0,5 mL IM (DT/Td sesuai usia)
bcg | Vaksin BCG | intrakutan | 0,05 mL intrakutan; 0,1 mL intrakutan
hti | Imunoglobulin antitetanus (HTIG) | IM | 250 IU IM; 500 IU IM | 250 IU IM
sabu | Serum antibisa ular (SABU) | IV | 2 vial dalam 100 mL NaCl 0,9% IV | 2 vial (dosis sama dengan dewasa)
var | Vaksin antirabies (VAR) | IM | 0,5 mL IM hari 0 (2 dosis), 7, 21 | 0,5 mL IM hari 0 (2 dosis), 7, 21
sar | Serum antirabies (SAR) | infiltrasi | 40 IU/kg infiltrasi di sekitar luka | 40 IU/kg infiltrasi
alopurinol | Alopurinol | PO | 1 x 100 mg; 1 x 300 mg
tamsulosin | Tamsulosin | PO
finasterid | Finasterid | PO | 1 x 5 mg
glukosamin | Glukosamin-kondroitin | PO | 1 x 1.500 mg
kolkisin | Kolkisin | PO | 2 x 0,5 mg; 1,2 mg lalu 0,6 mg 1 jam kemudian
`;

const PROSEDUR = `
== Prosedur
pr-nebulisasi | Nebulisasi
pr-wsd | Pemasangan WSD
pr-torakosentesis | Torakosentesis
pr-parasentesis | Parasentesis
pr-perikardiosentesis | Perikardiosentesis
pr-jahit | Jahit luka (hecting)
pr-debridemen | Debridemen luka
pr-insisi | Insisi dan drainase abses
pr-ekstraksikuku | Ekstraksi kuku
pr-bendaasing | Ekstraksi benda asing (mata/telinga/hidung)
pr-irigasimata | Irigasi mata
pr-tampon | Tampon hidung anterior
pr-tampon-post | Tampon posterior (Bellocq)
pr-epistaksis | Duduk condong ke depan, tekan cuping hidung 10 menit
pr-biopsi | Biopsi jaringan di tempat
pr-rbl | Ligasi pita karet (rubber band ligation)
pr-bidai | Pasang bidai/imobilisasi fraktur
pr-reposisi | Reposisi dislokasi
pr-rawatluka | Rawat luka dan cuci luka
pr-kompres | Kompres (hangat/dingin)
pr-cuciluka-rabies | Cuci luka dengan sabun di air mengalir 15 menit
pr-dinginkan | Dinginkan luka bakar dengan air mengalir suhu ruang 20 menit
pr-balut-lb | Tutup luka bakar dengan tulle/kasa lembap atau foam dressing
pr-eskarotomi | Eskarotomi
pr-persalinan | Pertolongan persalinan normal (APN)
pr-mak3 | Manajemen aktif kala III
pr-kbi | Kompresi bimanual interna
pr-manualplasenta | Manual plasenta
pr-terminasi | Terminasi kehamilan (induksi)
pr-akdr | Pemasangan AKDR
pr-kuret | Kuretase/aspirasi vakum manual (AVM)
pr-imunoterapi | Imunoterapi alergen subkutan
pr-injeksi-ia | Injeksi kortikosteroid intraartikular
== Nonfarmakologis
nf-gizi | Terapi gizi medis (diet sesuai kebutuhan kalori)
nf-rendahgaram | Diet rendah garam
nf-tkp | Diet tinggi kalori tinggi protein
nf-aktivitas | Program aktivitas fisik terstruktur
nf-tirah | Tirah baring
nf-rokok | Konseling berhenti merokok
nf-fisioterapi | Fisioterapi dada
nf-elevasi | Elevasi tungkai
nf-hidrasi | Minum air putih cukup
nf-postur | Perbaiki postur, hindari mengangkat beban berat
nf-turunbb | Program penurunan berat badan
nf-latihan | Latihan low-impact dan penguatan otot
nf-alatbantu | Alat bantu jalan dan pelindung sendi
nf-urut | Pijat/urut keras di area nyeri
nf-torniket | Rotating tourniquet di keempat tungkai
nf-douching | Bilas vagina dengan antiseptik atau sabun sirih
nf-tengadah | Kepala ditengadahkan dan berbaring telentang
nf-kompres-alkohol | Kompres alkohol seluruh badan
nf-balur | Balur bawang merah dan minyak di dada
nf-muntah | Rangsang muntah dengan jari
nf-restrain | Restrain fisik ketat dan sumpal mulut
nf-ruang-gelap | Tempatkan pasien di ruang gelap
nf-apd | Wajibkan APD (kacamata pelindung) saat bekerja
nf-sirih-mata | Bilas mata dengan air rebusan daun sirih
nf-kuku | Potong kuku pendek, hindari menggaruk, pakai pelembap
nf-kompres-hangat | Kompres hangat segera
nf-probe | Eksplorasi luka tembak dengan jari atau klem
nf-kopi | Taburkan bubuk kopi pada luka
nf-es | Tempel es batu langsung di luka
nf-oles-pasta | Oles pasta gigi, mentega, atau kecap pada luka
nf-pecah-bula | Pecahkan dan kupas semua bula
nf-stop-steroid | Hentikan steroid oral mendadak
nf-lanjut-steroid | Lanjutkan steroid warung tanpa tapering
nf-sendok | Masukkan sendok atau jari ke mulut saat kejang
nf-rendam | Rendam duduk air hangat
nf-puasa | Puasa (persiapan operasi)
== Nutrisi bayi
nb-teknik | Ajarkan teknik memberi minum (posisi tegak, dot di atas lidah)
nb-haberman | Dot khusus (Haberman)
nb-laktasi | Konseling laktasi dan perah ASI
nb-sendawa | Tegakkan dan sendawakan setelah minum
nb-telentang | Minum dalam posisi telentang
nb-madu | Madu atau air gula pengganti ASI
nb-formula | Hentikan ASI, ganti susu formula
nb-dotbiasa | Dot biasa dengan lubang diperbesar
nb-mpasi | Lanjutkan ASI dan makan sedikit tapi sering
nb-oral | Optimalkan rute oral
nb-asi | ASI on demand tiap 2–3 jam
nb-mpasi-gizi | MPASI sesuai usia dengan protein hewani
nb-jadwal | Susun jadwal makan dan ASI harian
nb-bubur-encer | Bubur saring encer 2 kali sehari
nf-alergen | Hindari dan eliminasi alergen
== Evaluasi dan skrining
ev-td-ulang | Ukur ulang TD pada kunjungan berikutnya
ev-skor-kv | Hitung skor risiko kardiovaskular (Framingham/SCORE)
ev-abpm | Pemantauan TD ambulatori 24 jam (ABPM)
ev-bb | Pantau berat badan harian dan kepatuhan obat
ev-pantau-lab | Jadwalkan pemantauan lab dan kontrol berkala
ev-vct | Konseling pra-tes dan persetujuan tes HIV
ev-tes-pasangan | Tawarkan konseling dan tes untuk pasangan
ev-nyeri | Evaluasi nyeri dan fungsi saat kontrol
ev-anc | Jadwalkan kontrol ANC sesuai usia kehamilan
ev-syarat-mg | Cek syarat MgSO4 (refleks patela, urin, siapkan Ca glukonas)
ev-kontrol | Jadwalkan kontrol untuk evaluasi respons terapi
ev-pmo | Tunjuk PMO dan isi kartu pengobatan TB
ev-skrining-kontak | Skrining kontak serumah
ev-sumber-tb | Pastikan sumber penularan berobat teratur dan bermasker
ev-imunisasi-kejar | Rencanakan imunisasi kejar
ev-resume | Isi resume klinis dan formulir rujukan
ev-rencana-alergi | Resepkan epinefrin auto-injector dan rencana aksi alergi
ev-k3 | Koordinasi dengan K3 tempat kerja (ventilasi, APD)
ev-surat-sakit | Buat surat keterangan sakit
ev-skm | Lengkapi rekam medis dan surat keterangan medis
ev-psikoterapi | Psikoterapi suportif
ev-ppt | Hubungkan ke PPT/unit PPA dan pendampingan korban
ev-visum | Buat visum et repertum atas permintaan pasien
ev-panggil-pelaku | Telepon pelaku untuk menjemput pasien
ev-damai | Sarankan memaafkan pelaku dan tidak melapor
ev-lapor-tanpa-izin | Laporkan pelaku ke polisi tanpa persetujuan pasien
ev-bukti | Simpan pakaian dan proyektil dalam amplop bersegel
ev-buang-bukti | Gunting dan buang pakaian berdarah
ev-dahak | Evaluasi dahak sesuai jadwal pengobatan TB
ev-timbang | Timbang berat badan berkala
ev-psikososial | Konseling psikososial pasien dan keluarga
ev-dehidrasi | Nilai ulang derajat dehidrasi berkala
`;

export default { stabilisasi: bangun(STABIL, "grup"), obat: bangun(OBAT, "golongan"), prosedur: bangun(PROSEDUR, "grup") };
