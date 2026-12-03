---
title: "Perintah SECTION di AutoCAD"
metaTitle: "Perintah SECTION di AutoCAD (SEC): penampang 3D"
description: "Perintah SECTION (SEC) membuat region di tempat bidang memotong solid 3D, prompt demi prompt: 3points, Object, Zaxis, View, XY, YZ, ZX. Coba gratis di browser."
figure: "Balok berlubang tembus, dipotong bidang ZX melalui titik pusat lubang: SECTION membuat profilnya, dipindahkan ke depan, dua persegi panjang dengan celah lubang di antaranya."
sourceHash: "145e1e254bd2"
---

Perintah SECTION membuat penampang solid 3D: region di tempat sebuah bidang memotong setiap solid, dan solidnya tetap seperti semula. Perintah ini menanyakan solidnya, sampai Enter: seperti di AutoCAD 2027, set yang dipilih sebelumnya dibuang dan ditanyakan lagi, yang bukan solid dilewati, dan set tanpa solid menampilkan <Message id="noSolidsSelected" />. Lalu bidangnya: secara default Anda memberikan tiga titik pada bidang itu, dan opsi-opsinya memberikan bidang dengan cara lain, seperti pada <Command id="SLICE" />.

Setiap solid yang dipotong bidang mendapat region-nya, yang terletak pada bidang itu: balok dengan lubang tembus menghasilkan garis luarnya dengan celah lubang, silinder yang dipotong sepanjang sumbunya menghasilkan persegi panjang. Bidang pada salah satu sisi solid menghasilkan sisi itu. Solid yang tidak terkena bidang menampilkan <Message id="sectionMissedOne" />. Region memakai layer dan properti yang aktif, bukan milik solidnya; <Command id="MOVE" /> mengeluarkannya agar terlihat, <Command id="AREA" /> dan <Command id="MASSPROP" /> mengukurnya, dan <Command id="EXTRUDE" /> mengubahnya menjadi solid. Seluruh perintah adalah satu langkah undo. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### Object

Mengambil bidang dari objek yang Anda klik: lingkaran, elips, busur, spline 2D atau polyline 2D.

### Zaxis

Menanyakan satu titik pada bidang, lalu satu titik pada sumbu Z-nya, garis yang tegak lurus terhadap bidang itu.

### View

Bidang yang sejajar dengan layar, melalui titik yang Anda berikan.

### XY

Bidang XY UCS, melalui titik yang Anda berikan: titik pada suatu ketinggian membuat penampang mendatar di sana. Enter memilih titik asal UCS.

### YZ

Bidang YZ UCS, melalui titik yang Anda berikan; Enter memilih titik asal UCS.

### ZX

Bidang ZX UCS, melalui titik yang Anda berikan; Enter memilih titik asal UCS. Penampang pada sesi adalah bidang ini melalui titik pusat lubang.

### 3points

Tiga titik pada bidang, yang dengan begitu dapat miring ke arah mana pun. Ini default prompt pertama, sehingga titik yang diberikan di sana adalah yang pertama dari ketiganya.

## Missing

Permukaan dan mesh, yang tidak dimiliki MellowCAD. Polyline 3D yang datar sebagai objek bidang, yang diterima AutoCAD. Potongan yang belum dapat dihitung <Command id="SLICE" />, yang menyatakan bahwa satu operasi boolean gagal. SECTIONPLANE dan live sectioning, yang ditawarkan ribbon AutoCAD sebagai ganti SECTION: di sini SECTION diketik.

## Questions

### Cara membuat penampang solid 3D di AutoCAD?

Jalankan SECTION, pilih solidnya dan tekan Enter, lalu berikan bidangnya: <Keyword id="ZX" /> dan satu titik di tengah memotongnya dari depan ke belakang, <Keyword id="XY" /> dan satu titik pada suatu ketinggian memotongnya mendatar. Region terletak di dalam solid: keluarkan dengan <Command id="MOVE" /> agar terlihat.

### Apa perbedaan SECTION dan SLICE?

<Command id="SLICE" /> memotong solid menjadi dua dan mempertahankan satu bagian atau keduanya. SECTION membiarkan solid utuh dan menggambar region di tempat bidang memotongnya.

### Apa singkatan perintah SECTION di AutoCAD?

`SEC`, lalu Enter atau Space.

### Kenapa SECTION menyatakan bidang tidak memotong solid?

Bidangnya tidak mengenai solid: periksa cara Anda memberikannya. <Keyword id="XY" />, <Keyword id="YZ" /> dan <Keyword id="ZX" /> adalah bidang UCS, sehingga titik pada ketinggian atau sisi yang salah menempatkan bidang di luar solid.
