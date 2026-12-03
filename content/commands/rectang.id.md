---
title: "Perintah RECTANG di AutoCAD"
metaTitle: "Cara RECTANG di AutoCAD (REC): persegi panjang"
description: "Perintah RECTANG (REC) menggambar persegi panjang: dua sudut, Dimensions, Area, Rotation, sudut bulat dengan Fillet atau terpotong dengan Chamfer. Coba gratis."
figure: "Dua persegi panjang dari dua sudut, yang kedua diketik relatif terhadap yang pertama: satu dengan Fillet 8, berikutnya dengan Chamfer 8."
sourceHash: "a5d4e90c06aa"
---

Perintah RECTANG menggambar persegi panjang dari dua sudut yang berseberangan, diklik atau diketik: `0,0` lalu `100,50`, relatif terhadap yang pertama dengan input dinamis, menghasilkan persegi panjang 100 kali 50. Hasilnya satu polyline tertutup dengan empat verteks, dibuat di layer aktif. Opsi prompt pertama mengatur cara persegi panjang berikutnya digambar, dan masing-masing mempertahankan nilainya selama sisa sesi: RECTANG berikutnya menyebutkan yang berlaku di baris pertamanya. Opsi lebarnya memberi setiap sisi lebar polyline. Selama Anda menempatkan sudut lainnya, persegi panjang mengikuti kursor; dengan input dinamis menyala, Anda dapat mengetik panjangnya, Tab, lalu lebarnya.

## Options

### Chamfer

Menanyakan jarak chamfer pertama dan kedua, lalu memotong setiap sudut sebesar itu: delapan verteks. Jarak 0 mematikannya. Opsi ini menggantikan Fillet.

### Elevation

Menanyakan ketinggian tempat persegi panjang digambar, Z-nya.

### Fillet

Menanyakan jari-jari dan membulatkan setiap sudut sebesar itu. Jari-jari 0 mematikannya. Opsi ini menggantikan Chamfer.

### Thickness

Menanyakan ketebalan: persegi panjang berdiri setinggi itu, seperti dinding, dalam tampilan 3D.

### Area

Pada sudut lainnya: menanyakan luas, lalu apakah akan memberikan <Keyword id="Length" /> atau <Keyword id="Width" />, lalu sisi itu. Sisi lainnya dihitung, termasuk sudut-sudutnya, dan persegi panjang langsung dibuat.

### Dimensions

Pada sudut lainnya: menanyakan panjang dan lebar, lalu satu titik yang menentukan ke arah mana dari sudut pertama persegi panjang itu berada.

### Rotation

Pada sudut lainnya: menanyakan sudut putar persegi panjang, diketik atau sebagai titik dari sudut pertama, atau dua titik dengan <Keyword id="Pick" />. Sudut itu dipertahankan selama sesi.

## Missing

Panjang atau lebar 0 pada <Keyword id="Area" />, yang di sini tidak menggambar apa pun dan di AutoCAD menggambar polyline yang rusak. Setelah jawaban yang ditolak pada prompt Rotation, MellowCAD menanyakan prompt itu lagi secara lengkap, sedangkan AutoCAD tidak menulis apa-apa lagi.

## Questions

### Apa singkatan perintah RECTANG di AutoCAD?

`REC`, lalu Enter atau Space; `RECTANGLE` juga berfungsi. Nama lengkapnya juga berfungsi, dan `_RECTANG` di AutoCAD bahasa apa pun.

### Cara membuat persegi panjang dengan ukuran tertentu di AutoCAD?

Berikan sudut pertama, lalu ketik sudut lainnya relatif terhadap sudut itu: `100,50` dengan input dinamis menyala, seperti pada awalnya, atau `@100,50` tanpa input dinamis, menghasilkan panjang 100 dan lebar 50. Atau pilih <Keyword id="Dimensions" /> dan ketik kedua sisinya.

### Cara membuat persegi panjang dengan sudut tumpul di AutoCAD?

Pilih <Keyword id="Fillet" /> pada prompt pertama dan ketik jari-jarinya, lalu berikan kedua sudutnya.

### Kenapa sudut persegi panjang jadi bulat atau terpotong?

RECTANG mempertahankan Fillet dan Chamfer selama sesi, sehingga persegi panjang yang digambar sesudahnya ikut memakainya: baris pertamanya menyebutkan hal itu. Pilih <Keyword id="Fillet" /> dan ketik `0` untuk menggambar sudut biasa lagi.

### Apakah persegi panjang di AutoCAD adalah polyline?

Ya: satu polyline tertutup. <Command id="EXPLODE" /> memecahnya menjadi empat garis, dan <Command id="OFFSET" /> meng-offset-nya secara utuh.
