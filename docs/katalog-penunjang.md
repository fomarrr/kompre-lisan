# Katalog penunjang (verifikasi)

Dibuat otomatis dari `data/katalog/penunjang.json` dengan `node tools/katalog/dokumen.mjs`; jangan diedit langsung.

154 pemeriksaan. Nilai di bawah adalah hasil normal default yang tampil bila kasus tidak meng-override. Usia: bayi < 1 tahun, anak 1–17 tahun, dewasa ≥ 18 tahun. ⚠ = perlu dicek.

## Bedside

**GDS (glukometer)** · 2 mnt · Puskesmas, Poli, IGD
- Dewasa: GDS 105 mg/dL
- Anak: GDS 95 mg/dL
- Bayi: GDS 85 mg/dL
- Rujukan: GDS < 200 mg/dL; hipoglikemia < 70 mg/dL

**EKG 12 sadapan** · 5 mnt · Puskesmas, Poli, IGD
- Dewasa: Irama sinus 78 x/menit, aksis normal, gelombang P normal, PR 0,16 s, QRS 0,08 s, tidak ada perubahan ST-T, QTc 400 ms.
- Anak: Irama sinus 95 x/menit, aksis normal, tidak ada perubahan ST-T.
- Bayi: Irama sinus 130 x/menit, aksis kanan sesuai usia, tidak ada perubahan ST-T.
- Rujukan: Dewasa: HR 60–100, PR 0,12–0,20 s, QRS < 0,12 s

**EKG sisi kanan dan posterior** · 5 mnt · Puskesmas, Poli, IGD
- Dewasa: V3R–V4R dan V7–V9 tidak ada elevasi ST.
- Anak: Tidak ada elevasi ST di sadapan kanan dan posterior.
- Bayi: Tidak ada kelainan.
- Rujukan: Elevasi ST ≥ 0,5 mm (V7–V9) atau ≥ 1 mm (V4R) bermakna

**Pulse oksimetri** · 1 mnt · Puskesmas, Poli, IGD
- Semua usia: SpO2 98% udara ruang.
- Rujukan: SpO2 ≥ 95%

**Tes kehamilan urin** · 5 mnt · Puskesmas, Poli, IGD
- Semua usia: Tes kehamilan (β-hCG urin) negatif.
- Rujukan: Negatif

**Urin dipstik** · 3 mnt · Puskesmas, Poli, IGD
- Semua usia: Protein −, glukosa −, keton −, darah −, nitrit −, leukosit esterase −.
- Rujukan: Semua negatif

**⚠ Hb POCT** · 3 mnt · Puskesmas, Poli, IGD
- Dewasa L: Hb 14,8 g/dL
- Dewasa P: Hb 13,2 g/dL
- Anak: Hb 12,4 g/dL
- Bayi: Hb 11,4 g/dL
- Rujukan: L 13–17, P 12–15, anak 11,5–15,5, bayi 10,5–13,5 g/dL
- ⚠ Sama dengan DPL: nilai bayi untuk usia 6–12 bulan, bukan neonatus.

**Arus puncak ekspirasi** · 3 mnt · Puskesmas, Poli, IGD
- Dewasa: APE 95% nilai prediksi.
- Anak: APE 95% nilai prediksi.
- Bayi: Tidak dapat dilakukan pada bayi.
- Rujukan: ≥ 80% prediksi

**CTG** · 20 mnt · Poli, IGD
- Dewasa: Pasien tidak sedang hamil; CTG tidak diindikasikan.
- Anak: Tidak relevan.
- Bayi: Tidak relevan.
- Rujukan: DJJ 110–160, variabilitas 5–25

## Laboratorium: Hematologi

**⚠ Darah perifer lengkap** · 30 mnt · Puskesmas, Poli, IGD
- Dewasa L: Hb 15,0 g/dL; Ht 45%; eritrosit 5,0 juta/µL; leukosit 7.500/µL; trombosit 250.000/µL; MCV 88 fL; MCH 30 pg; MCHC 33 g/dL
- Dewasa P: Hb 13,5 g/dL; Ht 40%; eritrosit 4,6 juta/µL; leukosit 7.200/µL; trombosit 260.000/µL; MCV 87 fL; MCH 29 pg; MCHC 33 g/dL
- Anak: Hb 12,5 g/dL; Ht 37%; eritrosit 4,6 juta/µL; leukosit 8.500/µL; trombosit 300.000/µL; MCV 82 fL; MCH 27 pg; MCHC 33 g/dL
- Bayi: Hb 11,5 g/dL; Ht 34%; eritrosit 4,3 juta/µL; leukosit 10.000/µL; trombosit 320.000/µL; MCV 78 fL; MCH 26 pg; MCHC 33 g/dL
- Rujukan: Hb L 13–17, P 12–15 g/dL; leukosit 4.000–10.000 (anak 5.000–14.500, bayi 6.000–17.500); trombosit 150.000–400.000
- ⚠ Nilai bayi (Hb 11,5) sesuai usia 6–12 bulan; neonatus normal Hb 14–20 g/dL. Kasus neonatus wajib meng-override.

