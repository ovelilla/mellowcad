---
title: "AutoCAD UNDO komutu"
metaTitle: "AutoCAD UNDO komutu: Mark, Back, U ve Ctrl+Z"
description: "AutoCAD UNDO komutu nasıl kullanılır: belirli sayıda adım geri, Mark ve Back, BEgin ve End, Control ve U ile Ctrl+Z'den farkı. Tarayıcıda ücretsiz deneyin."
before: "Dört komutla çizilmiş, iki delikli ve üzerinden bir çizgi geçen bir plaka: RECTANG, iki kez CIRCLE ve LINE."
figure: "UNDO 2: son iki komut, çizgi ve ikinci delik geri alınır; plaka ilk deliğini korur."
sourceHash: "4be486fddde0"
---

UNDO komutları geri alır. Bir adım bir komutun tamamıdır: bir LINE'ın çizdiği her şey, kaç parçası olursa olsun, bir kerede gider; LTSCALE gibi bir komutun ayarladığı şey de öyle. UNDO geçerli ayarlarını yazar, sonra geri alınacak işlem sayısını ya da bir seçeneği sorar; Enter bir adım geri alır. Geri aldığı komutların adlarını tek satırda yazar, `CIRCLE LINE`, bittiğinde de <Message id="everythingUndone" />; bundan sonra <Message id="nothingToUndo" />. ID ya da LIST gibi hiçbir şeyi değiştirmeyen bir komut da bir adımdır; ZOOM ve PAN'ın görünüme yaptığı da öyle.

<Command id="U" /> kısa biçimdir: soru sormadan bir adım geri. Command isteminde Ctrl+Z U'yu çalıştırır; bir komutun içinde ise, AutoCAD'in makrosunun yazdığı gibi, o komutun kendi Undo seçeneğidir: LINE son parçasını geri alır ve devam eder. Hemen ardından <Command id="REDO" />, son U'nun ya da UNDO'nun geri aldığını geri getirir.

## Options

### Auto

<Keyword id="ON" /> ya da <Keyword id="OFF" /> sorar, geçerli ayarı sunar; ayar satırı da sonra onu gösterir. AutoCAD'de bir menü öğesinin çalıştırdığı komutları tek adım yapar; burada hiçbir menü birden fazla komut çalıştırmadığı için hiçbir şeyi birleştirmez.

### Control

Ne kadar geri alma tutulacağını sorar, varsayılan <Keyword id="All" />. <Keyword id="None" /> tutulan her adımı atar ve geri almayı kapatır: U bundan sonra <Message id="uDisabled" /> der, UNDO da hemen Control sorar. <Keyword id="One" /> yalnızca son adımı tutar; UNDO bundan sonra 1 ya da Control sorar. All tam geri almayı yeniden açar. <Keyword id="Combine" /> art arda gelen ZOOM'ların ve PAN'ların tek adım olup olmadığını, <Keyword id="Layer" /> da Katman özellikleri yöneticisindeki art arda düzenlemelerin tek adım olup olmadığını belirler; ikisinde de varsayılan Yes. Ayarlar çizime aittir ama onunla kaydedilmez: yeni ya da açılmış bir çizim All, Combine Yes ve Layer Yes ile başlar.

### BEgin

Bir grup başlatır: <Keyword id="End" /> seçeneğine kadar çalıştırılan komutlar tek adım olur; U onu bütün olarak geri alır ve onlarla birlikte `GROUP` olarak adlandırır. Bir grup açıkken U, bir sayı ve Back grubun başında durur. Grup açıkken BEgin önce onu kapatır.

### End

BEgin'in açtığı grubu kapatır.

### Mark

Adımlar arasına bir işaret bırakır. Back, U ve bir sayı <Message id="markEncountered" /> ile onda durur.

### Back

Son işarete kadar her adımı, işaretle birlikte geri alır. İşaret yoksa her şeyin geri alınıp alınmayacağını sorar, varsayılan Yes.

## Missing

Burada hiçbir menü birden fazla komut çalıştırmadığı için Auto hiçbir şeyi birleştirmez. Combine ve Layer tarayıcı oturumu boyunca sürer; AutoCAD ise onları bir oturumdan diğerine korur. Ctrl+Shift+Z de, AutoCAD ona hiçbir şey bağlamasa da, sessizce yineler.

## Questions

### AutoCAD'de UNDO kısayolu nedir?

Ctrl+Z ya da `U` ardından Enter: bir adım geri. UNDO'nun kısayolu yoktur; birkaç adım ya da seçenekleri için tam adını ya da AutoCAD'in her dilinde `_UNDO` yazın.

### U ile UNDO arasındaki fark nedir?

<Command id="U" /> son komutu geri alır ve hiçbir şey sormaz. UNDO kaç tanesinin geri alınacağını sorar; işaretlediğiniz bir noktaya dönmek için Mark ve Back, birkaç komutu tek adım yapmak için BEgin ve End, geri almayı sınırlamak ya da kapatmak için de Control seçeneklerine sahiptir.

### Birkaç komut aynı anda nasıl geri alınır?

`UNDO` ve `5` gibi komut sayısını yazın. Ya da vazgeçebileceğiniz bir dizi işlemden önce <Keyword id="Mark" />, ona geri dönmek için de <Keyword id="Back" /> seçeneğini seçin.

### UNDO komutu neden çalışmıyor?

Geri alma Control <Keyword id="None" /> ile kapatılmıştır: U bunu söyler, UNDO da Control sorar. Yeniden açmak için <Keyword id="All" /> yanıtını verin. Ondan önceki adımlar gitmiştir.

### Geri alınan nasıl yinelenir?

U'dan ya da UNDO'dan hemen sonra <Command id="REDO" /> geri alınanın tamamını geri getirir. Ctrl+Y her seferinde bir adım yineler.
