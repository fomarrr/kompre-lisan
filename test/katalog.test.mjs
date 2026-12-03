import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");
const { kelompokUsia, pilihUsia, indeksKatalog, jawabAnamnesis, temuanPF, teksHasil, mulaiPasien2, aksiKatalog, majuJam2,
  hasilPenunjang2, sisaHasil2, skorKatalog, cekKatalog, cekPasien2, sesiCocok, vitalPasien, statusPasien } = KL;

const ADA = { puskesmas: true, poli: true, igd: true };
const KAT = () => ({
  anamnesis: [
    { id: "ku-onset", grup: "Keluhan utama", label: "Onset", aksi: "Tanya onset", jawab: "Seperti tadi, Dok." },
    { id: "rs-batuk", grup: "Respirasi", label: "Batuk", aksi: "Tanya batuk", jawab: { dewasa: "Tidak batuk.", anak: "Anak tidak batuk.", bayi: "Bayi tidak batuk." } },
    { id: "kb-rokok", grup: "Kebiasaan", label: "Merokok", aksi: "Tanya rokok", jawab: { dewasa: "Tidak merokok." } },
  ],
  pf: [
    { id: "ttv-td", grup: "Tanda vital", label: "Tekanan darah", aksi: "Ukur TD", temuan: "TD {td} mmHg." },
    { id: "jt-ausk", grup: "Jantung", label: "Auskultasi", aksi: "Auskultasi jantung", temuan: "BJ I–II reguler." },
  ],
  penunjang: [
    { id: "gds", grup: "Bedside", sub: "Bedside", label: "GDS", waktuMenit: 2, tersedia: ADA, normal: { dewasa: "GDS 105 mg/dL", anak: "GDS 95 mg/dL", bayi: "GDS 85 mg/dL" }, rujukan: "< 200", konsistensi: "glukosa" },
    { id: "gdp", grup: "Laboratorium", sub: "Gula darah", label: "GDP", waktuMenit: 15, tersedia: ADA, normal: "GDP 88 mg/dL", rujukan: "< 100", konsistensi: "glukosa" },
    { id: "hba1c", grup: "Laboratorium", sub: "Gula darah", label: "HbA1c", waktuMenit: 60, tersedia: ADA, normal: "HbA1c 5,2%.", rujukan: "< 5,7%", konsistensi: "glukosa" },
    { id: "troponin", grup: "Laboratorium", sub: "Enzim jantung", label: "Troponin", waktuMenit: 60, tersedia: { puskesmas: false, poli: true, igd: true }, normal: "hs-troponin T 8 ng/L.", rujukan: "< 14" },
    { id: "dpl", grup: "Laboratorium", sub: "Hematologi", label: "DPL", waktuMenit: 30, tersedia: ADA, normal: { dewasa: { L: "Hb 15,0 g/dL; Ht 45%", P: "Hb 13,5 g/dL; Ht 40%" }, anak: "Hb 12,5 g/dL; Ht 37%", bayi: "Hb 11,5 g/dL; Ht 34%" }, rujukan: "Hb 13–17" },
  ],
  tindakan: {
    stabilisasi: [
      { id: "o2-nk", grup: "Oksigen", nama: "Oksigen nasal kanul", rute: ["inhalasi"], dosis: { dewasa: ["2 L/menit", "4 L/menit"], anak: ["1 L/menit"] } },
      { id: "mon-ekg", grup: "Monitoring", nama: "Monitor EKG" },
    ],
    obat: [
      { id: "aspirin", golongan: "Kardio", nama: "Aspirin", rute: ["PO"], dosis: { dewasa: ["160–325 mg dikunyah", "80 mg ditelan"] } },
      { id: "isdn", golongan: "Kardio", nama: "ISDN", rute: ["SL", "PO"], dosis: { dewasa: ["5 mg SL", "10 mg SL"] } },
      { id: "ketorolak", golongan: "Analgetik", nama: "Ketorolak", rute: ["IV"], dosis: { dewasa: ["30 mg IV"] } },
    ],
    prosedur: [{ id: "pr-jahit", grup: "Prosedur", nama: "Jahit luka" }],
  },
  konsul: [{ id: "sp-kardio", grup: "PD", nama: "Kardiologi" }, { id: "sp-bedah", grup: "Bedah", nama: "Bedah umum" }],
  diagnosis: [
    { id: "stemi", grup: "Kardio", nama: "STEMI", sinonim: ["infark"] },
    { id: "nstemi", grup: "Kardio", nama: "NSTEMI", sinonim: [] },
    { id: "diseksi-aorta", grup: "Kardio", nama: "Diseksi aorta", sinonim: [] },
    { id: "hipertensi", grup: "Kardio", nama: "Hipertensi", sinonim: [] },
    { id: "dm2", grup: "Endokrin", nama: "DM tipe 2", sinonim: [] },
  ],
  edukasi: [
    { id: "peny-diagnosis", grup: "Penyakit", label: "Diagnosis", teks: "Jelaskan penyakit" },
    { id: "obat-rutin", grup: "Obat", label: "Minum rutin", teks: "Minum obat rutin" },
    { id: "gh-rokok", grup: "Gaya hidup", label: "Rokok", teks: "Berhenti merokok" },
    { id: "m-jamu", grup: "Obat", label: "Jamu", teks: "Jamu menggantikan obat", jenis: "mitos", alasan: "Tidak terbukti." },
    { id: "b-tirah", grup: "Gaya hidup", label: "Tirah baring", teks: "Tirah baring total", jenis: "berlebihan", alasan: "Imobilisasi berisiko." },
  ],
  disposisi: ["pulang", "pulang-kontrol", "rawat-inap", "icu", "rujuk", "operasi"].map((id) => ({ id, nama: id })),
});
const V = (spo2) => ({ td: "140/90", nadi: 60, napas: 24, suhu: 36.7, spo2 });
const PAS = () => ({
  id: "k99", format: 2, setting: "igd", akut: true,
  laporanAwal: { sumber: "Triase IGD", teks: "Laki-laki 48 tahun, nyeri dada 4 jam." },
  identitas: { nama: "Tn. A", umur: 48, jk: "L" }, keluhan: "Nyeri dada", pembuka: "Dada saya sakit, Dok.",
  anamnesis: { "ku-onset": { jawab: "4 jam lalu.", kunci: true, segmen: ["a/c1"] } },
  pf: { "jt-ausk": { temuan: "S3 gallop, TD {td}.", kunci: true, segmen: ["f/c1"] } },
  penunjang: { troponin: { hasil: "hs-troponin T 143 ng/L", kunci: true, segmen: ["p/c1"] }, gds: { hasil: "GDS 123 mg/dL" } },
  tindakan: {
    "o2-nk": { nilai: "benar", dosis: "2 L/menit", alasan: "SpO2 93%." },
    aspirin: { nilai: "benar", dosis: "160–325 mg dikunyah", rute: "PO", alasan: "Antiplatelet." },
    isdn: { nilai: "benar", dosis: "5 mg SL", rute: "SL", alasan: "Nitrat.", waktu: { maksMenit: 10, alasan: "Nyeri iskemik segera diatasi." } },
    ketorolak: { nilai: "berbahaya", alasan: "NSAID pada infark." },
  },
  konsul: { "sp-kardio": { nilai: "benar", urgensi: "cito", alasan: "STEMI." } },
  edukasi: {
    "peny-diagnosis": { kunci: true, segmen: ["e/c1"] },
    "gh-rokok": { kunci: true, segmen: ["e/c1"], detail: "Berhenti merokok total." },
    "obat-rutin": { nilai: "berbahaya", alasan: "Contoh override berbahaya." },
  },
  status: [
    { id: "awal", vital: V(93), deskripsi: "Nyeri berat.", transisi: [{ ke: "baik", dengan: ["o2-nk", "aspirin"] }, { ke: "syok", menit: 30, tanpa: ["aspirin"] }] },
    { id: "baik", akhir: true, vital: V(98), deskripsi: "Membaik." },
    { id: "syok", akhir: true, vital: { td: "80/50", nadi: 48, napas: 32, suhu: 36.2, spo2: 85 }, deskripsi: "Syok." },
  ],
  diagnosis: {
    final: "stemi", dd: [{ id: "diseksi-aorta", alasan: "Pulsasi kanan-kiri sama." }], penyerta: [{ id: "hipertensi", alasan: "Riwayat HT." }],
    pengecoh: { nstemi: "Ada elevasi ST." },
    klasifikasi: [{ tanya: "Kelas Killip?", opsi: [{ teks: "Killip I", alasan: "Ada S3." }, { teks: "Killip II", benar: true }, { teks: "Killip III", alasan: "Ronki hanya basal." }] }],
  },
  disposisi: { benar: "rujuk", penjelasan: { pulang: "Tidak aman.", "pulang-kontrol": "Terlalu ringan.", "rawat-inap": "Tanpa cath lab.", icu: "Belum perlu.", operasi: "Tidak ada indikasi." } },
  targetWaktu: [{ id: "t-asa", label: "Aspirin ≤ 10 menit", jenis: "tindakan", ref: "aspirin", menit: 10 }],
});
const KASUS = () => ({
  id: "k99", bagian: [
    { id: "a", jenis: "anamnesis", isi: "Onset", komponen: [{ id: "c1", label: "Onset" }] },
    { id: "f", jenis: "pf", isi: "Jantung", komponen: [{ id: "c1", label: "Auskultasi" }] },
    { id: "p", jenis: "pp", isi: "Troponin", komponen: [{ id: "c1", label: "Marka jantung" }] },
    { id: "e", jenis: "edukasi", isi: "Edukasi", komponen: [{ id: "c1", label: "Edukasi" }] },
    { id: "t", jenis: "tata", isi: "O2 2 L/menit; aspirin 160–325 mg dikunyah; ISDN 5 mg SL", komponen: [{ id: "c1", label: "Terapi" }] },
  ],
});
const run = (p = PAS(), kat = KAT()) => ({ p, kat, ses: mulaiPasien2(p, 1000) });

