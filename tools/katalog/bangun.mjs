// Builds data/katalog/*.json from the compact tables in tools/katalog/*.mjs.
//   node tools/katalog/bangun.mjs        write all catalogs, print counts, run cekKatalog
// The tables are the source of truth; edit them and rebuild, never edit the JSON by hand.
// Table syntax (one item per line, fields separated by " | ", "#" starts a comment line, "== Name" starts a group):
//   per-age values: "dewasa ;; anak ;; bayi" (missing parts reuse the previous one)
//   per-sex values: "L: … // P: …"
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { cekKatalog } = createRequire(import.meta.url)("../../js/core.js");

// Split a table into [group, fields[]] rows
export function baris(teks) {
  let grup = "";
  const out = [];
  for (const l of teks.split("\n")) {
    const s = l.trim();
    if (!s || s.startsWith("#")) continue;
    if (s.startsWith("==")) { grup = s.slice(2).trim(); continue; }
    out.push([grup, s.replace(/\s*\|\s*$/, "").split(" | ").map((x) => x.trim())]);
  }
  return out;
}
const perJk = (s) => {
  const m = s.match(/^L:\s*([\s\S]*?)\s*\/\/\s*P:\s*([\s\S]*)$/);
  return m ? { L: m[1], P: m[2] } : s;
};
// "a ;; b ;; c" -> {dewasa, anak, bayi}; a single value stays a string (valid for every age group)
export function perUsia(s) {
  const p = String(s || "").split(";;").map((x) => x.trim());
  if (p.length === 1) return perJk(p[0]);
  const [d, a = d, b = a] = p.map((x, i, arr) => x || arr[i - 1] || "");
  return { dewasa: perJk(d), anak: perJk(a || d), bayi: perJk(b || a || d) };
}
const SETTING = { p: "puskesmas", o: "poli", i: "igd" };
export const tersedia = (kode) => Object.fromEntries(Object.entries(SETTING).map(([k, v]) => [v, kode.includes(k)]));

const MODUL = ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"];

async function main() {
  const kat = {};
  for (const m of MODUL) kat[m] = (await import(`./${m}.mjs`)).default;
  const dir = path.join(root, "data/katalog");
  fs.mkdirSync(dir, { recursive: true });
  for (const m of MODUL) fs.writeFileSync(path.join(dir, `${m}.json`), JSON.stringify(kat[m], null, 1) + "\n");
  const n = (x) => (Array.isArray(x) ? x.length : Object.values(x).reduce((a, v) => a + (Array.isArray(v) ? v.length : 0), 0));
  for (const m of MODUL) console.log(`${m}: ${n(kat[m])}`);
  const t = kat.tindakan;
  console.log(`  (stabilisasi ${t.stabilisasi.length}, obat ${t.obat.length}, prosedur ${t.prosedur.length})`);
  const r = cekKatalog(kat);
  for (const w of r.warnings) console.log("peringatan: " + w);
  for (const e of r.errors) console.log("ERROR: " + e);
  console.log(`katalog: ${r.errors.length} error, ${r.warnings.length} peringatan`);
  if (r.errors.length) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