**Hitung jenis leukosit** · 30 mnt · Puskesmas, Poli, IGD
- Dewasa: Basofil 0%, eosinofil 2%, batang 3%, segmen 60%, limfosit 30%, monosit 5%.
- Anak: Basofil 0%, eosinofil 2%, batang 2%, segmen 50%, limfosit 40%, monosit 6%.
- Bayi: Basofil 0%, eosinofil 2%, batang 2%, segmen 32%, limfosit 58%, monosit 6%.
- Rujukan: Dewasa: segmen 50–70%, limfosit 20–40%

**LED** · 60 mnt · Puskesmas, Poli, IGD
- Dewasa L: LED 8 mm/jam
- Dewasa P: LED 12 mm/jam
- Anak: LED 8 mm/jam
- Bayi: LED 8 mm/jam
- Rujukan: L < 15, P < 20 mm/jam

**Apusan darah tepi** · 60 mnt · Poli, IGD
- Semua usia: Eritrosit normokrom normositer, leukosit jumlah dan morfologi normal, trombosit cukup, tidak ada sel muda atau parasit.
- Rujukan: Normal

**Retikulosit** · 60 mnt · Poli, IGD
- Dewasa: Retikulosit 1,0%.
- Anak: Retikulosit 1,0%.
- Bayi: Retikulosit 1,2%.
- Rujukan: 0,5–2,5%

**PT/aPTT/INR** · 45 mnt · Poli, IGD
- Semua usia: PT 12,0 detik (kontrol 11,5); aPTT 32 detik (kontrol 31); INR 1,0.
- Rujukan: PT 11–14 s, aPTT 25–35 s, INR 0,8–1,2

**D-dimer** · 60 mnt · Poli, IGD
- Semua usia: D-dimer 0,3 mg/L.
- Rujukan: < 0,5 mg/L

**Golongan darah dan crossmatch** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: Golongan darah O, rhesus positif.
- Rujukan: Kompatibel pada crossmatch mayor dan minor

**Fibrinogen** · 60 mnt · Poli, IGD
- Semua usia: Fibrinogen 300 mg/dL.
- Rujukan: 200–400 mg/dL

## Laboratorium: Gula darah

**Gula darah puasa** · 15 mnt · Puskesmas, Poli, IGD
- Dewasa: GDP 88 mg/dL
- Anak: GDP 85 mg/dL
- Bayi: GD puasa (sebelum menyusu) 80 mg/dL
- Rujukan: < 100 normal; 100–125 prediabetes; ≥ 126 diabetes

**Gula darah 2 jam PP** · 15 mnt · Puskesmas, Poli, IGD
- Dewasa: GD 2 jam PP 120 mg/dL
- Anak: GD 2 jam PP 110 mg/dL
- Bayi: GD sesudah menyusu 95 mg/dL
- Rujukan: < 140 mg/dL

**⚠ TTGO 75 g** · 150 mnt · Poli
- Dewasa: Glukosa puasa 88 mg/dL; 2 jam setelah beban 75 g 120 mg/dL.
- Anak: Glukosa puasa 85 mg/dL; 2 jam 110 mg/dL (beban 1,75 g/kg).
- Bayi: Tidak dilakukan pada bayi; glukosa puasa 80 mg/dL.
- Rujukan: 2 jam < 140 normal; 140–199 TGT; ≥ 200 diabetes
- ⚠ Hanya tersedia di poli; di puskesmas tidak bisa dipesan. Cek apakah sesuai keadaan setempat.

**HbA1c** · 60 mnt · Poli, IGD
- Dewasa: HbA1c 5,2%.
- Anak: HbA1c 5,0%.
- Bayi: HbA1c 5,0%.
- Rujukan: < 5,7% normal; 5,7–6,4% prediabetes; ≥ 6,5% diabetes

## Laboratorium: Kimia klinik

**Elektrolit (Na, K, Cl)** · 45 mnt · Poli, IGD
- Dewasa: Natrium 140 mEq/L; kalium 4,0 mEq/L; klorida 102 mEq/L.
- Anak: Natrium 138 mEq/L; kalium 4,2 mEq/L; klorida 103 mEq/L.
- Bayi: Natrium 138 mEq/L; kalium 4,8 mEq/L; klorida 104 mEq/L.
- Rujukan: Na 135–145; K 3,5–5,0 (bayi 3,5–6,0); Cl 98–107 mEq/L

