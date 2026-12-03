---
title: "Latihan AutoCAD 2D: poros bertingkat"
metaTitle: "Latihan AutoCAD teknik mesin: poros bertingkat"
description: "Gambar poros bertingkat di AutoCAD: setengah garis luarnya sebagai polyline, di-chamfer, dicerminkan terhadap sumbu, dan dimensi berantai. Gratis, bertahap."
figure: "Poros bertingkat dalam tampak samping, panjang 150, panjang-panjangnya didimensi berantai."
sourceHash: "8c649e73bc55"
---

Gambar poros bertingkat ini dalam tampak samping, dalam milimeter: panjang 150, dengan diameter 30, 40 dan 30 sepanjang 40, 60 dan 50, dan kedua ujungnya di-chamfer 2 kali 2. Gambar setengah bagian di atas sumbu sebagai satu polyline, chamfer, lalu cerminkan; kemudian tepi yang terlihat melintang poros, sumbunya dan panjang-panjangnya. Diameternya adalah yang disebutkan di sini.

## Steps

### Gambar setengah bagian atas [#half]

Di layer “Garis gambar”, satu <Command id="PLINE" /> dari `0,0`: naik `0,15`, maju `40,0`, naik `0,5`, maju `60,0`, turun `0,-5`, maju `50,0` dan turun `0,-15`, kembali ke sumbu. Enter mengakhirinya.

### Chamfer ujung-ujungnya [#chamfers]

<Command id="CHAMFER" /> (memangkas sudut), lalu <Keyword command="CHAMFER" id="Distance" />: `2`, dan Enter menerima `2` untuk jarak kedua juga. <Keyword command="CHAMFER" id="Multiple" /> memangkas sudut satu demi satu tanpa memulai lagi: pilih dua segmen di sudut setiap ujung.

### Cerminkan [#mirror]

<Command id="MIRROR" />: pilih polyline, tekan Enter, lalu garis cermin dari `0,0` ke `150,0`, yaitu sumbunya, dan Enter untuk mempertahankan aslinya.

### Gambar tepi-tepinya [#edges]

Dengan <Command id="LINE" />, tepi yang terlihat melintang poros, masing-masing `0,30` ke atas dari bawah: dari `2,-15` dan `148,-15` di chamfer, dan dari `40,-15` dan `100,-15` di bahu poros.

### Gambar sumbunya [#axis]

Di layer “Garis sumbu”, sumbunya: garis dari `-8,0` sampai `166,0` dari titik itu.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMLINEAR" /> untuk panjang pertama, 40, diletakkan di bawah. <Command id="DIMCONTINUE" /> melanjutkan dari garis bantu keduanya: `#100,-20`, lalu `#150,-15`, diketik dari titik asal dengan #, dan Enter dua kali untuk mengakhirinya. <Command id="DIMLINEAR" /> terakhir memberikan panjang keseluruhan, 150, lebih ke bawah.
