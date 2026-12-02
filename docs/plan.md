# Kompre Lisan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Situs statis untuk belajar, simulasi, dan hafalan ujian komprehensif lisan dari 32 kasus di `source/Sitasi.pdf`.

**Architecture:** `index.html` (UI) + `js/core.js` (logika murni, dites Node) + satu file data per kasus. Tanpa framework dan build step. Fase 1 konversi data, Fase 2 aplikasi, Fase 3 verifikasi dan deploy.

**Tech Stack:** HTML/CSS/JS biasa, Node (`node --test`, tanpa dependensi), Swift + PDFKit untuk PDF, GitHub Pages.

**Spec:** `docs/design.md` (format data, jadwal SRS, alur mode, aturan isi).

## Global Constraints

- Tanpa framework, build step, `package.json`, atau API berbayar. Harus jalan lewat `file://` dan GitHub Pages.
- `source/` dan `*.pdf` tidak pernah di-commit. Repo publik: tanpa token, email, atau nama orang dari slide.
- Isi medis sumber tidak diubah. Kejanggalan ditulis di `catatan`.
- Bagian tambahan: `tambahan:true, ditinjau:false`, badge "Tambahan, belum ditinjau", disaring di build publik.
- Gambar: `asal:"senior"` di `img/`, `asal:"eksternal"` di `img-private/` (gitignore).
- Footer: "Disusun dari catatan kasus angkatan sebelumnya".
- Tes memakai `node:test` bawaan, tanpa dependency baru.
- UI: tidak ada bar/tab menempel di bawah, tanpa logo, light + dark, nyaman di 375 px dan 1280 px, posisi tombol konsisten.
- UI, data, dan pesan commit berbahasa Indonesia; komentar kode berbahasa Inggris.
- Id kasus/bagian/poin tidak diganti setelah rilis.
- Hemat token: jangan pernah mengekstrak atau membaca seluruh PDF sekaligus. Satu kasus per kali.

## Review Focus

1. `localStorage` penuh, diblokir, atau berisi sampah: aplikasi tetap terbuka (Task 10).
2. Tab iOS dimuat ulang di tengah ujian, atau data kasusnya sudah berubah: sesi dilanjutkan atau dibuang tanpa error (Task 9).
3. Web Speech tidak ada atau izin ditolak: ketik tetap jalan (Task 12).
4. Satu file kasus hilang atau rusak: kasus lain tetap tampil (Task 8).
5. Gabung progres dari device lama setelah reset, atau memuat id kartu yang sudah tidak ada: data lama tidak hidup lagi, tidak crash (Task 10).

---

# Fase 1: Konversi data

## Peta kasus (nomor halaman PDF)

| Sesi | Task | Kasus (halaman) |
|---|---|---|
| 1 | 2 | k01 (1–15), k02 (16–31), k03 (32–42), k04 (43–65), k05 (66–88, no. 6), k06 (89–103, no. 6) |
| 2 | 3 | k07 (104–125), k08 (126–137), k09 (138–148), k10 (149–163), k11 (164–176), k12 (177–185) |
| 3 | 4 | k13 (186–210), k14 (211–233), k15 (234–243), k16 (244–264), k17 (265–277), k18 (278–289) |
| 4 | 5 | k19 (290–303), k20 (304–316), k21 (317–332), k22 (333–339, vignette tanpa header nomor), k23 (340–373, no. 22) |
| 5 | 6 | k24 (374–393, no. 23), k25 (394–426, no. 24), k26 (427–444, no. 25), k27 (445–458, no. 26), k28 (459–476, no. 28) |
| 6 | 7 | k29 (477–488, no. 27), k30 (489–506, no. 29), k31 (507–514, no. 30), k32 (515–526, no. 31), k33 (527–547, tanpa nomor) |

