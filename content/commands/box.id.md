---
title: "Perintah BOX di AutoCAD"
metaTitle: "Cara membuat kotak 3D di AutoCAD: perintah BOX"
description: "Cara BOX di AutoCAD menggambar kotak solid 3D, prompt demi prompt: dua sudut dan tinggi, Center, Cube, Length dan 2Point. Coba gratis di browser."
figure: "Sebuah kotak 60 kali 40 kali 25, dari dua sudut dan tinggi, dilihat dari tenggara dengan gaya visual Hidden."
sourceHash: "f272a5f0c236"
---

BOX menggambar kotak solid 3D yang sisi-sisinya searah sumbu-sumbu UCS: berikan sudut pertama, sudut lainnya, lalu tingginya. Tinggi naik sepanjang Z UCS, tinggi negatif mengarah ke bawah, dan sebuah titik memberikannya melalui jaraknya dari sudut; sudut yang diberikan pada Z yang berbeda dari sudut pertama menentukan tinggi tanpa bertanya. Tinggi terakhir, serta panjang dan lebar terakhir dari kubus atau Length, ditawarkan sebagai default yang diambil dengan Enter, dipakai bersama dengan primitif lainnya dan <Command id="EXTRUDE" />. Kotak terletak pada layer aktif, dan Undo membatalkannya dalam satu langkah.

Kotak menyimpan ukurannya: <Command id="LIST" /> menampilkan posisi, panjang, lebar, tinggi dan rotasinya, dan palet Properti memungkinkan Anda mengetik empat yang pertama. Grip-nya memindahkan, meregangkan dan, di luar tampilan denah, mengatur tingginya. Kotak ini adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" /> dan fitur 3D MellowCAD lainnya, yang hanya berupa solid dan masih parsial.

## Options

### Center

Di prompt pertama: meminta titik pusat, lalu sebuah sudut, <Keyword id="Cube" /> atau <Keyword id="Length" />. Kotak berpusat pada titik itu, juga dalam arah tinggi.

### Cube

Di sudut lainnya: meminta panjang, diketik atau ditunjukkan, dan membuat kubus dengan setiap sisi sepanjang itu. Panjang yang diketik mengarah ke kursor, yang negatif menjauhinya.

### Length

Di sudut lainnya: meminta panjang, lalu lebar. Panjang mengarah ke kursor, sehingga kotak bisa terletak miring; lebar mengarah ke sisi tempat kursor berada.

### 2Point

Di prompt tinggi: meminta dua titik, dan tingginya adalah jarak di antara keduanya.

## Missing

Move, Rotate, Scale dan Mirror dari grip panas, yang di AutoCAD digilir dengan Enter. Perintah 3D tersendiri — 3DSCALE, MIRROR3D, ROTATE3D, ALIGN, 3DALIGN — dengan gizmo-nya: <Command id="3DMOVE" /> dan <Command id="3DROTATE" /> memindahkan dan memutarnya dengan gizmo masing-masing. Dimensi bertitik yang digambar AutoCAD saat Anda memberikan sudut, panjang dan lebar. <Command id="FILLET" /> dan <Command id="CHAMFER" /> pada tepinya, yang dilakukan oleh <Command id="FILLETEDGE" /> dan <Command id="CHAMFEREDGE" />. Record History dan Show History dari Solid History, dan baris Material. Gaya visual yang belum dimiliki <Command id="VSCURRENT" /> selain 2D Wireframe, Hidden dan Conceptual.

## Questions

### Cara membuat kotak 3D di AutoCAD?

Jalankan BOX, berikan satu sudut, lalu sudut seberangnya, lalu tingginya: `0,0`, `60,40` dan `25` menggambar kotak pada sesi ini. <Keyword id="Length" /> dan lebar, sebagai ganti sudut seberang, memutar kotak ke sudut berapa pun.

### Kenapa kotak saya terlihat seperti persegi panjang?

Anda melihatnya dari atas, dalam tampilan denah. Putar tampilannya: sebuah sudut ViewCube, <Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />, atau <Command id="3DORBIT" />. <Command id="VSCURRENT" /> dengan <Keyword command="VSCURRENT" id="Hidden" /> menyembunyikan tepi-tepi di belakangnya.

### Cara membuat kubus di AutoCAD?

Berikan sudut pertama, lalu pilih <Keyword id="Cube" /> dan ketik panjang sisinya.

### Cara membuat kotak dari titik pusatnya?

Pilih <Keyword id="Center" /> dan berikan titik pusat, lalu sebuah sudut, <Keyword id="Cube" /> atau <Keyword id="Length" />: kotak berpusat pada titik itu, juga dalam arah tinggi.
