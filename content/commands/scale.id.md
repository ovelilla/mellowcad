---
title: "Perintah SCALE di AutoCAD"
metaTitle: "Cara SCALE di AutoCAD (SC): Reference dan Copy"
description: "Perintah SCALE (SC) di AutoCAD memperbesar atau memperkecil objek terhadap titik dasar, prompt demi prompt: faktor, Copy, dan Reference. Coba gratis di browser."
figure: "Pelat dan lubangnya diskalakan pada salinannya dengan Reference, terhadap sudutnya: tepi sepanjang 40 diklik, lalu dibuat 60."
sourceHash: "005829bf17ad"
---

Perintah SCALE memperbesar atau memperkecil objek yang Anda pilih terhadap sebuah titik dasar, yang tetap di tempatnya: faktor 2 menggandakannya, 0.5 membaginya dua, sama ke segala arah. Pilih objeknya, klik titik dasar, lalu ketik faktornya, atau gerakkan kursor dan klik: objek mengikutinya. Enter di sana, tanpa mengetik apa pun, menskalakan dengan faktor terakhir yang dipakai. Setiap kali jalan adalah satu langkah yang dibatalkan oleh Undo.

Perintah ini menskalakan semua yang diambilnya seperti AutoCAD: pola arsiran membesar bersama batasnya, dimensi mengukur panjang barunya, objek di atas bidang juga diskalakan searah Z terhadap titik dasar.

## Options

### Copy

Menskalakan salinannya dan membiarkan objek seperti semula: perintah ini menampilkan <Message id="scalingCopy" /> dan menanyakan faktor lagi, dengan <Keyword id="Copy" /> masih tercantum.

### Reference

Menanyakan panjang acuan, diketik atau diklik sebagai dua titik, lalu panjang yang seharusnya: faktornya adalah panjang baru dibagi panjang acuan. Panjang baru diketik, atau berupa titik yang jaraknya dari titik dasar adalah panjang itu; <Keyword id="Points" /> menanyakan dua titik sebagai gantinya dan mengukur jarak di antaranya. Kedua panjang menawarkan nilai terakhir yang diberikan, 1 pada gambar baru.

## Missing

Enter pada titik pertama atau kedua dari <Keyword id="Points" /> mengakhiri perintah tanpa menskalakan, sedangkan AutoCAD menskalakan sesuai bacaan kursor di sana. Faktor yang sangat kecil diterapkan tanpa pesan, sedangkan AutoCAD menyatakan bahwa faktor itu diabaikan. Objek yang diseret digambar seperti <Command id="MOVE" /> menyeretnya, hanya dengan warnanya.

## Questions

### Apa singkatan perintah SCALE di AutoCAD?

`SC`, lalu Enter atau Space. `_SCALE` berfungsi di AutoCAD bahasa apa pun.

### Cara scale dengan reference di AutoCAD?

Pilih <Keyword id="Reference" /> pada prompt faktor, klik kedua ujung tepi yang panjangnya Anda ketahui, lalu ketik panjang yang seharusnya. Semua yang dipilih diskalakan dengan panjang baru dibagi panjang lama, sehingga gambar yang ukurannya salah menjadi benar dari satu dimensi yang diketahui.

### Cara scale objek tanpa menghilangkan aslinya di AutoCAD?

Pilih <Keyword id="Copy" /> pada prompt faktor: salinannya yang diskalakan, aslinya tetap di tempatnya.

### Cara mengubah skala jenis garis di AutoCAD?

Bukan dengan SCALE, yang mengubah ukuran objek: <Command id="LTSCALE" /> mengatur panjang garis putus dan celah setiap jenis garis saat digambar.

### Cara mengatur skala plot atau layout di AutoCAD?

MellowCAD tidak punya layout, viewport atau plotting: Anda menggambar dengan ukuran sebenarnya di ruang model, dan SCALE mengubah ukuran objek itu sendiri, bukan ukuran saat dicetak.