Id = urutan di PDF; tanpa keterangan, `noSumber` sama dengan angka id (k01–k04, k07–k21). Batas halaman berasal dari slide judul. Hlm. 334 ternyata kasus terpisah (`k22`, `noSumber:null`). Hlm. 527 membuka kasus terakhir tanpa nomor (`k33`, `noSumber:null`).

## Status konversi

- [x] k01 (1–15)
- [x] k02 (16–31)
- [x] k03 (32–42)
- [x] k04 (43–65)
- [x] k05 (66–88)
- [x] k06 (89–103)
- [x] k07 (104–125)
- [x] k08 (126–137)
- [x] k09 (138–148)
- [x] k10 (149–163)
- [x] k11 (164–176)
- [x] k12 (177–185)
- [x] k13 (186–210)
- [x] k14 (211–233)
- [x] k15 (234–243)
- [x] k16 (244–264)
- [x] k17 (265–277)
- [x] k18 (278–289)
- [x] k19 (290–303)
- [x] k20 (304–316)
- [x] k21 (317–332)
- [x] k22 (333–339)
- [x] k23 (340–373)
- [x] k24 (374–393)
- [x] k25 (394–426)
- [x] k26 (427–444)
- [x] k27 (445–458)
- [x] k28 (459–476)
- [x] k29 (477–488)
- [x] k30 (489–506)
- [x] k31 (507–514)
- [x] k32 (515–526)
- [x] k33 (527–547)

## Prosedur konversi per kasus (dipakai Task 2–7)

1. `./tools/bin/pdf text source/Sitasi.pdf A B` untuk rentang kasus itu saja.
2. Halaman dengan teks sedikit atau tata letak kacau (tabel, dua kolom): `sheet` untuk memilah, lalu `png` satu halaman untuk yang relevan. File sementara ke scratchpad.
3. Tulis `data/cases/<id>.js` sesuai format di `docs/design.md`; tambahkan id ke `data/cases/index.js`.
4. `isi` memuat teks bagian itu apa adanya (boleh dirapikan tata letaknya, bukan isinya). `poin` 5–15 per bagian (`skdi` dan bagian yang sumbernya pendek boleh kurang).
5. Dosis, kriteria, algoritma (juga yang hanya ada di gambar): poin ber-`jenis` dan `q`. Angka dari gambar wajib dibaca dari render resolusi penuh; yang tidak terbaca jangan ditebak, tulis di `catatan`.
6. Gambar: `jpg` hanya halaman yang dirujuk; tentukan `asal`, simpan ke `img/<id>/` (senior) atau `img-private/<id>/` (eksternal). Lewati slide judul, duplikat, dan foto yang mengenali pasien. Slide yang memuat nama penulis tidak disalin sebagai gambar.
7. Bagian baku yang sama sekali tidak ada: `tambahan:true, ditinjau:false, catatan:"Tambahan, perlu diverifikasi"`, ditulis ke `data-private/tambahan/` oleh `tools/kasus.mjs`. Bagian susunan ulang diberi `sumberHal`.
8. `node tools/validate.mjs` harus lulus, lalu commit `data: kasus <id>`.

Akhir sesi: laporkan per kasus jumlah bagian sumber/tambahan, daftar `catatan`, dan halaman yang ragu.

### Task 1: Kerangka repo, alat PDF, validator

**Files:** Create `.gitignore` (sudah ada, cek), `tools/pdf.swift`, `tools/validate.mjs`, `data/cases/index.js`, `test/validate.test.mjs`

**Interfaces:**
- Produces: biner `tools/bin/pdf` dengan perintah `index <pdf> A B` (baris `halaman<TAB>jumlah_karakter<TAB>baris_pertama`), `text <pdf> A B` (pemisah `=== pNNN`), `png <pdf> P out.png` (lebar 1280), `jpg <pdf> P out.jpg` (lebar maks 1280, kualitas 0.72), `sheet <pdf> A B out.png` (grid 3 kolom, maks 12 halaman, berlabel nomor).
- Produces: `validateCases(cases: object[], opts: {root: string, files: string[], namaTerlarang: string[]}): {errors: string[], warnings: string[]}` diekspor dari `tools/validate.mjs`; CLI memuat `data/cases/*.js` dengan `global.window = {}`, exit 1 bila ada error.

