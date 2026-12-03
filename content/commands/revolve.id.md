---
title: "Perintah REVOLVE di AutoCAD"
metaTitle: "Cara REVOLVE di AutoCAD (REV): sumbu dan opsi"
description: "Perintah REVOLVE (REV) memutar profil 2D mengelilingi sumbu menjadi solid 3D, prompt demi prompt: sumbu, Object, X, Y, Z. Coba gratis di browser."
figure: "Profil bertepi diputar satu putaran penuh mengelilingi sumbu Y: sebuah gulungan, dilihat dari tenggara dengan gaya visual Hidden."
sourceHash: "dc0576311912"
---

Perintah REVOLVE memutar profil 2D tertutup mengelilingi sumbu menjadi solid 3D: persegi panjang dengan satu sisi pada sumbu menghasilkan silinder, lingkaran di sampingnya menghasilkan cincin. Pilih profilnya — lingkaran, elips, polyline atau spline tertutup, region — dan tekan Enter; berikan sumbunya dengan dua titik atau dengan salah satu opsinya, lalu sudutnya, dengan Enter untuk satu putaran penuh. Setiap profil menjadi solid di layer aktif dan dihapus, sesuai default DELOBJ. Seluruh perintah adalah satu langkah yang dibatalkan oleh Undo.

Sumbu terletak pada bidang profil, dengan seluruh profil berada di satu sisinya, atau perintah berakhir dengan <Message id="revolveOneSide" /> sebelum sudut ditanyakan. Sudut berputar menurut aturan tangan kanan terhadap sumbu, dari titik pertamanya ke titik keduanya; sudut negatif berputar ke arah sebaliknya. 3D di MellowCAD hanya berupa solid, dan masih parsial: profil terbuka, yang diubah AutoCAD menjadi permukaan, ditolak.

## Options

### MOde

Menanyakan <Keyword id="SOlid" /> atau <Keyword id="SUrface" />, seperti <Command id="EXTRUDE" />: karena belum ada objek permukaan, hanya <Keyword id="SOlid" />, default-nya, yang diterima.

### Object

Default prompt sumbu, sehingga Enter memilihnya: klik garis, polyline, busur atau spline, dan sumbu membentang lurus di antara kedua ujungnya, dari ujung yang lebih dekat dengan klik Anda. Objek tertutup tidak punya ujung: <Message id="revolveClosedAxis" />, dan perintah berakhir.

### X

Sumbu X UCS, melalui titik asalnya.

### Y

Sumbu Y UCS, melalui titik asalnya: profil yang digambar di sebelah kanannya, seperti pada sesi, berubah menjadi benda yang membujur searah Y.

### Z

Sumbu Z UCS, melalui titik asalnya. Profil pada bidang XY UCS tegak lurus terhadapnya, sehingga REVOLVE menjawab <Message id="revolvePerpendicular" /> dan berakhir: Z untuk profil yang berdiri tegak.

### STart

Pada prompt sudut: sudut awal, default-nya selalu 0. Profil diputar ke sana terlebih dahulu, lalu sudut ditanyakan lagi.

### Reverse

Membalik arah sumbu, sehingga sudut berputar ke arah sebaliknya, lalu menanyakan sudut lagi.

### EXpression

Sudut sebagai ekspresi aritmetika, seperti pada <Command id="EXTRUDE" />.

## Missing

Sumbu di luar bidang profil, yang membuat AutoCAD memutar profil menjadi permukaan: di sini REVOLVE menampilkan <Message id="revolveUnable" /> dan berakhir. Busur elips atau tepi solid sebagai sumbu Object. Mode SUrface dan profil terbuka, karena belum ada objek permukaan. Pratinjau yang berputar mengikuti kursor: saat Anda memberikan sudut, yang ditampilkan adalah satu putaran penuh. <Command id="EXPLODE" /> pada solid hasil revolve, yang diubah AutoCAD menjadi permukaan dan region. Grip-nya, dan sudutnya yang diedit di palet Properti.

## Questions

### Apa singkatan perintah REVOLVE di AutoCAD?

`REV`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_REVOLVE` di AutoCAD bahasa apa pun.

### Cara revolve profil mengelilingi sumbu di AutoCAD?

Gambar setengah penampangnya sebagai satu objek tertutup di samping garis sumbu, polyline tertutup atau region. Jalankan REVOLVE, pilih profilnya dan tekan Enter; tekan Enter lagi untuk <Keyword id="Object" /> dan klik garis sumbunya, atau berikan kedua ujungnya; lalu Enter untuk satu putaran penuh.

### Kenapa REVOLVE tidak bisa digunakan?

Paling sering sumbunya memotong profil: REVOLVE menampilkan <Message id="revolveOneSide" /> dan berakhir. Pindahkan sumbu ke tepi profil atau lebih jauh; tepi yang terletak pada sumbu diperbolehkan. Sumbu yang tegak lurus terhadap bidang profil mendapat <Message id="revolvePerpendicular" />, dan profil terbuka ditolak, karena MellowCAD belum punya permukaan.

### Cara revolve hanya sebagian putaran?

Ketik sudutnya, 90 atau 270, pada prompt sudut. <Keyword id="STart" /> memulai putaran lebih jauh, dan <Keyword id="Reverse" /> memutarnya ke arah sebaliknya.
