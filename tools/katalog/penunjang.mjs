// Investigations catalog. Group line: "== Grup / Subgrup".
// id | label | minutes until the result | availability (p = puskesmas, o = poli RS, i = IGD RS) | normal result ("dewasa ;; anak ;; bayi", "L: … // P: …") | reference values | consistency group (optional)
// Items in one consistency group must be overridden together on a patient (e.g. a DM patient overrides every glucose test).
import { baris, perUsia, tersedia } from "./bangun.mjs";

const T = `
== Bedside / Bedside
gds | GDS (glukometer) | 2 | poi | GDS 105 mg/dL ;; GDS 95 mg/dL ;; GDS 85 mg/dL | GDS < 200 mg/dL; hipoglikemia < 70 mg/dL | glukosa
ekg | EKG 12 sadapan | 5 | poi | Irama sinus 78 x/menit, aksis normal, gelombang P normal, PR 0,16 s, QRS 0,08 s, tidak ada perubahan ST-T, QTc 400 ms. ;; Irama sinus 95 x/menit, aksis normal, tidak ada perubahan ST-T. ;; Irama sinus 130 x/menit, aksis kanan sesuai usia, tidak ada perubahan ST-T. | Dewasa: HR 60–100, PR 0,12–0,20 s, QRS < 0,12 s
ekg-kanan | EKG sisi kanan dan posterior | 5 | poi | V3R–V4R dan V7–V9 tidak ada elevasi ST. ;; Tidak ada elevasi ST di sadapan kanan dan posterior. ;; Tidak ada kelainan. | Elevasi ST ≥ 0,5 mm (V7–V9) atau ≥ 1 mm (V4R) bermakna
spo2 | Pulse oksimetri | 1 | poi | SpO2 98% udara ruang. | SpO2 ≥ 95%
hcg | Tes kehamilan urin | 5 | poi | Tes kehamilan (β-hCG urin) negatif. | Negatif
dipstik | Urin dipstik | 3 | poi | Protein −, glukosa −, keton −, darah −, nitrit −, leukosit esterase −. | Semua negatif
hb-poct | Hb POCT | 3 | poi | L: Hb 14,8 g/dL // P: Hb 13,2 g/dL ;; Hb 12,4 g/dL ;; Hb 11,4 g/dL | L 13–17, P 12–15, anak 11,5–15,5, bayi 10,5–13,5 g/dL | hb
ape | Arus puncak ekspirasi | 3 | poi | APE 95% nilai prediksi. ;; APE 95% nilai prediksi. ;; Tidak dapat dilakukan pada bayi. | ≥ 80% prediksi
ctg | CTG | 20 | oi | Pasien tidak sedang hamil; CTG tidak diindikasikan. ;; Tidak relevan. ;; Tidak relevan. | DJJ 110–160, variabilitas 5–25
== Laboratorium / Hematologi
dpl | Darah perifer lengkap | 30 | poi | L: Hb 15,0 g/dL; Ht 45%; eritrosit 5,0 juta/µL; leukosit 7.500/µL; trombosit 250.000/µL; MCV 88 fL; MCH 30 pg; MCHC 33 g/dL // P: Hb 13,5 g/dL; Ht 40%; eritrosit 4,6 juta/µL; leukosit 7.200/µL; trombosit 260.000/µL; MCV 87 fL; MCH 29 pg; MCHC 33 g/dL ;; Hb 12,5 g/dL; Ht 37%; eritrosit 4,6 juta/µL; leukosit 8.500/µL; trombosit 300.000/µL; MCV 82 fL; MCH 27 pg; MCHC 33 g/dL ;; Hb 11,5 g/dL; Ht 34%; eritrosit 4,3 juta/µL; leukosit 10.000/µL; trombosit 320.000/µL; MCV 78 fL; MCH 26 pg; MCHC 33 g/dL | Hb L 13–17, P 12–15 g/dL; leukosit 4.000–10.000 (anak 5.000–14.500, bayi 6.000–17.500); trombosit 150.000–400.000 | hb
hitjenis | Hitung jenis leukosit | 30 | poi | Basofil 0%, eosinofil 2%, batang 3%, segmen 60%, limfosit 30%, monosit 5%. ;; Basofil 0%, eosinofil 2%, batang 2%, segmen 50%, limfosit 40%, monosit 6%. ;; Basofil 0%, eosinofil 2%, batang 2%, segmen 32%, limfosit 58%, monosit 6%. | Dewasa: segmen 50–70%, limfosit 20–40%
led | LED | 60 | poi | L: LED 8 mm/jam // P: LED 12 mm/jam ;; LED 8 mm/jam | L < 15, P < 20 mm/jam
apusan | Apusan darah tepi | 60 | oi | Eritrosit normokrom normositer, leukosit jumlah dan morfologi normal, trombosit cukup, tidak ada sel muda atau parasit. | Normal
retikulosit | Retikulosit | 60 | oi | Retikulosit 1,0%. ;; Retikulosit 1,0%. ;; Retikulosit 1,2%. | 0,5–2,5%
hemostasis | PT/aPTT/INR | 45 | oi | PT 12,0 detik (kontrol 11,5); aPTT 32 detik (kontrol 31); INR 1,0. | PT 11–14 s, aPTT 25–35 s, INR 0,8–1,2
ddimer | D-dimer | 60 | oi | D-dimer 0,3 mg/L. | < 0,5 mg/L
goldar | Golongan darah dan crossmatch | 30 | poi | Golongan darah O, rhesus positif. | Kompatibel pada crossmatch mayor dan minor
fibrinogen | Fibrinogen | 60 | oi | Fibrinogen 300 mg/dL. | 200–400 mg/dL
== Laboratorium / Gula darah
gdp | Gula darah puasa | 15 | poi | GDP 88 mg/dL ;; GDP 85 mg/dL ;; GD puasa (sebelum menyusu) 80 mg/dL | < 100 normal; 100–125 prediabetes; ≥ 126 diabetes | glukosa
gd2pp | Gula darah 2 jam PP | 15 | poi | GD 2 jam PP 120 mg/dL ;; GD 2 jam PP 110 mg/dL ;; GD sesudah menyusu 95 mg/dL | < 140 mg/dL | glukosa
ttgo | TTGO 75 g | 150 | o | Glukosa puasa 88 mg/dL; 2 jam setelah beban 75 g 120 mg/dL. ;; Glukosa puasa 85 mg/dL; 2 jam 110 mg/dL (beban 1,75 g/kg). ;; Tidak dilakukan pada bayi; glukosa puasa 80 mg/dL. | 2 jam < 140 normal; 140–199 TGT; ≥ 200 diabetes | glukosa
hba1c | HbA1c | 60 | oi | HbA1c 5,2%. ;; HbA1c 5,0%. ;; HbA1c 5,0%. | < 5,7% normal; 5,7–6,4% prediabetes; ≥ 6,5% diabetes | glukosa
== Laboratorium / Kimia klinik
elektrolit | Elektrolit (Na, K, Cl) | 45 | oi | Natrium 140 mEq/L; kalium 4,0 mEq/L; klorida 102 mEq/L. ;; Natrium 138 mEq/L; kalium 4,2 mEq/L; klorida 103 mEq/L. ;; Natrium 138 mEq/L; kalium 4,8 mEq/L; klorida 104 mEq/L. | Na 135–145; K 3,5–5,0 (bayi 3,5–6,0); Cl 98–107 mEq/L
kalsium | Kalsium dan magnesium | 45 | oi | Kalsium 9,4 mg/dL; magnesium 2,0 mg/dL. ;; Kalsium 9,8 mg/dL; magnesium 2,0 mg/dL. ;; Kalsium 10,0 mg/dL; magnesium 2,0 mg/dL. | Ca 8,5–10,5 mg/dL; Mg 1,7–2,4 mg/dL
ginjal | Ureum dan kreatinin | 45 | oi | L: Ureum 25 mg/dL; kreatinin 0,9 mg/dL; eGFR 100 mL/menit/1,73 m² // P: Ureum 22 mg/dL; kreatinin 0,7 mg/dL; eGFR 100 mL/menit/1,73 m² ;; Ureum 15 mg/dL; kreatinin 0,4 mg/dL. ;; Ureum 10 mg/dL; kreatinin 0,3 mg/dL. | Ureum 10–50 mg/dL; kreatinin L 0,7–1,3, P 0,6–1,1, anak 0,3–0,7 mg/dL
asamurat | Asam urat | 45 | poi | L: Asam urat 5,5 mg/dL // P: Asam urat 4,5 mg/dL ;; Asam urat 3,5 mg/dL | L 3,4–7,0; P 2,4–5,7 mg/dL
hati | SGOT/SGPT | 45 | oi | SGOT 22 U/L; SGPT 20 U/L. ;; SGOT 28 U/L; SGPT 18 U/L. ;; SGOT 35 U/L; SGPT 25 U/L. | SGOT < 40, SGPT < 41 U/L (bayi sampai 60)
ldh | LDH | 60 | oi | LDH 180 U/L | 140–280 U/L
bilirubin | Bilirubin total/direk | 45 | oi | Bilirubin total 0,7 mg/dL; direk 0,2 mg/dL. | Total < 1,2; direk < 0,3 mg/dL
albumin | Albumin dan protein total | 45 | oi | Albumin 4,2 g/dL; protein total 7,0 g/dL. ;; Albumin 4,2 g/dL; protein total 6,8 g/dL. ;; Albumin 3,8 g/dL; protein total 6,0 g/dL. | Albumin 3,5–5,0 g/dL
alp | Alkali fosfatase dan GGT | 45 | oi | ALP 80 U/L; GGT 25 U/L. ;; ALP 250 U/L (normal untuk anak); GGT 15 U/L. ;; ALP 300 U/L (normal untuk bayi); GGT 30 U/L. | ALP dewasa 40–130 U/L (anak lebih tinggi); GGT < 60 U/L
lipid | Profil lipid | 60 | poi | L: Kolesterol total 170 mg/dL; LDL 100 mg/dL; HDL 48 mg/dL; TG 110 mg/dL // P: Kolesterol total 175 mg/dL; LDL 98 mg/dL; HDL 58 mg/dL; TG 100 mg/dL ;; Kolesterol total 150 mg/dL; LDL 90 mg/dL; HDL 55 mg/dL; TG 75 mg/dL ;; Kolesterol total 140 mg/dL; LDL 80 mg/dL; HDL 45 mg/dL; TG 90 mg/dL | Kolesterol total < 200; LDL < 100; HDL L > 40, P > 50; TG < 150 mg/dL
lpa | Lipoprotein(a) dan Apo B | 1440 | o | Lp(a) 18 mg/dL; Apo B 85 mg/dL | Lp(a) < 30 mg/dL; Apo B < 100 mg/dL
pankreas | Amilase dan lipase | 60 | oi | Amilase 60 U/L; lipase 40 U/L. | Amilase < 100; lipase < 60 U/L
crp | CRP | 45 | oi | CRP 3 mg/L. | < 5 mg/L (kuantitatif)
pct | Prokalsitonin | 60 | oi | Prokalsitonin 0,05 ng/mL. | < 0,5 ng/mL
laktat | Laktat | 15 | i | Laktat 1,2 mmol/L. | < 2 mmol/L
agd | Analisis gas darah | 15 | i | pH 7,40; pCO2 40 mmHg; pO2 95 mmHg; HCO3 24 mEq/L; BE 0; SaO2 98% (udara ruang). ;; pH 7,40; pCO2 38 mmHg; pO2 95 mmHg; HCO3 23 mEq/L; BE −1; SaO2 98%. ;; pH 7,40; pCO2 38 mmHg; pO2 90 mmHg; HCO3 22 mEq/L; BE −2; SaO2 97%. | pH 7,35–7,45; pCO2 35–45; HCO3 22–26
keton | Keton darah | 15 | oi | Keton darah (β-hidroksibutirat) 0,2 mmol/L. | < 0,6 mmol/L
amonia | Amonia | 60 | oi | Amonia 30 µmol/L. | < 50 µmol/L
== Laboratorium / Enzim jantung
troponin | hs-Troponin T | 60 | oi | hs-troponin T 8 ng/L. | < 14 ng/L
ckmb | CK-MB | 60 | oi | CK-MB 12 U/L. | < 24 U/L
ntprobnp | NT-proBNP | 60 | oi | NT-proBNP 80 pg/mL. ;; NT-proBNP 60 pg/mL. ;; NT-proBNP 200 pg/mL (normal untuk bayi). | < 125 pg/mL (usia < 75 tahun)
== Laboratorium / Urin dan feses
urinalisis | Urinalisis lengkap | 30 | poi | Kuning jernih; BJ 1,015; pH 6,0; protein −; glukosa −; keton −; darah −; nitrit −; leukosit esterase −; sedimen eritrosit 0–1/LPB, leukosit 0–2/LPB, silinder −, kristal −, bakteri −. | Protein, glukosa, keton, darah, nitrit negatif; leukosit < 5/LPB
albuminurin | Albumin urin (UACR) | 60 | o | UACR 12 mg/g. | < 30 mg/g
feses | Feses rutin | 30 | poi | Lembek, coklat; lendir −; darah −; leukosit 0–1/LPB; eritrosit 0/LPB; telur cacing −; amuba −; lemak −. ;; Lembek, coklat; lendir −; darah −; telur cacing −; amuba −. ;; Lembek, kuning; lendir −; darah −; leukosit 0–1/LPB. | Tidak ada darah, lendir, leukosit, parasit
fobt | Darah samar feses | 30 | poi | Darah samar feses negatif. | Negatif
== Lab lain / Serologi
ns1 | NS1 dengue | 15 | poi | NS1 negatif. | Negatif
dengueig | IgM/IgG anti-dengue | 15 | poi | IgM dan IgG anti-dengue negatif. | Negatif
widal | Widal/Tubex | 60 | poi | Tubex skor 2 (negatif); Widal titer O dan H < 1/80. | Tubex ≤ 3 negatif
malaria | Malaria (RDT dan apusan tebal/tipis) | 30 | poi | RDT malaria negatif; apusan tebal dan tipis tidak ditemukan plasmodium. | Negatif
hbsag | HBsAg | 30 | poi | HBsAg nonreaktif. | Nonreaktif
antihcv | Anti-HCV | 30 | oi | Anti-HCV nonreaktif. | Nonreaktif
hiv | Tes HIV (rapid) | 30 | poi | Anti-HIV nonreaktif (R1). | Nonreaktif
cd4 | Hitung CD4 | 1440 | o | CD4 850 sel/mm³ | 500–1.500 sel/mm³
vl-hiv | Viral load HIV | 4320 | o | HIV RNA tidak terdeteksi | Tidak terdeteksi
sifilis | Sifilis (RPR/TPHA) | 30 | poi | RPR nonreaktif; TPHA nonreaktif. | Nonreaktif
asto | ASTO | 60 | oi | ASTO 100 IU/mL. ;; ASTO 150 IU/mL. ;; ASTO < 100 IU/mL. | Dewasa < 200, anak < 250 IU/mL
leptospira | IgM leptospira | 60 | oi | IgM leptospira negatif. | Negatif
toxo | TORCH | 120 | o | IgM toksoplasma, rubela, CMV, HSV negatif. | IgM negatif
toxo-igg | Anti-Toxoplasma IgG/IgM | 1440 | o | IgG dan IgM anti-Toxoplasma negatif. | Negatif
crag | Antigen kriptokokus (CrAg) serum | 60 | o | CrAg negatif. | Negatif
== Lab lain / Mikrobiologi
bta | BTA sputum (SP) | 120 | poi | BTA negatif pada 2 spesimen (sewaktu, pagi). ;; BTA negatif (sputum induksi/bilas lambung). ;; BTA negatif (bilas lambung). | Negatif
tcm | TCM (Xpert MTB/RIF) | 120 | poi | MTB not detected. | Not detected
mantoux | Uji tuberkulin (Mantoux) | 4320 | poi | Indurasi 0 mm (negatif). | < 5 mm negatif; ≥ 10 mm positif (≥ 5 mm pada gizi buruk/HIV)
skor-tb | Sistem skoring TB anak | 10 | poi | Tidak relevan untuk dewasa. ;; Skor total 2 (< 6). ;; Skor total 2 (< 6). | ≥ 6 sugestif TB anak
kulturdarah | Kultur darah | 2880 | oi | Kultur darah 2 botol: tidak ada pertumbuhan kuman setelah 5 hari. | Steril
swab-pcr | Swab PCR SARS-CoV-2 | 1440 | oi | Negatif | Negatif
kulturuin | Kultur urin | 2880 | oi | Tidak ada pertumbuhan kuman bermakna (< 10.000 CFU/mL). | < 100.000 CFU/mL
kultur-feses | Kultur feses | 4320 | oi | Tidak tumbuh kuman patogen. | –
kultursputum | Kultur sputum dan uji kepekaan | 2880 | oi | Flora normal saluran napas. | Flora normal
kultur-sekret | Kultur dan uji kepekaan sekret (telinga/luka) | 4320 | oi | Tidak tumbuh kuman patogen. | –
gram | Pewarnaan Gram | 60 | oi | Tidak ditemukan kuman patogen. | Tidak ada kuman patogen
swab-tenggorok | Swab dan kultur tenggorok | 2880 | poi | Flora normal. | –
koh | KOH kerokan kulit | 15 | poi | KOH 10%: tidak ditemukan hifa atau spora. | Negatif
sediaan-basah | Sediaan basah dan KOH duh vagina | 15 | poi | Tidak tampak pseudohifa, ragi, flagel, atau clue cell. | –
ph-vagina | pH vagina | 5 | poi | pH 4,0 | 3,8–4,5
whiff | Whiff test | 5 | poi | Negatif, tidak amis. | Negatif
kultur-jamur | Kultur jamur | 4320 | o | Tidak tumbuh jamur. | –
== Lab lain / Hormon dan imunologi
tiroid | TSH dan FT4 | 120 | o | TSH 1,5 mIU/L; FT4 1,2 ng/dL. ;; TSH 2,0 mIU/L; FT4 1,3 ng/dL. ;; TSH 3,0 mIU/L; FT4 1,4 ng/dL. | TSH 0,4–4,0 mIU/L; FT4 0,8–1,8 ng/dL
ige | IgE total serum | 1440 | o | IgE total 60 IU/mL | < 100 IU/mL (dewasa)
triptase | Triptase serum | 1440 | o | Triptase 4 ng/mL. | < 11,4 ng/mL
ebv | IgA VCA dan EA EBV | 4320 | o | Nonreaktif | Nonreaktif
skin-prick | Skin prick test | 30 | o | Negatif terhadap alergen yang diuji. | –
pnif | Peak nasal inspiratory flow | 10 | o | PNIF 120 L/menit | Anak > 80 L/menit; dewasa > 100 L/menit
besi | Profil besi (SI, TIBC, feritin) | 120 | o | L: SI 100 µg/dL; TIBC 300 µg/dL; saturasi transferin 33%; feritin 150 ng/mL // P: SI 90 µg/dL; TIBC 310 µg/dL; saturasi transferin 29%; feritin 80 ng/mL ;; SI 80 µg/dL; TIBC 320 µg/dL; saturasi transferin 25%; feritin 40 ng/mL ;; SI 70 µg/dL; TIBC 330 µg/dL; saturasi transferin 21%; feritin 50 ng/mL | Feritin L 30–400, P 13–150 ng/mL; saturasi transferin 20–50%
elektroforesis-hb | Elektroforesis hemoglobin | 4320 | o | HbA 97%; HbA2 2,5%; HbF 0,5% | HbA2 < 3,5%; HbF < 1%
ana | ANA dan anti-dsDNA | 1440 | o | ANA negatif; anti-dsDNA negatif. | Negatif
kariotip | Analisis kromosom (kariotip) | 20160 | o | 46,XX atau 46,XY normal. | –
rf | RF dan anti-CCP | 120 | o | RF negatif; anti-CCP negatif. | Negatif
psa | PSA | 120 | o | L: PSA 1,0 ng/mL // P: Tidak relevan untuk perempuan. ;; Tidak relevan untuk anak. | < 4 ng/mL
cea | CEA | 1440 | o | CEA 1,8 ng/mL | < 5 ng/mL
kortisol | Kortisol pagi | 120 | o | Kortisol pagi 12 µg/dL. | 5–25 µg/dL
kortisol-urin | Kortisol urin 24 jam / LDDST | 1440 | o | Kortisol urin 24 jam normal; tersupresi pada LDDST. | Supresi pada LDDST
hddst | CRH/HDDST dan pencitraan adrenal-hipofisis | 2880 | o | Tidak dilakukan tanpa skrining positif. | Sesuai indikasi
acth | ACTH plasma | 1440 | o | ACTH 25 pg/mL. | 10–60 pg/mL
== Lab lain / Cairan tubuh
lcs | Analisis LCS (pungsi lumbal) | 120 | i | Jernih; tekanan normal; sel 2/µL; protein 30 mg/dL; glukosa 60 mg/dL (rasio LCS/darah 0,6); Gram dan BTA negatif. ;; Jernih; sel 3/µL; protein 25 mg/dL; glukosa 60 mg/dL; Gram negatif. ;; Jernih; sel 5/µL; protein 40 mg/dL; glukosa 55 mg/dL; Gram negatif. | Sel < 5/µL; protein 15–45 mg/dL; rasio glukosa > 0,6
pleura | Analisis cairan pleura | 120 | oi | Tidak ada efusi untuk diaspirasi. | Transudat: protein cairan/serum < 0,5, LDH cairan/serum < 0,6 (Light)
asites | Analisis cairan asites | 120 | oi | Tidak ada asites untuk diaspirasi. | SAAG ≥ 1,1 g/dL: hipertensi portal; PMN ≥ 250/µL: PBS
sendi | Analisis cairan sendi | 120 | oi | Tidak ada efusi sendi untuk diaspirasi. | Leukosit < 200/µL, jernih, kristal −
== Pencitraan / Rontgen
cxr | Foto toraks PA | 30 | poi | Cor tidak membesar (CTR < 50%); pulmo tidak tampak infiltrat; sinus kostofrenikus tajam; diafragma licin; tulang intak. ;; Cor tidak membesar (CTR < 50%); pulmo tidak tampak infiltrat; sinus tajam. ;; Cor tidak membesar (CTR < 55%, normal untuk bayi); timus tampak; pulmo bersih. | CTR < 50% (bayi < 55–60%)
cxr-ap | Foto toraks AP (portabel) | 20 | i | Cor tidak membesar; pulmo tidak tampak infiltrat; sinus tajam (proyeksi AP). | –
foto-humerus | Foto humerus AP-lateral | 30 | poi | Tidak tampak fraktur atau benda asing. | Normal
foto-trauma | Foto servikal, toraks, panggul (serial trauma) | 30 | oi | Tidak tampak fraktur atau kelainan. | Normal
bno | BNO polos | 30 | oi | Distribusi udara usus normal, tidak ada dilatasi atau air-fluid level, tidak tampak batu radioopak. | –
bno3 | BNO 3 posisi | 30 | oi | Tidak tampak air-fluid level, step ladder, atau udara bebas. | –
ro-ekstremitas | Rontgen ekstremitas | 30 | poi | Tidak tampak fraktur, dislokasi, atau lesi litik. | –
ro-vertebra | Rontgen vertebra | 30 | oi | Alignment baik, tidak tampak fraktur, listesis, atau destruksi korpus. | –
ro-kepala | Rontgen kepala/SPN | 30 | oi | Tidak tampak fraktur; sinus paranasal lusen. | –
ro-pelvis | Rontgen pelvis | 30 | oi | Tidak tampak fraktur atau dislokasi. | –
== Pencitraan / USG dan ekokardiografi
usg-abd | USG abdomen | 30 | oi | Hepar, kandung empedu, pankreas, lien, ginjal, vesika urinaria dalam batas normal; tidak ada cairan bebas. | –
usg-obs | USG obstetri | 30 | oi | Pasien tidak sedang hamil; uterus dan adneksa normal. ;; Tidak relevan. ;; Tidak relevan. | –
usg-fast | USG FAST | 10 | i | Tidak ada cairan bebas di hepatorenal, splenorenal, pelvis, dan perikardium. | –
usg-doppler | USG Doppler vena tungkai | 30 | oi | Vena kompresibel, tidak ada trombus. | –
usg-renal | USG Doppler arteri renalis | 45 | o | Ukuran kedua ginjal normal; aliran arteri renalis kedua sisi normal. | –
usg-karotis | USG karotis | 30 | o | Ketebalan intima-media normal, tidak ada plak. | IMT < 0,9 mm
usg-tiroid | USG tiroid | 30 | o | Tiroid ukuran normal, ekoparenkim homogen, tidak ada nodul. | –
usg-mammae | USG mammae | 30 | o | Tidak tampak massa. ;; Tidak relevan. ;; Tidak relevan. | –
eko | Ekokardiografi | 60 | oi | Dimensi ruang jantung normal, fungsi sistolik baik (EF 65%), tidak ada gangguan gerak dinding, katup normal. ;; Struktur dan fungsi jantung normal, tidak ada pirau. ;; Struktur dan fungsi jantung normal, tidak ada pirau. | EF ≥ 55%
== Pencitraan / CT dan MRI
ct-kepala | CT scan kepala tanpa kontras | 60 | oi | Tidak tampak perdarahan, infark, massa, atau pergeseran garis tengah. | –
foto-orbita | Foto polos orbita (Waters) | 60 | oi | Tidak tampak fraktur tulang orbita. | Normal
ct-kepala-kontras | CT scan kepala dengan kontras | 90 | oi | Tidak tampak lesi menyangat kontras, tidak ada edema atau pergeseran garis tengah. | Normal
ct-abd | CT scan abdomen | 90 | oi | Organ intraabdomen dalam batas normal. | –
ct-toraks | CT scan toraks | 90 | oi | Parenkim paru dan mediastinum normal. | –
ct-sinus | CT scan sinus paranasal | 60 | o | Sinus paranasal lusen, kompleks ostiomeatal terbuka. | –
ct-nasofaring | CT scan nasofaring dengan kontras | 60 | o | Nasofaring simetris, fossa Rosenmuller terbuka, tidak tampak massa. | –
ct-urografi | CT urografi kontras | 60 | o | Sistem pelviokalises dan ureter normal, tidak tampak batu. | –
ct-temporal | CT scan tulang temporal | 60 | o | Mastoid dan telinga tengah terpneumatisasi baik, tidak ada destruksi tulang. | –
cta | CT angiografi toraks/aorta | 90 | oi | Aorta normal, tidak ada diseksi; arteri pulmonalis tanpa emboli. | –
mri-kepala | MRI kepala | 240 | o | Tidak tampak kelainan parenkim otak. | –
mri-lumbal | MRI lumbosakral | 240 | o | Alignment baik, diskus intervertebralis normal, tidak ada penekanan radiks. | –
mri-sendi | MRI sendi | 240 | o | Kartilago, meniskus, dan ligamen dalam batas normal. | –
mamografi | Mamografi | 60 | o | BI-RADS 1. ;; Tidak relevan. ;; Tidak relevan. | –
== Pemeriksaan khusus / Pemeriksaan khusus
spirometri | Spirometri | 30 | o | FEV1 95% prediksi; FEV1/FVC 82%; tidak ada respons bermakna terhadap bronkodilator. ;; FEV1 95% prediksi; FEV1/FVC 85%. ;; Tidak dapat dilakukan pada bayi. | FEV1/FVC ≥ 70% (dewasa)
treadmill | Uji latih jantung (treadmill) | 60 | o | Uji latih negatif untuk iskemia. ;; Tidak dilakukan pada anak. ;; Tidak dilakukan pada bayi. | –
holter | Holter monitoring | 1440 | o | Irama sinus sepanjang perekaman, tidak ada aritmia bermakna. | –
endoskopi | Endoskopi saluran cerna atas | 120 | o | Esofagus, gaster, duodenum dalam batas normal. | –
kolonoskopi | Kolonoskopi | 180 | o | Mukosa kolon normal. | –
anoskopi | Anoskopi | 15 | o | Mukosa anus dan rektum distal normal, tidak tampak benjolan vaskular. | –
eeg | EEG | 120 | o | Gelombang dasar normal, tidak ada gelombang epileptiform. | –
tonometri | Tonometri | 10 | oi | TIO 15 mmHg kanan dan kiri. | 10–21 mmHg
slit-lamp | Slit lamp (konsul mata) | 30 | o | Segmen anterior normal kedua mata. | Normal
gonioskopi | Gonioskopi (konsul mata) | 30 | o | Sudut bilik mata terbuka kedua mata. | Sudut terbuka
fluoresein | Uji fluoresein | 10 | poi | Tidak ada defek epitel kornea. | Negatif
swab-konj | Swab dan Gram konjungtiva | 60 | o | Tidak ditemukan kuman; sel radang tidak ada. | Tidak ada kuman
schirmer | Schirmer I dan TBUT | 15 | o | Schirmer I 15 mm/5 menit; TBUT 12 detik. | Schirmer I ≥ 10 mm/5 menit; TBUT ≥ 10 detik
rose-bengal | Uji rose bengal | 10 | o | Negatif. | Negatif
fenilefrin-mata | Tes fenilefrin 10% | 15 | o | Tidak ada injeksi yang perlu diuji. | Injeksi hilang: episkleritis; menetap: skleritis
usg-mata | USG mata | 30 | o | Segmen posterior normal. | Normal
funduskopi | Funduskopi (konsul mata) | 60 | o | Retina dan papil normal, tidak ada retinopati. | –
audiometri | Audiometri | 30 | o | Ambang dengar normal (< 25 dB) kedua telinga. ;; Ambang dengar normal kedua telinga. ;; OAE pass kedua telinga. | < 25 dB
oae | OAE (otoacoustic emission) | 30 | o | OAE pass kedua telinga. | Pass
emg | ENMG | 120 | o | Konduksi saraf motorik dan sensorik normal. | –
biopsi | Biopsi/FNAB | 4320 | o | Tidak ada lesi untuk dibiopsi. | –
`;

export default baris(T).map(([g, [id, label, menit, kode, normal, rujukan, konsistensi]]) => {
  const [grup, sub] = g.split(" / ").map((x) => x.trim());
  return { id, grup, sub, label, waktuMenit: Number(menit), tersedia: tersedia(kode), normal: perUsia(normal), rujukan: rujukan === "–" ? "" : rujukan, ...(konsistensi ? { konsistensi } : {}) };
});
