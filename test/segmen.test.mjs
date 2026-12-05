import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");

const komp = (n) => Array.from({ length: n }, (_, i) => ({ id: "c" + (i + 1), label: "L" + (i + 1), isi: "- " + (i + 1), poin: [] }));
const kasus = () => ({ id: "k01", stase: "IPD", vignette: "Pasien perempuan 55 tahun datang dengan keluhan lemas.", bagian: [
  { id: "a", jenis: "anamnesis", isi: "- 1\n- 2\n- 3", komponen: komp(3), poin: [] },
  { id: "p", jenis: "pp", isi: "- 1", komponen: komp(1), poin: [] },
  { id: "kosong", jenis: "lain", isi: "" },
] });
const ses = () => ({ caseId: "k01", bagianIds: ["a", "p"], idx: 0, tahap: "tanya" });

test("siapSimulasi: only cases whose every answered section has components", () => {
  assert.equal(KL.siapSimulasi(kasus()), true);
  const k = kasus(); delete k.bagian[1].komponen;
  assert.equal(KL.siapSimulasi(k), false);
  assert.equal(KL.siapSimulasi({ bagian: [{ id: "x", isi: "" }] }), false);
  assert.deepEqual(KL.bagianUjian(kasus(), false).map((b) => b.id), ["a", "p"]);
});

test("biayaSegmen: by section kind, waktuMenit wins", () => {
  assert.equal(KL.biayaSegmen({ jenis: "anamnesis" }, {}), 15);
  assert.equal(KL.biayaSegmen({ jenis: "pf" }, {}), 30);
  assert.equal(KL.biayaSegmen({ jenis: "pp" }, {}), 60);
  assert.equal(KL.biayaSegmen({ jenis: "diagnosis" }), 30);
  assert.equal(KL.biayaSegmen({ jenis: "pp" }, { waktuMenit: 15 }), 900);
  assert.equal(KL.biayaSegmen({ jenis: "pp", waktuMenit: 2 }, {}), 120);
});

test("fmtJam and fmtBiaya", () => {
  assert.equal(KL.fmtJam(0), "00:00");
  assert.equal(KL.fmtJam(75), "01:15");
  assert.equal(KL.fmtJam(3725), "62:05");
  assert.equal(KL.fmtBiaya(15), "15 dtk");
  assert.equal(KL.fmtBiaya(60), "1 mnt");
  assert.equal(KL.fmtBiaya(90), "1,5 mnt");
});

test("bukaSegmen: one open at a time, cost charged once per segment", () => {
  const s = ses(), b = kasus().bagian[0];
  KL.bukaSegmen(s, b, "c1");
  assert.equal(s.aktif, "c1");
  KL.bukaSegmen(s, b, "c2");
  assert.equal(s.aktif, "c2");
  KL.bukaSegmen(s, b, "c1");
  assert.equal(KL.jamBagian(s, "a"), 30);
});

test("statusSegmen: belum, dijawab by typing or checking, then the rating", () => {
  const s = ses(), b = kasus().bagian[0];
  assert.equal(KL.statusSegmen(s, "a", "c1"), "belum");
  KL.bukaSegmen(s, b, "c1");
  assert.equal(KL.statusSegmen(s, "a", "c1"), "belum");
  KL.isiSegmen(s, "jawab", "a", "c1", "  ");
  assert.equal(KL.statusSegmen(s, "a", "c1"), "belum");
  KL.isiSegmen(s, "jawab", "a", "c1", "polidipsi");
  assert.equal(KL.statusSegmen(s, "a", "c1"), "dijawab");
  KL.cekSegmen(s, "a", "c2");
  assert.equal(KL.statusSegmen(s, "a", "c2"), "dijawab");
  assert.equal(KL.sudahCek(s, "a", "c2"), true);
  KL.nilaiSegmen(s, b, "c1", "sebagian");
  assert.equal(KL.statusSegmen(s, "a", "c1"), "sebagian");
});

