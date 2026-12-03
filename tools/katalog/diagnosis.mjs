// Diagnosis catalog, grouped by system, SKDI-prioritised. Line: id | name | synonyms ("; " separated)
import { baris } from "./bangun.mjs";

const T = `
== Kardiovaskular
stemi | STEMI (infark miokard dengan elevasi ST) | infark miokard akut; IMA-EST; serangan jantung; MI
nstemi | NSTEMI (infark miokard tanpa elevasi ST) | IMA-NEST; infark miokard non-ST elevasi
uap | Angina pektoris tidak stabil | UAP; unstable angina
sap | Angina pektoris stabil | SAP; angina stabil; PJK stabil
pjk | Penyakit jantung koroner kronik | CAD; penyakit jantung iskemik
hipertensi | Hipertensi esensial | darah tinggi; HT
ht-urgensi | Hipertensi urgensi | krisis hipertensi tanpa kerusakan organ
ht-sekunder | Hipertensi sekunder | hipertensi renovaskular; hipertensi endokrin
pjh | Penyakit jantung hipertensi | HHD; hypertensive heart disease
ht-emergensi | Hipertensi emergensi | krisis hipertensi dengan kerusakan organ target
gagal-jantung | Gagal jantung kronik | CHF; heart failure; dekompensasi kordis kronik
gja | Gagal jantung akut / edema paru kardiogenik | ADHF; edema paru akut
syok-kardiogenik | Syok kardiogenik |
af | Fibrilasi atrium | atrial fibrillation; AF
svt | Takikardia supraventrikular | SVT; PSVT
vt | Takikardia ventrikel | VT
av-blok | Blok atrioventrikular derajat tinggi | AV block total; total AV block
henti-jantung | Henti jantung | cardiac arrest; VF
perikarditis | Perikarditis akut |
tamponade | Tamponade jantung |
miokarditis | Miokarditis |
endokarditis | Endokarditis infektif | IE
pjr | Penyakit jantung reumatik | RHD; stenosis mitral reumatik
demam-rematik | Demam reumatik akut |
diseksi-aorta | Diseksi aorta | aortic dissection
aneurisma-aorta | Aneurisma aorta abdominal | AAA
dvt | Trombosis vena dalam | DVT
pad | Penyakit arteri perifer | PAD; klaudikasio intermiten
varises | Varises tungkai | insufisiensi vena kronik
pjb-asianotik | Penyakit jantung bawaan asianotik (VSD/ASD/PDA) | VSD; ASD; PDA
tof | Tetralogi Fallot | PJB sianotik
kawasaki | Penyakit Kawasaki |
== Respirasi
asma | Asma bronkial | asma
asma-eksaserbasi | Asma eksaserbasi akut | serangan asma
ppok | PPOK | penyakit paru obstruktif kronik; COPD
ppok-eksaserbasi | PPOK eksaserbasi akut | AECOPD
pneumonia | Pneumonia komunitas | CAP; radang paru
pneumonia-anak | Pneumonia pada anak | bronkopneumonia
pneumonia-aspirasi | Pneumonia aspirasi |
tb-paru | Tuberkulosis paru | TB paru; TBC; koch pulmonum
tb-ro | Tuberkulosis resistan obat | TB-RO; MDR-TB
tb-milier | Tuberkulosis milier | TB milier; TB diseminata
tb-ekstraparu | Tuberkulosis ekstraparu (limfadenitis/pleura) | TB kelenjar; efusi pleura TB
tb-laten | Infeksi TB laten | ILTB
bronkitis-akut | Bronkitis akut |
bronkiolitis | Bronkiolitis |
bronkiektasis | Bronkiektasis |
emboli-paru | Emboli paru | PE; tromboemboli paru
pneumotoraks | Pneumotoraks spontan | kolaps paru
tension-pneumo | Tension pneumotoraks |
efusi-pleura | Efusi pleura |
hematotoraks | Hematotoraks |
hematotoraks-masif | Hematotoraks masif |
open-pneumo | Open pneumothorax (sucking chest wound) |
flail-chest | Flail chest |
empiema | Empiema |
edema-paru-nonkardio | ARDS | acute respiratory distress syndrome
ca-paru | Kanker paru | tumor paru; karsinoma bronkogenik
croup | Croup (laringotrakeobronkitis) | laringotrakeitis
pertusis | Pertusis | batuk rejan
influenza | Influenza | flu
covid | COVID-19 |
ispa | ISPA / common cold | rinofaringitis akut; selesma
== THT
faringitis | Faringitis akut | radang tenggorokan
tonsilitis | Tonsilitis akut | radang amandel
tonsilitis-kronik | Tonsilitis kronik |
abses-peritonsil | Abses peritonsil | quinsy
difteri | Difteri |
laringitis | Laringitis akut |
otitis-eksterna | Otitis eksterna |
oma | Otitis media akut | OMA
ome | Otitis media efusi | OME; otitis media serosa
omsk | Otitis media supuratif kronik | OMSK; congek
mastoiditis | Mastoiditis akut |
serumen | Serumen prop | kotoran telinga
benda-asing-telinga | Benda asing di telinga atau hidung |
rinitis-alergi | Rinitis alergi |
rinitis-vasomotor | Rinitis vasomotor |
hipertrofi-adenoid | Hipertrofi adenoid |
rinosinusitis | Rinosinusitis akut | sinusitis
epistaksis | Epistaksis | mimisan
npc | Karsinoma nasofaring | KNF; kanker nasofaring
vertigo-bppv | Vertigo posisional (BPPV) | BPPV
meniere | Penyakit Meniere |
tuli-sensorineural | Tuli sensorineural |
== Mata
konjungtivitis-bakteri | Konjungtivitis bakteri | mata merah belekan
konjungtivitis-virus | Konjungtivitis virus |
konjungtivitis-alergi | Konjungtivitis alergi |
hordeolum | Hordeolum | bintitan
kalazion | Kalazion |
pterigium | Pterigium |
perdarahan-subkonj | Perdarahan subkonjungtiva |
keratitis | Keratitis / ulkus kornea |
glaukoma-akut | Glaukoma akut sudut tertutup | glaukoma akut
glaukoma-kronik | Glaukoma kronik sudut terbuka |
glaukoma-neovaskular | Glaukoma neovaskular |
endoftalmitis | Endoftalmitis |
katarak | Katarak senilis |
uveitis | Uveitis anterior |
konjungtivitis-iritan | Konjungtivitis non-infeksi (iritan/toksik) | konjungtivitis akibat kerja; konjungtivitis kimia
dry-eye | Sindrom mata kering | dry eye syndrome; DES
episkleritis | Episkleritis |
skleritis | Skleritis |
konjungtivitis-gonore | Konjungtivitis gonore | oftalmia gonore
retinopati-dm | Retinopati diabetik |
retinopati-ht | Retinopati hipertensi |
ablasio | Ablasio retina |
kelainan-refraksi | Kelainan refraksi (miopia/hipermetropia/presbiopia) | rabun
trauma-kimia-mata | Trauma kimia mata |
benda-asing-kornea | Benda asing kornea |
== Gastrointestinal
gerd | GERD | refluks gastroesofageal
dispepsia | Dispepsia fungsional | maag
gastritis | Gastritis |
ulkus-peptik | Ulkus peptikum | tukak lambung
perforasi-gaster | Perforasi ulkus peptikum |
perdarahan-sca | Perdarahan saluran cerna atas | hematemesis melena
perdarahan-scb | Perdarahan saluran cerna bawah | hematokezia
gea | Gastroenteritis akut | diare akut; GEA
diare-dehidrasi-berat | Diare akut dengan dehidrasi berat |
disentri | Disentri basiler |
amebiasis | Amebiasis |
kolera | Kolera |
keracunan-makanan | Keracunan makanan |
demam-tifoid | Demam tifoid | tifus; typhoid fever
apendisitis | Apendisitis akut | usus buntu
apendisitis-perforasi | Apendisitis perforasi / peritonitis |
peritonitis | Peritonitis generalisata |
kolesistitis | Kolesistitis akut |
kolelitiasis | Kolelitiasis | batu empedu
kolangitis | Kolangitis akut |
pankreatitis | Pankreatitis akut |
hepatitis-a | Hepatitis A |
hepatitis-b | Hepatitis B |
hepatitis-c | Hepatitis C |
sirosis | Sirosis hati |
perlemakan-hati | Perlemakan hati non-alkoholik | NAFLD; fatty liver
abses-hati | Abses hati amebik |
ileus-obstruktif | Ileus obstruktif | obstruksi usus
hernia-inguinalis | Hernia inguinalis |
hernia-inkarserata | Hernia inkarserata / strangulata |
hemoroid | Hemoroid | wasir; ambeien
fisura-ani | Fisura ani |
abses-perianal | Abses perianal |
konstipasi | Konstipasi fungsional |
ibs | Sindrom usus iritabel | IBS
ca-kolorektal | Kanker kolorektal |
ca-hati | Karsinoma hepatoseluler |
askariasis | Askariasis | cacingan
ankilostomiasis | Ankilostomiasis | cacing tambang
intususepsi | Intususepsi | invaginasi
stenosis-pilorus | Stenosis pilorus hipertrofik |
hirschsprung | Penyakit Hirschsprung |
atresia-bilier | Atresia bilier |
celah-bibir-langit | Celah bibir dan langit-langit | labiopalatoskisis; CLP; bibir sumbing
labioskisis | Celah bibir saja (labioskisis) |
palatoskisis | Celah langit-langit saja (palatoskisis) |
pierre-robin | Sekuens Pierre Robin |
== Ginjal dan urologi
isk | Infeksi saluran kemih bawah (sistitis) | ISK; sistitis
pielonefritis | Pielonefritis akut |
urolitiasis | Urolitiasis / kolik renal | batu ginjal; batu saluran kemih
bph | Pembesaran prostat jinak | BPH
retensi-urin | Retensi urin akut |
aki | Gangguan ginjal akut | AKI; gagal ginjal akut
ckd | Penyakit ginjal kronik | PGK; CKD; gagal ginjal kronik
nefropati-dm | Nefropati diabetik |
sindrom-nefrotik | Sindrom nefrotik |
gnapsi | Glomerulonefritis akut pascastreptokokus | GNAPS
torsio-testis | Torsio testis |
epididimitis | Epididimitis |
fimosis | Fimosis |
parafimosis | Parafimosis |
hidrokel | Hidrokel |
ca-prostat | Kanker prostat |
== Endokrin dan metabolik
dm2 | Diabetes melitus tipe 2 | DM tipe 2; kencing manis; DMT2
dm1 | Diabetes melitus tipe 1 | DM tipe 1
prediabetes | Prediabetes (GDPT/TGT) | toleransi glukosa terganggu
dm-gestasional | Diabetes melitus gestasional | DMG
kad | Ketoasidosis diabetik | KAD; DKA
hhs | Status hiperglikemik hiperosmolar | HHS
hipoglikemia | Hipoglikemia |
neuropati-dm | Neuropati diabetik perifer |
kaki-diabetik | Kaki diabetik / ulkus diabetik |
obesitas | Obesitas |
overweight | Berat badan lebih |
dislipidemia | Dislipidemia | hiperkolesterolemia; hipertrigliseridemia
sindrom-metabolik | Sindrom metabolik |
hiperurisemia | Hiperurisemia |
hipertiroid | Hipertiroidisme / penyakit Graves | Graves; tirotoksikosis
krisis-tiroid | Krisis tiroid |
hipotiroid | Hipotiroidisme |
diabetes-insipidus | Diabetes insipidus |
struma | Struma nodosa nontoksik | gondok
cushing | Sindrom Cushing |
penyakit-cushing | Penyakit Cushing (adenoma hipofisis) |
tumor-adrenal | Tumor adrenal |
insufisiensi-adrenal | Insufisiensi adrenal / krisis adrenal |
hiponatremia | Hiponatremia |
hipokalemia | Hipokalemia |
hiperkalemia | Hiperkalemia |
osteoporosis | Osteoporosis |
gizi-buruk | Gizi buruk (marasmus/kwashiorkor) | malnutrisi berat
kwashiorkor | Gizi buruk tipe kwashiorkor |
gizi-kurang | Gizi kurang |
stunting | Perawakan pendek / stunting |
== Hematologi dan onkologi
anemia-defisiensi-besi | Anemia defisiensi besi | ADB
anemia-megaloblastik | Anemia megaloblastik |
anemia-penyakit-kronik | Anemia penyakit kronik |
anemia-aplastik | Anemia aplastik |
talasemia | Talasemia |
anemia-hemolitik | Anemia hemolitik |
itp | Imun trombositopenia | ITP
hemofilia | Hemofilia |
dic | Koagulasi intravaskular diseminata | DIC
leukemia-akut | Leukemia akut |
leukemia-kronik | Leukemia kronik |
limfoma | Limfoma |
limfadenitis | Limfadenitis |
ca-mammae | Kanker payudara | karsinoma mammae
fam | Fibroadenoma mammae | FAM
== Infeksi dan tropik
dbd | Demam berdarah dengue | DBD; DHF
demam-dengue | Demam dengue | DD
dss | Sindrom syok dengue | DSS
malaria-falsiparum | Malaria falsiparum |
malaria-vivaks | Malaria vivaks |
malaria-berat | Malaria berat |
leptospirosis | Leptospirosis |
chikungunya | Chikungunya |
campak | Campak | morbili
varisela | Varisela | cacar air
herpes-zoster | Herpes zoster | cacar ular; shingles
parotitis | Parotitis epidemika | gondongan; mumps
hfmd | Penyakit tangan, kaki, dan mulut | HFMD
rubela | Rubela |
hiv | Infeksi HIV |
aids | AIDS dengan infeksi oportunistik |
sepsis | Sepsis |
syok-septik | Syok septik |
tetanus | Tetanus |
rabies | Rabies / gigitan hewan penular rabies | GHPR
filariasis | Filariasis |
kusta | Kusta | lepra; Morbus Hansen
toksoplasmosis | Toksoplasmosis |
ensefalitis-toksoplasma | Ensefalitis toksoplasma | toksoplasmosis serebral; toxo otak
meningitis-kriptokokus | Meningitis kriptokokus | kriptokokosis SSP
abses-otak | Abses otak | abses serebri
limfoma-ssp | Limfoma SSP primer |
pml | Progressive multifocal leukoencephalopathy | PML
psikotik-zat | Gangguan psikotik akibat zat | psikosis ganja
fuo | Demam tanpa sebab jelas | FUO
== Neurologi
stroke-iskemik | Stroke iskemik | infark serebri; stroke non-hemoragik
stroke-hemoragik | Stroke hemoragik | perdarahan intraserebral
sah | Perdarahan subaraknoid | SAH
tia | Serangan iskemik sesaat | TIA
epilepsi | Epilepsi |
status-epileptikus | Status epileptikus |
kejang-demam | Kejang demam sederhana |
kejang-demam-kompleks | Kejang demam kompleks |
meningitis | Meningitis bakterialis |
ensefalitis | Ensefalitis |
tb-meningitis | Meningitis tuberkulosis |
migrain | Migrain |
tth | Nyeri kepala tipe tegang | tension-type headache
cluster | Nyeri kepala klaster |
bell-palsy | Bell's palsy | parese nervus fasialis perifer
gbs | Sindrom Guillain-Barré | GBS
miastenia | Miastenia gravis |
parkinson | Penyakit Parkinson |
demensia | Demensia |
cts | Sindrom terowongan karpal | CTS
hnp | Hernia nukleus pulposus | HNP; saraf kejepit
cedera-kepala-ringan | Cedera kepala ringan | komosio serebri
cedera-kepala-berat | Cedera kepala sedang-berat |
edh | Perdarahan epidural | EDH
sdh | Perdarahan subdural | SDH
tumor-otak | Tumor otak |
delirium | Delirium |
neuropati-perifer | Neuropati perifer |
== Muskuloskeletal
oa | Osteoartritis | OA
ra | Artritis reumatoid | RA
gout | Artritis gout | asam urat
artritis-septik | Artritis septik |
sle | Lupus eritematosus sistemik | SLE
lbp | Nyeri punggung bawah mekanik | LBP
fraktur-terbuka | Fraktur terbuka |
fraktur-tertutup | Fraktur tertutup |
fraktur-femur | Fraktur leher femur |
dislokasi | Dislokasi sendi |
sprain | Sprain / strain |
osteomielitis | Osteomielitis |
sindrom-kompartemen | Sindrom kompartemen |
spondilitis-tb | Spondilitis tuberkulosis | Pott's disease
myalgia | Mialgia |
== Kulit dan kelamin
skabies | Skabies | kudis
tinea-korporis | Tinea korporis | kurap
tinea-kruris | Tinea kruris |
tinea-kapitis | Tinea kapitis |
tinea-pedis | Tinea pedis | kutu air
pitiriasis-versikolor | Pitiriasis versikolor | panu
kandidiasis-kulit | Kandidiasis kutis |
kandidiasis-esofagus | Kandidiasis esofagus | kandidiasis orofaringeal-esofageal; esofagitis kandida
impetigo | Impetigo |
selulitis | Selulitis |
erisipelas | Erisipelas |
abses-kulit | Abses / furunkel / karbunkel |
dermatitis-atopik | Dermatitis atopik | eksim
dermatitis-kontak | Dermatitis kontak |
dermatitis-seboroik | Dermatitis seboroik |
urtikaria | Urtikaria | biduran
sjs | Sindrom Stevens-Johnson / NET | SJS; TEN
psoriasis | Psoriasis |
liken-simpleks | Liken simpleks kronikus | neurodermatitis sirkumskripta; LSK
liken-planus | Liken planus |
akne | Akne vulgaris | jerawat
veruka | Veruka vulgaris | kutil
moluskum | Moluskum kontagiosum |
luka-bakar | Luka bakar |
luka-bakar-kimia | Luka bakar kimia |
ssss | Staphylococcal scalded skin syndrome | SSSS
trauma-inhalasi | Trauma inhalasi |
keracunan-co | Keracunan CO | intoksikasi karbon monoksida
kekerasan-anak | Kekerasan pada anak | child abuse
pedikulosis | Pedikulosis kapitis | kutu rambut
gonore | Gonore | kencing nanah
uretritis-ng | Uretritis nongonokokus |
sifilis | Sifilis |
kondiloma | Kondiloma akuminata | kutil kelamin
herpes-genital | Herpes simpleks genital |
vaginosis-bakteri | Vaginosis bakterial |
trikomoniasis | Trikomoniasis |
kandidiasis-vulvovagina | Kandidiasis vulvovaginal | keputihan jamur
== Obstetri dan ginekologi
hamil-normal | Kehamilan normal |
abortus-iminens | Abortus iminens |
abortus-inkomplit | Abortus inkomplit |
abortus-komplit | Abortus komplit |
abortus-insipiens | Abortus insipiens |
missed-abortion | Missed abortion | abortus tertunda
kehamilan-ektopik | Kehamilan ektopik terganggu | KET
mola | Mola hidatidosa | hamil anggur
hiperemesis | Hiperemesis gravidarum |
preeklamsia | Preeklamsia |
preeklamsia-berat | Preeklamsia berat |
eklamsia | Eklamsia |
hellp | Sindrom HELLP |
ht-gestasional | Hipertensi gestasional |
plasenta-previa | Plasenta previa |
solusio | Solusio plasenta |
kpd | Ketuban pecah dini | KPD
partus-prematurus | Persalinan prematur iminens |
hpp | Perdarahan pascapersalinan | HPP; atonia uteri
anemia-hamil | Anemia dalam kehamilan |
endometritis | Endometritis pascapersalinan |
mastitis | Mastitis |
pid | Penyakit radang panggul | PID
kista-ovarium | Kista ovarium |
torsio-ovarium | Torsio kista ovarium |
mioma | Mioma uteri |
ca-serviks | Kanker serviks |
dismenore | Dismenore primer |
amenore | Amenore sekunder |
menopause | Sindrom menopause |
== Anak dan neonatus
ikterus-fisiologis | Ikterus neonatorum fisiologis |
ikterus-patologis | Hiperbilirubinemia patologis |
sepsis-neonatorum | Sepsis neonatorum |
asfiksia | Asfiksia neonatorum |
bblr | Bayi berat lahir rendah | BBLR
rds | Sindrom gawat napas neonatus | RDS; HMD
gdd | Keterlambatan perkembangan global |
adhd | ADHD |
autisme | Gangguan spektrum autisme |
== Psikiatri
depresi | Gangguan depresi mayor |
cemas | Gangguan cemas menyeluruh |
panik | Gangguan panik | serangan panik
skizofrenia | Skizofrenia |
bipolar | Gangguan bipolar |
psikotik-akut | Gangguan psikotik akut |
insomnia | Insomnia |
somatisasi | Gangguan somatisasi |
ptsd | Gangguan stres pascatrauma | PTSD
adiksi-alkohol | Gangguan penggunaan alkohol |
adiksi-napza | Gangguan penggunaan NAPZA |
== Kegawatdaruratan dan lainnya
anafilaksis | Syok anafilaktik | anafilaksis
anafilaksis-ringan | Anafilaksis tanpa syok | reaksi anafilaksis
angioedema-herediter | Angioedema herediter |
sinkop-vasovagal | Sinkop vasovagal | pingsan vasovagal
syok-hipovolemik | Syok hipovolemik / hemoragik |
dehidrasi | Dehidrasi |
heat-stroke | Heat stroke |
keracunan-organofosfat | Keracunan organofosfat |
keracunan-parasetamol | Intoksikasi parasetamol |
intoksikasi-opioid | Intoksikasi opioid |
gigitan-ular | Gigitan ular berbisa |
tenggelam | Tenggelam |
trauma-multipel | Trauma multipel |
trauma-toraks | Trauma toraks tumpul |
trauma-abdomen | Trauma abdomen tumpul |
vulnus-laceratum | Vulnus laseratum | luka robek
vulnus-punctum | Vulnus punctum | luka tusuk
kdrt-fisik | Kekerasan fisik dalam rumah tangga (permintaan visum) | KDRT; assault by bodily force; request for expert evidence; kekerasan tumpul
luka-tembak-dada | Luka tembak dada dengan hematopneumotoraks | vulnus sclopetorum; GSW dada; luka tembak masuk
fraktur-blowout | Fraktur dasar orbita (blow-out) |
hifema | Hifema traumatik |
fraktur-basis-kranii | Fraktur basis kranii | raccoon eyes
selulitis-preseptal | Selulitis preseptal |
kekerasan-seksual | Kekerasan seksual |
kostokondritis | Kostokondritis / nyeri dinding dada | sindrom Tietze
`;

const syn = (s) => String(s || "").split(";").map((x) => x.trim()).filter(Boolean);
export default baris(T).map(([grup, [id, nama, sinonim]]) => ({ id, grup, nama, sinonim: syn(sinonim) }));
