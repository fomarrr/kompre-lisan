# Katalog obat (verifikasi)

Dibuat otomatis dari `data/katalog/tindakan.json` dengan `node tools/katalog/dokumen.mjs`; jangan diedit langsung.

274 obat dalam 19 golongan. Kolom dewasa dan anak berisi chip dosis yang bisa dipilih di Mode Pasien (dosis umum, jebakan, dan dosis dari slide kasus). Dosis benar untuk tiap pasien ada di data kasus dan dicek ke jawaban kasus. ⚠ = perlu dicek (21 obat).

Daftar golongan: Analgetik dan antipiretik · Antibiotik · Antituberkulosis · Antivirus, antijamur, antiparasit · Antihipertensi dan diuretik · Kardiovaskular dan antitrombotik · Vasoaktif dan resusitasi · Antidiabetik · Respirasi · Gastrointestinal · Alergi dan kortikosteroid · Antikonvulsan dan neurologi · Psikiatri · Obstetri · Vitamin, mineral, elektrolit · Nutrisi khusus · Topikal kulit · Mata dan THT · Antidot dan lainnya

## Analgetik dan antipiretik

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Parasetamol** | PO, IV, rektal | 3 x 500 mg; 4 x 1.000 mg; 1 g IV drip 15 menit; 3–4 x 1 g/hari; 4 x 2 g/hari; 4 g sekali minum; 3 x 500 mcg; 1 x 1000 mg; Parasetamol 10.000 mg | 10–15 mg/kg/kali; 7,5 mg/kg/kali IV; 10–15 mg/kg/hari dibagi 4; 500 mg tiap 4 jam |
| **Ibuprofen** | PO | 3 x 400 mg; 3 x 800 mg; 200–400 mg prn; 3 x 800 mg rutin; 400 mg tiap 2 jam | 5–10 mg/kg/kali tiap 6–8 jam |
| **Asam mefenamat** | PO | 3 x 500 mg; 500 mg dosis tunggal | – |
| **Natrium diklofenak** | PO | 2 x 50 mg; 3 x 50 mg | – |
| ⚠ **Ketorolak** | IV, IM | 30 mg IV; 3 x 30 mg IV; 10 mg PO | – |
| **Metamizol** | IV, PO | 1 g IV; 3 x 500 mg PO | – |
| **Meloksikam** | PO | 1 x 7,5 mg; 1 x 15 mg | – |
| **Piroksikam** | PO | 1 x 20 mg; 1 x 10 mg | – |
| **Celecoxib** | PO | 1–2 x 100 mg; 1 x 200 mg | – |
| **Tramadol** | PO, IV | 50 mg PO; 100 mg IV; 3 x 50 mg; 3 x 500 mg; 50 mg/4 jam; Tramadol 500 mg; Tramadol 50 mg tiap 30 menit | – |
| **Kodein** | PO | 3 x 10 mg; 3 x 20 mg | – |
| ⚠ **Morfin** | IV, SC | 2 mg dalam 10–30 menit; 1–5 mg IV; 10 mg bolus IV cepat; 2–4 mg; 10 mg IV bolus | 0,05–0,1 mg/kg; 10 mg IV bolus; 0,5–1 mg/kg IV |
| **Petidin** | IM, IV | 50 mg IM; 25 mg IV | – |
| **Fentanil** | IV | 1 mcg/kg IV; 50–100 mcg IV | 1 mcg/kg IV |

- ⚠ **Ketorolak**: Chip "10 mg PO" tidak cocok dengan rute katalog (IV, IM).
- ⚠ **Morfin**: "10 mg bolus IV cepat" adalah jebakan (k07).

