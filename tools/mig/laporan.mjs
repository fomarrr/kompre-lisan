// Writes docs/laporan-katalog.md: catalog counts, items added during the migration (diff against ids-awal.json),
// per-case migration notes (laporan.json) and the ⚠ list. Run: node tools/mig/laporan.mjs
import fs from "node:fs";
const ROOT = new URL("../../", import.meta.url);
const baca = (p) => JSON.parse(fs.readFileSync(new URL(p, ROOT), "utf8"));
const MOD = ["anamnesis", "pf", "penunjang", "tindakan", "konsul", "diagnosis", "disposisi", "edukasi"];
const kat = Object.fromEntries(MOD.map((m) => [m, baca(`data/katalog/${m}.json`)]));
const awal = baca("tools/mig/ids-awal.json"), lap = baca("tools/mig/laporan.json");
const daftar = (m) => (m === "tindakan" ? [...kat.tindakan.stabilisasi.map((x) => ({ ...x, tab: "stabilisasi" })), ...kat.tindakan.obat.map((x) => ({ ...x, tab: "obat" })), ...kat.tindakan.prosedur.map((x) => ({ ...x, tab: "prosedur" }))] : kat[m]);
const nama = (x) => x.nama || x.label || x.teks || x.id;
const NAMA_MOD = { anamnesis: "Anamnesis", pf: "Pemeriksaan fisik", penunjang: "Penunjang", tindakan: "Tindakan", konsul: "Konsul", diagnosis: "Diagnosis", disposisi: "Disposisi", edukasi: "Edukasi" };
const pasien = fs.readdirSync(new URL("data/pasien/", ROOT)).filter((f) => /^k\d+\.json$/.test(f)).sort().map((f) => baca(`data/pasien/${f}`));
const o = [];
o.push("# Laporan katalog Mode Pasien", "", "Katalog dibangun dengan `node tools/katalog/bangun.mjs`; ringkasan obat dan penunjang di `docs/katalog-obat.md` dan `docs/katalog-penunjang.md`. Laporan ini ditulis ulang oleh `node tools/mig/laporan.mjs`. **⚠ = keputusan yang perlu dicek pemilik.**", "");
o.push("## Jumlah item", "", "| Katalog | Item | Ditambah saat migrasi |", "|---|---|---|");
for (const m of MOD) {
  const xs = daftar(m), baru = awal[m] ? xs.filter((x) => !awal[m].includes(x.id)).length : 0;
  if (m === "tindakan") for (const t of ["stabilisasi", "obat", "prosedur"]) { const ys = xs.filter((x) => x.tab === t); o.push(`| tindakan: ${t} | ${ys.length} | ${ys.filter((x) => !awal.tindakan.includes(x.id)).length} |`); }
  else o.push(`| ${m} | ${xs.length} | ${awal[m] ? baru : "–"} |`);
}
o.push("", `Semua ${pasien.length} kasus memakai format katalog (\`format: 2\`); dukungan format lama sudah dihapus dari aplikasi, validator, dan tools.`, "");
o.push("## Mekanisme yang ditambahkan", "",
  "- `dosisDiterima`: dosis lain yang juga dinilai benar (k24 diazepam 5 mg; k26 epinefrin 0,01 mg/kg).",
  "- `catatanDosis`: aturan dosis yang dijelaskan di debrief (k24 aturan BB; k26 dosis maksimal).",
  "- `dosisDiluarSlide`: dosis kunci yang sengaja ditulis tidak persis teks slide, dengan alasan; validator memberi peringatan, bukan error (k26).",
  "- Konsul `urgensi` `cito`/`elektif` menggantikan field `cito`; konsul benar dengan urgensi salah bernilai setengah dan tampil di debrief.",
  "- Alasan disposisi ICU/operasi spesifik kasus (`tools/mig/disposisi.json`); kasus rawat jalan memakai teks pendek yang sama.", "");
