# Token desain

Tampilan Kompre Lisan memakai bahasa visual yang sama dengan Recall UKMPPD (`~/Developer/nottest`): permukaan bergaya Apple yang dikelompokkan (grouped), font sistem, satu lapisan kaca tembus pandang di bagian atas, tombol pil 44 px, tombol utama hitam, dan tag tanpa garis tepi. Semua token berupa CSS variables di `<style>` pada `index.html` (`:root` untuk terang, `html.dark` untuk gelap). Komponen **tidak** boleh memakai warna mentah; selalu lewat token. Pengecualiannya tercatat di bawah.

Warna skala ditulis sebagai triplet RGB (`--n-500: 108 108 114`) agar bisa diberi alfa: `rgb(var(--n-500) / .5)`.

## Permukaan dan garis

| Token | Terang | Gelap | Dipakai untuk |
|---|---|---|---|
| `--bg` | `#f2f2f7` | `#000000` | latar halaman (iOS grouped) |
| `--surface` | `#ffffff` | `#1c1c1e` | kartu, modal |
| `--surface-raised` | `#ffffff` | `#2c2c2e` | elemen di atas kartu |
| `--glass`, `--glass-strong` | `rgb(249 249 251 / .84)` | `rgb(22 22 24 / .84)` | header, bar ujian, header Pasien; selalu dengan `backdrop-filter: blur(30px) saturate(190%)` |
| `--hairline` | `rgb(60 60 67 / .13)` | `rgb(84 84 88 / .42)` | pemisah tipis |
| `--hairline-strong` | `rgb(60 60 67 / .22)` | `rgb(84 84 88 / .7)` | garis tepi input pilihan, tabel |
| `--card-shadow` | `0 1px 1px rgb(0 0 0/.03), 0 8px 24px -14px rgb(0 0 0/.16)` | `none` | kartu (tanpa border) |
| `--seg-on`, `--seg-shadow` | `#fff` + bayangan kecil | `#636366`, tanpa bayangan | segmen aktif (tab HP, tab Pasien) |
| `--overlay` | `rgb(0 0 0 / .28)` | `rgb(0 0 0 / .5)` | scrim modal |
| `--on-ink` | `#ffffff` | `#000000` | teks di atas `--p-600` (tombol utama, chip terpilih) |

## Skala warna (triplet RGB)

| Skala | Peran | Terang (500 / 600) | Gelap (500 / 600) |
|---|---|---|---|
| `--n-50…900` | netral; `50` isi lembut di kartu, `100` isi tombol/chip/input, `500` label sekunder, `800` teks, `900` judul | `108 108 114` / `84 84 90` | `156 156 162` / `190 190 196` |
| `--p-600` | tinta (tombol utama, chip terpilih) | `28 28 30` | `245 245 247` |
| `--a-*` | aksen biru sistem (tautan, fokus, sorotan) | `0 122 255` / `0 98 204` | `10 132 255` / `77 163 255` |
| `--g-*` | hijau (Ingat, benar, selesai) | `52 199 89` / `25 120 50` | `48 209 88` / `50 215 75` |
| `--r-*` | merah (Lupa, salah, wajib) | `255 59 48` / `215 0 21` | `255 69 58` / `255 105 97` |
| `--y-*` | oranye (Sebagian, peringatan, Tambahan) | `255 149 0` / `178 80 0` (`700`) | `255 159 10` / `255 179 64` (`700`) |

Aturan pasangan: latar `-50`/`-100` dengan teks `-600`/`-700` dari skala yang sama (tag, callout). Teks biasa di atas `--bg` atau `--surface` memakai `--n-500` ke atas. Semua pasangan ini lolos AA (≥ 4,5:1) di terang dan gelap.

## Bentuk dan ukuran

| Token / nilai | Nilai |
|---|---|
| `--r-card` | 16 px (kartu, item daftar) |
| `--r-inner` | 12 px (blok di dalam kartu, input, callout) |
| Tombol | pil `999px`, tinggi 44 px (`.btn-sm` 34 px di pointer halus, 44 px di layar sentuh, `.btn-lg` 52 px) |
| Tag (`.chip`) | tinggi 24 px, radius 7 px, tanpa garis tepi |
| Segmen | wadah radius 10 px, segmen 8 px |
| Target sentuh | ≥ 44 px di `@media (pointer: coarse)` |