- [x] **Step 1:** `git init -b main`. `.gitignore` berisi `source/`, `*.pdf`, `tools/bin/`, `.DS_Store`, `graphify-out/`.
- [x] **Step 2: Tes gagal** di `test/validate.test.mjs`, dengan helper `kasusValid()` (satu kasus lengkap sembilan bagian). Satu `test()` per baris, tiap baris merusak satu hal dan mengharapkan `errors.length === 1`:
  - id kasus ganda
  - `jenis` bagian di luar daftar
  - salah satu dari sembilan bagian baku tidak ada
  - `noSumber` bukan string dan bukan `null`
  - bagian `tambahan:true` tanpa `ditinjau` boolean
  - bagian `tambahan:true` tanpa `catatan`
  - `gambar.asal` bukan `senior|eksternal`
  - `gambar.asal` tidak cocok dengan folder (`img/` vs `img-private/`)
  - poin id ganda dalam satu bagian
  - poin `jenis:"dosis"` tanpa `q`
  - lebih dari 15 poin, atau 0 poin
  - `gambar.src` menunjuk file yang tidak ada (eksternal hanya diwajibkan bila folder `img-private/` ada; selain itu peringatan)
  - teks memuat nama dari `opts.namaTerlarang: string[]` (tes memakai nama karangan; CLI membacanya dari `source/nama-terlarang.txt`, satu per baris, agar nama asli tidak ikut ke repo publik; file tidak ada → peringatan)
  - id di `CASE_FILES` tanpa file, atau file tanpa id
  - `kasusValid()` sendiri menghasilkan 0 error
- [x] **Step 3:** `node --test` → FAIL (modul belum ada).
- [x] **Step 4:** Tulis `tools/validate.mjs`. Peringatan (bukan error): kurang dari 5 poin pada bagian sumber selain `skdi`. Bila `index.html` ada, error jika `APP_VERSION`, `version.json`, dan `?v=` tidak sama.
- [x] **Step 5:** `node --test` → PASS.
- [x] **Step 6:** Tulis `tools/pdf.swift` (`import PDFKit`; `PDFPage.string`, `PDFPage.thumbnail(of:for:)`, `NSBitmapImageRep`). Bangun: `swiftc -O tools/pdf.swift -o tools/bin/pdf`.
- [x] **Step 7:** `./tools/bin/pdf index source/Sitasi.pdf 14 18` → 5 baris, halaman 16 berisi `Banifidi No. 2`. `jpg` halaman 215 → file < 300 KB dan terbaca saat dilihat.
- [x] **Step 8:** `git status` tidak menampilkan `source/`. Commit `chore: kerangka repo, alat pdf, validator`.

### Task 2: Sesi 1 (k01–k06)

**Files:** Create `data/cases/k01.js` … `k06.js`, `img/...`, `img-private/...`
**Interfaces:** Consumes Task 1. Produces data berformat final sebagai contoh sesi berikutnya.

- [x] **Step 1:** Konversi k01 dan k02 dengan prosedur di atas.
- [x] **Step 2: Checkpoint pemilik.** Tunjukkan satu kasus dalam JSON, daftar gambar beserta `asal`, dan bagian yang ditandai tambahan. Tunggu persetujuan kedalaman dan gaya sebelum lanjut.
- [x] **Step 3:** Konversi k03–k06.
- [x] **Step 4:** `node tools/validate.mjs` → 0 error, 6 kasus.
- [x] **Step 5:** Cek silang acak: 5 poin `dosis`/`kriteria` dibandingkan dengan render halaman sumbernya.

### Task 3–7: Sesi 2–6

