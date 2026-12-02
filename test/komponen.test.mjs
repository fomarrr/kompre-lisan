import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");

const B = () => ({ id: "a", jenis: "anamnesis", tanya: "Anamnesis?", catatan: "Satu janggal. Dua janggal. Umum.",
  isi: "**Judul**\n- Satu\n  - Anak satu\n\n1. Dua  spasi\n| T | isi |",
  poin: [{ id: "p1", t: "Satu", q: "Q1?", jenis: "kriteria" }, { id: "p2", t: "Dua" }, { id: "p3", t: "Tiga" }],
  komponen: [
    { id: "c1", label: "A", isi: "**Judul**\n- Satu\n  - Anak satu", poin: ["p1"], catatan: "Satu janggal." },
    { id: "c2", label: "B", isi: "1. Dua  spasi", poin: ["p2"], catatan: "Dua janggal." },
    { id: "c3", label: "C", isi: "| T | isi |", poin: ["p3"] },
  ] });
const K = () => ({ id: "k01", judul: "Judul kasus", stase: "IPD", vignette: "v", bagian: [B(), { id: "z", jenis: "lain", tanya: "Z?", isi: "x", poin: [{ id: "p1", t: "x" }, { id: "p2", t: "y" }] }] });

test("cekKomponen: valid split ignores bullets, blank lines and spacing", () => {
  assert.deepEqual(KL.cekKomponen(B()), { errors: [], warnings: [] });
});

test("cekKomponen: missing or doubled text, bad refs and bad catatan are errors", () => {
  const kurang = B(); kurang.komponen.pop();
  assert.match(KL.cekKomponen(kurang).errors.join(), /tidak sama dengan jawaban/);
  const dobel = B(); dobel.komponen.push({ ...dobel.komponen[2], id: "c4" });
  assert.match(KL.cekKomponen(dobel).errors.join(), /tidak sama dengan jawaban/);
  const ubah = B(); ubah.komponen[1].isi = "Dua spasi lain";
  assert.match(KL.cekKomponen(ubah).errors.join(), /tidak sama dengan jawaban/);
  const bad = B(); bad.komponen[0].poin = ["p9"]; bad.komponen[1].id = "c1"; bad.komponen[2].label = " "; bad.komponen[2].catatan = "tidak ada";
  const e = KL.cekKomponen(bad).errors.join("\n");
  for (const re of [/poin tak dikenal: p9/, /id komponen ganda: c1/, /label kosong/, /catatan komponen/]) assert.match(e, re);
});

test("cekKomponen: a point linked to no component is a warning", () => {
  const b = B(); b.komponen[2].poin = [];
  assert.match(KL.cekKomponen(b).warnings.join(), /p3/);
});

test("sisaCatatan: removes the parts already attached to components", () => {
  assert.equal(KL.sisaCatatan(B()), "Umum.");
  assert.equal(KL.sisaCatatan({ catatan: "Tetap." }), "Tetap.");
});

test("dedent: removes the shared indent only", () => {
  assert.equal(KL.dedent("  - a\n    - b"), "- a\n  - b");
  assert.equal(KL.dedent("- a\n  - b"), "- a\n  - b");
});

test("scoreSesi: Ingat 1, Sebagian 0.5, Lupa and unrated 0; tambahan apart", () => {
  const k = K();
  k.bagian.push({ ...B(), id: "t", tambahan: true, ditinjau: false });
  const s = KL.scoreSesi(k, { z: ["p1"] }, ["a", "z", "t"], { a: { c1: "ingat", c2: "sebagian" }, t: { c1: "lupa", c2: "ingat", c3: "ingat" } });
  assert.deepEqual(s.perBagian.map((x) => [x.id, x.kena, x.total, x.unit]), [["a", 1.5, 3, "komponen"], ["z", 1, 2, "poin"], ["t", 2, 3, "komponen"]]);
  assert.deepEqual(s.sumber, { kena: 2.5, total: 5, persen: 50, unit: "butir" });
  assert.deepEqual(s.tambahan, { kena: 2, total: 3, persen: 67, unit: "komponen" });
  assert.deepEqual(s.terlewat, ["z/p2"]);
  assert.deepEqual(s.lemah, [{ bagianId: "a", kompId: "c2", nilai: "sebagian" }, { bagianId: "a", kompId: "c3", nilai: "lupa" }, { bagianId: "t", kompId: "c1", nilai: "lupa" }]);
});

test("pickLanjutan: points of components not rated Ingat count as missed", () => {
  const k = K();
  k.bagian[0].poin[1].q = "Q2?";
  const out = KL.pickLanjutan(k, {}, 1, () => 0.5, ["a"], { a: { c1: "ingat", c2: "lupa" } });
  assert.equal(out[0].poinId, "p2");
});

