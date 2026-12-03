---
title: "Perintah ROTATE di AutoCAD"
metaTitle: "Cara ROTATE di AutoCAD (RO): fungsi dan opsi"
description: "Perintah ROTATE (RO) di AutoCAD, prompt demi prompt: titik dasar dan sudut, Copy agar aslinya tetap, Reference untuk memutar ke sudut tertentu. Coba gratis."
figure: "Persegi panjang diputar 30° terhadap sudutnya dengan Copy, aslinya dipertahankan."
sourceHash: "0e5ae021e108"
---

Perintah ROTATE memutar objek yang Anda pilih terhadap sebuah titik dasar: pilih objeknya, berikan titik dasar, lalu sudutnya — diketik, atau diklik sebagai titik yang arahnya dari titik dasar menjadi sudut itu. Baris pertamanya menyebutkan arah mana yang positif, berlawanan arah jarum jam secara default (ANGDIR), dan di mana letak 0 (ANGBASE). Enter pada sudut mengulangi putaran terakhir, 0 pada gambar baru. Objek berputar terhadap sumbu yang sejajar dengan Z UCS melalui titik dasar, sehingga dalam 3D ketinggiannya tetap. Putaran itu adalah satu langkah yang dibatalkan oleh Undo.

## Options

### Copy

Memutar salinannya dan membiarkan objek di tempatnya, dengan menampilkan <Message id="rotatingCopy" />. Prompt lalu menanyakan sudut lagi.

### Reference

Memutar dari sudut yang ada ke sudut yang Anda inginkan: menanyakan sudut acuan (diketik, atau dua titik yang mengukurnya), lalu sudut baru, dan memutar sebesar selisihnya. Untuk mendatarkan tepi yang miring, klik kedua ujungnya sebagai acuan dan ketik 0.

### Points

Pada sudut baru dari Reference: sudut baru adalah sudut garis di antara dua titik yang Anda klik, sehingga objek sejajar dengan tepi yang sudah digambar.

## Missing

Selama Anda memberikan sudut, objek yang diputar mengikuti kursor dengan warna masing-masing objek, tetapi tidak dengan jenis garis atau tebal garisnya.

## Questions

### Apa singkatan perintah ROTATE di AutoCAD?

`RO`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_ROTATE` di AutoCAD bahasa apa pun.

### Cara memutar objek agar sejajar dengan objek lain di AutoCAD?

Pilih <Keyword id="Reference" />, klik dua titik di sepanjang tepi objek, lalu pilih <Keyword id="Points" /> dan klik dua titik di sepanjang garis yang harus diikutinya.

### Cara rotate objek tanpa menghilangkan aslinya di AutoCAD?

Pilih <Keyword id="Copy" /> sebelum memberikan sudut: salinannya berputar dan aslinya tetap.

### Kenapa ROTATE memutar ke arah yang salah?

Sudut positif berputar berlawanan arah jarum jam, seperti yang disebutkan ANGDIR pada baris pertama. Ketik sudut negatif, `-30`, untuk memutar searah jarum jam.
