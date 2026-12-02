import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");

const pp = () => ({
  id: "pp", jenis: "pp", poin: [{ id: "p1", t: "x" }],
  isi: "**Hasil**\n- TG 250\n- GDP 125\n- Lain-lain DBN\n\n**Yang diminta**\n- Profil lipid: TG\n- Gula darah: GDP",
  komponen: [
    { id: "c1", label: "Profil lipid", isi: "- Profil lipid: TG", temuan: "- TG 250", poin: ["p1"] },
    { id: "c2", label: "Gula darah", isi: "- Gula darah: GDP", temuan: "- GDP 125", poin: [] },
  ],
  temuanBagian: "- Lain-lain DBN",
});

test("cekKomponen: components + findings + section findings must cover the answer", () => {
  assert.deepEqual(KL.cekKomponen(pp()).errors, []);
  const b = pp(); delete b.temuanBagian;
  assert.match(KL.cekKomponen(b).errors.join(), /gabungan isi/);
  const d = pp(); d.komponen[1].temuan = "- TG 250";
  assert.match(KL.cekKomponen(d).errors.join(), /gabungan isi/);
});

test("cekKomponen: heading-only lines may be left out, but not used twice", () => {
  const b = pp(); b.komponen[0].isi = "**Yang diminta**\n- Profil lipid: TG";
  assert.deepEqual(KL.cekKomponen(b).errors, []);
  b.komponen[1].isi = "**Yang diminta**\n- Gula darah: GDP";
  assert.match(KL.cekKomponen(b).errors.join(), /gabungan isi/);
});

test("cekKomponen: findings must be text when present", () => {
  const b = pp(); b.komponen[0].temuan = "  ";
  assert.match(KL.cekKomponen(b).errors.join(), /temuan/);
  const c = pp(); c.temuanBagian = 5;
  assert.match(KL.cekKomponen(c).errors.join(), /temuanBagian/);
});

test("cekKomponen: a segment may have no key text when it carries findings (the label is the key)", () => {
  const b = pp(); b.isi += "\n- JVP 5+2"; b.komponen.push({ id: "c3", label: "JVP", isi: "", temuan: "- JVP 5+2", poin: [] });
  assert.deepEqual(KL.cekKomponen(b).errors, []);
  delete b.komponen[2].temuan; b.temuanBagian += "\n- JVP 5+2";
  assert.match(KL.cekKomponen(b).errors.join(), /isi komponen kosong/);
  const c = { id: "k", stase: "S", judul: "J", bagian: [{ ...pp(), komponen: [...pp().komponen, { id: "c3", label: "JVP", isi: "", temuan: "- x", poin: [] }] }] };
  assert.equal(KL.cardsFromCases([c]).filter((x) => x.tipe === "komponen").length, 2);
});

test("labelTerlarang: generic, meta and section-name labels are rejected", () => {
  for (const l of ["Hasil", "hasil: keluhan utama", "Hasil pemeriksaan", "Lainnya", "Tambahan", "Catatan", "Catatan tulisan tangan",
    "Umum", "Lain-lain", "Data", "Slide 3", "Temuan lain", "Diagnosis 1", "Kondisi 2", "Pemeriksaan penunjang", "Penunjang", "Tatalaksana", "Anamnesis"])
    assert.ok(KL.labelTerlarang(l, "pp") || KL.labelTerlarang(l, "anamnesis"), l);
  assert.equal(KL.labelTerlarang("Pemeriksaan penunjang", "pp"), true);
  for (const l of ["Profil lipid", "Gejala klasik", "Komplikasi mikrovaskular", "Lini pertama", "Edukasi minum obat", "Data diri pasien", "Riwayat penyakit lain"])
    assert.equal(KL.labelTerlarang(l, "edukasi"), false, l);
  const b = pp(); b.komponen[0].label = "Hasil";
  assert.match(KL.cekKomponen(b).errors.join(), /label/);
});
