// Mode Pasien data helpers. data/pasien/kNN.json is the source of truth; this file only makes writing one easier.
//   node tools/pasien.mjs cek kNN        check one patient file against its case (same checks as the validator)
//   node tools/pasien.mjs daftar         list the patient files and their row counts
// In a new script (e.g. in a scratch folder):
//   import { A, F, P, T, V, G, simpan } from "<repo>/tools/pasien.mjs";
//   simpan({ id: "k05", setting: "poli", akut: false, identitas: "…", keluhan: "…", pembuka: "…", vitalAwal: V("120/80", 80, 18, 36.6, 98),
//     anamnesis: [A("a-onset", "Onset", "Tanyakan onset", "Keluhan utama", "Sejak kapan?", "Sejak …", true, ["anamnesis/c1"])], … });
// Field meanings are in docs/design.md ("Mode Pasien"); rules for content are in docs/laporan-pasien.md and CLAUDE.md.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { muatKasus } from "./kasus.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { cekPasien } = createRequire(import.meta.url)("../js/core.js");
const tanpaKosong = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

// Rows: label (1–3 words, must not give the answer away) and aksi (the action text shown on the row)
export const A = (id, label, aksi, grup, tanya, jawab, kunci, segmen, alasan) => tanpaKosong({ id, label, aksi, grup, tanya, jawab, kunci, segmen, alasan });
export const F = (id, label, aksi, grup, nama, temuan, kunci, segmen, o = {}) => tanpaKosong({ id, label, aksi, grup, nama, temuan, kunci, segmen, gambar: o.gambar, alasan: o.alasan });
export const P = (id, label, aksi, grup, tes, waktuMenit, hasil, kunci, segmen, o = {}) =>
  tanpaKosong({ id, label, aksi, grup, tes, tersedia: o.tersedia !== false, waktuMenit, hasil, kunci, segmen, gambar: o.gambar, alasan: o.alasan });
// dosis: [[teks as written in the case answer, benar, label shown?], …]; respons: short reply when the status does not change
export const T = (id, label, aksi, nama, jenis, nilai, alasan, dosis = [], o = {}) => tanpaKosong({
  id, label, aksi, nama, jenis, nilai, alasan,
  dosisOpsi: dosis.map(([teks, benar, lbl]) => tanpaKosong({ teks, benar, label: lbl })),
  respons: o.respons, segmen: o.segmen });
export const V = (td, nadi, napas, suhu, spo2) => ({ td, nadi, napas, suhu, spo2 });
export const G = (...src) => src.map((s) => ({ src: s }));

const kasusDari = (id) => muatKasus(root).cases.find((c) => c.id === id);
const fileIndex = path.join(root, "data/pasien/index.js");
const bacaIndex = () => JSON.parse(fs.readFileSync(fileIndex, "utf8").match(/PASIEN_FILES\s*=\s*(\[[^\]]*\])/)[1]);

export function cek(p) {
  const r = cekPasien(p, kasusDari(p.id));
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
      console.log(`${i}\t${p.setting}\t${p.akut ? "akut" : "kronik"}\tanamnesis ${p.anamnesis.length}, pf ${p.pf.length}, pp ${p.pp.length}, tindakan ${p.tindakan.length}, status ${(p.status || []).length}`);
    }
  } else { console.error("pakai: node tools/pasien.mjs cek kNN | daftar"); process.exit(1); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
