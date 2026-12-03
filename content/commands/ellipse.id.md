---
title: "Perintah ELLIPSE di AutoCAD"
metaTitle: "Cara membuat elips di AutoCAD: ELLIPSE (EL)"
description: "Cara kerja perintah ELLIPSE (EL), prompt demi prompt: satu sumbu dan setengah sumbu lainnya, dari Center, Rotation, dan busur elips Arc. Coba gratis di browser."
figure: "Elips dari kedua ujung sebuah sumbu, satu elips dari Center, dan setengah busur elips Arc, dari 0 sampai 180 derajat."
sourceHash: "2ee0d1b3a8a4"
---

ELLIPSE membuat elips dari kedua ujung satu sumbu, lalu jarak dari titik tengahnya ke ujung sumbu lainnya: setengah panjang sumbu lain itu. Sumbu mana pun boleh lebih panjang. Hasilnya elips sejati, seperti di AutoCAD, bukan polyline, sehingga snap Titik pusat, Kuadran, dan Terdekat bekerja padanya, dan grip-nya memindahkan elips dan mengatur setiap setengah sumbunya. Saat Anda menentukan ujung kedua, garis putus-putus berwarna kuning tua membentang dari ujung pertama; saat menentukan jarak, elips mengikuti kursor. Elips dibuat di layer aktif, dengan properti yang aktif saat elips ditetapkan.

## Options

### Arc

Membuat busur elips: prompt yang sama seperti elips, lalu sudut awal dan sudut akhir, berlawanan arah jarum jam dari ujung sumbu pertama yang Anda tentukan.

### Center

Dimulai dari titik pusat: lalu ujung satu sumbu, lalu jarak ke sumbu lainnya.

### Rotation

Sebagai ganti jarak: sudut putar elips terhadap sumbu pertamanya, seperti lingkaran yang dilihat pada sudut itu. 0 menghasilkan lingkaran; sudut yang selisihnya dengan 90 tidak sampai 0.6 derajat ditolak dengan <Message id="invalid" />.

### Parameter

Pada busur, sebagai ganti sudut awal atau akhir: sudut pada lingkaran tempat elips digambar, yaitu parameter AutoCAD. <Keyword id="Angle" /> kembali ke sudut.

### Included angle

Pada busur, sebagai ganti sudut akhir: seberapa jauh busur menyapu dari titik awal. Enter menerima 180, setengah elips.

## Missing

Isocircle, yang ditawarkan AutoCAD hanya dengan gaya snap isometrik, yang belum dibuat di sini. PELLIPSE 1, elips yang digambar sebagai polyline. Mengarsir atau memberi dimensi pada elips, dan snap Perpotongan, Titik singgung, dan Tegak lurus padanya. Grip panah di ujung busur elips, yang di sini digambar persegi, dan mengetik panjang atau sudut saat grip panas. Titik dengan Z pada prompt jarak diukur pada tampak denah, sedangkan AutoCAD mengukurnya dalam ruang.

## Questions

### Apa singkatan perintah ELLIPSE di AutoCAD?

`EL`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_ELLIPSE` di AutoCAD bahasa apa pun.

### Cara membuat setengah elips di AutoCAD?

Pilih <Keyword id="Arc" />, tentukan sumbu dan jaraknya, lalu sudut awal `0` dan sudut akhir `180`. Atau tekan Enter pada <Keyword id="Included angle" />, yang secara default menyapu 180.

### Cara membuat elips dari titik pusatnya?

Pilih <Keyword id="Center" />, tentukan titik pusat, lalu ujung satu sumbu, lalu jarak dari titik pusat ke ujung sumbu lainnya: kedua setengah sumbu elips.

### Cara membuat lingkaran isometrik di AutoCAD?

AutoCAD membuatnya dengan Isocircle pada ELLIPSE, setelah gaya snap diatur isometrik. Keduanya belum ada di MellowCAD.
