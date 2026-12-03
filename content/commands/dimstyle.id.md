---
title: "Perintah DIMSTYLE di AutoCAD"
metaTitle: "Perintah DIMSTYLE (D) di AutoCAD: gaya dimensi"
description: "Cara kerja DIMSTYLE (D): gaya dimensi dari ISO-25, Baru, Jadikan aktif, serta pengaturan tinggi teks, anak panah, skala, dan satuan. Coba gratis di browser."
figure: "Dimensi yang digambar dengan ISO-25, gaya aktif: anak panah, teks di atas garis, dan koma sebagai pemisah desimal."
sourceHash: "b7333ee9b6b4"
---

DIMSTYLE mengelola gaya dimensi gambar: kumpulan pengaturan bernama, seperti ukuran anak panah, tinggi teks, skala keseluruhan, satuan, dan lainnya, yang diambil setiap dimensi dari gayanya. Gambar baru dimulai dengan ISO-25 sebagai gaya aktif, gaya metrik yang juga menjadi awal AutoCAD. DIMSTYLE membuka Pengelola gaya dimensi, seperti di AutoCAD; jika diketik dengan apostrof di tengah perintah lain, `'DIMSTYLE`, pengelola terbuka tanpa mengakhiri perintah itu.

Pengelola menyebutkan gaya aktif dan mencantumkan gaya-gaya, semuanya atau hanya yang dipakai. Jadikan aktif menjadikan gaya yang dipilih sebagai gaya aktif. Baru... meminta nama, `Copy of` gaya awalnya, lalu membuka pengaturan gaya baru itu; gaya tersebut menjadi aktif setelah pengelola ditutup. Ubah... membuka pengaturan gaya yang dipilih pada tab-tab pengelola: Garis (jarak bersusun, perpanjangan melewati garis ukur, jarak dari titik asal), Simbol dan panah (ukuran anak panah, tanda pusat), Teks (tinggi teks, jarak dari garis ukur), Penyesuaian (skala keseluruhan, dan apakah garis ukur digambar di antara garis bantu), dan Satuan utama (presisi, pemisah desimal, nol di belakang, presisi sudut). OK menerapkannya, dan setiap dimensi dengan gaya itu langsung digambar ulang. Klik kanan pada sebuah gaya untuk mengganti nama atau menghapusnya; nama yang sudah dipakai ditolak, dan ISO-25, gaya aktif, serta gaya yang sedang dipakai tidak dapat dihapus. Semua yang dilakukan di pengelola adalah satu langkah yang dibatalkan oleh U.

## Missing

Pratinjau pengelola, Description, Override, dan Compare, tidak ada sub-gaya untuk satu jenis dimensi, tidak ada Alternate Units atau Tolerances, dan hanya pengaturan yang disebutkan di atas. Variabel dimensi yang diketik di baris perintah, seperti DIMSCALE, tidak membuat override pada gaya aktif. Gambar baru hanya memiliki ISO-25, tanpa gaya Standard dan Annotative yang juga ada pada gambar metrik baru di AutoCAD.

## Questions

### Apa singkatan perintah DIMSTYLE di AutoCAD?

`D`, lalu Enter atau Space; juga `DST`, `DIMSTY`, dan `DDIM`, serta `_DIMSTYLE` di AutoCAD bahasa apa pun. <Command id="-DIMSTYLE" /> bekerja di baris perintah: perintah ini menyimpan pengaturan aktif sebagai gaya baru, atau menjadikan sebuah gaya aktif menurut namanya.

### Cara mengubah ukuran teks dimensi di AutoCAD?

Pilih gayanya di pengelola, tekan Ubah..., lalu ubah Tinggi teks di tab Teks, atau Gunakan skala keseluruhan di tab Penyesuaian, yang mengalikan setiap ukuran gaya itu, anak panah dan jarak bersama teksnya. Setiap dimensi dengan gaya itu langsung digambar ulang. Untuk mengubah sebagian dimensi saja, beri dimensi itu gaya sendiri.

### Cara menerapkan gaya dimensi pada dimensi yang sudah ada?

Pilih dimensinya lalu pilih gaya di baris Gaya dimensi pada palet Properti, atau klik kanan dimensinya dan pilih gaya di bawah Gaya dimensi: keduanya satu langkah undo. Dimensi baru memakai gaya aktif, yang diubah dengan Jadikan aktif di pengelola. Daftar Gaya dimensi di ribbon (Anotasi › Dimensi, dan panel geser Beranda › Anotasi) melakukan hal yang sama: jika ada dimensi yang dipilih, gayanya diganti; jika tidak ada yang dipilih, gaya itu dijadikan aktif.

### Cara mengubah pemisah desimal dimensi?

ISO-25 menulis koma, seperti `82,5`. Di tab Satuan utama, atur Pemisah desimal menjadi titik atau spasi; Presisi dan Sembunyikan nol di belakang juga ada di sana. Baris perintah tetap melaporkan hasil ukur dengan titik, seperti di AutoCAD.

### Cara membuat gaya dimensi baru?

Tekan Baru..., beri nama dan pilih gaya awalnya, lalu Lanjutkan: pengaturannya terbuka, dan OK membuatnya. Gaya itu menjadi aktif setelah pengelola ditutup, dan setiap dimensi yang digambar sejak itu memakainya.
