import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseSpec, tulisKasus, muatKasus, tulisLaporan, centang } from "../tools/kasus.mjs";

const SPEC = `@id k03
@noSumber 3
@judul Keluhan lelah
@stase IPD
@topik a, b
@hal 32 42
@vignette Baris satu
baris dua
@tanyaSumber Satu? || Dua?
@catatan -
@laporan keputusan A
keputusan B

#anamnesis anamnesis
? Anamnesis apa?
- butir \`kode\` \${x}
# bukan bagian
--
* poin satu
*d poin dosis | Berapa dosisnya?
%s 33 catatan tangan
%e 34 tabel guideline
!janggal

#holistik holistik +
? Holistik?
isi
--
* a
!Tambahan, perlu diverifikasi.

#tata tatalaksana <35,36
? Tata?
isi
--
*k poin | Kriteria?
`;

test("parseSpec membaca meta, bagian, poin, gambar", () => {
  const k = parseSpec(SPEC);
  assert.equal(k.id, "k03");
  assert.equal(k.noSumber, "3");
  assert.deepEqual(k.hal, [32, 42]);
  assert.deepEqual(k.topik, ["a", "b"]);
  assert.equal(k.vignette, "Baris satu\nbaris dua");
  assert.deepEqual(k.pertanyaanSumber, ["Satu?", "Dua?"]);
  assert.equal(k.catatan, "");
  assert.equal(k.laporan, "keputusan A\nkeputusan B");
  const [a, h, t] = k.bagian;
  assert.equal(a.isi, "- butir `kode` ${x}\n# bukan bagian");
  assert.deepEqual(a.poin, [{ id: "p1", t: "poin satu" }, { id: "p2", t: "poin dosis", q: "Berapa dosisnya?", jenis: "dosis" }]);
  assert.deepEqual(a.gambar, [
    { src: "img/k03/p033.jpg", asal: "senior", ket: "catatan tangan" },
    { src: "img-private/k03/p034.jpg", asal: "eksternal", ket: "tabel guideline" },
  ]);
  assert.equal(a.catatan, "janggal");
  assert.equal(h.tambahan, true);
  assert.equal(h.ditinjau, false);
  assert.deepEqual(t.sumberHal, [35, 36]);
});

test("parseSpec: noSumber '-' jadi null, baris tak dikenal ditolak", () => {
  assert.equal(parseSpec(SPEC.replace("@noSumber 3", "@noSumber -")).noSumber, null);
  assert.throws(() => parseSpec(SPEC.replace("* poin satu", "poin satu")), /tidak dikenal/);
});

function akar() {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "kompre-k-"));
  fs.mkdirSync(path.join(r, "slides-private"));
  for (const n of ["033", "034"]) fs.writeFileSync(path.join(r, `slides-private/p${n}.jpg`), n);
  fs.mkdirSync(path.join(r, "data/cases"), { recursive: true });
  fs.mkdirSync(path.join(r, "docs"));
  return r;
}

test("tulisKasus memisahkan tambahan ke data-private dan menyalin gambar", () => {
  const r = akar();
  tulisKasus(r, parseSpec(SPEC));
  const [c] = muatKasus(r).cases;
  assert.deepEqual(c.bagian.map((b) => b.id), ["anamnesis", "tata"]);
  assert.deepEqual(c.bagianPrivat, ["holistik"]);
  assert.equal(c.bagian[0].isi, "- butir `kode` ${x}\n# bukan bagian");
  assert.equal(c.laporan, undefined);
  const p = JSON.parse(fs.readFileSync(path.join(r, "data-private/tambahan/k03.json")));
  assert.equal(p.bagian[0].setelah, "anamnesis");
  assert.ok(fs.existsSync(path.join(r, "img/k03/p033.jpg")));
  assert.ok(fs.existsSync(path.join(r, "img-private/k03/p034.jpg")));
  assert.deepEqual(muatKasus(r).files, ["k03"]);
});

test("tulisKasus ulang membuang file privat dan gambar yang tidak dipakai lagi", () => {
  const r = akar();
  tulisKasus(r, parseSpec(SPEC));
  const k = parseSpec(SPEC);
  k.bagian = [k.bagian[2]];
  tulisKasus(r, k);
  assert.ok(!fs.existsSync(path.join(r, "data-private/tambahan/k03.json")));
  assert.ok(!fs.existsSync(path.join(r, "img/k03/p033.jpg")));
});

test("laporan diganti per kasus dan urut; centang menandai satu kasus", () => {
  const r = akar();
  const k = parseSpec(SPEC);
  tulisLaporan(r, { ...k, id: "k04" });
  tulisLaporan(r, k);
  tulisLaporan(r, k);
  const s = fs.readFileSync(path.join(r, "docs/laporan-konversi.md"), "utf8");
  assert.equal(s.match(/^## k03/gm).length, 1);
  assert.ok(s.indexOf("## k03") < s.indexOf("## k04"));
  assert.match(s, /img\/k03\/p033\.jpg.*senior/);
  assert.match(s, /Tambahan.*holistik/);
  fs.writeFileSync(path.join(r, "docs/plan.md"), "- [ ] k03 (a)\n- [ ] k04 (b)\n");
  centang(r, "k03");
  assert.equal(fs.readFileSync(path.join(r, "docs/plan.md"), "utf8"), "- [x] k03 (a)\n- [ ] k04 (b)\n");
});
