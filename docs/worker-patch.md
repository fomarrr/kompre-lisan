# Patch Worker `recall-sync`: Kompre Lisan

Disesuaikan dengan kode Worker yang dipakai sekarang (Recall di `/`, Progress Test di `/pt`, link pendek di `/s`). Cukup **tiga baris** yang berubah. Tempel sendiri di dashboard Cloudflare; Claude tidak men-deploy.

## 1. Route sync pribadi `/kompre`

```diff
-const APPS = { pt: "pt:" }; // path /pt -> kunci berawalan "pt:"; root "/" tetap kunci lama
+const APPS = { pt: "pt:", kompre: "kompre:" }; // path /pt dan /kompre; root "/" tetap kunci lama
```

Kompre Lisan memakai protokol yang sama dengan `/pt` (Worker menganggap semua path non-root sebagai `legacy`), jadi tidak ada kode lain yang perlu diubah:

- `GET /kompre` → `200` + body + `X-Enc`, atau `204` bila belum ada data.
- `PUT /kompre` dengan `X-Enc: gzip|none`, tanpa `If-Match`.
- Data disimpan di kunci `kompre:state`; cadangan harian ikut jalan di `kompre:backup:YYYY-MM-DD`. Kunci Recall (`state`) dan Progress Test (`pt:state`) tidak tersentuh.
- Token sama (`SYNC_TOKEN`), CORS sudah cocok (`X-Enc` sudah di-expose).

## 2. Link pendek Pindah Device menerima kode Kompre Lisan

Kode Kompre Lisan berawalan `KL1.` (gzip) atau `KL0.` (tanpa gzip). Worker sekarang hanya menerima `P2.` sehingga `POST /s` dari Kompre Lisan dibalas `400`. Ukurannya juga lebih besar dari kode Progress Test:

| Progres | Kode `KL1.` |
|---|---|
| Ringan: 100 kartu, 5 ujian | ±4 KB |
| Sedang: 500 kartu, 30 ujian | ±14 KB |
| Penuh: 1.078 kartu, 100 ujian | ±35 KB |

```diff
-const SHORT_MAX = 16 * 1024; // kode progres saat ini ~1-2 KB
+const SHORT_MAX = 64 * 1024; // Progress Test ~1-2 KB, Kompre Lisan sampai ~35 KB
```

```diff
-    if (!/^P2\.[A-Za-z0-9_-]+$/.test(body)) return fail(400, "Format kode progres tidak dikenal.");
+    if (!/^(P2|KL[01])\.[A-Za-z0-9_-]+$/.test(body)) return fail(400, "Format kode progres tidak dikenal.");
```

`SHORT_ORIGINS` tidak perlu diubah: Kompre Lisan tayang di `https://fomarrr.github.io/kompre-lisan/`, origin-nya sama. Akibatnya, link pendek tidak jalan saat aplikasi dibuka dari `localhost` (dibalas 403). Aplikasi lalu memakai link panjang `#p=` sebagai cadangan.

## Sebelum patch ditempel

- Sync pribadi: status menampilkan "Worker belum diperbarui (path /kompre tidak dikenal)." Progres tetap aman di perangkat.
- Pindah Device: kode pendek tidak muncul, aplikasi menampilkan link panjang sebagai gantinya. Pesannya menyebut server tidak terjangkau, padahal penyebabnya format ditolak.

## Hal yang perlu diperhatikan

- **Kuota tulis KV gratis 1.000/hari dipakai bersama** oleh Recall, Progress Test, link pendek, dan Kompre Lisan. Kompre Lisan mengirim `PUT` 5 detik setelah perubahan terakhir (sama seperti pt-study) dan saat tab disembunyikan. Sesi hafalan panjang dengan jeda antarkartu lebih dari 5 detik bisa menghasilkan puluhan sampai ratusan penulisan. Bila kuota mulai sering habis (pesan "Batas harian KV tercapai"), jeda di aplikasi bisa dinaikkan.
- Ukuran dokumen `/kompre` jauh di bawah `MAX_BYTES` (progres penuh ±270 KB sebelum gzip).

## Cek setelah ditempel

1. Buka https://fomarrr.github.io/kompre-lisan/#/belajar, ketik `syncdevice` di kolom cari, isi token, Aktifkan. Status menjadi "Tersinkron HH.MM".
2. Lakukan hal yang sama di perangkat kedua; progres keduanya bergabung (yang terbaru menang).
3. Pindah Device di perangkat A memunculkan kode 8 karakter; ketik kode itu di perangkat B, lalu Gabungkan.