o.push("## ⚠ Keputusan umum", "",
  "- ⚠ Daftar obat, penunjang, dan diagnosis disusun AI dari Fornas dan SKDI tanpa verifikasi per item. Dosis di chip katalog bukan kunci; kunci tetap dosis di data kasus yang dicek ke `data/cases`.",
  "- ⚠ Chip katalog dinilai dengan mencocokkan tulisan. Chip yang artinya sama dengan dosis kasus tetapi beda tulisan akan dinilai salah, jadi beberapa chip katalog diseragamkan dengan tulisan slide (parasetamol, diazepam, epinefrin, difenhidramin, metilprednisolon, NaCl, morfin anak; asetazolamid).",
  "- ⚠ Rujukan dinilai lewat konsul (spesialis tujuan + urgensi). Aturan urutan (mis. rujuk setelah stabilisasi) tidak bisa dibawa konsul, jadi opsi lama \"rujuk sebelum X\" dibuang dan diwakili target waktu tindakan X.",
  "- ⚠ Obat benar yang dosisnya tidak tertulis di slide tidak dinilai dosisnya (peringatan validator \"obat benar tanpa dosis benar\").",
  "- ⚠ Beberapa nilai normal pengisi ditambahkan agar grup konsistensi lengkap (GDS, DPL); dicatat per kasus.",
  "- ⚠ Hasil default katalog bersifat normal; kasus wajib meng-override item yang relevan.",
  "- ⚠ Data pasien dimuat dengan `fetch`, jadi Mode Pasien hanya jalan lewat http(s). Riwayat pasien hanya di perangkat ini.", "");
for (const k of ["_urgensi", "_disposisi"]) if (lap[k]) { o.push(`### ${k === "_urgensi" ? "Urgensi konsul" : "Disposisi"}`, "", ...lap[k].map((x) => `- ${x}`), ""); }
o.push("## Item katalog yang ditambahkan saat migrasi", "");
for (const m of MOD) {
  if (!awal[m]) continue;
  const baru = daftar(m).filter((x) => !awal[m].includes(x.id));
  if (!baru.length) continue;
  o.push(`**${NAMA_MOD[m]}** (${baru.length}): ${baru.map((x) => `${nama(x)} (\`${x.id}\`)`).join(", ")}`, "");
}
const semuaW0 = [];
const BUANG = [/^chip dosis baru/, /^hb-poct otomatis/, /^penjelasan disposisi umum/];
o.push("## Catatan per kasus", "", "k01 dan k07 dimigrasi lebih dulu dengan skrip sendiri (`tools/mig/k01.mjs`, `k07.mjs`); catatan migrasinya di bawah, keputusan isi klinisnya di arsip `docs/laporan-pasien.md`.", "");
const awalK = fs.readFileSync(new URL("tools/mig/laporan-k01-k07.md", ROOT), "utf8").trim();
o.push(awalK, "");
for (const m of awalK.matchAll(/^### (k\d+)[^\n]*\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)) for (const x of m[2].split("\n")) if (x.startsWith("- ⚠")) semuaW0.push(`${m[1]}: ${x.replace(/^- ⚠\s*/, "")}`);
const semuaW = [...semuaW0];
for (const p of pasien) {
  const n = (lap[p.id] || []).filter((x) => !BUANG.some((r) => r.test(x)));
  if (!n.length) continue;
  o.push(`### ${p.id}: ${p.keluhan}`, "", ...n.map((x) => `- ${x}`), "");
  for (const x of n) if (x.includes("⚠")) semuaW.push(`${p.id}: ${x.replace(/^⚠\s*/, "")}`);
}
o.push("## Daftar ⚠ per kasus", "", ...semuaW.map((x) => `- ⚠ ${x}`), "");
fs.writeFileSync(new URL("docs/laporan-katalog.md", ROOT), o.join("\n"));
console.log(`docs/laporan-katalog.md ditulis (${semuaW.length} ⚠ kasus)`);