## Antibiotik

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Amoksisilin** | PO | 3 x 500 mg; 3 x 1 g; 2 x 875 mg | 25–50 mg/kg/hari dibagi 3; 80–90 mg/kg/hari dibagi 2 |
| **Amoksisilin-klavulanat** | PO, IV | 3 x 625 mg; 2 x 1 g; 3 x 1,2 g IV; 3 x 1 g bolus lambat; 1 g IV sekali sehari; 625 mg IV | 25–45 mg/kg/hari dibagi 2 |
| **Ampisilin** | IV | 4 x 1 g IV; 4 x 2 g IV; 2 g IV; 2 g oral | 50 mg/kg/kali tiap 6 jam; 100 mg/kg/kali tiap 6 jam (meningitis); 4 x 50–100 mg/kgBB; 50–100 mg/kgBB tiap dosis, 4 x sehari; Hanya 3 hari |
| **Ampisilin-sulbaktam** | IV | 3 x 1,5 g IV; 4 x 3 g IV | 50 mg/kg/kali tiap 6 jam |
| **Sefadroksil** | PO | 2 x 500 mg; 1 x 1 g | 30 mg/kg/hari dibagi 2 |
| **Sefiksim** | PO | 2 x 200 mg; 1 x 400 mg | 8 mg/kg/hari dibagi 2 |
| ⚠ **Seftriakson** | IV, IM | 1 x 2 g IV; 2 x 1 g IV; 250 mg IM dosis tunggal; 2 g dosis tunggal; 2 g oral | 50–80 mg/kg/hari; 100 mg/kg/hari (meningitis) |
| **Sefotaksim** | IV | 3 x 1 g IV; 3 x 2 g IV | 50 mg/kg/kali tiap 8 jam |
| **Seftazidim** | IV | 3 x 1 g IV; 3 x 2 g IV | 50 mg/kg/kali tiap 8 jam |
| **Meropenem** | IV | 3 x 1 g IV; 3 x 2 g IV | 20 mg/kg/kali tiap 8 jam; 40 mg/kg/kali tiap 8 jam (meningitis) |
| **Gentamisin** | IV, IM | 5 mg/kg/hari IV; 2 x 80 mg IV; 5 mg/kg IV; 5 mg/kgBB IV tiap 8 jam | 7,5 mg/kg/hari |
| **Amikasin** | IV | 15 mg/kg/hari IV | 15 mg/kg/hari |
| **Azitromisin** | PO, IV | 1 x 500 mg 3 hari; 1 g dosis tunggal; 500 mg hari 1 lalu 250 mg | 10 mg/kg/hari 3 hari |
| **Eritromisin** | PO | 4 x 500 mg; 4 x 250 mg | 30–50 mg/kg/hari dibagi 4 |
| **Klaritromisin** | PO | 2 x 500 mg; 2 x 250 mg | 15 mg/kg/hari dibagi 2 |
| **Siprofloksasin** | PO, IV | 2 x 500 mg; 2 x 750 mg; 2 x 400 mg IV | – |
| **Levofloksasin** | PO, IV | 1 x 500 mg; 1 x 750 mg | – |
| **Kotrimoksazol** | PO | 2 x 960 mg; 2 x 480 mg; 960 mg/hari dosis tunggal; 480 mg/hari; 2 x 960 mg/hari | TMP 4–6 mg/kg/kali tiap 12 jam |
| **Metronidazol** | PO, IV | 3 x 500 mg; 2 g dosis tunggal; 3 x 500 mg IV; 500 mg IV tiap 8 jam; 500 mg IV sekali sehari | 7,5 mg/kg/kali tiap 8 jam |
| **Doksisiklin** | PO | 2 x 100 mg; 1 x 100 mg | – |
| **Klindamisin** | PO, IV | 3 x 300 mg; 4 x 300 mg; 3 x 600 mg IV; 4 x 600 mg; 4 x 60 mg | 10–13 mg/kg/kali tiap 8 jam |
| **Pirimetamin** | PO, NGT | 3 x 25 mg; 2 x 25 mg; 1 x 50 mg; 200 mg tiap hari; Loading 200 mcg | 1 mg/kg/hari |
| **Leukovorin (asam folinat)** | PO, IV | 10–20 mg/hari; 1 x 50 mg; Asam folat 1 mg/hari | – |
| **Kloramfenikol** | PO, IV | 4 x 500 mg; 4 x 1 g IV | 50–100 mg/kg/hari dibagi 4 |
| **Tiamfenikol** | PO | 3 x 500 mg; 4 x 500 mg | 50 mg/kg/hari dibagi 3 |
| **Benzatin penisilin G** | IM | 2,4 juta IU IM dosis tunggal; 1,2 juta IU IM tiap 4 minggu | 50.000 IU/kg IM; 600.000 IU IM (< 27 kg) |
| **Prokain penisilin** | IM | 600.000 IU IM 1 x sehari; 1,2 juta IU IM | 50.000 IU/kg/hari IM |
| **Vankomisin** | IV | 2 x 1 g IV; 15 mg/kg tiap 12 jam | 15 mg/kg/kali tiap 6 jam |
| **Nitrofurantoin** | PO | 2 x 100 mg; 4 x 50 mg | – |
| **Fosfomisin** | PO | 3 g dosis tunggal | – |

- ⚠ **Seftriakson**: "250 mg IM dosis tunggal" (gonore) adalah dosis lama; panduan baru 500 mg–1 g IM.

## Antituberkulosis

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| ⚠ **OAT KDT kategori 1 (2RHZE/4RH)** | PO | 2 tablet (BB 30–37 kg); 3 tablet (BB 38–54 kg); 4 tablet (BB 55–70 kg); 5 tablet (BB > 70 kg) | KDT anak sesuai BB (2RHZ/4RH) |
| **OAT kategori 2 (dengan streptomisin)** | PO, IM | 2(HRZE)S/(HRZE)/5(HR)3E3 | – |
| **Isoniazid** | PO | 1 x 300 mg; 5 mg/kg/hari | 10 mg/kg/hari (7–15) |
| **Rifampisin** | PO | 1 x 450 mg; 1 x 600 mg | 15 mg/kg/hari (10–20) |
| **Pirazinamid** | PO | 25 mg/kg/hari; 1 x 1.500 mg | 35 mg/kg/hari (30–40) |
| **Etambutol** | PO | 15 mg/kg/hari; 1 x 1.000 mg | 20 mg/kg/hari (15–25) |
| **INH profilaksis (TPT)** | PO | 1 x 300 mg 6 bulan | 10 mg/kg/hari 6 bulan |

- ⚠ **OAT KDT kategori 1 (2RHZE/4RH)**: Dosis KDT anak hanya "sesuai BB"; belum ada chip per kelompok BB.

