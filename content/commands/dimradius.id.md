---
title: "Perintah DIMRADIUS di AutoCAD"
metaTitle: "Dimensi jari-jari di AutoCAD: DIMRADIUS (DRA)"
description: "Cara perintah DIMRADIUS (DRA) memberi dimensi lingkaran, busur, atau fillet: pilih kurvanya, lalu letakkan teks R di dalam atau di luar. Coba gratis di browser."
figure: "Sudut bulat sebuah pelat diberi dimensi di luar dan lubangnya di dalam: setiap kurva dipilih, lalu teksnya diletakkan."
sourceHash: "6b1cdea584be"
---

DIMRADIUS memberi dimensi jari-jari lingkaran, busur, atau segmen busur polyline. Pilih kurvanya, dan baris perintah langsung menyebutkan hasil ukurnya; lalu letakkan dimensinya, dan perintah selesai. Seperti di AutoCAD, teksnya adalah jari-jari yang didahului R, pada garis searah jari-jari yang berakhir dengan satu anak panah pada kurva, di dalam atau di luar kurva sesuai letak yang Anda pilih. Di luar, garis berlanjut melintasi kurva sampai ke titik pusat, seperti yang digambar ISO-25.

## Options

### Text

Meminta teks yang ditulis sebagai pengganti hasil ukur, yang ditawarkan sebagai default: Enter mempertahankan hasil ukur. Dalam teks yang Anda ketik, `<>` mewakili hasil ukur beserta R-nya, sehingga `<> TYP` menuliskan `R10 TYP` untuk jari-jari 10.

### Angle

Meminta sudut teks, yang kemudian digambar pada sudut itu, dengan bagian tengahnya pada garis, dan garis berhenti di teks. 0 mengembalikannya sepanjang garis.

## Missing

Mtext: teks dimensi hanya satu baris, diatur dengan <Keyword id="Text" /> di baris perintah, tidak pernah di editor teks. Pada busur, anak panah tetap di antara ujung-ujungnya, sedangkan AutoCAD menggambar garis bantu busur ke dimensi yang diletakkan di luar ujung-ujung itu. Kurva di dalam referensi blok tidak dapat dipilih. Garis sumbu dari gaya dimensi (ukuran tanda pusat negatif) tidak digambar, dan pengaturan gaya untuk teks di luar kurva tidak tersedia: teks selalu searah garis, tanpa landing, seperti yang digambar ISO-25. Dimensi tidak asosiatif: dimensi tidak mengikuti kurva yang diukurnya.

## Questions

### Apa singkatan perintah DIMRADIUS di AutoCAD?

`DRA`, atau `DIMRAD`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMRADIUS` di AutoCAD bahasa apa pun.

### Cara memberi dimensi fillet atau sudut bulat?

Pilih lengkungannya: fillet adalah busur, atau segmen busur polyline, seperti sudut yang dibulatkan <Command id="RECTANG" /> dengan opsi <Keyword command="RECTANG" id="Fillet" />, dan DIMRADIUS menerima keduanya.

### Kenapa objek tidak bisa dipilih untuk diberi dimensi?

DIMRADIUS menerima lingkaran, busur, atau segmen busur polyline, termasuk di layer yang dikunci. Objek lain, termasuk elips, memunculkan <Message id="notCircleOrArc" /> dan pertanyaannya diulang; kurva di dalam referensi blok belum dapat dipilih.

### Cara menambahkan TYP pada dimensi jari-jari?

Pilih <Keyword id="Text" /> sebelum meletakkannya dan ketik `<> TYP`: `<>` adalah hasil ukur beserta R-nya, sehingga dimensinya terbaca `R10 TYP`. Setelah diletakkan, Teks pengganti di palet Properti mengubahnya.