test("kelompokUsia: bayi < 1, anak 1–17, dewasa ≥ 18", () => {
  assert.equal(kelompokUsia(0.5), "bayi");
  assert.equal(kelompokUsia(1), "anak");
  assert.equal(kelompokUsia(17), "anak");
  assert.equal(kelompokUsia(18), "dewasa");
});

test("pilihUsia: string, per usia, per jenis kelamin, fallback ke dewasa hanya bila diminta", () => {
  assert.equal(pilihUsia("x", "bayi", "P"), "x");
  const v = { dewasa: { L: "dL", P: "dP" }, anak: "a" };
  assert.equal(pilihUsia(v, "dewasa", "P"), "dP");
  assert.equal(pilihUsia(v, "anak", "L"), "a");
  assert.equal(pilihUsia(v, "bayi", "L"), "");
  assert.equal(pilihUsia(v, "bayi", "L", true), "dL");
});

test("anamnesis: override menang, default sesuai usia, fallback dewasa", () => {
  const { p, kat } = run();
  assert.equal(jawabAnamnesis(p, kat, "ku-onset"), "4 jam lalu.");
  assert.equal(jawabAnamnesis(p, kat, "rs-batuk"), "Tidak batuk.");
  const anak = { ...PAS(), identitas: { nama: "An. B", umur: 5, jk: "P" } };
  assert.equal(jawabAnamnesis(anak, kat, "rs-batuk"), "Anak tidak batuk.");
  assert.equal(jawabAnamnesis(anak, kat, "kb-rokok"), "Tidak merokok.");
});

