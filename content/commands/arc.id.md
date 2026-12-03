---
title: "Perintah ARC di AutoCAD"
metaTitle: "Cara membuat busur di AutoCAD: perintah ARC (A)"
description: "Cara kerja ARC (A) di AutoCAD, prompt demi prompt: tiga titik, Start-Center-End atau Center-Start-End, dan Ctrl untuk searah jarum jam. Coba gratis di browser."
figure: "Tiga busur: melalui tiga titik, dari titik awal mengelilingi Center ke titik akhir, dan dari Center, titik awalnya, lalu titik akhirnya."
sourceHash: "af9b22e35456"
---

ARC secara default menggambar busur melalui tiga titik: titik awalnya, titik yang dilaluinya, dan titik akhirnya. Atau menggambar busur mengelilingi titik pusat, dari titik awal ke titik akhir, seperti yang dijalankan tombol Awal, pusat, akhir dan Pusat, awal, akhir di ribbon. Seperti di AutoCAD, busur yang ditentukan oleh titik pusatnya berjalan berlawanan arah jarum jam dari titik awalnya, dan titik akhir hanya menentukan di mana busur berhenti: titik itu tidak harus terletak pada busur. Saat Anda menempatkan titik-titik, busur mengikuti kursor, dengan garis putus-putus kuning jingga dari titik awal atau titik pusat. Busur terletak pada bidang titik pertamanya. Busur yang tidak dapat dibuat, tiga titik dalam satu garis atau titik akhir di titik awal, menampilkan <Message id="invalid" /> dan tidak menggambar apa pun.

## Options

### Center

Di prompt pertama: berikan titik pusat lebih dulu, lalu titik awal dan titik akhir. Di prompt kedua, setelah titik awal: titik pusat menyusul, lalu titik akhir. Di akhir keduanya, tahan Ctrl untuk membuat busur searah jarum jam.

## Missing

Opsi yang menyelesaikan busur dengan Angle, panjang tali busur (Length), Direction atau Radius sebagai ganti titik akhir, dan End di titik kedua, yang mengarah ke opsi-opsi itu; tombol ribbon untuk cara-cara tersebut juga belum ada. Continue: Enter di prompt pertama, yang di AutoCAD menggambar busur yang menyinggung garis atau busur terakhir, di sini mengakhiri ARC. Kotak sudut tengah yang ditampilkan input dinamis di akhir mode titik pusat.

## Questions

### Apa singkatan perintah ARC di AutoCAD?

`A`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_ARC` di AutoCAD bahasa apa pun.

### Cara membuat busur 3 titik di AutoCAD?

Jalankan ARC dan berikan tiga titik: titik awal, titik mana pun yang dilalui busur, dan titik akhir. Itulah cara default, tanpa opsi yang perlu dipilih.

### Kenapa arah busur saya terbalik?

Busur yang digambar dari titik pusatnya berjalan berlawanan arah jarum jam dari titik awalnya, seperti di AutoCAD. Tukar titik awal dan titik akhir, atau tahan Ctrl saat memberikan titik akhir agar busur searah jarum jam.

### Cara membuat busur yang menyinggung dua garis?

Gunakan <Command id="FILLET" /> dengan jari-jari: perintah ini menggambar busur yang menyinggung kedua garis dan memotong garis-garis itu sampai busur. Untuk busur yang menyinggung segmen sebelumnya, gambarlah di dalam polyline, dengan opsi busur pada <Command id="PLINE" />.
