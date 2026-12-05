import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const KL = createRequire(import.meta.url)("../js/core.js");
const { kelompokUsia, pilihUsia, indeksKatalog, jawabAnamnesis, temuanPF, teksHasil, mulaiPasien2, aksiKatalog,
  hasilPenunjang2, skorKatalog, cekKatalog, cekPasien2, sesiCocok, vitalPasien, statusPasien, cariKatalog,
  rumusSkorKategori, rumusSkorTotal, ringkasPasien, urutanKe, vitalSetelah } = KL;

const ADA = { puskesmas: true, poli: true, igd: true };
// every searchable item needs ≥ 2 synonyms; the fixture fills generic ones where a test does not care
const isiSinonim = (kat) => {
  const t = kat.tindakan;
  for (const x of [...kat.anamnesis, ...kat.pf, ...kat.penunjang, ...t.stabilisasi, ...t.obat, ...t.prosedur, ...kat.edukasi]) x.sinonim = x.sinonim || [`${x.id} a`, `${x.id} b`];
  return kat;
};
const KAT = () => isiSinonim({
  anamnesis: [
    { id: "ku-onset", grup: "Keluhan utama", label: "Onset", aksi: "Tanyakan sejak kapan keluhan muncul", jawab: "Seperti tadi, Dok.", sinonim: ["sejak kapan", "mulai kapan", "since when"] },
    { id: "rs-batuk", grup: "Respirasi", label: "Batuk", aksi: "Tanyakan batuk", jawab: { dewasa: "Tidak batuk.", anak: "Anak tidak batuk.", bayi: "Bayi tidak batuk." }, sinonim: ["cough", "batuk berdahak"] },
    { id: "kb-rokok", grup: "Kebiasaan", label: "Merokok", aksi: "Tanyakan kebiasaan merokok", jawab: { dewasa: "Tidak merokok." }, sinonim: ["rokok", "smoking"] },
    { id: "rpd-dm", grup: "Riwayat penyakit dahulu", label: "Riwayat DM", aksi: "Tanyakan riwayat kencing manis", jawab: "Tidak ada, Dok.", sinonim: ["diabetes", "kencing manis", "gula"] },
  ],
  pf: [
    { id: "ttv-td", grup: "Tanda vital", label: "Tekanan darah", aksi: "Ukur TD", temuan: "TD {td} mmHg.", sinonim: ["tensi", "blood pressure", "TD"] },
    { id: "jt-ausk", grup: "Jantung", label: "Auskultasi jantung", aksi: "Auskultasi jantung", temuan: "BJ I–II reguler.", sinonim: ["bunyi jantung", "murmur", "heart sounds"] },
    { id: "pr-ausk", grup: "Paru", label: "Auskultasi paru", aksi: "Auskultasi paru", temuan: "Vesikuler, ronki -/-.", sinonim: ["ronki", "suara napas tambahan", "wheezing"] },
  ],
  penunjang: [
    { id: "gds", grup: "Bedside", sub: "Bedside", label: "GDS (glukometer)", tersedia: ADA, normal: { dewasa: "GDS 105 mg/dL", anak: "GDS 95 mg/dL", bayi: "GDS 85 mg/dL" }, rujukan: "< 200", konsistensi: "glukosa", sinonim: ["gula darah", "gula darah sewaktu", "blood sugar", "glukosa"] },
    { id: "gdp", grup: "Laboratorium", sub: "Gula darah", label: "GDP", tersedia: ADA, normal: "GDP 88 mg/dL", rujukan: "< 100", konsistensi: "glukosa", sinonim: ["gula darah puasa", "fasting glucose"] },
    { id: "hba1c", grup: "Laboratorium", sub: "Gula darah", label: "HbA1c", tersedia: ADA, normal: "HbA1c 5,2%.", rujukan: "< 5,7%", konsistensi: "glukosa", sinonim: ["A1c", "hemoglobin terglikasi"] },
    { id: "troponin", grup: "Laboratorium", sub: "Enzim jantung", label: "Troponin", tersedia: { puskesmas: false, poli: true, igd: true }, normal: "hs-troponin T 8 ng/L.", rujukan: "< 14", sinonim: ["enzim jantung", "trop T", "cardiac enzyme"] },
    { id: "dpl", grup: "Laboratorium", sub: "Hematologi", label: "DPL", tersedia: ADA, normal: { dewasa: { L: "Hb 15,0 g/dL; Ht 45%", P: "Hb 13,5 g/dL; Ht 40%" }, anak: "Hb 12,5 g/dL; Ht 37%", bayi: "Hb 11,5 g/dL; Ht 34%" }, rujukan: "Hb 13–17", sinonim: ["darah perifer lengkap", "darah lengkap", "CBC"] },
    { id: "ekg", grup: "Bedside", sub: "Bedside", label: "EKG 12 sadapan", tersedia: ADA, normal: "Irama sinus.", rujukan: "", sinonim: ["elektrokardiogram", "ECG", "rekam jantung"] },
  ],
  tindakan: {
    stabilisasi: [
      { id: "o2-nk", grup: "Oksigen", nama: "Oksigen nasal kanul", rute: ["inhalasi"], dosis: { dewasa: ["2 L/menit", "4 L/menit"], anak: ["1 L/menit"] } },
      { id: "mon-ekg", grup: "Monitoring", nama: "Monitor EKG" },
      { id: "iv-perifer", grup: "Akses vaskular", nama: "Pasang IV line perifer" },
      { id: "iv-kedua", grup: "Akses vaskular", nama: "Pasang IV line kedua" },
      { id: "cr-rl", grup: "Cairan", nama: "Ringer laktat", rute: ["IV"], dosis: { dewasa: ["500 mL guyur"] } },
    ],
    obat: [
      { id: "aspirin", golongan: "Kardio", nama: "Aspirin", rute: ["PO"], dosis: { dewasa: ["160–325 mg dikunyah", "80 mg ditelan"] }, sinonim: ["asam asetilsalisilat", "ASA", "asetosal"] },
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
  anamnesis: { "ku-onset": { jawab: "4 jam lalu.", kunci: true, tingkat: "kritis", alasan: "Onset menentukan reperfusi.", segmen: ["a/c1"] } },
  pf: { "jt-ausk": { temuan: "S3 gallop, TD {td}.", kunci: true, tingkat: "kritis", alasan: "Mencari tanda gagal jantung.", segmen: ["f/c1"] } },
  penunjang: { troponin: { hasil: "hs-troponin T 143 ng/L", kunci: true, tingkat: "kritis", alasan: "Marka nekrosis miokard.", segmen: ["p/c1"] }, gds: { hasil: "GDS 123 mg/dL" } },
  tindakan: {
    "o2-nk": { nilai: "benar", tingkat: "rekomendasi", dosis: "2 L/menit", alasan: "SpO2 93%." },
    aspirin: { nilai: "benar", tingkat: "kritis", dosis: "160–325 mg dikunyah", rute: "PO", alasan: "Antiplatelet." },
    isdn: { nilai: "benar", tingkat: "rekomendasi", dosis: "5 mg SL", rute: "SL", alasan: "Nitrat.", waktu: { maksAksi: 6, alasan: "Nyeri iskemik segera diatasi." } },
    ketorolak: { nilai: "berbahaya", alasan: "NSAID pada infark." },
  },
  konsul: { "sp-kardio": { nilai: "benar", tingkat: "kritis", urgensi: "cito", alasan: "STEMI." } },
  edukasi: {
    "peny-diagnosis": { kunci: true, tingkat: "rekomendasi", segmen: ["e/c1"] },
    "gh-rokok": { kunci: true, tingkat: "rekomendasi", segmen: ["e/c1"], detail: "Berhenti merokok total." },
    "obat-rutin": { nilai: "berbahaya", alasan: "Contoh override berbahaya." },
  },
  status: [
    { id: "awal", vital: V(93), deskripsi: "Nyeri berat.", transisi: [{ ke: "baik", dengan: ["o2-nk", "aspirin"] }, { ke: "syok", aksi: 6, tanpa: ["aspirin"] }] },
    { id: "baik", akhir: true, vital: V(98), deskripsi: "Membaik." },
    { id: "syok", akhir: true, vital: { td: "80/50", nadi: 48, napas: 32, suhu: 36.2, spo2: 85 }, deskripsi: "Syok." },
  ],
  diagnosis: {
    final: "stemi", dd: [{ id: "diseksi-aorta", tingkat: "kritis", alasan: "Pulsasi kanan-kiri sama." }], penyerta: [{ id: "hipertensi", tingkat: "rekomendasi", alasan: "Riwayat HT." }],
    pengecoh: { nstemi: "Ada elevasi ST." },
    klasifikasi: [{ tanya: "Kelas Killip?", opsi: [{ teks: "Killip I", alasan: "Ada S3." }, { teks: "Killip II", benar: true }, { teks: "Killip III", alasan: "Ronki hanya basal." }] }],
  },
  disposisi: { benar: "rujuk", penjelasan: { pulang: "Tidak aman.", "pulang-kontrol": "Terlalu ringan.", "rawat-inap": "Tanpa cath lab.", icu: "Belum perlu.", operasi: "Tidak ada indikasi." } },
  targetUrutan: [{ id: "t-trop", jenis: "penunjang", ref: "troponin", dalam: 1 }],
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

test("PF: templat vital diisi dari status; vital pada saat pemeriksaan mengikuti urutan aksi", () => {
  const { p, kat, ses } = run();
  assert.equal(temuanPF(p, kat, "ttv-td", V(93)), "TD 140/90 mmHg.");
  assert.equal(temuanPF(p, kat, "jt-ausk", V(93)), "S3 gallop, TD 140/90.");
  aksiKatalog(ses, p, kat, "pf", "ttv-td");
  aksiKatalog(ses, p, kat, "tindakan", "o2-nk");
  aksiKatalog(ses, p, kat, "tindakan", "aspirin");
  assert.equal(vitalSetelah(ses, p, 1).spo2, 93);
  assert.equal(vitalSetelah(ses, p, 3).spo2, 98);
});

test("cari: minimal 3 huruf, maksimal 6, kosong tanpa hasil", () => {
  const kat = KAT();
  assert.deepEqual(cariKatalog(kat.penunjang, ""), []);
  assert.deepEqual(cariKatalog(kat.penunjang, "gd"), []);
  const banyak = Array.from({ length: 20 }, (_, i) => ({ id: "x" + i, label: "Darah " + i, sinonim: ["a", "b"] }));
  assert.equal(cariKatalog(banyak, "darah").length, 6);
});

test("cari: singkatan, istilah awam, Inggris, dan salah ketik", () => {
  const kat = KAT(), id = (xs) => xs.map((x) => x.id);
  assert.equal(id(cariKatalog(kat.penunjang, "GDS"))[0], "gds");
  assert.equal(id(cariKatalog(kat.penunjang, "gula darah"))[0], "gds");
  assert.ok(id(cariKatalog(kat.penunjang, "sugar")).includes("gds"));
  assert.equal(id(cariKatalog(kat.penunjang, "troponon"))[0], "troponin");
  assert.equal(id(cariKatalog(kat.penunjang, "ECG"))[0], "ekg");
  assert.equal(id(cariKatalog(kat.pf, "ronki"))[0], "pr-ausk");
  assert.equal(id(cariKatalog(kat.pf, "suara napas tambahan"))[0], "pr-ausk");
  assert.equal(id(cariKatalog(kat.anamnesis, "riwayat DM"))[0], "rpd-dm");
  assert.equal(id(cariKatalog(kat.anamnesis, "merokok"))[0], "kb-rokok");
  assert.equal(id(cariKatalog(kat.anamnesis, "smoking"))[0], "kb-rokok");
  assert.equal(id(cariKatalog(kat.tindakan.obat, "asetosal"))[0], "aspirin");
  assert.deepEqual(cariKatalog(kat.penunjang, "zzzqqq"), []);
});

test("cari: setiap kata harus cocok; kata kerja umum diabaikan", () => {
  const kat = KAT(), id = (xs) => xs.map((x) => x.id);
  assert.deepEqual(id(cariKatalog(kat.pf, "auskultasi paru")), ["pr-ausk"]);
  assert.equal(id(cariKatalog(kat.anamnesis, "tanyakan batuk"))[0], "rs-batuk");
});

test("penunjang: hasil langsung keluar; hasil normal sesuai usia/jenis kelamin; tidak tersedia ditandai", () => {
  const { p, kat, ses } = run();
  assert.equal(hasilPenunjang2(ses, p, kat, "troponin").status, "belum");
  aksiKatalog(ses, p, kat, "penunjang", "troponin", { t: 40 });
  assert.equal(hasilPenunjang2(ses, p, kat, "troponin").status, "ada");
  assert.equal(teksHasil(p, kat, "troponin"), "hs-troponin T 143 ng/L");
  assert.equal(teksHasil(p, kat, "dpl"), "Hb 15,0 g/dL; Ht 45%");
  const pk = { ...PAS(), setting: "puskesmas" }, s2 = mulaiPasien2(pk, 0);
  aksiKatalog(s2, pk, kat, "penunjang", "troponin");
  assert.equal(hasilPenunjang2(s2, pk, kat, "troponin").status, "tidak-tersedia");
});

test("aksi: dihitung sekali per item, id tak dikenal diabaikan, log memakai timer asli dan nomor aksi", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset", { t: 12.4 });
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset", { t: 20 });
  aksiKatalog(ses, p, kat, "anamnesis", "tidak-ada", { t: 21 });
  aksiKatalog(ses, p, kat, "pf", "jt-ausk", { t: 65 });
  aksiKatalog(ses, p, kat, "dd", "stemi", { t: 70 });
  assert.equal(ses.aksi, 2);
  assert.deepEqual(ses.tanya, ["ku-onset"]);
  assert.deepEqual(ses.log.map((x) => [x.t, x.n, x.jenis, x.id]), [[12, 1, "anamnesis", "ku-onset"], [65, 2, "pf", "jt-ausk"], [70, undefined, "dd", "stemi"]]);
});

test("tindakan: dosis dan rute dicatat, status berpindah, entri menyimpan status baru", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "tindakan", "o2-nk", { dosis: "2 L/menit", rute: "inhalasi", t: 30 });
  assert.equal(ses.status, "awal");
  aksiKatalog(ses, p, kat, "tindakan", "aspirin", { dosis: "160–325 mg dikunyah", rute: "PO", t: 50 });
  assert.equal(ses.status, "baik");
  assert.equal(ses.tindakan[1].statusKe, "baik");
  assert.deepEqual(ses.riwayatStatus.at(-1), { id: "baik", t: 50, n: 2 });
  assert.equal(vitalPasien(ses, p).spo2, 98);
  assert.equal(statusPasien(ses, p).id, "baik");
});

test("status: aspirin belum diberikan setelah 6 aksi → syok (urutan aksi, bukan jam)", () => {
  const { p, kat, ses } = run();
  for (const id of ["ku-onset", "rs-batuk", "kb-rokok", "rpd-dm"]) aksiKatalog(ses, p, kat, "anamnesis", id);
  aksiKatalog(ses, p, kat, "pf", "ttv-td");
  assert.equal(ses.aksi, 5);
  assert.equal(ses.status, "awal");
  aksiKatalog(ses, p, kat, "pf", "jt-ausk");
  assert.equal(ses.status, "syok");
});

test("sesiCocok: sesi berjam simulasi (lama) atau kasus lain dibuang", () => {
  const p = PAS();
  assert.equal(sesiCocok(mulaiPasien2(p, 0), p), true);
  const lama = mulaiPasien2(p, 0);
  delete lama.aksi;
  lama.jam = 0;
  assert.equal(sesiCocok(lama, p), false);
  assert.equal(sesiCocok({ ...mulaiPasien2(p, 0), caseId: "k01" }, p), false);
  assert.equal(sesiCocok(null, p), false);
  assert.equal(mulaiPasien2(p, 0, 20).target, 20);
});

function main(ses, p, kat, opt = {}) {
  aksiKatalog(ses, p, kat, "penunjang", "troponin");
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset");
  aksiKatalog(ses, p, kat, "pf", "jt-ausk");
  aksiKatalog(ses, p, kat, "tindakan", "o2-nk", { dosis: "2 L/menit", rute: "inhalasi" });
  aksiKatalog(ses, p, kat, "tindakan", "aspirin", { dosis: opt.dosisAsa || "160–325 mg dikunyah", rute: "PO" });
  aksiKatalog(ses, p, kat, "tindakan", "isdn", { dosis: "5 mg SL", rute: opt.ruteIsdn || "SL" });
  aksiKatalog(ses, p, kat, "konsul", "sp-kardio", { cito: opt.cito !== false });
  for (const id of ["stemi", "diseksi-aorta", "hipertensi"]) aksiKatalog(ses, p, kat, "dd", id);
  aksiKatalog(ses, p, kat, "final", opt.final || "stemi");
  aksiKatalog(ses, p, kat, "kunci", "");
  aksiKatalog(ses, p, kat, "klas", "", { i: 0, teks: "Killip II" });
  aksiKatalog(ses, p, kat, "disposisi", opt.disposisi || "rujuk");
  for (const id of ["peny-diagnosis", "gh-rokok"]) aksiKatalog(ses, p, kat, "edukasi", id);
}

test("rumus skor kategori: (2 × kritis + rekomendasi) / (2 × total kritis + total rekomendasi) × 100 − penalti, minimal 0", () => {
  assert.equal(rumusSkorKategori([2, 2], [1, 2]), 83.3);
  assert.equal(rumusSkorKategori([1, 2], [0, 0]), 50);
  assert.equal(rumusSkorKategori([2, 2], [2, 2], 1), 95);
  assert.equal(rumusSkorKategori([2, 2], [2, 2], 9), 80); // unnecessary: −5 each, at most −20
  assert.equal(rumusSkorKategori([2, 2], [2, 2], 0, 1), 75);
  assert.equal(rumusSkorKategori([0, 2], [1, 2], 0, 1), 0);
  assert.equal(rumusSkorKategori([0, 0], [0, 0]), null);
});

test("rumus skor total: rata-rata kategori ber-item kunci, −10 diagnosis salah, −10 disposisi salah, 0–100", () => {
  assert.equal(rumusSkorTotal([100, 80, null], 0, true, true), 90);
  assert.equal(rumusSkorTotal([100, 80], 0, false, true), 80);
  assert.equal(rumusSkorTotal([100, 80], 5, false, false), 65);
  assert.equal(rumusSkorTotal([5], 0, false, false), 0);
  assert.equal(rumusSkorTotal([], 0, true, true), 0);
});

test("skor: permainan benar penuh = 100; kategori dipisah stabilisasi dan tindakan", () => {
  const { p, kat, ses } = run();
  main(ses, p, kat);
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.persen, 100);
  assert.deepEqual(Object.keys(s.kategori), ["anamnesis", "pf", "stabilisasi", "penunjang", "tindakan", "edukasi", "konsul", "dd"]);
  assert.deepEqual(s.kategori.stabilisasi.items.map((x) => x.id), ["o2-nk"]);
  assert.deepEqual(s.kategori.tindakan.items.map((x) => x.id).sort(), ["aspirin", "isdn"]);
  assert.equal(s.finalOk, true);
  assert.equal(s.disposisiOk, true);
  assert.deepEqual(s.target.map((x) => [x.ok, x.ke]), [[true, 1]]);
});

