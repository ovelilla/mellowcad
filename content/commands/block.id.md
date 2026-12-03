---
title: "Perintah BLOCK di AutoCAD"
metaTitle: "Cara membuat blok di AutoCAD: perintah BLOCK (B)"
description: "Cara BLOCK (B) di AutoCAD membuat blok, prompt demi prompt: nama, titik dasar dan objek; mendefinisikan ulang blok, atribut. Coba gratis di browser."
figure: "Sebuah kursi, persegi panjang dan garis, dijadikan blok B1: namanya, titik dasar di tengah sisi depannya, kedua objek dipilih."
sourceHash: "ca24f209008c"
---

BLOCK menyimpan sekumpulan objek di dalam gambar dengan sebuah nama, sehingga <Command id="INSERT" /> bisa menempatkannya lagi sesering yang Anda mau, setiap salinan adalah referensi ke satu definisi itu. Perintah ini meminta nama, lalu titik dasar penyisipan — titik yang dipakai untuk menempatkan setiap referensi — lalu objeknya. Enter mengakhiri pemilihan dan mendefinisikan blok, dan objek yang Anda pilih menjadi referensi ke blok itu, di tempatnya semula. Seluruh perintah adalah satu langkah yang dibatalkan Undo.

BLOCK di AutoCAD membuka kotak dialog Block Definition, yang tidak dimiliki MellowCAD: di sini BLOCK bertanya di baris perintah seperti yang ditanyakan <Command id="-BLOCK" />, seperti konsol AutoCAD. Nama boleh berisi spasi dan sampai 255 karakter, tetapi tidak boleh berisi `< > / \ " : ; ? * | , =` maupun backquote: Enter saja atau nama seperti itu menampilkan <Message id="invalidNewBlockName" /> dan bertanya lagi. Nama yang sudah ada di gambar, dengan huruf besar atau kecil, menanyakan apakah blok itu akan didefinisikan ulang, <Keyword id="Yes" /> atau <Keyword id="No" /> (default-nya, yang mengakhiri perintah).

## Options

### ?

Menampilkan daftar blok di gambar: perintah ini menanyakan blok mana yang dicantumkan, `*` untuk semua secara default atau nama dengan karakter wildcard, menulis nama-nama yang cocok dan jumlah setiap jenis, lalu selesai. Blok anonim, seperti milik array, dihitung, tetapi tidak pernah disebutkan namanya.

## Missing

Kotak dialog Block Definition di AutoCAD: BLOCK bertanya di baris perintah. Di titik dasar, opsi Annotative dan Mode (Retain, Delete): objek selalu diubah menjadi referensi. ATTREQ 0, yang melewati kotak nilai atribut, serta ATTSYNC, ATTREDEF, BATTMAN dan BATTORDER: blok yang didefinisikan ulang membiarkan atribut referensinya seperti semula, seperti AutoCAD. ByBlock: objek di dalam blok tidak bisa mengambil warna, jenis garis atau tebal garis milik referensi, seperti objek yang digambar ByBlock di AutoCAD. Dalam UCS yang diputar, AutoCAD 2027 memindahkan objek yang diubahnya; di sini objek tetap di tempatnya, dengan sengaja.

## Questions

### Apa singkatan perintah BLOCK di AutoCAD?

`B`, lalu Enter atau Space. Di AutoCAD singkatan ini membuka kotak dialog Block Definition; di sini ia bertanya di baris perintah, seperti `-B` (<Command id="-BLOCK" />). `_BLOCK` bisa dipakai di AutoCAD bahasa apa pun.

### Cara membuat blok di AutoCAD?

Ketik `B`, sebuah nama, lalu pilih titik dasar — sebuah sudut, atau tengah sisi tempat blok akan diletakkan — dan pilih objeknya. Enter mendefinisikan blok dan mengubah objek menjadi referensi ke blok itu. Pilihan yang dibuat sebelum perintah juga diambil, setelah titik dasar.

### Cara mendefinisikan ulang blok?

Jalankan BLOCK dengan nama blok itu dan jawab <Keyword id="Yes" />, lalu berikan titik dasar dan pilih objek baru: setiap referensi ke blok itu menampilkan definisi baru. Objeknya tidak boleh berisi referensi ke blok itu sendiri; kumpulan seperti itu ditolak dan perintah berakhir.

### Cara membuat blok dengan atribut?

Definisikan dulu atributnya dengan <Command id="ATTDEF" />, lalu pilih atribut itu bersama objek lainnya: atribut masuk ke blok dalam urutan Anda memilihnya. Referensi yang menggantikannya membuka kotak dengan satu kolom untuk setiap atribut, diberi label dengan prompt-nya dan diisi default-nya: Enter menerapkan nilainya, Escape mempertahankan default-nya.

### Cara explode blok di AutoCAD?

<Command id="EXPLODE" /> mengubah referensi kembali menjadi objek-objek yang ditampilkannya, satu tingkat blok bersarang setiap kali, masing-masing pada layer-nya sendiri dan dengan warnanya sendiri. Atribut kembali sebagai definisinya; nilainya dibuang.