test("cardsFromCases: one card per component beside point cards", () => {
  const cards = KL.cardsFromCases([K()]);
  const komp = cards.filter((c) => c.tipe === "komponen");
  assert.deepEqual(komp.map((c) => c.id), ["k01/a/k-c1", "k01/a/k-c2", "k01/a/k-c3"]);
  assert.equal(komp[0].front, "A");
  assert.deepEqual(komp[0].back, ["**Judul**\n- Satu\n  - Anak satu"]);
  assert.equal(KL.kompCardId("k01", "a", "c1"), komp[0].id);
  assert.equal(cards.filter((c) => c.tipe === "poin").length, 3);
  assert.equal(KL.queue(cards, {}, 0, { tipe: "komponen" }).length, 3);
  assert.equal(KL.queue(cards, {}, 0, { tipe: "poin" }).length, 3);
});

test("jatuhTempo: card becomes due now and keeps its history", () => {
  assert.deepEqual(KL.jatuhTempo(undefined, 50), { due: 50, ivl: 0, ease: 2.5, n: 0, lapses: 0, t: 50 });
  assert.deepEqual(KL.jatuhTempo({ due: 999, ivl: 3, ease: 2.3, n: 4, lapses: 1, t: 1 }, 50), { due: 50, ivl: 3, ease: 2.3, n: 4, lapses: 1, t: 50 });
});

test("restoreSesi: keeps opened components and ratings, drops unknown ones", () => {
  const s = KL.restoreSesi(JSON.stringify({ id: "u", caseId: "k01", bagianIds: ["a"], idx: 0, buka: { a: ["c1", "x"], q: ["c1"] }, nilai: { a: { c1: "ingat", c2: "ngawur", x: "lupa" } }, opsi: { sulit: true } }), [K()]);
  assert.deepEqual(s.buka, { a: ["c1"] });
  assert.deepEqual(s.nilai, { a: { c1: "ingat" } });
  assert.equal(s.opsi.sulit, true);
});

test("mergeState: opened-component progress is the union of both devices; sulit setting kept", () => {
  const a = KL.emptyState(), b = KL.emptyState();
  a.belajar.k01 = { buka: {}, selesai: false, lihat: { "a/c1": 1 }, t: 10 };
  b.belajar.k01 = { buka: {}, selesai: true, lihat: { "a/c2": 1 }, t: 20 };
  const m = KL.mergeState(a, b);
  assert.deepEqual(m.belajar.k01.lihat, { "a/c1": 1, "a/c2": 1 });
  assert.equal(m.belajar.k01.selesai, true);
  assert.deepEqual(KL.mergeState(b, a), m);
  assert.equal(KL.emptyState().set.sulit, false);
  assert.equal(KL.normState({ v: 1, set: { sulit: true } }).set.sulit, true);
});

test("cekKomponen: a component may merge non-adjacent lines, but keeps their order", () => {
  const gabung = B(); gabung.komponen = [
    { id: "c1", label: "A", isi: "**Judul**\n- Satu\n  - Anak satu\n| T | isi |", poin: ["p1", "p3"] },
    { id: "c2", label: "B", isi: "1. Dua  spasi", poin: ["p2"] },
  ];
  assert.deepEqual(KL.cekKomponen(gabung).errors, []);
  const balik = B(); balik.komponen = [
    { id: "c1", label: "A", isi: "| T | isi |\n**Judul**\n- Satu\n  - Anak satu", poin: ["p1", "p2", "p3"] },
    { id: "c2", label: "B", isi: "1. Dua  spasi", poin: [] },
  ];
  assert.match(KL.cekKomponen(balik).errors.join(), /tidak sama dengan jawaban/);
});

test("isiTampil: hides a first line that only repeats the label and lifts its sub-bullets", () => {
  assert.equal(KL.isiTampil({ label: "RPD", isi: "- RPD:\n  - Satu\n    - Dalam\n  - Dua" }), "- Satu\n  - Dalam\n- Dua");
  assert.equal(KL.isiTampil({ label: "Kriteria diagnosis", isi: "**Kriteria diagnosis**\n- GDP" }), "- GDP");
  assert.equal(KL.isiTampil({ label: "RPD", isi: "- RPD:\n  - Satu\n- Lain\n  - Anak" }), "- Satu\n- Lain\n  - Anak");
});

test("isiTampil: keeps lines that say more than the label, or are the only line", () => {
  assert.equal(KL.isiTampil({ label: "RPK", isi: "- RPK: riwayat DM" }), "- RPK: riwayat DM");
  assert.equal(KL.isiTampil({ label: "Mata", isi: "- Mata" }), "- Mata");
  assert.equal(KL.isiTampil({ label: "Leher", isi: "  - Leher: JVP" }), "- Leher: JVP");
});

test("barisSkeleton: one bar per displayed line, wrapped lines get more bars, no text", () => {
  const out = KL.barisSkeleton("**Judul**\n- " + "a".repeat(50) + "\n  - pendek\n\n| a | b |\n|---|---|", 40);
  assert.deepEqual(out.map((x) => x.lvl), [0, 1, 1, 2, 0]);
  assert.ok(out.every((x) => x.w > 0 && x.w <= 1 && Object.keys(x).length === 2));
  assert.equal(out[1].w, 1);
});