**Kalsium dan magnesium** · 45 mnt · Poli, IGD
- Dewasa: Kalsium 9,4 mg/dL; magnesium 2,0 mg/dL.
- Anak: Kalsium 9,8 mg/dL; magnesium 2,0 mg/dL.
- Bayi: Kalsium 10,0 mg/dL; magnesium 2,0 mg/dL.
- Rujukan: Ca 8,5–10,5 mg/dL; Mg 1,7–2,4 mg/dL

**Ureum dan kreatinin** · 45 mnt · Poli, IGD
- Dewasa L: Ureum 25 mg/dL; kreatinin 0,9 mg/dL; eGFR 100 mL/menit/1,73 m²
- Dewasa P: Ureum 22 mg/dL; kreatinin 0,7 mg/dL; eGFR 100 mL/menit/1,73 m²
- Anak: Ureum 15 mg/dL; kreatinin 0,4 mg/dL.
- Bayi: Ureum 10 mg/dL; kreatinin 0,3 mg/dL.
- Rujukan: Ureum 10–50 mg/dL; kreatinin L 0,7–1,3, P 0,6–1,1, anak 0,3–0,7 mg/dL

**Asam urat** · 45 mnt · Puskesmas, Poli, IGD
- Dewasa L: Asam urat 5,5 mg/dL
- Dewasa P: Asam urat 4,5 mg/dL
- Anak: Asam urat 3,5 mg/dL
- Bayi: Asam urat 3,5 mg/dL
- Rujukan: L 3,4–7,0; P 2,4–5,7 mg/dL

**SGOT/SGPT** · 45 mnt · Poli, IGD
- Dewasa: SGOT 22 U/L; SGPT 20 U/L.
- Anak: SGOT 28 U/L; SGPT 18 U/L.
- Bayi: SGOT 35 U/L; SGPT 25 U/L.
- Rujukan: SGOT < 40, SGPT < 41 U/L (bayi sampai 60)

**LDH** · 60 mnt · Poli, IGD
- Semua usia: LDH 180 U/L
- Rujukan: 140–280 U/L

**⚠ Bilirubin total/direk** · 45 mnt · Poli, IGD
- Semua usia: Bilirubin total 0,7 mg/dL; direk 0,2 mg/dL.
- Rujukan: Total < 1,2; direk < 0,3 mg/dL
- ⚠ Satu nilai untuk semua usia; neonatus fisiologis bisa jauh lebih tinggi. Kasus neonatus wajib meng-override.

**Albumin dan protein total** · 45 mnt · Poli, IGD
- Dewasa: Albumin 4,2 g/dL; protein total 7,0 g/dL.
- Anak: Albumin 4,2 g/dL; protein total 6,8 g/dL.
- Bayi: Albumin 3,8 g/dL; protein total 6,0 g/dL.
- Rujukan: Albumin 3,5–5,0 g/dL

**Alkali fosfatase dan GGT** · 45 mnt · Poli, IGD
- Dewasa: ALP 80 U/L; GGT 25 U/L.
- Anak: ALP 250 U/L (normal untuk anak); GGT 15 U/L.
- Bayi: ALP 300 U/L (normal untuk bayi); GGT 30 U/L.
- Rujukan: ALP dewasa 40–130 U/L (anak lebih tinggi); GGT < 60 U/L

**Profil lipid** · 60 mnt · Puskesmas, Poli, IGD
- Dewasa L: Kolesterol total 170 mg/dL; LDL 100 mg/dL; HDL 48 mg/dL; TG 110 mg/dL
- Dewasa P: Kolesterol total 175 mg/dL; LDL 98 mg/dL; HDL 58 mg/dL; TG 100 mg/dL
- Anak: Kolesterol total 150 mg/dL; LDL 90 mg/dL; HDL 55 mg/dL; TG 75 mg/dL
- Bayi: Kolesterol total 140 mg/dL; LDL 80 mg/dL; HDL 45 mg/dL; TG 90 mg/dL
- Rujukan: Kolesterol total < 200; LDL < 100; HDL L > 40, P > 50; TG < 150 mg/dL

**Lipoprotein(a) dan Apo B** · 1440 mnt · Poli
- Semua usia: Lp(a) 18 mg/dL; Apo B 85 mg/dL
- Rujukan: Lp(a) < 30 mg/dL; Apo B < 100 mg/dL

**Amilase dan lipase** · 60 mnt · Poli, IGD
- Semua usia: Amilase 60 U/L; lipase 40 U/L.
- Rujukan: Amilase < 100; lipase < 60 U/L

**CRP** · 45 mnt · Poli, IGD
- Semua usia: CRP 3 mg/L.
- Rujukan: < 5 mg/L (kuantitatif)

**Prokalsitonin** · 60 mnt · Poli, IGD
- Semua usia: Prokalsitonin 0,05 ng/mL.
- Rujukan: < 0,5 ng/mL