## Antivirus, antijamur, antiparasit

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Asiklovir** | PO, IV | 5 x 800 mg 7 hari; 5 x 400 mg 5 hari; 3 x 10 mg/kg IV | 20 mg/kg/kali 4 x sehari |
| **Oseltamivir** | PO | 2 x 75 mg 5 hari | 2 x 30–75 mg sesuai BB |
| **ARV (tenofovir-lamivudin-efavirenz)** | PO | 1 x 1 tablet malam | – |
| **ARV (zidovudin-lamivudin-efavirenz)** | PO | AZT 2 x 300 mg + 3TC 2 x 150 mg + EFV 1 x 600 mg; AZT+3TC+EFV; AZT 2 x 300 mg + 3TC 2 x 150 mg saja; AZT + 3TC + nevirapin 2 x 200 mg | – |
| **Flukonazol** | PO, IV | 150 mg dosis tunggal; 1 x 200 mg; 1 x 400 mg IV; 1 x 50 mg/hari; 1 x 50 mcg/hari | 6 mg/kg/hari |
| **Amfoterisin B** | IV | 0,7–1 mg/kg/hari IV | 0,7–1 mg/kg/hari IV |
| ⚠ **Nistatin oral** | PO | 4 x 500.000 IU | 4 x 1 mL (100.000 IU) dioles di mulut |
| **Griseofulvin** | PO | 1 x 500 mg; 2 x 500 mg | 10–20 mg/kg/hari |
| **Ketokonazol oral** | PO | 1 x 200 mg | – |
| **Itrakonazol** | PO | 2 x 100 mg; 1 x 200 mg | – |
| **Albendazol** | PO | 400 mg dosis tunggal; 1 x 400 mg 3 hari | 200 mg dosis tunggal (1–2 tahun); 400 mg dosis tunggal (> 2 tahun) |
| **Pirantel pamoat** | PO | 10 mg/kg dosis tunggal | 10 mg/kg dosis tunggal |
| **Mebendazol** | PO | 2 x 100 mg 3 hari; 500 mg dosis tunggal | 2 x 100 mg 3 hari |
| ⚠ **Dihidroartemisinin-piperakuin** | PO | 1 x 3 tablet 3 hari (BB 41–59 kg); 1 x 4 tablet 3 hari (BB 60–79 kg) | sesuai BB 1 x sehari 3 hari |
| **Primakuin** | PO | 0,25 mg/kg/hari 14 hari; 0,75 mg/kg dosis tunggal | 0,25 mg/kg/hari 14 hari |
| **Artesunat IV** | IV | 2,4 mg/kg IV jam 0, 12, 24 lalu tiap 24 jam | 3 mg/kg IV (BB < 20 kg) |

- ⚠ **Nistatin oral**: Dosis dewasa suspensi biasanya 4 x 4–6 mL (400.000–600.000 IU); chip 4 x 500.000 IU masih dalam rentang.
- ⚠ **Dihidroartemisinin-piperakuin**: Dosis anak hanya "sesuai BB"; belum ada chip per kelompok BB.

## Antihipertensi dan diuretik

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Amlodipin** | PO | 1 x 5 mg; 1 x 10 mg | 0,1 mg/kg/hari |
| **Diltiazem** | PO | 3 x 30 mg; 1 x 180 mg SR | – |
| ⚠ **Nifedipin** | PO, SL | 3 x 10 mg; 1 x 30 mg lepas lambat; 10 mg SL; 10 mg PO tiap 15 menit (tokolitik, maks 40 mg); 10 mg oral; 60 mg oral sekaligus | – |
| ⚠ **Kaptopril** | PO, SL | 2 x 12,5 mg; 3 x 25 mg; 25 mg SL; 2 x 6,25 mg; 2 x 50 mg; 1 x 6,25 mg; 6,25 mg sublingual; 3 x 6,25 mg; 3 x 50 mg | 0,1–0,5 mg/kg/kali |
| **Lisinopril** | PO | 1 x 5 mg; 1 x 10 mg | – |
| **Ramipril** | PO | 1 x 2,5 mg; 1 x 5 mg; 1 x 10 mg | – |
| **Candesartan** | PO | 1 x 8 mg; 1 x 16 mg | – |
| **Valsartan** | PO | 1 x 80 mg; 1 x 160 mg | – |
| **Losartan** | PO | 1 x 50 mg; 1 x 100 mg | – |
| **Bisoprolol** | PO | 1 x 1,25 mg; 1 x 2,5 mg; 1 x 5 mg; 1 x 5 mcg; 3 x 5 mg | – |
| **Propranolol** | PO, IV | 3 x 10 mg; 2 x 40 mg; 1 mg IV | 0,5–1 mg/kg/hari dibagi 3 |
| **Metoprolol** | PO, IV | 2 x 25 mg; 2 x 50 mg; 5 mg IV | – |
| **Hidroklorotiazid** | PO | 1 x 12,5 mg; 1 x 25 mg | 1 mg/kg/hari |
| **Spironolakton** | PO | 1 x 25 mg; 1 x 100 mg; 2 x 25 mg; 2 x 250 mg | 1–3 mg/kg/hari |
| **Furosemid** | IV, PO | 40 mg IV; 2 x 40 mg IV; 1 x 40 mg PO; 1 x 40 mg; 40 mg IV tiap 6 jam; 1 x 400 mg; 2 x 40 mg oral; 400 mg IV bolus | 1 mg/kg IV |
| **Klonidin** | PO, IV | 3 x 0,15 mg; 0,15 mg IV pelan | – |
| **Nikardipin drip** | IV | 5 mg/jam IV, naik 2,5 mg/jam tiap 5–15 menit | – |
| **Metildopa** | PO | 2 x 250 mg; 3 x 500 mg | – |
| **Manitol** | IV | 0,5–1 g/kg IV dalam 20 menit; 20% 2 g/kg; 0,1 g/kg; 5 g/kg | 0,5–1 g/kg IV |

- ⚠ **Nifedipin**: "10 mg SL" adalah praktik usang (pengecoh), bukan anjuran.
- ⚠ **Kaptopril**: "25 mg SL" adalah praktik usang (pengecoh).