test("PF: templat vital diisi dari status saat ini", () => {
  const { p, kat } = run();
  assert.equal(temuanPF(p, kat, "ttv-td", V(93)), "TD 140/90 mmHg.");
  assert.equal(temuanPF(p, kat, "jt-ausk", V(93)), "S3 gallop, TD 140/90.");
});

test("penunjang: menunggu lalu ada; hasil normal sesuai usia/jenis kelamin; tidak tersedia ditandai tanpa biaya", () => {
  const { p, kat, ses } = run();
  assert.equal(hasilPenunjang2(ses, p, kat, "troponin").status, "belum");
  aksiKatalog(ses, p, kat, "penunjang", "troponin");
  assert.equal(ses.jam, 30);
  const h = hasilPenunjang2(ses, p, kat, "troponin");
  assert.equal(h.status, "menunggu");
  assert.equal(h.sisaDetik, 3600);
  assert.equal(sisaHasil2(ses, p, kat), 3600);
  majuJam2(ses, p, 3600);
  assert.equal(hasilPenunjang2(ses, p, kat, "troponin").status, "ada");
  assert.equal(teksHasil(p, kat, "troponin"), "hs-troponin T 143 ng/L");
  assert.equal(teksHasil(p, kat, "dpl"), "Hb 15,0 g/dL; Ht 45%");
  const pk = { ...PAS(), setting: "puskesmas" }, s2 = mulaiPasien2(pk, 0);
  aksiKatalog(s2, pk, kat, "penunjang", "troponin");
  assert.equal(s2.jam, 0);
  assert.equal(hasilPenunjang2(s2, pk, kat, "troponin").status, "tidak-tersedia");
});

