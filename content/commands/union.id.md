---
title: "Perintah UNION di AutoCAD"
metaTitle: "Perintah UNION (UNI) di AutoCAD: cara pakai"
description: "Perintah UNION (UNI) menggabungkan solid 3D, atau region pada satu bidang, menjadi satu objek: apa yang dilewati dan kenapa perlu dua. Coba gratis."
figure: "Dua kotak yang bertumpukan, digabung menjadi satu solid oleh UNION: dilihat dari arah tenggara, garis tersembunyi dihilangkan."
sourceHash: "3e82dc0ed574"
---

Perintah UNION menggabungkan dua solid 3D atau lebih menjadi satu solid, atau dua region atau lebih yang terletak pada satu bidang menjadi satu region: bagian yang bertumpukan dihitung sekali, dan tepi di dalamnya hilang. Perintah ini meminta objek, sebanyak yang Anda mau, dan Enter menggabungkannya. Seperti di AutoCAD 2027, pilihan yang dibuat sebelumnya dibuang dan diminta lagi, dan apa pun yang bukan solid atau region dilewati. Solid dan region digabung terpisah: semua solid menjadi satu, region per bidang.

Objek yang diklik pertama menjadi hasilnya, dengan layer dan warnanya, dan yang lain dihapus; dengan window, crossing atau ALL, objek terbarulah yang menjadi hasil. Hasilnya adalah solid komposit: bukan lagi kotak atau tabung, tanpa riwayat (<Command id="LIST" /> menampilkan History = None), dan saat dipilih menampilkan satu grip, yang memindahkannya secara utuh. Solid yang tidak bersentuhan menjadi satu objek dari dua bagian. Seluruh perintah adalah satu langkah undo. 3D di MellowCAD masih parsial: solid sudah ada, permukaan dan mesh belum.

## Missing

Permukaan, yang belum ada di sini. Pertemuan yang belum dapat dihitung MellowCAD, sedangkan AutoCAD menggabungkan solidnya: dua sisi lengkung yang menyatu lalu berpisah lagi, kecuali keduanya sisi dari spline yang di-extrude, dan dua sisi seperti itu yang bersentuhan muka ke muka di sepanjang bagian yang sama. Pertemuan seperti itu ditolak, dan solidnya dibiarkan seperti semula; begitu pula irisan sangat tipis di antara potongan dan tepi. Tabung yang terletak di sepanjang sisi kotak tergabung menjadi volume yang benar, tetapi dengan satu tepi dan satu sisi lebih sedikit daripada di AutoCAD. Riwayat solid tidak disimpan (SOLIDHIST, SHOWHISTORY).

## Questions

### Apa singkatan perintah UNION di AutoCAD?

`UNI`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_UNION` di AutoCAD bahasa apa pun.

### Kenapa UNION tidak bisa?

Perintah ini memerlukan dua solid, atau dua region pada bidang yang sama: jika kurang, ia menampilkan <Message id="booleanNeedsTwo" /> dan tidak mengubah apa pun. Garis, busur dan polyline bukan region, meskipun tertutup: jadikan region terlebih dahulu dengan <Command id="REGION" />. Objek yang dipilih sebelum UNION dibuang, seperti di AutoCAD 2027: pilihlah pada prompt-nya. Jika muncul pesan bahwa satu operasi boolean gagal, solid-solid itu bertemu dengan cara yang belum dapat dihitung MellowCAD, dan dibiarkan seperti semula.

### Cara membatalkan UNION?

<Command id="U" />, atau Ctrl+Z, tepat sesudahnya: seluruh perintah dibatalkan dalam satu langkah, objek kembali seperti semula. Setelah itu tidak ada yang bisa dipisahkan, karena solid gabungan tidak menyimpan catatan bagian-bagiannya. Operasi kebalikannya adalah <Command id="SUBTRACT" />, yang mengurangkan solid alih-alih menambahkannya.

### Cara menggabungkan region dengan UNION?

Jadikan setiap bentuk tertutup sebagai region dengan <Command id="REGION" />, lalu gabungkan dengan UNION: region pada setiap bidang menjadi satu region, sisi-sisi yang berimpit menyatu. Bentuk yang tertutup mengelilingi celah meninggalkan lubang, dan region yang terpisah menjadi satu region dari bagian-bagian terpisah. Region yang sendirian pada bidangnya dibiarkan seperti semula.
