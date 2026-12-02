// Data checker. CLI: node tools/validate.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

export const BAKU = ["anamnesis", "pf", "pp", "diagnosis", "holistik", "tatalaksana", "edukasi", "pencegahan", "skdi"];
const JENIS_BAGIAN = [...BAKU, "lain"];
const BUTUH_Q = ["dosis", "kriteria", "algoritma"];
const ASAL = ["senior", "eksternal"];

function ganda(ids) {
  return ids.filter((id, i) => ids.indexOf(id) !== i);
}

// Insert private (unreviewed) sections after the id named in `setelah` (null = first). Input is not mutated.
export const { gabungTambahan } = createRequire(import.meta.url)("../js/core.js");
const { cekKomponen, punyaKomponen } = createRequire(import.meta.url)("../js/core.js");

// privat: {id: parsed data-private/tambahan/<id>.json}, or null when data-private/ is absent (public clone)
export function validateCases(cases, { root, files, namaTerlarang, privat = null }) {
  const errors = [], warnings = [];
  const ids = cases.map((c) => c.id);
  for (const id of ganda(ids)) errors.push(`${id}: id kasus ganda`);
  for (const id of files) if (!ids.includes(id)) errors.push(`${id}: ada di CASE_FILES tetapi datanya tidak ada`);
  for (const id of new Set(ids)) if (!files.includes(id)) errors.push(`${id}: data tidak terdaftar di CASE_FILES`);

  const seen = new Set(), tanpaKomponen = [];
  for (const c of cases) {
    if (seen.has(c.id)) continue; // duplicate already reported
    seen.add(c.id);
    const err = (m) => errors.push(`${c.id}: ${m}`);
    for (const k of ["id", "judul", "stase", "vignette"]) if (!c[k]) err(`field ${k} kosong`);
    const netral = (v, asli, nama, e) => {
      if (v === undefined) return;
      if (typeof v !== "string" || !v.trim()) e(`${nama} harus teks`);
      else if (v.trim() === String(asli || "").trim()) e(`${nama} sama dengan teks asli`);
    };
    netral(c.vignetteSimulasi, c.vignette, "vignetteSimulasi", err);
    if (!(c.noSumber === null || typeof c.noSumber === "string")) err("noSumber harus string atau null");
    if (!Array.isArray(c.hal) || c.hal.length !== 2) err("hal harus [awal, akhir]");
    const publik = c.bagian || [];
    const disembunyikan = c.bagianPrivat || [];
    const p = privat?.[c.id];
    let bagian = publik, privatCocok = true;
    if (disembunyikan.length && privat === null) warnings.push(`${c.id}: bagian privat tidak diperiksa (data-private tidak ada)`);
    else if (disembunyikan.length && !p) { err("data-private/tambahan tidak punya file untuk kasus ini"); privatCocok = false; }
    if (p) {
      const dikenal = new Set(publik.map((b) => b.id));
      for (const b of p.bagian) {
        if (!b.tambahan || b.ditinjau !== false) err(`${b.id}: bagian privat harus tambahan:true, ditinjau:false`);
        if (b.setelah !== null && !dikenal.has(b.setelah)) err(`${b.id}: setelah menunjuk id tak dikenal: ${b.setelah}`);
        dikenal.add(b.id);
      }
      const jenis = p.bagian.map((b) => b.jenis);
      if ([...jenis].sort().join() !== [...disembunyikan].sort().join()) err("bagianPrivat tidak sama dengan isi file privat");
      bagian = gabungTambahan(c, p).bagian;
    }
    for (const id of ganda(bagian.map((b) => b.id))) err(`id bagian ganda: ${id}`);
    const ada = new Set([...bagian.map((b) => b.jenis), ...(privatCocok ? disembunyikan : [])]);
    if (privatCocok) for (const j of BAKU) if (!ada.has(j)) err(`bagian baku tidak ada: ${j}`);

    const pakaiKomponen = bagian.some(punyaKomponen);
    if (!pakaiKomponen) tanpaKomponen.push(c.id);
    for (const b of bagian) {
      const e = (m) => err(`${b.id}: ${m}`);
      if (punyaKomponen(b)) {
        const k = cekKomponen(b);
        k.errors.forEach(e);
        for (const w of k.warnings) warnings.push(`${c.id}: ${b.id}: ${w}`);
      } else if (pakaiKomponen && String(b.isi || "").trim()) e("bagian berisi jawaban belum punya komponen");
      if (publik.includes(b) && b.tambahan && b.ditinjau === false) e("tambahan belum ditinjau tidak boleh di data publik");
      if (b.sumberHal !== undefined && !(Array.isArray(b.sumberHal) && b.sumberHal.length && b.sumberHal.every((h) => Number.isInteger(h) && h > 0))) e("sumberHal harus daftar nomor halaman");
      if (!JENIS_BAGIAN.includes(b.jenis)) e(`jenis tidak dikenal: ${b.jenis}`);
      netral(b.tanyaSimulasi, b.tanya, "tanyaSimulasi", e);
      if (b.tambahan) {
        if (typeof b.ditinjau !== "boolean") e("tambahan tanpa ditinjau (true/false)");
        if (!b.catatan) e("tambahan tanpa catatan");
      }
      const poin = b.poin || [];
      if (poin.length < 1 || poin.length > 15) e(`jumlah poin ${poin.length}, harus 1–15`);
      else if (poin.length < 5 && !b.tambahan && b.jenis !== "skdi") warnings.push(`${c.id}: ${b.id}: hanya ${poin.length} poin`);
      for (const id of ganda(poin.map((p) => p.id))) e(`id poin ganda: ${id}`);
      for (const p of poin) {
        if (p.jenis && !BUTUH_Q.includes(p.jenis)) e(`${p.id}: jenis poin tidak dikenal: ${p.jenis}`);
        else if (p.jenis && !p.q) e(`${p.id}: poin ${p.jenis} wajib punya q`);
      }
      for (const g of b.gambar || []) {
        if (!ASAL.includes(g.asal)) e(`gambar ${g.src}: asal harus senior atau eksternal`);
        else if (!g.src.startsWith("img/")) e(`gambar ${g.src}: harus di img/`);
        else if (!fs.existsSync(path.join(root, g.src))) e(`gambar tidak ada: ${g.src}`);
      }
    }
    const teks = JSON.stringify([c, p ?? null]).toLowerCase();
    for (const n of namaTerlarang) if (teks.includes(n.toLowerCase())) err(`memuat nama terlarang: ${n}`);
  }
  // Roll-out is per case: report the rest only once some case uses components
  if (tanpaKomponen.length && tanpaKomponen.length < seen.size) warnings.push(`${tanpaKomponen.length} kasus belum punya komponen: ${tanpaKomponen.join(", ")}`);
  return { errors, warnings };
}

