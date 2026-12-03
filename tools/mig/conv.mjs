// node conv.mjs kNN — migrate data/pasien/kNN.json (old format) to catalog format 2 using mig/kNN.spec.mjs
// Spec mapping strings: "old=new" pairs; new = id | id1,id2 | - (drop) | TTV (pf: all vital-sign items) |
//   @sp-x (tindakan → konsul; "!" suffix = urgensi cito, otherwise elektif) | id:nilai (edukasi/tindakan grade override)
import fs from "node:fs";
import { execSync } from "node:child_process";
import { ROOT, KL, bacaLama, katalog, kasus } from "./lib.mjs";
import { terapkan as disposisiKhusus } from "./disposisi.mjs";

const id = process.argv[2];
const spec = (await import(new URL(`./${id}.spec.mjs`, import.meta.url))).default;
execSync("node tools/katalog/bangun.mjs > /dev/null", { cwd: ROOT, stdio: "inherit" });
const o = bacaLama(id), kat = katalog(), ix = KL.indeksKatalog(kat), k = kasus(id);
const err = [], info = [];
const peta = (s) => {
  const m = new Map();
  for (const tkn of String(s || "").split(/\s+/).filter(Boolean)) {
    const i = tkn.indexOf("=");
    if (i < 1) { err.push(`token rusak: ${tkn}`); continue; }
    m.set(tkn.slice(0, i), tkn.slice(i + 1));
  }
  return m;
};
const uni = (a, b) => [...new Set([...(a || []), ...(b || [])])];
const TTV = ["ttv-td", "ttv-nadi", "ttv-napas", "ttv-suhu", "ttv-spo2"];

function sasaran(area, m, x, ixArea) {
  const v = m.get(x.id);
  if (v === undefined) {
    if (ixArea.has(x.id)) return [x.id];
    err.push(`${area}: ${x.id} belum dipetakan (${x.label || x.nama || x.tes || x.teks})`);
    return [];
  }
  if (v === "-") return [];
  return v.split(",").flatMap((c) => (c === "TTV" ? TTV : [c]));
}

// identity
const umurDari = (s) => { const b = s.match(/(\d+)\s*bulan/), t = s.match(/(\d+)\s*tahun/), h = s.match(/(\d+)\s*hari/); return t ? Number(t[1]) : b ? Math.round((Number(b[1]) / 12) * 100) / 100 : h ? 0.01 : 30; };
const bag = o.identitas.split(",").map((x) => x.trim());
const idn = { nama: bag[0], umur: umurDari(o.identitas), jk: /^(Ny|Nn|Nona|Bu|Ibu)\b/i.test(bag[0]) ? "P" : "L", ...(bag[2] && !/hamil|diantar|anak|bayi/i.test(bag[2]) ? { pekerjaan: bag[2].replace(/^./, (c) => c.toUpperCase()) } : {}), ...(spec.idn || {}) };
const anak = KL.kelompokUsia(idn.umur) !== "dewasa";
const SUMBER = { igd: "Triase IGD", poli: "Pendaftaran poli", puskesmas: "Pendaftaran puskesmas" };

const p = {
  id, format: 2, setting: String(o.setting).toLowerCase(), akut: !!o.akut, keterangan: o.keterangan,
  laporanAwal: { sumber: (spec.lap && spec.lap[0]) || SUMBER[String(o.setting).toLowerCase()], teks: (spec.lap && spec.lap[1]) || k.vignetteSimulasi || k.vignette },
  identitas: idn, keluhan: o.keluhan, pembuka: o.pembuka, ...(spec.rps ? { rps: spec.rps } : {}),
  ...(o.vitalAwal ? { vitalAwal: o.vitalAwal } : {}),
  anamnesis: {}, pf: {}, penunjang: {}, tindakan: {}, konsul: {}, edukasi: {},
};
function gabung(dst, cid, src) {
  const d = dst[cid];
  if (!d) { dst[cid] = src; return; }
  for (const [kk, v] of Object.entries(src)) {
    if (kk === "segmen") d.segmen = uni(d.segmen, v);
    else if (kk === "kunci") d.kunci = d.kunci || v;
    else if (["jawab", "temuan", "hasil", "detail"].includes(kk)) d[kk] = d[kk] && v && d[kk] !== v ? `${d[kk]} ${v}` : d[kk] || v;
    else if (kk === "gambar") d.gambar = [...(d.gambar || []), ...v];
    else if (d[kk] === undefined) d[kk] = v;
  }
}
const kunciSeg = (x) => ({ ...(x.kunci ? { kunci: true } : {}), ...((x.segmen || []).length && x.kunci ? { segmen: x.segmen } : {}) });

