// Mode Pasien data helpers. data/pasien/kNN.json is the source of truth; this file only makes writing one easier.
//   node tools/pasien.mjs cek kNN        check one patient file against its case (same checks as the validator; format 1 and 2)
//   node tools/pasien.mjs daftar         list the patient files and their option counts
//   node tools/pasien.mjs kasus kNN      compact view of the case (segment ids, full treatment/diagnosis answers)
// In a new script (e.g. in a scratch folder):
//   import { A, F, P, T, X, V, G, DD, PG, KO, EK, EX, AO, simpan } from "<repo>/tools/pasien.mjs";
//   simpan({ id: "k05", setting: "poli", akut: false, identitas: "…", keluhan: "…", pembuka: "…", vitalAwal: V("120/80", 80, 18, 36.6, 98),
//     anamnesis: [A("a-onset", "Onset", "Tanyakan onset", "Keluhan utama", "Sejak kapan?", "Sejak …", true, ["anamnesis/c1"])], … });
// Field meanings are in docs/design.md ("Mode Pasien"); rules for content are in docs/laporan-pasien.md and CLAUDE.md.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { muatKasus } from "./kasus.mjs";
import { muatKatalog, cekSatuPasien } from "./validate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { opsiDiagnosis } = createRequire(import.meta.url)("../js/core.js");
const tanpaKosong = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

// Rows: label (1–3 words, must not give the answer away) and aksi (the action text shown on the row)
export const A = (id, label, aksi, grup, tanya, jawab, kunci, segmen, alasan) => tanpaKosong({ id, label, aksi, grup, tanya, jawab, kunci, segmen, alasan });
export const F = (id, label, aksi, grup, nama, temuan, kunci, segmen, o = {}) => tanpaKosong({ id, label, aksi, grup, nama, temuan, kunci, segmen, gambar: o.gambar, alasan: o.alasan });
export const P = (id, label, aksi, grup, tes, waktuMenit, hasil, kunci, segmen, o = {}) =>
  tanpaKosong({ id, label, aksi, grup, tes, tersedia: o.tersedia !== false, waktuMenit, hasil, kunci, segmen, gambar: o.gambar, alasan: o.alasan });
// Treatments: grup = oksigen|cairan|obat|prosedur|monitoring|rujukan. dosis: [[teks as written in the case answer, benar, alasan, jebakan, label], …];
// a wrong dose needs alasan (jebakan: mg-mcg|dewasa-anak|harian-perkali|rute|frekuensi|dosis). o: {tipe, respons, segmen, waktu: {setelah[], maksMenit, alasan}}
export const T = (id, label, aksi, nama, grup, nilai, alasan, dosis = [], o = {}) => tanpaKosong({
  id, label, aksi, nama, grup, nilai, tipe: o.tipe, alasan,
  dosisOpsi: dosis.map(([teks, benar, als, jebakan, lbl]) => tanpaKosong({ teks, benar: !!benar, label: lbl || undefined, alasan: als || undefined, jebakan: jebakan || undefined })),
  waktu: o.waktu, respons: o.respons, segmen: o.segmen });
// Distractor treatment without doses: tipe = segolongan|kontraindikasi|berlebihan|usang|waktu|lain
export const X = (id, label, aksi, nama, grup, nilai, tipe, alasan, respons) => T(id, label, aksi, nama, grup, nilai, alasan, [], { tipe, respons });
// Diagnosis options: DD from the slide, distractors (jenis = lookalike|derajat|komplikasi|lain), classification options
export const DD = (teks, alasan) => ({ teks, alasan });
export const PG = (teks, jenis, alasan) => ({ teks, jenis, alasan });
export const KO = (teks, benar, alasan) => tanpaKosong({ teks, benar: !!benar, alasan });
// Education: EK key point (segmen optional), EX distractor (jenis = mitos|keliru|berlebihan)
export const EK = (id, teks, segmen, alasan) => tanpaKosong({ id, teks, kunci: true, segmen, alasan });
export const EX = (id, teks, jenis, alasan) => ({ id, teks, kunci: false, jenis, alasan });
// Disposition reasons: jenis = tepat|ringan|berlebihan|lain
export const AO = (teks, benar, jenis, alasan) => tanpaKosong({ teks, benar: !!benar, jenis, alasan });
export const V = (td, nadi, napas, suhu, spo2) => ({ td, nadi, napas, suhu, spo2 });
export const G = (...src) => src.map((s) => ({ src: s }));

const kasusDari = (id) => muatKasus(root).cases.find((c) => c.id === id);
const fileIndex = path.join(root, "data/pasien/index.js");
const bacaIndex = () => JSON.parse(fs.readFileSync(fileIndex, "utf8").match(/PASIEN_FILES\s*=\s*(\[[^\]]*\])/)[1]);