test("aksi: biaya waktu sekali per item, id tak dikenal diabaikan, log bertimestamp", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset");
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset");
  aksiKatalog(ses, p, kat, "anamnesis", "tidak-ada");
  aksiKatalog(ses, p, kat, "pf", "jt-ausk");
  assert.equal(ses.jam, 45);
  assert.deepEqual(ses.tanya, ["ku-onset"]);
  assert.deepEqual(ses.log.map((x) => [x.t, x.jenis, x.id]), [[15, "anamnesis", "ku-onset"], [45, "pf", "jt-ausk"]]);
});

test("tindakan: dosis dan rute dicatat, status berpindah, baris menyimpan respons", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "tindakan", "o2-nk", { dosis: "2 L/menit", rute: "inhalasi" });
  assert.equal(ses.status, "awal");
  aksiKatalog(ses, p, kat, "tindakan", "aspirin", { dosis: "160–325 mg dikunyah", rute: "PO" });
  assert.equal(ses.status, "baik");
  assert.equal(ses.tindakan[1].statusKe, "baik");
  assert.equal(ses.jam, 120);
  assert.equal(vitalPasien(ses, p).spo2, 98);
  assert.equal(statusPasien(ses, p).id, "baik");
});

test("status: tanpa aspirin 30 menit menjadi syok", () => {
  const { p, kat, ses } = run();
  majuJam2(ses, p, 1800);
  assert.equal(ses.status, "syok");
});

test("sesiCocok: sesi format lama atau kasus lain dibuang", () => {
  const p = PAS();
  assert.equal(sesiCocok(mulaiPasien2(p, 0), p), true);
  assert.equal(sesiCocok({ caseId: "k99", jam: 0, tanya: [] }, p), false);
  assert.equal(sesiCocok({ ...mulaiPasien2(p, 0), caseId: "k01" }, p), false);
  assert.equal(sesiCocok(null, p), false);
});

function main(ses, p, kat, opt = {}) {
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset");
  aksiKatalog(ses, p, kat, "pf", "jt-ausk");
  aksiKatalog(ses, p, kat, "tindakan", "o2-nk", { dosis: "2 L/menit", rute: "inhalasi" });
  aksiKatalog(ses, p, kat, "tindakan", "aspirin", { dosis: opt.dosisAsa || "160–325 mg dikunyah", rute: "PO" });
  aksiKatalog(ses, p, kat, "tindakan", "isdn", { dosis: "5 mg SL", rute: opt.ruteIsdn || "SL" });
  aksiKatalog(ses, p, kat, "penunjang", "troponin");
  aksiKatalog(ses, p, kat, "konsul", "sp-kardio", { cito: opt.cito !== false });
  for (const id of ["stemi", "diseksi-aorta", "hipertensi"]) aksiKatalog(ses, p, kat, "dd", id);
  aksiKatalog(ses, p, kat, "final", opt.final || "stemi");
  aksiKatalog(ses, p, kat, "klas", "", { i: 0, teks: "Killip II" });
  aksiKatalog(ses, p, kat, "disposisi", "rujuk");
  for (const id of ["peny-diagnosis", "gh-rokok"]) aksiKatalog(ses, p, kat, "edukasi", id);
}