// APP_VERSION, version.json and every ?v= must match (only once the app exists)
export function versionErrors(root) {
  const html = path.join(root, "index.html");
  if (!fs.existsSync(html)) return [];
  const src = fs.readFileSync(html, "utf8");
  const { version } = JSON.parse(fs.readFileSync(path.join(root, "version.json"), "utf8"));
  const found = [src.match(/APP_VERSION\s*=\s*['"]([^'"]+)/)?.[1], ...[...src.matchAll(/\?v=(\d{4}-\d\d-\d\d-\d+)/g)].map((m) => m[1])];
  return found.filter((v) => v !== version).map((v) => `versi tidak sama: ${v} vs version.json ${version}`);
}

function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const dir = path.join(root, "data/cases");
  const require = createRequire(import.meta.url);
  globalThis.window = {};
  const loadErrors = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort()) {
    try { require(path.join(dir, f)); } catch (e) { loadErrors.push(`${f}: gagal dimuat: ${e.message}`); }
  }
  const cases = window.KASUS || [];
  const namaFile = path.join(root, "source/nama-terlarang.txt");
  const namaTerlarang = fs.existsSync(namaFile)
    ? fs.readFileSync(namaFile, "utf8").split("\n").map((s) => s.trim()).filter(Boolean)
    : [];
  let privat = null;
  const dirPrivat = path.join(root, "data-private/tambahan");
  if (fs.existsSync(path.join(root, "data-private"))) {
    privat = {};
    for (const f of fs.existsSync(dirPrivat) ? fs.readdirSync(dirPrivat).filter((f) => f.endsWith(".json")) : []) {
      try { privat[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dirPrivat, f), "utf8")); }
      catch (e) { loadErrors.push(`${f}: JSON rusak: ${e.message}`); }
    }
  }
  const { errors, warnings } = validateCases(cases, { root, files: window.CASE_FILES || [], namaTerlarang, privat });
  if (!namaTerlarang.length) warnings.push("source/nama-terlarang.txt tidak ada: sapuan nama dilewati");
  const all = [...loadErrors, ...errors, ...versionErrors(root)];
  for (const w of warnings) console.log("peringatan: " + w);
  for (const e of all) console.log("ERROR: " + e);
  console.log(`${cases.length} kasus, ${all.length} error, ${warnings.length} peringatan`);
  process.exit(all.length ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
