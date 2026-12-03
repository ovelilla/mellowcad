---
title: "Perintah AREA di AutoCAD"
metaTitle: "Cara menghitung luas di AutoCAD: perintah AREA"
description: "Cara kerja AREA (AA) di AutoCAD: luas dan keliling dari titik yang Anda pilih atau dari sebuah objek, dan total berjalan dengan Add dan Subtract. Coba gratis."
figure: "Pelat 100 kali 60 dengan lubang berjari-jari 18: AREA menambahkan luas pelat, mengurangkan luas lubang, dan menulis sisa totalnya."
sourceHash: "2ca9bb942d1e"
---

AREA mengukur luas dan keliling bentuk tertutup, baik yang Anda buat garis luarnya melalui sudut-sudutnya maupun objek yang Anda pilih. Berikan sudut pertama, lalu sudut-sudut berikutnya: mulai dari yang kedua, bentuk yang ditutup melalui kursor terisi warna hijau transparan, seperti AutoCAD mengarsirnya. Enter atau <Keyword id="Total" /> menulis `Area = …, Perimeter = …` di baris perintah dan selesai; Enter sebelum sudut ketiga ditolak. Dengan Add area dan Subtract area, perintah ini menyimpan total berjalan dari beberapa bentuk. Angka ditulis dengan presisi gambar, dan luas terakhir yang diukur bisa dibaca kembali dengan mengetik `'AREA`.

## Options

### Object

Default prompt pertama, sehingga Enter memilihnya: pilih lingkaran, elips, polyline atau spline tertutup, arsir atau region, dan AREA menulis luasnya beserta kelilingnya, atau keliling lingkaran. Polyline, spline atau busur elips yang terbuka ditutup dengan garis lurus dari ujung ke ujung, dan AREA menulis panjangnya. Garis atau teks tidak memiliki luas: <Message id="objectHasNoArea" />, dan perintah ini bertanya lagi.

### Add

Memulai total berjalan: setiap luas yang diukur setelahnya, melalui sudut-sudut atau dengan <Keyword id="Object" />, ditambahkan, dan AREA menulis luas itu dan totalnya. Enter mengakhiri pemilihan objek atau sudut dan bertanya lagi, sampai Enter di prompt pertama mengakhirinya.

### Subtract

Sama, tetapi setiap luas dikurangkan dari total: pelatnya, lalu lubang-lubangnya.

### Undo

Membatalkan sudut terakhir yang diberikan.

### Total

Menulis luas dan keliling dari sudut-sudut yang diberikan, lalu selesai.

## Missing

MEASUREGEOM, alat Measure di ribbon, dengan Radius, Angle, Volume dan Quick: di sini tombol Jarak dan Luas di ribbon menjalankan DIST dan AREA. Opsi Arc dan Length di titik berikutnya pada AREA. Sudut-sudut di luar bidang UCS aktif diukur dalam denah, sedangkan AutoCAD mengukurnya dalam 3D, dan pesan AutoCAD `Object not parallel with UCS.` untuk objek yang miring terhadap UCS tidak ditampilkan.

## Questions

### Apa singkatan perintah AREA di AutoCAD?

`AA`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_AREA` di AutoCAD bahasa apa pun.

### Cara menghitung luas polyline atau arsir?

Jalankan AREA, tekan Enter untuk memilih <Keyword id="Object" />, lalu pilih polyline tertutup atau arsirnya: luas dan kelilingnya ditulis di baris perintah. Luas arsir tidak menghitung pulau-pulau (island) di dalamnya.

### Cara mengurangi luas di AutoCAD?

Pilih <Keyword id="Add" /> lalu <Keyword id="Object" />, pilih bentuk luar dan tekan Enter; kemudian pilih <Keyword id="Subtract" />, <Keyword id="Object" />, dan pilih setiap lubang. AREA menulis sisa total setelah setiap lubang; Enter dua kali mengakhirinya.

### Cara mendapatkan luas dalam meter persegi?

AREA menulis satuan gambar persegi. Jika Anda menggambar dalam milimeter, bagi dengan 1.000.000: 6.000.000 adalah 6 m². Dalam sentimeter, bagi dengan 10.000.

### Kenapa AREA mengatakan objek tidak memiliki luas?

Hanya bentuk dan kurva tertutup yang memilikinya: garis, busur tunggal, teks dan dimensi tidak. Pilih polyline tertutup, lingkaran atau arsir, atau sambungkan dulu garis-garisnya menjadi polyline dengan <Command id="JOIN" />; atau buat garis luar bentuk itu melalui sudut-sudutnya.