Satu sesi per task, kasus sesuai tabel peta. Tiap task:

- [x] Konversi tiap kasus (prosedur 1–8), satu commit per kasus.
- [x] `node tools/validate.mjs` → 0 error; jumlah kasus kumulatif 12 / 18 / 23 / 28 / 33.
- [x] Cek silang acak 5 poin dosis/kriteria.

Task 7 tambahan: [x] semua halaman 1–547 tercakup salah satu `hal`; [x] tulis `docs/tinjauan.md` berisi semua `catatan` dan semua bagian tambahan untuk ditinjau pemilik.

Fase 2 boleh dimulai setelah Task 2.

---

# Fase 2: Aplikasi

Perubahan sesudah Fase 1 (mengalahkan teks task di bawah bila bertentangan):

- Tidak perlu `filterPublik`. Pindahkan `gabungTambahan(kasus, privat)` (kini di `tools/validate.mjs`) ke `js/core.js`; loader mem-fetch `data-private/tambahan/<id>.json` hanya untuk kasus ber-`bagianPrivat` dan hanya bila mode lokal, gagal = diabaikan.
- Simulasi: sebelum selesai hanya vignette dan stase (termasuk daftar pilih kasus); tidak ada judul, topik, nomor, atau `pertanyaanSumber`.
- **Lihat slide asli** (task tambahan sesudah Task 12): tombol per kasus memakai `hal`, ada di mode Belajar dan halaman hasil Simulasi, tidak selama ujian. Viewer: lazy load, swipe + tombol panah, pinch zoom, nomor halaman. File `slides-private/pNNN.jpg`. Tombol muncul hanya bila `fetch("slides-private/p001.jpg", {method:"HEAD"})` berhasil (perlu server HTTP), sehingga di build publik tersembunyi.

Acuan baca saja: `../pt-study/index.html` (grep dulu, baca potongan): cek versi (`APP_VERSION`), kode pendek (`SHORT_API`), sync pribadi (`PSYNC_`, `syncdevice`), QR (`var qrcode`).

Semua fungsi `js/core.js` murni, menerima `now` (ms) dan `rng` (`() => number`) sebagai argumen, diekspor ke `window.KL` dan `module.exports`.

### Task 8: core — kasus, kartu, SRS

**Files:** Create `js/core.js`, `test/core-kartu.test.mjs`

**Interfaces:**
- Produces:
  - `BAKU: string[]` (urutan sembilan jenis baku)
  - `usableCases(raw: any[]): Case[]` buang entri tanpa `id`/`vignette`/`bagian` array, buang id ganda (yang pertama menang), urut menurut id
  - `isLocal(loc: {protocol, hostname}): boolean` dan `filterPublik(cases, lokal: boolean): Case[]` membuang bagian `tambahan && !ditinjau` bila tidak lokal, tanpa mengubah input
  - `searchCases(cases, q: string, f: {stase?: string, topik?: string}): Case[]`
  - `cardsFromCases(cases): Card[]`, `Card = {id, caseId, bagianId, poinIds: string[], front: string, back: string[], jenis: string, stase: string, tambahan: boolean}`; id `caseId/bagianId/poinId` (poin ber-`q`) atau `caseId/bagianId/_` (sisanya)
  - `review(st: Srs|undefined, nilai: "lagi"|"sulit"|"bisa", now): Srs`, `Srs = {due, ivl, ease, n, lapses, t}`
  - `queue(cards, srs: Record<string,Srs>, now, o: {baruPerHari, baruHariIni, tambahan: boolean, stase?, jenis?}): Card[]` jatuh tempo dulu (terlama), lalu baru sesuai sisa jatah

