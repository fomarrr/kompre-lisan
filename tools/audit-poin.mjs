// Audits key points against their answers and the slide text. CLI:
//   node tools/audit-poin.mjs                      list findings
//   node tools/audit-poin.mjs --terapkan fix.json  apply fixes, relabel non-dose "dosis" points,
//                                                  write data and docs/laporan-audit.md
// fix.json: {perbaikan: [{kasus, bagian, poin, t?, q?, jenis?, masalah?} | {kasus, bagian, ganti: [lama, baru], catatan?, masalah?}],
//            dibiarkan: [{at, detail, alasan}]}
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { muatKasus, keJs } from "./kasus.mjs";

const norm = (s) => String(s || "").replace(/[‐-―−]/g, "-").replace(/ /g, " ");
const angkaNorm = (n) => (/^\d{1,3}(\.\d{3})+$/.test(n) ? n.replace(/\./g, "") : n.replace(",", "."));

// Numeric tokens (sign ignored), e.g. "2,5" -> "2.5", "100.000" -> "100000"
export function angka(teks) {
  return [...norm(teks).matchAll(/\d+(?:[.,]\d+)*/g)].map((m) => angkaNorm(m[0]));
}

const SATUAN = /\d\s*(mg|mcg|µg|μg|g|kg|ml|l|iu|ui|unit|u|kkal|kal|kcal|mmhg|mmol|meq|cc|cm|mm|tpm|puff|tetes|gtt)\b/gi;
const satuan = (teks) => [...norm(teks).matchAll(SATUAN)].map((m) => m[1].toLowerCase());
const SINONIM = { gram: "g", liter: "l", "tetes/menit": "tpm", kcal: "kkal" };
// Every unit word the answer uses, with or without a number in front (table headers, "2 liter")
function satuanIsi(isi) {
  const t = norm(isi).toLowerCase();
  const kata = new Set(t.match(/[a-zµμ°]+/g) || []);
  for (const [panjang, pendek] of Object.entries(SINONIM)) if (t.includes(panjang)) kata.add(pendek);
  return kata;
}

// Points whose numbers or units do not appear in the answer of the same section
export function poinTakCocok(b) {
  const nIsi = new Set(angka(b.isi)), sIsi = satuanIsi(b.isi);
  const out = [];
  for (const p of b.poin || []) {
    const hilang = [...new Set([...angka(p.t).filter((n) => !nIsi.has(n)), ...satuan(p.t).filter((s) => !sIsi.has(s))])];
    if (hilang.length) out.push({ poin: p.id, hilang });
  }
  return out;
}

const KOMENTAR = /\([^()]*\b(sumber|kemungkinan|mungkin|maksud(?:nya)?|tertulis|ditulis|tercantum|versi|slide|sic|typo|salah ketik|seharusnya|tampaknya|tidak jelas|terbaca)\b[^()]*\)|\(\?\)/gi;
// Compiler remarks inside answer or point text
export function komentar(teks) {
  return [...String(teks || "").matchAll(KOMENTAR)].map((m) => m[0]);
}

// Diet, calories, activity, targets, cut-offs, monitoring: not a drug/fluid/preparation dose
const BUKAN_OBAT = /komposisi|diet|serat|kolesterol|protein|lemak|karbohidrat|\bKH\b|kalori|kkal|\bkal\b|BB ideal|broca|status gizi|stres metabolik|aktivitas|olahraga|monitor|\bICS\b|garis|^air\b|\bASI\b|MPASI|mangkuk|makan|suhu ruang|kulkas|freezer/i;
const BAGIAN_GIZI = /gizi|nutrisi|kebutuhan|regimen|monitor|nonfarmako|asimpasi/;
const SEDIAAN = /\d\s*(mg|mcg|µg|iu|unit|ml|cc|tetes|puff)\b|\b(tab|tablet|kaps|sirup|salep|IV|IM|SC|oralit|vit(amin)?)\b/i;
const AMBANG = /bila eGFR|SaO2/i; // a drug named only as a cut-off
const OBAT = /metformin|acarbose|allopurinol|pencahar|psyllium|\bSU\b/i;
export function bukanDosis(p, b) {
  if (p.jenis !== "dosis") return false;
  if (AMBANG.test(p.t)) return true;
  if (OBAT.test(p.t)) return false;
  if (BUKAN_OBAT.test(p.t)) return true;
  return BAGIAN_GIZI.test(b.id) && !SEDIAAN.test(p.t);
}

