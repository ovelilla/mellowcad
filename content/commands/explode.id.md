---
title: "Perintah EXPLODE di AutoCAD"
metaTitle: "Perintah EXPLODE (X) di AutoCAD: cara memecah"
description: "Cara kerja perintah EXPLODE (X): polyline menjadi garis dan busur, blok menjadi objeknya, teks menjadi baris, arsiran menjadi garisnya. Coba gratis di browser."
figure: "Persegi panjang, satu polyline, dipecah menjadi empat garis, lalu salah satunya dihapus sendiri."
sourceHash: "479cf1cd58d9"
---

EXPLODE (memecah objek) memecah objek gabungan menjadi objek-objek penyusunnya. Pilih objeknya dan tekan Enter: polyline menjadi garis dan busur sepanjang garis tengahnya, referensi blok menjadi objek-objek bloknya, satu tingkat ke bawah, teks multibaris menjadi satu teks satu baris untuk setiap baris yang ditampilkannya, dan arsiran berpola menjadi garis-garis polanya. Setiap potongan mempertahankan layer dan properti objek asalnya; potongan dari blok mempertahankan milik mereka sendiri. Polyline yang memiliki lebar kehilangan lebarnya, dan EXPLODE menyebutkannya. Garis, lingkaran, busur, teks satu baris, dan dimensi tidak dapat dipecah: semuanya ditolak saat dipilih, sedangkan spline, elips, atau arsiran solid ditolak saat seleksi ditutup. Pemecahan adalah satu langkah yang dibatalkan oleh Batalkan.

## Missing

Dimensi, yang dipecah AutoCAD menjadi garis, anak panah, dan teks, tetapi ditolak MellowCAD. Arsiran yang polanya tidak disertakan di sini ditolak seperti arsiran solid, dan teks multibaris yang dipecah terletak di tempat font menggambarnya, sedikit bergeser dari letaknya di AutoCAD.

## Questions

### Apa singkatan perintah EXPLODE di AutoCAD?

`X`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_EXPLODE` di AutoCAD bahasa apa pun.

### Cara membatalkan explode di AutoCAD?

Ketik <Command id="U" /> atau tekan Ctrl+Z segera: pemecahan adalah satu langkah undo. Kemudian, <Command id="JOIN" /> menyambungkan kembali garis dan busur yang bersambung ujung ke ujung menjadi satu polyline, dan <Command id="BLOCK" /> menjadikan objek-objek itu satu blok lagi.

### Apakah teks bisa di-explode di AutoCAD?

Teks multibaris, bisa: setiap barisnya menjadi teks satu baris. Teks satu baris sudah merupakan potongan terkecil, dan EXPLODE menolaknya.

### Cara explode blok di AutoCAD?

Pilih referensi bloknya dan tekan Enter: referensi itu menjadi objek-objek bloknya, di tempat referensi menggambarnya. Blok di dalamnya tetap menjadi blok: pecah lagi. Atribut kembali sebagai definisinya, tanpa nilainya.
