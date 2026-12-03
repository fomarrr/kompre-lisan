// Builds data/katalog/*.json from the compact tables in tools/katalog/*.mjs.
//   node tools/katalog/bangun.mjs        write all catalogs, print counts, run cekKatalog
// The tables are the source of truth; edit them and rebuild, never edit the JSON by hand.
// tools/katalog/dosis-kasus.json adds dose chips taken from the case slides ({id: {dewasa: [], anak: []}}): the right dose of
// a case and its wrong-dose distractors, so every case's key dose is a chip.
// Table syntax (one item per line, fields separated by " | ", "#" starts a comment line, "== Name" starts a group):
//   per-age values: "dewasa ;; anak ;; bayi" (missing parts reuse the previous one)
//   per-sex values: "L: … // P: …"
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { cekKatalog, normDosis } = createRequire(import.meta.url)("../../js/core.js");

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

export function tambahDosis(t, file) {
  if (!fs.existsSync(file)) return;
  const tambah = JSON.parse(fs.readFileSync(file, "utf8"));
  const semua = new Map([...t.stabilisasi, ...t.obat, ...t.prosedur].map((x) => [x.id, x]));
  for (const [id, d] of Object.entries(tambah)) {
    const x = semua.get(id);
    if (!x) throw new Error(`dosis-kasus: id tak dikenal ${id}`);
    for (const k of ["dewasa", "anak"]) for (const c of d[k] || []) {
      x.dosis = x.dosis || { dewasa: [] };
      const ada = x.dosis[k] || (x.dosis[k] = []);
      if (!ada.some((y) => normDosis(y) === normDosis(c))) ada.push(c);
    }
  }
}

// Merge tools/katalog/sinonim/<modul>.txt ("id | a; b; c") into the catalog items' sinonim (union, original first)
export function tambahSinonim(kat, dir) {
  for (const m of Object.keys(kat)) {
    const file = path.join(dir, `${m}.txt`);
    if (!fs.existsSync(file)) continue;
    const x = kat[m];
    const semua = new Map((Array.isArray(x) ? x : Object.values(x).filter(Array.isArray).flat()).map((y) => [y.id, y]));
    for (const l of fs.readFileSync(file, "utf8").split("\n")) {
      const s = l.trim();
      if (!s || s.startsWith("#")) continue;
      const [id, daftar = ""] = s.split("|").map((y) => y.trim());
      const it = semua.get(id);
      if (!it) throw new Error(`sinonim/${m}: id tak dikenal ${id}`);
      const ada = it.sinonim || [];
      const kunci = new Set(ada.map((y) => y.toLowerCase()));
      for (const w of daftar.split(";").map((y) => y.trim()).filter(Boolean)) {
        if (!kunci.has(w.toLowerCase())) { ada.push(w); kunci.add(w.toLowerCase()); }
      }
      it.sinonim = ada;
    }
  }
}

const MODUL = ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"];

async function main() {
  const kat = {};
  for (const m of MODUL) kat[m] = (await import(`./${m}.mjs`)).default;
  tambahDosis(kat.tindakan, path.join(root, "tools/katalog/dosis-kasus.json"));
  tambahSinonim(kat, path.join(root, "tools/katalog/sinonim"));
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
