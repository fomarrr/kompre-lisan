// Writes the phone-friendly review documents for the catalog:
//   docs/katalog-obat.md       drugs per class: route, adult and child dose chips, ⚠ notes
//   docs/katalog-penunjang.md  tests per group: normal value per age group and sex, reference range, time, availability
//   node tools/katalog/dokumen.mjs   (run after bangun.mjs; reads data/katalog/*.json)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const baca = (m) => JSON.parse(fs.readFileSync(path.join(root, "data/katalog", m + ".json"), "utf8"));

// Doses worth a second look. "jebakan" = a deliberately wrong chip kept as a distractor for a case.
export const CATATAN_OBAT = {
  ketorolak: "Chip \"10 mg PO\" tidak cocok dengan rute katalog (IV, IM).",
  morfin: "\"10 mg bolus IV cepat\" adalah jebakan (k07).",
  streptokinase: "\"250.000 unit bolus IV\" dan \"1,5 juta unit bolus IV cepat\" adalah jebakan (k07).",
  alteplase: "\"100 mg bolus IV cepat\" adalah jebakan.",
  metformin: "\"1 x 3.000 mg\" dan \"3 x 1.000 mg ac\" adalah jebakan (k01).",
  glimepiride: "\"1 mg\" mengikuti slide k01 (tanpa frekuensi). \"8 mg\" dan \"3 x 4 mg\" adalah jebakan.",
  simvastatin: "\"3 x 10 mg\" adalah jebakan (k01).",
  mgso4: "\"2 g IV bolus cepat\" adalah jebakan.",
  nifedipin: "\"10 mg SL\" adalah praktik usang (pengecoh), bukan anjuran.",
  kaptopril: "\"25 mg SL\" adalah praktik usang (pengecoh).",
  enoksaparin: "\"0,3 cc IV lalu 0,6 cc SC tiap 12 jam\" memakai volume tetap (setara 30 mg lalu 60 mg); cek terhadap BB pasien.",
  seftriakson: "\"250 mg IM dosis tunggal\" (gonore) adalah dosis lama; panduan baru 500 mg–1 g IM.",
  "insulin-rapid": "\"sliding scale\" bukan dosis; pertimbangkan diganti dosis konkret.",
  metoklopramid: "Dosis anak: tidak dianjurkan < 1 tahun; batasi lama pemakaian.",
  ctm: "Dosis anak: tidak dianjurkan < 2 tahun.",
  fondaparinux: "\"7,5 mg SC\" adalah dosis terapi VTE (BB 50–100 kg), bukan dosis SKA.",
  vitk: "Dosis anak \"2–3 mg IV\" perlu dicek sesuai usia dan indikasi.",
  diazepam: "Dosis IV anak tertulis 0,3–0,5 mg/kg; banyak panduan memakai 0,2–0,5 mg/kg.",
  "oat-kdt": "Dosis KDT anak hanya \"sesuai BB\"; belum ada chip per kelompok BB.",
  dhp: "Dosis anak hanya \"sesuai BB\"; belum ada chip per kelompok BB.",
  nistatin: "Dosis dewasa suspensi biasanya 4 x 4–6 mL (400.000–600.000 IU); chip 4 x 500.000 IU masih dalam rentang.",
};
export const CATATAN_PENUNJANG = {
  bilirubin: "Satu nilai untuk semua usia; neonatus fisiologis bisa jauh lebih tinggi. Kasus neonatus wajib meng-override.",
  dpl: "Nilai bayi (Hb 11,5) sesuai usia 6–12 bulan; neonatus normal Hb 14–20 g/dL. Kasus neonatus wajib meng-override.",
  "hb-poct": "Sama dengan DPL: nilai bayi untuk usia 6–12 bulan, bukan neonatus.",
  ttgo: "Hanya tersedia di poli; di puskesmas tidak bisa dipesan. Cek apakah sesuai keadaan setempat.",
  "cxr-ap": "Pencitraan tidak punya nilai rujukan, hanya deskripsi normal (berlaku untuk semua pencitraan).",
};

const sel = (s) => String(s || "–").replace(/\|/g, "/").replace(/\n/g, " ");

