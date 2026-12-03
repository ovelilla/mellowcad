---
title: "Perintah UCSICON di AutoCAD"
metaTitle: "UCSICON di AutoCAD: ikon UCS on, off, origin"
description: "Perintah UCSICON menampilkan atau menyembunyikan ikon UCS dan meletakkannya di titik asal atau di sudut: ON, OFF, Noorigin, ORigin. Coba gratis di browser."
figure: "UCSICON Noorigin mengirim ikon ke sudut; UCS memindahkan titik asal ke undakan blok, dan ORigin menggambar ikon di sana, X merah, Y hijau dan Z biru."
sourceHash: "c431e70eda01"
---

Perintah UCSICON menampilkan atau menyembunyikan ikon UCS, lengan X dan Y yang menunjukkan di mana UCS aktif berada dan ke mana arahnya, dan menentukan letaknya: di titik asal UCS, atau di sudut kiri bawah gambar. Satu-satunya prompt menawarkan keadaan saat ini sebagai default, sehingga Enter mempertahankannya. Pengaturan ini disimpan di gambar, dan setiap UCSICON adalah satu langkah undo.

Ikonnya adalah ikon 3D AutoCAD 2027: satu lengan untuk X dan satu untuk Y, sebuah huruf di setiap ujung, dan sebuah persegi di titik asal selama UCS adalah UCS dunia. Di luar tampak denah, lengan Z menunjukkan ke mana Z dari UCS mengarah, dan lengan yang terlihat dari ujungnya tidak digambar. Pada 2D Wireframe ikon berwarna putih; pada Hidden dan Conceptual X-nya merah, Y hijau dan Z biru. Jika diketik dengan apostrof, `'UCSICON` mengatur variabel UCSICON sebagai gantinya, bahkan di dalam perintah lain: 0 sampai 3, dengan 1 menampilkan ikon dan 2 meletakkannya di titik asal.

## Options

### ON

Menampilkan ikon.

### OFF

Menyembunyikan ikon. UCS tetap ada, dan apa yang Anda gambar tetap terletak di dalamnya.

### Noorigin

Mempertahankan ikon di sudut kiri bawah gambar, di mana pun titik asal berada.

### ORigin

Menggambar ikon di titik asal UCS, default-nya. Jika titik asal berada di luar layar, atau begitu dekat dengan tepinya sehingga ikon tidak muat, ikon pindah ke sudut kiri bawah sampai titik asal kembali terlihat.

## Missing

All, yang di AutoCAD menerapkan pengaturan ke setiap viewport (di sini hanya ada satu); Selectable, grip ikon; dan Properties, kotak dialog UCS Icon, dengan gaya 2D, ukuran, tebal garis dan warnanya.

## Questions

### Cara menghilangkan ikon UCS di AutoCAD?

Ketik `UCSICON`, tekan Enter, lalu <Keyword id="OFF" />. <Keyword id="ON" /> menampilkannya kembali.

### Cara memindahkan ikon UCS ke titik asal?

UCSICON, lalu <Keyword id="ORigin" />: ikon terletak di titik asal UCS. Jika tetap di sudut, titik asal berada di luar layar atau terlalu dekat dengan tepinya: lakukan pan atau zoom out. <Keyword id="Noorigin" /> mempertahankannya di sudut.

### Apa arti persegi pada ikon UCS?

Bahwa UCS adalah sistem koordinat dunia. Pindahkan atau putar UCS dengan <Command id="UCS" /> dan perseginya hilang; <Command id="UCS" /> dan Enter mengembalikan sistem koordinat dunia, beserta perseginya.

### Cara mengubah gaya, ukuran atau warna ikon UCS?

Di AutoCAD, dengan Properties dari UCSICON, kotak dialog UCS Icon. MellowCAD belum memilikinya: ikon digambar seperti default AutoCAD 2027, gaya 3D.
