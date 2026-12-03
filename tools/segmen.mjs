// Segment (komponen) workflow for one case.
//   node tools/segmen.mjs dump kNN                 numbered lines of every section (to write a spec)
//   node tools/segmen.mjs terapkan tools/segmen/kNN.spec
//       apply the spec (tools/komponen.mjs format), validate, and update the case block in docs/laporan-segmen.md
// Spec = komponen.mjs format plus "% note" lines (report notes, may start with ⚠), placed after the section they belong to.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { muatKasus } from "./kasus.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const kasusDari = (id) => {
  const c = muatKasus(root).cases.find((x) => x.id === id);
  if (!c) throw new Error(`${id}: kasus tidak ditemukan`);
  return c;
};

function dump(id) {
  const c = kasusDari(id), out = [`@${id} ${c.stase} | ${c.vignette}`];
  for (const b of c.bagian) {
    if (!String(b.isi || "").trim()) { out.push(`\n#${b.id} [${b.jenis}] KOSONG`); continue; }
    out.push(`\n#${b.id} [${b.jenis}]${b.tambahan ? " TAMBAHAN" : ""} Q: ${b.tanya}`);
    b.isi.split("\n").forEach((l, i) => out.push(`${String(i).padStart(2)}|${l}`));
    out.push("poin: " + (b.poin || []).map((x) => `${x.id}=${x.t.slice(0, 50)}`).join(" ¦ "));
    if (b.catatan) out.push("CAT: " + b.catatan);
  }
  return out.join("\n");
}

const barisIsi = (s) => String(s || "").split("\n").filter((l) => l.trim() && !/^\s*\*\*[^*]+\*\*:?\s*$/.test(l)).length;

function terapkan(f) {
  const raw = fs.readFileSync(f, "utf8"), id = raw.match(/^@(\S+)/m)[1];
  const notes = [];
  let sec = "";
  const clean = raw.split("\n").filter((l) => {
    if (l.startsWith("#")) sec = l.slice(1).trim();
    if (l.startsWith("%")) { notes.push([sec, l.slice(1).trim()]); return false; }
    return true;
  }).join("\n");
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "segmen-")), `${id}.spec`);
  fs.writeFileSync(tmp, clean);
  console.log(execFileSync("node", [path.join(root, "tools/komponen.mjs"), tmp], { cwd: root, encoding: "utf8" }).trim());

  const c = kasusDari(id);
  let nSeg = 0, nTem = 0;
  const out = [];
  for (const b of c.bagian) {
    if (!b.komponen) continue;
    nSeg += b.komponen.length;
    nTem += b.komponen.reduce((a, k) => a + barisIsi(k.temuan), 0) + barisIsi(b.temuanBagian);
    const dipakai = new Set([...b.komponen.flatMap((k) => [k.isi, k.temuan]), b.temuanBagian].filter(Boolean).join("\n").split("\n").map((l) => l.trim()));
    const lepas = b.isi.split("\n").filter((l) => l.trim() && !dipakai.has(l.trim()));
    if (lepas.length) console.log(`  ${b.id} judul tidak dipakai: ${lepas.join(" ¦ ")}`);
    out.push(`- **${b.id}**${b.tambahan ? " (tambahan AI)" : ""}: ${b.komponen.map((k) => k.label + (k.temuan ? " (+temuan)" : "")).join(" · ")}${b.temuanBagian ? ` · temuanBagian ${barisIsi(b.temuanBagian)} baris` : ""}`);
    for (const [, n] of notes.filter(([s]) => s === b.id)) out.push(`  - ${n}`);
  }
  for (const [, n] of notes.filter(([s]) => !s).reverse()) out.unshift(`- ${n}`);
  const blok = `<!-- ${id} -->\n### ${id}: ${c.judul}\n\n${nSeg} segmen, ${nTem} baris temuan.\n\n${out.join("\n")}\n<!-- /${id} -->\n`;
  const rp = path.join(root, "docs/laporan-segmen.md");
  let r = fs.existsSync(rp) ? fs.readFileSync(rp, "utf8") : "# Laporan segmen\n";
  const re = new RegExp(`<!-- ${id} -->[\\s\\S]*?<!-- /${id} -->\\n`);
  r = re.test(r) ? r.replace(re, blok) : r.replace(/\n*$/, "\n\n") + blok;
  fs.writeFileSync(rp, r);

  let v;
  try { v = execFileSync("node", ["tools/validate.mjs"], { cwd: root, encoding: "utf8" }); } catch (e) { v = e.stdout; }
  console.log(`${id}: ${nSeg} segmen, ${nTem} baris temuan`);
  console.log(v.split("\n").filter((l) => l.includes(id + ":")).join("\n") || "(validator: tidak ada pesan untuk kasus ini)");
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "dump" && arg) console.log(dump(arg));
else if (cmd === "terapkan" && arg) terapkan(arg);
else { console.error("pakai: node tools/segmen.mjs dump kNN | terapkan tools/segmen/kNN.spec"); process.exit(1); }