## Kardiovaskular dan antitrombotik

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Aspirin** | PO | 160–325 mg dikunyah; 80 mg ditelan; 1 x 80 mg; 500 mg ditelan | 80–100 mg/kg/hari dibagi 4 (Kawasaki); 3–5 mg/kg/hari |
| **Clopidogrel** | PO | 300 mg; 600 mg; 1 x 75 mg | – |
| **Ticagrelor** | PO | 180 mg loading; 2 x 90 mg | – |
| **Isosorbid dinitrat (ISDN)** | SL, PO | 5 mg SL; 10 mg SL; 3 x 5 mg PO; 3 x 10 mg PO | – |
| **Nitrogliserin drip** | IV | 10–20 mcg/menit IV, titrasi; 10–20 mg/menit; Bolus 200 IV sekaligus | – |
| ⚠ **Streptokinase** | IV | 1,5 juta unit dalam 100 cc NS/D5 selama 30–60 menit; 250.000 unit bolus IV; 1,5 juta unit bolus IV cepat | – |
| ⚠ **Alteplase** | IV | bolus 15 mg IV lalu 0,75 mg/kg dalam 30 menit lalu 0,5 mg/kg dalam 60 menit; 0,9 mg/kg (stroke iskemik); 100 mg bolus IV cepat | – |
| **Heparin (UFH)** | IV, SC | bolus 5.000 IU IV; 60 IU/kg bolus lalu 12 IU/kg/jam; 2 x 5.000 IU SC | – |
| ⚠ **Enoksaparin** | SC, IV | 2 x 1 mg/kg SC; 1 x 40 mg SC; 0,3 cc IV lalu 0,6 cc SC tiap 12 jam | – |
| ⚠ **Fondaparinux** | IV, SC | 2,5 mg IV bolus; 1 x 2,5 mg SC; 7,5 mg SC | – |
| **Warfarin** | PO | 1 x 2 mg; 1 x 5 mg | – |
| **Atorvastatin** | PO | 1 x 20 mg; 1 x 40 mg; 1 x 80 mg | – |
| ⚠ **Simvastatin** | PO | 1 x 10 mg; 1 x 20 mg; 1 x 40 mg; 3 x 10 mg; 1 x 80 mg; 3 x 20 mg | – |
| **Fenofibrat** | PO | 1 x 160 mg; 1 x 300 mg | – |
| **Gemfibrozil** | PO | 2 x 600 mg | – |
| **Digoksin** | PO, IV | 1 x 0,25 mg; 0,25–0,5 mg IV | 8–10 mcg/kg/hari |
| **Amiodaron** | IV, PO | 150 mg IV dalam 10 menit; 300 mg IV bolus (henti jantung); 3 x 200 mg PO | 5 mg/kg IV |
| **Adenosin** | IV | 6 mg IV cepat lalu 12 mg | 0,1 mg/kg IV cepat |

- ⚠ **Streptokinase**: "250.000 unit bolus IV" dan "1,5 juta unit bolus IV cepat" adalah jebakan (k07).
- ⚠ **Alteplase**: "100 mg bolus IV cepat" adalah jebakan.
- ⚠ **Enoksaparin**: "0,3 cc IV lalu 0,6 cc SC tiap 12 jam" memakai volume tetap (setara 30 mg lalu 60 mg); cek terhadap BB pasien.
- ⚠ **Fondaparinux**: "7,5 mg SC" adalah dosis terapi VTE (BB 50–100 kg), bukan dosis SKA.
- ⚠ **Simvastatin**: "3 x 10 mg" adalah jebakan (k01).

## Vasoaktif dan resusitasi

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Sulfas atropin** | IV | 0,5 mg IV (ulang tiap 3–5 menit, maks 3 mg); 1 mg IV; 1–2 mg IV ulang sampai atropinisasi (organofosfat) | 0,02 mg/kg IV |
| **Epinefrin** | IV, IM | 1 mg IV tiap 3–5 menit (henti jantung); 0,3–0,5 mg IM (1:1.000) paha anterolateral; 0,05–0,5 mcg/kg/menit drip | 0,01 mg/kg; 0,01 mg/kg IV (henti jantung); 0,3 mg (0,3 mL sediaan 1:1000); 0,25 mg IV bolus cepat; 1 mg IM; 0,25 mg SC lengan atas; 0,25 mcg IM |
| **Norepinefrin** | IV | 0,05–0,5 mcg/kg/menit IV | 0,05–1 mcg/kg/menit |
| **Dobutamin** | IV | 2–20 mcg/kg/menit IV | 2–20 mcg/kg/menit |
| **Dopamin** | IV | 5–20 mcg/kg/menit IV | 5–20 mcg/kg/menit |
| **Lidokain IV** | IV | 1–1,5 mg/kg IV; 1 mg/kg IV profilaksis aritmia | 1 mg/kg IV |
| **Natrium bikarbonat** | IV, PO | 1 mEq/kg IV; 50 mEq IV; 2 x 5 g PO; 5 g IV bolus | 1 mEq/kg IV |

## Antidiabetik

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| ⚠ **Metformin** | PO | 3 x 500 mg pc; 2 x 500 mg; 2 x 850 mg; 3 x 1.000 mg ac; 1 x 3.000 mg | – |
| **Glibenklamid** | PO | 1 x 2,5 mg; 1 x 5 mg; 2 x 5 mg | – |
| ⚠ **Glimepiride** | PO | 1 mg; 1 x 2 mg; 1 x 4 mg; 8 mg; 3 x 4 mg | – |
| **Gliklazid** | PO | 1 x 80 mg; 2 x 80 mg | – |
| **Gliquidon** | PO | 1 x 30 mg; 3 x 30 mg | – |
| **Acarbose** | PO | 3 x 50 mg; 3 x 100 mg | – |
| **Pioglitazon** | PO | 1 x 15 mg; 1 x 30 mg | – |
| **Sitagliptin** | PO | 1 x 25 mg; 1 x 50 mg; 1 x 100 mg | – |
| ⚠ **Insulin kerja cepat (aspart/lispro)** | SC | 4–6 unit SC sebelum makan; sliding scale | 0,1 unit/kg SC |
| **Insulin regular** | IV, SC | 0,1 unit/kg/jam IV (drip); 0,1 unit/kg IV bolus | 0,05–0,1 unit/kg/jam IV |
| **Insulin basal (glargine)** | SC | 1 x 10 unit SC malam; 0,1–0,2 unit/kg/hari SC | 0,2–0,3 unit/kg/hari |
| **Insulin NPH** | SC | 2 x 10 unit SC; 0,2 unit/kg/hari | – |
| **Dekstrosa 40%** | IV | D40% 2 flakon (50 mL) bolus IV; D40% 1 flakon (25 mL) bolus IV | D10% 2 mL/kg IV |