**Laktat** · 15 mnt · IGD
- Semua usia: Laktat 1,2 mmol/L.
- Rujukan: < 2 mmol/L

**Analisis gas darah** · 15 mnt · IGD
- Dewasa: pH 7,40; pCO2 40 mmHg; pO2 95 mmHg; HCO3 24 mEq/L; BE 0; SaO2 98% (udara ruang).
- Anak: pH 7,40; pCO2 38 mmHg; pO2 95 mmHg; HCO3 23 mEq/L; BE −1; SaO2 98%.
- Bayi: pH 7,40; pCO2 38 mmHg; pO2 90 mmHg; HCO3 22 mEq/L; BE −2; SaO2 97%.
- Rujukan: pH 7,35–7,45; pCO2 35–45; HCO3 22–26

**Keton darah** · 15 mnt · Poli, IGD
- Semua usia: Keton darah (β-hidroksibutirat) 0,2 mmol/L.
- Rujukan: < 0,6 mmol/L

**Amonia** · 60 mnt · Poli, IGD
- Semua usia: Amonia 30 µmol/L.
- Rujukan: < 50 µmol/L

## Laboratorium: Enzim jantung

**hs-Troponin T** · 60 mnt · Poli, IGD
- Semua usia: hs-troponin T 8 ng/L.
- Rujukan: < 14 ng/L

**CK-MB** · 60 mnt · Poli, IGD
- Semua usia: CK-MB 12 U/L.
- Rujukan: < 24 U/L

**NT-proBNP** · 60 mnt · Poli, IGD
- Dewasa: NT-proBNP 80 pg/mL.
- Anak: NT-proBNP 60 pg/mL.
- Bayi: NT-proBNP 200 pg/mL (normal untuk bayi).
- Rujukan: < 125 pg/mL (usia < 75 tahun)

## Laboratorium: Urin dan feses

**Urinalisis lengkap** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: Kuning jernih; BJ 1,015; pH 6,0; protein −; glukosa −; keton −; darah −; nitrit −; leukosit esterase −; sedimen eritrosit 0–1/LPB, leukosit 0–2/LPB, silinder −, kristal −, bakteri −.
- Rujukan: Protein, glukosa, keton, darah, nitrit negatif; leukosit < 5/LPB

**Albumin urin (UACR)** · 60 mnt · Poli
- Semua usia: UACR 12 mg/g.
- Rujukan: < 30 mg/g

**Feses rutin** · 30 mnt · Puskesmas, Poli, IGD
- Dewasa: Lembek, coklat; lendir −; darah −; leukosit 0–1/LPB; eritrosit 0/LPB; telur cacing −; amuba −; lemak −.
- Anak: Lembek, coklat; lendir −; darah −; telur cacing −; amuba −.
- Bayi: Lembek, kuning; lendir −; darah −; leukosit 0–1/LPB.
- Rujukan: Tidak ada darah, lendir, leukosit, parasit

**Darah samar feses** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: Darah samar feses negatif.
- Rujukan: Negatif

## Lab lain: Serologi

**NS1 dengue** · 15 mnt · Puskesmas, Poli, IGD
- Semua usia: NS1 negatif.
- Rujukan: Negatif

**IgM/IgG anti-dengue** · 15 mnt · Puskesmas, Poli, IGD
- Semua usia: IgM dan IgG anti-dengue negatif.
- Rujukan: Negatif

**Widal/Tubex** · 60 mnt · Puskesmas, Poli, IGD
- Semua usia: Tubex skor 2 (negatif); Widal titer O dan H < 1/80.
- Rujukan: Tubex ≤ 3 negatif

**Malaria (RDT dan apusan tebal/tipis)** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: RDT malaria negatif; apusan tebal dan tipis tidak ditemukan plasmodium.
- Rujukan: Negatif

**HBsAg** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: HBsAg nonreaktif.
- Rujukan: Nonreaktif

**Anti-HCV** · 30 mnt · Poli, IGD
- Semua usia: Anti-HCV nonreaktif.
- Rujukan: Nonreaktif

**Tes HIV (rapid)** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: Anti-HIV nonreaktif (R1).
- Rujukan: Nonreaktif

**Hitung CD4** · 1440 mnt · Poli
- Semua usia: CD4 850 sel/mm³
- Rujukan: 500–1.500 sel/mm³

**Viral load HIV** · 4320 mnt · Poli
- Semua usia: HIV RNA tidak terdeteksi
- Rujukan: Tidak terdeteksi

**Sifilis (RPR/TPHA)** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: RPR nonreaktif; TPHA nonreaktif.
- Rujukan: Nonreaktif

**ASTO** · 60 mnt · Poli, IGD
- Dewasa: ASTO 100 IU/mL.
- Anak: ASTO 150 IU/mL.
- Bayi: ASTO < 100 IU/mL.
- Rujukan: Dewasa < 200, anak < 250 IU/mL

