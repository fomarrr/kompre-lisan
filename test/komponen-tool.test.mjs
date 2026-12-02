import test from "node:test";
import assert from "node:assert/strict";
import { susunKomponen } from "../tools/komponen.mjs";

const bag = () => [{ id: "a", catatan: "Satu janggal. Umum.", isi: "**J**\n- Satu\n  - Anak\n\n- Dua", poin: [{ id: "p1", t: "x" }] }];
test("susunKomponen: slices answer lines by range and attaches points and notes", () => {
  const b = bag();
  susunKomponen(b, "#a\nGejala | 0-2 | p1\n! Satu janggal.\nLain | 4 |");
  assert.deepEqual(b[0].komponen, [
    { id: "c1", label: "Gejala", isi: "**J**\n- Satu\n  - Anak", poin: ["p1"], catatan: "Satu janggal." },
    { id: "c2", label: "Lain", isi: "- Dua", poin: [] },
  ]);
});
test("susunKomponen: refuses a split that loses text or names an unknown section", () => {
  assert.throws(() => susunKomponen(bag(), "#a\nGejala | 0-2 | p1"), /tidak sama dengan jawaban/);
  assert.throws(() => susunKomponen(bag(), "#zz\nX | 0 |"), /bagian tidak ditemukan/);
});
test("susunKomponen: ranges joined with + merge non-adjacent lines", () => {
  const b = bag();
  susunKomponen(b, "#a\nGejala | 0+4 | p1\nLain | 1-2 |");
  assert.equal(b[0].komponen[0].isi, "**J**\n- Dua");
});
