---
title: "Latihan AutoCAD 3D: puli"
metaTitle: "Soal AutoCAD 3D: puli dengan perintah REVOLVE"
description: "Modelkan puli di AutoCAD 3D: setengah penampangnya sebagai polyline tertutup, di-revolve mengelilingi sumbu Y menjadi solid, langkah demi langkah. Gratis."
figure: "Setengah penampang puli di samping sumbunya, jarak-jaraknya dari sumbu didimensi."
model: "Puli sebagai solid, dilihat dari tenggara dengan gaya visual Conceptual."
sourceHash: "f9c2a81b39fe"
---

Modelkan puli ini dengan memutar setengah penampangnya mengelilingi sumbunya, dalam milimeter: lubang poros berdiameter 20, hub sepanjang 30 dan berdiameter 40, badan (web) setebal 10 dan pelek selebar 24 dari diameter 90 sampai 110, berada di tengah hub. Penampang digambar sebagai jarak dari sumbu, yang membentang sepanjang sumbu Y, sehingga setiap diameter digambar setengahnya.

## Steps

### Gambar setengah penampang [#profile]

Di layer “Garis gambar”, satu <Command id="PLINE" /> tertutup dari `10,0`, setiap titik sesudahnya sebagai langkah dari titik terakhir: `10,0`, `0,10`, `25,0`, `0,-7`, `10,0`, `0,24`, `-10,0`, `0,-7`, `-25,0`, `0,10` dan `-10,0`, lalu <Keyword command="PLINE" id="Close" />.

### Putar pandangan [#view]

<Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" /> melihatnya dari tenggara dan dari atas; <Command id="VSCURRENT" /> dan <Keyword command="VSCURRENT" id="Conceptual" /> memberi bayangan pada sisi-sisinya, yang paling baik menampilkan benda hasil bubut.

### Revolve [#revolve]

<Command id="REVOLVE" />: pilih penampang dan tekan Enter, lalu <Keyword command="REVOLVE" id="Y" />: sumbu Y adalah sumbu puli. Enter menerima sudut default, satu putaran penuh. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> membingkainya, dan skala 0.8x memberi ruang di sekelilingnya.
