---
title: "Perintah SUBTRACT di AutoCAD"
metaTitle: "Perintah SUBTRACT (SU) di AutoCAD: cara pakai"
description: "Perintah SUBTRACT (SU) mengurangkan solid atau region: yang dipertahankan, Enter, lalu yang dikurangkan, termasuk lubang dan luas. Coba gratis di browser."
figure: "Tabung yang dikurangkan dari kotak oleh SUBTRACT, menjadi lubang tembus: kotak diklik lebih dulu, lalu tabung."
sourceHash: "d8bf60586fd6"
---

Perintah SUBTRACT mengurangkan solid 3D dari solid lain, atau region dari region pada bidang yang sama: tabung yang dikurangkan dari kotak meninggalkan lubang tembus, lingkaran yang dikurangkan dari persegi menghasilkan persegi berlubang. Perintah ini bertanya dua kali. Pertama ia menampilkan <Message id="subtractFrom" /> dan meminta objek yang dipertahankan, sampai Enter; lalu <Message id="subtractWhat" /> dan meminta objek yang dikurangkan, sampai Enter lagi. Seperti di AutoCAD 2027, pilihan yang dibuat sebelumnya dibuang dan diminta lagi.

Solid dari pilihan pertama menjadi satu solid, dan setiap solid dari pilihan kedua dikurangkan darinya lalu dihapus, baik bertumpukan maupun tidak. Region diproses per bidang: region pilihan pertama pada satu bidang digabungkan, region pilihan kedua pada bidang itu dikurangkan darinya lalu dihapus, dan region pada bidang yang tidak memiliki region dari pilihan pertama dibiarkan seperti semula. Hasil berupa solid adalah solid komposit, bukan lagi kotak atau tabung, tanpa riwayat. Jika tidak ada yang tersisa, perintah menampilkan <Message id="nullSolid" /> atau <Message id="nullRegion" /> dan menghapusnya. Seluruh perintah adalah satu langkah undo. 3D di MellowCAD masih parsial: solid sudah ada, permukaan dan mesh belum.

## Missing

Permukaan, yang belum ada di sini. Pertemuan yang belum dapat dihitung MellowCAD, sedangkan AutoCAD menggabungkan solidnya: dua sisi lengkung yang menyatu lalu berpisah lagi, kecuali keduanya sisi dari spline yang di-extrude atau diputar mengelilingi satu sumbu yang sama. Pertemuan seperti itu ditolak, dan solidnya dibiarkan seperti semula; begitu pula irisan sangat tipis di antara potongan dan tepi. Previous setelah SUBTRACT menyatakan tidak ada set pilihan sebelumnya, sedangkan AutoCAD tidak menemukan satu pun objek yang dihapus. Riwayat solid tidak disimpan (SOLIDHIST, SHOWHISTORY).

## Questions

### Apa singkatan perintah SUBTRACT di AutoCAD?

`SU`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_SUBTRACT` di AutoCAD bahasa apa pun.

### Cara mengurangkan satu solid dari solid lain di AutoCAD?

Gambar solid yang akan dikurangkan di tempat ia bertumpukan dengan solid lain: tabung yang menembus kotak, untuk membuat lubang. Jalankan SUBTRACT, klik kotak dan tekan Enter, lalu klik tabung dan tekan Enter: kotak tinggal dengan lubang dan tabung hilang. Urutannya penting, karena yang Anda klik pertama adalah yang tersisa.

### Kenapa SUBTRACT tidak bisa?

Sering karena urutannya: yang dipertahankan masuk pilihan pertama, yang dikurangkan masuk pilihan kedua. Jika pilihan pertama tidak berisi solid atau region, atau pilihan kedua tidak berisi satu pun yang belum ada di pilihan pertama, perintah menampilkan <Message id="noSolidsOrRegionsSelected" /> dan berakhir; jika tidak ada objek pilihan kedua yang dapat dikurangkan dari pilihan pertama, misalnya solid dari region atau region pada bidang lain, perintah menampilkan <Message id="subtractNeedsTwo" /> dan tidak mengubah apa pun. Garis dan polyline harus dijadikan region terlebih dahulu. Jika muncul pesan bahwa satu operasi boolean gagal, solid-solid itu bertemu dengan cara yang belum dapat dihitung MellowCAD, dan dibiarkan seperti semula.

### Cara mengurangkan luas di AutoCAD?

Untuk memotong satu bentuk 2D dari bentuk lain, jadikan keduanya region dengan <Command id="REGION" /> lalu SUBTRACT bentuk dalam dari bentuk luar: persegi yang dikurangi lingkaran menjadi satu region berlubang. Untuk mengukur luas tanpa mengubah gambar, <Command id="AREA" /> mengurangkan ruang dari total berjalannya dengan <Keyword command="AREA" id="Subtract" />.

### Apakah bisa SUBTRACT tanpa menghapus objeknya?

SUBTRACT menghapus apa yang dikurangkan, seperti di AutoCAD. Untuk mempertahankannya, salin dulu di tempat yang sama: <Command id="COPY" />, objeknya dan Enter, titik dasar 0,0, lalu Enter lagi untuk menyalinnya sejauh 0,0, tepat di atas dirinya sendiri. SUBTRACT lalu memakai salah satu dari keduanya.
