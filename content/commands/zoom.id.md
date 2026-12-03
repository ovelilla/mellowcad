---
title: "Perintah ZOOM di AutoCAD"
metaTitle: "Perintah ZOOM (Z) di AutoCAD: Extents dan Window"
description: "Perintah ZOOM (Z) memperbesar dan memperkecil tampilan: Extents, Window, Previous, Scale nX, Object, All, roda mouse, zoom di dalam perintah. Coba gratis."
figure: "Pelat dengan lubang kecil di dekat sudutnya: ZOOM Extents, lalu jendela di sekitar lubang, yang kemudian memenuhi tampilan."
sourceHash: "cd72af4956e4"
---

Perintah ZOOM memperbesar atau memperkecil tampilan; tidak ada yang bergerak atau berubah ukuran di gambar. Prompt pertamanya menerima sebuah sudut, yang memulai jendela, faktor skala, atau sebuah opsi. Jika diketik dengan apostrof, `'ZOOM` atau `'Z`, perintah ini berfungsi di dalam perintah lain, yang berlanjut sesudahnya. Roda mouse memperbesar dan memperkecil di sekitar kursor, dan klik ganda tombol roda adalah ZOOM Extents. Setiap ZOOM adalah satu langkah undo, ZOOM berturut-turut satu langkah saja, sehingga <Command id="U" /> juga mengembalikan tampilan.

## Options

### All

Membingkai semua yang digambar, seperti <Keyword id="Extents" />.

### Extents

Membingkai semua yang digambar, sebesar yang dimungkinkan jendela. Jika belum ada yang digambar, ia menampilkan <Message id="regeneratingModel" />, dan jika diketik di dalam perintah lain ia menolak dengan <Message id="requiresRegen" />, seperti di AutoCAD.

### Previous

Kembali ke tampilan sebelumnya, sampai 20 tampilan ke belakang. Jika tidak ada lagi: <Message id="noPreviousView" />.

### Scale

Sebuah faktor: `2X` memperbesar dua kali dari tampilan saat ini, `0.5X` setengahnya, dan `2` tanpa X dua kali skala tampilan ZOOM All. `nXP`, faktor ruang kertas (paper space), dibaca sebagai `nX`: di sini hanya ada ruang model. Faktor yang diketik pada prompt pertama melakukan hal yang sama tanpa memilih opsi ini.

### Window

Dua sudut, diklik atau ditarik, membingkai persegi panjang itu. Sudut yang diklik pada prompt pertama melakukan hal yang sama.

### Object

Membingkai objek yang Anda pilih, atau yang dipilih sebelum ZOOM.

## Missing

Realtime: Enter pada prompt pertama mengakhiri ZOOM, sedangkan AutoCAD mulai melakukan zoom dengan mouse; di sini roda mouse yang melakukannya. Dynamic, Center serta Left dan Vmax yang tersembunyi.

## Questions

### Apa singkatan perintah ZOOM di AutoCAD?

`Z`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_ZOOM` di AutoCAD bahasa apa pun. `Z` lalu `E` adalah ZOOM Extents.

### Cara zoom agar seluruh gambar terlihat di AutoCAD?

<Keyword id="Extents" />: ketik `Z`, Enter, `E`, Enter. Atau klik ganda tombol roda mouse.

### Apa arti ZOOM XP di AutoCAD?

`nXP` melakukan zoom pada viewport layout ke skala relatif terhadap ruang kertas: `1/50XP` menampilkan model dengan skala 1:50 pada lembar. MellowCAD tidak memiliki layout, sehingga `XP` dibaca sebagai `X`.

### Cara zoom ke satu objek di AutoCAD?

Pilih <Keyword id="Object" /> dan pilih objeknya, atau pilih objeknya terlebih dahulu lalu jalankan ZOOM Object: tampilan membingkainya.

### Cara kembali ke tampilan sebelumnya?

<Keyword id="Previous" />, berulang kali untuk tampilan-tampilan sebelumnya, sampai 20.
