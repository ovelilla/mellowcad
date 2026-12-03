---
title: "Perintah -OSNAP di AutoCAD"
metaTitle: "Osnap AutoCAD: perintah -OSNAP (-OS) dan F3"
description: "Snap objek di AutoCAD: -OSNAP (-OS) mengatur mode yang berjalan, F3 menyalakan dan mematikannya, END, MID atau Shift + klik kanan untuk satu titik. Coba gratis."
figure: "-OSNAP menjadikan Titik tengah dan Titik pusat sebagai snap yang berjalan; lalu LINE ditarik dari titik tengah sebuah sisi ke titik pusat lingkaran, dan sisi atas menampilkan penanda Titik tengah."
sourceHash: "627cd26c12df"
---

Snap objek menempatkan klik tepat pada sebuah titik objek: ujung, titik tengah, titik pusat. Saat snap objek menyala, kursor di dekat titik seperti itu menampilkan penandanya, berwarna hijau, dan namanya dalam keterangan alat; klik lalu jatuh pada titik itu, bukan di tempat kursor berada. Snap yang berjalan (running) adalah mode yang bekerja di setiap prompt titik: awalnya Titik ujung, Titik pusat, Perpotongan dan Perpanjangan, seperti di AutoCAD. F3 menyalakan dan mematikan snap objek, dengan menulis `<Osnap on>` atau `<Osnap off>`, begitu pula tombol Snap objek di bilah status, yang menunya memiliki kotak centang untuk setiap mode. Jika ada beberapa snap di bawah kursor, yang terdekat yang dipakai, dan Tab berganti ke snap lainnya. Ortho, Polar dan mode snap tidak pernah membelokkan titik yang sudah di-snap.

-OSNAP mengatur snap yang berjalan dari baris perintah. Perintah ini menampilkan mode yang sedang berjalan, lalu meminta daftar mode: masing-masing dengan huruf kapitalnya, dipisahkan koma, seperti `END,MID,CEN`, atau `_END,_MID` di AutoCAD bahasa apa pun. Daftar itu menggantikan set yang berjalan dan menyalakan snap objek; <Keyword id="NONe" />, <Keyword id="OFF" /> atau Enter saja mengosongkannya. Mode yang tidak dikenal mendapat <Message id="invalidOsnapModes" />, dan pertanyaan yang sama lagi. Jika diketik dengan apostrof, `'-OSNAP`, perintah ini bekerja di dalam perintah lain. Snap yang berjalan bertahan sampai halaman dimuat ulang, lalu kembali ke empat mode AutoCAD: seperti di AutoCAD, gambar tidak menyimpannya.

Untuk satu titik saja, timpa snap tersebut: ketik huruf kapital sebuah mode di prompt titik, `MID` atau `_MID`, atau tahan Shift dan klik kanan untuk memilihnya dari menu. Hanya snap itu yang dicari, apa pun yang berjalan, dan hanya untuk titik itu; jika tidak menemukan apa-apa, titik ditolak dan diminta lagi. Diketik dengan huruf kapitalnya, <Keyword id="NONe" /> mematikan snap untuk satu titik. Menu yang sama menawarkan <Command id="FROM" />: sebuah titik dasar, lalu jarak dari titik itu, sehingga `@10,0` berarti 10 di sebelah kanannya.

## Options

### ENDpoint

Ujung terdekat dari garis, busur, segmen polyline, busur elips atau spline: sudut-sudut persegi panjang, titik-titik sudut poligon. Penandanya persegi.

### MIDpoint

Titik di tengah panjang garis, busur, segmen polyline, busur elips atau spline. Segitiga.

### CENter

Titik pusat lingkaran, busur atau busur polyline. Arahkan kursor ke kurvanya sendiri: di titik pusat tidak ada apa pun yang bisa ditangkap. Lingkaran.

### NODe

Objek titik, yang dibuat oleh <Command id="POINT" />, <Command id="DIVIDE" /> dan <Command id="MEASURE" />, apa pun bentuk yang diberikan <Command id="PTYPE" />. Awalnya tidak termasuk snap yang berjalan. Lingkaran dengan tanda silang.

### QUAdrant

Titik-titik lingkaran atau busur pada 0°, 90°, 180° dan 270°, sepanjang sumbu X dan Y UCS, serta ujung-ujung sumbu elips. Belah ketupat.

### INTersection