export function cek(p) {
  const r = cekSatuPasien(p, kasusDari(p.id), muatKatalog(root));
  for (const w of r.warnings) console.log("peringatan: " + w);
  for (const e of r.errors) console.log("ERROR: " + e);
  return r;
}

// Check, write data/pasien/<id>.json and register it in data/pasien/index.js. Refuses to write a file with errors.
export function simpan(p) {
  const r = cek(p);
  if (r.errors.length) throw new Error(`${p.id}: ${r.errors.length} error, tidak disimpan`);
  fs.writeFileSync(path.join(root, "data/pasien", `${p.id}.json`), JSON.stringify(p, null, 1) + "\n");
  const ids = [...new Set([...bacaIndex(), p.id])].sort();
  fs.writeFileSync(fileIndex, fs.readFileSync(fileIndex, "utf8").replace(/PASIEN_FILES\s*=\s*\[[^\]]*\]/, `PASIEN_FILES = ${JSON.stringify(ids)}`));
  console.log(`${p.id}: disimpan`);
}

function main([cmd, id]) {
  if (cmd === "cek" && id) {
    const p = JSON.parse(fs.readFileSync(path.join(root, "data/pasien", `${id}.json`), "utf8"));
    const r = cek(p);
    console.log(`${id}: ${r.errors.length} error, ${r.warnings.length} peringatan`);
    process.exit(r.errors.length ? 1 : 0);
  } else if (cmd === "daftar") {
    for (const i of bacaIndex()) {
      const p = JSON.parse(fs.readFileSync(path.join(root, "data/pasien", `${i}.json`), "utf8"));
      if (p.format === 2) {
        const t = Object.values(p.tindakan || {}), n = (v) => t.filter((x) => x.nilai === v).length, k = (a) => Object.values(p[a] || {}).filter((x) => x.kunci).length;
        console.log(`${i}\t${p.setting}\t${p.akut ? "akut" : "kronik"}\tformat 2: kunci anamnesis ${k("anamnesis")}, pf ${k("pf")}, penunjang ${k("penunjang")}; tindakan benar ${n("benar")}, netral ${n("netral")}, salah ${n("salah")}, berbahaya ${n("berbahaya")}; dd ${(p.diagnosis.dd || []).length}, penyerta ${(p.diagnosis.penyerta || []).length}, klasifikasi ${(p.diagnosis.klasifikasi || []).length}, status ${(p.status || []).length}`);
        continue;
      }
      const n = (v) => p.tindakan.filter((x) => x.nilai === v).length;
      console.log(`${i}\t${p.setting}\t${p.akut ? "akut" : "kronik"}\tanamnesis ${p.anamnesis.length}, pf ${p.pf.length}, pp ${p.pp.length}, tindakan ${p.tindakan.length} (benar ${n("benar")}, netral ${n("netral")}, salah ${n("salah")}, berbahaya ${n("berbahaya")}), diagnosis ${opsiDiagnosis(p).length}${p.diagnosis.klasifikasi ? " + klasifikasi" : ""}, edukasi ${p.edukasi.length}, status ${(p.status || []).length}`);
    }
  } else if (cmd === "kasus" && id) {
    // compact view of a case for writing its patient: segment ids for anamnesis/PF/PP, full answers elsewhere
    const c = kasusDari(id), pendek = (t, n) => (t.length > n ? t.slice(0, n) + "…" : t).replace(/\n/g, " / ");
    console.log(`${c.id} · ${c.stase} · ${c.judul}\n${c.vignette}${c.catatan ? "\nCATATAN: " + c.catatan : ""}`);
    for (const b of c.bagian) {
      console.log(`\n## ${b.id} [${b.jenis}] ${b.tanya || ""}${b.tambahan ? " (TAMBAHAN AI)" : ""}`);
      const rinci = !["anamnesis", "pf", "pp"].includes(b.jenis);
      for (const k of b.komponen || []) console.log(`- ${b.id}/${k.id} ${k.label}: ${rinci ? (k.isi || "").replace(/\n/g, " / ") : pendek(k.isi || "", 160)}${k.temuan ? " || TEMUAN: " + pendek(k.temuan, rinci ? 400 : 220) : ""}`);
      if (b.temuanBagian) console.log(`  TEMUAN BAGIAN: ${pendek(b.temuanBagian, 400)}`);
      if ((b.gambar || []).length) console.log(`  GAMBAR: ${b.gambar.map((g) => `${g.src} (${pendek(g.ket || "", 60)})`).join("; ")}`);
      if (b.catatan) console.log(`  CATATAN: ${b.catatan}`);
    }
  } else { console.error("pakai: node tools/pasien.mjs cek kNN | daftar | kasus kNN"); process.exit(1); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
