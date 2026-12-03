---
title: "Perintah DIMALIGNED di AutoCAD"
metaTitle: "DIMALIGNED (DAL): dimensi miring di AutoCAD"
description: "Cara DIMALIGNED (DAL) memberi dimensi sisi miring, prompt demi prompt: dua titik asal atau satu objek, lalu garis ukur yang sejajar. Coba gratis di browser."
figure: "Sisi miring sebuah segitiga diberi dimensi sepanjang panjangnya: kedua ujungnya, lalu letak garis ukurnya."
sourceHash: "243f7657ed7d"
---

DIMALIGNED mengukur jarak sebenarnya antara dua titik: garis ukurnya sejajar dengan garis yang melalui kedua titik itu, pada sudut berapa pun, sedangkan <Command id="DIMLINEAR" /> hanya mengukur sepanjang X atau Y. Prompt-nya sama dengan <Command id="DIMLINEAR" />: titik asal garis bantu pertama dan kedua, atau Enter lalu pilih sebuah garis, busur, atau segmen polyline untuk kedua ujungnya, lalu letak garis ukur, di sisi mana pun. Lingkaran yang dipilih memberi diameternya melalui titik yang Anda pilih. Baris perintah menyebutkan hasil ukurnya, dan perintah selesai.

## Options

### Text

Meminta teks yang ditulis sebagai pengganti hasil ukur, yang ditawarkan sebagai default: Enter mempertahankan hasil ukur. Dalam teks yang Anda ketik, `<>` mewakili hasil ukur.

### Angle

Meminta sudut teks, yang kemudian digambar pada sudut itu, bukan sepanjang garis ukur. 0 mengembalikannya sepanjang garis.

## Missing

Mtext: teks dimensi hanya satu baris, diatur dengan <Keyword id="Text" /> di baris perintah, tidak pernah di editor teks. Dengan sudut yang diatur oleh <Keyword id="Angle" />, AutoCAD meletakkan teks di tengah garis ukur; di sini teks tetap di atasnya, seperti tanpa sudut. Dimensi tidak asosiatif: dimensi tidak mengikuti objek yang diukurnya.

## Questions

### Apa singkatan perintah DIMALIGNED di AutoCAD?

`DAL`, atau `DIMALI`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMALIGNED` di AutoCAD bahasa apa pun.

### Apa perbedaan DIMLINEAR dan DIMALIGNED?

Pada sisi miring, <Command id="DIMLINEAR" /> memberi lebar atau tingginya, karena garis ukurnya horizontal atau vertikal; DIMALIGNED memberi panjangnya, dengan garis ukur sejajar sisi itu. Pada sisi sepanjang X atau Y keduanya memberi angka yang sama.

### Cara memberi dimensi garis miring di AutoCAD?

Dengan DIMALIGNED: tekan Enter pada prompt pertama, pilih garisnya, dan letakkan dimensi di sisi yang Anda inginkan. Atau pilih kedua ujungnya, dengan snap objek Titik ujung agar titik asalnya tepat.

### Cara menulis teks sendiri pada dimensi?

Pilih <Keyword id="Text" /> sebelum meletakkannya dan ketik teksnya: `<>` mewakili hasil ukur, sehingga `<> mm` menuliskannya diikuti satuannya, dan Enter tanpa mengetik apa pun mempertahankan hasil ukur saja. Setelah diletakkan, Teks pengganti di palet Properti mengubahnya.