test("skor: kritis berbobot 2; dosis/rute/urutan salah = setengah kredit dan masalah tercatat", () => {
  const { p, kat, ses } = run();
  main(ses, p, kat, { dosisAsa: "80 mg ditelan", ruteIsdn: "PO" });
  const t = skorKatalog(ses, p, kat).kategori.tindakan;
  assert.deepEqual(t.kritis, { kena: 0.5, total: 1 });
  assert.deepEqual(t.rekomendasi, { kena: 0.5, total: 1 });
  assert.equal(t.persen, 50); // (2 × 0,5 + 0,5) / 3
  assert.deepEqual(t.items.map((x) => [x.id, x.masalah.map((m) => m.jenis)]), [["aspirin", ["dosis"]], ["isdn", ["rute"]]]);
});

test("skor: tidak perlu −5, berbahaya −25, urutan (maksAksi) dan target urutan", () => {
  const { p, kat, ses } = run();
  for (const id of ["rs-batuk", "kb-rokok", "rpd-dm"]) aksiKatalog(ses, p, kat, "anamnesis", id);
  aksiKatalog(ses, p, kat, "penunjang", "dpl");
  main(ses, p, kat);
  aksiKatalog(ses, p, kat, "penunjang", "gds");
  aksiKatalog(ses, p, kat, "tindakan", "iv-perifer");
  aksiKatalog(ses, p, kat, "tindakan", "ketorolak", { dosis: "30 mg IV", rute: "IV" });
  aksiKatalog(ses, p, kat, "tindakan", "pr-jahit");
  aksiKatalog(ses, p, kat, "konsul", "sp-bedah", { cito: false });
  const s = skorKatalog(ses, p, kat);
  assert.deepEqual(s.kategori.penunjang.tidakPerlu.map((x) => x.id), ["dpl"]);
  assert.equal(s.kategori.penunjang.persen, 95);
  assert.deepEqual(s.kategori.tindakan.berbahaya.map((x) => x.id), ["ketorolak"]);
  assert.deepEqual(s.kategori.tindakan.tidakPerlu.map((x) => x.id), ["pr-jahit"]);
  assert.deepEqual(s.kategori.tindakan.items.find((x) => x.id === "isdn").masalah.map((m) => m.jenis), ["waktu"]);
  assert.equal(s.kategori.konsul.persen, 95);
  assert.deepEqual(s.target.map((x) => [x.ok, x.ke]), [[false, 2]]);
  assert.equal(urutanKe(ses, "tindakan", "aspirin"), 2);
});

