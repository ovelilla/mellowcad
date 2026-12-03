---
title: "Perintah ATTDISP di AutoCAD"
metaTitle: "ATTDISP di AutoCAD: menampilkan atribut blok"
description: "Cara ATTDISP di AutoCAD menampilkan atribut blok: Normal, ON untuk menampilkan juga yang tak terlihat, OFF untuk menyembunyikan semuanya. Coba gratis online."
figure: "Dua meja yang nomor komponennya berupa atribut tak terlihat: ATTDISP ON menampilkannya di bawah setiap meja, di samping nomor yang terlihat."
sourceHash: "8821fdeb2077"
---

ATTDISP menentukan atribut mana yang ditampilkan referensi blok di dalam gambar. Perintah ini menanyakan pengaturannya, dengan menawarkan yang aktif, Normal pada gambar baru; kata lain apa pun menyatakan bahwa kata kunci tidak valid dan bertanya lagi, dan Enter mempertahankannya. Perubahan menggambar ulang seluruh gambar, `Regenerating model.` seperti yang ditulis AutoCAD 2027, dan disimpan bersama gambar sebagai ATTMODE, satu langkah yang dibatalkan <Command id="U" />. Jika diketik dengan apostrof di dalam perintah, perintah ini juga berjalan di sana.

Perintah ini hanya mengubah apa yang tampil: atribut tak terlihat tetap menyimpan nilainya, dan atribut yang disembunyikan masih bisa diedit dengan <Command id="ATTEDIT" /> atau <Command id="EATTEDIT" />.

## Options

### Normal

Menampilkan setiap atribut seperti saat didefinisikan: yang terlihat, bukan yang didefinisikan dengan <Keyword command="ATTDEF" id="Invisible" /> pada <Command id="ATTDEF" />.

### ON

Menampilkan setiap atribut, termasuk yang tak terlihat.

### OFF

Menyembunyikan setiap atribut, termasuk yang terlihat.

## Questions

### Cara menampilkan atribut yang tidak terlihat di AutoCAD?

Ketik `ATTDISP` dan pilih <Keyword id="ON" />: setiap atribut tampil, termasuk yang tak terlihat. <Keyword id="Normal" /> menyembunyikannya lagi.

### Kenapa atribut blok tidak muncul?

<Command id="ATTDISP" /> mungkin <Keyword id="OFF" />, yang menyembunyikan setiap atribut, atau <Keyword id="Normal" /> dengan atribut yang didefinisikan tak terlihat. Pilih <Keyword id="ON" /> untuk melihat semuanya. Referensi yang bloknya tidak memiliki atribut tidak menampilkan apa pun, apa pun pengaturannya.

### Cara menyembunyikan nilai atribut di AutoCAD?

Definisikan atribut sebagai tak terlihat: mode <Keyword command="ATTDEF" id="Invisible" /> pada <Command id="ATTDEF" />, sebelum Anda membuat blok. ATTDISP <Keyword id="OFF" /> menyembunyikan setiap atribut sekaligus, di seluruh gambar.