- ⚠ **Metformin**: "1 x 3.000 mg" dan "3 x 1.000 mg ac" adalah jebakan (k01).
- ⚠ **Glimepiride**: "1 mg" mengikuti slide k01 (tanpa frekuensi). "8 mg" dan "3 x 4 mg" adalah jebakan.
- ⚠ **Insulin kerja cepat (aspart/lispro)**: "sliding scale" bukan dosis; pertimbangkan diganti dosis konkret.

## Respirasi

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Salbutamol nebulisasi** | nebul | 2,5 mg nebul; 5 mg nebul; 2,5 mg nebul tiap 20 menit 3 kali | 2,5 mg nebul; 0,15 mg/kg nebul |
| **Salbutamol oral** | PO | 3 x 2 mg; 3 x 4 mg | 0,1 mg/kg/kali 3 x sehari |
| **Ipratropium-salbutamol nebulisasi** | nebul | 1 respul nebul; 1 respul tiap 20 menit 3 kali | ½–1 respul nebul |
| **Budesonid nebulisasi** | nebul | 0,5 mg nebul; 1 mg nebul | 0,25–0,5 mg nebul |
| **Budesonid-formoterol inhaler** | inhalasi | 2 x 1 hirup (160/4,5); 2 x 2 hirup (160/4,5) | – |
| **Aminofilin** | IV | 5 mg/kg IV bolus pelan; 0,5 mg/kg/jam drip | 5 mg/kg IV bolus pelan |
| **Teofilin** | PO | 2 x 150 mg; 2 x 300 mg | – |
| **Magnesium sulfat (asma)** | IV | 2 g IV dalam 20 menit | 25–50 mg/kg IV dalam 20 menit |
| **Ambroksol** | PO | 3 x 30 mg | 0,5 mg/kg/kali 3 x sehari |
| **N-asetilsistein** | PO | 3 x 200 mg; 1 x 600 mg | – |
| **Dekstrometorfan** | PO | 3 x 15 mg | – |
| **Gliseril guaiakolat** | PO | 3 x 100 mg | – |

## Gastrointestinal

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Omeprazol** | PO, IV | 2 x 20 mg; 1 x 40 mg IV; 80 mg IV bolus lalu 8 mg/jam | 1 mg/kg/hari |
| **Lansoprazol** | PO | 1 x 30 mg; 2 x 30 mg | – |
| **Pantoprazol** | IV, PO | 1 x 40 mg IV; 1 x 40 mg PO | – |
| **Ranitidin** | PO, IV | 2 x 150 mg; 2 x 50 mg IV | 2–4 mg/kg/hari dibagi 2 |
| **Antasida** | PO | 3 x 1 sdm (15 mL); 3 x 1 tablet kunyah | 0,5 mL/kg/kali |
| **Sukralfat** | PO | 4 x 1 g; 3 x 1 g | – |
| ⚠ **Metoklopramid** | PO, IV | 3 x 10 mg; 10 mg IV | 0,1 mg/kg/kali |
| **Domperidon** | PO | 3 x 10 mg | 0,25 mg/kg/kali 3 x sehari |
| **Ondansetron** | IV, PO | 4 mg IV; 8 mg IV; 2 x 4 mg PO | 0,15 mg/kg IV |
| **Oralit** | PO | 200 mL tiap BAB cair; 2 L/hari | 50–100 mL tiap BAB cair (< 1 tahun); 100–200 mL tiap BAB cair (1–4 tahun); 75 mL/kg dalam 3 jam (rencana B) |
| **Zinc** | PO | 1 x 20 mg | 1 x 10 mg 10 hari (< 6 bulan); 1 x 20 mg 10 hari (≥ 6 bulan); 10 mg selama 14 hari; 20 mg selama 3 hari; 10 mg selama 3 hari; 50 mg zinc sulfat |
| **Loperamid** | PO | 4 mg lalu 2 mg tiap BAB cair (maks 16 mg) | – |
| **Attapulgit** | PO | 2 tablet tiap BAB cair | – |
| **Probiotik** | PO | 1 x 1 sachet | – |
| **Laktulosa** | PO | 3 x 15 mL; 3 x 30 mL | 1 mL/kg/hari |
| **Bisakodil** | PO, rektal | 1 x 5–10 mg PO; 10 mg supositoria | 5 mg supositoria |
| **Diosmin-hesperidin** | PO | 3 x 1.000 mg (4 hari pertama); 500 mg 2x/hari; 2 g 2x/hari; 500 mg 2x/hari, 3 hari | – |
| **Supositoria antihemoroid** | per rektal | 2 x 1 supositoria; 2 g; 2 g diminum | – |
| **Psyllium (ispaghula husk)** | PO | 1–3 x 1 sachet | – |
| **Hiosin butilbromida** | PO, IV | 3 x 10 mg; 20 mg IV | 0,3–0,6 mg/kg/kali |
| **Asam ursodeoksikolat** | PO | 2 x 250 mg; 3 x 250 mg | 10–15 mg/kg/hari |
| **Oktreotid** | IV | 50 mcg IV bolus lalu 50 mcg/jam | – |

