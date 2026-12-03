---
title: "Perintah PEDIT di AutoCAD"
metaTitle: "Perintah PEDIT di AutoCAD (PE): edit polyline"
description: "Cara kerja PEDIT (PE) di AutoCAD, prompt demi prompt: ubah garis menjadi polyline, Join, Width, Fit dan Spline, Edit vertex, Multiple. Coba gratis di browser."
figure: "Tiga garis yang bertemu ujung ke ujung: PEDIT mengubah yang pertama menjadi polyline, menyambungkan dua lainnya ke situ dan memberinya lebar 2."
sourceHash: "6c9660c15d8a"
---

PEDIT mengedit polyline. Klik satu polyline pada `Select polyline or [Multiple]:`, atau pilih sebelum perintah; klik ganda pada polyline juga menjalankan PEDIT padanya. Jika yang diklik adalah garis, busur atau spline, perintah ini menampilkan <Message id="objectNotPolyline" /> dan bertanya apakah objek itu diubah menjadi polyline, Yes secara default: polyline baru menggantikan tempatnya dan mengambil propertinya. Lalu perintah ini menanyakan opsi berulang kali, masing-masing langsung diterapkan, sampai Enter mengakhirinya. Polyline 3D mendapat daftar yang lebih pendek, tanpa lebar, tanpa curve fit dan tanpa linetype generation, dan opsi spline-nya adalah <Keyword id="Spline curve" />. Esc mempertahankan apa yang sudah dilakukan; seluruh pengeditan adalah satu langkah yang dibatalkan oleh <Command id="U" />.

## Options

### Multiple

Mengedit beberapa polyline sekaligus: pilih polyline-nya, tentukan apakah garis, busur dan spline di antaranya diubah, lalu setiap opsi diterapkan ke semuanya. Join-nya menanyakan jarak fuzz dan <Keyword id="Jointype" />: <Keyword id="Extend" /> memotong atau memperpanjang segmen ujung hingga bertemu, <Keyword id="Add" /> menjembatani celah dengan segmen baru, <Keyword id="Both" /> memperpanjang jika bisa dan menambah jika tidak bisa.

### Close

Menutup polyline dengan segmen dari verteks terakhir ke verteks pertamanya, berupa busur jika segmen terakhir adalah busur. Pada polyline tertutup opsinya adalah <Keyword id="Open" />, yang menghapus segmen itu.

### Join

Menambahkan garis, busur dan polyline terbuka yang bertemu dengan ujung-ujung polyline, ujung ke ujung, dan menyebutkan berapa segmen yang ditambahkan. Polyline tertutup tidak dapat disambung: <Message id="cannotJoinClosedPolyline" />.

### Width

Satu lebar untuk setiap segmen, diketik atau diukur dengan dua titik; 0 menghilangkan lebarnya.

### Edit vertex

Menaruh tanda X di verteks pertama dan menanyakan apa yang dilakukan di sana: <Keyword id="Next" /> dan <Keyword id="Previous" /> memindahkan X, <Keyword id="Move" /> memindahkan verteks, <Keyword id="Insert" /> menambahkan verteks setelahnya, <Keyword id="Break" /> dan <Keyword id="Straighten" /> mengingat verteks itu, Anda memindahkan X ke verteks lain, dan <Keyword id="Go" /> memutus polyline di antara keduanya atau membuat satu segmen lurus dari bagian di antaranya, <Keyword id="Width" /> mengatur lebar awal dan akhir segmen berikutnya, <Keyword id="Tangent" /> memberi verteks arah untuk Fit nanti, dan <Keyword id="eXit" /> kembali.

### Fit

Menggambar kurva halus dari busur-busur melalui setiap verteks, bersinggungan di tempat busur-busur bertemu, seperti curve fit AutoCAD menyusunnya. Verteksnya tetap, dan mengeditnya membentuk ulang kurva.

### Spline

Mencocokkan B-spline ke polyline, dibingkai oleh verteksnya alih-alih melewatinya: kuadratik atau kubik, dengan SPLINETYPE, dan sehalus SPLINESEGS. Untuk polyline 3D opsinya adalah <Keyword id="Spline curve" />. Object pada SPLINE mengubah polyline seperti itu menjadi spline sejati.

### Decurve

Menghilangkan kurva Fit atau Spline: kembali menjadi segmen lurus di antara verteks.

### Ltype gen

<Keyword id="ON" /> meletakkan jenis garis dalam satu pola di sepanjang seluruh polyline, jadi polyline putus-putus dengan segmen pendek tetap menampilkan gores; <Keyword id="OFF" />, default-nya, memulai pola lagi di setiap verteks.

### Reverse

Membalik arah polyline: verteksnya berurutan terbalik, busur dan lebarnya ikut.

### Undo

Membatalkan opsi terakhir dalam proses ini, dan terus bertanya.

## Missing

PEDITACCEPT: mengklik garis, busur atau spline selalu bertanya dulu sebelum mengubahnya. PLINECONVERTMODE: spline menjadi polyline dari segmen lurus, jauh lebih banyak daripada yang dibuat AutoCAD, tidak pernah busur. Polyline yang di-fit tampil di palet Properti sebagai polyline biasa, tanpa judul 2D Polyline dan baris Fit/Smooth seperti di AutoCAD. Multiple dengan hanya polyline 3D dalam set menanyakan prompt 3D, sedangkan AutoCAD menanyakan prompt 2D. <Keyword id="Multiple" /> tidak mengedit polygon mesh.

## Questions

### Apa singkatan perintah PEDIT di AutoCAD?

`PE`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_PEDIT` di AutoCAD bahasa apa pun. Klik ganda pada polyline juga menjalankannya.

### Cara menyambung garis menjadi polyline dengan PEDIT?

Jalankan PEDIT, klik salah satu garis dan tekan Enter untuk mengubahnya menjadi polyline, lalu pilih <Keyword id="Join" /> dan pilih garis-garis lainnya: yang bertemu ujung ke ujung menjadi satu polyline. <Command id="JOIN" /> melakukan hal yang sama dalam satu langkah.

### Kenapa PEDIT tidak bisa dipakai pada objek saya?

PEDIT mengedit polyline, dan menawarkan untuk mengubah garis, busur dan spline; objek lain, seperti teks, lingkaran atau blok, ditolak dan diminta lagi. Objek di layer terkunci menampilkan <Message id="objectOnLockedLayer" />. Join hanya menambahkan objek yang ujungnya bertemu tepat dengan ujung polyline: untuk celah, gunakan <Keyword id="Multiple" /> dan jarak fuzz.

### Cara mengubah lebar polyline di AutoCAD?

Pilih <Keyword id="Width" /> dan ketik lebarnya: setiap segmen mengambilnya. Untuk satu segmen, gunakan <Keyword id="Edit vertex" />, pindahkan X ke verteks tempat segmen itu dimulai dan pilih <Keyword id="Width" />.

### Cara membuat polyline melengkung?

<Keyword id="Fit" /> melewatkan busur melalui setiap verteks; <Keyword id="Spline" /> membuat kurva yang lebih halus yang dibingkai oleh verteksnya. <Keyword id="Decurve" /> meluruskannya kembali.
