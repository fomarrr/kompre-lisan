# Laporan katalog Mode Pasien (format 2)

Rencana: `docs/plan-katalog.md`. Katalog dibangun dengan `node tools/katalog/bangun.mjs` (0 error, 0 peringatan).

## Jumlah item

| Katalog | Item |
|---|---|
| anamnesis | 172 |
| pf | 92 |
| penunjang | 105 |
| tindakan: stabilisasi | 45 |
| tindakan: obat | 229 |
| tindakan: prosedur | 30 |
| konsul | 31 |
| diagnosis | 351 |
| disposisi | 6 |

Kasus format 2: k07 (nyeri dada, IGD) dan k01 (DM, poli). Kasus lain masih format lama.

## ⚠ Keputusan yang perlu ditinjau

### Katalog
- ⚠ Respons default "Keluhan utama" (onset, lokasi, sifat, dsb.) netral ("tidak ada keluhan khusus"), karena katalog tidak tahu keluhan pasien. Kasus wajib meng-override item yang relevan.
- ⚠ Format 2 tidak punya tab Edukasi. Edukasi dan modifikasi gaya hidup masuk ke Tindakan (mis. `nf-gizi`, `nf-aktivitas`), dan evaluasi berkala dinilai lewat disposisi pulang-kontrol.
- ⚠ Pencitraan tidak punya nilai rujukan. Peringatan "tanpa rujukan" hanya berlaku untuk grup Lab.
- ⚠ Pada pasien anak, chip dosis menampilkan dosis anak lalu dosis dewasa (dosis dewasa menjadi jebakan).
- ⚠ Hasil penunjang tampil di dua tempat, di barisnya dan di panel "Hasil". Ini disengaja supaya hasil tetap terlihat saat pindah tab.
- ⚠ Daftar obat dan diagnosis disusun AI dari Fornas dan SKDI tanpa verifikasi per item. Dosis umum di chip katalog bukan kunci; kunci tetap dosis di data kasus, yang dicek ke `data/cases`.
- ⚠ Pengecekan kontradiksi lab (`labBertentangan`) memeriksa gabungan teks hasil. Karena itu ada aturan konsistensi `hb`: override DPL wajib disertai override Hb POCT.

### k07 (nyeri dada, IGD)
- ⚠ Pengecoh lama "tunda reperfusi" dihapus. Ketepatan waktu dinilai lewat `waktu.maksMenit` streptokinase dan target door-to-needle < 30 menit.
- ⚠ Beberapa jawaban anamnesis sedikit diubah kata-katanya agar cocok dengan item katalog (perjalanan keluhan, mual + keringat dingin).
- ⚠ `cr-nacl` (cairan kristaloid bolus) dinilai "salah" karena pasien Killip II dengan ronki.
- ⚠ Override Hb POCT ditambahkan, diambil dari nilai Hb di DPL.

### k01 (DM, poli)
- ⚠ Hasil berikut ditambahkan AI demi konsistensi (tidak ada di slide): GD 2 jam PP 290, urin dipstik, UACR 18, tonometri 16, fungsi tiroid normal.
- ⚠ Item lama "evaluasi HbA1c" dan "tunda OHO" tidak dibawa. Alasannya dicatat di `catatan` kasus.
- ⚠ Obat antihipertensi dinilai netral, karena slide tidak memberi obat HT untuk pasien ini.
- ⚠ Neuropati diabetik tidak dijadikan penyerta wajib, meski sensasi monofilamen sedikit menurun.
- ⚠ Tidak ada konsul yang "benar". Konsul dinilai netral atau salah, sehingga area Konsul tidak muncul di skor.