test("skor: kategori tanpa item kunci tetapi ada aksi tidak perlu → penalti langsung ke skor total", () => {
  const { p, kat, ses } = run();
  p.konsul = {};
  main(ses, p, kat);
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.kategori.konsul.persen, null);
  assert.equal(s.penaltiLepas, 5);
  assert.equal(s.persen, 95);
});

test("skor: DD wajib, penyerta, pengecoh, final dan klasifikasi; konsul elektif setengah; disposisi salah", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "dd", "nstemi");
  aksiKatalog(ses, p, kat, "final", "nstemi");
  aksiKatalog(ses, p, kat, "kunci", "");
  aksiKatalog(ses, p, kat, "klas", "", { i: 0, teks: "Killip I" });
  aksiKatalog(ses, p, kat, "konsul", "sp-kardio", { cito: false });
  aksiKatalog(ses, p, kat, "disposisi", "rawat-inap");
  const s = skorKatalog(ses, p, kat);
  assert.equal(s.finalOk, false);
  assert.deepEqual(s.kategori.dd.items.map((x) => [x.id, x.kredit]), [["diseksi-aorta", 0], ["hipertensi", 0]]);
  assert.deepEqual(s.kategori.dd.tidakPerlu.map((x) => [x.id, x.alasan, x.sebagai]), [["nstemi", "Ada elevasi ST.", "final"]]);
  assert.deepEqual(s.klas.map((x) => [x.ok, x.alasan]), [[false, "Ada S3."]]);
  assert.equal(s.kategori.konsul.items[0].kredit, 0.5);
  assert.deepEqual(s.kategori.konsul.items[0].masalah, [{ jenis: "urgensi", dipilih: "elektif", benar: "cito" }]);
  assert.equal(s.disposisiOk, false);
  assert.equal(s.disposisiAlasan, "Tanpa cath lab.");
});

