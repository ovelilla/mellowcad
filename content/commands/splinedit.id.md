---
title: "Perintah SPLINEDIT di AutoCAD"
metaTitle: "Perintah SPLINEDIT (SPE) di AutoCAD: edit spline"
description: "Perintah SPLINEDIT (SPE) digunakan untuk mengedit spline: Close, Join, Fit data, Edit vertex, ubah ke Polyline dan Reverse. Coba gratis di browser."
figure: "Spline melalui lima titik fit, ditutup oleh SPLINEDIT: satu lingkaran halus yang melewati semuanya."
sourceHash: "bedcaab2fac3"
---

Perintah SPLINEDIT mengedit spline. Klik satu spline pada `Select spline:`, atau pilih sebelum perintah; klik ganda pada spline juga menjalankan SPLINEDIT padanya. Objek lain menampilkan <Message id="objectNotSpline" /> dan meminta lagi; polyline yang di-fit oleh opsi Spline dari PEDIT diubah menjadi spline dengan kurva yang sama, tanpa pesan. Lalu perintah ini meminta opsi berulang kali, masing-masing diterapkan seketika, sampai <Keyword id="eXit" /> atau Enter. Spline menampilkan grip titik fit-nya, dan selama Anda mengedit verteksnya, verteks kontrol dan bingkainya. Seluruh pengeditan adalah satu langkah yang dibatalkan oleh <Command id="U" />. `'ZOOM` yang diketik berfungsi di setiap prompt-nya.

## Options

### Close

Menutup spline dengan halus: spline fit melalui titik fit-nya, spline CV pada verteksnya. Pada spline tertutup opsinya menjadi <Keyword id="Open" />, dan Join tidak ditawarkan.

### Join

Menyambungkan kurva terbuka yang bertemu dengan ujung-ujungnya, menurut aturan JOIN untuk spline, dan menyebutkan berapa yang disambungkan.

### Fit data

Mengedit titik-titik yang dilewati spline. Spline CV, yang tidak memilikinya, terlebih dahulu diberi titik fit pada kurvanya. Opsinya: <Keyword id="Add" /> memilih satu titik fit dan menambahkan titik baru sesudahnya, berulang kali (pada titik pertama spline terbuka, <Keyword id="After" /> atau <Keyword id="Before" />); <Keyword id="Delete" /> menghapus titik fit, sampai tersisa dua, tiga pada spline tertutup (<Message id="cannotDeleteBeyond" />); <Keyword id="Move" /> menelusuri titik fit dengan <Keyword id="Next" /> dan <Keyword id="Previous" />, atau <Keyword id="Select point" />, dan memindahkan titik yang aktif ke titik yang Anda berikan; <Keyword id="Purge" /> membuang data fit, sehingga tersisa spline CV; <Keyword id="Tangents" /> menetapkan arah awal dan akhir, atau <Keyword id="System default" />; <Keyword id="Close" /> dan <Keyword id="eXit" /> seperti pada prompt pertama. Klik yang bukan pada titik fit menampilkan <Message id="notAFitPoint" />.

### Edit vertex

Mengedit verteks kontrol; spline fit kehilangan data fit-nya pada pengeditan pertama. <Keyword id="Add" /> meletakkan verteks pada titik yang Anda klik di spline; <Keyword id="Delete" /> menghapus satu verteks, sampai tersisa dua, tiga pada spline tertutup; <Keyword id="Elevate order" /> menaikkan orde, sampai 26, tidak pernah menurunkannya; <Keyword id="Move" /> memindahkan verteks, menelusurinya seperti Move pada Fit data; <Keyword id="Weight" /> menetapkan bobot verteks, setelah <Message id="splineMadeRational" />, sehingga kurva tertarik lebih dekat atau lebih jauh darinya. Klik yang bukan pada verteks menampilkan <Message id="notAControlVertex" />.

### convert to Polyline

Meminta presisi dari 0 sampai 99, default 10, dan mengganti spline dengan polyline dari segmen-segmen lurus, makin banyak makin tinggi presisinya; polyline 3D jika spline tidak terletak datar, sejajar bidang XY. Opsi ini mengakhiri perintah. Presisi dipertahankan selama sesi, dan konversi PEDIT juga memakainya.

### Reverse

Membalik spline, titik pertamanya menjadi yang terakhir: <Message id="splineReversed" />.

### Undo

Membatalkan opsi terakhir, seluruh Fit data atau Edit vertex sekaligus. Jika tidak ada lagi: <Message id="commandCompletelyUndone" />.

### eXit

Mengakhiri perintah, seperti Enter.

## Missing

Kink, yang membuat sudut tajam pada titik fit atau verteks; toLerance, yang menyesuaikan ulang spline dalam suatu toleransi; Tangents pada spline tertutup. convert to Polyline membuat verteks jauh lebih banyak dari spline fit daripada AutoCAD, tidak pernah busur, dan selalu mengganti spline. Group pada `Select spline:`. Tanda `+` yang digambar AutoCAD pada titik aktif saat Anda menelusuri titik-titiknya.

## Questions

### Apa singkatan perintah SPLINEDIT di AutoCAD?

`SPE`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_SPLINEDIT` di AutoCAD bahasa apa pun. Klik ganda pada spline juga menjalankannya.

### Cara mengubah spline menjadi polyline di AutoCAD?

Jalankan SPLINEDIT, klik spline-nya dan pilih <Keyword id="convert to Polyline" />; presisi 10 menghasilkan polyline yang halus. <Command id="PEDIT" /> pada spline juga menawarkan untuk mengubahnya.

### Cara menambah atau memindahkan titik pada spline?

Pilih <Keyword id="Fit data" /> untuk mengedit titik-titik yang dilewatinya, lalu <Keyword id="Add" /> atau <Keyword id="Move" />. Pilih <Keyword id="Edit vertex" /> untuk mengedit verteks kontrol yang membingkainya.

### Cara menutup spline di AutoCAD?

Pilih <Keyword id="Close" />: spline tertutup dengan halus, tanpa sudut di tempat ia bertemu dirinya sendiri. <Keyword id="Open" /> membukanya lagi.

### Cara menyambung dua spline?

Pilih <Keyword id="Join" /> dan pilih spline yang ujungnya bertemu dengan ujung spline ini, atau gunakan <Command id="JOIN" />.