- [x] **Step 1: Tes gagal:**
```js
test("usableCases melewati entri rusak", () => {
  const out = usableCases([null, {id:"k07",vignette:"v",bagian:[]}, {id:"x"}, {id:"k06",vignette:"v",bagian:[]}]);
  assert.deepEqual(out.map(c => c.id), ["k06","k07"]);
});
test("jadwal bisa 1, 3, 8 hari", () => {
  let s = review(undefined,"bisa",0); assert.equal(s.ivl,1);
  s = review(s,"bisa",0); assert.equal(s.ivl,3);
  s = review(s,"bisa",0); assert.equal(s.ivl,8); assert.equal(s.due, 8*864e5);
});
test("lagi: 10 menit, ease turun, tidak di bawah 1.3", () => {
  let s = review(undefined,"lagi",0); assert.equal(s.due,600000); assert.equal(s.ivl,0); assert.equal(s.ease,2.3);
  for (let i=0;i<20;i++) s = review(s,"lagi",0); assert.equal(s.ease,1.3);
});
```
  Ditambah: `sulit` pada kartu baru memberi `ivl 1`, `ease 2.35`; satu bagian dengan 2 poin ber-`q` dan 3 tanpa → 3 kartu; `queue` dengan `tambahan:false` tidak memuat kartu tambahan; jatah baru 20 dengan `baruHariIni:19` → 1 kartu baru; `searchCases` menemukan kata yang hanya ada di `isi` dan tidak peka huruf besar; `filterPublik(c,false)` membuang bagian `ditinjau:false`, mempertahankan `ditinjau:true`; `filterPublik(c,true)` mempertahankan semua; `isLocal({protocol:"https:",hostname:"x.github.io"})` → `false`.
- [x] **Step 2:** `node --test test/core-kartu.test.mjs` → FAIL.
- [x] **Step 3:** Implementasikan.
- [x] **Step 4:** Tes → PASS. Commit `feat: logika kartu dan SRS`.

### Task 9: core — ujian

**Files:** Modify `js/core.js`; Create `test/core-ujian.test.mjs`

**Interfaces:**
- Produces:
  - `Sesi = {id, caseId, idx, tahap: "tanya"|"kunci"|"lanjutan"|"selesai", centang: Record<bagianId,string[]>, lanjutan: Lanjutan[], jawab: Record<bagianId,string>, mulai}`
  - `pickCase(cases, riwayat, rng): Case|null` belum pernah dulu, lalu yang paling lama
  - `scoreSesi(kasus, centang): {perBagian: {id,jenis,kena,total,tambahan}[], sumber: {kena,total,persen}, tambahan: {kena,total,persen}, terlewat: string[]}`; `terlewat` = `bagianId/poinId`; `persen` 0 bila `total` 0
  - `pickLanjutan(kasus, centang, n: number, rng): {bagianId, poinId, q, a, hasil?: "tahu"|"belum"}[]` hanya poin ber-`q`, terlewat didahulukan, tanpa ulang
  - `cardIdFor(kasus, bagianId, poinId): string`
  - `restoreSesi(raw: string|null, cases): Sesi|null`

- [x] **Step 1: Tes gagal:** skor memisahkan sumber dan tambahan (sumber 2/4 → `persen 50`, tambahan tidak memengaruhi); `pickLanjutan` dengan 1 poin terlewat ber-`q` menaruhnya pertama dan tidak melebihi jumlah tersedia; kasus tanpa poin ber-`q` → `[]`; `cardIdFor` poin tanpa `q` → `caseId/bagianId/_`; `restoreSesi` → `null` untuk `null`, `"{"`, `caseId` tak dikenal, dan `idx` melampaui jumlah bagian; id poin yang sudah hilang dibuang dari `centang`; `pickCase([] , [], rng)` → `null`.
- [x] **Step 2:** Tes → FAIL. **Step 3:** Implementasikan. **Step 4:** PASS. Commit `feat: logika ujian`.

### Task 10: core — progres, gabung, transfer

**Files:** Modify `js/core.js`; Create `test/core-state.test.mjs`

