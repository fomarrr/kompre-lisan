// Applies review decisions exported from "Mode tinjau" (tinjauan.json).
// Approved sections move from data-private/tambahan/<id>.json into data/cases/<id>.js with ditinjau:true.
// "ubah" decisions are only listed. Afterwards the validator runs.
// CLI: node tools/terapkan-tinjauan.mjs <tinjauan.json>
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { muatKasus, keJs } from "./kasus.mjs";
import { gabungTambahan } from "./validate.mjs";

export function terapkan(root, tinjauan) {
  if (!tinjauan || tinjauan.v !== 1 || !Array.isArray(tinjauan.items)) throw new Error("tinjauan.json tidak dikenali");
  const { cases } = muatKasus(root);
  const out = { dipindah: [], diubah: [], dilewati: [] };
  const setuju = new Map();
  for (const it of tinjauan.items) {
    const key = `${it.caseId}/${it.bagianId}`;
    if (it.status === "ubah") out.diubah.push({ key, catatan: it.catatan || "" });
    else if (it.status === "setuju") (setuju.get(it.caseId) || setuju.set(it.caseId, new Set()).get(it.caseId)).add(it.bagianId);
  }
  for (const [caseId, ids] of setuju) {
    const kasus = cases.find((c) => c.id === caseId);
    const file = path.join(root, "data-private/tambahan", `${caseId}.json`);
    if (!kasus || !fs.existsSync(file)) { ids.forEach((b) => out.dilewati.push(`${caseId}/${b}`)); continue; }
    const privat = JSON.parse(fs.readFileSync(file, "utf8"));
    const privIds = new Set(privat.bagian.map((b) => b.id));
    for (const b of ids) if (!privIds.has(b)) out.dilewati.push(`${caseId}/${b}`);
    // Work on the merged order so every section keeps its place.
    const urut = gabungTambahan(kasus, privat).bagian.map((b) => {
      if (!privIds.has(b.id)) return { b, publik: true };
      const { setelah, ...rest } = b;
      return ids.has(b.id) ? { b: { ...rest, ditinjau: true }, publik: true, baru: true } : { b: rest, publik: false };
    });
    const publik = [], sisa = [];
    urut.forEach((x, i) => {
      if (x.publik) { publik.push(x.b); if (x.baru) out.dipindah.push(`${caseId}/${x.b.id}`); }
      else sisa.push({ ...x.b, setelah: i ? urut[i - 1].b.id : null });
    });
    const { bagianPrivat, ...meta } = kasus;
    const baru = { ...meta, ...(sisa.length && { bagianPrivat: sisa.map((b) => b.jenis) }), bagian: publik };
    fs.writeFileSync(path.join(root, "data/cases", `${caseId}.js`), keJs(baru));
    if (sisa.length) fs.writeFileSync(file, JSON.stringify({ id: caseId, bagian: sisa }, null, 1) + "\n");
    else fs.rmSync(file);
  }
  return out;
}

function main() {
  const arg = process.argv[2];
  if (!arg) { console.log("Pakai: node tools/terapkan-tinjauan.mjs <tinjauan.json>"); process.exit(2); }
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const res = terapkan(root, JSON.parse(fs.readFileSync(arg, "utf8")));
  console.log(`Dipindah ke data/cases (ditinjau:true): ${res.dipindah.length}`);
  res.dipindah.forEach((k) => console.log("  + " + k));
  if (res.diubah.length) { console.log(`Perlu diubah (tetap privat): ${res.diubah.length}`); res.diubah.forEach((d) => console.log(`  ~ ${d.key}${d.catatan ? ": " + d.catatan : ""}`)); }
  if (res.dilewati.length) { console.log(`Dilewati (tidak ditemukan): ${res.dilewati.length}`); res.dilewati.forEach((k) => console.log("  ? " + k)); }
  const v = spawnSync(process.execPath, [path.join(root, "tools/validate.mjs")], { stdio: "inherit" });
  process.exit(v.status || 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