**IgM leptospira** · 60 mnt · Poli, IGD
- Semua usia: IgM leptospira negatif.
- Rujukan: Negatif

**TORCH** · 120 mnt · Poli
- Semua usia: IgM toksoplasma, rubela, CMV, HSV negatif.
- Rujukan: IgM negatif

**Anti-Toxoplasma IgG/IgM** · 1440 mnt · Poli
- Semua usia: IgG dan IgM anti-Toxoplasma negatif.
- Rujukan: Negatif

**Antigen kriptokokus (CrAg) serum** · 60 mnt · Poli
- Semua usia: CrAg negatif.
- Rujukan: Negatif

## Lab lain: Mikrobiologi

**BTA sputum (SP)** · 120 mnt · Puskesmas, Poli, IGD
- Dewasa: BTA negatif pada 2 spesimen (sewaktu, pagi).
- Anak: BTA negatif (sputum induksi/bilas lambung).
- Bayi: BTA negatif (bilas lambung).
- Rujukan: Negatif

**TCM (Xpert MTB/RIF)** · 120 mnt · Puskesmas, Poli, IGD
- Semua usia: MTB not detected.
- Rujukan: Not detected

**Uji tuberkulin (Mantoux)** · 4320 mnt · Puskesmas, Poli, IGD
- Semua usia: Indurasi 0 mm (negatif).
- Rujukan: < 5 mm negatif; ≥ 10 mm positif (≥ 5 mm pada gizi buruk/HIV)

**Sistem skoring TB anak** · 10 mnt · Puskesmas, Poli, IGD
- Dewasa: Tidak relevan untuk dewasa.
- Anak: Skor total 2 (< 6).
- Bayi: Skor total 2 (< 6).
- Rujukan: ≥ 6 sugestif TB anak

**Kultur darah** · 2880 mnt · Poli, IGD
- Semua usia: Kultur darah 2 botol: tidak ada pertumbuhan kuman setelah 5 hari.
- Rujukan: Steril

**Swab PCR SARS-CoV-2** · 1440 mnt · Poli, IGD
- Semua usia: Negatif
- Rujukan: Negatif

**Kultur urin** · 2880 mnt · Poli, IGD
- Semua usia: Tidak ada pertumbuhan kuman bermakna (< 10.000 CFU/mL).
- Rujukan: < 100.000 CFU/mL

**Kultur feses** · 4320 mnt · Poli, IGD
- Semua usia: Tidak tumbuh kuman patogen.

**Kultur sputum dan uji kepekaan** · 2880 mnt · Poli, IGD
- Semua usia: Flora normal saluran napas.
- Rujukan: Flora normal

**Kultur dan uji kepekaan sekret (telinga/luka)** · 4320 mnt · Poli, IGD
- Semua usia: Tidak tumbuh kuman patogen.

**Pewarnaan Gram** · 60 mnt · Poli, IGD
- Semua usia: Tidak ditemukan kuman patogen.
- Rujukan: Tidak ada kuman patogen

**Swab dan kultur tenggorok** · 2880 mnt · Puskesmas, Poli, IGD
- Semua usia: Flora normal.

**KOH kerokan kulit** · 15 mnt · Puskesmas, Poli, IGD
- Semua usia: KOH 10%: tidak ditemukan hifa atau spora.
- Rujukan: Negatif

**Sediaan basah dan KOH duh vagina** · 15 mnt · Puskesmas, Poli, IGD
- Semua usia: Tidak tampak pseudohifa, ragi, flagel, atau clue cell.

**pH vagina** · 5 mnt · Puskesmas, Poli, IGD
- Semua usia: pH 4,0
- Rujukan: 3,8–4,5

**Whiff test** · 5 mnt · Puskesmas, Poli, IGD
- Semua usia: Negatif, tidak amis.
- Rujukan: Negatif

**Kultur jamur** · 4320 mnt · Poli
- Semua usia: Tidak tumbuh jamur.

## Lab lain: Hormon dan imunologi

**TSH dan FT4** · 120 mnt · Poli
- Dewasa: TSH 1,5 mIU/L; FT4 1,2 ng/dL.
- Anak: TSH 2,0 mIU/L; FT4 1,3 ng/dL.
- Bayi: TSH 3,0 mIU/L; FT4 1,4 ng/dL.
- Rujukan: TSH 0,4–4,0 mIU/L; FT4 0,8–1,8 ng/dL

**IgE total serum** · 1440 mnt · Poli
- Semua usia: IgE total 60 IU/mL
- Rujukan: < 100 IU/mL (dewasa)

**Triptase serum** · 1440 mnt · Poli
- Semua usia: Triptase 4 ng/mL.
- Rujukan: < 11,4 ng/mL