test("skor: permainan benar penuh = 100", () => {
  const { p, kat, ses } = run();
  main(ses, p, kat);
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.total.persen, 100);
  assert.deepEqual(s.terlewat, []);
  assert.equal(s.finalOk, true);
  assert.deepEqual(s.target.map((x) => x.ok), [true]);
});

test("skor: dosis atau rute salah memberi setengah dan tercatat", () => {
  const { p, kat, ses } = run();
  main(ses, p, kat, { dosisAsa: "80 mg ditelan", ruteIsdn: "PO" });
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.area.tindakan.kena, 2);
  assert.deepEqual(s.dosisSalah.map((x) => [x.id, x.masalah]), [["aspirin", "dosis"], ["isdn", "rute"]]);
});

test("skor: tidak perlu = penalti kecil; berbahaya tercatat dan mengurangi; waktu salah", () => {
  const { p, kat, ses } = run();
  majuJam2(ses, p, 900);
  main(ses, p, kat);
  aksiKatalog(ses, p, kat, "penunjang", "dpl");
  aksiKatalog(ses, p, kat, "penunjang", "gds");
  aksiKatalog(ses, p, kat, "tindakan", "ketorolak", { dosis: "30 mg IV", rute: "IV" });
  aksiKatalog(ses, p, kat, "tindakan", "pr-jahit");
  aksiKatalog(ses, p, kat, "konsul", "sp-bedah", { cito: false });
  const s = skorKatalog(ses, p, kat);
  assert.deepEqual(s.tidakPerlu.map((x) => x.id).sort(), ["dpl", "pr-jahit", "sp-bedah"]);
  assert.equal(s.area.penunjang.kena, 0.75);
  assert.deepEqual(s.berbahaya.map((x) => x.id), ["ketorolak"]);
  assert.deepEqual(s.waktuSalah.map((x) => x.id), ["isdn"]);
  assert.equal(s.area.konsul.kena, 0.75);
  assert.deepEqual(s.target.map((x) => x.ok), [false]);
});

test("skor: DD wajib, penyerta, final dan klasifikasi; konsul elektif setengah", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "dd", "nstemi");
  aksiKatalog(ses, p, kat, "final", "nstemi");
  aksiKatalog(ses, p, kat, "klas", "", { i: 0, teks: "Killip I" });
  aksiKatalog(ses, p, kat, "konsul", "sp-kardio", { cito: false });
  aksiKatalog(ses, p, kat, "disposisi", "rawat-inap");
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.finalOk, false);
  assert.deepEqual(s.ddTerlewat.map((x) => x.id), ["stemi", "diseksi-aorta"]);
  assert.deepEqual(s.penyertaTerlewat.map((x) => x.id), ["hipertensi"]);
  assert.deepEqual(s.pengecoh.map((x) => [x.id, x.alasan]), [["nstemi", "Ada elevasi ST."]]);
  assert.deepEqual(s.klas.map((x) => x.ok), [false]);
  assert.equal(s.klas[0].alasan, "Ada S3.");
  assert.equal(s.area.konsul.kena, 0.5);
  assert.equal(s.disposisiSalah.alasan, "Tanpa cath lab.");
});

test("final hanya bisa dipilih dari differential; dd dapat dibatalkan", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "final", "stemi");
  assert.equal(ses.final, "");
  aksiKatalog(ses, p, kat, "dd", "stemi");
  aksiKatalog(ses, p, kat, "final", "stemi");
  assert.equal(ses.final, "stemi");
  aksiKatalog(ses, p, kat, "dd", "stemi");
  assert.deepEqual(ses.dd, []);
  assert.equal(ses.final, "");
});

