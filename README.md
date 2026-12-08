# Color Theory dalam Desain Digital — Presentasi Interaktif

Proyek UTS Multimedia (IF562528), Opsi 1: Presentasi Interaktif.
Presentasi berbasis HTML, CSS, dan JavaScript tanpa framework, berisi 15 slide.

## Cara membuka / menjalankan
1. Ekstrak folder proyek.
2. Jalankan `start_windows.bat` (Windows) atau `start_mac_linux.sh` (Mac/Linux), lalu buka `http://localhost:8000`.
3. Alternatif: buka `index.html` langsung di Chrome. Untuk deploy, unggah folder ini ke GitHub Pages atau Vercel.
Navigasi: tombol Previous/Next, panah keyboard, atau ketuk nomor slide di bar bawah untuk loncat ke slide tertentu.

## Struktur slide
| Slide | Isi |
|---|---|
| 1–2 | Cover, latar belakang, dan tujuan |
| 3–6 | Color Theory: color wheel, harmony dan temperature, contrast, psychology |
| 7–12 | Tiga studi kasus nyata: Google Maps, WhatsApp, Google Products |
| 13–14 | Perbandingan dan kesimpulan, referensi |
| 15 | Penutup |

## Elemen interaktif
- Slide 1: roda warna cover berukuran setengah slide, ketuk satu warna agar kotak dan namanya menonjol.
- Slide 3: kartu penjelasan menonjol saat diketuk. Campur warna primer, sekunder, lalu tersier; tombol Refresh berada di bawah teks petunjuk dan mereset warna sekunder dan tersier.
- Slide 4: roda warna yang bisa digeser dan diketuk (complementary, analogous, triadic), nama warna ditampilkan di luar roda.
- Slide 5: warna teks, latar, dan tombol bisa diganti; semua teks di kotak Diskon (termasuk tulisan tombol) mengikuti warna teks, dan slider Before-After bergerak dari tampilan putih berkontras rendah menuju warna pilihan.
- Slide 6: klik warna untuk melihat kode, makna, dan contoh penggunaannya.
- Slide 7: peta Google Maps kawasan Wisata Pantai Boom (G4). Klik area biru, hijau, abu-abu, kuning, atau titik penanda agar area itu menonjol; keterangan warna dan area tampil di bawah gambar beserta legenda. Klik di luar gambar untuk melihat peta utuh.
- Slide 8: gambar interaktif seukuran kolom kiri. Klik garis lalu lintas, garis berwarna sama tampil menonjol dan keterangannya muncul di bawah gambar.
- Slide 9: ganti warna aplikasi WhatsApp lewat tombol di samping kanan kotak interaktif (tombol ikut berwarna) disertai keterangan tiap warna.
- Slide 11: tombol empat warna Google (merah, kuning, hijau, biru) yang menempel; saat ditekan keempat warna bergabung dengan animasi lalu muncul ikon semua produk Google beserta artinya. Tombol Tebak brand dari warna (5 soal) berada di atas tombol Previous/Next.
- Slide 12: lima ikon Google, ketuk ikon lama untuk melihat versi barunya.
- Slide 13: barcode untuk masuk kuis akhir 15 soal (termasuk soal bergambar) dengan skor akhir.

## Tools yang digunakan
HTML, CSS, JavaScript (vanilla), qrcode-generator (MIT) untuk barcode, font Inter (Google Fonts), Python http.server untuk server lokal, Playwright untuk pengujian.

## Design decisions
- Satu keluarga font (Inter) dan palet utama navy–biru dengan warna aksen sesuai materi agar kontras teks terjaga.
- Setiap studi kasus punya satu interaksi yang langsung di slide agar presentasi tidak hanya berupa penjelasan.
- Navigasi dan interaksi dapat dipakai di layar sentuh (pointer events) dan keyboard.
- Animasi dimatikan otomatis bila pengguna memilih `prefers-reduced-motion`.

## Challenges & solutions
- Fitur interaktif perlu tampil baik di HP: tata letak dibuat responsif dan modal dibatasi tinggi layar.
- Roda warna yang bisa digeser: sudut pointer dikonversi menjadi indeks 12 segmen warna.
- Umpan balik kuis harus jelas: opsi benar ditandai hijau, salah merah, disertai jawaban yang benar dan penjelasan.

## Struktur folder
`index.html`, `slide_02.html` … `slide_15.html` — halaman slide · `fix.css`, `enhance.css` — gaya · `enhance.js` — interaksi · `qrcode.js` — pembuat barcode · `gambar/` — aset gambar · `screenshots/` — bukti hasil.

## Referensi
Daftar referensi lengkap dengan DOI/URL ada pada slide 14. Gambar studi kasus (Google Maps, WhatsApp, Google) digunakan untuk keperluan pendidikan; sumber merujuk pada produk masing-masing.
- Slide 10: tombol warna (latar abu-abu, gelembung hijau, gelembung putih, teks gelap). Klik tombol untuk memunculkan keterangannya, sekaligus menonjolkan bagian yang sama pada tampilan WhatsApp.
- Slide 15: penutup memakai roda warna interaktif yang sama dengan slide 1.


## Catatan revisi
- Slide 1: judul memakai font Fredoka (file `fonts/Fredoka.ttf` sudah disertakan, jadi tampil juga saat offline). Ukuran, posisi, dan tata letak roda warna disamakan dengan slide 15.
- Slide 3: roda warna, tombol Refresh, tulisan, dan bulatan warna sedikit diperkecil agar tidak terpotong.
- Slide 7: tombol kuning dihapus, tombol abu-abu biru menjadi Abu-abu, tombol titik tempat menjadi Kuning/Oranye (titik tempat / area komersial).

## Catatan revisi 5
- Slide 11: ikon 7 produk Google diperbesar; tombol Tebak brand dihilangkan.
- Slide 13: tombol kuis akhir dihilangkan.
- Slide 15: roda warna diperbesar dan digeser ke kiri.

## Catatan revisi 7
- Slide 11: keterangan ikon diturunkan ke dasar kotak.
- Semua slide: tombol Mini Games di bar bawah (Tebak Brand dari Warna, Tebak Logo yang Hilang, Susun Puzzle, Color Memory Game, Color Hunter).

## Catatan revisi 9
- Menu Mini Games memakai ikon.
- Slide 15: kuis rame-rame lewat barcode (bonus, curi poin, bom), langsung mulai setelah isi nama. File baru hanya `kuis.html`.
- Cara pakai: upload folder ini sekali ke https://app.netlify.com/drop (atau Vercel/GitHub Pages), buka link-nya di laptop, ke slide 15, klik Kuis Akhir. Butuh internet; laptop harus tetap di slide 15.
