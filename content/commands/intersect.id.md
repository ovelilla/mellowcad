---
title: "Perintah INTERSECT di AutoCAD"
metaTitle: "Perintah INTERSECT di AutoCAD (IN): irisan solid"
description: "Cara kerja INTERSECT (IN) di AutoCAD: solid 3D, atau region di satu bidang, dipangkas menjadi bagian bersamanya, sisanya dihapus. Coba gratis di browser."
figure: "Sebuah kotak dan bola yang bertumpang tindih dengannya, di-intersect: bagian bersamanya adalah bola dengan enam sisi datar, dilihat dari tenggara."
sourceHash: "b4c9e6a87211"
---

INTERSECT hanya menyisakan bagian yang dimiliki bersama oleh dua solid 3D atau lebih, atau dua region atau lebih di satu bidang, dan menghapus sisanya: kotak dan bola yang bertumpang tindih dengannya menyisakan bola dengan sisi-sisi datar. Perintah ini meminta objek sampai Enter, seperti <Command id="UNION" />, dan melewati apa pun yang bukan solid atau region. Seperti di AutoCAD 2027, set yang dipilih sebelumnya dilepas dan diminta lagi. Solid dan region dihitung terpisah, region-nya per bidang.

Objek yang dipilih pertama menjadi hasilnya, dengan layer dan warnanya, dan yang lain dihapus; dengan window, crossing atau ALL, hasilnya adalah yang paling baru di antaranya. Hasilnya adalah solid komposit, bukan lagi kotak atau bola, tanpa riwayat. Jika objek-objek itu tidak memiliki bagian bersama, perintah ini menampilkan <Message id="nullSolid" /> atau <Message id="nullRegion" /> dan menghapus semuanya, seperti AutoCAD. Seluruh perintah adalah satu langkah undo. 3D di MellowCAD masih parsial: solid sudah ada, permukaan dan mesh belum.

## Missing

Permukaan, yang tidak ada di sini. Pertemuan yang belum bisa dihitung MellowCAD, sementara AutoCAD menggabungkan solid-solidnya: dua sisi lengkung yang menyatu lalu berpisah lagi, kecuali keduanya adalah sisi spline yang di-extrude atau diputar mengelilingi satu sumbu yang sama. Pertemuan itu ditolak dengan pesan bahwa satu operasi boolean gagal, dan solid-solidnya dibiarkan seperti semula; begitu pula serpihan yang sangat tipis antara potongan dan tepi. Tabung yang terletak di sepanjang sisi kotak menyatu menjadi volume yang benar, tetapi dengan satu tepi dan satu sisi lebih sedikit daripada hasil AutoCAD. Riwayat solid tidak disimpan (SOLIDHIST, SHOWHISTORY), dan objek mana yang dipertahankan oleh Fence atau Previous belum diverifikasi.

## Questions

### Apa singkatan perintah INTERSECT di AutoCAD?

`IN`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_INTERSECT` di AutoCAD bahasa apa pun.

### Apa perbedaan UNION, SUBTRACT dan INTERSECT?

Ketiganya membuat satu objek dari solid 3D, atau dari region di satu bidang. <Command id="UNION" /> mempertahankan semua yang ditutupi salah satunya, <Command id="SUBTRACT" /> mempertahankan set pertama dikurangi set kedua, dan INTERSECT hanya mempertahankan bagian yang dimiliki bersama oleh semuanya. Masing-masing adalah satu langkah undo, dan masing-masing menghapus objek yang dipakainya.

### Cara intersect garis di AutoCAD?

Bukan dengan INTERSECT, yang bekerja pada solid dan region dan melewati garis. Untuk menemukan titik potong dua garis, snap ke titik itu dengan snap objek Perpotongan; untuk mempertemukannya, gunakan <Command id="FILLET" /> dengan jari-jari 0, <Command id="TRIM" /> atau <Command id="EXTEND" />.

### Kenapa INTERSECT menghapus objek saya?

Karena objek-objek itu tidak memiliki bagian bersama: tanpa bagian bersama, perintah ini menampilkan <Message id="nullSolid" />, atau <Message id="nullRegion" /> untuk region, lalu menghapusnya, seperti AutoCAD. <Command id="U" /> mengembalikannya. Satu solid dan satu region, atau dua region di bidang yang berbeda, sama sekali tidak di-intersect: perintah ini menampilkan <Message id="booleanNeedsTwo" /> dan tidak mengubah apa pun.
