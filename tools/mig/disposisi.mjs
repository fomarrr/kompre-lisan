// Apply case-specific (or short shared) ICU/surgery disposition reasons from disposisi.json.
// Used by conv.mjs and runnable alone: node tools/mig/disposisi.mjs [kNN ...]
import fs from "node:fs";
const TEKS = JSON.parse(fs.readFileSync(new URL("./disposisi.json", import.meta.url), "utf8"));
export function terapkan(p) {
  const d = p.disposisi, khusus = TEKS[p.id];
  if (!d || khusus === undefined && !TEKS._umum) return p;
  d.penjelasan = d.penjelasan || {};
  for (const k of ["icu", "operasi"]) {
    if (d.benar === k) continue;
    if (khusus && khusus[k]) d.penjelasan[k] = khusus[k];
    else if (!(p.id in TEKS && Object.keys(khusus).length === 0)) d.penjelasan[k] = TEKS._umum[k];
  }
  return p;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const root = new URL("../../data/pasien/", import.meta.url);
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(root).filter((f) => /^k\d+\.json$/.test(f)).map((f) => f.slice(0, -5));
  for (const id of ids) {
    const f = new URL(`${id}.json`, root), p = JSON.parse(fs.readFileSync(f, "utf8"));
    fs.writeFileSync(f, JSON.stringify(terapkan(p), null, 1) + "\n");
  }
}
