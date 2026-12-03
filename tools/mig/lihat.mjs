// node lihat.mjs kNN  — compact view of an old-format patient with catalog id suggestions
import { bacaLama, katalog, saran, kasus } from "./lib.mjs";
const id = process.argv[2];
const o = bacaLama(id), kat = katalog();
const t = kat.tindakan, tind = [...t.stabilisasi, ...t.obat, ...t.prosedur];
const pend = (s, n = 70) => String(s || "").replace(/\s+/g, " ").slice(0, n);
const ada = (xs, i) => xs.some((x) => x.id === i);
console.log(`# ${o.id} ${o.setting} akut=${o.akut} | ${o.identitas} | ${o.keluhan}`);
const k = kasus(id);
console.log(`vignette: ${pend(k.vignetteSimulasi || k.vignette, 200)}`);
console.log("## A");
for (const x of o.anamnesis) console.log(`${x.id} | ${x.label} | ${pend(x.jawab, 90)} | ${x.kunci ? "K" : ""} ${(x.segmen || []).join(",")} → ${ada(kat.anamnesis, x.id) ? x.id : saran(x.label + " " + x.aksi, kat.anamnesis, (y) => y.label + " " + y.aksi)}`);
console.log("## F");
for (const x of o.pf) console.log(`${x.id} | ${x.label} | ${pend(x.temuan, 60)} | ${x.kunci ? "K" : ""} ${(x.segmen || []).join(",")} → ${ada(kat.pf, x.id) ? x.id : saran(x.label + " " + x.aksi, kat.pf, (y) => y.label + " " + y.aksi)}`);
console.log("## P");
for (const x of o.pp) console.log(`${x.id} | ${x.tes} | ${x.tersedia ? "" : "TIDAK "}| ${x.kunci ? "K" : ""} ${(x.segmen || []).join(",")} | ${pend(x.hasil, 60)} → ${ada(kat.penunjang, x.id) ? x.id : saran(x.tes + " " + x.label, kat.penunjang, (y) => y.label)}`);
console.log("## T");
for (const x of o.tindakan) {
  const b = (x.dosisOpsi || []).find((d) => d.benar);
  console.log(`${x.id} | ${pend(x.nama, 50)} | ${x.grup} ${x.nilai} ${x.tipe || ""}${b ? ` | dosis ${b.label}` : ""}${x.waktu ? " | WAKTU" : ""} → ${ada(tind, x.id) ? x.id : saran(x.nama, tind, (y) => y.nama)}`);
}
console.log("## E");
for (const x of o.edukasi) console.log(`${x.id} | ${x.kunci ? "K " + (x.segmen || []).join(",") : x.jenis} | ${pend(x.teks, 90)}`);
const d = o.diagnosis;
console.log(`## DX kerja: ${d.kerja}${d.klasifikasi ? ` | klas: ${d.klasifikasi.tanya} [${d.klasifikasi.opsi.map((x) => (x.benar ? "*" : "") + x.teks).join(" / ")}]` : ""}`);
d.dd.forEach((x, i) => console.log(`dd${i} ${x.teks}`));
d.pengecoh.forEach((x, i) => console.log(`pg${i} ${x.jenis} ${x.teks}`));
console.log(`## DISP ${o.disposisi.benar} | penjelasan: ${Object.keys(o.disposisi.penjelasan || {}).join(",")}`);
if (o.status) console.log(`## STATUS ${o.status.map((s) => s.id + "[" + (s.transisi || []).map((r) => r.ke + ":" + [...(r.dengan || []), ...(r.tanpa || []).map((z) => "!" + z)].join("+")).join(" ") + "]").join(" ")}`);
if (o.targetWaktu) console.log(`## TARGET ${o.targetWaktu.map((x) => `${x.jenis}:${x.ref}≤${x.menit}`).join(" ")}`);