function dokObat(t) {
  const per = new Map();
  for (const x of t.obat) { if (!per.has(x.golongan)) per.set(x.golongan, []); per.get(x.golongan).push(x); }
  const n = Object.keys(CATATAN_OBAT).length;
  let s = `# Katalog obat (verifikasi)\n\nDibuat otomatis dari \`data/katalog/tindakan.json\` dengan \`node tools/katalog/dokumen.mjs\`; jangan diedit langsung.\n\n`;
  s += `${t.obat.length} obat dalam ${per.size} golongan. Kolom dewasa dan anak berisi chip dosis yang bisa dipilih di Mode Pasien (dosis umum, jebakan, dan dosis dari slide kasus). Dosis benar untuk tiap pasien ada di data kasus dan dicek ke jawaban kasus. ⚠ = perlu dicek (${n} obat).\n\n`;
  s += `Daftar golongan: ${[...per.keys()].join(" · ")}\n`;
  for (const [g, xs] of per) {
    s += `\n## ${g}\n\n| Obat | Rute | Dewasa | Anak |\n|---|---|---|---|\n`;
    for (const x of xs) {
      const d = x.dosis || {}, w = CATATAN_OBAT[x.id];
      s += `| ${w ? "⚠ " : ""}**${sel(x.nama)}** | ${sel((x.rute || []).join(", "))} | ${sel((d.dewasa || []).join("; "))} | ${sel((d.anak || []).join("; "))} |\n`;
    }
    const ws = xs.filter((x) => CATATAN_OBAT[x.id]);
    if (ws.length) s += `\n${ws.map((x) => `- ⚠ **${x.nama}**: ${CATATAN_OBAT[x.id]}`).join("\n")}\n`;
  }
  return s;
}

const SET = { puskesmas: "Puskesmas", poli: "Poli", igd: "IGD" };
function nilaiBaris(v) {
  if (typeof v === "string") return [`- Semua usia: ${v}`];
  if (v && ("L" in v || "P" in v)) return [`- L: ${v.L || "–"}`, `- P: ${v.P || "–"}`];
  const out = [];
  for (const k of ["dewasa", "anak", "bayi"]) {
    const x = v && v[k];
    const nama = k[0].toUpperCase() + k.slice(1);
    if (!x) continue;
    if (typeof x === "string") out.push(`- ${nama}: ${x}`);
    else out.push(`- ${nama} L: ${x.L || "–"}`, `- ${nama} P: ${x.P || "–"}`);
  }
  return out;
}
function dokPenunjang(xs) {
  const per = new Map();
  for (const x of xs) { const g = x.sub && x.sub !== x.grup ? `${x.grup}: ${x.sub}` : x.grup; if (!per.has(g)) per.set(g, []); per.get(g).push(x); }
  let s = `# Katalog penunjang (verifikasi)\n\nDibuat otomatis dari \`data/katalog/penunjang.json\` dengan \`node tools/katalog/dokumen.mjs\`; jangan diedit langsung.\n\n`;
  s += `${xs.length} pemeriksaan. Nilai di bawah adalah hasil normal default yang tampil bila kasus tidak meng-override. Usia: bayi < 1 tahun, anak 1–17 tahun, dewasa ≥ 18 tahun. ⚠ = perlu dicek.\n`;
  for (const [g, ys] of per) {
    s += `\n## ${g}\n`;
    for (const x of ys) {
      const ada = Object.entries(x.tersedia || {}).filter(([, v]) => v).map(([k]) => SET[k]).join(", ") || "tidak ada";
      const w = CATATAN_PENUNJANG[x.id];
      s += `\n**${w ? "⚠ " : ""}${x.label}** · ${x.waktuMenit} mnt · ${ada}\n${nilaiBaris(x.normal).join("\n")}\n${x.rujukan ? `- Rujukan: ${x.rujukan}\n` : ""}${w ? `- ⚠ ${w}\n` : ""}`;
    }
  }
  return s;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(path.join(root, "docs/katalog-obat.md"), dokObat(baca("tindakan")));
  fs.writeFileSync(path.join(root, "docs/katalog-penunjang.md"), dokPenunjang(baca("penunjang")));
  console.log("docs/katalog-obat.md, docs/katalog-penunjang.md ditulis");
}
