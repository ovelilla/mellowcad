---
title: "Perintah MIRROR di AutoCAD"
metaTitle: "Cara MIRROR di AutoCAD (MI): fungsi dan opsi"
description: "Cara kerja MIRROR (MI) di AutoCAD, prompt demi prompt: pilih objek, dua titik garis cermin, lalu simpan atau hapus sumbernya. Teks tetap terbaca. Coba gratis."
figure: "Sebuah garis luar tertutup dicerminkan terhadap garis cermin vertikal, sumbernya dipertahankan."
sourceHash: "fd4b7540311a"
---

MIRROR mencerminkan objek yang Anda pilih terhadap sebuah garis: pilih objeknya, berikan titik pertama dan titik kedua garis cermin, lalu tentukan apakah objek sumber dihapus. Hasil pencerminan adalah salinan, dan dengan default-nya, No, objek aslinya tetap ada; begitulah bagian simetris digambar separuh demi separuh. Kedua titik diambil pada bidang UCS, jadi garis cermin yang digambar dengan Ortho menyala mencerminkan lurus menyeberang, horizontal atau vertikal. Seperti di AutoCAD dengan MIRRTEXT bernilai 0, default-nya, teks tetap terbaca dari kiri ke kanan dalam hasil pencerminan, dan arsiran mempertahankan sudut polanya. Prosesnya adalah satu langkah yang dibatalkan oleh Undo.

## Options

### Yes

Menghapus objek sumber, jadi hanya hasil pencerminan yang tersisa: membalik objek di tempatnya.

### No

Default: mempertahankan objek sumber di samping hasil pencerminannya.

## Missing

MIRRTEXT dan MIRRHATCH tetap 0: teks tidak pernah dicerminkan menjadi terbaca terbalik, dan pola arsiran tidak pernah dicerminkan. Teks di dalam referensi blok yang dicerminkan berbalik agar terbaca seperti teks lepas, sedangkan AutoCAD mencerminkannya bersama bloknya. Elips yang dicerminkan mempertahankan normalnya, jadi Sudut awal dan Sudut akhir-nya terbaca berbeda dari AutoCAD untuk kurva yang sama. Selama hasil pencerminan mengikuti kursor, hasil itu memakai warna setiap objek, bukan jenis garis atau tebal garisnya.

## Questions

### Apa singkatan perintah MIRROR di AutoCAD?

`MI`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_MIRROR` di AutoCAD bahasa apa pun.

### Cara mirror di AutoCAD tanpa teks terbalik?

Anda tidak perlu melakukan apa pun: seperti di AutoCAD dengan MIRRTEXT bernilai 0, teks yang dicerminkan tetap terbaca normal, ditempatkan di posisi hasil pencerminan kotaknya.

### Cara mirror dan menghapus objek aslinya?

Jawab <Keyword id="Yes" /> saat MIRROR bertanya apakah objek sumber dihapus.

### Cara mirror secara horizontal atau vertikal?

Nyalakan Ortho (F8) dan berikan dua titik garis cermin searah sumbu pencerminan: garis vertikal membalik kiri dan kanan, garis horizontal membalik atas dan bawah.
