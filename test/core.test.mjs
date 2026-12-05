import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");
const { usableCases, review, queue, cardsFromCases, searchCases, bagianTampil, cardIdFor,
  pickCase, scoreSesi, pickLanjutan, restoreSesi, emptyState, normState, mergeState, createStore,
  encodeTransfer, decodeTransfer, createDictation } = KL;

const P = (id, q, jenis) => ({ id, t: "poin " + id, ...(q && { q }), ...(jenis && { jenis }) });
const kasus = () => ({
  id: "k01", stase: "IPD", judul: "J", vignette: "v", bagian: [
    { id: "a", jenis: "anamnesis", tanya: "Ta", isi: "Kata unikHuruf", poin: [P("p1", "q1"), P("p2", "q2", "dosis"), P("p3"), P("p4"), P("p5")] },
    { id: "t", jenis: "holistik", tambahan: true, ditinjau: false, tanya: "Tt", isi: "", poin: [P("p1", "qt"), P("p2")] },
  ],
});

// ---------- kartu & SRS ----------
test("usableCases melewati entri rusak", () => {
  const out = usableCases([null, { id: "k07", vignette: "v", bagian: [] }, { id: "x" }, { id: "k06", vignette: "v", bagian: [] }, { id: "k06", vignette: "w", bagian: [] }]);
  assert.deepEqual(out.map((c) => c.id), ["k06", "k07"]);
  assert.equal(out[0].vignette, "v");
});
test("jadwal bisa 1, 3, 8 hari", () => {
  let s = review(undefined, "bisa", 0); assert.equal(s.ivl, 1);
  s = review(s, "bisa", 0); assert.equal(s.ivl, 3);
  s = review(s, "bisa", 0); assert.equal(s.ivl, 8); assert.equal(s.due, 8 * 864e5);
});
test("lagi: 10 menit, ease turun, tidak di bawah 1.3", () => {
  let s = review(undefined, "lagi", 0); assert.equal(s.due, 600000); assert.equal(s.ivl, 0); assert.equal(s.ease, 2.3);
  for (let i = 0; i < 20; i++) s = review(s, "lagi", 0);
  assert.equal(s.ease, 1.3);
});
test("sulit pada kartu baru: ivl 1, ease 2.35", () => {
  const s = review(undefined, "sulit", 0); assert.equal(s.ivl, 1); assert.equal(s.ease, 2.35);
});
test("satu bagian dengan 2 poin ber-q dan 3 tanpa q menjadi 3 kartu", () => {
  const c = kasus(); c.bagian = [c.bagian[0]];
  const cards = cardsFromCases([c]);
  assert.deepEqual(cards.map((x) => x.id), ["k01/a/p1", "k01/a/p2", "k01/a/_"]);
  assert.deepEqual(cards[2].back.length, 3);
});
test("queue: kartu tambahan hanya bila diminta", () => {
  const cards = cardsFromCases([kasus()]);
  assert.ok(!queue(cards, {}, 0, { tambahan: false }).some((c) => c.tambahan));
  assert.ok(queue(cards, {}, 0, { tambahan: true }).some((c) => c.tambahan));
});
test("queue: jatah baru 20 dengan baruHariIni 19 memberi 1 kartu baru", () => {
  assert.equal(queue(cardsFromCases([kasus()]), {}, 0, { baruPerHari: 20, baruHariIni: 19 }).length, 1);
});
test("queue: jatuh tempo didahulukan, terlama dulu, dan filter jenis", () => {
  const cards = cardsFromCases([kasus()]);
  const srs = { "k01/a/p2": { due: 50, t: 1 }, "k01/a/p1": { due: 10, t: 1 }, "k01/a/_": { due: 999, t: 1 } };
  assert.deepEqual(queue(cards, srs, 100, { baruPerHari: 0 }).map((c) => c.id), ["k01/a/p1", "k01/a/p2"]);
  assert.deepEqual(queue(cards, srs, 100, { baruPerHari: 0, jenis: "dosis" }).map((c) => c.id), ["k01/a/p2"]);
});
test("searchCases: kata di isi, tidak peka huruf besar, dan filter stase", () => {
  assert.equal(searchCases([kasus()], "UNIKhuruf").length, 1);
  assert.equal(searchCases([kasus()], "unikhuruf", { stase: "Bedah" }).length, 0);
  assert.equal(searchCases([kasus()], "tidakada").length, 0);
});
test("bagianTampil membuang tambahan belum ditinjau bila dimatikan", () => {
  const c = kasus(); c.bagian.push({ id: "r", jenis: "skdi", tambahan: true, ditinjau: true, poin: [] });
  assert.deepEqual(bagianTampil(c, false).map((b) => b.id), ["a", "r"]);
  assert.deepEqual(bagianTampil(c, true).map((b) => b.id), ["a", "t", "r"]);
});
// ---------- ujian ----------
test("skor memisahkan sumber dan tambahan", () => {
  const s = scoreSesi(kasus(), { a: ["p1", "p2"], t: ["p1", "p2"] });
  assert.deepEqual(s.sumber, { kena: 2, total: 5, persen: 40 });
  assert.deepEqual(s.tambahan, { kena: 2, total: 2, persen: 100 });
  assert.deepEqual(s.terlewat, ["a/p3", "a/p4", "a/p5"]);
  assert.equal(scoreSesi({ id: "z", bagian: [] }, {}).sumber.persen, 0);
});
test("skor hanya menghitung bagian sesi", () => {
  assert.equal(scoreSesi(kasus(), { a: ["p1"] }, ["a"]).tambahan.total, 0);
});
test("pickLanjutan: dosis terlewat dulu, tanpa ulang, tidak melebihi jumlah", () => {
  const out = pickLanjutan(kasus(), { a: ["p2"] }, 10, () => 0.5);
  assert.equal(out.length, 3);
  assert.deepEqual(out.map((x) => x.poinId), ["p2", "p1", "p1"]);
  const out2 = pickLanjutan(kasus(), { a: [] }, 1, () => 0.5, ["a"]);
  assert.deepEqual(out2.map((x) => x.poinId), ["p2"]);
  assert.deepEqual(pickLanjutan({ id: "z", bagian: [{ id: "b", poin: [P("p1")] }] }, {}, 4, Math.random), []);
});
test("cardIdFor: poin tanpa q memakai _", () => {
  assert.equal(cardIdFor(kasus(), "a", "p3"), "k01/a/_");
  assert.equal(cardIdFor(kasus(), "a", "p1"), "k01/a/p1");
});
test("restoreSesi menolak data rusak dan membuang id poin hilang", () => {
  const cs = [kasus()];
  assert.equal(restoreSesi(null, cs), null);
  assert.equal(restoreSesi("{", cs), null);
  assert.equal(restoreSesi(JSON.stringify({ caseId: "k99", idx: 0 }), cs), null);
  assert.equal(restoreSesi(JSON.stringify({ caseId: "k01", idx: 9 }), cs), null);
  const s = restoreSesi(JSON.stringify({ caseId: "k01", idx: 1, bagianIds: ["a", "hilang"], centang: { a: ["p1", "p9"] } }), cs);
  assert.deepEqual(s.bagianIds, ["a"]);
  assert.deepEqual(s.centang.a, ["p1"]);
});
test("pickCase: kosong null, belum pernah dulu, lalu yang paling lama", () => {
  assert.equal(pickCase([], [], Math.random), null);
  const cs = [{ id: "a" }, { id: "b" }, { id: "c" }];
  assert.equal(pickCase(cs, [{ caseId: "a", t: 1 }, { caseId: "b", t: 2 }], () => 0).id, "c");
  assert.equal(pickCase(cs, [{ caseId: "a", t: 5 }, { caseId: "b", t: 2 }, { caseId: "c", t: 9 }], () => 0).id, "b");
});

