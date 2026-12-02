import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateCases, versionErrors, gabungTambahan, BAKU } from "../tools/validate.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "kompre-"));
fs.mkdirSync(path.join(root, "img/k01"), { recursive: true });
fs.writeFileSync(path.join(root, "img/k01/p001.jpg"), "x");

function kasusValid(id = "k01") {
  return {
    id, noSumber: "1", judul: "Keluhan lemas", stase: "IPD", topik: ["umum"],
    hal: [1, 2], vignette: "Pasien datang.", pertanyaanSumber: [], catatan: "",
    bagian: BAKU.map((j) => ({
      id: j, jenis: j, tanya: "?", isi: "isi", catatan: "", gambar: [],
      poin: [1, 2, 3, 4, 5].map((n) => ({ id: "p" + n, t: "poin " + n })),
    })),
  };
}
const run = (cases, extra = {}) =>
  validateCases(cases, { root, files: ["k01"], namaTerlarang: ["Nama Karangan"], ...extra });

test("kasus valid: tanpa error dan peringatan", () => {
  assert.deepEqual(run([kasusValid()]), { errors: [], warnings: [] });
});

const gbr = (src, asal) => ({ src, asal, ket: "k" });
const rusak = {
  "id kasus ganda": (c, all) => all.push(kasusValid()),
  "noSumber bukan string/null": (c) => { c.noSumber = 1; },
  "vignette kosong": (c) => { c.vignette = ""; },
  "jenis bagian tak dikenal": (c) => { c.bagian.push({ ...c.bagian[0], id: "x", jenis: "aneh" }); },
  "bagian baku hilang": (c) => { c.bagian.pop(); },
  "id bagian ganda": (c) => { c.bagian.push({ ...c.bagian[0], jenis: "lain" }); },
  "tambahan belum ditinjau di data publik": (c) => { Object.assign(c.bagian[0], { tambahan: true, ditinjau: false, catatan: "cek" }); },
  "tambahan tanpa catatan": (c) => { Object.assign(c.bagian[0], { tambahan: true, ditinjau: true }); },
  "sumberHal bukan daftar halaman": (c) => { c.bagian[0].sumberHal = ["27"]; },
  "sumberHal kosong": (c) => { c.bagian[0].sumberHal = []; },
  "id poin ganda": (c) => { c.bagian[0].poin[1].id = "p1"; },
  "jenis poin tak dikenal": (c) => { c.bagian[0].poin[0].jenis = "aneh"; },
  "poin dosis tanpa q": (c) => { c.bagian[0].poin[0].jenis = "dosis"; },
  "lebih dari 15 poin": (c) => { c.bagian[0].poin = Array.from({ length: 16 }, (_, i) => ({ id: "p" + i, t: "t" })); },
  "tanpa poin": (c) => { c.bagian[0].poin = []; },
  "asal gambar tak dikenal": (c) => { c.bagian[0].gambar = [gbr("img/k01/p001.jpg", "lain")]; },
  "gambar di luar img/": (c) => { c.bagian[0].gambar = [gbr("img-private/k01/p001.jpg", "eksternal")]; },
  "gambar eksternal tidak ada": (c) => { c.bagian[0].gambar = [gbr("img/k01/p999.jpg", "eksternal")]; },
  "gambar senior tidak ada": (c) => { c.bagian[0].gambar = [gbr("img/k01/p999.jpg", "senior")]; },
  "nama terlarang": (c) => { c.bagian[0].isi = "oleh nama karangan"; },
  "tanyaSimulasi kosong": (c) => { c.bagian[0].tanyaSimulasi = " "; },
  "tanyaSimulasi sama dengan tanya": (c) => { c.bagian[0].tanyaSimulasi = c.bagian[0].tanya; },
  "vignetteSimulasi bukan teks": (c) => { c.vignetteSimulasi = 5; },
  "nama terlarang di tanyaSimulasi": (c) => { c.bagian[0].tanyaSimulasi = "oleh nama karangan?"; },
};
test("tanyaSimulasi dan vignetteSimulasi yang benar lolos", () => {
  const c = kasusValid(); c.vignetteSimulasi = "versi netral"; c.bagian[0].tanyaSimulasi = "pertanyaan netral?";
  assert.deepEqual(run([c]).errors, []);
});
for (const [nama, rusakkan] of Object.entries(rusak)) {
  test("error: " + nama, () => {
    const c = kasusValid(), all = [c];
    rusakkan(c, all);
    const { errors } = run(all);
    assert.equal(errors.length, 1, errors.join("\n"));
  });
}

