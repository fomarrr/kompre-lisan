import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");

const kasus = () => ({ id: "kx", stase: "IPD", judul: "J", vignette: "V", bagian: [
  { id: "anamnesis", jenis: "anamnesis", isi: "- Nyeri\n- Sesak", poin: [], komponen: [{ id: "c1", label: "Nyeri", isi: "- Nyeri", poin: [] }, { id: "c2", label: "Sesak", isi: "- Sesak", poin: [] }] },
  { id: "pf", jenis: "pf", isi: "- TTV", poin: [], komponen: [{ id: "c1", label: "TTV", isi: "- TTV", poin: [] }] },
  { id: "pp", jenis: "pp", isi: "- EKG", poin: [], komponen: [{ id: "c1", label: "EKG", isi: "- EKG", poin: [] }] },
  { id: "tata", jenis: "tatalaksana", isi: "- Aspirin loading 160–325 mg dikunyah\n- ISDN 5 mg SL", poin: [], catatan: "Slide janggal." },
] });

const pasien = () => ({
  id: "kx", setting: "IGD", akut: true, identitas: "Tn. A, 50 tahun", keluhan: "Nyeri dada", pembuka: "Dok, dada saya sakit.",
  anamnesis: [
    { id: "a1", label: "Onset", aksi: "Tanyakan onset", grup: "RPS", tanya: "Sejak kapan?", jawab: "Sejak tadi pagi.", kunci: true, segmen: ["anamnesis/c1"] },
    { id: "a2", label: "Sesak", aksi: "Tanyakan sesak", grup: "Penyerta", tanya: "Sesak?", jawab: "Sedikit.", kunci: true, segmen: ["anamnesis/c2"] },
    { id: "a3", label: "Kopi", aksi: "Tanyakan kebiasaan minum", grup: "Kebiasaan", tanya: "Suka kopi?", jawab: "Iya.", kunci: false },
  ],
  pf: [{ id: "f1", label: "Tanda vital", aksi: "Ukur tanda vital", grup: "Umum", nama: "Tanda vital", temuan: "TD 150/90", kunci: true, segmen: ["pf/c1"] }],
  pp: [
    { id: "ekg", label: "EKG", aksi: "Pesan EKG", grup: "EKG", tes: "EKG", tersedia: true, waktuMenit: 5, hasil: "ST elevasi II, III, aVF", kunci: true, segmen: ["pp/c1"] },
    { id: "ct", label: "CT kepala", aksi: "Pesan CT kepala", grup: "Pencitraan", tes: "CT scan kepala", tersedia: false, waktuMenit: 60, hasil: "Normal", kunci: false },
    { id: "lab", label: "Darah", aksi: "Pesan darah", grup: "Lab", tes: "Darah", tersedia: true, waktuMenit: 30, hasil: "Hb 15,7; Ht 48,1; GDP 110; HbA1c 6,0", kunci: false },
  ],
  tindakan: [
    { id: "o2", label: "Oksigen", aksi: "Berikan oksigen", nama: "Oksigen", jenis: "prosedur", dosisOpsi: [], nilai: "benar", alasan: "SpO2 < 95%." },
    { id: "asa", label: "Aspirin", aksi: "Berikan aspirin", nama: "Aspirin", jenis: "obat", dosisOpsi: [{ teks: "160–325 mg dikunyah", benar: true }, { teks: "80 mg", benar: false }], nilai: "benar", alasan: "Antiplatelet." },
    { id: "nsaid", label: "Ketorolak", aksi: "Berikan ketorolak", nama: "Ketorolak IV", jenis: "obat", dosisOpsi: [{ teks: "30 mg", benar: false }], nilai: "berbahaya", alasan: "NSAID pada infark." },
    { id: "vit", label: "Vitamin B", aksi: "Berikan vitamin b", nama: "Vitamin B", jenis: "obat", dosisOpsi: [], nilai: "netral", alasan: "Tidak perlu." },
  ],
  status: [
    { id: "awal", vital: { td: "150/90", nadi: 100, napas: 24, suhu: 36.8, spo2: 93 }, deskripsi: "Nyeri dada hebat.",
      transisi: [{ ke: "hipoksia", menit: 5, tanpa: ["o2"] }, { ke: "membaik", dengan: ["o2", "asa"] }] },
    { id: "hipoksia", vital: { td: "140/90", nadi: 115, napas: 30, suhu: 36.8, spo2: 88 }, deskripsi: "Sesak memberat.",
      transisi: [{ ke: "membaik", dengan: ["o2", "asa"] }, { ke: "syok", menit: 20, tanpa: ["asa"] }] },
    { id: "membaik", vital: { td: "130/80", nadi: 88, napas: 20, suhu: 36.8, spo2: 97 }, deskripsi: "Nyeri berkurang.", akhir: true, transisi: [] },
    { id: "syok", vital: { td: "80/50", nadi: 130, napas: 32, suhu: 36.5, spo2: 85 }, deskripsi: "Syok.", akhir: true, transisi: [] },
  ],
  diagnosis: { kerja: "STEMI inferior", sinonim: ["infark miokard akut dengan elevasi ST", "stemi"], dd: ["Diseksi aorta"], pengecoh: ["GERD"], segmen: [] },
  edukasi: [{ id: "e1", teks: "Berhenti merokok", kunci: true }, { id: "e2", teks: "Minum jamu", kunci: false }],
  disposisi: { benar: "rujuk", alasanOpsi: [{ teks: "Butuh PCI", benar: true }, { teks: "Sudah sembuh", benar: false }] },
  targetWaktu: [{ id: "t1", label: "EKG ≤ 10 menit", jenis: "pp", ref: "ekg", menit: 10 }],
});

