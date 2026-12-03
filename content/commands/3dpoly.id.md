---
title: "Perintah 3DPOLY di AutoCAD"
metaTitle: "Perintah 3DPOLY (3P) di AutoCAD: polyline 3D"
description: "Cara kerja 3DPOLY (3P) di AutoCAD: polyline 3D dari segmen lurus, tiap titik dengan Z sendiri, dengan Close dan Undo, dan bedanya dengan PLINE. Coba gratis."
figure: "Polyline 3D yang naik 15 di setiap sudut persegi panjang 60 kali 40 di bidang dasar, dilihat dari tenggara."
sourceHash: "b74d0c411c73"
---

3DPOLY menggambar polyline 3D: segmen-segmen lurus melalui titik-titik yang masing-masing memiliki Z sendiri, sebagai satu objek. Berikan titik awal, lalu titik akhir untuk setiap segmen, sampai Enter mengakhirinya; bahkan titik awal saja tetap disimpan, sebagai polyline dengan satu verteks. Enter di titik awal ditolak dengan <Message id="invalidPoint" />: tidak ada opsi Continue, yang dimiliki LINE. Titik yang diketik dengan Z mempertahankannya, `30,0,15`; titik yang diketik tanpa Z, atau diklik, terletak pada elevasi bidang kerja, dan titik yang di-snap ke sebuah objek mengambil Z objek di tempat itu. Titik dibaca dalam UCS aktif.

Berbeda dengan <Command id="PLINE" />, polyline ini tidak memiliki bidang, busur, lebar maupun ketebalan, dan selalu digambar dengan garis penuh apa pun jenis garisnya, yang tetap disimpan. Seluruh polyline adalah satu langkah yang dibatalkan oleh <Command id="U" />; Escape mempertahankan apa yang sudah digambar. PEDIT mengeditnya dengan daftar opsi yang lebih pendek, dan Spline curve-nya membentuk kurva halus pada polyline itu.

## Options

### Close

Mulai dari segmen kedua: menggambar segmen kembali ke titik awal dan selesai.

### Undo

Membatalkan verteks terakhir, dan melanjutkan dari verteks sebelumnya. Jika tidak ada segmen tersisa: <Message id="all3dSegmentsUndone" />.

## Missing

Polyline 3D yang dibentuk menjadi kurva terbaca Tidak ada pada Fit/penghalusan di palet Properti, yang di AutoCAD disebut Quadratic atau Cubic, dan tidak bisa diubah di sana. Polyline ini tidak bisa menjadi batas arsir atau lintasan ARRAYPATH, dan palet itu tidak memiliki baris Material. Input dinamis meminta titik awal dalam satu kotak, dengan Z diketik setelah koma kedua, sedangkan AutoCAD menampilkan kolom X, Y dan Z. Menu grip saat kursor diarahkan, Stretch, Add Vertex, Remove Vertex dan lainnya.

## Questions

### Apa singkatan perintah 3DPOLY di AutoCAD?

`3P`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_3DPOLY` di AutoCAD bahasa apa pun.

### Apa perbedaan PLINE dan 3DPOLY?

<Command id="PLINE" /> terletak pada satu bidang dan bisa memiliki busur dan lebar. Polyline 3D hanya memiliki segmen lurus, tetapi setiap verteks bisa berada pada ketinggian yang berbeda: jalur pipa, garis sumbu jalan, kabel.

### Cara menggambar polyline 3D dengan ketinggian berbeda?

Ketik setiap titik dengan Z-nya, `x,y,z`, atau snap ke objek pada ketinggian yang diinginkan. Dengan input dinamis, titik setelah yang pertama bersifat relatif: `60,0,15` bergerak 60 sepanjang X dan 15 ke atas dari titik terakhir.

### Cara membuat polyline 3D menjadi halus?

Jalankan <Command id="PEDIT" /> padanya dan pilih Spline curve: kurva halus yang dibingkai oleh verteks-verteksnya. Decurve meluruskannya kembali.
