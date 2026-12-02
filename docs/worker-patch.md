# Patch Worker: route `/kompre`

Worker `recall-sync.farelldwipa.workers.dev` sudah melayani pt-study (`/pt`) dan kode pendek (`/s`). Kompre Lisan butuh satu route baru, **`/kompre`**, dengan protokol yang sama persis seperti `/pt`. Route `/s` dipakai apa adanya (Pindah Device) dan tidak perlu diubah.

Patch ini ditulis tanpa melihat kode Worker. Tempel sendiri di dashboard Cloudflare, sesuaikan nama variabel dengan yang sudah ada.

## Yang dikirim aplikasi (lihat `js/app.js`, `psyncFetch`)

| Permintaan | Header | Body | Jawaban yang diharapkan |
|---|---|---|---|
| `GET /kompre` | `Authorization: Bearer <token>` | – | `200` + body tersimpan + header `X-Enc` (nilai yang dulu dikirim), atau `204` bila belum ada data |
| `PUT /kompre` | `Authorization: Bearer <token>`, `Content-Type: application/octet-stream`, `X-Enc: gzip\|none` | JSON progres, di-gzip bila `X-Enc: gzip` | `200` |

- Token salah: `401`. Batas KV harian: `503`. Path tidak dikenal: `404` (aplikasi lalu menampilkan "Worker belum diperbarui (path /kompre tidak dikenal).").
- CORS sama dengan `/pt`: izinkan origin situs (GitHub Pages dan host privat), metode `GET, PUT, OPTIONS`, header `Authorization, Content-Type, X-Enc`, dan **expose** `X-Enc` supaya aplikasi bisa membacanya.
- Body maksimum sekitar 1 MB sudah lebih dari cukup (progres penuh 33 kasus ≈ 100–300 KB sebelum gzip).

## Kunci KV

Pakai kunci terpisah dari pt-study, misalnya `kompre:doc` untuk body dan `kompre:enc` untuk nilai `X-Enc` (atau metadata KV bila `/pt` memakai metadata). Jangan memakai kunci `/pt`.

## Potongan kode (bentuk umum)

Bila `/pt` ditangani oleh satu fungsi yang menerima path atau prefix kunci, cukup daftarkan `/kompre` dengan prefix `kompre`. Bila belum, polanya kira-kira:

```js
// inside fetch(request, env)
const url = new URL(request.url);
if (url.pathname === "/kompre") return handleDoc(request, env, "kompre");

async function handleDoc(request, env, prefix) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(request) });
  const auth = request.headers.get("Authorization") || "";
  if (auth !== "Bearer " + env.SYNC_TOKEN) return new Response("unauthorized", { status: 401, headers: cors(request) });
  if (request.method === "GET") {
    const { value, metadata } = await env.KV.getWithMetadata(prefix + ":doc", "arrayBuffer");
    if (!value) return new Response(null, { status: 204, headers: cors(request) });
    return new Response(value, { status: 200, headers: { ...cors(request), "X-Enc": (metadata && metadata.enc) || "none", "Content-Type": "application/octet-stream" } });
  }
  if (request.method === "PUT") {
    const enc = request.headers.get("X-Enc") === "gzip" ? "gzip" : "none";
    try { await env.KV.put(prefix + ":doc", await request.arrayBuffer(), { metadata: { enc } }); }
    catch (e) { return new Response("kv", { status: 503, headers: cors(request) }); }
    return new Response("ok", { status: 200, headers: cors(request) });
  }
  return new Response("method", { status: 405, headers: cors(request) });
}
```

`env.SYNC_TOKEN`, `env.KV`, dan `cors()` adalah nama contoh; pakai yang sudah dipakai `/pt`.

## Cek setelah ditempel

1. Buka situs, ketik `syncdevice` di kolom cari mode Belajar, isi token, Aktifkan. Status berubah menjadi "Tersinkron HH.MM".
2. Di perangkat kedua lakukan hal yang sama; progres kedua perangkat bertemu (digabung, yang terbaru menang).
3. Pindah Device: buat kode di perangkat A, ketik di perangkat B, progres tergabung.
