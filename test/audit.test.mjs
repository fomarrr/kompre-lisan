import test from "node:test";
import assert from "node:assert/strict";
import { angka, poinTakCocok, komentar, bukanDosis, takAdaDiSlide, terapkanPerbaikan } from "../tools/audit-poin.mjs";

test("angka: normalizes dashes, decimal comma and thousand dots", () => {
  assert.deepEqual(angka("CHO: 45–65%, 2,5 mg, 100.000 IU, -20%"), ["45", "65", "2.5", "100000", "20"]);
  assert.deepEqual(angka("2.5 mg"), ["2.5"]);
});

test("poinTakCocok: lists numbers and units in a point that the answer lacks", () => {
  const b = { isi: "- Kolesterol < 300 mg/hari\n- Serat 25 g/hari", poin: [
    { id: "p1", t: "Kolesterol < 300 mg/hari, serat 25 g/hari" },
    { id: "p2", t: "Serat 30 g/hari" },
    { id: "p3", t: "Kolesterol 300 mmol" },
  ] };
  assert.deepEqual(poinTakCocok(b), [
    { poin: "p2", hilang: ["30"] },
    { poin: "p3", hilang: ["mmol"] },
  ]);
  const syn = { isi: "| Obat | mg/kg/hari |\n| H | 10 |\n- Gula 30 gram; kristaloid 2 liter; 28 tetes/menit", poin: [
    { id: "p1", t: "H 10 mg/kg" }, { id: "p2", t: "Gula 30 g, kristaloid 2 L, 28 tpm" },
  ] };
  assert.deepEqual(poinTakCocok(syn), []);
});

test("komentar: finds compiler remarks in parentheses", () => {
  assert.deepEqual(komentar("trauma): +10–30% (sumber: 10–30%)"), ["(sumber: 10–30%)"]);
  assert.deepEqual(komentar("penkes (kemungkinan penurunan kesadaran)"), ["(kemungkinan penurunan kesadaran)"]);
  assert.deepEqual(komentar("Itraconazole 2 x 200 mg (tercantum di slide)"), ["(tercantum di slide)"]);
  assert.deepEqual(komentar("Parasetamol (PCT) 500 mg"), []);
});

test("bukanDosis: diet, calories, activity, targets and cut-offs are not doses", () => {
  const d = (t, bagian = "tatalaksana") => bukanDosis({ jenis: "dosis", t }, { id: bagian });
  assert.equal(d("Komposisi: KH 45–65%, protein 15–20%"), true);
  assert.equal(d("Kolesterol < 300 mg/hari, serat 25 g/hari"), true);
  assert.equal(d("Kebutuhan kalori: pria 30, wanita 25 kkal/kg BB ideal"), true);
  assert.equal(d("Aktivitas fisik 30–60 menit, 3–5x/minggu"), true);
  assert.equal(d("Metformin dihentikan/diganti bila eGFR < 30"), true);
  assert.equal(d("9–11 bulan: 3–4x, 50:50", "gizi"), true);
  assert.equal(d("Vit A 10.000 IU; C 500–1000 mg", "nutrisi"), false);
  assert.equal(d("Metformin 500 mg 3x/hari"), false);
  assert.equal(d("Oralit 10 mL/kg tiap diare", "edukasi"), false);
  assert.equal(bukanDosis({ jenis: "kriteria", t: "Diet DASH" }, { id: "x" }), false);
});

test("takAdaDiSlide: + values in the answer missing from slide text", () => {
  const slide = "Stres metabolik (sepsis, operasi, trauma): 10-30%\nAktivitas Ringan: +10%";
  assert.deepEqual(takAdaDiSlide("Stres metabolik: +10–30%; ringan +10%", slide), ["+10–30"]);
  assert.deepEqual(takAdaDiSlide("Stres 10–30%, 45", slide), []); // plain numbers may come from image slides
  assert.deepEqual(takAdaDiSlide("apa saja", ""), []);
});

test("terapkanPerbaikan: edits text, moves remarks to catatan, relabels doses, counts per kind", () => {
  const kasus = [{ id: "k01", bagian: [{ id: "tata", isi: "trauma): +10–30% (sumber: 10–30%)", catatan: "", poin: [
    { id: "p1", t: "Stres metabolik +10–30%", jenis: "dosis", q: "?" },
    { id: "p2", t: "Serat 25 g/hari", jenis: "dosis", q: "?" },
  ] }] }];
  const hasil = terapkanPerbaikan(kasus, [
    { kasus: "k01", bagian: "tata", ganti: ["+10–30% (sumber: 10–30%)", "10–30%"], catatan: "Penyusun sempat menulis +10–30%." },
    { kasus: "k01", bagian: "tata", poin: "p1", t: "Stres metabolik 10–30%", masalah: "angka" },
  ]);
  const b = kasus[0].bagian[0];
  assert.equal(b.isi, "trauma): 10–30%");
  assert.equal(b.catatan, "Penyusun sempat menulis +10–30%.");
  assert.equal(b.poin[0].t, "Stres metabolik 10–30%");
  assert.equal(b.poin[0].jenis, "kriteria");
  assert.equal(b.poin[1].jenis, "kriteria");
  assert.deepEqual(hasil.k01, { angka: 1, komentar: 1, jenis: 2, poin: 2 });
  assert.throws(() => terapkanPerbaikan(kasus, [{ kasus: "k01", bagian: "tata", ganti: ["tidak ada", "x"] }]), /tidak ditemukan/);
  const k2 = [{ id: "k02", bagian: [{ id: "b", isi: "", poin: [{ id: "p1", t: "Penisilin 7 hari", jenis: "dosis", q: "Dosis?" }] }] }];
  assert.deepEqual(terapkanPerbaikan(k2, [{ kasus: "k02", bagian: "b", poin: "p1", jenis: "kriteria", q: "Terapi?" }]), { k02: { jenis: 1, poin: 1 } });
  assert.deepEqual(k2[0].bagian[0].poin[0], { id: "p1", t: "Penisilin 7 hari", jenis: "kriteria", q: "Terapi?" });
});