**IgA VCA dan EA EBV** · 4320 mnt · Poli
- Semua usia: Nonreaktif
- Rujukan: Nonreaktif

**Skin prick test** · 30 mnt · Poli
- Semua usia: Negatif terhadap alergen yang diuji.

**Peak nasal inspiratory flow** · 10 mnt · Poli
- Semua usia: PNIF 120 L/menit
- Rujukan: Anak > 80 L/menit; dewasa > 100 L/menit

**Profil besi (SI, TIBC, feritin)** · 120 mnt · Poli
- Dewasa L: SI 100 µg/dL; TIBC 300 µg/dL; saturasi transferin 33%; feritin 150 ng/mL
- Dewasa P: SI 90 µg/dL; TIBC 310 µg/dL; saturasi transferin 29%; feritin 80 ng/mL
- Anak: SI 80 µg/dL; TIBC 320 µg/dL; saturasi transferin 25%; feritin 40 ng/mL
- Bayi: SI 70 µg/dL; TIBC 330 µg/dL; saturasi transferin 21%; feritin 50 ng/mL
- Rujukan: Feritin L 30–400, P 13–150 ng/mL; saturasi transferin 20–50%

**Elektroforesis hemoglobin** · 4320 mnt · Poli
- Semua usia: HbA 97%; HbA2 2,5%; HbF 0,5%
- Rujukan: HbA2 < 3,5%; HbF < 1%

**ANA dan anti-dsDNA** · 1440 mnt · Poli
- Semua usia: ANA negatif; anti-dsDNA negatif.
- Rujukan: Negatif

**Analisis kromosom (kariotip)** · 20160 mnt · Poli
- Semua usia: 46,XX atau 46,XY normal.

**RF dan anti-CCP** · 120 mnt · Poli
- Semua usia: RF negatif; anti-CCP negatif.
- Rujukan: Negatif

**PSA** · 120 mnt · Poli
- Dewasa L: PSA 1,0 ng/mL
- Dewasa P: Tidak relevan untuk perempuan.
- Anak: Tidak relevan untuk anak.
- Bayi: Tidak relevan untuk anak.
- Rujukan: < 4 ng/mL

**CEA** · 1440 mnt · Poli
- Semua usia: CEA 1,8 ng/mL
- Rujukan: < 5 ng/mL

**Kortisol pagi** · 120 mnt · Poli
- Semua usia: Kortisol pagi 12 µg/dL.
- Rujukan: 5–25 µg/dL

**Kortisol urin 24 jam / LDDST** · 1440 mnt · Poli
- Semua usia: Kortisol urin 24 jam normal; tersupresi pada LDDST.
- Rujukan: Supresi pada LDDST

**CRH/HDDST dan pencitraan adrenal-hipofisis** · 2880 mnt · Poli
- Semua usia: Tidak dilakukan tanpa skrining positif.
- Rujukan: Sesuai indikasi

**ACTH plasma** · 1440 mnt · Poli
- Semua usia: ACTH 25 pg/mL.
- Rujukan: 10–60 pg/mL

## Lab lain: Cairan tubuh

**Analisis LCS (pungsi lumbal)** · 120 mnt · IGD
- Dewasa: Jernih; tekanan normal; sel 2/µL; protein 30 mg/dL; glukosa 60 mg/dL (rasio LCS/darah 0,6); Gram dan BTA negatif.
- Anak: Jernih; sel 3/µL; protein 25 mg/dL; glukosa 60 mg/dL; Gram negatif.
- Bayi: Jernih; sel 5/µL; protein 40 mg/dL; glukosa 55 mg/dL; Gram negatif.
- Rujukan: Sel < 5/µL; protein 15–45 mg/dL; rasio glukosa > 0,6

**Analisis cairan pleura** · 120 mnt · Poli, IGD
- Semua usia: Tidak ada efusi untuk diaspirasi.
- Rujukan: Transudat: protein cairan/serum < 0,5, LDH cairan/serum < 0,6 (Light)

**Analisis cairan asites** · 120 mnt · Poli, IGD
- Semua usia: Tidak ada asites untuk diaspirasi.
- Rujukan: SAAG ≥ 1,1 g/dL: hipertensi portal; PMN ≥ 250/µL: PBS

**Analisis cairan sendi** · 120 mnt · Poli, IGD
- Semua usia: Tidak ada efusi sendi untuk diaspirasi.
- Rujukan: Leukosit < 200/µL, jernih, kristal −

## Pencitraan: Rontgen

**Foto toraks PA** · 30 mnt · Puskesmas, Poli, IGD
- Dewasa: Cor tidak membesar (CTR < 50%); pulmo tidak tampak infiltrat; sinus kostofrenikus tajam; diafragma licin; tulang intak.
- Anak: Cor tidak membesar (CTR < 50%); pulmo tidak tampak infiltrat; sinus tajam.
- Bayi: Cor tidak membesar (CTR < 55%, normal untuk bayi); timus tampak; pulmo bersih.
- Rujukan: CTR < 50% (bayi < 55–60%)

