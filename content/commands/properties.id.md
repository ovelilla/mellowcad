---
title: "Perintah PROPERTIES di AutoCAD"
metaTitle: "Perintah PROPERTIES di AutoCAD (PR, Ctrl+1)"
description: "Palet Properti PROPERTIES (PR, Ctrl+1) di AutoCAD: baris Umum dan Geometri, *BERVARIASI*, satu jenis objek sekaligus, pengaturan aktif. Coba gratis di browser."
figure: "Sebuah lingkaran dipilih pada prompt Command, grip-nya tampil, lalu PROPERTIES: palet terbuka di samping gambar dengan baris-baris lingkaran itu."
sourceHash: "c8d7627a41a5"
---

Perintah PROPERTIES membuka palet Properti. Seperti di AutoCAD, ini adalah palet, bukan kotak dialog: palet tetap terbuka selama Anda memilih dan menggambar, mengambang di atas gambar atau tertambat di sisinya, sampai <Command id="PROPERTIESCLOSE" /> menutupnya. Ctrl+1 menampilkan dan menyembunyikannya, dan jika diketik dengan apostrof, `'PROPERTIES`, palet terbuka di tengah perintah yang sedang berjalan. Pada awalnya palet tertutup, seperti di AutoCAD, dan terbuka lagi pada kunjungan berikutnya jika Anda membiarkannya terbuka.

Jika ada objek yang dipilih, palet menampilkan propertinya, dan Anda mengubah salah satunya dengan mengetik atau memilih nilai baru pada barisnya. Umum muncul pertama, dengan urutan AutoCAD: Warna, Layer, Jenis garis, Tebal garis dan Ketebalan, `*BERVARIASI*` jika objek yang dipilih berbeda. Di bawahnya baris khusus setiap jenis: titik awal dan titik akhir, panjang dan sudut sebuah garis; titik pusat, jari-jari, diameter, keliling dan luas sebuah lingkaran; baris busur, elips, verteks dan lebar polyline, titik-titik spline, baris teks, dan referensi blok. Koordinat dalam UCS aktif, dan baris yang hanya melaporkan, seperti Panjang sebuah garis, berwarna abu-abu. Daftar tarik-turun di bagian atas menampilkan `Semua` dan setiap jenis beserta jumlahnya: pilih salah satu untuk melihat dan mengedit jenis itu saja. Jika tidak ada yang dipilih, Umum menampilkan layer, warna, jenis garis dan tebal garis yang aktif, yang Anda atur di sana untuk objek baru. Setiap perubahan adalah satu langkah yang dibatalkan oleh <Command id="U" />. Kategorinya dapat dilipat melalui judulnya, dan masing-masing tetap terlipat atau terbuka untuk jenis objek itu di perangkat ini, seperti yang dilakukan AutoCAD.

## Missing

Skala jenis garis di Umum untuk beberapa objek sekaligus atau, jika tidak ada yang dipilih, untuk objek baru (CELTSCALE); Gaya plot, Transparansi dan Hyperlink, serta Material. Baris geometri beberapa objek sejenis sekaligus, isi teks dan nilai atribut tidak dapat diedit di sini. Tiga tombol di samping daftar jenis (Toggle value of PICKADD Sysvar, Select Objects, Quick Select) dan, jika tidak ada yang dipilih, semua kategori selain Umum.

## Questions

### Apa singkatan perintah PROPERTIES di AutoCAD?

Ctrl+1, yang juga menyembunyikan palet lagi. Diketik: `PR`, `CH` atau `MO`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_PROPERTIES` di AutoCAD bahasa apa pun.

### Kenapa palet Properti hilang dan cara memunculkannya lagi?

Tekan Ctrl+1 atau ketik `PR`: palet tampil lagi di tempat Anda meninggalkannya, mengambang atau tertambat di sisi gambar. Ctrl+1 yang ditekan saat palet tampil akan menyembunyikannya, dan sering kali itulah penyebab palet hilang.

### Cara mengubah properti beberapa objek sekaligus di AutoCAD?

Pilih semuanya, lalu ubah barisnya: setiap objek yang dipilih mendapat nilai baru itu. Baris yang nilainya berbeda menampilkan `*BERVARIASI*` sampai Anda mengaturnya. Untuk mengubah, misalnya, lingkaran saja di antara objek-objek itu, pilih jenis itu di daftar tarik-turun di bagian atas.

### Apa perbedaan PROPERTIES dan MATCHPROP?

PROPERTIES menampilkan dan mengatur nilai objek yang dipilih. <Command id="MATCHPROP" /> menyalin nilai itu dari satu objek ke objek lain, tanpa mengetik nilai.
