---
title: "Perintah DIST di AutoCAD"
metaTitle: "Cara mengukur jarak di AutoCAD: DIST (DI)"
description: "Cara kerja perintah DIST (DI): jarak antara dua titik beserta sudut dan selisih X, Y, dan Z-nya, atau panjang rangkaian titik. Coba gratis di browser."
figure: "DIST sepanjang diagonal pelat 100 kali 60: jaraknya, sudut pada bidang XY, dan selisihnya."
sourceHash: "43624d8b3d78"
---

DIST mengukur jarak antara dua titik. Pilih, snap, atau ketik titik pertama dan kedua, dan perintah ini menuliskan di baris perintah jaraknya, sudut pada bidang XY dan sudut dari bidang itu, serta selisih X, Y, dan Z, lalu selesai. Setiap titik diukur di tempatnya, termasuk Z-nya, sehingga jaraknya adalah jarak sebenarnya dalam ruang. Enter pada titik pertama memulai dari titik terakhir yang diberikan, dan pada titik kedua mengukur kembali ke titik pertama. Angkanya mengikuti presisi gambar, dan sudutnya mengikuti AUPREC.

## Options

### Multiple

Titik <Keyword id="Multiple" />, pada prompt kedua: rangkaian titik, bukan satu bentang, dengan jarak sejauh ini dituliskan sebelum setiap titik berikutnya dan ditampilkan di atas kursor, sampai Enter atau <Keyword id="Total" />.

### Arc

Mengukur sepanjang busur, dengan opsi busur PLINE: <Keyword id="Angle" />, <Keyword id="Center" />, <Keyword id="Close" />, <Keyword id="Direction" />, <Keyword id="Line" />, <Keyword id="Radius" />, <Keyword id="Second pt" />, <Keyword id="Undo" />. Panjang setiap busur ditambahkan ke rangkaian.

### Close

Kembali ke titik pertama, menambahkan bentang terakhir itu, menuliskan totalnya, lalu selesai.

### Length

Menambahkan bentang sepanjang yang Anda ketik searah bentang terakhir.

### Undo

Membatalkan titik terakhir rangkaian.

### Total

Menuliskan total rangkaian lalu selesai; Enter melakukan hal yang sama.

## Missing

MEASUREGEOM, alat Measure di ribbon, yang mengajukan prompt DIST dalam sebuah perulangan dengan Radius, Angle, Area, Volume, dan Quick: di sini tombol Jarak di ribbon menjalankan DIST. Pada <Keyword id="Center" /> di opsi Arc, sudut yang dicakup dibaca dalam derajat, sedangkan AutoCAD 2027 membaca angka di sana sebagai jarak searah kursor.

## Questions

### Apa singkatan perintah DIST di AutoCAD?

`DI`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIST` di AutoCAD bahasa apa pun.

### Cara mengukur jarak di AutoCAD?

Ketik `DI`, lalu pilih kedua titik, dengan snap objek agar tepat di titik ujung atau titik pusat objek. Jaraknya dituliskan di baris perintah beserta sudut dan selisihnya.

### Cara mengukur total panjang beberapa segmen?

Pada titik kedua, pilih titik <Keyword id="Multiple" /> dan terus pilih titik: jarak sejauh ini ditampilkan di setiap titik, dan Enter menuliskan totalnya.

### Cara mengukur jarak 3D di AutoCAD?

Berikan titik beserta Z-nya, atau snap ke objek pada ketinggiannya: DIST mengukur jarak sebenarnya dalam ruang dan menuliskan sudut dari bidang XY serta selisih Z.

### Kenapa DIST tidak bisa menampilkan desimal yang cukup?

Panjang dituliskan sesuai presisi gambar, dua angka desimal pada gambar baru di sini. Atur lebih banyak di <Command id="UNITS" />, hingga delapan.