// ---------- progres ----------
const isi = () => {
  const s = emptyState();
  s.srs["k01/a/p1"] = { due: 1, ivl: 1, ease: 2.5, n: 1, lapses: 0, t: 20 };
  s.riwayat = [{ id: "r1", t: 30, caseId: "k01" }];
  s.baru["2026-12-01"] = 3;
  return s;
};
test("normState tidak pernah melempar", () => {
  for (const x of [null, "x", 5, { v: 1, srs: 5 }, { v: 2 }, { v: 1, riwayat: [null, 1] }]) {
    const s = normState(x);
    assert.deepEqual(Object.keys(s.srs), []);
    assert.equal(s.set.baruPerHari, 20);
  }
});
test("createStore: setItem melempar → save false, load tetap nilai terakhir", () => {
  const st = createStore({ getItem: () => null, setItem: () => { throw new Error("penuh"); } }, "k");
  const s = isi();
  assert.equal(st.save(s), false);
  assert.equal(st.load(), s);
  assert.deepEqual(createStore({ getItem: () => "{rusak" }, "k").load(), emptyState());
  assert.deepEqual(createStore({ getItem: () => { throw new Error("blok"); } }, "k").load(), emptyState());
  assert.equal(createStore(null, "k").save(s), false);
});
test("mergeState komutatif dan idempoten", () => {
  const a = isi(), b = emptyState();
  b.srs["k01/a/p1"] = { due: 9, ivl: 3, ease: 2.5, n: 2, lapses: 0, t: 40 };
  b.srs["k02/x/_"] = { due: 9, ivl: 3, ease: 2.5, n: 2, lapses: 0, t: 40 };
  b.riwayat = [{ id: "r2", t: 50, caseId: "k02" }];
  b.baru["2026-12-01"] = 5;
  b.set.baruPerHari = 10; b.setT = 7;
  const m = mergeState(a, b);
  assert.deepEqual(m, mergeState(b, a));
  assert.deepEqual(mergeState(m, m), m);
  assert.equal(m.srs["k01/a/p1"].t, 40);
  assert.deepEqual(m.riwayat.map((e) => e.id), ["r2", "r1"]);
  assert.equal(m.baru["2026-12-01"], 5);
  assert.equal(m.set.baruPerHari, 10);
});
test("reset di satu sisi: kartu lama tidak hidup lagi", () => {
  const a = emptyState(); a.srs.x = { due: 1, t: 5 }; a.riwayat = [{ id: "r", t: 5, caseId: "k" }];
  const b = emptyState(); b.resetAt = 10; b.srs.y = { due: 1, t: 12 };
  const m = mergeState(a, b);
  assert.deepEqual(Object.keys(m.srs), ["y"]);
  assert.equal(m.riwayat.length, 0);
  assert.equal(m.resetAt, 10);
});
test("riwayat maksimal 100", () => {
  const a = emptyState();
  a.riwayat = Array.from({ length: 120 }, (_, i) => ({ id: "r" + i, t: i, caseId: "k" }));
  assert.equal(mergeState(a, emptyState()).riwayat.length, 100);
});
test("transfer bolak-balik dan format salah melempar", async () => {
  const s = mergeState(isi(), emptyState());
  const code = await encodeTransfer(s);
  assert.match(code, /^KL1\./);
  assert.deepEqual(await decodeTransfer(code), s);
  await assert.rejects(decodeTransfer("PT-abc"), /format/);
  await assert.rejects(decodeTransfer(code.slice(0, 20)), /format/);
});

