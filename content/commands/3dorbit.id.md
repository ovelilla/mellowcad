---
title: "Perintah 3DORBIT di AutoCAD"
metaTitle: "Cara 3D orbit di AutoCAD (3DO): memutar tampilan"
description: "3D orbit di AutoCAD (3DORBIT, 3DO, ORBIT) memutar tampilan saat Anda menyeret: cara keluar, orbit dengan Shift dan roda mouse, kembali ke denah. Coba gratis."
figure: "Sebuah kotak yang mula-mula dilihat dari denah: 3DORBIT, seret ke samping dan ke bawah, lalu Enter, dan kotak itu terlihat dari atas sudut depannya."
sourceHash: "66fc1859c8fd"
---

3DORBIT memutar tampilan mengelilingi gambar saat Anda menyeret; tidak ada apa pun di dalam gambar yang berpindah atau berubah. Menyeret ke samping memutar kamera terhadap sumbu Z dunia, menyeret ke atas dan ke bawah menaikkan atau menurunkannya, mengelilingi bagian tengah gambar di bawah pusat layar, dalam proyeksi paralel. Perintah ini dimulai dengan memberi tahu cara keluar darinya: selama berjalan Anda hanya bisa melakukan orbit, dan Enter atau Escape mengakhirinya, baik sudah diseret maupun belum.

Menahan Shift dan tombol roda mouse melakukan orbit dari mana saja, bahkan di dalam perintah lain, dan tombol Orbit di bilah navigasi juga menjalankannya. Jika diketik dengan apostrof, `'3DORBIT`, perintah ini bekerja di dalam perintah lain, yang berlanjut setelahnya. Setiap seretan menjadi satu langkah untuk <Keyword command="ZOOM" id="Previous" /> dari <Command id="ZOOM" />, dan seluruh jalannya perintah adalah satu langkah batalkan, sehingga <Command id="U" /> mengembalikan tampilan. Untuk melihat solid sebagai solid, bukan sebagai rangka kawat, gunakan <Command id="VSCURRENT" />; 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Missing

Menu klik kanan, dengan proyeksi, gaya visual, dan mode navigasi lainnya. Orbit hanya mengelilingi objek yang dipilih. Perspektif. 3DFORBIT, 3DCORBIT dan navigasi 3D AutoCAD lainnya.

## Questions

### Apa singkatan perintah 3D orbit di AutoCAD?

`3DO` atau `ORBIT`, lalu Enter atau Space. Tanpa mengetik apa pun, tahan Shift dan tombol roda mouse lalu seret.

### Cara orbit dengan mouse?

Tahan Shift, tekan tombol roda mouse dan seret: ke samping untuk memutar model, ke atas dan ke bawah untuk melihatnya dari posisi lebih tinggi atau lebih rendah. Lepaskan, dan Anda kembali ke perintah yang sedang berjalan.

### Cara keluar dari 3D orbit?

Tekan Enter atau Escape. Tampilan tetap di posisi terakhir.

### Cara kembali ke tampilan denah setelah orbit?

Jalankan <Command id="PLAN" /> dan tekan Enter, atau <Command id="-VIEW" /> dan <Keyword command="VIEW" id="Top" />, atau klik bagian atas ViewCube. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> mundur satu seretan setiap kali.