test("ringkasan: sudah baik ≥ 80%; perlu diperbaiki maks 3, urut berbahaya → kritis terlewat → DD → kategori < 50%", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "tindakan", "iv-perifer");
  aksiKatalog(ses, p, kat, "tindakan", "ketorolak", { dosis: "30 mg IV", rute: "IV" });
  for (const id of ["peny-diagnosis", "gh-rokok"]) aksiKatalog(ses, p, kat, "edukasi", id);
  const r = ringkasPasien(skorKatalog(ses, p, kat));
  assert.deepEqual(r.baik, ["edukasi"]);
  assert.equal(r.perbaiki.length, 3);
  assert.deepEqual(r.perbaiki.map((x) => x.jenis), ["berbahaya", "kritis", "kritis"]);
  assert.equal(r.perbaiki[0].teks, "Ketorolak berbahaya: NSAID pada infark.");
  assert.equal(r.perbaiki[1].teks, "Tanyakan sejak kapan keluhan muncul terlewat: Onset menentukan reperfusi.");
  const { p: p2, kat: k2, ses: s2 } = run();
  main(s2, p2, k2);
  s2.dd.splice(s2.dd.indexOf("hipertensi"), 1);
  const r2 = ringkasPasien(skorKatalog(s2, p2, k2));
  assert.deepEqual(r2.perbaiki.map((x) => [x.jenis, x.id]), [["dd", "hipertensi"]]);
  assert.match(r2.perbaiki[0].teks, /^Hipertensi belum masuk differential: Riwayat HT\.$/);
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

