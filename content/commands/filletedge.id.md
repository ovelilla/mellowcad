---
title: "Perintah FILLETEDGE di AutoCAD"
metaTitle: "FILLETEDGE di AutoCAD: fillet tepi solid 3D"
description: "Cara perintah FILLETEDGE membulatkan tepi solid 3D, prompt demi prompt: tepi, Chain, Loop, Radius, dan grip panah. Coba gratis di browser."
figure: "Sebuah kotak dilihat dari arah tenggara: FILLETEDGE dengan jari-jari 8 membulatkan dua tepi tegaknya di sebelah kanan."
sourceHash: "339454c64b04"
---

FILLETEDGE (fillet tepi) membulatkan tepi solid 3D. Perintah ini menyebutkan jari-jari aktif, lalu meminta tepi, sampai Enter: klik mengambil tepi di bawah kursor, yang menyala saat kursor melewatinya, dan titik yang diketik mengambil tepi yang digambar melaluinya. Saat tepi diambil, solid digambar seperti hasil akhirnya, dengan fillet di tempatnya. Enter menghitung tepi dan meminta Anda menekan Enter lagi untuk menerima, atau mengubah jari-jari; Enter itu membuat fillet. Hanya tepi dari satu solid: tepi solid lain memunculkan <Message id="filletMultipleBodies" />, tepi yang diambil dua kali <Message id="edgeAlreadyPicked" />.

Tepi lurus di antara dua sisi datar menjadi seperempat tabung, begitu pula tepi yang memanjang di sepanjang sisi lengkung, seperti bibir alur; tepi bulat sebuah lubang, bibir, leher pada bola, atau bahu poros menjadi sepotong torus; dan tepi lainnya, seperti tempat tonjolan bertemu tabung atau batang miring terletak di atas kotak, menjadi pita yang ditinggalkan bola yang menggelinding di sepanjangnya. Fillet yang bertemu di sudut digabungkan, tiga di antaranya dengan sepotong bola; fillet yang berakhir pada sisi lengkung, seperti fillet sebelumnya dengan jari-jari lain atau takik yang memotong bibir, berhenti di tempat keduanya berpotongan, dan fillet yang lebih lebar dari sisi di sebelahnya bergulir melewati tepi seberang sisi itu, juga di sepanjang busur, dan dipotong oleh sisi-sisi di baliknya di tempat sisi-sisi itu naik ke arahnya, seperti di AutoCAD. Jari-jari disimpan dalam gambar dan ditawarkan lagi lain kali. Solid mempertahankan layer dan propertinya tetapi kehilangan riwayat pembentukannya: kotak tidak lagi menjadi kotak. Seluruh perintah adalah satu langkah undo. Fitur 3D MellowCAD hanya mencakup solid, dan masih parsial.

## Options

### Chain

Mengambil tepi yang Anda pilih dan setiap tepi yang bersinggungan dengannya, satu demi satu: delapan tepi di sekeliling bagian atas balok yang tepi tegaknya sudah dibulatkan. Jika tidak ada yang bersinggungan, perintah memunculkan <Message id="noTangentChainEdges" /> dan mengambil tepi yang dipilih saja. <Keyword id="Edge" /> kembali ke tepi tunggal.

### Loop

Mengambil setiap tepi di sekeliling sebuah sisi: pilih satu tepi, lalu <Keyword id="Accept" /> loop yang ditampilkan, atau <Keyword id="Next" /> untuk loop sisi lain yang memiliki tepi itu.

### Radius

Meminta jari-jari, diketik atau sebagai jarak antara dua titik; 0 atau kurang memunculkan <Message id="radiusTooSmall" />. <Keyword id="Expression" /> menerimanya sebagai rumus. Pada prompt penerimaan, opsi ini mengubah jari-jari fillet yang ditampilkan. Grip panah di tengah fillet pertama mengaturnya dengan diseret: klik grip, gerakkan, klik; <Keyword id="eXit" /> atau Esc membiarkannya seperti semula.

## Missing

Fillet yang lebih lebar dari sisi yang tepi seberangnya menjauh miring dari tepi itu, yang oleh AutoCAD digulirkan di sepanjang tepi seberang tersebut: di sini gagal dengan kesalahan pemodelan. Begitu pula fillet yang akan dipotong oleh sisi lengkung di baliknya, dan fillet yang berakhir di tempat dua chamfer atau fillet sebelumnya bertemu. Beberapa sudut tempat fillet bertemu pada tepi dengan kemiringan berbeda. Grip panah pada tepi selain yang pertama, dan garis dari grip itu ke kursor. <Command id="FILLET" /> yang memilih tepi solid, yang juga dimungkinkan AutoCAD. Fillet yang digambar sebagai mesh saat Anda memilih, dan permukaan. Fillet di sepanjang tepi tempat bidang miring memotong kerucut dapat menghasilkan volume yang salah, bergantung pada letak solid.

## Questions

### Cara fillet tepi solid 3D di AutoCAD?

Jalankan FILLETEDGE, pilih <Keyword id="Radius" /> dan ketik nilainya, pilih tepi-tepinya, lalu tekan Enter dua kali: sekali untuk mengakhiri pemilihan, sekali untuk menerima. Nilai `8` pada sesi ini membulatkan dua tepi sebuah kotak.

### Cara fillet semua tepi sebuah sisi?

Pilih <Keyword id="Loop" /> dan pilih satu tepi sisi itu, lalu <Keyword id="Accept" />, atau <Keyword id="Next" /> jika loop yang ditampilkan milik sisi lain. Untuk tepi-tepi yang sudah menyambung satu sama lain, seperti bagian atas balok yang sudah dibulatkan, <Keyword id="Chain" /> mengambil semuanya.

### Kenapa FILLET tidak bisa untuk solid 3D?

<Command id="FILLET" /> di AutoCAD juga membulatkan tepi solid, tetapi FILLET di MellowCAD belum: gunakan FILLETEDGE, dan <Command id="CHAMFEREDGE" /> untuk tepi miring.

### Cara mengubah jari-jari fillet?

Pilih <Keyword id="Radius" /> sebelum memilih tepi atau pada prompt penerimaan, atau seret grip panah di tengah fillet pertama. Jari-jari terakhir ditawarkan lagi lain kali.
