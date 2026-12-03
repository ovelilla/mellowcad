---
title: "Perintah PTYPE di AutoCAD"
metaTitle: "Perintah PTYPE (DDPTYPE) di AutoCAD: gaya titik"
description: "Perintah PTYPE (DDPTYPE) di AutoCAD: kotak dialog Gaya titik, dua puluh bentuknya, ukuran titik, PDMODE, PDSIZE, dan kenapa titik tidak terlihat. Coba gratis."
figure: "PTYPE membuka kotak dialog Gaya titik; OK-nya menulis PDMODE dan PDSIZE, di sini diketik 35 dan 8, lalu tiga titik digambar di dalam sebuah pelat."
sourceHash: "02cea384a2a9"
---

Perintah PTYPE membuka kotak dialog Gaya titik, yang mengatur cara setiap objek titik dalam gambar digambar: titik yang digambar <Command id="POINT" />, dan titik yang ditinggalkan <Command id="DIVIDE" /> dan <Command id="MEASURE" />. `DDPTYPE` adalah singkatannya, seperti di AutoCAD. Gaya ini milik gambar, bukan milik satu titik: ubah gaya itu dan semua titik berubah sekaligus, dan gaya itu disimpan bersama gambar. Tombolnya ada di samping Koordinat titik di antara alat Utilitas; jika diketik dengan apostrof, `'PTYPE`, kotak dialog terbuka di tengah perintah yang sedang berjalan.

Kotak dialog menampilkan dua puluh bentuk dalam empat baris berisi lima, bentuk yang aktif terpilih: sebuah titik, tidak ada apa-apa, tanda tambah, tanda silang dan garis pendek, lalu masing-masing di dalam lingkaran, di dalam persegi, dan di dalam keduanya. Di bawahnya, Ukuran titik, dan cara membacanya: Atur ukuran relatif terhadap layar, persentase tinggi tampilan, atau Atur ukuran dalam satuan absolut, dalam satuan gambar. Default-nya 5 % relatif terhadap layar. OK menulis pilihan itu sebagai satu langkah yang dibatalkan oleh <Command id="U" />; Batal atau Esc tidak mengubah apa pun. Ukuran yang bukan angka, atau di bawah 0, ditolak (Input tidak valid.) dan kotak dialog tetap terbuka.

Yang ditulis kotak dialog adalah dua variabel, yang juga dapat diketik di baris perintah: PDMODE, bentuknya (0 sampai 4, ditambah 32 untuk lingkaran, 64 untuk persegi, 96 untuk keduanya: 35 adalah tanda silang dalam lingkaran), dan PDSIZE, ukurannya (angka positif dalam satuan gambar, angka negatif persentase layar, 0 berarti 5 %).

## Missing

Tombol Bantuan pada kotak dialog. Titik yang ukurannya relatif terhadap layar mempertahankan ukuran itu di layar saat Anda melakukan zoom, sedangkan AutoCAD mempertahankannya hanya sampai gambar diregenerasi berikutnya.

## Questions

### Apa itu DDPTYPE di AutoCAD?

Singkatan dari PTYPE: keduanya membuka kotak dialog Gaya titik, di AutoCAD bahasa apa pun.

### Kenapa titik tidak terlihat di AutoCAD?

Gaya titik default adalah sebuah titik selebar satu piksel, yang tertutup oleh garis yang melewatinya, dan PDMODE 1 tidak menggambar apa pun. Buka PTYPE dan pilih tanda silang atau bentuk berlingkaran, atau ketik PDMODE dan `3`. Dengan ukuran relatif terhadap layar, titik tetap terlihat pada zoom berapa pun.

### Cara mengubah ukuran titik di AutoCAD?

Di PTYPE, ketik Ukuran titik: persentase layar dengan Atur ukuran relatif terhadap layar, sehingga titik mempertahankan ukurannya saat Anda melakukan zoom, atau satuan gambar dengan Atur ukuran dalam satuan absolut, sehingga titik membesar dan mengecil bersama gambar. Atau ketik PDSIZE: nilai negatif adalah persentasenya.

### Apakah satu titik bisa diberi gaya sendiri?

Tidak: di AutoCAD maupun di sini, gaya titik adalah milik gambar, dan setiap objek titik mengikutinya. Untuk menandai tempat secara berbeda, sisipkan blok di tempat itu; <Command id="DIVIDE" /> dan <Command id="MEASURE" /> dapat menempatkan blok sebagai ganti titik.
