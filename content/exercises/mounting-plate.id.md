---
title: "Latihan AutoCAD 3D: pelat dudukan"
metaTitle: "Soal AutoCAD 3D untuk pemula: pelat dudukan"
description: "Modelkan pelat dudukan di AutoCAD 3D: region, pengurangan untuk lubang dan satu ekstrusi membentuk solidnya, langkah demi langkah. Latihan 3D gratis online."
figure: "Garis luar pelat, 100 kali 60 dengan empat lubang, lengkap dengan dimensinya."
model: "Pelat sebagai solid, tebal 10, dilihat dari tenggara dengan garis tersembunyi dihilangkan."
sourceHash: "87b8f906b0fd"
---

Modelkan pelat dudukan setebal 10, dalam milimeter: garis luarnya 100 kali 60 dengan sudut berjari-jari 8, dan empat lubang berdiameter 10 yang pusatnya 15 dari tepi. Pelat dimulai datar. Garis luar dan lingkaran-lingkarannya menjadi region, lubang-lubangnya dikurangkan selagi pelat masih datar, dan satu ekstrusi mengubahnya menjadi solid lengkap dengan lubangnya.

## Steps

### Gambar profil [#profile]

Di layer “Garis gambar”, <Command id="RECTANG" /> dengan <Keyword command="RECTANG" id="Fillet" /> `8`, dari `0,0` ke `100,60`. Lalu lingkaran di `15,15` dengan <Keyword command="CIRCLE" id="Diameter" /> `10`, dan <Command id="COPY" /> lingkaran itu dari pusatnya ke `70,0`, `70,30` dan `0,30`.

### Buat region [#region]

<Command id="REGION" /> mengubah objek tertutup menjadi region: pilih garis luar dan keempat lingkaran, lalu Enter. Lima loop, lima region.

### Kurangkan lubang-lubangnya [#subtract]

<Command id="SUBTRACT" />: pilih region pelat dan tekan Enter, lalu region keempat lingkaran dan Enter. Tersisa satu region, dengan empat lubang di dalamnya.

### Putar pandangan [#view]

<Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" /> melihatnya dari tenggara dan dari atas; <Command id="VSCURRENT" /> dan <Keyword command="VSCURRENT" id="Hidden" /> menyembunyikan apa yang tertutup sisi lain. ViewCube juga memutar pandangan dengan satu klik.

### Extrude [#extrude]

<Command id="EXTRUDE" />: pilih region, tekan Enter dan ketik tingginya, `10`. Pelat menjadi solid, lengkap dengan lubangnya. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> membingkainya, dan skala 0.8x memberi ruang di sekelilingnya.