## Jarak

| Token | Nilai | Dipakai |
|---|---|---|
| `--sp-0`, `--sp-1`, `--sp-1h` | 2 / 4 / 6 px | rapat **di dalam** satu kelompok: label ke nilai, deretan tag |
| `--sp-2` | 8 px | jarak minimum antar kotak (daftar, segmen, chip yang bisa diketuk) |
| `--sp-3`, `--sp-4`, `--sp-5` | 12 / 16 / 20 px | antar kartu/blok; padding callout |
| `--sp-6`, `--sp-8`, `--sp-10` | 24 / 32 / 40 px | antar kolom dan bagian besar |
| `--pad-card` | 18 px | padding kartu |

Margin, gap, dan padding wadah harus memakai skala ini. Padding bagian dalam kontrol (tombol, chip, input, item daftar, segmen) tetap nilai optiknya karena terikat tinggi tetap. Di markup pakai kelas `mt-*`, `mb-*`, `g-*`, `.backbar`, `.page-head`, `.cards` (wadah daftar kartu), bukan inline style. Cek: `node tools/audit-layout.mjs` (lihat `docs/audit-layout.md`).

## Tipografi

Font sistem (`system-ui, -apple-system, 'SF Pro Text', …`), `font-optical-sizing: auto`. Tracking mengikuti ukuran: makin besar makin rapat.

| Peran | Ukuran / tebal / tracking |
|---|---|
| `h1` | 34 px (30 px di ≤ 600 px) / 700 / −0,025em, leading 1,08 |
| `h2` | 20 px / 700 / −0,018em |
| `h3` | 17 px / 600 / −0,014em |
| Isi | 16 px / 400 / −0,011em, leading 1,47 |
| `.small` | 14 px / −0,006em |
| `.tiny`, tag | 12 px / 0 |
| `.label` (eyebrow) | 12 px / 600 / huruf besar / +0,04em |
| Angka | `font-variant-numeric: tabular-nums` (`.num`, timer, skor) |
| Monospace | `ui-monospace, 'SF Mono', Menlo` (`.mono`, kode Pindah Device) |

## Gerak

| Token | Nilai | Dipakai |
|---|---|---|
| `--ease-out` | `cubic-bezier(.2, .8, .2, 1)` | tekan tombol (`scale(.97)`), tile, item |
| `--spring`, `--spring-soft` | kurva `linear()` | modal muncul, isi segmen terbuka |

Gerak masuk (`muncul`, `--spring-soft`, jeda 45 ms per item, maksimal 7 langkah) hanya berjalan selama `.view.baru` (1,2 detik setelah pindah halaman), jadi ketukan yang menggambar ulang tidak memutarnya lagi. Debrief: cincin skor terisi (`isiRing`) dan angka skor membal (`angka`, `--spring`). Mode Pasien: panel mengikuti tab, entri Rekap baru masuk dari bawah. Semua memakai `animation-fill-mode: backwards`.

`prefers-reduced-motion: reduce` mengganti semua gerak dengan fade singkat. `.view` memakai `animation-fill-mode: backwards`: transform yang tertinggal setelah animasi akan mematikan blur header yang menempel.

## Aksesibilitas

- Fokus keyboard: `outline: 3px solid rgb(var(--a-500) / .55)`, offset 2 px. Input memakai cincin `box-shadow` biru.
- `prefers-reduced-transparency: reduce`: header dan tab Pasien menjadi padat tanpa blur.
- `prefers-contrast: more`: garis lebih tegas, kartu/tombol diberi garis tepi, header padat.
- Tidak ada elemen yang menempel di bagian bawah layar.

## Pengecualian warna mentah

- Monitor tanda vital (`.mon`): selalu gelap dengan angka berwarna, meniru monitor sungguhan.
- Penampil slide (`.viewer`) dan banner versi baru (`#updateBanner`): kontras tetap, tidak ikut tema.
- Warna cincin skor (`--c`) diisi `app.js` sesuai pita nilai.
- `theme-color` (`index.html`, `app.js`, `site.webmanifest`): `#f2f2f7` / `#000000`, sama dengan `--bg`.
