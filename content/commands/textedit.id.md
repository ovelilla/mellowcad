---
title: "Perintah TEXTEDIT di AutoCAD"
metaTitle: "Perintah TEXTEDIT (ED) di AutoCAD: edit teks"
description: "Perintah TEXTEDIT (ED) digunakan untuk mengedit teks, teks multibaris dan definisi atribut, satu demi satu, dengan Undo dan Mode. Coba gratis di browser."
figure: "Tulisan PALTE yang salah eja pada pelat nama diklik dengan TEXTEDIT dan diketik ulang PLATE, lalu Esc untuk mengakhiri perintah."
sourceHash: "2d0ed6fe5acc"
---

Perintah TEXTEDIT mengedit objek anotasi: ia menyebutkan mode edit yang aktif, Multiple pada awalnya, dan meminta Anda memilih satu objek. Teks satu baris dibuka untuk diketik ulang di tempatnya, teks multibaris di editor <Command id="MTEXT" />, definisi atribut sebagai tag, prompt dan nilai default-nya. Dalam mode Multiple perintah ini lalu meminta objek berikutnya, sampai Esc atau Enter mengakhiri perintah, dan seluruh rangkaian itu adalah satu langkah yang dibatalkan oleh <Command id="U" />. Klik ganda pada teks atau definisi atribut menjalankan TEXTEDIT, dan pada teks multibaris membuka editor untuk objek itu saja.

Esc di editor teks satu baris membuang pengeditan itu dan meminta objek berikutnya; Esc kedua mengakhiri perintah. Objek pada layer yang terkunci menampilkan <Message id="objectOnLockedLayer" /> dan meminta lagi, dan klik pada objek lain meminta lagi tanpa pesan. Satu teks yang dipilih sebelum perintah langsung terbuka.

## Options

### Undo

Membatalkan pengeditan terakhir dalam rangkaian ini dan meminta lagi; jika tidak ada lagi, ia menyatakan perintah sudah dibatalkan seluruhnya.

### Mode

Meminta mode edit: <Keyword id="Single" /> mengakhiri perintah setelah satu objek, <Keyword id="Multiple" /> meminta objek lain. Mode ini disimpan untuk TEXTEDIT berikutnya, di setiap gambar.

## Missing

Teks dimensi: TEXTEDIT tidak mengedit teks dimensi, yang diatur oleh opsi Text dari <Command id="DIMLINEAR" /> saat dimensi diletakkan. Mengedit isi teks di palet Properti. MTEDIT, diketik, dan -MTEDIT. Selama editor terbuka baris perintah menampilkan `TEXTEDIT:`, sedangkan AutoCAD mengedit di tempat dan tidak menanyakan apa pun.

## Questions

### Apa singkatan perintah TEXTEDIT di AutoCAD?

`ED`, lalu Enter atau Space; juga `DDEDIT` dan `TEDIT`, nama lama AutoCAD. `_TEXTEDIT` berfungsi di AutoCAD bahasa apa pun.

### Cara mengedit teks di AutoCAD?

Klik ganda teksnya, atau ketik `ED` dan klik teksnya; ketik ulang lalu tekan Enter. TEXTEDIT lalu meminta teks berikutnya yang akan diedit, sampai Esc. Tinggi dan rotasinya adalah baris di palet Properti, dan gayanya di baris Gaya.

### Cara mengedit beberapa teks satu demi satu?

Biarkan TEXTEDIT dalam mode <Keyword id="Multiple" />, default-nya: setelah setiap teks ia meminta teks berikutnya. <Keyword id="Mode" /> dan <Keyword id="Single" /> membuatnya berakhir setelah satu teks, seperti klik ganda.

### Kenapa klik ganda tidak bisa mengedit teks?

Teks itu mungkin ada pada layer yang terkunci: buka kunci layer itu di Pengelola properti layer. Teks dimensi belum dapat diedit oleh TEXTEDIT, dan nilai atribut blok membuka <Command id="EATTEDIT" />.
