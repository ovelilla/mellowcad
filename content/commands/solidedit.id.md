---
title: "Perintah SOLIDEDIT di AutoCAD"
metaTitle: "Perintah SOLIDEDIT di AutoCAD: edit sisi solid"
description: "Perintah SOLIDEDIT di AutoCAD mengedit sisi solid 3D, prompt demi prompt: Extrude, Move, Rotate, Offset, Taper, Delete dan Copy. Coba gratis di browser."
figure: "Sisi atas sebuah kotak di-extrude 15 ke atas dengan sudut taper 15 derajat oleh SOLIDEDIT: limas terpancung di atas kotak, dilihat dari tenggara."
sourceHash: "775cdc271d4f"
---

Perintah SOLIDEDIT mengedit solid 3D melalui sisi-sisinya. Perintah ini menyebutkan apakah setiap perubahan diperiksa, lalu menanyakan apa yang akan diedit: <Keyword id="Face" />, lalu opsi sisi, lalu sisi-sisinya, lalu yang dibutuhkan opsi itu. Setiap perubahan langsung dibuat, dan opsi sisi ditanyakan lagi, sehingga satu kali jalan dapat membuat beberapa perubahan; <Keyword id="eXit" /> atau Enter keluar dari opsi sisi, lalu dari perintah. Sisi-sisi di sebelah sebuah sisi ikut menyesuaikan: pindahkan sisi atas kotak ke atas dan sisi sampingnya memanjang untuk menyambungnya.

Solid mempertahankan layer dan propertinya tetapi kehilangan riwayat pembuatannya: kotak bukan lagi kotak. Seluruh proses adalah satu langkah undo, dan <Keyword id="Undo" /> di dalamnya membatalkan perubahan satu per satu. Enter pada prompt `Command:` menjalankannya lagi dari pertanyaan pertama. Tombol sisi pada panel Edit solid menjalankan setiap opsi sisi secara langsung. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### Face

Opsi sisi. Masing-masing menanyakan sisi, sampai Enter: klik atau titik yang diketik mengambil sisi terdekat di bawahnya, atau kedua sisi dari tepi di sana, dan sisi yang sudah diambil memberikan sisi di belakangnya. Setelah satu sisi diambil, <Keyword id="ALL" /> mengambil semua sisi solidnya; <Keyword id="Remove" /> mengeluarkan sisi dari set sebagai gantinya, dan <Keyword id="Undo" /> membatalkan klik terakhir. Klik pada tempat kosong menampilkan <Message id="noSolidsDetected" />. Hanya sisi dari satu solid.

### Extrude

Menanyakan tinggi dan sudut taper: setiap sisi tumbuh menjadi prisma, ditambahkan ke solid atau, dengan tinggi negatif, diambil darinya, dan menyempit ke atas dengan sudut positif. Enter pada tinggi memakai tinggi terakhir yang dipakai bentuk dasar atau <Command id="EXTRUDE" />.

### Move

Menanyakan titik dasar dan titik kedua: sisi datar berpindah sejauh jarak itu searah normalnya, dengan sisi-sisi di sebelahnya ikut terbawa. Enter pada titik kedua memakai titik dasar sebagai perpindahan.

### Rotate

Menanyakan sumbu, dengan dua titik atau searah <Keyword id="Xaxis" />, <Keyword id="Yaxis" /> atau <Keyword id="Zaxis" /> UCS, atau tegak lurus terhadap layar dengan <Keyword id="View" />, lalu sudut: sisi berputar terhadap sumbu itu menurut aturan tangan kanan.

### Offset

Menanyakan jarak: sisi bergerak keluar searah normalnya, atau ke dalam dengan jarak negatif, dengan sisi-sisi di sebelahnya ikut terbawa, termasuk sisi lengkung terhadap sumbunya. Offset ke dalam sejauh setengah sisi terbesar kotak yang melingkupi solid ditolak, dan perintah menyebutkan seberapa jauh offset diperbolehkan.

### Taper

Menanyakan titik dasar, satu titik di sepanjang sumbu taper dan sudut: sisi miring terhadap garis pertemuannya dengan bidang melalui titik dasar, dengan sudut positif memiringkannya ke dalam searah sumbu.

### Delete

Menghilangkan dinding lubang, sehingga lubang tertutup, atau jalur fillet atau chamfer, sehingga tepi yang digantikannya kembali.

### Copy

Membuat region dari setiap sisi datar, di tempatnya atau dipindahkan dengan dua titik, di layer aktif dan dengan properti yang aktif.

### Undo

Pada opsi sisi, membatalkan perubahan terakhir dalam proses ini; jika sudah tidak ada lagi, <Message id="commandCompletelyUndone" />.

### eXit

Keluar dari opsi sisi ke pertanyaan pertama, dan eXit pada pertanyaan itu keluar dari perintah; Enter melakukan hal yang sama.

## Missing

<Keyword id="Edge" /> dan <Keyword id="Body" />, serta <Keyword id="coLor" /> dan <Keyword id="mAterial" /> sisi, yang ditawarkan lalu ditolak, begitu pula <Keyword id="Path" /> dari Extrude, sumbu Rotate dari objek dan sudut <Keyword id="Reference" />-nya. Crossing, Fence dan CPolygon untuk memilih sisi. Memindahkan, memutar, memiringkan atau menyalin sisi lengkung, meng-offset sisi lengkung di antara sisi-sisi sebelah yang lain, menghapus sisi yang bukan dinding lubang atau jalur, dan perubahan yang mengubah bentuk solid sedemikian rupa sehingga satu sisi menghabiskan sisi lain. Perubahan di samping sisi yang di-extrude dengan taper. Offset yang terlalu jauh keluar untuk dibuat, yang diabaikan AutoCAD tanpa pesan dan dibuat oleh MellowCAD. Pratinjau saat Anda memberikan jarak atau sudut.

## Questions

### Cara mengedit solid 3D di AutoCAD?

Jalankan SOLIDEDIT, pilih <Keyword id="Face" /> lalu apa yang akan dilakukan: <Keyword id="Extrude" /> atau <Keyword id="Move" /> sebuah sisi untuk membuat solid lebih tinggi, <Keyword id="Delete" /> untuk menutup lubang, <Keyword id="Taper" /> untuk memiringkan sisi samping. Klik sisi-sisinya, tekan Enter dan jawab prompt opsi itu. Untuk menekan atau menarik dengan cepat, <Command id="PRESSPULL" /> juga menyeret sebuah sisi.

### Cara extrude sisi solid 3D di AutoCAD?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Extrude" />, klik sisinya dan tekan Enter, lalu tinggi dan sudut taper: `15` dan `15` pada sesi menaikkan limas terpancung di atas sisi atas kotak.

### Cara menghilangkan lubang pada solid di AutoCAD?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Delete" />, klik dinding lubang dan tekan Enter: lubang tertutup. Cara yang sama menghilangkan fillet atau chamfer.

### Apa perbedaan SOLIDEDIT dan PRESSPULL?

<Command id="PRESSPULL" /> memindahkan satu sisi dengan seretan atau jarak, tegak lurus terhadap sisi itu sendiri. SOLIDEDIT melakukan itu dan lebih: memiringkan, memutar, meng-offset, menghapus dan menyalin sisi, beberapa sekaligus.