**Interfaces:**
- Produces:
  - `State = {v:1, srs, belajar: Record<caseId,{buka: Record<bagianId,boolean>, t}>, riwayat: Entri[], baru: Record<"YYYY-MM-DD",number>, set: {baruPerHari:20, timer:0, tambahan:false}, setT: 0, resetAt: 0}`; `Entri = {id, t, caseId, skor: hasil scoreSesi, durasi}`; riwayat maks 100
  - `emptyState()`, `normState(any): State` (tidak pernah melempar)
  - `mergeState(a, b): State` srs dan belajar: `t` terbaru; riwayat: gabung per id; baru: max; set: `setT` terbaru; entri dengan `t < max(resetAt)` dibuang
  - `createStore(storage: Storage|null, key): {load(): State, save(s): boolean, ok: boolean}` jatuh ke memori bila storage melempar
  - `encodeTransfer(s): Promise<string>` berawalan `KL1.` (gzip + base64url; `KL0.` tanpa gzip bila `CompressionStream` tidak ada), `decodeTransfer(str): Promise<State>` melempar `Error("format")`

- [x] **Step 1: Tes gagal:** `normState` untuk `null`, `"x"`, `{v:1, srs:5}` → State kosong yang valid; `createStore` dengan `setItem` yang melempar → `save` `false`, `load` tetap mengembalikan nilai terakhir; JSON rusak → `emptyState()`; `mergeState(a,b)` sama dengan `mergeState(b,a)` dan idempoten; kartu ber-`t` 5 tidak hidup lagi bila sisi lain `resetAt` 10; id kartu tak dikenal tetap dibawa tanpa error; `decodeTransfer(await encodeTransfer(s))` sama dengan `s`; `decodeTransfer("PT-abc")` dan string terpotong melempar `format`.
- [x] **Step 2:** FAIL. **Step 3:** Implementasikan. **Step 4:** PASS. Commit `feat: progres dan transfer`.

### Task 11: Kerangka UI dan mode Belajar

**Files:** Create `index.html`, `version.json`, `.claude/launch.json` (`python3 -m http.server 8000`)

**Interfaces:**
- Consumes: Task 8, 10.
- Produces: `loadCases(): Promise<Case[]>` (script tag per `CASE_FILES`, `?v=APP_VERSION`, file gagal dilewati); `go(view: "belajar"|"simulasi"|"hafalan", arg?)` berbasis hash; `renderBagian(el, kasus, bagian, {terbuka})`; `renderIsi(md: string): string` (meng-escape HTML dulu, lalu bullet 2 tingkat, tebal, tabel pipa); `save()`.

- [x] **Step 0:** Loader memakai `filterPublik(usableCases(window.KASUS), isLocal(location))`; gambar yang gagal dimuat (mis. `img-private/` di publik) dihapus dari tampilan; footer "Disusun dari catatan kasus angkatan sebelumnya" di akhir halaman.
- [x] **Step 1:** Header atas (tiga mode, tema, Pindah Device), disclaimer persis dari `docs/design.md`, token warna light/dark di `:root` dan `[data-theme="dark"]`, `viewport-fit=cover`.
- [x] **Step 2:** Daftar kasus dengan cari, filter stase dan topik; halaman kasus: vignette, bagian tertutup, "Coba jawab dulu", **Buka jawaban**, label Tambahan, `catatan`, gambar dengan perbesar. Status buka tersimpan; ada "Tutup semua".
- [x] **Step 3: Verifikasi browser** pada 375×812 dan 1280×800, light dan dark: tidak ada elemen `fixed`/`sticky` di bawah; tidak ada scroll horizontal; konsol bersih; judul daftar tidak membocorkan diagnosis.
- [x] **Step 4:** Tambahkan id palsu `k99` ke `CASE_FILES` sementara → daftar tetap tampil; kembalikan.
- [x] **Step 5:** `node --test && node tools/validate.mjs` → lulus. Commit `feat: mode belajar`.