test("cekKatalog: fixture bersih; nilai bayi kosong, id ganda, sinonim kurang ditolak", () => {
  assert.deepEqual(cekKatalog(KAT()).errors, []);
  const k = KAT();
  k.penunjang[0].normal = { dewasa: "GDS 105", anak: "GDS 95" };
  k.pf.push({ ...k.pf[0] });
  k.anamnesis[0].sinonim = ["satu"];
  delete k.tindakan.obat[1].sinonim;
  const e = cekKatalog(k).errors.join("\n");
  assert.match(e, /gds: hasil normal kosong untuk bayi/);
  assert.match(e, /pf: id ganda: ttv-td/);
  assert.match(e, /anamnesis ku-onset: butuh minimal 2 sinonim/);
  assert.match(e, /tindakan isdn: butuh minimal 2 sinonim/);
});

test("cekPasien2: fixture bersih", () => {
  assert.deepEqual(cekPasien2(PAS(), KAT(), KASUS()).errors, []);
});

test("cekPasien2: tingkat wajib di item kunci, kritis wajib beralasan, minimal 1 kritis di anamnesis/PF/penunjang", () => {
  const p = PAS();
  delete p.anamnesis["ku-onset"].tingkat;
  p.pf["jt-ausk"].tingkat = "rekomendasi";
  delete p.penunjang.troponin.alasan;
  p.penunjang.gds.tingkat = "kritis";
  delete p.diagnosis.dd[0].tingkat;
  p.konsul["sp-kardio"].tingkat = "penting";
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /anamnesis ku-onset: item kunci butuh tingkat/);
  assert.match(e, /penunjang troponin: item kritis tanpa alasan/);
  assert.match(e, /penunjang gds: tingkat hanya untuk item kunci/);
  assert.match(e, /diagnosis diseksi-aorta: item kunci butuh tingkat/);
  assert.match(e, /konsul sp-kardio: item kunci butuh tingkat/);
  assert.match(e, /anamnesis: minimal 1 item kritis/);
  assert.match(e, /pf: minimal 1 item kritis/);
});

test("cekPasien2: menit, maksMenit, dan targetWaktu lama ditolak; aksi dan target urutan divalidasi", () => {
  const p = PAS();
  p.status[0].transisi[1] = { ke: "syok", menit: 30, tanpa: ["aspirin"] };
  p.tindakan.isdn.waktu = { maksMenit: 10, alasan: "x" };
  p.targetWaktu = [];
  p.targetUrutan = [{ id: "t-x", jenis: "penunjang", ref: "dpl", dalam: 2 }, { id: "t-y", jenis: "tindakan", ref: "aspirin", dalam: 0 }];
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /status awal: transisi memakai menit/);
  assert.match(e, /isdn: waktu.maksMenit sudah diganti maksAksi/);
  assert.match(e, /targetWaktu sudah diganti targetUrutan/);
  assert.match(e, /target urutan t-x/);
  assert.match(e, /target urutan t-y/);
});