test("cekKatalog: fixture bersih; nilai bayi kosong dan id ganda ditolak", () => {
  assert.deepEqual(cekKatalog(KAT()).errors, []);
  const k = KAT();
  k.penunjang[0].normal = { dewasa: "GDS 105", anak: "GDS 95" };
  k.pf.push({ ...k.pf[0] });
  const e = cekKatalog(k).errors.join("\n");
  assert.match(e, /gds: hasil normal kosong untuk bayi/);
  assert.match(e, /pf: id ganda: ttv-td/);
});

test("cekPasien2: fixture bersih", () => {
  assert.deepEqual(cekPasien2(PAS(), KAT(), KASUS()).errors, []);
});

test("cekPasien2: id override tak dikenal, kunci penunjang tanpa hasil, dosis di luar katalog/kasus", () => {
  const p = PAS();
  p.anamnesis["xx-tidak"] = { jawab: "?" };
  p.penunjang.gdp = { kunci: true, segmen: ["p/c1"] };
  p.tindakan.aspirin.dosis = "80 mg dikunyah";
  p.tindakan.isdn.dosis = "10 mg SL";
  p.diagnosis.dd.push({ id: "tidak-ada", alasan: "x" });
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /anamnesis: id tak dikenal di katalog: xx-tidak/);
  assert.match(e, /gdp: penunjang kunci tanpa hasil/);
  assert.match(e, /aspirin: dosis "80 mg dikunyah" tidak ada di opsi dosis katalog/);
  assert.match(e, /isdn: dosis "10 mg SL" tidak ada di jawaban kasus/);
  assert.match(e, /diagnosis: id tak dikenal: tidak-ada/);
});

test("cekPasien2: GDP vs HbA1c default bertentangan; DM wajib override grup glukosa", () => {
  const p = PAS();
  p.penunjang.gdp = { hasil: "GDP 180 mg/dL" };
  let e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /GDP 180 tidak sejalan dengan HbA1c 5\.2/);
  p.diagnosis.penyerta.push({ id: "dm2", alasan: "x" });
  e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /grup glukosa: hba1c wajib di-override/);
});

test("cekPasien2: analit sama (Hb di DPL dan Hb POCT) wajib di-override bersama", () => {
  const k = KAT();
  k.penunjang.push({ id: "hb-poct", grup: "Bedside", sub: "Bedside", label: "Hb POCT", waktuMenit: 3, tersedia: ADA, normal: "Hb 14,8 g/dL", rujukan: "13–17", konsistensi: "hb" });
  k.penunjang.find((x) => x.id === "dpl").konsistensi = "hb";
  const p = PAS();
  p.penunjang.dpl = { hasil: "Hb 9,0 g/dL; Ht 27%" };
  assert.match(cekPasien2(p, k, KASUS()).errors.join("\n"), /grup hb: hb-poct wajib di-override bersama dpl/);
  p.penunjang["hb-poct"] = { hasil: "Hb 9,1 g/dL" };
  assert.deepEqual(cekPasien2(p, k, KASUS()).errors, []);
});

test("cekPasien2: status tak tercapai dan transisi ke tindakan tak dikenal", () => {
  const p = PAS();
  p.status.push({ id: "yatim", akhir: true, vital: V(90), deskripsi: "x" });
  p.status[0].transisi.push({ ke: "baik", dengan: ["obat-hantu"] });
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /status yatim tidak bisa dicapai/);
  assert.match(e, /tindakan tak dikenal: obat-hantu/);
});

test("katalog nyata: lengkap untuk tiap kelompok usia dan tanpa error", () => {
  const dir = new URL("../data/katalog/", import.meta.url);
  const kat = Object.fromEntries(["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"]
    .map((m) => [m, JSON.parse(fs.readFileSync(new URL(m + ".json", dir), "utf8"))]));
  assert.deepEqual(cekKatalog(kat).errors, []);
  const ix = indeksKatalog(kat);
  assert.ok(ix.penunjang.size >= 80 && ix.diagnosis.size >= 250 && kat.tindakan.obat.length >= 150);
  assert.ok(kat.edukasi.filter((x) => !x.jenis).length >= 80 && kat.edukasi.filter((x) => x.jenis).length >= 30);
});