**⚠ Foto toraks AP (portabel)** · 20 mnt · IGD
- Semua usia: Cor tidak membesar; pulmo tidak tampak infiltrat; sinus tajam (proyeksi AP).
- ⚠ Pencitraan tidak punya nilai rujukan, hanya deskripsi normal (berlaku untuk semua pencitraan).

**Foto humerus AP-lateral** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: Tidak tampak fraktur atau benda asing.
- Rujukan: Normal

**Foto servikal, toraks, panggul (serial trauma)** · 30 mnt · Poli, IGD
- Semua usia: Tidak tampak fraktur atau kelainan.
- Rujukan: Normal

**BNO polos** · 30 mnt · Poli, IGD
- Semua usia: Distribusi udara usus normal, tidak ada dilatasi atau air-fluid level, tidak tampak batu radioopak.

**BNO 3 posisi** · 30 mnt · Poli, IGD
- Semua usia: Tidak tampak air-fluid level, step ladder, atau udara bebas.

**Rontgen ekstremitas** · 30 mnt · Puskesmas, Poli, IGD
- Semua usia: Tidak tampak fraktur, dislokasi, atau lesi litik.

**Rontgen vertebra** · 30 mnt · Poli, IGD
- Semua usia: Alignment baik, tidak tampak fraktur, listesis, atau destruksi korpus.

**Rontgen kepala/SPN** · 30 mnt · Poli, IGD
- Semua usia: Tidak tampak fraktur; sinus paranasal lusen.

**Rontgen pelvis** · 30 mnt · Poli, IGD
- Semua usia: Tidak tampak fraktur atau dislokasi.

## Pencitraan: USG dan ekokardiografi

**USG abdomen** · 30 mnt · Poli, IGD
- Semua usia: Hepar, kandung empedu, pankreas, lien, ginjal, vesika urinaria dalam batas normal; tidak ada cairan bebas.

**USG obstetri** · 30 mnt · Poli, IGD
- Dewasa: Pasien tidak sedang hamil; uterus dan adneksa normal.
- Anak: Tidak relevan.
- Bayi: Tidak relevan.

**USG FAST** · 10 mnt · IGD
- Semua usia: Tidak ada cairan bebas di hepatorenal, splenorenal, pelvis, dan perikardium.

**USG Doppler vena tungkai** · 30 mnt · Poli, IGD
- Semua usia: Vena kompresibel, tidak ada trombus.

**USG Doppler arteri renalis** · 45 mnt · Poli
- Semua usia: Ukuran kedua ginjal normal; aliran arteri renalis kedua sisi normal.

**USG karotis** · 30 mnt · Poli
- Semua usia: Ketebalan intima-media normal, tidak ada plak.
- Rujukan: IMT < 0,9 mm

**USG tiroid** · 30 mnt · Poli
- Semua usia: Tiroid ukuran normal, ekoparenkim homogen, tidak ada nodul.

**USG mammae** · 30 mnt · Poli
- Dewasa: Tidak tampak massa.
- Anak: Tidak relevan.
- Bayi: Tidak relevan.

**Ekokardiografi** · 60 mnt · Poli, IGD
- Dewasa: Dimensi ruang jantung normal, fungsi sistolik baik (EF 65%), tidak ada gangguan gerak dinding, katup normal.
- Anak: Struktur dan fungsi jantung normal, tidak ada pirau.
- Bayi: Struktur dan fungsi jantung normal, tidak ada pirau.
- Rujukan: EF ≥ 55%

## Pencitraan: CT dan MRI

**CT scan kepala tanpa kontras** · 60 mnt · Poli, IGD
- Semua usia: Tidak tampak perdarahan, infark, massa, atau pergeseran garis tengah.

**Foto polos orbita (Waters)** · 60 mnt · Poli, IGD
- Semua usia: Tidak tampak fraktur tulang orbita.
- Rujukan: Normal

**CT scan kepala dengan kontras** · 90 mnt · Poli, IGD
- Semua usia: Tidak tampak lesi menyangat kontras, tidak ada edema atau pergeseran garis tengah.
- Rujukan: Normal

**CT scan abdomen** · 90 mnt · Poli, IGD
- Semua usia: Organ intraabdomen dalam batas normal.

**CT scan toraks** · 90 mnt · Poli, IGD
- Semua usia: Parenkim paru dan mediastinum normal.

**CT scan sinus paranasal** · 60 mnt · Poli
- Semua usia: Sinus paranasal lusen, kompleks ostiomeatal terbuka.

**CT scan nasofaring dengan kontras** · 60 mnt · Poli
- Semua usia: Nasofaring simetris, fossa Rosenmuller terbuka, tidak tampak massa.

