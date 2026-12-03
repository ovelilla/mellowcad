---
title: "Perintah ATTEDIT di AutoCAD"
metaTitle: "Cara edit atribut blok di AutoCAD: ATTEDIT (ATE)"
description: "Cara ATTEDIT (ATE) di AutoCAD mengubah nilai atribut referensi blok, satu kolom per prompt, dalam satu langkah batalkan. Coba gratis di browser."
figure: "Tiga label pintu, referensi blok dengan atribut NUM: ATTEDIT memilih yang terakhir, yang disisipkan sebagai 2, dan kotaknya mengubahnya menjadi 3."
sourceHash: "4a8ee28ecc53"
---

ATTEDIT mengubah nilai atribut satu referensi blok. Perintah ini meminta Anda memilih referensi, lalu membuka kotak dengan satu kolom untuk setiap atributnya, diberi label dengan prompt atribut dan diisi nilainya, seperti kotak dialog Edit Attributes di AutoCAD. Ketik ulang nilainya, dengan Tab berpindah dari satu kolom ke kolom berikutnya, dan Enter, yaitu OK di AutoCAD, menerapkannya dalam satu langkah yang dibatalkan <Command id="U" />; Escape, yaitu Cancel-nya, tidak mengubah apa pun.

Pemilihan mengambil objek di bawah kotak pilih. Apa pun selain referensi blok ditolak, begitu pula referensi yang bloknya tidak memiliki atribut, dan pertanyaan diulang; klik di tempat kosong bertanya lagi tanpa pesan. Definisi blok tidak berubah, begitu pula referensinya yang lain: masing-masing menyimpan nilainya sendiri. <Command id="EATTEDIT" /> mengedit nilai yang sama dalam kotak yang diberi label tag, dan klik ganda pada referensi yang memiliki atribut menjalankannya.

## Missing

`-ATTEDIT`, bentuk baris perintah yang mengedit atribut satu per satu atau secara global, dan singkatannya `-ATE` dan `ATTE`. Tombol Previous dan Next di Edit Attributes, untuk blok dengan atribut lebih banyak daripada yang muat di satu halaman, dan baris Block name-nya. ATTIPEDIT, yang mengedit satu atribut di tempatnya, dan Ctrl+klik ganda-nya. Grip tersendiri untuk atribut yang tidak dikunci pada referensi, dan baris-baris atribut di palet Properti.

## Questions

### Apa singkatan perintah ATTEDIT di AutoCAD?

`ATE`, lalu Enter atau Space; juga `DDATTE`. `_ATTEDIT` bisa dipakai di AutoCAD bahasa apa pun.

### Cara edit atribut blok di AutoCAD?

Ketik `ATE` dan pilih referensinya, atau klik ganda referensi itu, yang menjalankan <Command id="EATTEDIT" />. Ubah nilai di kotak dan tekan Enter. Untuk mengubah atributnya sendiri, tag, prompt atau posisinya, edit definisinya dan definisikan ulang blok dengan <Command id="BLOCK" />.

### Kenapa ATTEDIT mengatakan blok tidak memiliki atribut yang bisa diedit?

Karena blok dari referensi yang Anda pilih tidak memiliki atribut: ATTEDIT mengedit nilai referensi dari blok yang memilikinya. Definisi yang belum dimasukkan ke blok diedit dengan <Command id="TEXTEDIT" />, dengan klik ganda padanya.

### Apa perbedaan ATTEDIT dan EATTEDIT?

Keduanya mengedit nilai satu referensi. Kotak ATTEDIT memberi label setiap kolom dengan prompt atribut, seperti kotak dialog Edit Attributes di AutoCAD; kotak <Command id="EATTEDIT" />, Enhanced Attribute Editor, dengan tag-nya. Di AutoCAD, EATTEDIT juga memiliki tab untuk opsi teks dan properti setiap atribut.