test("edukasi: sekali per butir, 30 detik, tercatat di log", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "edukasi", "peny-diagnosis");
  aksiKatalog(ses, p, kat, "edukasi", "peny-diagnosis");
  aksiKatalog(ses, p, kat, "edukasi", "hantu");
  assert.deepEqual(ses.edukasi, ["peny-diagnosis"]);
  assert.equal(ses.jam, 30);
  assert.deepEqual(ses.log.map((l) => [l.jenis, l.id, l.t]), [["edukasi", "peny-diagnosis", 30]]);
});

test("skor edukasi: kunci terlewat beserta detail; mitos katalog salah; override berbahaya; berlebihan penalti kecil", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "edukasi", "peny-diagnosis");
  for (const id of ["m-jamu", "obat-rutin", "b-tirah"]) aksiKatalog(ses, p, kat, "edukasi", id);
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.area.edukasi.total, 2);
  const t = s.terlewat.find((x) => x.jenis === "edukasi");
  assert.equal(t.id, "gh-rokok");
  assert.equal(t.detail, "Berhenti merokok total.");
  assert.deepEqual(s.salah.filter((x) => x.jenis === "edukasi").map((x) => [x.id, x.alasan]), [["m-jamu", "Tidak terbukti."]]);
  assert.deepEqual(s.berbahaya.filter((x) => x.jenis === "edukasi").map((x) => x.id), ["obat-rutin"]);
  assert.deepEqual(s.tidakPerlu.filter((x) => x.jenis === "edukasi").map((x) => [x.id, x.alasan]), [["b-tirah", "Imobilisasi berisiko."]]);
  assert.equal(s.area.edukasi.kena, 0); // 1 − 0,5 − 1 − 0,25, floored at 0
});

test("sesi lama tanpa edukasi tetap bisa dinilai dan diberi aksi edukasi", () => {
  const { p, kat, ses } = run();
  delete ses.edukasi;
  assert.equal(skorKatalog(ses, p, kat).area.edukasi.kena, 0);
  aksiKatalog(ses, p, kat, "edukasi", "gh-rokok");
  assert.deepEqual(ses.edukasi, ["gh-rokok"]);
});

test("cekKatalog edukasi: pengecoh tanpa alasan dan id ganda ditolak", () => {
  const kat = KAT();
  kat.edukasi.push({ id: "m-x", grup: "Obat", label: "X", teks: "X", jenis: "mitos" }, { id: "gh-rokok", grup: "G", label: "R", teks: "R" });
  const e = cekKatalog(kat).errors.join("\n");
  assert.match(e, /edukasi m-x: pengecoh tanpa alasan/);
  assert.match(e, /edukasi: id ganda: gh-rokok/);
});

test("cekPasien2 edukasi: id tak dikenal, tanpa kunci, kunci pada mitos, salah tanpa alasan", () => {
  const p = PAS();
  p.edukasi = { hantu: { kunci: true }, "m-jamu": { kunci: true, segmen: ["e/c1"] }, "gh-rokok": { nilai: "salah" } };
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /edukasi: id tak dikenal di katalog: hantu/);
  assert.match(e, /m-jamu: butir mitos\/keliru\/berlebihan tidak boleh jadi kunci/);
  assert.match(e, /gh-rokok: edukasi salah tanpa alasan/);
  p.edukasi = {};
  assert.match(cekPasien2(p, KAT(), KASUS()).errors.join("\n"), /edukasi tanpa butir kunci/);
});

test("penunjang: kasus bisa menandai pemeriksaan tidak tersedia (harus dirujuk); tetap boleh jadi kunci", () => {
  const { p, kat, ses } = run();
  p.setting = "poli";
  p.penunjang.gdp = { tersedia: false, kunci: true, segmen: ["p/c1"], hasil: "GDP 90 mg/dL" };
  assert.equal(KL.tersediaPenunjang(p, kat, "gdp"), false);
  assert.equal(KL.tersediaPenunjang(p, kat, "troponin"), true);
  aksiKatalog(ses, p, kat, "penunjang", "gdp");
  assert.equal(ses.jam, 0);
  assert.equal(hasilPenunjang2(ses, p, kat, "gdp").status, "tidak-tersedia");
  assert.ok(!cekPasien2(p, kat, KASUS()).errors.some((m) => /gdp/.test(m)));
});