**CT urografi kontras** · 60 mnt · Poli
- Semua usia: Sistem pelviokalises dan ureter normal, tidak tampak batu.

**CT scan tulang temporal** · 60 mnt · Poli
- Semua usia: Mastoid dan telinga tengah terpneumatisasi baik, tidak ada destruksi tulang.

**CT angiografi toraks/aorta** · 90 mnt · Poli, IGD
- Semua usia: Aorta normal, tidak ada diseksi; arteri pulmonalis tanpa emboli.

**MRI kepala** · 240 mnt · Poli
- Semua usia: Tidak tampak kelainan parenkim otak.

**MRI lumbosakral** · 240 mnt · Poli
- Semua usia: Alignment baik, diskus intervertebralis normal, tidak ada penekanan radiks.

**MRI sendi** · 240 mnt · Poli
- Semua usia: Kartilago, meniskus, dan ligamen dalam batas normal.

**Mamografi** · 60 mnt · Poli
- Dewasa: BI-RADS 1.
- Anak: Tidak relevan.
- Bayi: Tidak relevan.

## Pemeriksaan khusus

**Spirometri** · 30 mnt · Poli
- Dewasa: FEV1 95% prediksi; FEV1/FVC 82%; tidak ada respons bermakna terhadap bronkodilator.
- Anak: FEV1 95% prediksi; FEV1/FVC 85%.
- Bayi: Tidak dapat dilakukan pada bayi.
- Rujukan: FEV1/FVC ≥ 70% (dewasa)

**Uji latih jantung (treadmill)** · 60 mnt · Poli
- Dewasa: Uji latih negatif untuk iskemia.
- Anak: Tidak dilakukan pada anak.
- Bayi: Tidak dilakukan pada bayi.

**Holter monitoring** · 1440 mnt · Poli
- Semua usia: Irama sinus sepanjang perekaman, tidak ada aritmia bermakna.

**Endoskopi saluran cerna atas** · 120 mnt · Poli
- Semua usia: Esofagus, gaster, duodenum dalam batas normal.

**Kolonoskopi** · 180 mnt · Poli
- Semua usia: Mukosa kolon normal.

**Anoskopi** · 15 mnt · Poli
- Semua usia: Mukosa anus dan rektum distal normal, tidak tampak benjolan vaskular.

**EEG** · 120 mnt · Poli
- Semua usia: Gelombang dasar normal, tidak ada gelombang epileptiform.

**Tonometri** · 10 mnt · Poli, IGD
- Semua usia: TIO 15 mmHg kanan dan kiri.
- Rujukan: 10–21 mmHg

**Slit lamp (konsul mata)** · 30 mnt · Poli
- Semua usia: Segmen anterior normal kedua mata.
- Rujukan: Normal

**Gonioskopi (konsul mata)** · 30 mnt · Poli
- Semua usia: Sudut bilik mata terbuka kedua mata.
- Rujukan: Sudut terbuka

**Uji fluoresein** · 10 mnt · Puskesmas, Poli, IGD
- Semua usia: Tidak ada defek epitel kornea.
- Rujukan: Negatif

**Swab dan Gram konjungtiva** · 60 mnt · Poli
- Semua usia: Tidak ditemukan kuman; sel radang tidak ada.
- Rujukan: Tidak ada kuman

**Schirmer I dan TBUT** · 15 mnt · Poli
- Semua usia: Schirmer I 15 mm/5 menit; TBUT 12 detik.
- Rujukan: Schirmer I ≥ 10 mm/5 menit; TBUT ≥ 10 detik

**Uji rose bengal** · 10 mnt · Poli
- Semua usia: Negatif.
- Rujukan: Negatif

**Tes fenilefrin 10%** · 15 mnt · Poli
- Semua usia: Tidak ada injeksi yang perlu diuji.
- Rujukan: Injeksi hilang: episkleritis; menetap: skleritis

**USG mata** · 30 mnt · Poli
- Semua usia: Segmen posterior normal.
- Rujukan: Normal

**Funduskopi (konsul mata)** · 60 mnt · Poli
- Semua usia: Retina dan papil normal, tidak ada retinopati.

**Audiometri** · 30 mnt · Poli
- Dewasa: Ambang dengar normal (< 25 dB) kedua telinga.
- Anak: Ambang dengar normal kedua telinga.
- Bayi: OAE pass kedua telinga.
- Rujukan: < 25 dB

**OAE (otoacoustic emission)** · 30 mnt · Poli
- Semua usia: OAE pass kedua telinga.
- Rujukan: Pass

**ENMG** · 120 mnt · Poli
- Semua usia: Konduksi saraf motorik dan sensorik normal.

**Biopsi/FNAB** · 4320 mnt · Poli
- Semua usia: Tidak ada lesi untuk dibiopsi.
