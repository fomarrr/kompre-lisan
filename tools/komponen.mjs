// Splits section answers into components by line numbers, so the text stays verbatim.
// CLI: node tools/komponen.mjs <spec.txt> ...
// Spec:  @k01                      case
//        #<bagianId>               section
//        Label | 0-3+7 | p1,p2     lines of `isi` (0-based, inclusive; + joins ranges) and related point ids
//        ! kalimat                 part of the section `catatan` that belongs to the component above
// Public sections are written to data/cases, private ones to data-private/tambahan.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { muatKasus, keJs } from "./kasus.mjs";

const { cekKomponen } = createRequire(import.meta.url)("../js/core.js");

// Mutates the sections named in the spec text (without the @case line).
export function susunKomponen(bagian, spec) {
  let b = null;
  const disentuh = new Set();
  for (const baris of spec.split("\n")) {
    if (!baris.trim()) continue;
    if (baris.startsWith("#")) {
      b = bagian.find((x) => x.id === baris.slice(1).trim());
      if (!b) throw new Error(`${baris}: bagian tidak ditemukan`);
      b.komponen = [];
      disentuh.add(b);
    } else if (baris.startsWith("! ")) {
      b.komponen.at(-1).catatan = baris.slice(2).trim();
    } else {
      const [label, rentang, poin = ""] = baris.split("|").map((s) => s.trim());
      const semua = b.isi.split("\n");
      const isi = rentang.split("+").map((r) => {
        const [a, z = a] = r.split("-").map(Number);
        return semua.slice(a, z + 1).join("\n").replace(/^\n+|\s+$/g, "");
      }).join("\n");
      b.komponen.push({ id: "c" + (b.komponen.length + 1), label, isi, poin: poin.split(",").map((s) => s.trim()).filter(Boolean) });
    }
  }
  for (const x of disentuh) {
    const { errors } = cekKomponen(x);
    if (errors.length) throw new Error(`${x.id}: ${errors.join("; ")}`);
  }
}

function main(files) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const { cases } = muatKasus(root);
  for (const f of files) {
    for (const blok of fs.readFileSync(f, "utf8").split(/^@/m).filter((s) => s.trim())) {
      const id = blok.slice(0, blok.indexOf("\n")).trim();
      const kasus = cases.find((c) => c.id === id);
      if (!kasus) throw new Error(`${id}: kasus tidak ditemukan`);
      const filePrivat = path.join(root, "data-private/tambahan", `${id}.json`);
      const privat = fs.existsSync(filePrivat) ? JSON.parse(fs.readFileSync(filePrivat, "utf8")) : { bagian: [] };
      const semua = [...kasus.bagian, ...privat.bagian];
      susunKomponen(semua, blok.slice(blok.indexOf("\n") + 1));
      fs.writeFileSync(path.join(root, "data/cases", `${id}.js`), keJs(kasus));
      if (privat.bagian.length) fs.writeFileSync(filePrivat, JSON.stringify(privat, null, 1) + "\n");
      console.log(`${id}: ${semua.map((b) => `${b.id} ${(b.komponen || []).length}`).join(", ")}`);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
