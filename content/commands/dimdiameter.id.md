---
title: "Perintah DIMDIAMETER di AutoCAD"
metaTitle: "Dimensi diameter di AutoCAD: DIMDIAMETER (DDI)"
description: "Cara DIMDIAMETER (DDI) memberi dimensi lingkaran atau busur, prompt demi prompt: pilih objeknya, lalu letakkan di dalam atau di luar. Coba gratis di browser."
figure: "Lingkaran besar diberi dimensi di dalam dan lingkaran kecil di luar: setiap lingkaran dipilih, lalu teksnya diletakkan."
sourceHash: "76537f5f9854"
---

DIMDIAMETER memberi dimensi diameter lingkaran, busur, atau segmen busur polyline, dengan prompt yang sama seperti <Command id="DIMRADIUS" />: pilih kurvanya, dan baris perintah langsung menyebutkan hasil ukurnya; lalu letakkan dimensinya, dan perintah selesai. Teksnya adalah diameter yang didahului tanda diameter. Jika diletakkan di dalam lingkaran, satu garis membentang dari teks ke anak panah di tepi lingkaran; jika di luar, garis melintasi lingkaran dari tepi ke tepi, dengan anak panah di ujung jauh yang menunjuk ke dalam dari garis pendek, seperti yang digambar ISO-25.

## Options

### Text

Meminta teks yang ditulis sebagai pengganti hasil ukur, yang ditawarkan sebagai default: Enter mempertahankan hasil ukur. Dalam teks yang Anda ketik, `<>` mewakili hasil ukur beserta tandanya, sehingga `<> THRU` menuliskan diameter diikuti THRU.

### Angle

Meminta sudut teks, yang kemudian digambar pada sudut itu, dengan bagian tengahnya pada garis, dan garis berhenti di teks. 0 mengembalikannya sepanjang garis.

## Missing

Mtext: teks dimensi hanya satu baris, diatur dengan <Keyword id="Text" /> di baris perintah, tidak pernah di editor teks. Tandanya digambar Ø, sedangkan AutoCAD menulis ∅: font gambar tidak memiliki ∅. Pada busur, anak panah tetap di antara ujung-ujungnya, sedangkan AutoCAD menggambar garis bantu busur. Seperti pada <Command id="DIMRADIUS" />, kurva di dalam referensi blok tidak dapat dipilih, garis sumbu dari gaya dimensi tidak digambar, dan pengaturan gaya untuk teks di luar kurva tidak tersedia. Dimensi tidak asosiatif: dimensi tidak mengikuti kurva yang diukurnya.

## Questions

### Apa singkatan perintah DIMDIAMETER di AutoCAD?

`DDI`, atau `DIMDIA`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMDIAMETER` di AutoCAD bahasa apa pun.

### Cara memberi dimensi lubang kecil?

Letakkan teks di luar lingkaran: garis ukur lalu melintasi lubang dengan anak panah di setiap sisi, dan teksnya berada di luar lubang. Di dalam, teks memerlukan ruang di dalam lingkaran.

### Apakah DIMDIAMETER bisa untuk busur?

Bisa: busur atau segmen busur polyline, seperti lingkaran, dan hasilnya adalah diameter lingkaran busur itu. Objek lain memunculkan <Message id="notCircleOrArc" /> dan pertanyaannya diulang.

### Cara menambahkan THRU atau catatan pada dimensi diameter?

Pilih <Keyword id="Text" /> sebelum meletakkannya dan ketik `<> THRU`: `<>` adalah hasil ukur beserta tandanya. Setelah diletakkan, Teks pengganti di palet Properti mengubahnya.
