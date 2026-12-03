---
title: "Perintah PYRAMID di AutoCAD"
metaTitle: "Cara PYRAMID di AutoCAD (PYR): limas 3D"
description: "Perintah PYRAMID (PYR) menggambar limas solid 3D, prompt demi prompt: sisi, alas, tinggi, Edge, Inscribed, dan Top radius untuk limas terpancung. Coba gratis."
figure: "Limas bersisi enam, alasnya 25 ke tengah setiap sisi dan tingginya 40, dilihat dari tenggara dengan gaya visual Hidden."
sourceHash: "acbc5ffa71cb"
---

Perintah PYRAMID menggambar limas solid 3D: baris pertamanya menyebutkan jumlah sisi alas dan cara jari-jarinya dibaca, lalu perintah ini menanyakan titik pusat alas, jari-jari dan tinggi. Alasnya poligon beraturan, seperti yang digambar <Command id="POLYGON" />, dengan 4 sisi pada awalnya: jari-jari yang diketik memutarnya ke arah kursor, jari-jari berupa titik ke arah titik itu. Tinggi naik searah sumbu Z UCS, tinggi negatif turun, dan titik memberikan tinggi dari jaraknya terhadap alas. Jumlah sisi dan cara membaca jari-jari dipertahankan untuk PYRAMID berikutnya; jari-jari dan tinggi adalah default bersama untuk semua bentuk dasar (primitive). Limas berada di layer aktif, dan Undo membatalkannya dalam satu langkah.

<Command id="LIST" /> menampilkan posisinya, kedua jari-jari alas dan puncaknya, tinggi, rotasi dan jumlah sisinya, dan palet Properti memungkinkan Anda mengetik jari-jari, jumlah sisi dan tinggi. Grip-nya memindahkannya, mengatur tingginya, dan mengubah ukuran alas dari sebuah sudut atau dari tengah sebuah sisi. Limas ini adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" /> dan perintah 3D MellowCAD lainnya, yang hanya berupa solid dan masih parsial; <Command id="EXPLODE" /> mengubahnya menjadi satu region per sisi.

## Options

### Edge

Pada titik pusat alas: menanyakan kedua ujung satu sisi alas, yang digambar di sebelah kiri sisi itu.

### Sides

Pada titik pusat alas: menanyakan jumlah sisi, 3 sampai 32, lalu titik pusat lagi.

### Inscribed

Pada jari-jari: membaca jari-jari sampai ke sudut alas, poligon di dalam lingkaran itu, lalu menanyakannya lagi.

### Circumscribed

Pada jari-jari, setelah <Keyword id="Inscribed" /> dipilih: membaca jari-jari sampai ke tengah sebuah sisi, poligon di luar lingkaran itu, seperti pada awalnya, lalu menanyakannya lagi.

### 2Point

Pada tinggi: menanyakan dua titik, dan tingginya adalah jarak di antara keduanya.

### Axis

Pada tinggi: menanyakan titik puncak. Limas membentang dari titik pusat alas ke titik itu ke arah mana pun, alasnya tegak lurus terhadap sumbunya.

### Top

Pada tinggi: menanyakan jari-jari puncak, dibaca seperti jari-jari alas, lalu tinggi lagi. Limas berakhir pada poligon yang lebih kecil, bukan pada satu titik: limas terpancung; puncak yang sama besar dengan alas menghasilkan prisma.

## Missing

Yang kurang pada <Command id="BOX" />: Move, Rotate, Scale dan Mirror dari grip panas, perintah 3D khususnya, dan gaya visual yang belum ada di <Command id="VSCURRENT" />. Jenisnya, inscribed atau circumscribed, diketik di palet Properti. Dimensi bergaris titik-titik yang digambar AutoCAD saat Anda memberikan jari-jari dan sisi.

## Questions

### Apa singkatan perintah PYRAMID di AutoCAD?

`PYR`. Ketik lalu tekan Enter atau Space, lalu berikan titik pusat alas, jari-jari dan tinggi.

### Cara membuat limas segi enam di AutoCAD?

Pilih <Keyword id="Sides" /> sebelum titik pusat alas dan ketik `6`, lalu berikan titik pusat, jari-jari dan tinggi: `0,0`, `25` dan `40` menggambar limas pada sesi. PYRAMID berikutnya tetap memakai enam sisi.

### Cara membuat limas dengan panjang sisi alas tertentu di AutoCAD?

Pilih <Keyword id="Edge" /> dan berikan kedua ujung satu sisi: sisi dari `0,0` ke `50,0` menghasilkan alas persegi berukuran 50, dengan 4 sisi default.

### Cara membuat limas terpancung di AutoCAD?

Pada tinggi, pilih <Keyword id="Top" />, ketik jari-jari puncak, lalu tingginya. Limas berakhir pada poligon yang lebih kecil, dengan jumlah sisi sama dengan alasnya.