test("nilaiSegmen: closes the row and highlights the next unrated one, wrapping", () => {
  const s = ses(), b = kasus().bagian[0];
  KL.bukaSegmen(s, b, "c2");
  assert.equal(KL.nilaiSegmen(s, b, "c2", "ingat"), "c3");
  assert.equal(s.aktif, "");
  assert.equal(s.sorot, "c3");
  assert.equal(KL.nilaiSegmen(s, b, "c3", "lupa"), "c1");
  assert.equal(KL.nilaiSegmen(s, b, "c1", "ingat"), "");
  assert.deepEqual(KL.belumDikerjakan(s, b), []);
});

test("belumDikerjakan: everything without a rating", () => {
  const s = ses(), b = kasus().bagian[0];
  KL.cekSegmen(s, "a", "c1");
  KL.nilaiSegmen(s, b, "c2", "lupa");
  assert.deepEqual(KL.belumDikerjakan(s, b), ["c1", "c3"]);
});

test("jam: real time and action costs add up per section and in total", () => {
  const s = ses(), c = kasus();
  KL.tambahWaktu(s, "a", 1500); KL.tambahWaktu(s, "a", 1600);
  KL.bukaSegmen(s, c.bagian[0], "c1");
  KL.bukaSegmen(s, c.bagian[1], "c1");
  assert.equal(KL.jamBagian(s, "a"), 3 + 15);
  assert.equal(KL.jamBagian(s, "p"), 60);
  assert.equal(KL.jamTotal(s), 78);
});

test("lanjutanBagian: one follow-up question is one segment", () => {
  const s = { ...ses(), lanjutan: [{ bagianId: "a", poinId: "p1", q: "Dosis?", a: "500 mg" }] };
  const b = KL.lanjutanBagian(s);
  assert.deepEqual(b, { id: "lanjutan", jenis: "lanjutan", komponen: [{ id: "l0", label: "Dosis?", isi: "500 mg", poin: [] }] });
  KL.bukaSegmen(s, b, "l0");
  assert.equal(KL.jamTotal(s), 30);
});

test("restoreSesi: keeps segment progress and clock, drops unknown ids and old text", () => {
  const raw = { id: "u", caseId: "k01", bagianIds: ["a"], idx: 0, aktif: "c2", sorot: "zz", lipat: true,
    jawab: { a: { c1: "x", zz: "y" }, p: "teks lama" }, kategori: { a: { c1: "RPK" } }, cek: { a: ["c1", "zz"] },
    waktu: { a: { nyata: 2000, aksi: 15 }, zz: { nyata: 1 } },
    lanjutan: [{ bagianId: "a", poinId: "p1", q: "Q", a: "A" }] };
  raw.cek.lanjutan = ["l0", "l9"]; raw.nilai = { lanjutan: { l0: "lupa" } };
  const s = KL.restoreSesi(JSON.stringify(raw), [kasus()]);
  assert.equal(s.aktif, "c2");
  assert.equal(s.sorot, "");
  assert.equal(s.lipat, true);
  assert.deepEqual(s.jawab, { a: { c1: "x" } });
  assert.deepEqual(s.kategori, { a: { c1: "RPK" } });
  assert.deepEqual(s.cek, { a: ["c1"], lanjutan: ["l0"] });
  assert.deepEqual(s.nilai.lanjutan, { l0: "lupa" });
  assert.deepEqual(s.waktu, { a: { nyata: 2000, aksi: 15 } });
});

test("ringkasVignette: sex and age only, never the complaint", () => {
  assert.equal(KL.ringkasVignette("Pasien perempuan 55 tahun datang dengan keluhan lemas."), "Perempuan, 55 th");
  assert.equal(KL.ringkasVignette("Laki-laki 47 tahun, pegawai swasta"), "Laki-laki, 47 th");
  assert.equal(KL.ringkasVignette("Seorang anak laki-laki usia 8 bulan dibawa ibunya"), "Anak laki-laki, 8 bln");
  assert.equal(KL.ringkasVignette("Pasien Ny. P, 54 tahun, datang"), "Ny. P, 54 th");
  assert.equal(KL.ringkasVignette("An. T, 1,5 tahun, dibawa ibunya"), "An. T, 1,5 th");
  assert.equal(KL.ringkasVignette("Seorang pasien datang"), "Pasien");
});

