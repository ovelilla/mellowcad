---
title: "Perintah PRESSPULL di AutoCAD"
metaTitle: "Perintah PRESSPULL di AutoCAD: sisi dan area"
description: "Perintah PRESSPULL di AutoCAD menekan atau menarik yang Anda klik: objek tertutup, area di dalam objek, sisi solid. Prompt demi prompt. Coba gratis di browser."
figure: "Area di antara persegi panjang dan lingkaran ditekan 8 ke bawah: pelat berlubang, dilihat dari tenggara dengan gaya visual Hidden."
sourceHash: "1f06a970bb0e"
---

Perintah PRESSPULL meng-extrude yang Anda klik: objek tertutup, area yang tertutup oleh objek-objek di sekitar klik, atau sisi datar sebuah solid 3D. Klik, lalu ketik tingginya atau gerakkan kursor dan klik: tinggi positif menarik, tinggi negatif menekan. Objek tertutup atau area menjadi solid baru, sama dengan yang dibuat <Command id="EXTRUDE" />, dan objeknya tetap ada; pulau (island) di dalam area menjadi lubang, seperti pada sesi. Sisi menambahkan prismanya ke solidnya atau mengambilnya dari solid itu: sisi atas kotak yang ditarik membuat kotak lebih tinggi. Prompt muncul lagi untuk klik berikutnya sampai Enter, dan seluruh proses adalah satu langkah yang dibatalkan oleh Undo.

Tahan Ctrl, dan sisi yang akan diambil oleh klik akan menyala; Ctrl+klik meng-offset sisi itu, dengan sisi-sisi di sebelahnya ikut menyambung, sehingga sisi yang miring tetap miring. Seperti di AutoCAD, PRESSPULL bekerja dengan klik: angka atau titik yang diketik pada prompt pertamanya dijawab dengan <Message id="presspullClick" />, dan prompt ditanyakan lagi.

## Options

### Multiple

Pada prompt tinggi, atau jarak offset: terus klik untuk menambah — objek tertutup dan area, atau sisi dari satu solid — lalu tekan Enter, dan satu tinggi berlaku untuk semuanya. Sisi yang diklik setelah objek atau area akan disaring.

## Missing

Sisi datar solid hasil sapuan (SWEEP), yang ditolak. Sisi lengkung, yang juga di-offset oleh AutoCAD: di sini klik tidak menemukan sisi. Offset yang sisi-sisi sebelahnya berupa kerucut, bola atau torus, atau bidang datar dan sisi lengkung bersama-sama, atau yang akan mendorong sebuah sisi menembus sisi di seberangnya: solid dibiarkan seperti semula. Area yang dibuat IMPRINT dan IMPLIEDFACE pada sebuah sisi, dan Ctrl+Shift+E. Objek terbuka, yang di-extrude AutoCAD menjadi permukaan: belum ada permukaan. Selama Anda menyeret, pratinjau menampilkan prisma sisi atau solid baru, bukan solid seperti hasil akhirnya, dan sisi hanya menyala dengan Ctrl. Area yang dibatasi di luar bidang UCS belum diuji.

## Questions

### Apa perbedaan PRESSPULL dan EXTRUDE di AutoCAD?

<Command id="EXTRUDE" /> mengambil objek tertutup yang Anda pilih, menghapusnya sesuai DELOBJ, dan menawarkan arah, sudut taper dan ekspresi. PRESSPULL mengambil klik — objek tertutup, area di dalam beberapa objek, atau sisi solid, yang ditambahkan ke solid itu atau dipotong darinya — dan mempertahankan objeknya. Dari sebuah objek, keduanya menghasilkan solid yang sama.

### Cara meng-extrude sisi solid di AutoCAD?

Jalankan PRESSPULL, klik sisinya dan berikan jaraknya: jarak positif menariknya keluar dan solid membesar, jarak negatif menekannya ke dalam. Tahan Ctrl saat mengklik untuk meng-offset sisi itu. Untuk saat ini hanya sisi datar.

### Kenapa PRESSPULL tidak bisa digunakan?

Perintah ini butuh klik pada sesuatu yang tertutup. PRESSPULL menjawab angka atau titik yang diketik pada prompt pertamanya, serta klik pada objek terbuka atau sisi lengkung, dengan <Message id="presspullClick" />, lalu bertanya lagi. Klik pada objek tertutup, di dalam area yang tertutup oleh objek-objek pada denah, atau pada sisi datar sebuah solid.

### Apa singkatan perintah PRESSPULL di AutoCAD?

Tidak ada singkatannya: ketik PRESSPULL, atau `_PRESSPULL` di AutoCAD bahasa apa pun. Ctrl+Shift+E, tombol AutoCAD untuk perintah ini, belum dibuat.
