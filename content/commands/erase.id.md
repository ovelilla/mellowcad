---
title: "Perintah ERASE di AutoCAD"
metaTitle: "Perintah ERASE (E) di AutoCAD: cara menghapus"
description: "Cara kerja perintah ERASE (E): pilih objek, Enter, dan objek terhapus; tombol Delete, ALL, dan cara mengembalikannya. Coba gratis di browser."
figure: "Persegi panjang dan kedua diagonalnya: satu diagonal dipilih, lalu Enter, dan diagonal itu terhapus."
sourceHash: "2de33971060a"
---

ERASE menghapus objek yang Anda pilih dari gambar. Pilih objeknya pada `Select objects:`, dengan mengekliknya atau dengan mode seleksi AutoCAD mana pun, termasuk window atau crossing, lalu tekan Enter atau Space: objeknya hilang, dan perintah tidak mengatakan apa-apa lagi. Esc mengakhirinya tanpa menghapus apa pun. Seperti di AutoCAD, objek yang dipilih sebelum perintah langsung dihapus, dan tombol Delete saat ada objek terpilih menjalankan ERASE pada objek itu. Selama memilih, objek di bawah kursor dan objek yang sudah dipilih digambar pudar, seperti cara AutoCAD menampilkan pratinjau yang akan dihapus. Seluruh penghapusan adalah satu langkah yang dibatalkan oleh Batalkan.

## Missing

OOPS, yang di AutoCAD mengembalikan kumpulan objek terakhir yang dihapus ERASE, bahkan setelah perintah lain. Di sini <Command id="U" /> atau Ctrl+Z membatalkan penghapusan, beserta apa pun yang dilakukan setelahnya.

## Questions

### Apa singkatan perintah ERASE di AutoCAD?

`E`, lalu Enter atau Space; `DELETE` juga merupakan singkatannya. Atau pilih objek pada `Command:` dan tekan tombol Delete. Nama lengkapnya juga bisa, dan `_ERASE` di AutoCAD bahasa apa pun.

### Cara menghapus semua objek dalam gambar AutoCAD?

Jalankan ERASE dan ketik `ALL` pada `Select objects:`, lalu Enter. Objek di layer yang dikunci tidak ikut, dan seleksi menyebutkan berapa jumlahnya.

### Cara mengembalikan objek yang terhapus?

Ketik <Command id="U" /> atau tekan Ctrl+Z segera: penghapusan adalah satu langkah undo. OOPS, yang mengembalikan kumpulan terakhir yang dihapus bahkan setelah perintah lain, belum dibuat.

### Apa perbedaan ERASE dan TRIM?

ERASE menghapus objek secara utuh. <Command id="TRIM" /> hanya menghapus bagian objek yang melewati tepi yang ditemuinya, dan mempertahankan sisanya.