- ⚠ **Metoklopramid**: Dosis anak: tidak dianjurkan < 1 tahun; batasi lama pemakaian.

## Alergi dan kortikosteroid

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| ⚠ **Klorfeniramin maleat (CTM)** | PO | 3 x 4 mg | 0,35 mg/kg/hari dibagi 3–4 |
| **Siproheptadin (perangsang nafsu makan)** | PO | 3 x 2 mg | – |
| **Cetirizin** | PO | 1 x 10 mg | 2 x 2,5 mg (2–6 tahun); 1 x 10 mg (≥ 12 tahun); 1 x 10 mg; 3 x 10 mg |
| **Pseudoefedrin** | PO | 3 x 60 mg; 3 x 120 mg | – |
| **Triamsinolon injeksi IM** | IM | 40 mg IM tiap bulan | – |
| **Loratadin** | PO | 1 x 10 mg | 1 x 5 mg (2–12 tahun, < 30 kg); Anak 1 x 2,5 mg sirup (1 mg/mL); 1 x 10 mg tablet; Dewasa 1 x 10 mg; 3 x 2,5 mg |
| **Montelukast** | PO | 1 x 10 mg; 1 x 4 mg kunyah | – |
| **Difenhidramin** | IV, IM | 10–20 mg IV/IM; 50 mg IV | 1–2 mg/kg; 5 mg IM; 100 mg IV |
| **Deksametason** | IV, IM, PO | 5 mg IV; 10 mg IV; 3 x 0,5 mg PO; 2 x 6 mg IM 2 hari (pematangan paru) | 0,15–0,6 mg/kg IV; 0,6 mg/kg PO dosis tunggal (croup) |
| **Metilprednisolon** | IV, PO | 125 mg IV; 40 mg IV; 3 x 4 mg PO; 1 g IV 3 hari (pulse) | 1–2 mg/kg; 500 mg IV; 5 mg oral |
| **Hidrokortison** | IV | 100 mg IV; 200 mg IV | 4 mg/kg IV |
| **Prednison** | PO | 1 x 40 mg 5 hari; 1 x 5–10 mg; 1 mg/kg/hari | 1–2 mg/kg/hari (maks 40 mg); 2–4 mg/minggu; Turunkan 2–4 mg/hari; Turunkan 20 mg/minggu |

- ⚠ **Klorfeniramin maleat (CTM)**: Dosis anak: tidak dianjurkan < 2 tahun.

## Antikonvulsan dan neurologi

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| ⚠ **Diazepam** | IV, rektal, PO | 10 mg IV pelan; 10 mg rektal; 3 x 2 mg PO | 0,3–0,5 mg/kg IV pelan (maks 10 mg); 5 mg; 10 mg; 20 mg rektal; 5 mg rektal tiap 8 jam rutin |
| **Midazolam** | IV, IM, bukal | 5 mg IV; 10 mg IM; 1–2 mg IV (sedasi) | 0,2 mg/kg IM/bukal; 0,1–0,2 mg/kg IV |
| **Fenitoin** | IV, PO | 20 mg/kg IV dalam 20 menit; 3 x 100 mg PO | 20 mg/kg IV dalam 20 menit; 5–8 mg/kg/hari PO |
| **Fenobarbital** | IV, PO | 20 mg/kg IV; 2 x 30 mg PO | 20 mg/kg IV; 3–5 mg/kg/hari PO |
| **Asam valproat** | PO | 2 x 250 mg; 2 x 500 mg | 10–15 mg/kg/hari dibagi 2 |
| **Karbamazepin** | PO | 2 x 100 mg; 2 x 200 mg | 10–20 mg/kg/hari dibagi 2 |
| **Levetirasetam** | PO, IV | 2 x 500 mg; 2 x 1.000 mg | 10–20 mg/kg/kali 2 x sehari |
| **Amitriptilin** | PO | 1 x 12,5 mg malam; 1 x 25 mg malam | – |
| **Gabapentin** | PO | 1 x 300 mg malam; 3 x 300 mg | – |
| **Flunarizin** | PO | 1 x 5 mg malam; 1 x 10 mg malam | – |
| **Ergotamin-kafein** | PO | 1 tablet (1 mg/100 mg) saat serangan, maks 6 tablet/hari | – |
| **Betahistin** | PO | 3 x 6 mg; 3 x 12 mg | – |
| **Piridostigmin** | PO | 3 x 60 mg | – |

- ⚠ **Diazepam**: Dosis IV anak tertulis 0,3–0,5 mg/kg; banyak panduan memakai 0,2–0,5 mg/kg.

## Psikiatri

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Haloperidol** | PO, IM | 2 x 1,5 mg; 2 x 5 mg; 5 mg IM | – |
| **Risperidon** | PO | 2 x 1 mg; 2 x 2 mg | – |
| **Klorpromazin** | PO, IM | 3 x 25 mg; 25–50 mg IM | – |
| **Fluoksetin** | PO | 1 x 20 mg pagi | – |
| **Sertralin** | PO | 1 x 50 mg | – |
| **Alprazolam** | PO | 1 x 0,25 mg; 2 x 0,5 mg | – |
| **Lorazepam** | PO, IV | 1 x 1 mg; 2 mg IV | – |