### Task 12: Mode Simulasi

**Files:** Modify `index.html`, `js/core.js`; Create `test/core-dikte.test.mjs`

**Interfaces:**
- Consumes: Task 9, `renderBagian`.
- Produces: `createDictation(win, {onText(teks), onError(pesan), onEnd()}): {start(), stop()}|null` di core.

- [x] **Step 1: Tes gagal:** `createDictation({}, cb)` → `null`; konstruktor palsu yang `start()`-nya melempar → `onError` dipanggil, tidak melempar; event error `not-allowed` → `onError`; `lang` = `id-ID`.
- [x] **Step 2:** FAIL. **Step 3:** Implementasikan (`SpeechRecognition || webkitSpeechRecognition`). **Step 4:** PASS.
- [x] **Step 5:** UI: layar mulai (acak / pilih), alur per bagian sesuai design, timer, textarea + tombol dikte, checklist, bar atas sticky untuk Keluar dan aksi utama, ronde lanjutan (n = 4), ringkasan, riwayat (daftar + detail). Terlewat/"Belum": `review(st,"lagi",now)` pada `cardIdFor`.
- [x] **Step 6: Browser:** satu ujian penuh di 375 px; muat ulang di tengah → tawaran lanjutkan; tombol aksi tidak berpindah antar-langkah; hapus `window.SpeechRecognition` dan `webkitSpeechRecognition` → tombol dikte hilang.
- [x] **Step 7:** Commit `feat: mode simulasi`.

### Task 13: Mode Hafalan

**Files:** Modify `index.html`

**Interfaces:** Consumes `cardsFromCases`, `queue`, `review`.

- [x] **Step 1:** Ringkasan (jatuh tempo, baru), filter stase dan jenis, sakelar kartu tambahan (default mati), jatah baru. Kartu: depan menyertakan vignette singkat; **Tampilkan jawaban**; Lagi / Sulit / Bisa pada posisi tetap; kartu "Lagi" kembali dalam sesi.
- [x] **Step 2: Browser:** `?now=+2d` menggeser jam (implementasikan seperti nottest) dan kartu "Bisa" muncul lagi; keadaan kosong tampil wajar; keyboard laptop: spasi buka, 1/2/3 nilai.
- [x] **Step 3:** Commit `feat: mode hafalan`.

### Task 14: Pindah Device, sync pribadi, banner versi

**Files:** Modify `index.html`; Create `js/qr.js`

**Interfaces:** Consumes `encodeTransfer`, `decodeTransfer`, `mergeState`.

- [x] **Step 1:** Salin pustaka QR (beserta notice MIT) dari pt-study ke `js/qr.js`.
- [x] **Step 2:** Modal Pindah Device: kode 8 karakter (`POST /s`, `Content-Type: text/plain`; `GET /s/<kode>` → `{data}`), cadangan link `#p=` + QR bila muat; terima kode atau link; hasilnya **digabung** dengan `mergeState`. Pesan jelas untuk kedaluwarsa dan offline.
- [x] **Step 3:** Sync pribadi: terbuka hanya bila isi kolom cari persis `syncdevice`; protokol `/kompre` menurut design (GET 200/204, PUT, 401, 404 → "Worker belum diperbarui (path /kompre tidak dikenal).", 503); debounce 5 dtk, juga saat tab disembunyikan; ditunda selama ujian.
- [x] **Step 4:** Banner versi seperti `checkForUpdate` pt-study; dilewati pada `file:`. Reset progres (konfirmasi dua langkah, set `resetAt`).
- [x] **Step 5: Browser** dengan `fetch` di-stub (tidak mengirim ke Worker asli): buat kode → terapkan di storage kosong → progres sama; 404 menampilkan pesan; ubah `version.json` → banner muncul di atas.
- [x] **Step 6:** `node --test && node tools/validate.mjs`. Commit `feat: pindah device, sync, versi`.