const mA = peta(spec.a), mF = peta(spec.f), mP = peta(spec.p), mT = peta(spec.t), mE = peta(spec.e);
for (const x of o.anamnesis) for (const c of sasaran("A", mA, x, ix.anamnesis)) gabung(p.anamnesis, c, { jawab: x.jawab, ...kunciSeg(x) });
for (const x of o.pf) for (const c of sasaran("F", mF, x, ix.pf)) gabung(p.pf, c, { ...(TTV.includes(c) ? {} : { temuan: x.temuan }), ...kunciSeg(x), ...(x.gambar ? { gambar: x.gambar } : {}) });
const ppPeta = new Map();
for (const x of o.pp) {
  const cs = sasaran("P", mP, x, ix.penunjang);
  ppPeta.set(x.id, cs[0]);
  for (const c of cs) gabung(p.penunjang, c, { hasil: x.hasil, ...kunciSeg(x), ...(x.tersedia === false ? { tersedia: false } : {}), ...(x.gambar ? { gambar: x.gambar } : {}) });
}
// tindakan
const tPeta = new Map(), dosisBaru = {};
const teksKasus = KL.normDosis((k.bagian || []).map((bg) => bg.isi).join("\n"));
const SEV = { pulang: 0, "pulang-kontrol": 1, "rawat-inap": 2, rujuk: 3, icu: 4, operasi: 4 };
for (const x of o.tindakan) {
  const v = mT.get(x.id);
  let tgt;
  if (v === undefined) { if (ix.tindakan.has(x.id)) tgt = x.id; else { err.push(`T: ${x.id} belum dipetakan (${x.nama})`); continue; } }
  else tgt = v;
  if (tgt === "-") continue;
  let [cid, nilaiPaksa] = tgt.split(":");
  if (cid.startsWith("@")) {
    const cito = cid.endsWith("!"), kid = cid.replace(/^@|!$/g, "");
    if (!ix.konsul.has(kid)) { err.push(`konsul tak dikenal: ${kid}`); continue; }
    if (p.konsul[kid]) info.push(`konsul tabrakan: ${kid} (${x.id})`);
    p.konsul[kid] = { nilai: nilaiPaksa || x.nilai, ...(x.nilai === "benar" ? { urgensi: cito ? "cito" : "elektif" } : {}), alasan: x.alasan };
    tPeta.set(x.id, "@" + kid);
    continue;
  }
  if (!ix.tindakan.has(cid)) { err.push(`tindakan tak dikenal: ${cid} (${x.id})`); continue; }
  tPeta.set(x.id, cid);
  const ov = { nilai: nilaiPaksa || x.nilai, alasan: x.alasan };
  for (const d of x.dosisOpsi || []) if (!d.label) d.label = d.teks;
  const b = (x.dosisOpsi || []).find((d) => d.benar);
  if (b && !(spec.dosis || {})[cid] && !teksKasus.includes(KL.normDosis(b.label))) {
    const alt = [String(b.teks).replace(/^[^\d]*?(?=\d)/, ""), b.teks].find((c) => c && teksKasus.includes(KL.normDosis(c)));
    if (alt) { info.push(`dosis benar ${cid}: "${b.label}" → "${alt}" (mengikuti teks jawaban)`); b.label = alt; }
  }
  if (b && (spec.dosis || {})[cid]) { info.push(`dosis benar ${cid}: "${b.label}" → "${spec.dosis[cid]}" (mengikuti teks jawaban)`); b.label = spec.dosis[cid]; }
  if (ov.nilai === "benar" && b) ov.dosis = b.label;
  if (x.respons && !/^tidak tampak perubahan/i.test(x.respons)) ov.respons = x.respons;
  if ((x.segmen || []).length && ov.nilai === "benar") ov.segmen = x.segmen;
  if (x.waktu) ov.waktu = x.waktu;
  const it = ix.tindakan.get(cid), grp = anak ? "anak" : "dewasa";
  if ((spec.tanpaDosis || []).includes(cid)) { delete ov.dosis; info.push(`dosis ${cid} tidak dinilai: dosis slide tidak bisa dijadikan chip yang terbaca`); }
  for (const d of (spec.tanpaDosis || []).includes(cid) ? [] : x.dosisOpsi || []) {
    ((dosisBaru[cid] = dosisBaru[cid] || {})[grp] = (dosisBaru[cid] || {})[grp] || []).push(d.label);
  }
  if (p.tindakan[cid]) {
    info.push(`tindakan tabrakan: ${cid} ← ${x.id}`);
    const a = p.tindakan[cid], rank = { benar: 3, berbahaya: 2, salah: 1, netral: 0 };
    if (rank[ov.nilai] > rank[a.nilai]) p.tindakan[cid] = { ...ov, segmen: uni(a.segmen, ov.segmen) };
    else if (ov.segmen) a.segmen = uni(a.segmen, ov.segmen);
  } else p.tindakan[cid] = ov;
}
for (const ov of Object.values(p.tindakan)) if (ov.waktu) {
  const setelah = (ov.waktu.setelah || []).map((r) => tPeta.get(r)).filter((r) => r && !r.startsWith("@"));
  ov.waktu = { ...ov.waktu, setelah: [...new Set(setelah)] };
  if (!ov.waktu.setelah.length) delete ov.waktu.setelah;
  if (!ov.waktu.setelah && ov.waktu.maksMenit === undefined) { info.push(`aturan waktu dibuang (rujukan setelah stabilisasi): ${ov.waktu.alasan}`); delete ov.waktu; }
}
// edukasi
for (const x of o.edukasi) {
  const v = mE.get(x.id);
  if (v === undefined) { err.push(`E: ${x.id} belum dipetakan (${x.teks})`); continue; }
  if (v === "-") continue;
  v.split(",").forEach((tkn, i) => {
    const [cid, nilaiPaksa] = tkn.split(":");
    if (!ix.edukasi.has(cid)) { err.push(`edukasi tak dikenal: ${cid} (${x.id})`); return; }
    if (x.kunci) gabung(p.edukasi, cid, { kunci: true, segmen: x.segmen || [], ...(i === 0 ? { detail: x.teks } : {}) });
    else p.edukasi[cid] = { nilai: nilaiPaksa || (x.jenis === "berlebihan" ? "berlebihan" : "salah"), alasan: x.alasan };
  });
}
// status and targets
const tRef = (r) => { const v = tPeta.get(r); if (!v) err.push(`status/target merujuk tindakan lama tak terpetakan: ${r}`); return v; };
if (o.status) p.status = o.status.map((s) => ({ ...s, transisi: (s.transisi || []).map((tr) => ({ ...tr, ...(tr.dengan ? { dengan: tr.dengan.map(tRef) } : {}), ...(tr.tanpa ? { tanpa: tr.tanpa.map(tRef) } : {}) })) }));
const target = [];
for (const x of o.targetWaktu || []) {
  const ref = x.jenis === "pp" ? ppPeta.get(x.ref) : tPeta.get(x.ref);
  if (!ref || ref.startsWith("@")) { info.push(`target waktu dibuang: ${x.label}`); continue; }
  target.push({ id: x.id, label: x.label, jenis: x.jenis === "pp" ? "penunjang" : "tindakan", ref, menit: x.menit });
}
// diagnosis
const dx = spec.dx || {}, od = o.diagnosis;
const dd = [...Object.entries(dx.dd || {}).map(([i, cid]) => ({ id: cid, alasan: od.dd[i].alasan })), ...(dx.ddx || []).map(([cid, a]) => ({ id: cid, alasan: a }))];
const pengecoh = {};
for (const [i, cid] of Object.entries(dx.pg || {})) pengecoh[cid] = od.pengecoh[i].alasan;
Object.assign(pengecoh, dx.pgx || {});
const dibuang = [...od.dd.map((x, i) => (dx.dd || {})[i] ? null : `dd${i} ${x.teks}`), ...od.pengecoh.map((x, i) => (dx.pg || {})[i] ? null : `pg${i} ${x.teks}`)].filter(Boolean);
if (dibuang.length) info.push(`diagnosis lama tidak dibawa: ${dibuang.join(" | ")}`);
const klas = dx.klas || (od.klasifikasi ? [{ tanya: od.klasifikasi.tanya, opsi: od.klasifikasi.opsi }] : []);
p.diagnosis = { final: dx.final, dd, penyerta: (dx.penyerta || []).map(([cid, a]) => ({ id: cid, alasan: a })), pengecoh, klasifikasi: [...klas, ...(dx.klasx || [])] };
// disposition
const LAMA = { kontrol: "pulang-kontrol", rawat: "rawat-inap", pulang: "pulang", rujuk: "rujuk", icu: "icu", operasi: "operasi" };
const benar = (spec.disp && spec.disp.benar) || LAMA[o.disposisi.benar];
const penj = {};
for (const [kk, v] of Object.entries(o.disposisi.penjelasan || {})) if (LAMA[kk] && LAMA[kk] !== benar) penj[LAMA[kk]] = v;
const DEF_RINGAN = { pulang: "Pulang tanpa kontrol terlalu ringan: kondisi pasien perlu pemantauan dan tindak lanjut.", "pulang-kontrol": "Rawat jalan terlalu ringan untuk kondisi pasien ini.", "rawat-inap": "Rawat inap di fasilitas ini belum cukup untuk kebutuhan penanganan pasien ini." };
const DEF_BERAT = { "pulang-kontrol": "Tidak perlu jadwal kontrol khusus untuk kondisi ini.", "rawat-inap": "Tidak ada indikasi rawat inap; kondisi stabil dapat ditangani rawat jalan.", rujuk: "Kondisi ini dapat ditangani di fasilitas ini; rujukan berlebihan.", icu: "Tidak ada indikasi perawatan intensif.", operasi: "Tidak ada indikasi tindakan bedah." };
const DEF_SETARA = { rujuk: "Penanganan dapat diberikan di RS ini; rujukan tidak diperlukan.", icu: "Fasilitas ini tidak dapat memberi penanganan definitif; pasien perlu dirujuk, bukan dirawat intensif di sini.", operasi: "Tindakan definitif dilakukan di RS rujukan, bukan di fasilitas ini." };
const umum = [];
for (const d of Object.keys(SEV)) if (d !== benar && !penj[d]) {
  penj[d] = SEV[d] < SEV[benar] ? DEF_RINGAN[d] : SEV[d] > SEV[benar] ? DEF_BERAT[d] : DEF_SETARA[d];
  umum.push(d);
}
Object.assign(penj, (spec.disp && spec.disp.penjelasan) || {});
for (const d of Object.keys((spec.disp && spec.disp.penjelasan) || {})) umum.splice(umum.indexOf(d), umum.indexOf(d) >= 0 ? 1 : 0);
if (umum.length) if (false) info.push(`penjelasan disposisi umum (otomatis): ${umum.join(", ")}`);
p.disposisi = { benar, penjelasan: penj };
p.targetWaktu = spec.target || target;
p.catatan = [...(o.catatan || []), ...(spec.catatan || [])];
if (o.tanpaBerbahaya || spec.tanpaBerbahaya) p.tanpaBerbahaya = spec.tanpaBerbahaya || o.tanpaBerbahaya;
// raw overrides
for (const [area, key] of [["anamnesis", "xa"], ["pf", "xf"], ["penunjang", "xp"], ["tindakan", "xt"], ["konsul", "xk"], ["edukasi", "xe"]])
  for (const [cid, v] of Object.entries(spec[key] || {})) { if (v === null) delete p[area][cid]; else p[area][cid] = { ...(p[area][cid] || {}), ...v }; }
