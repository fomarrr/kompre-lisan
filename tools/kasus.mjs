// Turns a terse case spec into data files. CLI: node tools/kasus.mjs <spec.txt>
// Format:
//   @id/@noSumber/@judul/@stase/@topik a, b/@hal A B/@vignette/@tanyaSumber a || b/@catatan/@laporan
//   #<id> <jenis> [+] [<hal,hal]     (+ = Claude addition, <.. = rearranged from other slides)
//   ? question
//   isi lines ... until a line "--"
//   * point [| question]   *d dosis, *k kriteria, *a algoritma
//   %s PAGE caption (senior, public)   %e PAGE caption (external, private)
//   !note
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const JENIS_POIN = { d: "dosis", k: "kriteria", a: "algoritma" };
const pad = (n) => String(n).padStart(3, "0");

export function parseSpec(teks) {
  const meta = {}, bagian = [];
  let key = null, b = null, diIsi = false;
  for (const [i, baris] of teks.split("\n").entries()) {
    if (diIsi) {
      if (baris === "--") { diIsi = false; b.isi = b.isi.join("\n").trim(); }
      else b.isi.push(baris);
      continue;
    }
    let m;
    if ((m = baris.match(/^#([\w-]+) (\w+)( \+)?(?: <([\d,]+))?\s*$/))) {
      b = { id: m[1], jenis: m[2], ...(m[3] && { tambahan: true, ditinjau: false }), ...(m[4] && { sumberHal: m[4].split(",").map(Number) }), tanya: "", isi: [], poin: [], gambar: [], catatan: "" };
      bagian.push(b); key = null;
    } else if (!b) {
      if ((m = baris.match(/^@(\w+) ?(.*)$/))) { key = m[1]; meta[key] = m[2]; }
      else if (key) meta[key] += "\n" + baris;
    } else if (!baris.trim()) {
      continue;
    } else if (baris.startsWith("? ") && !b.tanya) {
      b.tanya = baris.slice(2).trim(); diIsi = true;
    } else if ((m = baris.match(/^\*([dka]?) (.+)$/))) {
      const j = m[2].lastIndexOf(" | ");
      const p = { id: "p" + (b.poin.length + 1), t: (j < 0 ? m[2] : m[2].slice(0, j)).trim() };
      if (j >= 0) p.q = m[2].slice(j + 3).trim();
      if (m[1]) p.jenis = JENIS_POIN[m[1]];
      b.poin.push(p);
    } else if ((m = baris.match(/^%([se]) (\d+) (.+)$/))) {
      const asal = m[1] === "s" ? "senior" : "eksternal";
      b.gambar.push({ src: `${asal === "senior" ? "img" : "img-private"}/${meta.id.trim()}/p${pad(m[2])}.jpg`, asal, ket: m[3].trim() });
    } else if (baris.startsWith("!")) {
      b.catatan = (b.catatan + " " + baris.slice(1)).trim();
    } else {
      throw new Error(`baris ${i + 1} tidak dikenal: ${baris}`);
    }
  }
  if (diIsi) throw new Error(`bagian ${b.id}: isi tidak ditutup dengan "--"`);
  const v = (k) => { const s = (meta[k] || "").trim(); return s === "-" ? "" : s; };
  return {
    id: v("id"), noSumber: v("noSumber") || null, judul: v("judul"), stase: v("stase"),
    topik: v("topik").split(",").map((s) => s.trim()).filter(Boolean),
    hal: v("hal").split(/\s+/).map(Number), vignette: v("vignette"),
    pertanyaanSumber: v("tanyaSumber").split("||").map((s) => s.trim()).filter(Boolean),
    catatan: v("catatan"), bagian, laporan: v("laporan"),
  };
}

export function muatKasus(root) {
  const dir = path.join(root, "data/cases");
  const window = {};
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort()) {
    new Function("window", fs.readFileSync(path.join(dir, f), "utf8"))(window);
  }
  return { cases: window.KASUS || [], files: window.CASE_FILES || [] };
}

export function keJs(kasus) {
  const isi = [];
  const json = JSON.stringify(kasus, (k, v) => (k === "isi" ? `@@${isi.push(v) - 1}@@` : v), 1);
  const lit = (s) => "`" + s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`";
  return `(window.KASUS = window.KASUS || []).push(${json.replace(/"@@(\d+)@@"/g, (_, n) => lit(isi[n]))});\n`;
}

export function tulisKasus(root, spec) {
  const { laporan, bagian, ...meta } = spec;
  const publik = [], privat = [];
  bagian.forEach((b, i) => {
    if (b.tambahan && !b.ditinjau) privat.push({ ...b, setelah: i ? bagian[i - 1].id : null });
    else publik.push(b);
  });
  const kasus = { ...meta, ...(privat.length && { bagianPrivat: privat.map((b) => b.jenis) }), bagian: publik };
  fs.writeFileSync(path.join(root, "data/cases", `${spec.id}.js`), keJs(kasus));

  const filePrivat = path.join(root, "data-private/tambahan", `${spec.id}.json`);
  if (privat.length) {
    fs.mkdirSync(path.dirname(filePrivat), { recursive: true });
    fs.writeFileSync(filePrivat, JSON.stringify({ id: spec.id, bagian: privat }, null, 1) + "\n");
  } else fs.rmSync(filePrivat, { force: true });

  for (const d of ["img", "img-private"]) fs.rmSync(path.join(root, d, spec.id), { recursive: true, force: true });
  for (const g of bagian.flatMap((b) => b.gambar)) {
    fs.mkdirSync(path.join(root, path.dirname(g.src)), { recursive: true });
    fs.copyFileSync(path.join(root, "slides-private", path.basename(g.src)), path.join(root, g.src));
  }

  const ids = fs.readdirSync(path.join(root, "data/cases")).filter((f) => /^k\d+\.js$/.test(f)).map((f) => f.slice(0, -3)).sort();
  fs.writeFileSync(path.join(root, "data/cases/index.js"),
    `// Case ids in PDF order; each has data/cases/<id>.js\nwindow.CASE_FILES = ${JSON.stringify(ids)};\n`);
}

export function tulisLaporan(root, k) {
  const file = path.join(root, "docs/laporan-konversi.md");
  const kepala = "# Laporan konversi\n\nDibuat oleh `tools/kasus.mjs`, satu bagian per kasus.\n";
  const lama = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : kepala;
  const seksi = Object.fromEntries(lama.split(/^(?=## )/m).slice(1).map((s) => [s.slice(3).split(" ")[0], s.trim()]));
  const gambar = k.bagian.flatMap((b) => b.gambar.map((g) => `- \`${g.src}\` (${g.asal}): ${g.ket}`));
  const tambahan = k.bagian.filter((b) => b.tambahan).map((b) => b.id);
  const susun = k.bagian.filter((b) => b.sumberHal).map((b) => `${b.id} (hlm. ${b.sumberHal.join(", ")})`);
  const janggal = k.bagian.filter((b) => b.catatan && !b.tambahan).map((b) => `- ${b.id}: ${b.catatan}`);
  if (k.catatan) janggal.unshift(`- kasus: ${k.catatan}`);
  seksi[k.id] = [
    `## ${k.id} (no. sumber ${k.noSumber ?? "—"}, hlm. ${k.hal.join("–")}): ${k.judul}`,
    `Tambahan (privat, belum ditinjau): ${tambahan.join(", ") || "tidak ada"}`,
    susun.length ? `Disusun ulang dari slide lain: ${susun.join("; ")}` : "",
    "Gambar:\n" + (gambar.join("\n") || "- tidak ada"),
    k.laporan ? "Keputusan konversi:\n" + k.laporan : "",
    janggal.length ? "Kejanggalan sumber:\n" + janggal.join("\n") : "",
  ].filter(Boolean).join("\n\n");
  fs.writeFileSync(file, kepala + "\n" + Object.keys(seksi).sort().map((i) => seksi[i]).join("\n\n") + "\n");
}

export function centang(root, id) {
  const file = path.join(root, "docs/plan.md");
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(`- [ ] ${id} `, `- [x] ${id} `));
}

function main(files) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  for (const f of files) {
    const spec = parseSpec(fs.readFileSync(f, "utf8"));
    tulisKasus(root, spec);
    const r = spawnSync(process.execPath, [path.join(root, "tools/validate.mjs")], { encoding: "utf8" });
    console.log(r.stdout.split("\n").filter((l) => !l.startsWith("peringatan") || l.includes(spec.id + ":")).join("\n").trim());
    if (r.status !== 0) process.exit(1);
    tulisLaporan(root, spec);
    centang(root, spec.id);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