---

### Catatan build Fase 2 (2026-12-02)

- UI dipisah: `index.html` (markup + CSS, token pt-study tanpa Tailwind CDN) dan `js/app.js` (tampilan); logika murni tetap di `js/core.js`.
- Mode lengkap ditentukan oleh satu probe `data-private/tambahan/<kasus pertama ber-bagianPrivat>.json`, bukan `isLocal`. Slide asli hanya diprobe (HEAD `slides-private/p001.jpg`) bila mode lengkap, supaya build publik hanya punya satu 404 di konsol.
- Tidak ada `filterPublik`; `bagianTampil(kasus, tambahan)` dipakai di Belajar dan Simulasi. Setelan "Tampilkan bagian tambahan" default ON di mode lengkap.
- Pertanyaan lanjutan: 4 poin; urutan prioritas dosis terlewat > dosis > terlewat > lainnya.
- Disclaimer lengkap di beranda bisa ditutup; satu baris ringkas tetap tampil di atas semua halaman.
- Sesi ujian di `kompre_sesi` (tidak disinkron), keputusan tinjau di `State.tinjau` (ikut sinkron).
- `tools/terapkan-tinjauan.mjs` + `test/tinjauan.test.mjs`; `docs/worker-patch.md` ditulis (Task 17 langkah 1).

# Fase 3: Verifikasi dan deploy

- **Opsi, jangan dikerjakan sebelum diminta:** deploy privat lengkap ke Cloudflare Pages + Access lewat `wrangler pages deploy` dari folder lokal, menyertakan `slides-private/`, `img-private/`, `data-private/` (tanpa `source/`). Loader perlu menganggap host privat itu "mode lokal".

### Task 15: Verifikasi menyeluruh

- [x] `node --test` dan `node tools/validate.mjs` → 0 error, 33 kasus.
- [ ] Pemilik meninjau `docs/tinjauan.md` (catatan dan bagian tambahan).
- [x] Sapuan privasi teks: nama terlarang dan email tanpa hasil. Gambar dan slide: pemilik memutuskan semua publik (2026-12-02), termasuk yang bernama/berfoto.
- [x] Browser: tiga mode, 390 px dan 1440 px, light dan dark, HTTP; konsol hanya 404 probe data-private (disetujui pemilik). `file://` belum diuji.
- [x] Tidak ada file > 50 MB; isi repo ±92 MB (slides 62 MB, img 30 MB); tanpa PDF.

### Task 16: Deploy GitHub Pages

- [x] **Minta persetujuan pemilik** (nama repo, publik).
- [x] `gh repo create fomarrr/kompre-lisan --public --source . --push`; aktifkan Pages dari `main` root. URL: https://fomarrr.github.io/kompre-lisan/
- [x] Buka URL Pages: beranda, kasus k25 dengan 14 gambar, slide asli, satu simulasi sampai hasil; banner versi tidak muncul.
- [ ] Pemilik mencoba di Lens iOS: bagian bawah tidak terpotong, dikte gagal dengan aman.

### Task 17: Worker `/kompre` dan Pindah Device nyata

- [x] Tulis `docs/worker-patch.md`: route `/kompre`, format request mengikuti cara pt-study memanggil Worker (`psyncFetch` di `../pt-study/index.html`), kunci KV terpisah, `/s` dan `/pt` tidak berubah. Jangan mencari kode Worker dan jangan deploy.
- [ ] Pemilik menempelnya di dashboard Cloudflare.
- [ ] Dengan izin pemilik: uji `/s` memakai progres dummy, termasuk progres besar (semua kartu + 100 riwayat). Bila ditolak karena ukuran, buang riwayat lama dari kode pindah.
- [ ] Pemilik memasukkan token lewat `syncdevice` di dua device; progres bertemu.
- [ ] Rilis perbaikan dengan menaikkan versi di tiga tempat.
