// Shared helpers for migrating old-format patients to catalog format 2.
import fs from "node:fs";
import { createRequire } from "node:module";
export const ROOT = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");
const req = createRequire(import.meta.url);
export const KL = req(`${ROOT}/js/core.js`);
export const MODUL = ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"];
export function katalog() {
  return Object.fromEntries(MODUL.map((m) => [m, JSON.parse(fs.readFileSync(`${ROOT}/data/katalog/${m}.json`, "utf8"))]));
}
export const bacaLama = (id) => {
  const f = `${ROOT}/data/pasien/${id}.json`;
  const bak = new URL(`./${id}.old.json`, import.meta.url);
  if (!fs.existsSync(bak)) fs.copyFileSync(f, bak);
  return JSON.parse(fs.readFileSync(bak, "utf8"));
};
export function kasus(id) {
  const g = { window: {} };
  const src = fs.readFileSync(`${ROOT}/data/cases/${id}.js`, "utf8");
  new Function("window", src)(g.window);
  return g.window.KASUS[0];
}
const tok = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 2);
export function saran(teks, items, f) {
  const a = new Set(tok(teks));
  let best = null, sb = 0;
  for (const x of items) {
    const b = tok(f(x));
    const sc = b.filter((w) => a.has(w)).length / Math.sqrt(b.length + 1);
    if (sc > sb) { sb = sc; best = x; }
  }
  return best && sb > 0.3 ? best.id : "";
}
