---
title: "AutoCAD -OSNAP komutu"
metaTitle: "AutoCAD -OSNAP komutu (-OS): nesne kenetleme"
description: "AutoCAD'de nesne kenetleme: -OSNAP (-OS) sürekli modları ayarlar, F3 açıp kapatır, END, MID veya Shift + sağ tık tek nokta için seçer. Ücretsiz deneyin."
figure: "-OSNAP, Orta nokta ve Merkez'i sürekli kenetleme yapar; ardından LINE bir kenarın orta noktasından çemberin merkezine gider ve üst kenar Orta nokta işaretini gösterir."
sourceHash: "627cd26c12df"
---

Nesne kenetleme, bir tıklamayı bir nesnenin tam bir noktasına oturtur: bir uca, bir orta noktaya, bir merkeze. Nesne kenetleme açıkken imleç böyle bir noktanın yakınına geldiğinde noktanın işareti yeşil olarak, adı da bir araç ipucunda görünür; tıklama da imlecin bulunduğu yere değil, o noktaya düşer. Sürekli kenetlemeler, her nokta isteminde çalışan modlardır: AutoCAD'de olduğu gibi başlangıçta Uç nokta, Merkez, Kesişim ve Uzantı. F3 nesne kenetlemeyi açıp kapatır ve `<Osnap on>` ya da `<Osnap off>` yazar; durum çubuğundaki Nesne kenetleme düğmesi de aynısını yapar, menüsünde her mod için bir onay kutusu vardır. İmlecin altında birden fazla kenetleme noktası varsa en yakını kazanır, Tab tuşu da diğerleri arasında dolaşır. Ortho modu, Kutupsal izleme ve Snap modu kenetlenmiş bir noktayı asla saptırmaz.

