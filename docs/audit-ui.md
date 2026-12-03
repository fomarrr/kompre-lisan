# Audit UI

Tanggal: 2026-12-03. Pedoman: skill UI/UX Pro Max (aksesibilitas, target sentuh, fokus, state kosong/error). Identitas visual dipertahankan: palet, font, dan gaya kartu tidak diganti. Tidak ada elemen yang menempel di bawah layar.

Cara ukur: skrip audit di browser (rasio kontras WCAG per elemen teks terhadap latar efektif, ukuran semua elemen interaktif) di 390px (pointer sentuh) dan 1440px (mouse), tema terang dan gelap. Halaman: Beranda, Belajar (daftar dan kasus), Simulasi (setup, ujian, debrief), Pasien (daftar, sesi, debrief), flashcard.

## Prioritas tinggi (diperbaiki)

1. **Kontras tombol merah dan hijau di bawah AA.** Teks putih di `.btn-red` 3,9:1 (Pindah Device, "Lagi" flashcard, tombol konfirmasi hapus) dan di `.btn-green` 2,5:1 ("Bisa" flashcard, "Sudah dipelajari"). Sama di terang dan gelap.
   Perbaikan: warna yang sama digelapkan satu tingkat: merah `#c9353b` (5,2:1), hijau `#047857` (5,5:1).
2. **Fokus keyboard tidak terlihat** di tab navigasi, item daftar kasus/pasien, aksi baris pasien (`.pact`), chip dosis/edukasi, tab Pasien, opsi pilihan, thumbnail gambar, `summary`, dan checkbox di setup Simulasi.
   Perbaikan: satu cincin fokus untuk semua `a`, `button`, `summary`, `[tabindex]`, dan label berisi checkbox.
3. **Target sentuh di HP < 44px.** `.btn-sm` 32px (Keluar, Selesai, Cek, Selesai bagian, Tunggu, Flashcard, Daftar kasus), tombol ikon 38px, tab navigasi 34px, tab Pasien 34px, aksi baris pasien 27px, `summary` "Atur ujian" 20px, checkbox setup 18px, tautan "Lihat di Belajar" 14px, tutup disclaimer 38×32.
   Perbaikan: di `pointer: coarse` semua tombol minimal 44px, tombol ikon 44×44, aksi baris pasien, `summary`, label checkbox, input/select, tautan kecil 44px. Tab navigasi dan tab Pasien 40px di dalam wadah pil berpadding (area sentuh efektif 46–48px). Ukuran di laptop tetap ringkas.

## Prioritas sedang (diperbaiki)

4. **Warna skor tanpa token tema.** Angka skor di riwayat dan debrief memakai hex tetap (`#10b981`, `#0ea5e9`, `#f59e0b`, `#ef4444`): 2,1–3,8:1 di tema terang. Perbaikan: token `--g-600`, `--a-600`, `--y-700`, `--r-600` (≥ 4,5:1 di kedua tema).
5. **Fokus tertutup header sticky.** Elemen yang difokus atau ditautkan bisa tersembunyi di bawah header/bar ujian. Perbaikan: `scroll-padding-top` di `html`.
6. **State error buntu dan tidak diumumkan.** "Kasus tidak ditemukan", "Hasil tidak ditemukan", "Data pasien tidak dapat dimuat", "Data kasus tidak dapat dimuat", peringatan penyimpanan: tanpa `role="alert"` dan tanpa jalan keluar. Perbaikan: `role="alert"`, tautan kembali ke halaman induk, saran "periksa koneksi lalu muat ulang".
7. **Loading dan hasil cari kosong tidak diumumkan.** "Memuat…" daftar pasien dan "Tidak ada kasus yang cocok" tanpa `role="status"`; hasil kosong tanpa saran. Perbaikan: `role="status"` dan saran ("Coba kata lain atau pilih Semua stase").
8. **Kontras tipis.** Satuan monitor pasien (`x/mnt`) 4,49:1 dan label "Temuan pada pasien" 4,48:1. Perbaikan: satuan monitor alfa 0,6; label temuan `--n-600`.

## Prioritas rendah (dicatat, belum diubah)

9. **Spacing lewat inline style.** ±100 `style="margin…"` di `js/app.js` dengan nilai campuran (6, 8, 10, 12, 14px). Tampak konsisten di layar, tapi rawan bergeser; sebaiknya kelas utilitas jarak.
10. **Ukuran label 11px dan teks `.tiny` 12px** di layar padat (label kartu, catatan biaya waktu). Kontras lolos; keterbacaan di HP kecil pas-pasan.
11. ~~**Tab Pasien bergulir horizontal** tanpa petunjuk.~~ Diperbaiki di 2026-12-03-19: fade di tepi yang masih menyembunyikan tab, tab aktif otomatis digulir agar terlihat penuh.
12. **Konsistensi tombol kembali.** Halaman flashcard memakai "Kembali" (ghost, kiri atas), debrief Pasien memakai "Pasien", debrief ujian memakai tombol di bawah konten. Fungsinya benar; posisinya belum seragam.
13. **Tanpa skip link** ke konten utama. Header pendek, jadi dampaknya kecil.

## Hasil cek setelah perbaikan

- 390px (sentuh), terang dan gelap: tidak ada teks di bawah AA; semua target ≥ 44px kecuali tab pil 40px (wadah 46–48px).
- 1440px, terang dan gelap: tidak ada teks di bawah AA di Beranda, Belajar, Simulasi, ujian, debrief ujian, Pasien, sesi pasien, debrief pasien, flashcard.
- Cincin fokus terlihat saat Tab di header, bar pasien, dan daftar.
