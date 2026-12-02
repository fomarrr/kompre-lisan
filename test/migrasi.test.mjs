import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");

const kasus = [{ id: "k05", stase: "S", judul: "J", bagian: [
  { id: "a", jenis: "anamnesis", isi: "- 1", poin: [{ id: "p1", t: "x", q: "Q?" }], komponen: [{ id: "c1", label: "L", isi: "- 1", poin: ["p1"] }] },
] }];

const lama = () => ({ ...KL.emptyState(),
  belajar: { k05: { t: 1, buka: { a: true, "a/c1": true, "a/c9": true, zz: true }, lihat: { "a/c1": 1, "a/c9": 1, "zz/c1": 1 } }, k99: { t: 1, lihat: { "a/c1": 1 } } },
  srs: { "k05/a/p1": { due: 1, t: 1 }, "k05/a/k-c1": { due: 1, t: 1 }, "k05/a/k-c9": { due: 1, t: 1 }, "k05/zz/p1": { due: 1, t: 1 } },
  riwayat: [{ id: "u1", t: 5, caseId: "k05", skor: { sumber: { persen: 40 }, lemah: [{ bagianId: "a", kompId: "c1" }, { bagianId: "a", kompId: "c9" }] },
    nilai: { a: { c1: "lupa", c9: "ingat" }, zz: { c1: "ingat" }, lanjutan: { l0: "lupa" } } }],
});

test("bersihkanProgres: drops opened, rated and card ids no longer in the data, keeps scores", () => {
  const s = lama();
  const n = KL.bersihkanProgres(s, kasus);
  assert.ok(n > 0);
  assert.deepEqual(s.belajar.k05.buka, { a: true, "a/c1": true });
  assert.deepEqual(s.belajar.k05.lihat, { "a/c1": 1 });
  assert.equal(s.belajar.k99, undefined);
  assert.deepEqual(Object.keys(s.srs).sort(), ["k05/a/k-c1", "k05/a/p1"]);
  assert.deepEqual(s.riwayat[0].nilai, { a: { c1: "lupa" }, lanjutan: { l0: "lupa" } });
  assert.deepEqual(s.riwayat[0].skor.lemah, [{ bagianId: "a", kompId: "c1" }]);
  assert.equal(s.riwayat[0].skor.sumber.persen, 40);
  assert.equal(KL.bersihkanProgres(s, kasus), 0);
});

test("bersihkanProgres: an exam of a case no longer in the data keeps its score entry", () => {
  const s = lama(); s.riwayat[0].caseId = "k77";
  KL.bersihkanProgres(s, kasus);
  assert.equal(s.riwayat.length, 1);
  assert.equal(s.riwayat[0].skor.sumber.persen, 40);
});

test("migrasi sekali jalan: k01/k02 segment progress reset once, flag survives normState and merge", () => {
  const s = KL.emptyState();
  s.belajar = { k01: { t: 1, buka: { anamnesis: true, "anamnesis/c1": true }, lihat: { "anamnesis/c1": 1 } } };
  s.srs = { "k01/anamnesis/k-c1": { due: 1, t: 1 }, "k01/anamnesis/p1": { due: 1, t: 1 } };
  s.riwayat = [{ id: "u", t: 1, caseId: "k02", skor: { sumber: { persen: 50 }, lemah: [{ bagianId: "pp", kompId: "c1" }] }, nilai: { pp: { c1: "lupa" } } }];
  assert.equal(KL.jalankanMigrasi(s), true);
  assert.deepEqual(s.belajar.k01.buka, { anamnesis: true });
  assert.deepEqual(s.belajar.k01.lihat, {});
  assert.deepEqual(Object.keys(s.srs), ["k01/anamnesis/p1"]);
  assert.deepEqual(s.riwayat[0].nilai, {});
  assert.deepEqual(s.riwayat[0].skor.lemah, []);
  assert.equal(s.riwayat[0].skor.sumber.persen, 50);
  const t = KL.normState(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(t.migrasi, s.migrasi);
  assert.equal(KL.jalankanMigrasi(t), false);
  assert.deepEqual(KL.mergeState(t, KL.emptyState()).migrasi, s.migrasi);
});
