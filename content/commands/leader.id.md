---
title: "Perintah LEADER di AutoCAD"
metaTitle: "Perintah LEADER di AutoCAD: leader dengan teks"
description: "Cara kerja LEADER (LEAD) di AutoCAD: garis dari anak panah ke teks keterangannya, kait, opsi format, dan bedanya dengan MLEADER. Coba gratis di browser."
figure: "Sebuah lubang dan keterangannya: LEADER dari tepi lingkaran, dua titik, lalu dua baris teks; segmen terakhir naik, jadi sebuah kait menyambungkannya ke teks."
sourceHash: "3e9e26bfe826"
---

LEADER menggambar garis dari anak panah ke sebuah catatan. Klik titik awal, tempat anak panah berada, lalu titik sebanyak yang Anda mau; mulai titik kedua, prompt menawarkan <Keyword id="Annotation" />, yang juga dipilih oleh Enter, <Keyword id="Format" /> dan <Keyword id="Undo" />. Enter pada dua titik pertama mengakhiri perintah tanpa menggambar apa pun. Lalu ketik catatannya baris demi baris, Enter setelah setiap baris, dan Enter pada baris kosong untuk selesai: leader dan teksnya, sebuah teks multibaris, dibuat bersama sebagai satu langkah, di layer aktif dengan warna, jenis garis dan tebal garis aktif.

Teks mengambil tinggi, jarak dari garis dan posisinya dari gaya dimensi aktif: setelah ujung leader, atau sebelumnya jika leader datang dari kanan, dan di atas garis terakhir, yang berlanjut di bawah teks. Jika segmen terakhir naik lebih dari 15° dari horizontal, LEADER menambahkan kait (hook), garis horizontal pendek sepanjang anak panah, yang berakhir di titik yang Anda klik. Anak panahnya adalah anak panah tertutup yang diisi (closed filled), dan hanya digambar jika segmen pertama setidaknya dua kali panjangnya.

Leader mengikuti teksnya: pindahkan, putar atau skalakan teks dan ujung leader ikut bersamanya, kaitnya dihitung ulang; hapus teksnya dan leader tetap ada, tanpa kait. Leader dan teksnya yang disalin bersama tetap berpasangan. Grip leader ada di titik-titiknya; palet Properti menampilkan jenisnya, ukuran panah, offset dan posisi teks, serta skalanya.

## Options

### Annotation

Meminta teks, baris demi baris. Enter pada baris pertama justru meminta jenis anotasi lain: <Keyword id="Mtext" /> (default) membuka editor teks di ujung leader, tempat Enter memisahkan baris dan Ctrl+Enter atau klik di luar menyelesaikannya; <Keyword id="Copy" /> menaruh salinan teks multibaris, teks satu baris atau referensi blok yang Anda pilih di ujungnya, dan menolak objek lain dengan <Message id="leaderCopyRefused" />; <Keyword id="None" /> menggambar leader saja.

### Format

Mengatur cara leader digambar, lalu kembali ke titik-titik: <Keyword id="Spline" /> menjadikannya kurva halus melalui titik-titik, <Keyword id="STraight" /> kembali menjadi segmen lurus, <Keyword id="Arrow" /> mengembalikan anak panah dan <Keyword id="None" /> menghilangkannya. Enter mempertahankan format seperti adanya.

### Undo

Membatalkan titik terakhir dan memintanya lagi. Pada titik kedua tidak ada yang bisa dibatalkan, dan <Message id="invalidInputCapital" /> menyatakannya.

## Missing

Anotasi Tolerance dan Block: MellowCAD tidak memiliki objek toleransi geometris, dan blok tidak disisipkan dari dalam LEADER, jadi prompt opsi mencantumkan Copy, None dan Mtext. Anak panah selain yang tertutup dan diisi, serta warna garis dan tebal garis leader sendiri dari gaya dimensi. QLEADER dan MLEADER, quick leader dan multileader, belum ada: multileader dari file DXF dapat dibuka dan disimpan lagi, tetapi belum ada perintah yang membuatnya atau mengedit leader-nya.

## Questions

### Apa singkatan perintah LEADER di AutoCAD?

`LEAD`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_LEADER` di AutoCAD bahasa apa pun.

### Apa perbedaan LEADER dan MLEADER?

LEADER adalah perintah yang lebih lama: garis leader dan teks terpisah yang diikuti garisnya. MLEADER, yang kini dianjurkan AutoCAD, membuat satu objek multileader, dengan gayanya sendiri dan beberapa garis leader ke satu catatan. MellowCAD memiliki LEADER; MellowCAD membuka dan menyimpan leader maupun multileader dari file DXF, tetapi tidak memiliki MLEADER untuk membuat atau mengeditnya.

### Cara membuat leader dengan teks di AutoCAD?

Jalankan LEADER, klik titik yang ditunjuk, lalu tempat teksnya, tekan Enter dan ketik teksnya, baris demi baris. Enter pada baris kosong menyelesaikannya. Enter pada baris pertama justru menampilkan anotasi lainnya, termasuk editor teks.

### Cara mengubah ukuran anak panah leader?

Pilih leader dan ubah Ukuran panah di palet Properti, yang berlaku untuk leader itu saja; atau ubah ukuran panah di gaya dimensi, yang diikuti setiap leader dengan gaya itu. Panjang kait juga mengikuti ukuran panah.

### Kenapa leader tidak ada anak panahnya?

Opsi None pada Format telah menghilangkannya, atau segmen pertama lebih pendek dari dua kali ukuran panah, dan di situ AutoCAD juga tidak menggambar anak panah. Klik titik kedua lebih jauh dari titik pertama, atau atur ukuran panah yang lebih kecil.
