---
title: "Latihan AutoCAD 2D: sebidang tanah"
metaTitle: "Latihan AutoCAD sipil: luas dan sisi tanah"
description: "Gambar sebidang tanah di AutoCAD dari panjang dan sudut sisinya dengan koordinat polar, lalu ukur luasnya dan beri dimensi. Gratis, langkah demi langkah."
figure: "Sebidang tanah bersisi lima, dalam meter, setiap sisi dan satu sudutnya diberi dimensi."
sourceHash: "f5542a75eef7"
---

Gambar sebidang tanah ini, dalam meter, dari panjang dan arah sisi-sisinya: 40 pada 0°, 30 pada 80°, 35 pada 155° dan 25 pada 230°, lalu kembali ke titik awal. Ukur luas dan kelilingnya, lalu beri dimensi setiap sisi dan sudut pada titik sudut keduanya. Koordinat polar, panjang dan sudut, menggambar setiap sisi dari ujung sisi sebelumnya. Skala dimensi gambar ini sudah diatur untuk meter.

## Steps

### Gambar batasnya [#boundary]

Di layer “Garis gambar”, <Command id="PLINE" /> dari `0,0`, lalu setiap sisi sebagai panjang dan sudutnya: `40<0`, `30<80`, `35<155` dan `25<230`, masing-masing diukur dari titik terakhir. <Keyword command="PLINE" id="Close" /> menggambar sisi kelima dan menutup batasnya: satu objek, yang dapat diukur oleh <Command id="AREA" />.

### Ukur luasnya [#area]

<Command id="AREA" />, lalu <Keyword command="AREA" id="Object" />, dan pilih batasnya: baris perintah memberikan luasnya, dalam meter persegi, dan kelilingnya.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMALIGNED" /> lalu Enter pada prompt pertamanya: perintah itu kemudian meminta sebuah objek, dan klik pada sebuah sisi memberi dimensi sisi itu, sejajar dengannya. Letakkan masing-masing di luar bidang tanah. <Command id="DIMANGULAR" /> pada dua sisi yang bertemu di `40,0` memberikan sudut di antara keduanya, 100°.