test("error: id terdaftar tanpa data", () => {
  assert.equal(run([kasusValid()], { files: ["k01", "k02"] }).errors.length, 1);
});
test("error: data tidak terdaftar", () => {
  assert.equal(run([kasusValid()], { files: [] }).errors.length, 1);
});
test("peringatan: bagian sumber dengan poin sedikit, kecuali skdi dan tambahan", () => {
  const c = kasusValid();
  for (const b of c.bagian) b.poin = [{ id: "p1", t: "t" }];
  Object.assign(c.bagian[0], { tambahan: true, ditinjau: true, catatan: "cek" });
  const { errors, warnings } = run([c]);
  assert.equal(errors.length, 0);
  assert.equal(warnings.length, BAKU.length - 2);
});
test("versi: tanpa index.html dilewati, beda versi jadi error", () => {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "kompre-v-"));
  assert.deepEqual(versionErrors(r), []);
  fs.writeFileSync(path.join(r, "version.json"), '{"version":"2026-12-02-1"}');
  fs.writeFileSync(path.join(r, "index.html"), "const APP_VERSION = '2026-12-02-1'; <script src=\"js/core.js?v=2026-12-02-1\">");
  assert.deepEqual(versionErrors(r), []);
  fs.writeFileSync(path.join(r, "version.json"), '{"version":"2026-12-02-2"}');
  assert.ok(versionErrors(r).length > 0);
});

// unreviewed sections live in data-private/tambahan/<id>.json
function pisah() {
  const c = kasusValid();
  const b = c.bagian.pop();
  c.bagianPrivat = [b.jenis];
  const p = { id: "k01", bagian: [{ ...b, tambahan: true, ditinjau: false, catatan: "cek", setelah: c.bagian.at(-1).id }] };
  return { c, p };
}
test("privat: lengkap tanpa error", () => {
  const { c, p } = pisah();
  assert.deepEqual(run([c], { privat: { k01: p } }).errors, []);
});
test("privat: tanpa folder data-private hanya peringatan", () => {
  const { c } = pisah();
  const r = run([c], { privat: null });
  assert.equal(r.errors.length, 0);
  assert.equal(r.warnings.length, 1);
});
const rusakPrivat = {
  "file privat hilang": (c, p) => ({}),
  "bagianPrivat tidak cocok": (c, p) => { c.bagianPrivat.push("lain"); },
  "sudah ditinjau tapi masih privat": (c, p) => { p.bagian[0].ditinjau = true; },
  "setelah menunjuk id tak dikenal": (c, p) => { p.bagian[0].setelah = "tidak-ada"; },
  "bagian privat tanpa tambahan": (c, p) => { delete p.bagian[0].tambahan; },
  "id privat bentrok dengan publik": (c, p) => { p.bagian[0].id = c.bagian[0].id; },
  "nama terlarang di bagian privat": (c, p) => { p.bagian[0].isi = "Nama Karangan"; },
};
for (const [nama, rusakkan] of Object.entries(rusakPrivat)) {
  test("privat error: " + nama, () => {
    const { c, p } = pisah();
    const ganti = rusakkan(c, p);
    const { errors } = run([c], { privat: ganti || { k01: p } });
    assert.equal(errors.length, 1, errors.join("\n"));
  });
}
test("gabung: bagian privat disisipkan setelah id yang ditunjuk", () => {
  const c = { id: "k01", bagian: [{ id: "a" }, { id: "b" }] };
  const p = { bagian: [{ id: "x", setelah: null }, { id: "y", setelah: "a" }, { id: "z", setelah: "y" }] };
  assert.deepEqual(gabungTambahan(c, p).bagian.map((b) => b.id), ["x", "a", "y", "z", "b"]);
  assert.equal(c.bagian.length, 2);
});

const komp = (b) => { b.komponen = [{ id: "c1", label: "Satu", isi: b.isi, poin: b.poin.map((p) => p.id) }]; };
test("komponen: kasus dengan komponen lengkap lolos; tanpa komponen hanya diperingatkan", () => {
  const c = kasusValid(); c.bagian.forEach(komp);
  assert.deepEqual(run([c]), { errors: [], warnings: [] });
  const lama = kasusValid();
  assert.deepEqual(run([lama]).warnings, []); // no components anywhere in the data: nothing to report
  const dua = [c, { ...kasusValid("k02") }];
  assert.match(validateCases(dua, { root, files: ["k01", "k02"], namaTerlarang: [], privat: null }).warnings.join(), /1 kasus belum punya komponen/);
});
test("komponen: wajib di semua bagian berisi bila kasus sudah memakainya", () => {
  const c = kasusValid(); c.bagian.forEach(komp); delete c.bagian[2].komponen;
  assert.match(run([c]).errors.join(), /pp: bagian berisi jawaban belum punya komponen/);
});
test("komponen: isi yang tidak sama dengan jawaban ditolak", () => {
  const c = kasusValid(); c.bagian.forEach(komp); c.bagian[0].komponen[0].isi = "isi lain";
  assert.match(run([c]).errors.join(), /anamnesis: gabungan isi komponen, temuan, dan temuanBagian tidak sama/);
});