test("cekPasien2: id override tak dikenal, kunci penunjang tanpa hasil, dosis di luar katalog/kasus", () => {
  const p = PAS();
  p.anamnesis["xx-tidak"] = { jawab: "?" };
  p.penunjang.gdp = { kunci: true, tingkat: "rekomendasi", segmen: ["p/c1"] };
  p.tindakan.aspirin.dosis = "80 mg dikunyah";
  p.tindakan.isdn.dosis = "10 mg SL";
  p.diagnosis.dd.push({ id: "tidak-ada", tingkat: "rekomendasi", alasan: "x" });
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
  p.diagnosis.penyerta.push({ id: "dm2", tingkat: "rekomendasi", alasan: "x" });
  e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /grup glukosa: hba1c wajib di-override/);
});

test("cekPasien2: analit sama (Hb di DPL dan Hb POCT) wajib di-override bersama", () => {
  const k = KAT();
  k.penunjang.push({ id: "hb-poct", grup: "Bedside", sub: "Bedside", label: "Hb POCT", tersedia: ADA, normal: "Hb 14,8 g/dL", rujukan: "13–17", konsistensi: "hb", sinonim: ["a", "b"] });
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

test("cekPasien2: status yang dicapai lewat status perantara dianggap tercapai", () => {
  const p = PAS();
  p.status = [
    { id: "awal", vital: V(93), deskripsi: "Nyeri berat.", transisi: [{ ke: "baik", dengan: ["o2-nk", "aspirin"] }, { ke: "mid", dengan: ["o2-nk"] }] },
    { id: "baik", akhir: true, vital: V(98), deskripsi: "Membaik." },
    { id: "syok", akhir: true, vital: V(85), deskripsi: "Syok." },
    { id: "mid", vital: V(95), deskripsi: "Oksigen saja.", transisi: [{ ke: "syok", aksi: 8, tanpa: ["aspirin"] }] },
  ];
  assert.doesNotMatch(cekPasien2(p, KAT(), KASUS()).errors.join("\n"), /tidak bisa dicapai/);
});

test("katalog nyata: lengkap untuk tiap kelompok usia, bersinonim, dan tanpa error", () => {
  const dir = new URL("../data/katalog/", import.meta.url);
  const kat = Object.fromEntries(["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"]
    .map((m) => [m, JSON.parse(fs.readFileSync(new URL(m + ".json", dir), "utf8"))]));
  assert.deepEqual(cekKatalog(kat).errors, []);
  const ix = indeksKatalog(kat);
  assert.ok(ix.penunjang.size >= 80 && ix.diagnosis.size >= 250 && kat.tindakan.obat.length >= 150);
  assert.ok(kat.edukasi.filter((x) => !x.jenis).length >= 80 && kat.edukasi.filter((x) => x.jenis).length >= 30);
  // the examples from the brief resolve to the right item first
  const pertama = (xs, q) => (cariKatalog(xs, q)[0] || {}).id;
  assert.equal(pertama(kat.penunjang, "GDS"), "gds");
  assert.equal(pertama(kat.penunjang, "gula darah"), "gds");
  assert.ok(cariKatalog(kat.penunjang, "sugar").some((x) => x.id === "gds"));
  assert.ok(cariKatalog(kat.pf, "ronki").some((x) => x.id === "pr-auskultasi"));
  assert.ok(cariKatalog(kat.pf, "suara napas tambahan").some((x) => x.id === "pr-auskultasi"));
});

test("edukasi: sekali per butir, tercatat di log sebagai aksi", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "edukasi", "peny-diagnosis", { t: 30 });
  aksiKatalog(ses, p, kat, "edukasi", "peny-diagnosis");
  aksiKatalog(ses, p, kat, "edukasi", "hantu");
  assert.deepEqual(ses.edukasi, ["peny-diagnosis"]);
  assert.equal(ses.aksi, 1);
  assert.deepEqual(ses.log.map((l) => [l.jenis, l.id, l.t]), [["edukasi", "peny-diagnosis", 30]]);
});

test("skor edukasi: kunci terlewat beserta detail; mitos katalog tidak perlu; override berbahaya", () => {
  const { p, kat, ses } = run();
  aksiKatalog(ses, p, kat, "edukasi", "peny-diagnosis");
  for (const id of ["m-jamu", "obat-rutin", "b-tirah"]) aksiKatalog(ses, p, kat, "edukasi", id);
  const c = skorKatalog(ses, p, kat).kategori.edukasi;
  assert.deepEqual(c.items.map((x) => [x.id, x.kredit, x.detail || ""]), [["peny-diagnosis", 1, ""], ["gh-rokok", 0, "Berhenti merokok total."]]);
  assert.deepEqual(c.tidakPerlu.map((x) => [x.id, x.alasan]), [["m-jamu", "Tidak terbukti."], ["b-tirah", "Imobilisasi berisiko."]]);
  assert.deepEqual(c.berbahaya.map((x) => x.id), ["obat-rutin"]);
  assert.equal(c.persen, 15); // 50 − 10 − 25
});

