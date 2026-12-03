---
title: "Perintah REGION di AutoCAD"
metaTitle: "Perintah REGION di AutoCAD (REG): fungsi, loop"
description: "Perintah REGION (REG) mengubah bentuk tertutup menjadi region: loop yang ditemukannya, kenapa region tidak terbentuk, dan kegunaannya. Coba gratis di browser."
figure: "Empat garis yang tertutup ujung ke ujung dan sebuah lingkaran di dalamnya: REGION, dengan jendela di sekeliling keduanya, membuat dua region dan menghapus objeknya."
sourceHash: "69a5423c3d5c"
---

Perintah REGION mengubah bentuk tertutup menjadi region: bidang datar tanpa ketebalan, masing-masing dibatasi oleh loop-nya. Pilih objeknya dan tekan Enter; setiap loop yang dibentuknya menjadi region. Objek tertutup adalah satu loop tersendiri: lingkaran, elips, polyline atau spline tertutup. Objek terbuka — garis, busur, busur elips, polyline dan spline terbuka — dirangkai ujung ke ujung, tidak pernah di titik perpotongannya, dan rangkaian yang tidak tertutup dibuang. Baris perintah lalu menghitung loop yang ditemukan, loop yang ditolak beserta alasannya, dan region yang dibuat; Enter tanpa memilih apa pun menampilkan <Message id="regionNoneFound" />.

Objek yang menjadi region dihapus, yang lainnya dipertahankan, dan region memakai layer dan properti yang aktif, bukan milik objeknya. Loop di dalam loop lain menjadi region tersendiri, bukan lubang di dalamnya: <Command id="SUBTRACT" /> mengurangkan yang satu dari yang lain. Region digambar sebagai tepi-tepinya dan di-snap pada tepi itu; palet Properti menampilkan luas dan kelilingnya, yang juga diukur oleh <Command id="AREA" />, <Command id="LIST" /> dan <Command id="MASSPROP" />. <Command id="UNION" />, <Command id="SUBTRACT" /> dan <Command id="INTERSECT" /> menggabungkan region dalam satu bidang, <Command id="EXTRUDE" />, <Command id="REVOLVE" /> dan <Command id="PRESSPULL" /> mengubahnya menjadi solid 3D, dan <Command id="EXPLODE" /> mengembalikan garis, busur dan lingkarannya. Seluruh perintah adalah satu langkah undo.

## Missing

`DELOBJ` dari AutoCAD: objek yang menjadi region selalu dihapus di sini. BOUNDARY, yang dapat membuat region dari area di sekitar sebuah titik, dan region dari batas sebuah arsiran. Mengedit region melalui grip-nya: grip tampil, tetapi menyeretnya tidak mengubah apa pun. Tepi-tepinya sebagai tepi pemotong atau tepi batas untuk <Command id="TRIM" /> dan <Command id="EXTEND" /> dalam mode Quick, dan <Command id="HATCH" /> pada region yang tepinya berupa elips atau spline. Region yang digabung dengan permukaan, yang tidak dimiliki MellowCAD, dan baris Material di palet Properti.

## Questions

### Cara menggunakan perintah REGION di AutoCAD?

Jalankan REGION (atau `REG`), pilih bentuk tertutup atau garis-garis yang menutup bentuk ujung ke ujung, lalu tekan Enter. Jendela pada sesi di sekeliling empat garis dan sebuah lingkaran membuat dua region, dan baris perintah menghitung dua loop yang diambil dan dua region yang dibuat.

### Kenapa REGION tidak bisa membuat region?

Bentuknya tidak tertutup ujung ke ujung. Garis yang bersilangan, atau yang berhenti sebelum bertemu, tidak menutup apa pun: REGION merangkai objek terbuka hanya melalui ujungnya, dan celah setipis rambut pun cukup untuk membuang rangkaian itu. Loop yang memotong dirinya sendiri, seperti dasi kupu-kupu, ditolak dan dihitung sebagai perpotongan diri (self intersections). Sambungkan ujung-ujungnya dengan <Command id="FILLET" /> berjari-jari 0, atau <Command id="TRIM" /> bagian yang berlebih, lalu coba lagi.

### Cara membuat region berlubang di AutoCAD?

Buat region dari garis luarnya dan satu dari lubangnya, lalu jalankan <Command id="SUBTRACT" />: klik garis luarnya, Enter, lubangnya, Enter. Hasilnya satu region, dan <Command id="EXTRUDE" /> mengubahnya menjadi solid dengan lubang yang tembus.

### Cara mengetahui luas region di AutoCAD?

Pilih region itu dan baca Luas di palet Properti, atau jalankan <Command id="AREA" />, pilih <Keyword command="AREA" id="Object" /> dan klik region itu. <Command id="MASSPROP" /> menambahkan keliling, titik berat dan momen inersianya.
