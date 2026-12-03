---
title: "Perintah WEDGE di AutoCAD"
metaTitle: "Cara WEDGE di AutoCAD (WE): fungsi dan opsi"
description: "Perintah WEDGE (WE) digunakan untuk membuat baji solid 3D: dua sudut dan tinggi, Center, Cube, Length dan 2Point, prompt demi prompt. Coba gratis di browser."
figure: "Baji 60 kali 40 kali 25, dari dua sudut dan tinggi, kemiringannya turun dari ujung sudut pertama, dilihat dari arah tenggara dengan gaya visual Hidden."
sourceHash: "06fba2eeb7be"
---

Perintah WEDGE menggambar baji solid 3D: sebuah kotak yang bagian atasnya miring dari satu ujung turun ke ujung lainnya. Perintah ini menanyakan hal yang sama dengan <Command id="BOX" />: sudut pertama, sudut lainnya, lalu tinggi. Ujung yang tinggi ada di sudut pertama, dan kemiringannya turun searah X dari UCS ke sisi sudut lainnya; sudut di X yang lebih kecil membaliknya. Tinggi naik searah Z dari UCS, tinggi negatif turun. Panjang, lebar dan tinggi adalah default <Command id="BOX" />, yang diambil dengan Enter. Baji terletak pada layer aktif, dan Undo membatalkannya dalam satu langkah.

<Command id="LIST" /> menampilkan posisi, panjang, lebar, tinggi dan rotasinya, dan palet Properti memungkinkan Anda mengetiknya. Grip-nya sama dengan grip <Command id="BOX" />. Baji adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" /> dan 3D MellowCAD lainnya, yang hanya berupa solid dan masih parsial; <Command id="EXPLODE" /> mengubahnya menjadi satu region per sisi.

## Options

### Center

Pada prompt pertama: meminta titik pusat, lalu sebuah sudut, <Keyword id="Cube" /> atau <Keyword id="Length" />. Baji berpusat pada titik itu, termasuk pada tingginya, dengan ujung tingginya berseberangan dengan sudut yang diberikan.

### Cube

Pada sudut lainnya: meminta panjang dan membuat baji yang semua sisinya sepanjang itu. Berbeda dengan milik <Command id="BOX" />, baji ini mengikuti X dari UCS, ke arah sebaliknya jika negatif.

### Length

Pada sudut lainnya: meminta panjang, searah X dari UCS, lalu lebar, searah Y-nya; nilai negatif mengarah sebaliknya. Sebuah titik hanya memberikan jaraknya, tidak pernah arahnya.

### 2Point

Pada tinggi: meminta dua titik, dan tingginya adalah jarak di antara keduanya.

## Missing

Yang juga belum ada pada <Command id="BOX" />: Move, Rotate, Scale dan Mirror dari grip panas, perintah-perintah 3D miliknya sendiri, dimensi bergaris titik-titik selama Anda memberikan sudut, dan gaya visual yang belum dimiliki <Command id="VSCURRENT" />. Dalam tampak denah, snap Titik ujung di bawah ujung yang tinggi menemukan sudut bagian atas, sedangkan AutoCAD menemukan sudut alasnya.

## Questions

### Apa singkatan perintah WEDGE di AutoCAD?

`WE`. Ketik lalu tekan Enter atau Space, kemudian berikan sudut pertama, sudut lainnya dan tingginya: `0,0`, `60,40` dan `25` menggambar baji pada sesi ini.

### Ke arah mana baji miring?

Turun dari ujung sudut pertama, searah X dari UCS. Untuk membaliknya, berikan sudut lainnya di X yang lebih kecil, yang memutarnya 180°, atau putar sesudahnya dengan <Command id="ROTATE" />.

### Cara membuat prisma segitiga di AutoCAD?

Baji adalah prisma segitiga: segitiga siku-siku di setiap ujung, yang ditarik sepanjang lebarnya. Untuk segitiga lain, gambar segitiga tertutup dengan <Command id="PLINE" /> lalu <Command id="EXTRUDE" />.

### Cara membuat baji dari titik pusatnya?

Pilih <Keyword id="Center" /> dan berikan titik pusat, lalu sebuah sudut, <Keyword id="Cube" /> atau <Keyword id="Length" />: baji berpusat pada titik itu, termasuk pada tingginya.
