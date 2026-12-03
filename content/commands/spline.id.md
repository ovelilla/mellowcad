---
title: "Perintah SPLINE di AutoCAD"
metaTitle: "Cara SPLINE di AutoCAD (SPL): fungsi dan opsi"
description: "Perintah SPLINE (SPL) menggambar kurva halus melalui titik fit atau verteks kontrol: Fit, CV, Knots, Degree, garis singgung, Close. Coba gratis di browser."
figure: "Spline fit melalui lima titik, dan di bawahnya spline CV pada lima verteks yang diletakkan sama: yang pertama melewati titik-titiknya, yang kedua tertarik ke arahnya."
sourceHash: "1056b5067125"
---

Perintah SPLINE menggambar kurva halus dengan salah satu dari dua cara: melalui titik-titik yang Anda berikan (Fit, default), atau tertarik ke arah verteks kontrol yang Anda letakkan (CV). Perintah ini dibuka dengan menyebutkan pengaturannya, `Method=Fit   Knots=Chord`, lalu meminta titik pertama; Enter di sana ditolak, seperti di AutoCAD. Setiap titik sesudahnya melengkungkan kurva, dengan pratinjau yang mengikuti kursor, dan Enter mengakhirinya. Titik dapat diklik, di-snap atau diketik, panjang yang diketik diukur searah kursor, dan setiap titik mempertahankan Z-nya, sehingga spline dapat naik di ruang. Esc membuang kurva; seluruh spline adalah satu langkah yang dibatalkan oleh <Command id="U" />. Tombol Spline Fit dan Spline CV di ribbon menjalankan SPLINE dengan metode yang sudah dijawab.

## Options

### Method

<Keyword id="Fit" /> atau <Keyword id="CV" />. Spline fit melewati setiap titik yang Anda berikan; spline CV hanya melewati verteks pertama dan terakhirnya, dan verteks lainnya menariknya ke arah mereka, sehingga hasilnya lebih halus dan lebih jauh dari verteks itu. Metode ini, seperti knot dan derajatnya, dipertahankan selama sisa sesi.

### Knots

Cara spline fit mengatur jarak titik-titiknya di sepanjang kurva: <Keyword id="Chord" /> (default, menurut jarak di antara titik), <Keyword id="Square root" /> dari jarak itu, atau <Keyword id="Uniform" />, semuanya sama. Melalui titik yang sama, masing-masing menghasilkan kurva yang sedikit berbeda.

### Degree

Derajat spline CV, dari 1 (garis lurus di antara verteks) sampai 10; 3, default, adalah kubik. Jika verteksnya kurang dari yang dibutuhkan derajat itu, kurva memakai derajat tertinggi yang bisa.

### Object

Mengubah polyline yang sudah di-fit oleh opsi Spline dari PEDIT, 2D atau 3D, menjadi spline CV dengan kurva yang sama, dan menghapus polyline itu, dalam satu langkah. Objek lain ditolak dengan <Message id="onlySplineFittedPolylines" />.

### start Tangency

Ditawarkan setelah titik pertama: arah kurva saat meninggalkan titik itu, diklik atau diketik dari titik tersebut.

### end Tangency

Arah kurva saat tiba di titik terakhirnya, lalu spline selesai.

### Undo

Membatalkan titik terakhir, sampai titik pertama.

### Close

Mulai titik ketiga: menyambungkan ujung kembali ke awal dalam satu lingkaran halus, tanpa sudut, dan mengakhiri perintah.

## Missing

Toleransi fit: spline fit selalu melewati titik-titiknya dengan tepat, dan opsi toLerance tidak ditawarkan. Selama digambar, spline belum menjadi objek yang dapat di-snap atau dilacak, seperti di AutoCAD. Object selalu menghapus polyline (DELOBJ). Pada spline yang sudah jadi tidak ada CVSHOW atau CVHIDE dan tidak ada menu grip untuk menambah atau menghapus titik, palet Properti mengedit titik-titiknya tetapi tidak metode, derajat, knot, bobot atau penutupannya, dan snap Pusat geometris, Tegak lurus dan Titik singgung tidak menangkapnya. HATCH tidak menemukan spline sebagai batas, dan BLEND belum ada.

## Questions

### Apa singkatan perintah SPLINE di AutoCAD?

`SPL`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_SPLINE` di AutoCAD bahasa apa pun.

### Apa perbedaan Fit dan CV pada spline?

Spline fit melewati titik-titik yang Anda klik, cocok untuk kurva yang harus menyentuhnya. Spline CV dibentuk oleh verteks kontrolnya, yang hanya didekatinya, cocok untuk bentuk yang rata dan halus. Pilih dengan <Keyword id="Method" /> pada prompt pertama.

### Cara mengubah spline menjadi polyline di AutoCAD?

Jalankan <Command id="PEDIT" /> dan klik spline-nya: perintah itu menampilkan <Message id="objectNotPolyline" /> dan menawarkan untuk mengubahnya menjadi polyline, lalu meminta presisi dari 0 sampai 99, default 10. Polyline mengikuti spline dengan segmen-segmen lurus pendek, lebih banyak daripada yang dibuat AutoCAD.

### Cara mengubah polyline menjadi spline di AutoCAD?

Fit polyline dengan opsi Spline dari <Command id="PEDIT" />, lalu jalankan SPLINE dan pilih <Keyword id="Object" />: polyline menjadi spline dengan kurva yang sama.

### Apakah spline bisa di-explode di AutoCAD?

Tidak: <Command id="EXPLODE" /> menolak spline, seperti AutoCAD. Untuk memecahnya menjadi beberapa bagian, ubah dulu menjadi polyline dengan <Command id="PEDIT" />, lalu pecah polyline itu menjadi garis.
