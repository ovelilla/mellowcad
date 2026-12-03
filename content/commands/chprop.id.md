---
title: "Perintah CHPROP di AutoCAD"
metaTitle: "CHPROP di AutoCAD: mengubah properti objek"
description: "Cara kerja CHPROP di AutoCAD: pilih objek, lalu ubah warna, layer, jenis garis dan skalanya, tebal garis atau ketebalannya di baris perintah. Coba gratis."
figure: "CHPROP pada garis yang melintasi lubang sebuah pelat: warna 1 dan jenis garis CENTER, sebagai sumbu, pada layer tempatnya semula."
sourceHash: "1cba888e4b31"
---

CHPROP mengubah properti objek yang Anda pilih, di baris perintah: baris-baris Umum di palet Properti, ditanyakan sebagai prompt. Pilih objeknya, atau pilih sebelum perintah, lalu pilih properti yang akan diubah; perintah ini menanyakan properti lagi setelah setiap perubahan, sampai Enter mengakhirinya. Prompt setiap properti menawarkan nilai kumpulan objek itu sebagai default, <Message id="varies" /> jika objek-objeknya berbeda, dan Enter di sana membiarkan setiap objek dengan nilainya sendiri. Apa yang Anda atur diterapkan saat perintah berakhir, sehingga Escape membiarkan setiap objek seperti semula. Objek pada layer yang dikunci dihitung dan dikecualikan, masing-masing menampilkan <Message id="objectOnLockedLayer" />. Seluruh jalannya perintah adalah satu langkah yang dibatalkan <Command id="U" />.

## Options

### Color

Nomor warna dari 1 sampai 255, nama seperti `red`, `BYLAYER`, atau <Keyword id="Truecolor" /> dan `Red,Green,Blue`-nya, seperti yang diterima <Command id="COLOR" />; apa yang ditolak COLOR juga ditolak di sini dan ditanyakan lagi.

### LAyer

Nama layer, dengan huruf besar atau kecil. Nama yang tidak bisa menjadi nama layer menampilkan <Message id="invalidLayerName" />, nama yang tidak ada di gambar menyatakan bahwa layer tidak ditemukan; keduanya bertanya lagi. CHPROP tidak membuat layer.

### LType

Nama jenis garis, dengan huruf besar atau kecil, atau `ByLayer`. Jenis garis yang belum dimuat di gambar dimuat dari acad.lin, file AutoCAD dalam inci, seperti yang dilakukan AutoCAD bahkan pada gambar metrik; nama yang juga tidak ada di file itu menyatakan bahwa jenis garis tidak ditemukan dan kembali ke prompt properti.

### ltScale

Skala jenis garis milik objek itu sendiri, yang mengalikan skala <Command id="LTSCALE" /> hanya untuk objek-objek itu: sebuah jarak, diketik atau diukur dengan dua titik; jarak negatif diambil nilai mutlaknya, dan 0 menampilkan <Message id="valueMustBeNonzero" /> dan bertanya lagi.

### LWeight

Tebal garis dalam milimeter, dibulatkan ke nilai standar terdekat seperti yang dibulatkan <Command id="LWEIGHT" />, atau `ByLayer`; `?` menampilkan daftarnya.

### Thickness

Sebuah jarak, diketik atau diukur dengan dua titik, termasuk negatif dan nol. Ketebalan diterapkan pada garis, lingkaran, busur dan polyline dalam kumpulan itu, sepanjang normal masing-masing; untuk setiap jenis lain, saat selesai, perintah ini menyatakan bahwa ketebalannya tidak bisa diubah.

## Missing

TRansparency, Material dan Annotative, yang tidak dimiliki objek di sini, sehingga prompt tidak mencantumkannya. ByBlock pada Color, LType dan LWeight, serta Default pada LWeight. Color book. Ketebalan teks dan definisi atribut, yang dibiarkan seperti semula. CHANGE, yang opsi Properties-nya mengajukan prompt yang sama dengan Elev.

## Questions

### Apakah CHPROP punya singkatan di AutoCAD?

Tidak ada singkatannya: ketik `CHPROP`, atau `_CHPROP` di AutoCAD bahasa apa pun. Enter di prompt Command mengulanginya.

### Apa perbedaan CHPROP dan PROPERTIES?

Keduanya mengubah properti yang sama. <Command id="PROPERTIES" /> menampilkannya di palet, beserta geometri setiap objek; CHPROP menanyakannya di baris perintah, sehingga tangan Anda tetap di keyboard.

### Cara mengubah warna objek dari baris perintah?

Ketik `CHPROP`, pilih objeknya, tekan Enter, pilih <Keyword id="Color" /> dan ketik warnanya, seperti `1` untuk merah. Tekan Enter lagi untuk selesai.

### Cara memindahkan beberapa objek ke layer lain?

Jalankan CHPROP, pilih objek-objeknya, pilih <Keyword id="LAyer" /> dan ketik nama layer-nya. Layer itu harus sudah ada: buat dulu di <Command id="LAYER" />.
