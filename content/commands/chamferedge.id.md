---
title: "Perintah CHAMFEREDGE di AutoCAD"
metaTitle: "Chamfer tepi solid 3D di AutoCAD: CHAMFEREDGE"
description: "Cara CHAMFEREDGE di AutoCAD memangkas tepi solid 3D, prompt demi prompt: tepi-tepi satu sisi, Loop, Distance1 dan Distance2. Coba gratis di browser."
figure: "Sebuah kotak dilihat dari tenggara: CHAMFEREDGE dengan kedua jarak 6 memangkas dua tepi atas di sudut depannya, yang bertemu dalam satu garis."
sourceHash: "9663e7fa4d2d"
---

CHAMFEREDGE memangkas tepi-tepi solid 3D dengan potongan miring. Perintah ini menyebutkan dua jarak yang aktif, lalu meminta sebuah tepi dan, setelah yang pertama, tepi-tepi lain pada sisi yang sama, sampai Enter: klik mengambil tepi di bawah kursor, titik yang diketik mengambil tepi yang melaluinya. Tepi yang tidak berbagi sisi dengan tepi-tepi pertama menampilkan <Message id="edgesOneFace" />, tepi dari solid lain <Message id="chamferMultipleBodies" />. Saat tepi-tepi diambil, solid digambar seperti hasil akhirnya. Enter lalu meminta Anda menekan Enter lagi untuk menerima, atau mengubah jarak untuk chamfer ini; Enter itu yang membuatnya.

Jarak pertama berjalan sepanjang sisi yang dimiliki bersama oleh tepi-tepi itu; untuk tepi tunggal, sepanjang sisi yang diambil AutoCAD: sisi depan, untuk tepi depan atas sebuah kotak, sisi atas, untuk bibir tabung, dan, di tempat tepi itu dibuat oleh penggabungan, pengurangan, atau pemotongan, sisi solid yang digabungkan atau dipotong lebih dulu. Di samping sisi lengkung, setiap jarak diukur dalam garis lurus dari tepi. Tepi lurus di antara dua sisi datar, atau di sepanjang sisi lengkung, menjadi jalur datar; tepi bundar lubang, bibir, leher pada bola, atau bahu poros menjadi jalur kerucut; tepi lainnya, seperti tempat tonjolan bertemu tabung atau batang miring terletak di atas kotak, menjadi pita garis-garis lurus di antara kedua sisi. Chamfer yang bertemu di satu sudut digabung dalam satu garis, dan tepi ketiga sebuah sudut, yang di-chamfer saat perintah dijalankan kemudian, dipangkas oleh dua chamfer lainnya, sehingga ketiganya bertemu di satu titik. Jarak-jarak itu ditawarkan lagi lain kali. Solid mempertahankan layer dan propertinya tetapi kehilangan asal pembuatannya: kotak bukan lagi kotak. Seluruh perintah adalah satu langkah undo. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### Loop

Mengambil setiap tepi yang mengelilingi sebuah sisi: pilih satu tepi, lalu <Keyword id="Accept" /> loop yang ditampilkan, atau <Keyword id="Next" /> untuk loop sisi lain yang juga memiliki tepi itu. <Keyword id="Edge" /> kembali ke tepi tunggal.

### Distance

Meminta jarak pertama, lalu jarak kedua, masing-masing diketik atau sebagai jarak antara dua titik; 0 atau kurang menampilkan <Message id="distanceTooSmall" />. <Keyword id="Expression" /> mengambil jarak sebagai rumus. Di prompt penerimaan, opsi ini meminta jarak permukaan dasar dan jarak permukaan lainnya, hanya untuk chamfer ini.

## Missing

Chamfer di samping sisi lengkung yang berakhir di tempat dua chamfer atau fillet sebelumnya bertemu, atau chamfer ketiga sebuah sudut yang begitu lebar sehingga bertemu dua chamfer lainnya melewati garis di antara keduanya: di sini gagal dengan galat pemodelan. Tepi tunggal yang dibuat oleh ekstrusi, revolusi, atau fillet sebelumnya, dengan dua jarak berbeda, mungkin mengambil jarak pertama sepanjang sisi yang lain daripada yang diambil AutoCAD. Dua grip panah yang ditampilkan AutoCAD di prompt penerimaan, satu untuk setiap jarak. <Command id="CHAMFER" /> yang memilih tepi solid, yang juga diizinkan AutoCAD. Chamfer yang digambar sebagai mesh saat Anda memilih, dan permukaan.

## Questions

### Cara chamfer tepi solid 3D di AutoCAD?

Jalankan CHAMFEREDGE, pilih <Keyword id="Distance" /> dan berikan kedua jarak, pilih tepi-tepi satu sisi, lalu tekan Enter dua kali: sekali untuk mengakhiri pemilihan, sekali untuk menerima. `6` dan `6` pada sesi ini memangkas dua tepi atas sebuah kotak.

### Kenapa CHAMFEREDGE mengatakan tepi harus berada pada satu sisi?

Tepi-tepi dalam satu chamfer berbagi satu sisi: jarak pertama berjalan sepanjang sisi itu. Chamfer tepi-tepi sisi lain dalam jalannya perintah yang kedua.

### Kenapa CHAMFER tidak bisa dipakai pada solid 3D?

<Command id="CHAMFER" /> di AutoCAD juga memangkas tepi solid, tetapi di MellowCAD belum: gunakan CHAMFEREDGE, dan <Command id="FILLETEDGE" /> untuk membulatkan tepi.

### Cara chamfer tepi lubang?

Pilih tepi bundarnya di tempat bertemu dengan sisi datar: chamfer-nya berupa jalur kerucut yang mengelilingi lubang.