test("cekKomponen: waktuMenit must be a positive number", () => {
  const b = { isi: "- 1", poin: [], komponen: [{ id: "c1", label: "A", isi: "- 1", poin: [], waktuMenit: 0 }] };
  assert.match(KL.cekKomponen(b).errors.join(), /waktuMenit/);
});

test("bagianUjian: only the chosen kinds, in case order", () => {
  assert.deepEqual(KL.bagianUjian(kasus(), false, ["pp"]).map((b) => b.id), ["p"]);
  assert.deepEqual(KL.bagianUjian(kasus(), false, null).map((b) => b.id), ["a", "p"]);
  assert.deepEqual(KL.bagianUjian(kasus(), false, []).map((b) => b.id), []);
});

test("antreanStase: grouped by stase, shuffled inside each, every case once", () => {
  const cs = [{ id: "a", stase: "IPD" }, { id: "b", stase: "Bedah" }, { id: "c", stase: "IPD" }, { id: "d", stase: "Bedah" }];
  const q = KL.antreanStase(cs, () => 0.99);
  assert.deepEqual(q.slice().sort(), ["a", "b", "c", "d"]);
  assert.deepEqual(q.map((id) => cs.find((c) => c.id === id).stase), ["Bedah", "Bedah", "IPD", "IPD"]);
});

test("ambilAntrean: next queued case still in the pool; refills when used up", () => {
  const cs = [{ id: "a", stase: "S" }, { id: "b", stase: "S" }];
  let r = KL.ambilAntrean(["b", "x", "a"], cs, () => 0);
  assert.equal(r.id, "b");
  assert.deepEqual(r.sisa, ["x", "a"]);
  r = KL.ambilAntrean(["x"], cs, () => 0);
  assert.ok(["a", "b"].includes(r.id));
  assert.equal(r.sisa.length, 1);
  assert.equal(KL.ambilAntrean([], [], () => 0).id, null);
});

test("normState: keeps the chosen section kinds and the per-stase shuffle", () => {
  const s = KL.normState({ v: 1, set: { simJenis: ["pp", "pf", 3], simAcak: true } });
  assert.deepEqual(s.set.simJenis, ["pp", "pf"]);
  assert.equal(s.set.simAcak, true);
  assert.equal(KL.normState({ v: 1 }).set.simJenis, null);
});

test("segmen yang isinya hanya mengulang label ditolak, kecuali punya temuan", () => {
  const KL = createRequire(import.meta.url)("../js/core.js");
  const b = (k) => ({ id: "anamnesis", jenis: "anamnesis", isi: [k.isi, k.temuan].filter(Boolean).join("\n"), poin: [], komponen: [{ id: "c1", poin: [], ...k }] });
  assert.match(KL.cekKomponen(b({ label: "Pola makan dan aktivitas", isi: "- Pola makan dan aktivitas" })).errors.join(), /mengulang label/);
  assert.deepEqual(KL.cekKomponen(b({ label: "Keadaan umum dan tanda vital", isi: "- KU, TTV", temuan: "- TD 120/80" })).errors, []);
  assert.deepEqual(KL.cekKomponen(b({ label: "Derajat fungsional", isi: "- Derajat fungsional: 1" })).errors, []);
});

test("pemeriksaan darah satu segmen dengan label netral", () => {
  const KL = createRequire(import.meta.url)("../js/core.js");
  const k = (id, label, isi) => ({ id, label, isi, poin: [] });
  const b = { id: "pp", jenis: "pp", isi: "- DPL\n- Kolesterol total", poin: [], komponen: [k("c1", "Hematologi", "- DPL"), k("c2", "Profil lipid", "- Kolesterol total")] };
  assert.deepEqual(KL.darahTerpecah(b), ["Hematologi", "Profil lipid"]);
  assert.deepEqual(KL.darahTerpecah({ ...b, komponen: [b.komponen[0]] }), []);
  assert.deepEqual(KL.namaTesDarah(b), ["Hematologi", "Profil lipid"]);
  assert.deepEqual(KL.namaTesDarah({ ...b, komponen: [k("c1", "Pemeriksaan darah", "- DPL")] }), []);
});
