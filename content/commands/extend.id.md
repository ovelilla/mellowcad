---
title: "Perintah EXTEND di AutoCAD"
metaTitle: "Cara EXTEND di AutoCAD (EX): fungsi dan opsi"
description: "Cara kerja perintah EXTEND (EX), prompt demi prompt: mode Quick dan Standard, tepi batas, Fence, Crossing, Edge, dan Shift untuk trim. Coba gratis di browser."
figure: "Dua garis diperpanjang sampai garis yang melintang di lintasannya: masing-masing dipilih sekali di dekat ujung yang diperpanjang, dalam mode Quick."
sourceHash: "b2c0044f8e87"
---

EXTEND (memperpanjang) memperpanjang objek sampai bertemu objek lain: Anda memilihnya di dekat ujung yang harus diperpanjang, dan ujung itu terus memanjang sampai tepi terdekat di lintasannya. Perintah ini memperpanjang garis, busur, busur elips, polyline terbuka (sepanjang segmen ujungnya, lurus atau mengikuti busurnya), polyline 3D, dan spline terbuka. Perintah dimulai dalam mode Quick, seperti di AutoCAD: setiap objek menjadi batas. Menahan Shift saat memilih justru melakukan trim, seperti <Command id="TRIM" />. Setiap pemilihan adalah satu langkah yang dibatalkan oleh Batalkan; Enter mengakhiri perintah.

## Options

### Boundary

Menentukan objek mana yang menjadi batas: pilih objeknya, atau tekan Enter untuk memakai semua objek. Sejak itu hanya objek tersebut yang menjadi batas, apa pun modenya, sampai perintah selesai.

### Fence

Meminta titik-titik sebuah garis, sebanyak yang Anda mau sampai Enter: setiap objek yang dilintasinya diperpanjang dari ujung yang lebih dekat dengan tempat garis fence melintasinya, dalam satu langkah. Mode Standard mencantumkannya; mode Quick juga menerimanya.

### Crossing

Meminta dua sudut sebuah jendela: setiap objek yang dilintasi garis tepinya diperpanjang, dalam satu langkah.

### mOde

Beralih antara <Keyword id="Quick" /> dan <Keyword id="Standard" />. Dalam mode Standard, EXTEND lebih dulu meminta tepi batas (Enter memakai semuanya) dan mencantumkan Fence dan Edge. Mode ini berlaku untuk EXTEND dan TRIM sekaligus, dan bertahan selama sesi.

### Edge

Hanya mode Standard. Dengan <Keyword id="Extend" />, objek juga berhenti di tempat batas akan berada jika batas itu diteruskan — garis ke dua arah, busur mengelilingi lingkarannya — sehingga garis dapat diperpanjang sampai garis yang tidak mencapai lintasannya; <Keyword id="No extend" /> adalah default-nya.

### Undo

Dicantumkan setelah prompt mendapat jawaban — pilihan, garis fence, jendela: membatalkan perpanjangan terakhir, dan jika tidak ada lagi yang dapat dibatalkan, perintah menyebutkannya.

## Missing

Project: opsi proyeksi AutoCAD (None, Ucs, View) tidak tersedia, dan semuanya dihitung dengan proyeksi pada bidang XY UCS, yang merupakan default AutoCAD, Ucs. Garis fence belum dapat diseret dengan kursor, hanya dipilih titik demi titik. Mode dan pilihan Edge bertahan selama sesi, sedangkan AutoCAD menyimpannya dari satu sesi ke sesi berikutnya. Objek yang membentuk sudut terhadap UCS, kecuali spline, tidak menjadi batas dan tidak diperpanjang, dan polyline yang dihaluskan dengan <Keyword command="PEDIT" id="Fit" /> pada <Command id="PEDIT" /> ditolak, sedangkan AutoCAD memperpanjang busur terakhirnya.

## Questions

### Apa singkatan perintah EXTEND di AutoCAD?

`EX`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_EXTEND` di AutoCAD bahasa apa pun.

### Kenapa EXTEND mengatakan tidak ada tepi?

Karena tidak ada objek yang melintang di lintasan yang akan diikuti ujung itu. Garis memunculkan <Message id="noEdgeInThatDirection" /> jika ujung lainnya akan mencapai tepi, dan garis atau busur memunculkan <Message id="pathDoesNotIntersectBoundingEdge" /> dalam hal lain; polyline atau spline memunculkan <Message id="objectDoesNotIntersectEdge" />. Pilih lebih dekat ke ujung lainnya, atau dalam mode Standard pilih <Keyword id="Edge" /> dan <Keyword id="Extend" /> agar batas yang tidak mencapai lintasannya dihitung seolah-olah diteruskan. Lingkaran, polyline tertutup, elips utuh, teks, atau arsiran sama sekali tidak dapat diperpanjang: <Message id="cannotExtendObject" />

### Cara extend beberapa garis sekaligus?

Klik di tempat kosong lalu pilih titik kedua: setiap objek yang dilintasi garis fence itu diperpanjang dari ujung yang lebih dekat, dalam satu langkah. Atau pilih <Keyword id="Crossing" /> dan buat jendela di atas ujung-ujung yang akan diperpanjang.

### Cara trim dengan EXTEND?

Tahan Shift saat memilih: bagian itu di-trim sampai perpotongan terdekat, seperti yang dilakukan <Command id="TRIM" />, dan objek yang tidak dilintasi apa pun dihapus. Pilihan berikutnya tanpa Shift kembali memperpanjang.