test("aksiPasien: time cost charged once per item; unknown ids ignored", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  KL.aksiPasien(s, p, "anamnesis", "a1");
  KL.aksiPasien(s, p, "anamnesis", "a1");
  KL.aksiPasien(s, p, "pf", "f1");
  KL.aksiPasien(s, p, "anamnesis", "zz");
  assert.equal(s.jam, 15 + 30);
  assert.deepEqual(s.tanya, ["a1"]);
});

test("status: a jump over two thresholds ends in the right state; a final state stays", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  assert.equal(s.status, "awal");
  KL.majuJam(s, p, 25 * 60);
  assert.equal(s.status, "syok");
  assert.deepEqual(s.riwayatStatus.map((x) => x.id), ["awal", "hipoksia", "syok"]);
  KL.aksiPasien(s, p, "tindakan", "o2");
  KL.aksiPasien(s, p, "tindakan", "asa", { dosis: 0 });
  assert.equal(s.status, "syok");
});

test("status: treatment in time improves the patient", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  KL.aksiPasien(s, p, "tindakan", "o2");
  assert.equal(s.status, "awal");
  KL.aksiPasien(s, p, "tindakan", "asa", { dosis: 0 });
  assert.equal(s.status, "membaik");
  assert.equal(KL.vitalPasien(s, p).spo2, 97);
});

test("hasilPP: waiting until waktuMenit has passed on the clock; unavailable tests never return", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  assert.equal(KL.hasilPP(s, p, "ekg").status, "belum");
  KL.aksiPasien(s, p, "pp", "ekg");
  const h = KL.hasilPP(s, p, "ekg");
  assert.equal(h.status, "menunggu");
  assert.equal(h.sisaDetik, 5 * 60);
  KL.majuJam(s, p, 5 * 60);
  assert.equal(KL.hasilPP(s, p, "ekg").status, "ada");
  KL.aksiPasien(s, p, "pp", "ct");
  assert.equal(KL.hasilPP(s, p, "ct").status, "tidak-tersedia");
});

test("cocokDiagnosis: synonyms, case, punctuation and spacing; random text does not match", () => {
  const d = pasien().diagnosis, daftar = [d.kerja, ...d.sinonim];
  assert.equal(KL.cocokDiagnosis("  STEMI   inferior. ", daftar), true);
  assert.equal(KL.cocokDiagnosis("Infark miokard akut dengan elevasi-ST", daftar), true);
  assert.equal(KL.cocokDiagnosis("stemi", daftar), true);
  assert.equal(KL.cocokDiagnosis("gastritis", daftar), false);
  assert.equal(KL.cocokDiagnosis("", daftar), false);
});

test("skorPasien: per area, missed keys, unnecessary tests, bad actions, time targets", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  KL.aksiPasien(s, p, "anamnesis", "a1");
  KL.aksiPasien(s, p, "anamnesis", "a3");
  KL.aksiPasien(s, p, "pp", "lab");
  KL.majuJam(s, p, 12 * 60);
  KL.aksiPasien(s, p, "pp", "ekg");
  KL.aksiPasien(s, p, "tindakan", "asa", { dosis: 1 });
  KL.aksiPasien(s, p, "tindakan", "nsaid", { dosis: 0 });
  s.diagnosis = { kerja: "STEMI inferior", dd: ["GERD"] };
  s.edukasi = ["e1", "e2"];
  s.disposisi = { pilih: "rujuk", alasan: "Butuh PCI" };
  const r = KL.skorPasien(s, p);
  assert.deepEqual(r.area.anamnesis, { kena: 1, total: 2, persen: 50 });
  assert.deepEqual(r.area.pf, { kena: 0, total: 1, persen: 0 });
  assert.equal(r.area.pp.kena, 1);
  assert.deepEqual(r.tidakPerlu, ["lab"]);
  assert.deepEqual(r.area.tindakan, { kena: 0.5, total: 2, persen: 25 });
  assert.deepEqual(r.tindakanBuruk.map((x) => [x.id, x.masalah]), [["asa", "dosis"], ["nsaid", "berbahaya"]]);
  assert.deepEqual(r.area.diagnosis, { kena: 1, total: 2, persen: 50 });
  assert.deepEqual(r.pengecoh, ["GERD"]);
  assert.deepEqual(r.area.edukasi, { kena: 1, total: 1, persen: 100 });
  assert.deepEqual(r.area.disposisi, { kena: 2, total: 2, persen: 100 });
  assert.deepEqual(r.target, [{ id: "t1", label: "EKG ≤ 10 menit", ok: false, menit: 14 }]);
  assert.deepEqual(r.terlewat.map((x) => x.id), ["a2", "f1", "o2"]);
});