Tempat dua objek berpotongan, atau tempat lintasan pelacakan polar memotong sebuah objek. Tanda silang.

### EXTension

Melewati ujung garis, busur atau segmen lurus polyline: arahkan kursor ke ujungnya, lalu gerakkan menjauh sepanjang garis objek itu. Lintasan putus-putus tampil dari ujung tersebut, dan jarak yang diketik diukur sepanjang lintasan itu. Tanda tambah.

### INSertion

Titik tempat teks, definisi atribut atau referensi blok ditempatkan.

### PERpendicular

Kaki garis tegak lurus dari titik terakhir ke garis, juga di luar ujungnya, ke lingkaran, busur atau segmen polyline. Di titik pertama <Command id="LINE" />, snap ini menunggu titik berikutnya: garis keluar dari objek dengan tegak lurus. Sudut siku-siku.

### TANgent

Titik pada lingkaran atau busur tempat garis dari titik terakhir menyinggungnya. Di titik pertama <Command id="LINE" />, snap ini menunggu titik berikutnya: garis keluar dari kurva dengan menyinggungnya. Lingkaran dengan garis.

### NEArest

Titik objek yang paling dekat dengan kursor. Jam pasir.

### APParent

Perpotongan semu: tempat dua objek berpotongan dalam tampilan, meskipun berada pada ketinggian yang berbeda; di tempat keduanya benar-benar bertemu, itulah perpotongannya.

### PARallel

Tahan kursor di atas sebuah garis sejenak, lalu gerakkan searah garis itu dari titik terakhir: lintasan yang sejajar dengan garis tersebut menahan titik berikutnya.

### NONe

Tanpa snap yang berjalan: snap objek tidak menemukan apa pun sampai sebuah mode diatur lagi.

### OFF

Sama dengan <Keyword id="NONe" />: set yang berjalan dikosongkan.

## Missing

Kotak dialog Drafting Settings yang dibuka OSNAP dan OS di AutoCAD: di sini keduanya perintah yang tidak dikenal, dan menu di bilah status yang mengatur mode. Geometric Center, sebagai mode maupun di menu. Node pada titik definisi dimensi dan titik asal teksnya: di sini hanya menemukan objek titik. Mid Between 2 Points, titik lacak sementara dan tombol yang ditahan untuk snap satu titik (Shift + A, Shift + Q…). Perpotongan, Tegak lurus dan Titik singgung pada elips, Tegak lurus dan Titik singgung pada spline, dan Perpanjangan dari ujung busur polyline, atau dengan jarak dan sudutnya di keterangan alat. Tegak lurus atau Titik singgung yang menunggu titik lainnya di awal perintah selain <Command id="LINE" /> dan <Command id="CIRCLE" />. Pengaturan aperture dan penanda, APERTURE dan AUTOSNAP.

## Questions

### Apa itu perintah OSNAP di AutoCAD?

Di AutoCAD, OSNAP (`OS`) membuka kotak dialog Drafting Settings pada tab Object Snap, untuk memilih snap yang berjalan. MellowCAD tidak memiliki kotak dialog tersebut: ketik `-OSNAP` atau `-OS` dan daftar mode, atau centang mode di menu tombol Snap objek di bilah status.

### Apa shortcut untuk snap objek?

F3 menyalakan dan mematikan snap objek, seperti di AutoCAD; tombol Snap objek di bilah status melakukan hal yang sama. Shift + klik kanan di prompt titik membuka menu snap satu titik.

### Kenapa osnap tidak berfungsi?

Mungkin F3 telah mematikannya: tombolnya di bilah status menunjukkan hal itu. Atau mode tersebut tidak berjalan: atur dengan `-OSNAP` atau menu tombol itu. Kursor harus berada dalam jarak sekitar 10 piksel dari titik, dan untuk titik pusat, di atas lingkaran atau busurnya sendiri. Snap hanya bekerja saat sebuah perintah meminta titik.

### Cara snap ke sebuah titik hanya sekali?

Di prompt titik, ketik huruf kapital modenya, seperti `END` atau `TAN`, atau pilih dari menu Shift + klik kanan. Snap itu hanya berlaku untuk titik tersebut, baik mode itu berjalan maupun tidak.

### Apakah pengaturan snap objek tersimpan?

Sampai halaman dimuat ulang; setelah itu kembali ke Titik ujung, Titik pusat, Perpotongan dan Perpanjangan. AutoCAD juga tidak menyimpannya di dalam gambar.
