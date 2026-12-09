---
title: "AutoCAD ATTDEF komutu"
metaTitle: "AutoCAD ATTDEF komutu (ATT): blok öznitelikleri"
description: "AutoCAD ATTDEF (ATT) komutuyla blok özniteliği tanımlama: modları, etiketi, istemi ve varsayılan değeri, ardından yazının yeri. Ücretsiz deneyin."
figure: "Bir kapı etiketi: bir çemberin ortasına yerleştirilmiş NUM özniteliği; istemi etiketin kendisi, varsayılan değeri 1, bir bloğa katılmaya hazır."
sourceHash: "f0fc3d8763e7"
---

ATTDEF bir öznitelik tanımlar: çizime tek satırlık bir yazı olarak yerleştirilen bir etiket (tag), bir istem (prompt) ve bir varsayılan değer. <Command id="BLOCK" /> ile bir blok oluştururken onu diğer nesnelerle birlikte seçin; o bloğun her referansı bu öznitelik için kendi değerini taşır: bir kapının numarası, bir parçanın kodu, bir odanın adı. O zamana kadar tanım, etiketini gösterir.

AutoCAD'in ATTDEF komutu, MellowCAD'de bulunmayan Attribute Definition iletişim kutusunu açar: burada ATTDEF, AutoCAD'in konsolunda olduğu gibi, <Command id="-ATTDEF" /> komutunun sorduklarını komut satırında sorar. Geçerli modları söyler ve Enter ile devam edilene kadar değiştirilecek bir mod sorar. Ardından etiket: boşluk içermez, çünkü boşluk onu bitirir; küçük harfler büyük harfe çevrilir; yalnızca Enter <Message id="tagCannotBeNull" /> der. Ardından <Command id="INSERT" /> komutunun değeri soracağı istem (Enter etiketi alır) ve varsayılan değer. Son olarak, <Command id="TEXT" /> komutunun sorularıyla yazının yeri: bir başlangıç noktası, yükseklik ve döndürme açısı. Yükseklik ve hizalama TEXT'inkilerdir, iki yönde de paylaşılır. Başlangıç noktasında Enter, tanımı son tanımlananın bir satır altına, onun yüksekliği, döndürme açısı, stili ve hizalamasıyla yerleştirir; böylece bir bloğun öznitelikleri alt alta dizilir.

## Options

### Invisible

Değer, <Command id="ATTDISP" /> onu açana kadar referanslarda görünmez. Her mod bir anahtardır: seçmek onu `Y` ile `N` arasında değiştirir, modları yeniden yazar ve bir kez daha sorar. Modlar bir sonraki ATTDEF için ayarlı kalır.

### Constant

Her referans aynı değeri taşır; ATTDEF istem ve varsayılan yerine bu değeri sorar, INSERT ise onu hiç sormaz.

### Verify

INSERT, her değeri bir kez sorduktan sonra bu değeri denetlemek için ikinci kez sorar.

### Preset

INSERT değeri sormaz: her referans varsayılanı alır.

### Lock position

Başlangıçta açıktır: öznitelik, bloğun koyduğu yerde kalır.

### Justify

TEXT gibi, yazının noktasına göre nereden asılacağını sorar: <Keyword id="Left" />, <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" /> ya da üst, orta ve alt ile sol, orta ve sağdan oluşan dokuz noktadan biri. Başlangıç noktası istemi ardından bu noktanın adıyla sorar: orta-orta, değeri bir etiket sembolünün ortasına yerleştirir.

### Style

Kullanılacak yazı stilini sorar, bu stil geçerli stil olur; <Keyword id="?" /> çizimin stillerini listeler.

## Missing

Attribute Definition iletişim kutusu: ATTDEF komut satırında sorar. AutoCAD 2027'nin Lock position'dan sonra listelediği Annotative ve Multiple lines modları ve çok satırlı bir özniteliğin satırları. Alanlar (field), Align ve Fit hizalamaları ve Style'daki `?` seçeneğinin hangi stillerin listeleneceğini sorması.

## Questions

### AutoCAD'de ATTDEF kısayolu nedir?

`ATT`, ardından Enter veya Space; `DDATTDEF` de olur. `-ATT`, komut satırı biçimi olan <Command id="-ATTDEF" /> komutudur; burada ATTDEF de onu çalıştırır. `_ATTDEF` AutoCAD'in her dilinde çalışır.

### AutoCAD'de öznitelikli blok nasıl oluşturulur?

Sembolü çizin, ardından her öznitelik için ATTDEF'i çalıştırın ve yazısını değerin görüneceği yere yerleştirin. <Command id="BLOCK" /> komutunu çalıştırın, bir temel nokta seçin ve sembolü ve öznitelikleri, INSERT'in onları sorması gereken sırayla seçin. Ardından bloğu <Command id="INSERT" /> ile her ekleyişinizde, her öznitelik için varsayılanı önerilerek bir değer sorulur.

### Etiket, istem ve varsayılan değer arasındaki fark nedir?

Etiket özniteliğe bir tanımlayıcı olarak ad verir: tanımın gösterdiği ve <Command id="EATTEDIT" /> komutunun alanı adlandırırken kullandığı odur. İstem, INSERT'in değeri için sorduğu sorudur. Varsayılan, önerilen ve Enter'ın kabul ettiği değerdir.

### Öznitelik tanımı nasıl düzenlenir?

Bir bloğa katılmadan önce üzerine çift tıklayın: <Command id="TEXTEDIT" /> etiketini, istemini ve varsayılan değerini açar. Bir bloğa katıldıktan sonra her referansın değerleri <Command id="ATTEDIT" /> ya da <Command id="EATTEDIT" /> ile düzenlenir.
