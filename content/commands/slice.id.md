---
title: "Perintah SLICE di AutoCAD"
metaTitle: "Cara SLICE di AutoCAD (SL): memotong solid 3D"
description: "Perintah SLICE (SL) di AutoCAD, prompt demi prompt: solid, bidang dari dua titik, 3points, objek atau UCS, lalu sisi yang dipertahankan. Coba gratis di browser."
figure: "Silinder diiris melalui sumbunya dengan dua titik, setengah di sisi yang diklik dipertahankan: dilihat dari tenggara."
sourceHash: "17eb9edb0355"
---

Perintah SLICE memotong solid 3D dengan sebuah bidang dan mempertahankan bagian di satu sisinya, atau kedua bagian sebagai dua solid. Perintah ini menanyakan solid yang akan diiris, sampai Enter: seperti di AutoCAD 2027, set yang dipilih sebelumnya dibuang dan ditanyakan lagi, dan yang bukan solid dilewati. Lalu bidangnya: secara default Anda memberikan dua titik, dan bidang berdiri tegak melalui keduanya, tegak lurus terhadap bidang XY UCS; opsi-opsinya memberikan bidang dengan cara lain. Terakhir, satu titik di sisi yang dipertahankan, atau Enter untuk mempertahankan keduanya.

Setiap solid dalam set dipotong oleh bidang yang sama. Solid yang tidak terkena bidang, atau hanya tersentuh pada sebuah sisi, sepanjang sebuah tepi atau di sebuah sudut, tetap seperti semula, dan SLICE menyatakannya. Solid yang terpotong bukan lagi kotak atau silinder, dan tidak punya riwayat. Seluruh perintah adalah satu langkah undo. 3D di MellowCAD masih parsial: solid sudah ada, permukaan dan mesh belum.

## Options

### Object

Mengambil bidang dari objek yang Anda klik: lingkaran, elips, busur, polyline 2D atau spline datar, termasuk lingkaran yang miring. Garis, atau solid itu sendiri, tidak punya bidang sendiri: perintah ini menampilkan <Message id="unableToExtractPlane" /> dan bertanya lagi. Enter mengakhiri perintah.

### Surface

Menanyakan permukaan sebagai alur potongan. MellowCAD belum punya permukaan, sehingga klik menampilkan <Message id="noSurfacesSelected" />, dan Enter mengakhiri perintah.

### Zaxis

Menanyakan satu titik pada bidang, lalu satu titik pada sumbu Z-nya, garis yang tegak lurus terhadap bidang itu. Keduanya tidak boleh titik yang sama.

### View

Bidang yang sejajar dengan layar, melalui titik yang Anda berikan; Enter memilih 0,0,0.

### XY

Bidang XY UCS, melalui titik yang Anda berikan: titik pada suatu ketinggian membuat potongan mendatar di sana. Enter memilih titik asal UCS.

### YZ

Bidang YZ UCS, melalui titik yang Anda berikan; Enter memilih titik asal UCS.

### ZX

Bidang ZX UCS, melalui titik yang Anda berikan; Enter memilih titik asal UCS.

### 3points

Tiga titik pada bidang, yang dengan begitu dapat miring ke arah mana pun. Ini default prompt pertama, sehingga Enter di sana memilihnya. Titik kedua harus berbeda dari yang pertama, dan titik ketiga tidak boleh terletak pada garis yang melalui keduanya.

### Both

Pada prompt sisi, dan default-nya, sehingga Enter memilihnya: kedua bagian dipertahankan. Solid mempertahankan satu bagian, dan bagian lainnya menjadi solid baru dengan layer, warna, jenis garis dan tebal garis yang sama, bukan yang aktif. Satu titik sebagai gantinya mempertahankan sisi tempat titik itu berada dan membuang sisi lainnya; titik pada bidang ditolak.

## Missing

Permukaan, sebagai bidang potong maupun sebagai objek yang diiris, dan mesh. Polyline 3D yang datar sebagai objek bidang, yang diterima AutoCAD. Potongan yang juga belum dapat dihitung <Command id="UNION" />, yang menyatakan bahwa satu operasi boolean gagal.

## Questions

### Apa singkatan perintah SLICE di AutoCAD?

`SL`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_SLICE` di AutoCAD bahasa apa pun.

### Cara menggunakan SLICE di AutoCAD 3D?

Pilih solidnya dan tekan Enter. Klik dua titik yang dilalui potongan: bidang berdiri tegak melalui keduanya. Lalu klik satu titik di sisi yang dipertahankan, atau tekan Enter untuk mempertahankan kedua bagian dan pindahkan salah satunya dengan <Command id="MOVE" />. Untuk potongan miring, pilih <Keyword id="3points" /> dan berikan tiga titik pada bidangnya.

### Apakah SLICE bisa memotong garis atau objek 2D?

Tidak: SLICE memotong solid 3D, dan melewati garis, region dan blok; set yang hanya berisi objek seperti itu mengakhiri perintah. Untuk memotong objek 2D, gunakan <Command id="TRIM" /> atau <Command id="BREAK" />. Di AutoCAD SLICE juga memotong permukaan dan mesh, yang belum dimiliki MellowCAD.

### Kenapa SLICE menyatakan bidang potong tidak memotong solid?

Karena bidangnya tidak mengenai solid, atau hanya menyentuhnya pada sebuah sisi, sepanjang sebuah tepi atau di sebuah sudut: solid itu dibiarkan utuh. Periksa cara bidang diberikan. Dengan dua titik bidang berdiri tegak, sehingga dua titik pada sisi atas solid memotongnya secara vertikal, bukan mendatar; untuk potongan mendatar pilih <Keyword id="XY" /> dan berikan satu titik pada ketinggian potongan.
