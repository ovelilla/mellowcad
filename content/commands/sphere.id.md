---
title: "Perintah SPHERE di AutoCAD"
metaTitle: "Cara SPHERE di AutoCAD: membuat bola 3D"
description: "Perintah SPHERE menggambar bola solid 3D, prompt demi prompt: titik pusat dan jari-jari, Diameter, 3P, 2P, Ttr, dan kenapa tampil sebagai garis. Coba gratis."
figure: "Bola berjari-jari 25 dari titik pusatnya, dilihat dari tenggara dengan gaya visual Conceptual."
sourceHash: "c7bc67d1d847"
---

Perintah SPHERE menggambar bola solid 3D: berikan titik pusat, lalu jari-jarinya. Jari-jari yang diklik dengan mouse dibaca pada bidang yang melalui titik pusat, dan jari-jari terakhir ditawarkan sebagai default yang dipilih Enter, dipakai bersama <Command id="CYLINDER" />, <Command id="CONE" /> dan bentuk dasar lainnya. Bola berada di layer aktif, dan Undo membatalkannya dalam satu langkah.

Dalam 2D Wireframe dan Hidden, bola digambar sebagai garis: meridian dan garis lintang, sebanyak yang ditentukan `ISOLINES`, dan tidak ada snap lain padanya selain titik pusatnya. <Command id="LIST" /> menampilkan posisi dan jari-jarinya, dan palet Properti memungkinkan Anda mengetik jari-jari atau diameter. Grip-nya memindahkannya dan, di setiap seperempat ekuatornya, mengatur jari-jarinya. Bola ini adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" /> dan perintah 3D MellowCAD lainnya, yang hanya berupa solid dan masih parsial.

## Options

### 3P

Pada titik pusat: menanyakan tiga titik, dan bola berpusat pada lingkaran yang melalui ketiganya, dengan jari-jari lingkaran itu.

### 2P

Pada titik pusat: menanyakan kedua ujung sebuah diameter, di mana pun dalam ruang.

### Ttr

Pada titik pusat: klik dua garis, lingkaran atau busur, dengan snap Titik singgung, dan berikan jari-jari: titik pusat terletak pada lingkaran berjari-jari itu yang menyinggung keduanya, pada ketinggian keduanya.

### Diameter

Pada jari-jari: menanyakan diameter sebagai gantinya, dengan menawarkan dua kali jari-jari terakhir.

## Missing

<Command id="EXPLODE" /> pada bola, yang diubah AutoCAD menjadi permukaan: MellowCAD tidak punya permukaan, sehingga perintah itu menyatakan tidak dapat memecah bola. Move, Rotate, Scale dan Mirror dari grip panas, dan perintah 3D khususnya (3DSCALE): <Command id="3DMOVE" /> dan <Command id="3DROTATE" /> memindahkan dan memutarnya. Siluet yang digambar `DISPSILH` di AutoCAD. Gaya visual yang belum ada di <Command id="VSCURRENT" /> selain 2D Wireframe, Hidden dan Conceptual.

## Questions

### Cara membuat bola di AutoCAD?

Jalankan SPHERE, berikan titik pusat, lalu jari-jarinya: `0,0,0` dan `25` menggambar bola pada sesi. Putar tampilan agar bentuknya terlihat bulat, dengan salah satu sudut ViewCube atau <Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />.

### Kenapa bola terlihat seperti lingkaran dengan garis-garis?

2D Wireframe dan Hidden menggambar bola sebagai meridian dan garis lintangnya; dalam tampilan denah semua itu berupa lingkaran dan garis-garis yang melintasinya. <Command id="VSCURRENT" /> dengan <Keyword command="VSCURRENT" id="Conceptual" /> memberinya bayangan, dan `ISOLINES` mengatur berapa banyak garis yang ditampilkan.

### Cara membuat setengah bola di AutoCAD?

Gambar bolanya, lalu potong melalui titik pusatnya dengan <Command id="SLICE" />: tiga titik pada bidang, atau <Keyword command="SLICE" id="XY" /> dan titik pusatnya, lalu sisi yang dipertahankan.

### Cara membuat bola dengan diameter di AutoCAD?

Pada jari-jari, pilih <Keyword id="Diameter" /> dan ketik diameternya. Dengan <Keyword id="2P" />, kedua ujung sebuah diameter juga menempatkan bola.