// ---------- dikte ----------
test("dikte: tanpa dukungan null", () => assert.equal(createDictation({}, {}), null));
test("dikte: start melempar → onError, tidak melempar", () => {
  let err = "";
  class R { start() { throw new Error("x"); } }
  createDictation({ SpeechRecognition: R }, { onError: (m) => (err = m) }).start();
  assert.ok(err);
});
test("dikte: id-ID, not-allowed → onError, hasil → onText", () => {
  let inst, err = "", teks = "";
  class R { constructor() { inst = this; } start() {} }
  createDictation({ webkitSpeechRecognition: R }, { onError: (m) => (err = m), onText: (t) => (teks = t) }).start();
  assert.equal(inst.lang, "id-ID");
  inst.onerror({ error: "not-allowed" });
  assert.match(err, /Izin mikrofon/);
  inst.onresult({ resultIndex: 0, results: [[{ transcript: " halo " }]] });
  assert.equal(teks, "halo");
});

// ---------- kuota tulis sync pribadi ----------
const { syncPlan, syncTotal, bumpSync, utcDay } = KL;
test("syncPlan: jeda makin panjang seiring jumlah tulis hari ini", () => {
  assert.deepEqual(syncPlan(0, 25e3, "change"), { ok: true, wait: 0 });
  assert.deepEqual(syncPlan(10, 5e3, "change"), { ok: false, wait: 15e3 });
  assert.deepEqual(syncPlan(40, 60e3, "change"), { ok: false, wait: 60e3 });
  assert.deepEqual(syncPlan(70, 700e3, "change"), { ok: true, wait: 0 });
  assert.equal(syncPlan(85, 1e9, "change").ok, false);
  assert.equal(syncPlan(85, 1e9, "change").wait, Infinity);
});
test("syncPlan: tab disembunyikan dan tombol manual punya batas sendiri", () => {
  assert.equal(syncPlan(50, 30e3, "hide").ok, false);
  assert.equal(syncPlan(50, 60e3, "hide").ok, true);
  assert.equal(syncPlan(90, 1e9, "hide").ok, false);
  assert.equal(syncPlan(94, 0, "manual").ok, true);
  assert.equal(syncPlan(95, 1e9, "manual").ok, false);
});
test("syncTotal menjumlah semua perangkat hanya untuk hari itu (UTC)", () => {
  const s = emptyState();
  s.sync = { a: { d: "2026-12-03", n: 30, t: 1 }, b: { d: "2026-12-03", n: 12, t: 2 }, c: { d: "2026-12-02", n: 80, t: 3 } };
  assert.equal(syncTotal(s, "2026-12-03"), 42);
  assert.equal(utcDay(Date.UTC(2026, 11, 3, 23, 30)), "2026-12-03");
});
test("bumpSync menambah hitungan perangkat sendiri dan mulai dari nol di hari baru", () => {
  let s = bumpSync(emptyState(), "a", "2026-12-03", 10);
  s = bumpSync(s, "a", "2026-12-03", 20);
  assert.deepEqual(s.sync.a, { d: "2026-12-03", n: 2, t: 20 });
  s = bumpSync(s, "a", "2026-12-04", 30);
  assert.deepEqual(s.sync.a, { d: "2026-12-04", n: 1, t: 30 });
});
test("mergeState membawa hitungan sync per perangkat, tidak terhapus oleh reset", () => {
  const a = emptyState(); a.sync = { a: { d: "2026-12-03", n: 5, t: 50 } };
  const b = emptyState(); b.resetAt = 100; b.sync = { a: { d: "2026-12-03", n: 3, t: 40 }, b: { d: "2026-12-03", n: 7, t: 60 } };
  const m = mergeState(a, b);
  assert.deepEqual(m.sync, { a: { d: "2026-12-03", n: 5, t: 50 }, b: { d: "2026-12-03", n: 7, t: 60 } });
  assert.deepEqual(m, mergeState(b, a));
  assert.deepEqual(normState({ v: 1, sync: { x: { d: 5 }, y: { d: "2026-12-03", n: 1, t: 1 } } }).sync, { y: { d: "2026-12-03", n: 1, t: 1 } });
});