test("cekPasien2: status yang dicapai lewat status perantara dianggap tercapai", () => {
  const p = PAS();
  p.status = [
    { id: "awal", vital: V(93), deskripsi: "Nyeri berat.", transisi: [{ ke: "baik", dengan: ["o2-nk", "aspirin"] }, { ke: "mid", dengan: ["o2-nk"] }] },
    { id: "baik", akhir: true, vital: V(98), deskripsi: "Membaik." },
    { id: "syok", akhir: true, vital: V(85), deskripsi: "Syok." },
    { id: "mid", vital: V(95), deskripsi: "Oksigen saja.", transisi: [{ ke: "syok", menit: 30, tanpa: ["aspirin"] }] },
  ];
  assert.doesNotMatch(cekPasien2(p, KAT(), KASUS()).errors.join("\n"), /tidak bisa dicapai/);
});

test("skor: dosis alternatif yang diterima (dosisDiterima) dinilai benar", () => {
  const { p, kat, ses } = run();
  p.tindakan.aspirin.dosisDiterima = ["80 mg ditelan"];
  main(ses, p, kat, { dosisAsa: "80 mg ditelan" });
  const s = skorKatalog(ses, p, kat);
  assert.deepEqual(s.dosisSalah, []);
  assert.equal(s.area.tindakan.kena, s.area.tindakan.total);
});

test("cekPasien2: dosisDiterima harus ada di opsi dosis katalog dan hanya untuk dosis benar", () => {
  const p = PAS();
  p.tindakan.aspirin.dosisDiterima = ["40 mg"];
  p.tindakan.isdn.dosisDiterima = "5 mg SL";
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /aspirin: dosis diterima "40 mg" tidak ada di opsi dosis katalog/);
  assert.match(e, /isdn: dosisDiterima harus berupa daftar/);
});

test("skor konsul: urgensi cito/elektif di override dinilai; elektif yang diminta cito = urgensi salah", () => {
  const { p, kat, ses } = run();
  p.konsul["sp-kardio"] = { nilai: "benar", urgensi: "elektif", alasan: "Stabil." };
  main(ses, p, kat);
  const s = skorKatalog(ses, p, kat);
  assert.deepEqual(s.konsul.map((k) => [k.id, k.ok, k.urgensi]), [["sp-kardio", false, "elektif"]]);
  assert.equal(s.area.konsul.kena, 0.5);
});

test("cekPasien2: urgensi konsul hanya cito atau elektif; field cito lama ditolak", () => {
  const p = PAS();
  p.konsul["sp-kardio"] = { nilai: "benar", urgensi: "segera", alasan: "STEMI." };
  p.konsul["sp-bedah"] = { nilai: "benar", cito: true, alasan: "x" };
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /konsul sp-kardio: urgensi harus cito atau elektif/);
  assert.match(e, /konsul sp-bedah: field cito sudah diganti urgensi/);
});

test("cekPasien2: dosis di luar teks slide boleh bila diberi dosisDiluarSlide (jadi peringatan)", () => {
  const p = PAS(), kat = KAT();
  kat.tindakan.obat.find((x) => x.id === "aspirin").dosis.dewasa.push("320 mg dikunyah");
  p.tindakan.aspirin.dosis = "320 mg dikunyah";
  p.tindakan.aspirin.dosisDiluarSlide = "Ditulis eksplisit atas permintaan pemilik.";
  const r = cekPasien2(p, kat, KASUS());
  assert.doesNotMatch(r.errors.join("\n"), /tidak ada di jawaban kasus/);
  assert.match(r.warnings.join("\n"), /aspirin: dosis "320 mg dikunyah" di luar teks slide/);
});

test("cekPasien2: file tanpa format 2 (format lama) ditolak", () => {
  const p = PAS();
  delete p.format;
  assert.deepEqual(cekPasien2(p, KAT(), KASUS()).errors, ["format harus 2 (katalog)"]);
});
