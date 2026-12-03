---
title: "Perintah TRIM di AutoCAD"
metaTitle: "Perintah TRIM di AutoCAD: cara menggunakan"
description: "Perintah TRIM (TR) digunakan untuk memotong objek: mode Quick dan Standard, batas potong, Fence, Crossing, dan Shift untuk memperpanjang. Coba gratis."
figure: "Sebuah garis dipotong sampai dua garis yang memotongnya: setiap ujung diklik sekali, dalam mode Quick."
sourceHash: "fcbf44618cf3"
---

Perintah TRIM (memotong) memotong objek sampai ke tempat objek lain memotongnya: Anda mengklik bagian yang akan dibuang, dan bagian itu hilang sampai perpotongan terdekat di masing-masing sisi. Perintah ini dimulai dalam mode Quick, seperti di AutoCAD: setiap objek adalah batas potong, dan objek yang tidak dipotong apa pun dihapus seluruhnya. Menahan Shift saat mengklik justru memperpanjang objek sampai batas terdekat, seperti <Command id="EXTEND" />. Setiap klik adalah satu langkah yang dibatalkan oleh Undo; Enter mengakhiri perintah.

## Options

### cuTting

Memilih objek mana yang memotong: pilih objek-objek itu, atau tekan Enter untuk mengambil setiap objek. Sejak itu hanya objek tersebut yang memotong, apa pun modenya, sampai perintah berakhir.

### Fence

Meminta titik-titik sebuah garis, sebanyak yang Anda mau sampai Enter: setiap objek yang dilintasinya di-trim di tempat perlintasan, dalam satu langkah. Mode Standard mencantumkan opsi ini; mode Quick juga menerimanya, dan klik di tempat kosong di sana langsung memulai fence dua titik.

### Crossing

Meminta dua sudut sebuah jendela: semua yang dilintasi garis tepinya di-trim, dalam satu langkah. Objek yang seluruhnya berada di dalam jendela tidak dilintasi garis tepinya.

### mOde

Beralih antara <Keyword id="Quick" /> dan <Keyword id="Standard" />. Dalam mode Standard, TRIM terlebih dahulu meminta batas potong (Enter mengambil semuanya), membiarkan objek yang tidak dipotong batas mana pun dengan <Message id="doesNotIntersectCuttingEdge" />, mencantumkan Fence dan Edge, dan klik di tempat kosong memulai jendela crossing. Mode ini milik TRIM dan EXTEND sekaligus, dan bertahan selama sesi.

### Edge

Hanya dalam mode Standard. Dengan <Keyword id="Extend" />, sebuah batas juga memotong di tempat ia akan memotong jika diperpanjang: garis ke dua arah, busur mengikuti lingkarannya; <Keyword id="No extend" /> adalah default-nya.

### eRase

Menghapus objek tanpa keluar dari perintah: pilih objek-objek itu, lalu Enter menghapusnya, sebagai satu langkah TRIM yang dapat dibatalkan oleh Undo.

### Undo

Dicantumkan setelah prompt mendapat jawaban (klik, fence, jendela): membatalkan trim terakhir, dan jika tidak ada lagi yang dapat dibatalkan, ia menyatakannya.

## Missing

Project: opsi proyeksi AutoCAD (None, Ucs, View) tidak ditawarkan, dan semuanya dihitung dengan proyeksi pada bidang XY dari UCS, yang merupakan default AutoCAD, Ucs. Fence belum dapat ditarik dengan kursor, hanya diklik titik demi titik. Mode trim dan pilihan Edge bertahan selama sesi, sedangkan AutoCAD menyimpannya dari satu sesi ke sesi berikutnya. Objek yang miring terhadap UCS, kecuali spline, tidak memotong dan tidak di-trim.

## Questions

### Apa singkatan perintah TRIM di AutoCAD?

`TR`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_TRIM` di AutoCAD bahasa apa pun.

### Kenapa TRIM menghapus seluruh garis?

Karena TRIM dalam mode Quick, default AutoCAD sejak rilis 2021: klik pada objek yang tidak dipotong batas mana pun akan menghapusnya. Pilih <Keyword id="mOde" /> lalu <Keyword id="Standard" /> agar TRIM membiarkan objek itu dan menyatakannya.

### Cara trim banyak garis sekaligus di AutoCAD?

Klik di tempat kosong dan klik titik kedua: setiap objek yang dilintasi fence itu di-trim dalam satu langkah. Atau pilih <Keyword id="Crossing" /> dan gambar jendela di atas bagian-bagian yang akan dibuang.

### Cara memperpanjang garis dengan TRIM?

Tahan Shift saat mengklik garis di dekat ujung yang akan diperpanjang: garis memanjang sampai batas terdekat, seperti dengan <Command id="EXTEND" />, dan klik berikutnya tanpa Shift kembali melakukan trim.