## Obstetri

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Oksitosin** | IM, IV | 10 IU IM (manajemen aktif kala III); 20 IU dalam 500 mL drip 40 tpm; 10 IU dalam 500 mL drip mulai 8 tpm (induksi) | – |
| **Misoprostol** | PO, SL, pervaginam | 600 mcg PO; 800 mcg SL; 25 mcg pervaginam tiap 6 jam | – |
| **Metilergometrin** | IM | 0,2 mg IM | – |
| **Progesteron (penguat kandungan)** | PO | 2 x 200 mg; 3 x 10 mg | – |
| ⚠ **Magnesium sulfat (preeklamsia)** | IV, IM | 4 g IV dalam 15–20 menit lalu 1 g/jam; 4 g IV lalu 10 g IM (5 g tiap bokong); 2 g IV bolus cepat; 4 g (10 mL MgSO4 40%); 4 g IV bolus cepat; 40 g IV | – |
| **Magnesium sulfat rumatan (preeklamsia)** | IV | 1 g/jam; 6 g/jam; 6 g (15 mL) dalam 500 mL RL | – |
| **Asam folat** | PO | 1 x 400 mcg; 1 x 1 mg; 1 x 5 mg | 250 mcg; 250 mg/hari; 5 mg hari pertama; 5 mcg hari pertama |
| **Tablet tambah darah (Fe + folat)** | PO | 1 x 1 tablet; 2 x 1 tablet; 60 mg elemental; Besi 60 mg + folat 400 mg, 1x/hari; Besi 180 mg/hari | – |
| **Kalsium (suplemen hamil)** | PO | 1 x 1 g; 1,5–2 g/hari | – |

- ⚠ **Magnesium sulfat (preeklamsia)**: "2 g IV bolus cepat" adalah jebakan.

## Vitamin, mineral, elektrolit

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Vitamin A** | PO | 200.000 IU (nifas) | 100.000 IU (6–11 bulan); 200.000 IU; 2.000.000 IU oral |
| **Vitamin B kompleks** | PO | 1 x 1 tablet; 3 x 1 tablet | – |
| **Tiamin (vitamin B1)** | IV, PO | 100 mg IV; 1 x 100 mg PO | – |
| **Piridoksin (vitamin B6)** | PO | 1 x 10 mg; 1 x 25 mg | 1 x 10 mg |
| **Vitamin B12 (sianokobalamin)** | IM, PO | 1.000 mcg IM; 1 x 50 mcg PO | – |
| **Vitamin C** | PO | 1 x 60 mg; 1 x 100 mg; 2 x 500 mg | 60 mg; 2 g/hari |
| **Besi intravena (besi dekstran/sukrosa)** | IV | 100 mg IV; 200 mg IV | – |
| **Sulfas ferosus** | PO | 3 x 200 mg; 1 x 200 mg | 3 mg/kg/hari Fe elemental; 6 mg/kg/hari Fe elemental (anemia); 180 mg/hari (3 tablet); 180 mg 3 x sehari; 60 mg/hari |
| ⚠ **Vitamin K (fitomenadion)** | IV, IM | 10 mg IV pelan; 10 mg IM | 1 mg IM (bayi baru lahir); 2–3 mg IV |
| **Vitamin D** | PO | 1 x 1.000 IU; 1 x 5.000 IU | 400 IU/hari |
| **Kalsium karbonat** | PO | 3 x 500 mg | – |
| **Kalsium glukonas 10%** | IV | 10 mL IV pelan dalam 10 menit; 30 mL IV pelan | 0,5 mL/kg IV pelan |
| **Kalium klorida** | PO, IV | KSR 3 x 600 mg; KCl 25 mEq dalam 500 mL NaCl 0,9% drip; 500 mg; 5 g | 0,5–1 mEq/kg IV pelan |

- ⚠ **Vitamin K (fitomenadion)**: Dosis anak "2–3 mg IV" perlu dicek sesuai usia dan indikasi.

## Nutrisi khusus

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Glukosa 10% oral/NGT** | PO, NGT | 50 mL | – |
| **ReSoMal** | PO, NGT | 5 mL/kg tiap 30 menit (2 jam pertama) | – |
| **Formula F-75** | PO, NGT | – | 8 x 100 mL; 8 x 200 mL; 2 x 400 mL |
| **Formula F-100** | PO, NGT | – | – |
| **Mineral mix (K, Mg, Zn) dalam formula** | PO, NGT | – | – |
| **Susu kental manis sebagai makanan utama** | PO | – | – |
| **Teh manis di botol** | PO | – | – |

## Topikal kulit

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Permetrin 5% krim** | topikal | oles seluruh tubuh, diamkan 8–12 jam, ulang 1 minggu | oles seluruh tubuh (> 2 bulan), diamkan 8 jam |
| **Salep 2-4** | topikal | 2 x oles 3 hari | – |
| **Mikonazol 2% krim** | topikal | 2 x oles 2–4 minggu | – |
| **Klotrimazol vaginal** | per vaginam | 1 g per vaginam; 100 mg per vaginam 6 hari; 1 g oral | – |
| **Ketokonazol 2% krim/sampo** | topikal | 2 x oles; sampo 2 x seminggu | – |
| **Hidrokortison 1–2,5% krim** | topikal | 2 x oles tipis | – |
| **Betametason 0,1% krim** | topikal | 2 x oles tipis | – |
| **Klobetasol 0,05% krim** | topikal | 2 x oles tipis | – |
| **Mupirosin 2% salep** | topikal | 3 x oles 5–10 hari | – |
| **Asiklovir 5% krim** | topikal | 5 x oles | – |
| **Kalamin losion** | topikal | 2–3 x oles | – |
| **Capsaicin krim** | topikal | 0,1% 3x/hari; Krim 0,1% tiap jam; Kapsul capsaicin per oral | – |
| **Silver sulfadiazin 1% krim** | topikal | 1–2 x oles pada luka bakar | – |
| **Podofilin 25%** | topikal | oles lesi, cuci 4 jam kemudian, ulang tiap minggu | – |
| **Asam trikloroasetat 80–90%** | topikal | oles lesi tiap minggu | – |
| **Asam salisilat 2% salep** | topikal | 2 x oles | – |
| **Lidokain gel/salep topikal** | topikal | Oles 2–3 x sehari | – |

