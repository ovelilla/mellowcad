---
title: "Perintah MINSERT di AutoCAD"
metaTitle: "Perintah MINSERT di AutoCAD: baris dan kolom"
description: "Cara kerja MINSERT di AutoCAD: blok dalam baris dan kolom sebagai satu objek, apa yang ditanyakannya, dan kenapa EXPLODE menolaknya. Coba gratis di browser."
figure: "Sebuah kursi dijadikan blok, lalu disusun MINSERT dalam tiga baris lima kolom: satu objek."
sourceHash: "d43a50bbc8fe"
---

MINSERT menyisipkan blok yang didefinisikan di gambar berulang kali, dalam baris dan kolom, sebagai satu objek. Perintah ini menanyakan apa yang ditanyakan <Command id="-INSERT" /> — nama blok (Enter mengambil yang ditawarkan, blok terakhir yang disisipkan), titik sisip, faktor skala X dan Y, dan sudut rotasi — lalu jumlah baris dan jumlah kolom (Enter berarti 1), lalu jarak antarbaris dan jarak antarkolom. Hanya jarak yang diperlukan oleh jumlahnya yang ditanyakan, dan satu baris satu kolom adalah referensi blok biasa. Blok dengan atribut menanyakan nilainya paling akhir, sekali, dan setiap salinan menampilkannya.

Baris berjalan sepanjang sumbu Y blok dan kolom sepanjang sumbu X-nya, keduanya diputar sesuai rotasi; jaraknya dalam satuan gambar, berapa pun skalanya, dan jarak negatif meletakkan salinan ke bawah atau ke kiri. Pada jarak antarbaris, dua titik dapat menentukan sel satuan: lebarnya adalah jarak antarkolom dan tingginya jarak antarbaris. Hasilnya adalah blok MInsert AutoCAD: dipindah, disalin, diputar, diskalakan dan dicerminkan sebagai satu kesatuan, <Command id="LIST" /> menambahkan baris dan kolomnya, dan palet Properti menampilkannya sebagai Kolom, Jarak kolom, Baris dan Jarak baris, masing-masing dapat diketik. <Command id="EXPLODE" /> menghitungnya sebagai hasil minsert dan membiarkannya utuh, seperti AutoCAD. DXF membuka dan menyimpannya sebagai objek AutoCAD yang sama.

## Options

### ?

Pada nama blok: menampilkan daftar blok di dalam gambar, seperti <Command id="BLOCK" />, lalu selesai.

### Scale

Pada titik sisip: menanyakan satu faktor untuk kedua sumbu, lalu menanyakan titiknya lagi. Setelah titik, faktor X dan Y tidak ditanyakan.

### Rotate

Pada titik sisip: menanyakan sudutnya, yang memutar setiap salinan dan seluruh grid, lalu menanyakan titiknya lagi. Setelah titik, rotasi tidak ditanyakan.

## Missing

Pada titik sisip, Basepoint, X, Y dan Z, dan pada skala X, Corner dan XYZ, karena -INSERT tidak memilikinya; `~` yang membuka file gambar; blok anotatif, yang tidak ada di sini. Dimensi linear memilih seluruh MINSERT, bukan objek di dalam salah satu salinannya. Annotative, Block Unit dan Unit factor di palet Properti.

## Questions

### Perintah MINSERT di AutoCAD digunakan untuk apa?

Multiple insert: menempatkan blok dalam grid persegi panjang berisi baris dan kolom, sebagai satu objek. Jumlah dan jaraknya dapat diubah kemudian di palet Properti.

### Cara explode blok MINSERT?

Tidak bisa: <Command id="EXPLODE" /> menyatakan bahwa blok itu hasil minsert dan membiarkannya, di AutoCAD maupun di sini, bahkan setelah baris dan kolomnya diatur ke 1. Sisipkan bloknya lagi dengan <Command id="-INSERT" />, atau susun salinannya dengan <Command id="ARRAYRECT" />, yang array-nya dapat di-explode menjadi item-itemnya.

### Apakah MINSERT punya singkatan?

Tidak: AutoCAD tidak memberi MINSERT singkatan maupun tombol ribbon, jadi ketik `MINSERT` secara lengkap. `_MINSERT` bisa dipakai di AutoCAD bahasa apa pun.

### Apa perbedaan MINSERT dan ARRAY?

MINSERT mengulang satu blok sebagai satu referensi yang tidak dapat di-explode. <Command id="ARRAYRECT" /> mengulang objek apa pun sebagai array asosiatif, dengan grip untuk mengubah jumlah dan jaraknya, yang dapat dipecah oleh <Command id="EXPLODE" />.
