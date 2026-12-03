---
title: "Perintah CYLINDER di AutoCAD"
metaTitle: "Cara membuat tabung di AutoCAD: CYLINDER (CYL)"
description: "Cara perintah CYLINDER (CYL) membuat tabung solid 3D, prompt demi prompt: alas, jari-jari, tinggi, 3P, 2P, Ttr, Elliptical, dan Axis. Coba gratis di browser."
figure: "Tabung berjari-jari 20 dan setinggi 40, dari titik pusat alasnya, dilihat dari arah tenggara dalam gaya visual Hidden."
sourceHash: "ce397d8dcb5d"
---

CYLINDER (tabung) membuat solid 3D berbentuk tabung: tentukan titik pusat alasnya, lalu jari-jari, lalu tinggi. Alasnya terletak pada bidang XY UCS, pada Z titik pusat, dan tingginya naik sepanjang sumbu Z; tinggi negatif mengarah ke bawah, dan sebuah titik memberi tinggi sesuai jaraknya dari alas, seperti pada <Command id="BOX" />. Jari-jari dan tinggi ditawarkan sebagai default yang diterima dengan Enter, dan dipakai bersama primitif lain serta <Command id="EXTRUDE" />. Tabung dibuat di layer aktif, dan Batalkan meniadakannya dalam satu langkah.

Tabung menyimpan ukurannya: <Command id="LIST" /> menampilkan posisi, normal, jari-jari, dan tingginya, dan di palet Properti jari-jari dan tinggi dapat diketik. Grip-nya memindahkan tabung, mengatur tingginya, dan, di setiap seperempat alas, jari-jarinya. Tabung adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" />, dan fitur 3D MellowCAD lainnya, yang hanya mencakup solid dan masih parsial.

## Options

### 3P

Pada titik pusat alas: meminta tiga titik, dan alasnya adalah lingkaran yang melalui ketiganya, pada bidangnya. Tiga titik pada bidang XY UCS tetap membuat tabung naik sepanjang Z.

### 2P

Pada titik pusat alas: meminta kedua ujung diameter alas; titik kedua dibaca pada bidang titik pertama.

### Ttr

Pada titik pusat alas: pilih dua garis, lingkaran, atau busur, dengan snap Titik singgung, lalu tentukan jari-jari: alasnya menyinggung keduanya, paling dekat dengan titik yang dipilih, pada ketinggiannya.

### Elliptical

Pada titik pusat alas: alasnya berupa elips. Tentukan kedua ujung sumbu pertama, lalu ujung sumbu kedua; atau pilih <Keyword id="Center" /> dan tentukan titik pusatnya, setengah panjang sumbu pertama, lalu ujung sumbu kedua.

### Diameter

Pada jari-jari: meminta diameter sebagai gantinya, dengan tawaran dua kali jari-jari terakhir.

### 2Point

Pada tinggi: meminta dua titik, dan tingginya adalah jarak antara keduanya.

### Axis

Pada tinggi: meminta ujung lain sumbu. Tabung membentang dari titik pusat alas ke titik itu ke arah mana pun, dengan alas tegak lurus terhadap sumbu.

## Missing

<Command id="EXPLODE" /> pada tabung, yang di AutoCAD dipecah menjadi kedua ujungnya dan sebuah permukaan: MellowCAD tidak memiliki permukaan, jadi perintah itu menyatakan tidak dapat memecahnya. Move, Rotate, Scale, dan Mirror dari grip panas, serta tinggi yang diseret melewati alas. Dimensi bertitik-titik yang digambar AutoCAD saat Anda memberi jari-jari, titik-titik elips, dan sumbu. Mengubah tabung bulat menjadi tabung elips dengan mengetik di palet Properti. Siluet yang digambar `DISPSILH` di AutoCAD. Pada tampak denah, saat lingkaran atas menutupi lingkaran alas, snap Terdekat menemukan lingkaran alas, sedangkan AutoCAD menemukan lingkaran atas. Gaya visual yang belum dimiliki <Command id="VSCURRENT" /> selain 2D Wireframe, Hidden, dan Conceptual.

## Questions

### Apa singkatan perintah CYLINDER di AutoCAD?

`CYL`. Ketik, lalu tekan Enter atau Space, kemudian tentukan titik pusat alas, jari-jari, dan tinggi: `0,0`, `20`, dan `40` membuat tabung pada sesi ini.

### Cara membuat tabung horizontal di AutoCAD?

Pilih <Keyword id="Axis" /> saat diminta tinggi dan tentukan ujung lain sumbu: dari alas di `0,0,0`, titik `60,0,0` membaringkan tabung sepanjang X.

### Cara membuat tabung berlubang atau pipa di AutoCAD?

Buat dua tabung dari titik pusat yang sama, yang dalam lebih kecil, lalu jalankan <Command id="SUBTRACT" />: pilih yang luar, Enter, yang dalam, Enter.

### Kenapa tabung terlihat seperti lingkaran?

Anda melihatnya dari atas, pada tampak denah. Putar tampilan: salah satu sudut ViewCube, <Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />, atau <Command id="3DORBIT" />.
