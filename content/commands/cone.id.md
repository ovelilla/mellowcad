---
title: "Perintah CONE di AutoCAD"
metaTitle: "Cara membuat kerucut 3D di AutoCAD: CONE"
description: "Cara CONE di AutoCAD menggambar kerucut solid 3D atau kerucut terpancung: alas, jari-jari, tinggi, Top radius, Elliptical dan Axis endpoint. Coba gratis online."
figure: "Kerucut dengan jari-jari 20 dan tinggi 40, dari titik pusat alasnya, dilihat dari tenggara dengan gaya visual Hidden."
sourceHash: "1c40f02e6b3c"
---

CONE menggambar kerucut solid 3D: berikan titik pusat alasnya, lalu jari-jari, lalu tinggi, dan kerucut menyempit sampai satu titik. Perintah ini menanyakan hal yang sama dengan <Command id="CYLINDER" />, dengan <Keyword id="Top" /> di prompt tinggi untuk kerucut yang terpancung. Alas terletak pada bidang XY UCS, pada Z titik pusat, dan tinggi naik sepanjang Z-nya; tinggi negatif mengarahkannya ke bawah, dan sebuah titik memberikannya melalui jaraknya dari alas. Radius dan tinggi ditawarkan sebagai default yang diambil dengan Enter, dipakai bersama dengan primitif lainnya. Kerucut terletak pada layer aktif, dan Undo membatalkannya dalam satu langkah.

<Command id="LIST" /> menampilkan posisi, normal, jari-jari alas, jari-jari atas dan tingginya, dan palet Properti memungkinkan Anda mengetiknya. Grip-nya memindahkannya, mengatur tingginya, jari-jari alasnya di setiap seperempat alas, dan jari-jari atasnya. Puncaknya bisa di-snap sebagai titik ujung. Kerucut ini adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" /> dan fitur 3D MellowCAD lainnya, yang hanya berupa solid dan masih parsial.

## Options

### 3P

Di titik pusat alas: meminta tiga titik, dan alasnya adalah lingkaran yang melalui ketiganya, pada bidangnya.

### 2P

Di titik pusat alas: meminta dua ujung diameter alas.

### Ttr

Di titik pusat alas: pilih dua garis, lingkaran atau busur, dengan snap Titik singgung, dan berikan jari-jari: alasnya menyinggung keduanya.

### Elliptical

Di titik pusat alas: alasnya berupa elips, ditentukan oleh kedua ujung sumbu pertamanya dan ujung sumbu kedua, atau dengan <Keyword id="Center" /> dari titik pusatnya. Radius atas mengecilkan elips yang sama.

### Diameter

Di prompt jari-jari: meminta diameter sebagai gantinya, dengan menawarkan dua kali jari-jari terakhir.

### 2Point

Di prompt tinggi: meminta dua titik, dan tingginya adalah jarak di antara keduanya.

### Axis

Di prompt tinggi: meminta titik puncak. Kerucut berjalan dari titik pusat alas ke titik itu ke arah mana pun, dengan alas tegak lurus terhadap sumbunya.

### Top

Di prompt tinggi: meminta jari-jari atas, lalu tinggi lagi. Kerucut berakhir pada lingkaran, bukan titik, menjadi kerucut terpancung; bagian atas yang selebar alas membuat sisi seperti tabung, yang lebih lebar membuat kerucut yang melebar ke atas. Perintah ini menawarkan jari-jari atas kerucut terakhir, awalnya 0.

## Missing

<Command id="EXPLODE" /> pada kerucut, yang di AutoCAD diubah menjadi alas dan permukaannya: MellowCAD tidak memiliki permukaan, sehingga perintah itu menyatakan tidak bisa memecahnya. Mengubah kerucut bundar menjadi kerucut elips dengan mengetik di palet Properti. Dengan `ISOLINES` bernilai 0, titik yang digambar AutoCAD di puncak. Dan yang belum ada pada <Command id="CYLINDER" />: Move, Rotate, Scale dan Mirror dari grip panas, dimensi bertitik saat Anda memberikan jari-jari, dan gaya visual yang belum dimiliki <Command id="VSCURRENT" />.

## Questions

### Cara membuat kerucut di AutoCAD?

Jalankan CONE, berikan titik pusat alas, jari-jari dan tinggi: `0,0`, `20` dan `40` menggambar kerucut pada sesi ini. Putar tampilan untuk melihatnya, dengan sebuah sudut ViewCube atau <Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />.

### Cara membuat kerucut terpancung di AutoCAD?

Di prompt tinggi, pilih <Keyword id="Top" />, ketik jari-jari atas, lalu tingginya. Kerucut berakhir pada lingkaran dengan jari-jari itu.

### Cara membuat kerucut terbalik?

Ketik tinggi negatif: kerucut mengarah ke bawah dari alasnya. Atau pilih <Keyword id="Axis" /> dan berikan titik puncak di mana pun letaknya.

### Apakah alas kerucut bisa berupa elips?

Bisa: pilih <Keyword id="Elliptical" /> di titik pusat alas dan berikan sumbu-sumbunya. Radius atas membuat bagian atas berupa elips yang sama, lebih kecil.