-OSNAP, sürekli kenetlemeleri komut satırından ayarlar. Önce o an çalışan modları listeler, sonra bir mod listesi ister: her mod büyük harfleriyle, virgülle ayrılarak, `END,MID,CEN` gibi; ya da AutoCAD'in her dilinde `_END,_MID`. Liste sürekli kümenin yerini alır ve nesne kenetlemeyi açar; <Keyword id="NONe" />, <Keyword id="OFF" /> ya da yalnızca Enter kümeyi boşaltır. Tanımadığı bir mod <Message id="invalidOsnapModes" /> iletisini alır ve soru yeniden sorulur. Kesme işaretiyle `'-OSNAP` yazıldığında başka bir komutun içinde çalışır. Sürekli kenetlemeler sayfa yeniden yüklenene kadar kalır, sonra yine AutoCAD'in dört modu olur: AutoCAD'de olduğu gibi çizim bunları saklamaz.

Yalnızca tek bir nokta için onları geçersiz kılın: nokta isteminde bir modun büyük harflerini yazın, `MID` ya da `_MID`, veya Shift tuşunu basılı tutup sağ tıklayarak bir menüden seçin. Hangi modlar çalışıyor olursa olsun yalnızca o kenetleme aranır, o da yalnızca o nokta için; hiçbir şey bulamazsa nokta reddedilir ve yeniden sorulur. Büyük harfleriyle yazılan <Keyword id="NONe" />, kenetlemeyi tek bir nokta için kapatır. Aynı menü <Command id="FROM" /> seçeneğini de sunar: bir temel nokta, ardından ona göre bir öteleme; böylece `@10,0` onun 10 birim sağı olur.

## Options

### ENDpoint

Bir çizginin, yayın, polyline parçasının, elips yayının ya da spline'ın en yakın ucu: bir dikdörtgenin köşeleri, bir çokgenin köşe noktaları. İşareti bir karedir.

### MIDpoint

Bir çizginin, yayın, polyline parçasının, elips yayının ya da spline'ın tam ortası. Bir üçgen.

### CENter

Bir çemberin, yayın ya da polyline yayının merkezi. İmleci eğrinin kendisinin üzerinden geçirin: merkezde yakalanacak bir şey yoktur. Bir çember.

### NODe

Bir nokta nesnesi; <Command id="POINT" />, <Command id="DIVIDE" /> ve <Command id="MEASURE" /> komutlarının oluşturdukları, <Command id="PTYPE" /> onlara hangi şekli verirse versin. Başlangıçta sürekli kenetlemeler arasında değildir. Çarpılı bir çember.

### QUAdrant

Bir çemberin ya da yayın UCS'nin X ve Y eksenleri boyunca 0°, 90°, 180° ve 270°'deki noktaları ile bir elipsin eksen uçları. Bir eşkenar dörtgen.

### INTersection

İki nesnenin kesiştiği yer ya da bir kutupsal izleme yolunun bir nesneyi kestiği yer. Bir çarpı.

### EXTension

Bir çizginin, yayın ya da polyline'ın düz parçasının ucunun ötesi: imleci ucun üzerinden geçirin, sonra nesnenin doğrultusunda uzaklaşın. Uçtan başlayan kesikli bir yol görünür ve yazılan bir mesafe bu yol boyunca ölçülür. Bir artı.

### INSertion

Bir yazının, öznitelik tanımının ya da blok referansının asılı olduğu nokta.

### PERpendicular

Son noktadan bir çizgiye (uçlarının ötesinde de), çembere, yaya ya da polyline parçasına inen dikmenin ayağı. <Command id="LINE" /> komutunun ilk noktasında bir sonraki noktayı bekler: çizgi nesneden ona dik olarak çıkar. Bir dik açı.

### TANgent

Bir çemberin ya da yayın, son noktadan gelen bir çizginin ona değdiği noktası. <Command id="LINE" /> komutunun ilk noktasında bir sonraki noktayı bekler: çizgi eğriden ona teğet olarak çıkar. Üzerinde bir çubuk olan bir çember.

### NEArest

Bir nesnenin imlece en yakın noktası. Bir kum saati.

### APParent

Görünüşteki kesişim: iki nesnenin farklı yüksekliklerde olsalar da görünümde kesiştiği yer; gerçekten buluştukları yerde ise bu, onların kesişimidir.

### PARallel

İmleci bir çizginin üzerinde bir an tutun, sonra son noktadan onun doğrultusunda ilerleyin: çizgiye paralel bir yol bir sonraki noktayı tutar.

### NONe

Sürekli kenetleme yok: yeniden bir mod ayarlanana kadar nesne kenetleme hiçbir şey bulmaz.

### OFF

<Keyword id="NONe" /> ile aynı: sürekli küme boşaltılır.

## Missing

AutoCAD'de OSNAP ve OS komutlarının açtığı Drafting Settings iletişim kutusu: burada bunlar bilinmeyen komutlardır ve modları durum çubuğunun menüsü ayarlar. Geometric Center, hem mod olarak hem menülerde. Bir ölçünün tanım noktalarında ve yazısının başlangıç noktasında Düğüm: burada yalnızca nokta nesnelerini bulur. Mid Between 2 Points, geçici izleme noktası ve tek noktalık kenetleme için basılı tutulan tuşlar (Shift + A, Shift + Q…). Elipslerde Kesişim, Dik ve Teğet; spline'larda Dik ve Teğet; bir polyline yayının ucundan Uzantı ya da araç ipucunda mesafesi ve açısıyla Uzantı. <Command id="LINE" /> ve <Command id="CIRCLE" /> dışındaki bir komutun başında diğer noktayı bekleyen bir Dik ya da Teğet. Açıklık ve işaret ayarları, APERTURE ve AUTOSNAP.

## Questions

### AutoCAD'de OSNAP komutu nedir?

AutoCAD'de OSNAP (`OS`), sürekli kenetlemeleri seçmek için Drafting Settings iletişim kutusunu Object Snap sekmesinde açar. MellowCAD'de bu iletişim kutusu yoktur: `-OSNAP` ya da `-OS` yazıp bir mod listesi girin veya modları durum çubuğundaki Nesne kenetleme düğmesinin menüsünde işaretleyin.

### Nesne kenetleme kısayol tuşu nedir?

F3, AutoCAD'de olduğu gibi nesne kenetlemeyi açıp kapatır; durum çubuğundaki Nesne kenetleme düğmesi de aynısını yapar. Bir nokta isteminde Shift + sağ tık, tek noktalık kenetlemelerin menüsünü açar.

### AutoCAD'de nesne kenetleme neden çalışmıyor?

F3 onu kapatmış olabilir: durum çubuğundaki düğmesi bunu gösterir. Ya da o mod sürekli kenetlemeler arasında değildir: `-OSNAP` ile ya da düğmenin menüsünden ayarlayın. İmleç noktaya yaklaşık 10 piksel kadar yaklaşmalıdır; bir merkez için de çemberin ya da yayın kendisinin üzerine gelmelidir. Kenetlemeler yalnızca bir komut nokta isterken çalışır.

### Bir noktaya yalnızca bir kez nasıl kenetlenilir?

Nokta isteminde modun büyük harflerini yazın, örneğin `END` ya da `TAN`, veya Shift + sağ tık menüsünden seçin. O mod sürekli çalışsın ya da çalışmasın, yalnızca o nokta için geçerlidir.

### Nesne kenetleme ayarları kalıcı mıdır?

Sayfa yeniden yüklenene kadar; sonra yine Uç nokta, Merkez, Kesişim ve Uzantı olur. AutoCAD de bunları çizimde saklamaz.
