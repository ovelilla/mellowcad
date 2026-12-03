---
title: "Perintah UNITS di AutoCAD"
metaTitle: "Perintah UNITS (UN) di AutoCAD: satuan gambar"
description: "Perintah UNITS (UN) mengatur satuan gambar: kotak dialog Satuan gambar, presisi 0 sampai 8 desimal, skala penyisipan mm, cm atau m. Coba gratis di browser."
figure: "UNITS dibuka di atas pelat 100 kali 60, lalu ID pada sudut terjauhnya: koordinat dengan presisi gambar, dua desimal."
sourceHash: "4dd8ca2f4f5c"
---

Perintah UNITS membuka kotak dialog Satuan gambar (Drawing Units), yang mengatur cara gambar menuliskan panjang dan apa arti satu unit gambar. Seperti di AutoCAD, kotak dialog ini modal: perintah berlangsung sampai OK atau Batal menutupnya, perubahan dari OK adalah satu langkah yang dibatalkan oleh <Command id="U" />, dan Batal atau Esc tidak mengubah apa pun. Jika diketik dengan apostrof, `'UNITS`, kotak dialog terbuka di dalam perintah yang sedang berjalan, yang berlanjut setelah kotak dialog ditutup. Satuan di bilah status dan Utilitas gambar ▸ Satuan di menu aplikasi juga membukanya.

Jenis pada Panjang adalah Desimal, dan Presisi-nya, dari 0 sampai 8 angka desimal, dipakai untuk menuliskan setiap panjang: koordinat, jarak, luas, nilai default yang ditawarkan prompt. Gambar baru dimulai dengan dua desimal di sini, sedangkan templat metrik AutoCAD dimulai dengan empat. Skala penyisipan menyatakan apa satu unit gambar itu, milimeter, sentimeter atau meter; bilah status dan input dinamis menampilkannya. Contoh keluaran menampilkan sebuah titik dengan presisi yang dipilih.

## Missing

Jenis panjang lainnya, Architectural, Engineering, Fractional dan Scientific, serta notasi ilmiah untuk panjang yang sangat besar. Kelompok Angle: sudut berupa derajat desimal, berlawanan arah jarum jam dari timur, dengan presisi yang diatur AUPREC, diketik. Satuan sisipan lainnya, termasuk inci dan kaki; Lighting; Direction; dan -UNITS, bentuk baris perintahnya.

## Questions

### Apa singkatan perintah UNITS di AutoCAD?

`UN`, lalu Enter atau Space; juga `DDUNITS`. Nama lengkapnya juga berfungsi, dan `_UNITS` di AutoCAD bahasa apa pun.

### Cara mengatur satuan gambar ke milimeter atau meter di AutoCAD?

Buka UNITS dan pilih Milimeter, Sentimeter atau Meter pada Skala penyisipan. Satu unit gambar tetap satu unit: gambar dinding 5 m sebagai 5 dalam meter atau 5000 dalam milimeter. Pilihan itu menyatakan yang mana, dan bilah status serta input dinamis menampilkannya.

### Cara mengubah jumlah angka desimal di AutoCAD?

Pilih Presisi di UNITS, dari `0` sampai `0.00000000`. Presisi mengubah cara panjang ditulis, tidak pernah geometrinya: garis yang digambar sepanjang 10.125 tetap sepanjang 10.125 pada presisi berapa pun.

### Kenapa dimensi tidak mengikuti presisi di UNITS?

Dimensi menuliskan nilainya dengan presisi gaya dimensinya sendiri, bukan presisi gambar. Ubah di <Command id="DIMSTYLE" />, pada tab Satuan utama.

### Apakah bisa menggambar dalam kaki dan inci?

Belum: panjang berupa desimal, dan skala penyisipan menawarkan milimeter, sentimeter dan meter. Satuan Architectural dan Engineering belum ada.
