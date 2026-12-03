---
title: "Perintah DIMANGULAR di AutoCAD"
metaTitle: "Dimensi sudut di AutoCAD: DIMANGULAR (DAN)"
description: "Cara perintah DIMANGULAR (DAN) mengukur sudut: dua garis, busur, lingkaran, atau tiga titik, lalu letak busur dimensinya. Coba gratis di browser."
figure: "Dua garis yang bertemu pada 30 derajat: setiap garis dipilih, lalu busur dimensi diletakkan di antara keduanya."
sourceHash: "840b14037eda"
---

DIMANGULAR memberi dimensi sudut dengan busur sebagai garis ukurnya. Objek yang dipilih pertama menentukan sisanya, seperti di AutoCAD: garis meminta garis kedua, termasuk dua segmen dari satu polyline; busur diukur dari ujung ke ujung terhadap titik pusatnya; lingkaran, dari titik yang Anda pilih padanya ke titik kedua yang Anda tentukan; dan Enter justru meminta titik sudutnya, lalu kedua titik ujungnya. Kemudian letakkan busurnya: letaknya menentukan sudut yang diukur. Di antara dua garis, yang diukur adalah salah satu dari empat sektornya yang memuat busur itu; selain itu, sudutnya sendiri atau, jika diletakkan di luar kaki-kakinya, sudut refleks di atas 180°. Baris perintah menyebutkan hasil ukurnya dalam derajat, dan perintah selesai.

## Options

### Text

Meminta teks yang ditulis sebagai pengganti hasil ukur, yang ditawarkan sebagai default: Enter mempertahankan hasil ukur. Dalam teks yang Anda ketik, `<>` mewakili hasil ukur.

### Angle

Meminta sudut teks, yang kemudian digambar pada sudut itu, bukan sepanjang busur dimensi. 0 mengembalikannya sepanjang busur.

## Missing

Mtext: teks dimensi hanya satu baris, diatur dengan <Keyword id="Text" /> di baris perintah. Quadrant, yang mengunci dimensi pada satu sektor agar teksnya dapat berada di luarnya. Satuan sudut selain derajat desimal (DIMAUNIT). Dimensi sudut tidak dapat dirangkai atau diatur jaraknya: <Command id="DIMCONTINUE" />, <Command id="DIMBASELINE" />, dan <Command id="DIMSPACE" /> hanya menerima dimensi linear dan miring. Garis atau busur di dalam referensi blok tidak dapat dipilih. Di antara dua garis, dimensi menyimpan titik-titik tempat busurnya bertemu garis, bukan garisnya: jika dipindahkan kemudian, busurnya mempertahankan garis bantu dari titik-titik itu, sedangkan AutoCAD mengukur ulang terhadap garisnya. Dimensi tidak asosiatif: dimensi tidak mengikuti objek yang diukurnya.

## Questions

### Apa singkatan perintah DIMANGULAR di AutoCAD?

`DAN`, atau `DIMANG`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMANGULAR` di AutoCAD bahasa apa pun.

### Cara memberi dimensi sudut lebih dari 180 derajat?

Tekan Enter pada prompt pertama, tentukan titik sudut dan kedua titik ujung, lalu letakkan busur di luar sudut di antara keduanya: yang diukur adalah sudut refleks, 360° dikurangi sudut lainnya. Busur atau lingkaran bekerja dengan cara yang sama. Di antara dua garis, sudutnya selalu di bawah 180°.

### Cara memberi dimensi sudut sebuah busur?

Pilih busurnya pada prompt pertama: titik pusatnya menjadi titik sudut dan ujung-ujungnya menjadi titik asal garis bantu, sehingga pertanyaan berikutnya langsung letak dimensinya.

### Kenapa DIMANGULAR mengatakan garisnya sejajar?

Dua garis sejajar, atau garis yang sama dipilih dua kali, tidak membentuk sudut: <Message id="dimLinesParallel" />, dan perintah selesai.

### Cara mengubah jumlah desimal dimensi sudut?

Di gaya dimensi: <Command id="DIMSTYLE" /> (`D`) membuka Pengelola gaya dimensi, dan presisi sudut di tab Satuan utama mengaturnya, 0 pada ISO-25. Semua dimensi sudut dengan gaya itu mengikutinya.