test("cekKatalog edukasi: pengecoh tanpa alasan dan id ganda ditolak", () => {
  const kat = KAT();
  kat.edukasi.push({ id: "m-x", grup: "Obat", label: "X", teks: "X", jenis: "mitos", sinonim: ["a", "b"] }, { id: "gh-rokok", grup: "G", label: "R", teks: "R", sinonim: ["a", "b"] });
  const e = cekKatalog(kat).errors.join("\n");
  assert.match(e, /edukasi m-x: pengecoh tanpa alasan/);
  assert.match(e, /edukasi: id ganda: gh-rokok/);
});

test("cekPasien2 edukasi: id tak dikenal, tanpa kunci, kunci pada mitos, salah tanpa alasan", () => {
  const p = PAS();
  p.edukasi = { hantu: { kunci: true, tingkat: "rekomendasi" }, "m-jamu": { kunci: true, tingkat: "rekomendasi", segmen: ["e/c1"] }, "gh-rokok": { nilai: "salah" } };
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
  p.penunjang.gdp = { tersedia: false, kunci: true, tingkat: "rekomendasi", segmen: ["p/c1"], hasil: "GDP 90 mg/dL" };
  assert.equal(KL.tersediaPenunjang(p, kat, "gdp"), false);
  assert.equal(KL.tersediaPenunjang(p, kat, "troponin"), true);
  aksiKatalog(ses, p, kat, "penunjang", "gdp");
  assert.equal(hasilPenunjang2(ses, p, kat, "gdp").status, "tidak-tersedia");
  assert.ok(!cekPasien2(p, kat, KASUS()).errors.some((m) => /gdp/.test(m)));
});

test("skor: dosis alternatif yang diterima (dosisDiterima) dinilai benar", () => {
  const { p, kat, ses } = run();
  p.tindakan.aspirin.dosisDiterima = ["80 mg ditelan"];
  main(ses, p, kat, { dosisAsa: "80 mg ditelan" });
  const t = skorKatalog(ses, p, kat).kategori.tindakan;
  assert.deepEqual(t.items.map((x) => x.masalah), [[], []]);
  assert.equal(t.persen, 100);
});

test("cekPasien2: dosisDiterima harus ada di opsi dosis katalog dan hanya untuk dosis benar", () => {
  const p = PAS();
  p.tindakan.aspirin.dosisDiterima = ["40 mg"];
  p.tindakan.isdn.dosisDiterima = "5 mg SL";
  const e = cekPasien2(p, KAT(), KASUS()).errors.join("\n");
  assert.match(e, /aspirin: dosis diterima "40 mg" tidak ada di opsi dosis katalog/);
  assert.match(e, /isdn: dosisDiterima harus berupa daftar/);
});

test("skor konsul: urgensi di override dinilai; elektif yang diminta cito = setengah", () => {
  const { p, kat, ses } = run();
  p.konsul["sp-kardio"] = { nilai: "benar", tingkat: "kritis", urgensi: "elektif", alasan: "Stabil." };
  main(ses, p, kat);
  const k = skorKatalog(ses, p, kat).kategori.konsul;
  assert.deepEqual(k.items.map((x) => [x.id, x.kredit, x.urgensi, x.diminta]), [["sp-kardio", 0.5, "elektif", "cito"]]);
  assert.equal(k.persen, 50);
});

