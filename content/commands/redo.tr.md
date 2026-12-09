---
title: "AutoCAD REDO komutu"
metaTitle: "AutoCAD REDO komutu: yinele, Ctrl+Y ve MREDO"
description: "AutoCAD REDO nasıl çalışır: son U ya da UNDO'nun geri aldığını hemen ardından geri getirir; MREDO ve Ctrl+Y adım adım yineler. Tarayıcıda ücretsiz deneyin."
figure: "Bir plakaya çizilen delik, U ile geri alınmış ve REDO ile geri getirilmiş."
sourceHash: "6017450979c2"
---

REDO, son <Command id="U" /> ya da <Command id="UNDO" /> işlemini tersine çevirir: geri alınan her şey yeniden çizilir; bu yüzden beş komutluk bir UNDO'dan sonra REDO beşini de geri getirir. Bunu yaparken komutların adlarını yazar, yinelenecek bir şey kalmadığında da <Message id="everythingRedone" /> der. Hiçbir şey sormaz ve seçeneği yoktur.

Yalnızca geri almanın hemen ardından çalışır. Başka her yerde <Message id="redoMustFollowUndo" /> der; LIST ya da ZOOM gibi hiçbir şeyi değiştirmeyen bir komut bile çalıştıktan sonra ise <Message id="nothingToRedo" /> der. UNDO'nun Control None seçeneğiyle geri alma kapatılmışsa REDO devre dışı olduğunu söyler.

<Command id="MREDO" /> adım adım yineler: bir eylem sayısı ya da <Keyword command="MREDO" id="All" /> veya <Keyword command="MREDO" id="Last" /> sorar ve aradan hangi U, UNDO ve REDO çalışmış olursa olsun, geri almaların geri aldığı adımlardan o kadarını yineler; Last, son geri almanın tamamıdır ve bir kez çalışır (<Message id="alreadyRedone" />). Ctrl+Y ve kısayol menüsündeki Yinele, MREDO'yu 1 ile çalıştırır ve çalışmakta olan komutu iptal eder.

## Missing

Ctrl+Shift+Z de sessizce yineler; oysa AutoCAD bu tuşlara hiçbir şey atamaz.

## Questions

### AutoCAD'de REDO kısayolu nedir?

Ctrl+Y; bir adım yineler (MREDO 1). REDO'nun kendisinin kısayolu yoktur: `REDO` ya da AutoCAD'in her dil sürümünde `_REDO` yazın.

### AutoCAD'de REDO neden çalışmıyor?

REDO yalnızca hemen önündeki U ya da UNDO'yu tersine çevirir. Başka herhangi bir komuttan sonra, o komut hiçbir şeyi değiştirmemiş olsa bile, yinelenecek bir şey kalmaz: geri alın, sonra hemen yineleyin.

### REDO ile MREDO arasındaki fark nedir?

REDO son geri almanın tamamını, yalnızca hemen ardından geri getirir. <Command id="MREDO" /> geri alınan adımlardan belirli bir sayıda olanını tek tek ya da hepsini yineler ve bir REDO'dan sonra da çalışır.

### AutoCAD'de son komut nasıl tekrarlanır?

Komut isteminde Enter ya da Space tuşuna basın: son komut yeniden başlar. REDO bir komutu tekrarlamaz; bir geri almayı tersine çevirir.