// "+10–30" style tokens; only "+"/"±" count as signs because "-" doubles as a range dash
function token(teks) {
  const asli = String(teks || ""), t = norm(asli); // norm keeps string length, so indexes map back
  return [...t.matchAll(/(^|[\s(:;,=/])([+±]\s?)?(\d+(?:[.,]\d+)*(?:[ \t]*%?[ \t]*-[ \t]*\d+(?:[.,]\d+)*)*)/g)].map((m) => ({
    raw: asli.slice(m.index + m[1].length, m.index + m[0].length).trim(),
    tanda: (m[2] || "").trim(),
    nums: m[3].split(/[ \t]*%?[ \t]*-[ \t]*/).map(angkaNorm),
  }));
}
// "+"/"±" values in the answer that the slide text does not have ([] when the slide has no text).
// Plain numbers are not compared: many slides are images (tables, handwriting) without a text layer.
export function takAdaDiSlide(isi, slide) {
  if (!String(slide || "").trim()) return [];
  const signed = new Set(token(slide).filter((x) => x.tanda).map((x) => x.tanda + x.nums.join("-")));
  const out = [];
  for (const x of token(isi)) if (x.tanda && !signed.has(x.tanda + x.nums.join("-"))) out.push(x.raw);
  return [...new Set(out)];
}

// kasusList: [{id, bagian}] (public cases and private files may share an id). Mutates in place.
export function terapkanPerbaikan(kasusList, perbaikan) {
  const hasil = {}, diubah = new Set();
  const tambah = (k, m, n = 1) => ((hasil[k] ||= {})[m] = (hasil[k][m] || 0) + n);
  const cari = (fx) => {
    for (const k of kasusList.filter((x) => x.id === fx.kasus)) {
      const b = k.bagian.find((x) => x.id === fx.bagian);
      if (b) return b;
    }
    throw new Error(`${fx.kasus}/${fx.bagian}: bagian tidak ditemukan`);
  };
  for (const fx of perbaikan) {
    const b = cari(fx);
    if (fx.ganti) {
      const [lama, baru] = fx.ganti;
      if (!b.isi.includes(lama)) throw new Error(`${fx.kasus}/${fx.bagian}: teks tidak ditemukan: ${lama}`);
      b.isi = b.isi.replace(lama, baru);
      if (fx.catatan) b.catatan = (b.catatan ? b.catatan + " " : "") + fx.catatan;
      tambah(fx.kasus, fx.masalah || "komentar");
    } else {
      const p = (b.poin || []).find((x) => x.id === fx.poin);
      if (!p) throw new Error(`${fx.kasus}/${fx.bagian}/${fx.poin}: poin tidak ditemukan`);
      if (fx.t !== undefined) { p.t = fx.t; tambah(fx.kasus, fx.masalah || "angka"); }
      if (fx.q !== undefined) p.q = fx.q;
      if (fx.jenis !== undefined) { if (fx.jenis) p.jenis = fx.jenis; else delete p.jenis; tambah(fx.kasus, "jenis"); }
      diubah.add(`${fx.kasus}/${fx.bagian}/${fx.poin}`);
    }
  }
  for (const k of kasusList) for (const b of k.bagian) for (const p of b.poin || []) {
    if (!bukanDosis(p, b)) continue;
    p.jenis = "kriteria";
    tambah(k.id, "jenis");
    diubah.add(`${k.id}/${b.id}/${p.id}`);
  }
  for (const key of diubah) tambah(key.split("/")[0], "poin");
  return hasil;
}

function slideTeks(root) {
  const pdf = path.join(root, "source/Sitasi.pdf"), bin = path.join(root, "tools/bin/pdf");
  if (!fs.existsSync(pdf) || !fs.existsSync(bin)) return null;
  const run = (akhir) => spawnSync(bin, ["text", pdf, "1", String(akhir)], { maxBuffer: 64e6 });
  let r = run(9999);
  const maks = String(r.stdout).match(/\(1\.\.(\d+)\)/) || String(r.stderr).match(/\(1\.\.(\d+)\)/);
  if (maks) r = run(maks[1]); // the tool reports its page range when asked for too many
  const teks = r.stdout.toString("utf8");
  const hal = {};
  for (const s of teks.split(/^=== p(?=\d)/m).slice(1)) {
    const n = parseInt(s, 10);
    hal[n] = s.slice(s.indexOf("\n") + 1).replace(/^\[img\]$/gm, "").trim();
  }
  return hal;
}

function muatSemua(root) {
  const { cases } = muatKasus(root);
  const dir = path.join(root, "data-private/tambahan");
  const privat = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
    : [];
  return { cases, privat };
}

export function temuan(cases, privat, hal) {
  const out = [];
  const semua = [...cases.map((c) => [c, c.bagian, false]), ...privat.map((p) => [cases.find((c) => c.id === p.id), p.bagian, true])];
  for (const [c, bagian, isPrivat] of semua) {
    const halKasus = (b) => {
      if (!hal) return "";
      const n = [...Array(c.hal[1] - c.hal[0] + 1).keys()].map((i) => c.hal[0] + i).concat(b.sumberHal || []);
      return n.map((i) => hal[i] || "").join("\n");
    };
    for (const b of bagian) {
      const at = `${c.id}/${b.id}`;
      for (const x of poinTakCocok(b)) out.push({ at: `${at}/${x.poin}`, masalah: "angka", detail: x.hilang.join(", ") });
      for (const x of komentar(b.isi)) out.push({ at, masalah: "komentar", detail: x });
      for (const p of b.poin || []) {
        for (const x of komentar(p.t)) out.push({ at: `${at}/${p.id}`, masalah: "komentar", detail: x });
        if (bukanDosis(p, b)) out.push({ at: `${at}/${p.id}`, masalah: "jenis", detail: p.t });
      }
      if (!isPrivat && !b.tambahan) for (const x of takAdaDiSlide(b.isi, halKasus(b))) out.push({ at, masalah: "slide", detail: x });
    }
  }
  return out;
}

function tulisLaporan(root, hasil, sisa) {
  const jenis = ["angka", "komentar", "jenis", "slide"];
  const nama = { angka: "Angka/satuan poin ≠ jawaban", komentar: "Komentar penyusun", jenis: "Label dosis → kriteria", slide: "Tanda + tidak ada di slide" };
  const ids = Object.keys(hasil).sort();
  const sum = (m) => ids.reduce((a, k) => a + (hasil[k][m] || 0), 0);
  const baris = ids.map((k) => `| ${k} | ${jenis.map((m) => hasil[k][m] || 0).join(" | ")} | ${hasil[k].poin || 0} |`);
  const teks = [
    "# Laporan audit poin",
    "",
    "Dibuat oleh `node tools/audit-poin.mjs --terapkan <perbaikan.json>`. Jawaban (`isi`) dianggap benar karena salinan slide; poin disesuaikan dengan jawaban.",
    "",
    "Pemeriksaan:",
    "",
    "- **Angka/satuan**: setiap angka dan satuan di poin harus ada di jawaban bagian yang sama.",
    "- **Komentar penyusun**: `(sumber: …)`, `(kemungkinan …)`, `(slide …)`, `(?)` di jawaban atau poin dipindah ke `catatan`.",
    "- **Label jenis**: `dosis` hanya untuk obat, cairan, atau sediaan dengan dosis, rute, atau frekuensi. Diet, kalori, aktivitas, target, dan cut-off menjadi `kriteria`.",
    "- **Slide**: nilai bertanda `+`/`±` di jawaban dibandingkan dengan teks PDF halaman kasus. Angka biasa tidak dibandingkan karena banyak slide berupa gambar (tabel, tulisan tangan) tanpa lapisan teks.",
    "",
    "## Per jenis masalah",
    "",
    "| Masalah | Jumlah perubahan |",
    "|---|---|",
    ...jenis.map((m) => `| ${nama[m]} | ${sum(m)} |`),
    `| **Poin yang diubah** | **${sum("poin")}** |`,
    "",
    "Angka/satuan, komentar, dan slide dihitung per perubahan teks; label jenis per poin. Satu poin bisa terkena lebih dari satu masalah.",
    "",
    "## Per kasus",
    "",
    "| Kasus | Angka/satuan | Komentar | Label jenis | Slide | Poin diubah |",
    "|---|---|---|---|---|---|",
    ...baris,
    "",
    "## Sisa temuan (dibiarkan)",
    "",
    sisa.length ? sisa.map((x) => `- ${x.at} (${x.masalah}): ${x.detail}${x.alasan ? ` — ${x.alasan}` : ""}`).join("\n") : "Tidak ada.",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(root, "docs/laporan-audit.md"), teks);
}

function main(args) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const hal = slideTeks(root);
  const { cases, privat } = muatSemua(root);
  const i = args.indexOf("--terapkan");
  if (i < 0) {
    const t = temuan(cases, privat, hal);
    for (const x of t) console.log(`${x.masalah}\t${x.at}\t${x.detail}`);
    const n = (m) => t.filter((x) => x.masalah === m).length;
    console.log(`\n${t.length} temuan: angka ${n("angka")}, komentar ${n("komentar")}, jenis ${n("jenis")}, slide ${n("slide")}${hal ? "" : " (teks slide tidak tersedia)"}`);
    return;
  }
  const spec = JSON.parse(fs.readFileSync(args[i + 1], "utf8"));
  const perbaikan = spec.perbaikan || spec, dibiarkan = spec.dibiarkan || [];
  const hasil = terapkanPerbaikan([...cases, ...privat], perbaikan);
  for (const c of cases) fs.writeFileSync(path.join(root, "data/cases", `${c.id}.js`), keJs(c));
  for (const p of privat) fs.writeFileSync(path.join(root, "data-private/tambahan", `${p.id}.json`), JSON.stringify(p, null, 1) + "\n");
  const alasan = Object.fromEntries(dibiarkan.map((d) => [`${d.at}|${d.detail}`, d.alasan]));
  const sisa = temuan(cases, privat, hal).map((x) => ({ ...x, alasan: alasan[`${x.at}|${x.detail}`] }));
  tulisLaporan(root, hasil, sisa);
  console.log(`diterapkan ke ${Object.keys(hasil).length} kasus; sisa temuan ${sisa.length} (${sisa.filter((x) => !x.alasan).length} tanpa alasan)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