test("progresBerubah: write counters from sync are not progress", () => {
  const a = normState({ v: 1, srs: { c1: { due: 5, t: 1 } } });
  const b = KL.bumpSync(a, "dev1", 20000, 123);
  assert.equal(KL.progresBerubah(a, b), false);
  const c = { ...b, srs: { ...b.srs, c2: { due: 9, t: 2 } } };
  assert.equal(KL.progresBerubah(a, c), true);
});

test("hitungJatuhTempo: due cards per case, hidden AI additions left out", () => {
  const cards = [{ id: "k1/a/p1", caseId: "k1" }, { id: "k1/a/p2", caseId: "k1" }, { id: "k2/a/p1", caseId: "k2", tambahan: true }, { id: "k2/a/p2", caseId: "k2" }];
  const srs = { "k1/a/p1": { due: 5, t: 1 }, "k1/a/p2": { due: 50, t: 1 }, "k2/a/p1": { due: 1, t: 1 }, "k2/a/p2": { due: 2, t: 1 } };
  assert.deepEqual(KL.hitungJatuhTempo(cards, srs, 10, false), { k1: 1, k2: 1 });
  assert.deepEqual(KL.hitungJatuhTempo(cards, srs, 10, true), { k1: 1, k2: 2 });
});


test("patient completion tracker counts finished sessions and keeps the best score", () => {
  let m = KL.selesaiDariRiwayat([{ caseId: "k01", t: 5, skor: { persen: 60 } }, { caseId: "k01", t: 9, skor: { total: { persen: 80 } } }, { caseId: "k02", t: 3 }, {}]);
  assert.deepEqual(m, { k01: { n: 2, terbaik: 80, t: 9 }, k02: { n: 1, terbaik: 0, t: 3 } });
  m = KL.catatSelesaiPasien(m, "k01", 70, 12);
  assert.deepEqual(m.k01, { n: 3, terbaik: 80, t: 12 });
  m = KL.catatSelesaiPasien(m, "k03", 55, 20);
  assert.deepEqual(m.k03, { n: 1, terbaik: 55, t: 20 });
  assert.deepEqual(KL.normSelesaiPasien({ a: { n: 0 }, b: "x", c: { n: 2, terbaik: "x" } }), { c: { n: 2, terbaik: 0, t: 0 } });
  assert.deepEqual(KL.normSelesaiPasien(null), {});
});