test("cekPasien: valid patient passes", () => {
  assert.deepEqual(KL.cekPasien(pasien(), kasus()).errors, []);
});

const rusak = {
  "rujukan transisi ke status hilang": (p) => { p.status[0].transisi[0].ke = "zz"; },
  "rujukan tindakan di transisi hilang": (p) => { p.status[0].transisi[1].dengan = ["zz"]; },
  "segmen kunci tak terpetakan": (p) => { p.anamnesis[1].kunci = false; },
  "segmen tak dikenal": (p) => { p.anamnesis[0].segmen = ["anamnesis/c9"]; },
  "pp kunci tanpa hasil": (p) => { p.pp[0].hasil = ""; },
  "status tak tercapai": (p) => { p.status.push({ id: "yatim", vital: p.status[0].vital, deskripsi: "x", akhir: true, transisi: [] }); },
  "tanpa status akhir": (p) => { p.status.forEach((x) => delete x.akhir); },
  "dosis benar tak ada di kasus": (p) => { p.tindakan[1].dosisOpsi[0].teks = "500 mg"; },
  "lab GDP vs HbA1c bertentangan": (p) => { p.pp[2].hasil = "GDP 90; HbA1c 9,2"; },
  "lab Hb vs Ht bertentangan": (p) => { p.pp[2].hasil = "Hb 15; Ht 20"; },
  "target waktu merujuk id hilang": (p) => { p.targetWaktu[0].ref = "zz"; },
  "id ganda": (p) => { p.pf[0].id = "a1"; },
};
for (const [nama, f] of Object.entries(rusak)) {
  test("cekPasien menolak: " + nama, () => {
    const p = pasien(); f(p);
    assert.ok(KL.cekPasien(p, kasus()).errors.length >= 1, nama);
  });
}

test("aksiPasien: a treatment that moves the patient records the new status for its response", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  KL.aksiPasien(s, p, "tindakan", "o2");
  assert.equal(s.tindakan[0].statusKe, undefined);
  KL.aksiPasien(s, p, "tindakan", "asa", { dosis: 0 });
  assert.equal(s.tindakan[1].statusKe, "membaik");
});

test("cekPasien: rows need a short label (≤ 3 words) and an action; tests need a group", () => {
  const a = pasien(); delete a.anamnesis[0].label;
  assert.match(KL.cekPasien(a, kasus()).errors.join(), /a1: label/);
  const b = pasien(); b.pf[0].label = "Tanda vital lengkap sekali";
  assert.match(KL.cekPasien(b, kasus()).errors.join(), /f1: label/);
  const c = pasien(); c.tindakan[0].aksi = "";
  assert.match(KL.cekPasien(c, kasus()).errors.join(), /o2: aksi/);
  const d = pasien(); delete d.pp[0].grup;
  assert.match(KL.cekPasien(d, kasus()).errors.join(), /ekg: grup/);
});

test("hitungJatuhTempo: due cards per case, hidden AI additions left out", () => {
  const cards = [{ id: "k1/a/p1", caseId: "k1" }, { id: "k1/a/p2", caseId: "k1" }, { id: "k2/a/p1", caseId: "k2", tambahan: true }, { id: "k2/a/p2", caseId: "k2" }];
  const srs = { "k1/a/p1": { due: 5, t: 1 }, "k1/a/p2": { due: 50, t: 1 }, "k2/a/p1": { due: 1, t: 1 }, "k2/a/p2": { due: 2, t: 1 } };
  assert.deepEqual(KL.hitungJatuhTempo(cards, srs, 10, false), { k1: 1, k2: 1 });
  assert.deepEqual(KL.hitungJatuhTempo(cards, srs, 10, true), { k1: 1, k2: 2 });
});

test("cekPasien: a chronic case without a status graph needs vitalAwal", () => {
  const p = pasien(); p.akut = false; p.status = []; p.tindakan.forEach((t) => (t.efek = undefined));
  assert.match(KL.cekPasien(p, kasus()).errors.join(), /vitalAwal/);
  p.vitalAwal = { td: "120/80", nadi: 80, napas: 18, suhu: 36.6, spo2: 98 };
  assert.deepEqual(KL.cekPasien(p, kasus()).errors, []);
});

test("sisaHasilBerikutnya: seconds until the nearest pending result, 0 when nothing is waiting", () => {
  const p = pasien(), s = KL.mulaiPasien(p, 0);
  assert.equal(KL.sisaHasilBerikutnya(s, p), 0);
  KL.aksiPasien(s, p, "pp", "lab");
  KL.aksiPasien(s, p, "pp", "ekg");
  KL.aksiPasien(s, p, "pp", "ct");
  assert.equal(KL.sisaHasilBerikutnya(s, p), 5 * 60);
  KL.majuJam(s, p, KL.sisaHasilBerikutnya(s, p));
  assert.equal(KL.hasilPP(s, p, "ekg").status, "ada");
  assert.equal(KL.sisaHasilBerikutnya(s, p), 30 * 60 - 5 * 60 - 30);
});
