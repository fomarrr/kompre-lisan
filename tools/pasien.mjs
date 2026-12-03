// Mode Pasien data helpers. data/pasien/kNN.json (format 2: overrides of catalog ids) is the source of truth.
//   node tools/pasien.mjs cek kNN        check one patient file against its case and the catalog (same checks as the validator)
//   node tools/pasien.mjs daftar         list the patient files and their key/treatment counts
//   node tools/pasien.mjs kasus kNN      compact view of the case (segment ids, full treatment/diagnosis answers)
// Schema in docs/design.md ("Mode Pasien"); catalog decisions in docs/laporan-katalog.md.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { muatKasus } from "./kasus.mjs";
import { muatKatalog, cekSatuPasien } from "./validate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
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
      const t = Object.values(p.tindakan || {}), n = (v) => t.filter((x) => x.nilai === v).length, k = (a) => Object.values(p[a] || {}).filter((x) => x.kunci).length;
      console.log(`${i}\t${p.setting}\t${p.akut ? "akut" : "kronik"}\tkunci anamnesis ${k("anamnesis")}, pf ${k("pf")}, penunjang ${k("penunjang")}; tindakan benar ${n("benar")}, netral ${n("netral")}, salah ${n("salah")}, berbahaya ${n("berbahaya")}; dd ${(p.diagnosis.dd || []).length}, penyerta ${(p.diagnosis.penyerta || []).length}, klasifikasi ${(p.diagnosis.klasifikasi || []).length}, status ${(p.status || []).length}`);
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
