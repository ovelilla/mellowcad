---
title: "Latihan AutoCAD 3D: blok bantalan"
metaTitle: "Soal AutoCAD 3D lanjutan: blok bantalan"
description: "Modelkan blok bantalan di AutoCAD 3D: extrude, gabungkan, lalu kurangkan lubang poros dan dua lubang baut berupa tabung, langkah demi langkah. Gratis online."
figure: "Blok bantalan tampak atas, 100 kali 60, dengan tonjolan, lubang poros dan lubang bautnya didimensi."
model: "Blok bantalan sebagai solid, dilihat dari tenggara dengan gaya visual Conceptual."
sourceHash: "5579d6bd5a86"
---

Modelkan blok bantalan ini, dalam milimeter: alas 100 kali 60 dengan sudut berjari-jari 10, tebal 12; tonjolan berdiameter 40 setinggi 40 di tengahnya; lubang poros berdiameter 20 menembus tonjolan dan dua lubang baut berdiameter 10 menembus alas, berjarak 76. Alas dan tonjolan di-extrude dari garis luarnya lalu digabungkan menjadi satu solid; lubang poros dan lubang baut adalah tabung yang dikurangkan darinya.

## Steps

### Gambar tampak atas [#plan]

Di layer “Garis gambar”, <Command id="RECTANG" /> dengan <Keyword command="RECTANG" id="Fillet" /> `10`, dari `0,0` ke `100,60`, dan lingkaran di pusatnya, `50,30`, dengan <Keyword command="CIRCLE" id="Diameter" /> `40`.

### Extrude alas dan tonjolan [#extrude]

<Command id="EXTRUDE" /> garis luar setinggi `12`, lalu lingkaran setinggi `40`: dua solid.

### Gabungkan keduanya [#union]

<Command id="UNION" />: pilih keduanya dan tekan Enter. Keduanya menjadi satu solid.

### Gambar tabung-tabungnya [#holes]

Lubang poros dan satu lubang baut sebagai tabung, dengan <Command id="CYLINDER" />: lubang poros di `50,30`, <Keyword command="CYLINDER" id="Diameter" /> `20` dan tinggi `40`; satu lubang baut di `12,30`, diameter `10` dan tinggi `12`. Lalu <Command id="COPY" /> lubang itu dari `12,30` ke `76,0` dari titik itu.

### Kurangkan [#subtract]

<Command id="SUBTRACT" />: pilih blok dan tekan Enter, lalu ketiga tabung dan Enter. Lubang poros dan lubang baut kini tembus.

### Putar pandangan [#view]

<Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />, <Command id="VSCURRENT" /> dan <Keyword command="VSCURRENT" id="Conceptual" />, lalu <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> dan 0.8x untuk membingkainya.