test("cekPasien2: urgensi konsul hanya cito atau elektif; field cito lama ditolak", () => {
  const p = PAS();
  p.konsul["sp-kardio"] = { nilai: "benar", tingkat: "kritis", urgensi: "segera", alasan: "STEMI." };
  p.konsul["sp-bedah"] = { nilai: "benar", tingkat: "rekomendasi", cito: true, alasan: "x" };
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

test("transisi aksi: dihitung sejak pasien masuk status saat ini", () => {
  const p = PAS(), kat = KAT();
  p.status = [
    { id: "awal", vital: V(93), deskripsi: "Awal.", transisi: [{ ke: "mid", dengan: ["o2-nk"] }] },
    { id: "mid", vital: V(95), deskripsi: "Mid.", transisi: [{ ke: "syok", aksi: 2, tanpa: ["aspirin"] }] },
    { id: "syok", akhir: true, vital: V(85), deskripsi: "Syok." },
  ];
  const ses = mulaiPasien2(p, 0);
  aksiKatalog(ses, p, kat, "anamnesis", "ku-onset");
  aksiKatalog(ses, p, kat, "anamnesis", "rs-batuk");
  aksiKatalog(ses, p, kat, "tindakan", "o2-nk");
  assert.equal(ses.status, "mid");
  aksiKatalog(ses, p, kat, "pf", "ttv-td");
  assert.equal(ses.status, "mid");
  aksiKatalog(ses, p, kat, "pf", "jt-ausk");
  assert.equal(ses.status, "syok");
});

test("prasyarat: obat/cairan IV ditolak sebelum IV line terpasang, tercatat di log tanpa menghitung aksi", () => {
  const p = PAS(), kat = KAT(), ses = mulaiPasien2(p, 0);
  assert.match(KL.prasyaratTindakan(ses, kat, "ketorolak", "IV"), /IV line belum terpasang/);
  assert.equal(KL.prasyaratTindakan(ses, kat, "isdn", "SL"), "");
  aksiKatalog(ses, p, kat, "tindakan", "ketorolak", { dosis: "30 mg IV", rute: "IV", t: 12 });
  aksiKatalog(ses, p, kat, "tindakan", "cr-rl", { dosis: "500 mL guyur" });
  aksiKatalog(ses, p, kat, "tindakan", "iv-kedua");
  assert.equal(ses.aksi, 0);
  assert.deepEqual(ses.tindakan, []);
  assert.deepEqual(ses.log.map((l) => [l.jenis, l.id]), [["tolak", "ketorolak"], ["tolak", "cr-rl"], ["tolak", "iv-kedua"]]);
  assert.equal(ses.log[0].t, 12);
  assert.match(ses.log[0].info, /IV line belum terpasang/);
  aksiKatalog(ses, p, kat, "tindakan", "iv-perifer");
  aksiKatalog(ses, p, kat, "tindakan", "ketorolak", { dosis: "30 mg IV", rute: "IV" });
  assert.deepEqual(ses.tindakan.map((x) => x.id), ["iv-perifer", "ketorolak"]);
  assert.equal(ses.aksi, 2);
});

test("prasyarat: IV line yang dipakai untuk obat IV tidak dihitung tidak perlu", () => {
  const p = PAS(), kat = KAT();
  const a = mulaiPasien2(p, 0);
  aksiKatalog(a, p, kat, "tindakan", "iv-perifer");
  assert.deepEqual(skorKatalog(a, p, kat).kategori.stabilisasi.tidakPerlu.map((x) => x.id), ["iv-perifer"]);
  aksiKatalog(a, p, kat, "tindakan", "cr-rl", { dosis: "500 mL guyur", rute: "IV" });
  assert.deepEqual(skorKatalog(a, p, kat).kategori.stabilisasi.tidakPerlu.map((x) => x.id), ["cr-rl"]);
});

test("wajib isi sebelum selesai: diagnosis final, tiap klasifikasi, disposisi", () => {
  const p = PAS(), kat = KAT(), ses = mulaiPasien2(p, 0);
  const generik = "Klasifikasi (setelah diagnosis dikunci)";
  assert.deepEqual(KL.kurangSelesai(ses, p), ["Diagnosis final", generik, "Disposisi"]);
  aksiKatalog(ses, p, kat, "dd", "stemi");
  aksiKatalog(ses, p, kat, "final", "stemi");
  aksiKatalog(ses, p, kat, "disposisi", "rujuk");
  assert.deepEqual(KL.kurangSelesai(ses, p), [generik]);
  aksiKatalog(ses, p, kat, "kunci", "");
  assert.deepEqual(KL.kurangSelesai(ses, p), ["Kelas Killip?"]);
  aksiKatalog(ses, p, kat, "klas", "", { i: 0, teks: "Killip I" });
  assert.deepEqual(KL.kurangSelesai(ses, p), []);
});

test("anti-spoiler: klasifikasi tertutup sebelum dikunci; kunci membekukan differential dan final", () => {
  const p = PAS(), kat = KAT(), ses = mulaiPasien2(p, 0);
  aksiKatalog(ses, p, kat, "kunci", "");
  assert.equal(KL.diagnosisTerkunci(ses), false, "tanpa diagnosis final tidak bisa dikunci");
  aksiKatalog(ses, p, kat, "dd", "stemi");
  aksiKatalog(ses, p, kat, "dd", "nstemi");
  aksiKatalog(ses, p, kat, "final", "stemi");
  aksiKatalog(ses, p, kat, "klas", "", { i: 0, teks: "Killip I" });
  assert.deepEqual(ses.klas, []);
  assert.ok(!KL.kurangSelesai(ses, p).some((x) => /Killip/.test(x)));
  aksiKatalog(ses, p, kat, "kunci", "");
  aksiKatalog(ses, p, kat, "final", "nstemi");
  aksiKatalog(ses, p, kat, "dd", "stemi");
  aksiKatalog(ses, p, kat, "dd", "diseksi-aorta");
  assert.equal(ses.final, "stemi");
  assert.deepEqual(ses.dd, ["stemi", "nstemi"]);
});

test("anti-spoiler: sesi lama dengan klasifikasi terisi dianggap terkunci, yang kosong tidak", () => {
  assert.equal(KL.diagnosisTerkunci({ final: "stemi", klas: ["Killip II"] }), true);
  assert.equal(KL.diagnosisTerkunci({ final: "stemi", klas: [] }), false);
  assert.equal(KL.diagnosisTerkunci({ final: "", klas: ["Killip II"] }), false);
});


test("anti-spoiler: teks sebelum diagnosis tidak menyebut diagnosis atau petunjuknya; kata dari vignette boleh", () => {
  const p = PAS(), kat = KAT(), k = KASUS();
  k.vignette = "Laki-laki dengan nyeri dada dan riwayat hipertensi.";
  assert.deepEqual(KL.cekBocor(k, p, kat, []), []);
  p.keterangan = "IGD; terapi STEMI tersedia.";
  k.bagian[0].komponen[0].label = "Kontak dan uji tuberkulin";
  const x = KL.cekBocor(k, p, kat, ["tuberkul", "tb"]);
  assert.equal(x.length, 2, x.join(" | "));
  assert.match(x[0], /keterangan/);
  assert.match(x[1], /a\/c1/);
});

test("skor proses: naik sejak anamnesis; differential, diagnosis, dan disposisi tidak mengubahnya", () => {
  const p = PAS(), kat = KAT(), ses = mulaiPasien2(p, 0);
  assert.equal(KL.skorProses(ses, p, kat), 0);
  const kunci = Object.entries(p.anamnesis).find(([, o]) => o.kunci)[0];
  aksiKatalog(ses, p, kat, "anamnesis", kunci);
  const sesudah = KL.skorProses(ses, p, kat);
  assert.ok(sesudah > 0, String(sesudah));
  for (const [j, id] of [["dd", "stemi"], ["dd", "nstemi"], ["final", "nstemi"], ["disposisi", "pulang"]]) aksiKatalog(ses, p, kat, j, id);
  assert.equal(KL.skorProses(ses, p, kat), sesudah);
});