## Mata dan THT

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Kloramfenikol tetes mata 0,5%** | tetes mata | 4–6 x 1 tetes; 1 tetes tiap 2 jam | – |
| **Levofloksasin tetes mata 0,5%** | tetes mata | 4 x 1 tetes; 1 tetes tiap 2 jam | – |
| **Gentamisin tetes/salep mata** | tetes mata | 4 x 1 tetes; 3 x oles salep | – |
| **Timolol 0,5% tetes mata** | tetes mata | 2 x 1 tetes; 2% tiap jam; 0,5% 6 x 2 tetes | – |
| **Deksametason 0,1% tetes mata** | tetes mata | 3–4x/hari; 1 tetes tiap jam; 1 tetes tiap 10 menit | – |
| **Tropikamid 1% tetes mata** | tetes mata | 1 tetes | – |
| **Latanoprost 0,005% tetes mata** | tetes mata | 1 x 1 tetes malam | – |
| **Nafazolin tetes mata** | tetes mata | 3 x 1 tetes | – |
| **Pilokarpin 2% tetes mata** | tetes mata | 1 tetes tiap 15 menit 4 kali; 4 x 1 tetes; tiap 30 menit selama 1–2 jam lalu tiap 6 jam; 4% 1 x sehari; 2% 1 tetes saja | – |
| **Asetazolamid** | PO, IV | 3 x 250 mg; 2 x 500 mg; 500 mg IV, setelah 1 jam 4 x 250 mg; 125 mg IV dosis tunggal; 2 g IV | – |
| **Air mata buatan** | tetes mata | 4–6 x 1 tetes | – |
| **Ofloksasin 0,3% tetes mata** | tetes mata | 4 x 1 tetes 10 hari; 1 tetes tiap 2 jam | – |
| **Kloramfenikol 1% salep mata** | salep mata | 1 x oles malam; 3 x oles | – |
| **Asiklovir 3% salep mata** | salep mata | 5x/hari 10 hari | – |
| **Ofloksasin tetes telinga** | tetes telinga | 2 x 5 tetes; 2 x 10 tetes | – |
| **Karbogliserin 10% tetes telinga** | tetes telinga | 3 x 3–5 tetes 3 hari | – |
| **H2O2 3% tetes telinga** | tetes telinga | 3 x 5 tetes | – |
| **Oksimetazolin semprot hidung** | semprot hidung | 2 x 1–2 semprot (maks 3–5 hari) | Anak 2 x 1 puff; Dewasa 2 x 2 puff; 1 puff tiap 2 jam |
| **Mometason semprot hidung** | semprot hidung | 1 x 2 semprot tiap lubang | 1 x 2 puff; 2 puff tiap 2 jam |
| **Flutikason furoat semprot hidung** | intranasal | 1 x 2 puff tiap lubang | 1 x 1 puff; Dewasa 1 x 2 puff |
| **NaCl 0,9% semprot/cuci hidung** | semprot hidung | 3 x 2 semprot | – |

## Antidot dan lainnya

| Obat | Rute | Dewasa | Anak |
|---|---|---|---|
| **Nalokson** | IV, IM | 0,4 mg IV; 2 mg IV | 0,1 mg/kg IV |
| **Flumazenil** | IV | 0,2 mg IV | – |
| **Pralidoksim** | IV | 1–2 g IV dalam 30 menit | 25–50 mg/kg IV |
| **N-asetilsistein IV (antidot parasetamol)** | IV | 150 mg/kg IV dalam 1 jam, lalu 50 mg/kg 4 jam, lalu 100 mg/kg 16 jam | – |
| **Karbon aktif** | PO | 1 g/kg PO (maks 50 g) | 1 g/kg PO |
| **Asam traneksamat** | IV, PO | 1 g IV dalam 10 menit; 3 x 500 mg PO | 15 mg/kg IV |
| **Tetanus toksoid/Td** | IM | 0,5 mL IM; 0,5 mL IM lengan atas; 5 mL IM; 0,5 mL IV | 0,5 mL IM (DT/Td sesuai usia) |
| **Vaksin BCG** | intrakutan | 0,05 mL intrakutan; 0,1 mL intrakutan | – |
| **Imunoglobulin antitetanus (HTIG)** | IM | 250 IU IM; 500 IU IM; 3000 unit IM; 3000 unit IV bolus | 250 IU IM |
| **Serum antibisa ular (SABU)** | IV | 2 vial dalam 100 mL NaCl 0,9% IV | 2 vial (dosis sama dengan dewasa) |
| **Vaksin antirabies (VAR)** | IM | 0,5 mL IM hari 0 (2 dosis), 7, 21 | 0,5 mL IM hari 0 (2 dosis), 7, 21 |
| **Serum antirabies (SAR)** | infiltrasi | 40 IU/kg infiltrasi di sekitar luka | 40 IU/kg infiltrasi |
| **Alopurinol** | PO | 1 x 100 mg; 1 x 300 mg; 1 x 900 mg | – |
| **Tamsulosin** | PO | 0,2–0,4 mg; 0,4 g 1x/hari; 0,4 mg 3x/hari | – |
| **Finasterid** | PO | 1 x 5 mg | – |
| **Glukosamin-kondroitin** | PO | 1 x 1.500 mg | – |
| **Kolkisin** | PO | 2 x 0,5 mg; 1,2 mg lalu 0,6 mg 1 jam kemudian | – |
