---
title: "Perintah TORUS di AutoCAD"
metaTitle: "Cara TORUS di AutoCAD (TOR): fungsi dan opsi"
description: "Perintah TORUS (TOR) digunakan untuk membuat cincin solid 3D: pusat, jari-jari cincin, jari-jari tabung, Diameter, 3P, 2P dan Ttr. Coba gratis di browser."
figure: "Torus berjari-jari 30 dengan tabung berjari-jari 8, dilihat dari arah tenggara dengan gaya visual Conceptual."
sourceHash: "a19600f3e357"
---

Perintah TORUS menggambar cincin solid 3D, berbentuk donat: berikan titik pusat, lalu jari-jari cincin, dari pusat ke tengah tabung, lalu jari-jari tabung. Cincin terletak pada bidang XY dari UCS, pada Z titik pusat. Titik pada prompt tabung diukur dari titik cincin, yaitu titik tempat jari-jari diberikan. Jari-jari cincin adalah default bersama untuk benda primitif, dan jari-jari tabung memiliki default sendiri, yang diambil dengan Enter. Torus terletak pada layer aktif, dan Undo membatalkannya dalam satu langkah.

Jari-jari cincin negatif dengan tabung yang lebih lebar menghasilkan bola seperti bola rugbi, dengan ujung runcing; cincin yang lebih sempit dari tabungnya, bentuk apel. Pada 2D Wireframe dan Hidden, torus digambar sebagai garis-garis yang melingkari tabung dan cincin, sebanyak yang ditentukan `ISOLINES`. <Command id="LIST" /> menampilkan posisi, normal, jari-jari torus dan jari-jari tabungnya, dan palet Properti memungkinkan Anda mengetik keduanya. Grip-nya memindahkannya, mengatur jari-jari cincin dan mengatur jari-jari tabung. Torus adalah solid 3D untuk <Command id="UNION" />, <Command id="SUBTRACT" /> dan 3D MellowCAD lainnya, yang hanya berupa solid dan masih parsial.

## Options

### 3P

Pada titik pusat: meminta tiga titik, dan cincin adalah lingkaran yang melewatinya, pada bidangnya.

### 2P

Pada titik pusat: meminta kedua ujung diameter cincin.

### Ttr

Pada titik pusat: klik dua garis, lingkaran atau busur, dengan snap Titik singgung, dan berikan jari-jari: cincin menyinggung keduanya, pada ketinggiannya.

### Diameter

Pada jari-jari cincin: meminta diameter torus sebagai gantinya. Pada jari-jari tabung: meminta diameter tabung. Masing-masing menawarkan dua kali default-nya.

### 2Point

Pada jari-jari tabung: meminta dua titik, dan jari-jari tabung adalah jarak di antara keduanya.

## Missing

<Command id="EXPLODE" /> pada torus, yang oleh AutoCAD diubah menjadi permukaan: MellowCAD tidak memiliki permukaan, sehingga perintah itu menyatakan tidak dapat memecahnya. Move, Rotate, Scale dan Mirror dari grip panas, dan siluet yang digambar `DISPSILH` di AutoCAD.

## Questions

### Apa singkatan perintah TORUS di AutoCAD?

`TOR`. Ketik lalu tekan Enter atau Space, kemudian berikan titik pusat, jari-jari cincin dan jari-jari tabung: `0,0,0`, `30` dan `8` menggambar torus pada sesi ini.

### Apa perbedaan jari-jari torus dan jari-jari tabung?

Jari-jari diukur dari pusat torus ke tengah tabung; jari-jari tabung adalah jari-jari tabung itu sendiri. Torus dengan lebar luar 76 dan tebal tabung 16 memiliki jari-jari 30 dan jari-jari tabung 8.

### Cara membuat torus berbentuk bola rugbi?

Berikan jari-jari negatif, lalu jari-jari tabung yang lebih besar dari nilai mutlaknya: `-5` dan `8` menghasilkan bentuk tertutup yang runcing di kedua ujungnya. Jari-jari tabung yang tidak lebih besar dari itu ditolak, dan diminta lagi.

### Kenapa torus terlihat seperti dua lingkaran?

Anda melihatnya dari atas, dalam tampak denah. Putar tampilannya: sudut ViewCube, <Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />, atau <Command id="3DORBIT" />. <Command id="VSCURRENT" /> dengan <Keyword command="VSCURRENT" id="Conceptual" /> memberinya bayangan.