// Hb POCT follows the Hb in the blood count
const dpl = p.penunjang.dpl;
if (dpl && dpl.hasil && !(p.penunjang["hb-poct"] || {}).hasil) {
  const m = dpl.hasil.match(/Hb\s*(\d+(?:[,.]\d+)?)/);
  if (m) { p.penunjang["hb-poct"] = { ...(p.penunjang["hb-poct"] || {}), hasil: `Hb ${m[1]} g/dL` }; info.push(`hb-poct otomatis dari DPL: Hb ${m[1]}`); }
}
for (const a of ["konsul", "edukasi"]) if (!Object.keys(p[a]).length) delete p[a];
if (spec.ubah) spec.ubah(p, o);

if (err.length) { console.log("ERROR KONVERSI:\n" + err.join("\n")); process.exit(1); }
// dose chips from the slides into the catalog
const fper = new URL("./dosis.json", import.meta.url), per = fs.existsSync(fper) ? JSON.parse(fs.readFileSync(fper, "utf8")) : {};
per[id] = dosisBaru; fs.writeFileSync(fper, JSON.stringify(per, null, 1));
const semua = {};
for (const g0 of Object.values(per)) for (const [cid, g] of Object.entries(g0)) for (const [grp, xs] of Object.entries(g)) {
  const a = ((semua[cid] = semua[cid] || {})[grp] = semua[cid][grp] || []);
  for (const x of xs) if (!a.includes(x)) a.push(x);
}
const urut = Object.fromEntries(Object.keys(semua).sort().map((kk) => [kk, semua[kk]]));
fs.writeFileSync(`${ROOT}/tools/katalog/dosis-kasus.json`, JSON.stringify(urut, null, 1) + "\n");
disposisiKhusus(p);
fs.writeFileSync(`${ROOT}/data/pasien/${id}.json`, JSON.stringify(p, null, 1) + "\n");
execSync("node tools/katalog/bangun.mjs > /dev/null", { cwd: ROOT, stdio: "inherit" });
info.push(...(spec.lapor || []));
if (info.length) console.log("CATATAN:\n- " + info.join("\n- "));
const flap = new URL("./laporan.json", import.meta.url), lap = fs.existsSync(flap) ? JSON.parse(fs.readFileSync(flap, "utf8")) : {};
lap[id] = info; fs.writeFileSync(flap, JSON.stringify(lap, null, 1));
if (Object.keys(dosisBaru).length) console.log("chip dosis baru: " + JSON.stringify(dosisBaru));
try { console.log(execSync(`node tools/pasien.mjs cek ${id}`, { cwd: ROOT }).toString()); } catch (e) { console.log(e.stdout.toString()); process.exit(1); }
