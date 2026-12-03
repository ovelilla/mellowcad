---
title: "Perintah COPY di AutoCAD"
metaTitle: "Perintah COPY di AutoCAD (CO): menyalin objek"
description: "Cara kerja COPY (CO, CP) di AutoCAD: titik dasar, lalu salinan sebanyak yang Anda tempatkan, dengan Undo dan Exit, atau satu dengan perpindahan. Coba gratis."
figure: "Sebuah lingkaran disalin tiga kali sepanjang X dari satu titik dasar, lalu Enter."
sourceHash: "e74bbdabf97c"
---

COPY menempatkan salinan objek yang Anda pilih: pilih objeknya, berikan titik dasar, lalu titik kedua untuk setiap salinan. Seperti di AutoCAD, yang mode salinnya secara default Multiple, perintah ini terus meminta satu salinan lagi sampai Anda menekan Enter atau memilih Exit, setiap salinan diukur dari titik dasar yang sama. Salinan mempertahankan layer, warna dan setiap properti lain objeknya. Objek yang dipilih sebelum perintah adalah yang disalinnya, dan saat Anda menempatkan salinan, kumpulan objek itu mengikuti kursor.

## Options

### Displacement

Dipilih di prompt titik dasar, atau dengan Enter di sana: meminta satu perpindahan sebagai vektor, `30,0` menempatkan satu salinan 30 sepanjang X, lalu selesai. Default-nya adalah perpindahan terakhir yang dipakai COPY di gambar itu.

### Exit

Mengakhiri perintah, seperti Enter setelah sebuah salinan ditempatkan.

### Undo

Membatalkan salinan terakhir yang ditempatkan. Membatalkan salinan pertama menampilkan <Message id="commandCompletelyUndone" /> dan meminta titik kedua lagi.

## Missing

Single dari COPYMODE (salin sekali lalu selesai) tidak ditawarkan: COPY selalu Multiple, sehingga prompt titik dasar hanya mencantumkan <Keyword id="Displacement" />. Array di titik kedua, deretan salinan berjarak sama di AutoCAD, juga tidak ditawarkan.

## Questions

### Apa singkatan perintah COPY di AutoCAD?

`CO` atau `CP`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_COPY` di AutoCAD bahasa apa pun.

### Cara membuat beberapa salinan sekaligus?

Terus tempatkan: setiap titik yang Anda berikan menjadi satu salinan lagi dari titik dasar yang sama, sampai Enter. Untuk salinan dalam baris, kolom atau mengelilingi titik pusat, <Command id="ARRAY" /> membuatnya sekaligus.

### Cara copy objek dengan jarak tertentu?

Berikan titik dasar, lalu ketik titik kedua sebagai jaraknya: `30,0` menyalinnya 30 sepanjang X, karena input dinamis membaca titik setelah yang pertama relatif terhadapnya. Atau arahkan kursor ke arah tujuan, dengan Ortho atau pelacakan polar, dan ketik jaraknya saja.

### Kenapa tidak ada opsi Array di COPY?

MellowCAD belum menawarkannya. Untuk deretan salinan berjarak sama, <Command id="ARRAYRECT" /> dengan satu baris menghasilkan hal yang sama, dan menyimpannya sebagai satu array yang bisa diedit.
