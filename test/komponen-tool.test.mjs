import test from "node:test";
import assert from "node:assert/strict";
import { susunKomponen } from "../tools/komponen.mjs";

const bag = () => [{ id: "a", catatan: "Satu janggal. Umum.", isi: "**J**\n- Satu\n  - Anak\n\n- Dua", poin: [{ id: "p1", t: "x" }] }];
test("susunKomponen: slices answer lines by range and attaches points and notes", () => {
  const b = bag();
  susunKomponen(b, "#a\nGejala | 0-2 | p1\n! Satu janggal.\nRiwayat | 4 |");
  assert.deepEqual(b[0].komponen, [
    { id: "c1", label: "Gejala", isi: "**J**\n- Satu\n  - Anak", poin: ["p1"], catatan: "Satu janggal." },
    { id: "c2", label: "Riwayat", isi: "- Dua", poin: [] },
  ]);
});
test("susunKomponen: refuses a split that loses text or names an unknown section", () => {
  assert.throws(() => susunKomponen(bag(), "#a\nGejala | 0-2 | p1"), /tidak sama dengan jawaban/);
  assert.throws(() => susunKomponen(bag(), "#zz\nX | 0 |"), /bagian tidak ditemukan/);
});
test("susunKomponen: ranges joined with + merge non-adjacent lines", () => {
  const b = bag();
  susunKomponen(b, "#a\nGejala | 0+4 | p1\nRiwayat | 1-2 |");
  assert.equal(b[0].komponen[0].isi, "**J**\n- Dua");
});
test("susunKomponen: a 4th column holds patient findings, >> lines hold section findings", () => {
  const b = [{ id: "pp", jenis: "pp", isi: "**Hasil**\n- TG 250\n- DBN\n\n**Diminta**\n- Profil lipid", poin: [{ id: "p1", t: "x" }] }];
  susunKomponen(b, "#pp\nProfil lipid | 5 | p1 | 1\n>> 2");
  assert.deepEqual(b[0].komponen, [{ id: "c1", label: "Profil lipid", isi: "- Profil lipid", poin: ["p1"], temuan: "- TG 250" }]);
  assert.equal(b[0].temuanBagian, "- DBN");
});
test("susunKomponen: refuses a forbidden label", () => {
  const b = [{ id: "pp", jenis: "pp", isi: "- TG 250", poin: [] }];
  assert.throws(() => susunKomponen(b, "#pp\nHasil | 0 |"), /label terlarang/);
});
