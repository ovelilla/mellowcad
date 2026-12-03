---
title: "Perintah LINE di AutoCAD"
metaTitle: "Perintah LINE di AutoCAD (L): cara menggunakan"
description: "Cara kerja LINE (L) di AutoCAD, prompt demi prompt: titik diklik atau diketik, Undo dan Close, dan Enter untuk melanjutkan garis terakhir. Coba gratis."
figure: "Sebuah segitiga: titik pertamanya diketik, dua titik berikutnya dari titik terakhir, lalu Close."
sourceHash: "5065fc1817a1"
---

LINE menggambar segmen lurus, masing-masing sebagai objek tersendiri: berikan titik pertama, lalu setiap titik berikutnya, sampai Enter. Titik dapat diklik, diambil dengan snap objek atau diketik. Seperti di AutoCAD dengan input dinamis menyala, titik yang diketik setelah titik pertama diukur dari titik terakhir, jadi `80,0` menggambar 80 sepanjang X dan riwayat menuliskannya `@80,0`; angka saja adalah jarak searah kursor, dan `<30` mengunci titik berikutnya pada 30°. Enter atau klik kanan pada titik pertama melanjutkan dari ujung garis, polyline atau busur terakhir, bersinggungan dengan busur dan hanya meminta panjangnya. Berapa pun segmen yang digambarnya, satu U membatalkan seluruh perintah.

## Options

### Undo

Membatalkan segmen terakhir dan bertanya lagi dari titik sebelumnya. Jika tidak ada segmen tersisa, perintah ini menampilkan <Message id="allLineSegmentsUndone" /> dan meminta titik pertama lagi.

### Close

Ditawarkan mulai segmen kedua: menggambar segmen terakhir kembali ke titik pertama dan mengakhiri perintah, menutup bentuknya.

## Missing

Snap Titik singgung atau Tegak lurus yang diketik pada titik pertama menunggu titik berikutnya (snap tertunda), seperti di AutoCAD, tetapi hanya pada garis, lingkaran dan busur, tidak pada segmen polyline, elips atau spline, dan dua snap Tegak lurus yang tertunda tidak diselesaikan.

## Questions

### Apa singkatan perintah LINE di AutoCAD?

`L`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_LINE` di AutoCAD bahasa apa pun.

### Cara membuat garis dengan sudut dan panjang tertentu di AutoCAD?

Berikan titik pertama, lalu ketik titik berikutnya sebagai panjang dan sudut: `@100<30` menggambar 100 pada 30°. Atau nyalakan pelacakan polar, ikuti lintasan pelacakannya pada sudut itu dan ketik panjangnya saja.

### Cara melanjutkan dari garis terakhir yang digambar?

Jalankan LINE dan tekan Enter pada titik pertama: garis dimulai dari ujung garis, polyline atau busur terakhir. Dari busur, garis berlanjut bersinggungan dengannya dan LINE hanya meminta panjangnya. Jika tidak ada yang bisa dilanjutkan, perintah ini menampilkan <Message id="noLineOrArcToContinue" />.

### Kenapa garis saya terpisah-pisah?

Setiap segmen yang digambar LINE adalah garis tersendiri, seperti di AutoCAD. Untuk satu objek, gambar dengan <Command id="PLINE" />, atau sambungkan garis-garisnya sesudahnya dengan <Command id="JOIN" />.
