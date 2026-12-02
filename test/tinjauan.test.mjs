import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { terapkan } from "../tools/terapkan-tinjauan.mjs";
import { muatKasus, keJs } from "../tools/kasus.mjs";

function repo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "kl-tinjau-"));
  fs.mkdirSync(path.join(root, "data/cases"), { recursive: true });
  fs.mkdirSync(path.join(root, "data-private/tambahan"), { recursive: true });
  const bag = (id, extra = {}) => ({ id, jenis: id, tanya: "?", isi: "x", poin: [{ id: "p1", t: "t" }], gambar: [], catatan: "", ...extra });
  const kasus = { id: "k01", noSumber: "1", judul: "J", stase: "S", topik: [], hal: [1, 2], vignette: "v", pertanyaanSumber: [], catatan: "",
    bagianPrivat: ["holistik", "skdi"], bagian: [bag("anamnesis"), bag("pf")] };
  fs.writeFileSync(path.join(root, "data/cases/k01.js"), keJs(kasus));
  fs.writeFileSync(path.join(root, "data/cases/index.js"), 'window.CASE_FILES = ["k01"];\n');
  const t = { tambahan: true, ditinjau: false, catatan: "Tambahan, perlu diverifikasi." };
  fs.writeFileSync(path.join(root, "data-private/tambahan/k01.json"), JSON.stringify({ id: "k01", bagian: [bag("holistik", { ...t, setelah: "anamnesis" }), bag("skdi", { ...t, setelah: "holistik" })] }));
  return root;
}
const tj = (items) => ({ v: 1, dibuat: "x", items });

test("bagian disetujui pindah ke data publik dengan ditinjau:true di posisinya", () => {
  const root = repo();
  const r = terapkan(root, tj([{ caseId: "k01", bagianId: "holistik", status: "setuju", catatan: "" }]));
  assert.deepEqual(r.dipindah, ["k01/holistik"]);
  const k = muatKasus(root).cases[0];
  assert.deepEqual(k.bagian.map((b) => b.id), ["anamnesis", "holistik", "pf"]);
  assert.equal(k.bagian[1].ditinjau, true);
  assert.equal("setelah" in k.bagian[1], false);
  assert.deepEqual(k.bagianPrivat, ["skdi"]);
  const p = JSON.parse(fs.readFileSync(path.join(root, "data-private/tambahan/k01.json"), "utf8"));
  assert.deepEqual(p.bagian.map((b) => [b.id, b.setelah]), [["skdi", "holistik"]]);
});
test("semua disetujui: file privat dihapus dan bagianPrivat hilang", () => {
  const root = repo();
  terapkan(root, tj([{ caseId: "k01", bagianId: "holistik", status: "setuju" }, { caseId: "k01", bagianId: "skdi", status: "setuju" }]));
  const k = muatKasus(root).cases[0];
  assert.deepEqual(k.bagian.map((b) => b.id), ["anamnesis", "holistik", "skdi", "pf"]);
  assert.equal(k.bagianPrivat, undefined);
  assert.equal(fs.existsSync(path.join(root, "data-private/tambahan/k01.json")), false);
});
test("yang disetujui setelah bagian yang belum: urutan dan setelah tetap benar", () => {
  const root = repo();
  terapkan(root, tj([{ caseId: "k01", bagianId: "skdi", status: "setuju" }]));
  const k = muatKasus(root).cases[0];
  assert.deepEqual(k.bagian.map((b) => b.id), ["anamnesis", "skdi", "pf"]);
  const p = JSON.parse(fs.readFileSync(path.join(root, "data-private/tambahan/k01.json"), "utf8"));
  assert.deepEqual(p.bagian.map((b) => [b.id, b.setelah]), [["holistik", "anamnesis"]]);
});
test("ubah dan id tak dikenal tidak mengubah file", () => {
  const root = repo();
  const before = fs.readFileSync(path.join(root, "data/cases/k01.js"), "utf8");
  const r = terapkan(root, tj([{ caseId: "k01", bagianId: "holistik", status: "ubah", catatan: "cek" }, { caseId: "k09", bagianId: "x", status: "setuju" }]));
  assert.deepEqual(r.diubah, [{ key: "k01/holistik", catatan: "cek" }]);
  assert.deepEqual(r.dilewati, ["k09/x"]);
  assert.equal(fs.readFileSync(path.join(root, "data/cases/k01.js"), "utf8"), before);
});
test("format salah melempar", () => assert.throws(() => terapkan(repo(), { items: [] }), /tidak dikenali/));
