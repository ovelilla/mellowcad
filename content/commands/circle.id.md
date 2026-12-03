---
title: "Perintah CIRCLE di AutoCAD"
metaTitle: "Cara membuat lingkaran di AutoCAD: CIRCLE (C)"
description: "Cara kerja CIRCLE (C) di AutoCAD, prompt demi prompt: pusat dan jari-jari atau Diameter, 2P, 3P dan Ttr, lingkaran yang menyinggung dua objek. Coba gratis."
figure: "Tiga lingkaran: titik pusat dan jari-jari, dua ujung diameter (2P), titik pusat dan Diameter."
sourceHash: "ba17b79c10cc"
---

CIRCLE menggambar lingkaran dari titik pusat dan jari-jarinya, diketik atau diberikan dengan sebuah titik pada lingkaran, atau dengan salah satu cara lain yang ditawarkan prompt pertamanya. Enter di prompt jari-jari mengulangi ukuran lingkaran terakhir, yang disimpan untuk gambar itu. Saat Anda memberikan jari-jari, garis putus-putus kuning jingga berjalan dari titik pusat ke kursor, melewati tepi lingkaran saat Anda memberikan diameter, seperti yang digambar AutoCAD. Lingkaran terletak pada bidang titik pertamanya, pada elevasi aktif jika titik itu tidak memiliki Z sendiri.

## Options

### 3P

Melalui tiga titik. Jika diketik dengan snap Titik singgung, `_TAN` di setiap titik, inilah Tan, Tan, Tan di AutoCAD: lingkaran yang menyinggung tiga objek.

### 2P

Dari dua ujung sebuah diameter.

### Ttr

Menyinggung dua objek, dengan sebuah jari-jari: pilih setiap garis, lingkaran atau busur di dekat tempat lingkaran akan menyinggungnya, lalu berikan jari-jarinya. Dari lingkaran-lingkaran yang memenuhi, perintah ini menggambar yang menyinggung paling dekat dengan titik-titik yang Anda klik; jika tidak ada, perintah ini menampilkan <Message id="circleDoesNotExist" />.

### Diameter

Di prompt jari-jari: berikan diameternya sebagai gantinya, diketik atau sebagai titik.

## Missing

Ttr pada segmen polyline, yang diterima AutoCAD tetapi ditolak MellowCAD; entri Tan, Tan, Tan di ribbon (mengetiknya, 3P dengan tiga snap Titik singgung, bisa dipakai); Quick Properties saat lingkaran diklik ganda.

## Questions

### Apa singkatan perintah CIRCLE di AutoCAD?

`C`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_CIRCLE` di AutoCAD bahasa apa pun.

### Cara membuat lingkaran yang menyinggung dua garis?

Pilih <Keyword id="Ttr" />, pilih garis pertama, lalu garis kedua, di dekat tempat lingkaran akan menyinggungnya, dan ketik jari-jarinya.

### Cara membuat lingkaran yang menyinggung tiga objek?

Pilih <Keyword id="3P" /> dan ketik `_TAN` sebelum setiap titik dari ketiga titik, dengan memilih setiap objek di dekat tempat lingkaran akan menyinggungnya.

### Cara membuat lingkaran dengan diameter di AutoCAD?

Berikan titik pusat, lalu pilih <Keyword id="Diameter" /> dan ketik nilainya. Atau pilih <Keyword id="2P" /> dan berikan dua ujung diameter.
