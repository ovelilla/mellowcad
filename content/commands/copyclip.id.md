---
title: "Perintah COPYCLIP di AutoCAD"
metaTitle: "Cara copy paste di AutoCAD: COPYCLIP (Ctrl+C)"
description: "Cara kerja perintah COPYCLIP (Ctrl+C) bersama CUTCLIP, COPYBASE, dan PASTECLIP: salin objek ke clipboard dan tempel di satu titik. Coba gratis di browser."
figure: "COPYCLIP pada lubang sebuah pelat, lalu PASTECLIP di 65,20: salinannya diletakkan dengan sudut kiri bawahnya di titik itu, menjadi lubang kedua."
sourceHash: "f84c995e7c2b"
---

COPYCLIP menyalin objek yang Anda pilih ke clipboard, bersama layer, gaya, dan blok yang dipakainya; gambar tidak berubah, dan objek yang dipilih sebelum perintah tetap terpilih. Ctrl+C menjalankannya dan membatalkan perintah yang sedang berjalan. <Command id="PASTECLIP" />, Ctrl+V, lalu meminta titik sisip: objek mengikuti kursor dan diletakkan dengan sudut kiri bawah batas luarnya di titik itu, dalam UCS aktif, semuanya dalam satu langkah yang dibatalkan oleh <Command id="U" />. Tempelkan ke gambar yang sama atau ke gambar lain: clipboard-nya milik sistem, sehingga gambar di tab lain dapat membacanya, jika browser mengizinkan halaman membaca clipboard. Jika layer, gaya, atau blok yang ditempel bernama sama dengan yang sudah ada di gambar, yang dipakai adalah milik gambar itu sendiri.

<Command id="CUTCLIP" />, Ctrl+X, menyalin objek lalu menghapusnya, seperti ERASE. <Command id="COPYBASE" />, Ctrl+Shift+C, meminta titik dasar lebih dulu, lalu PASTECLIP meletakkan objek menurut titik itu, bukan menurut sudutnya, sehingga objek mendarat tepat di tempat yang Anda maksud. Ctrl+A memilih semua objek dalam gambar.

## Missing

PASTEBLOCK dan CUTBASE, sehingga Ctrl+Shift+V dan Ctrl+Shift+X dibiarkan untuk browser, begitu juga Ctrl+Shift+A. PASTEORIG, PASTESPEC, menyeret objek antarjendela, dan teks dari program lain yang ditempel sebagai teks multibaris. Opsi INSERT tersembunyi milik PASTECLIP di titik sisipnya, sehingga hasil tempel tidak dapat diskalakan, diputar, atau dipecah saat diletakkan.

## Questions

### Apa perbedaan COPY dan COPYCLIP di AutoCAD?

<Command id="COPY" /> meletakkan salinan di gambar yang sama, dari titik dasar ke titik kedua. COPYCLIP menaruh objek di clipboard, untuk ditempel dengan PASTECLIP ke gambar ini atau gambar lain.

### Cara copy dengan titik dasar di AutoCAD?

Tekan Ctrl+Shift+C, atau ketik `COPYBASE`, tentukan titik dasar, lalu pilih objek. Ctrl+V kemudian meletakkannya menurut titik itu.

### Cara copy objek dari satu gambar ke gambar lain?

Pilih objeknya dan tekan Ctrl+C, buka gambar lain dan tekan Ctrl+V, lalu tentukan titik sisip. Layer, gaya, dan bloknya ikut terbawa.

### Kenapa paste tidak bisa di AutoCAD?

Browser mungkin bertanya apakah halaman boleh membaca clipboard: izinkan. Jika ditolak, PASTECLIP menempelkan apa yang terakhir disalin di halaman yang sama. Jika belum ada yang disalin, tidak ada yang ditempel.
