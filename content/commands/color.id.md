---
title: "Perintah COLOR di AutoCAD"
metaTitle: "Perintah COLOR di AutoCAD: warna objek, ByLayer"
description: "Cara COLOR (COL) di AutoCAD mengatur warna objek baru: ByLayer, warna indeks dengan nama atau nomor, atau true color dalam RGB. Coba gratis di browser."
figure: "Sebuah pelat digambar ByLayer, lubangnya merah, lubang bornya dengan true color 0,128,255, lalu COLOR dikembalikan ke ByLayer."
sourceHash: "8f98a2a79cf5"
---

COLOR mengatur warna yang dipakai untuk menggambar objek baru. AutoCAD membuka kotak dialog Select Color; MellowCAD belum memilikinya, sehingga COLOR menjalankan bentuk baris perintah yang juga dimiliki AutoCAD, <Command id="-COLOR" />. Perintah ini meminta warna objek default, dengan menawarkan warna yang aktif, `BYLAYER` pada gambar baru: ByLayer berarti setiap objek mengambil warna layer-nya, dan warna yang dipilih sebagai gantinya adalah warna milik objek itu sendiri. Ketik nomor warna indeks, dari 1 sampai 255, atau nama salah satu dari tujuh warna pertama, atau pilih <Keyword id="Truecolor" />. Enter mempertahankan warna aktif, dan perubahannya adalah satu langkah yang dibatalkan <Command id="U" />.

Kata yang tidak bisa dibaca menampilkan <Message id="colorRequired" />, dan 0, bilangan negatif atau yang melebihi 255 <Message id="invalidColorNumber" />; perintah ini bertanya lagi. Jika diketik dengan apostrof di dalam perintah, `'COLOR`, setiap objek yang digambar setelahnya mengambil warna baru: setiap segmen <Command id="LINE" /> mengambil warna yang aktif saat segmen itu dimulai. COLOR hanya mengatur apa yang digambar berikutnya; palet Properti atau daftar warna di ribbon (Beranda › Properti) mengubah objek yang sudah digambar.

## Options

### Truecolor

Meminta warna sebagai tiga nilai dari 0 sampai 255, merah, hijau dan biru, dipisahkan koma tanpa spasi: `0,128,255` adalah biru sedang. Warna itu tetap true color meskipun ada warna indeks dengan RGB yang sama: setelah `255,0,0`, COLOR menawarkan `255,0,0`, bukan merah.

### BYLAYER

Objek baru mengambil warna layer-nya, seperti pada awalnya.

### RED

Warna indeks 1, juga bisa diketik `1`.

### YELLOW

Warna indeks 2, juga bisa diketik `2`.

### GREEN

Warna indeks 3, juga bisa diketik `3`.

### CYAN

Warna indeks 4, juga bisa diketik `4`.

### BLUE

Warna indeks 5, juga bisa diketik `5`.

### MAGENTA

Warna indeks 6, juga bisa diketik `6`.

### WHITE

Warna indeks 7, juga bisa diketik `7`: putih pada latar belakang gelap dan hitam pada latar belakang terang.

## Missing

Kotak dialog Select Color, Color Books dan bentuk HSL. ByBlock. Transparansi (CETRANSPARENCY), dan default per jenis objek HPCOLOR, HPLAYER, DIMLAYER dan TEXTLAYER.

## Questions

### Apa singkatan perintah COLOR di AutoCAD?

`COL`, lalu Enter atau Space; juga `COLOUR`. Nama lengkapnya juga bisa, dan `_COLOR` di AutoCAD bahasa apa pun.

### Cara mengubah warna objek di AutoCAD?

Pilih objeknya dan pilih warnanya di daftar warna ribbon (Beranda › Properti) atau di baris Warna pada palet Properti: warnanya berubah dalam satu langkah. Atau salin warna objek lain dengan <Command id="MATCHPROP" />. COLOR hanya mengatur warna objek yang digambar setelahnya.

### Apa arti ByLayer di AutoCAD?

Bahwa objek mengambil warna layer-nya, sehingga mengubah warna layer di Pengelola properti layer mengubah setiap objek ByLayer pada layer itu. Itulah default-nya, dan menjaga warna-warna gambar tetap tertata menurut layer: <Command id="LAYER" />.

### Cara memakai warna RGB di AutoCAD?

Pilih <Keyword id="Truecolor" /> dan ketik ketiga nilainya dipisahkan koma, seperti `0,128,255`.
