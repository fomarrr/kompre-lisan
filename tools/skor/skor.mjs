// Score levels for Mode Pasien: every key item is "kritis" or "rekomendasi".
//   node tools/skor/skor.mjs dump kNN       list the case's key items (id, catalog name, existing reason) to write tools/skor/kNN.txt
//   node tools/skor/skor.mjs terapkan [kNN] apply tools/skor/kNN.txt (all specs when no id) to data/pasien/kNN.json
// Spec: one critical item per line, "<kategori> <id> | <one-sentence reason>"; "#" starts a comment.
//   kategori: anamnesis, pf, penunjang, edukasi, tindakan, konsul, dd (dd = differential or comorbid diagnosis).
//   The reason is required for anamnesis/pf/penunjang/edukasi; tindakan/konsul/dd keep their existing reason when none is given.
// Every other key item becomes "rekomendasi". The spec is the source of truth for tingkat: edit it and apply again.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const KAT = ["anamnesis", "pf", "penunjang", "edukasi", "tindakan", "konsul", "dd"];
const baca = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
const daftar = (x) => (Array.isArray(x) ? x : Object.values(x).filter(Array.isArray).flat());

function katalog() {
  const n = new Map();
  for (const m of ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "edukasi"])
    for (const x of daftar(baca(`data/katalog/${m}.json`))) n.set(`${m === "diagnosis" ? "dd" : m}:${x.id}`, x.aksi || x.teks || x.label || x.nama || x.id);
  return n;
}

// Key items of a patient as [kategori, id, object]
export function itemKunci(p) {
  const out = [];
  for (const a of ["anamnesis", "pf", "penunjang", "edukasi"]) for (const [id, o] of Object.entries(p[a] || {})) if (o.kunci) out.push([a, id, o]);
  for (const a of ["tindakan", "konsul"]) for (const [id, o] of Object.entries(p[a] || {})) if (o.nilai === "benar") out.push([a, id, o]);
  const d = p.diagnosis || {};
  for (const o of [...(d.dd || []), ...(d.penyerta || [])]) out.push(["dd", o.id, o]);
  return out;
}

export function bacaSpec(teks) {
  const m = new Map();
  for (const l of teks.split("\n")) {
    const s = l.trim();
    if (!s || s.startsWith("#")) continue;
    const [kepala, ...sisa] = s.split("|");
    const [kat, id] = kepala.trim().split(/\s+/);
    if (!KAT.includes(kat) || !id) throw new Error(`baris tidak sah: ${s}`);
    m.set(`${kat}:${id}`, sisa.join("|").trim());
  }
  return m;
}

export function terapkan(p, spec) {
  const kunci = itemKunci(p), ada = new Set(kunci.map(([k, id]) => `${k}:${id}`));
  for (const k of spec.keys()) if (!ada.has(k)) throw new Error(`${p.id}: ${k} bukan item kunci`);
  // non-key items carry no level
  for (const a of ["anamnesis", "pf", "penunjang", "edukasi", "tindakan", "konsul"]) for (const o of Object.values(p[a] || {})) delete o.tingkat;
  for (const [k, id, o] of kunci) {
    const key = `${k}:${id}`, kritis = spec.has(key), alasan = spec.get(key);
    o.tingkat = kritis ? "kritis" : "rekomendasi";
    if (["anamnesis", "pf", "penunjang", "edukasi"].includes(k)) {
      if (kritis && !alasan) throw new Error(`${p.id}: ${key} kritis tanpa alasan`);
      if (kritis) o.alasan = alasan; else delete o.alasan;
    } else if (kritis && alasan) o.alasan = alasan;
  }
  return p;
}

function main([cmd, id]) {
  if (cmd === "dump" && id) {
    const p = baca(`data/pasien/${id}.json`), n = katalog();
    console.log(`${id} final: ${n.get("dd:" + p.diagnosis.final)}${p.akut ? " (akut)" : ""}`);
    let kat = "";
    for (const [k, i, o] of itemKunci(p)) {
      if (k !== kat) console.log(`== ${(kat = k)}`);
      const al = o.alasan ? ` — ${o.alasan.slice(0, 90)}` : o.detail ? ` — [${o.detail.slice(0, 70)}]` : "";
      console.log(`${i} | ${n.get(`${k}:${i}`) || "?"}${o.dosis ? " " + o.dosis : ""}${o.urgensi ? " " + o.urgensi : ""}${al}`);
    }
  } else if (cmd === "terapkan") {
    const dir = path.join(root, "tools/skor");
    const ids = id ? [id] : fs.readdirSync(dir).filter((f) => /^k\d+\.txt$/.test(f)).map((f) => f.slice(0, -4)).sort();
    for (const i of ids) {
      const f = path.join(root, "data/pasien", `${i}.json`);
      const p = terapkan(baca(`data/pasien/${i}.json`), bacaSpec(fs.readFileSync(path.join(dir, `${i}.txt`), "utf8")));
      fs.writeFileSync(f, JSON.stringify(p, null, 1) + "\n");
      const c = itemKunci(p).filter(([, , o]) => o.tingkat === "kritis").length;
      console.log(`${i}: ${c} kritis dari ${itemKunci(p).length} item kunci`);
    }
  } else { console.error("pakai: node tools/skor/skor.mjs dump kNN | terapkan [kNN]"); process.exit(1); }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
