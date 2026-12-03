---
title: "Perintah ATTDEF di AutoCAD"
metaTitle: "Atribut blok di AutoCAD: perintah ATTDEF (ATT)"
description: "Cara ATTDEF (ATT) di AutoCAD mendefinisikan atribut blok: mode, tag, prompt dan nilai default-nya, lalu letak teksnya. Coba gratis di browser."
figure: "Label pintu: atribut NUM di tengah lingkaran, prompt-nya adalah tag itu sendiri dan nilai default-nya 1, siap dimasukkan ke blok."
sourceHash: "f0fc3d8763e7"
---

ATTDEF mendefinisikan atribut: sebuah tag, prompt dan nilai default, yang ditempatkan di gambar sebagai satu baris teks. Pilih atribut itu bersama objek lain saat Anda membuat blok dengan <Command id="BLOCK" />, dan setiap referensi blok tersebut menyimpan nilainya sendiri untuk atribut itu: nomor pintu, kode komponen, nama ruangan. Sampai saat itu definisinya menampilkan tag-nya.

ATTDEF di AutoCAD membuka kotak dialog Attribute Definition, yang tidak dimiliki MellowCAD: di sini ATTDEF bertanya di baris perintah seperti yang ditanyakan <Command id="-ATTDEF" />, seperti konsol AutoCAD. Perintah ini menyebutkan mode yang aktif dan meminta mode yang akan diubah, sampai Enter melanjutkan. Lalu tag-nya: tanpa spasi, karena spasi mengakhirinya, dan huruf kecil diubah menjadi huruf kapital; Enter saja menampilkan <Message id="tagCannotBeNull" />. Lalu prompt yang akan dipakai <Command id="INSERT" /> untuk menanyakan nilainya, dengan Enter mengambil tag, dan nilai default-nya. Terakhir, letak teksnya, dengan pertanyaan-pertanyaan <Command id="TEXT" />: titik awal, tinggi dan rotasi. Tinggi dan perataan teks adalah milik TEXT, dipakai bersama ke dua arah. Enter di titik awal menempatkan definisi satu baris di bawah definisi terakhir, dengan tinggi, rotasi, gaya dan perataannya, sehingga atribut-atribut sebuah blok bertumpuk satu di bawah yang lain.

## Options

### Invisible

Nilainya tidak tampil pada referensi, sampai <Command id="ATTDISP" /> menampilkannya. Setiap mode adalah sakelar: memilihnya membalik nilainya antara `Y` dan `N`, menulis ulang mode-mode itu dan bertanya sekali lagi. Mode tetap terpasang untuk ATTDEF berikutnya.

### Constant

Setiap referensi menyimpan nilai yang sama, yang diminta ATTDEF sebagai ganti prompt dan default; INSERT tidak pernah menanyakannya.

### Verify

INSERT menanyakan nilainya untuk kedua kalinya, untuk memeriksanya, setelah menanyakan setiap nilai satu kali.

### Preset

INSERT tidak menanyakan nilainya: setiap referensi mengambil nilai default.

### Lock position

Menyala sejak awal: atribut tetap di tempat yang ditentukan blok.

### Justify

Menanyakan dari titik mana teks digantungkan pada titiknya, seperti TEXT: <Keyword id="Left" />, <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" />, atau salah satu dari sembilan titik berdasarkan atas, tengah dan bawah, kiri, tengah dan kanan. Prompt titik awal kemudian meminta titik yang disebutkan: tengah-tengah menempatkan nilai di pusat sebuah label.

### Style

Menanyakan gaya teks yang dipakai, yang menjadi gaya aktif; <Keyword id="?" /> menampilkan daftar gaya di gambar.

## Missing

Kotak dialog Attribute Definition: ATTDEF bertanya di baris perintah. Mode Annotative dan Multiple lines, yang dicantumkan AutoCAD 2027 setelah Lock position, dan baris-baris atribut multibaris. Field, perataan Align dan Fit, dan `?` pada Style yang menanyakan gaya mana yang akan didaftar.

## Questions

### Apa singkatan perintah ATTDEF di AutoCAD?

`ATT`, lalu Enter atau Space; juga `DDATTDEF`. `-ATT` adalah <Command id="-ATTDEF" />, bentuk baris perintahnya, yang di sini juga dijalankan ATTDEF. `_ATTDEF` bisa dipakai di AutoCAD bahasa apa pun.

### Cara membuat blok dengan atribut di AutoCAD?

Gambar simbolnya, lalu jalankan ATTDEF untuk setiap atribut dan tempatkan teksnya di tempat nilai akan tampil. Jalankan <Command id="BLOCK" />, pilih titik dasar dan pilih simbol serta atribut-atributnya, dalam urutan yang harus ditanyakan INSERT. Setiap <Command id="INSERT" /> blok itu lalu menanyakan nilai untuk setiap atribut, dengan menawarkan default-nya.

### Apa perbedaan tag, prompt dan nilai default?

Tag menamai atribut, sebagai pengenal: itulah yang ditampilkan definisinya, dan label kolom di <Command id="EATTEDIT" />. Prompt adalah pertanyaan yang diajukan INSERT untuk nilainya. Default adalah nilai yang ditawarkan, yang diterima dengan Enter.

### Cara mengedit definisi atribut?

Klik dua kali sebelum atribut dimasukkan ke blok: <Command id="TEXTEDIT" /> membuka tag, prompt dan nilai default-nya. Setelah berada di blok, nilai setiap referensi diedit dengan <Command id="ATTEDIT" /> atau <Command id="EATTEDIT" />.
