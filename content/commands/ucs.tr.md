---
title: "AutoCAD UCS komutu"
metaTitle: "AutoCAD UCS komutu: seçenekler ve World'e dönüş"
description: "AutoCAD UCS komutu kullanıcı koordinat sistemini nasıl taşır ve döndürür: orijin ve 3 nokta, Object, View, X, Y, Z, ZAxis, Named, World. Ücretsiz deneyin."
figure: "Güneydoğudan görülen bir kutu: UCS orijini kutunun üstüne taşır; ardından 30,20'de çizilen çember zeminde değil, üst yüzeyde durur."
sourceHash: "d70280c9f3cf"
---

UCS, kullanıcı koordinat sistemini ayarlar: uzayın herhangi bir yerinde bir orijin ve X ile Y eksenleri; böylece XY düzlemi eğilebilir. Yazdığınız koordinatlar onda okunur ve çizdiğiniz şey onun XY düzleminde durur: orijin bir kutunun üstüne taşındığında, merkezi `30,20` olan bir çember üst yüzeyde durur. Önce geçerli UCS'nin adını söyler (`*WORLD*`, `*NO NAME*` ya da kaydedildiği ad), sonra yeni orijini ya da bir seçeneği sorar; orada Enter World'e döner. Bir nokta, Z'siyle birlikte orijin olur; Z'si olmayan bir nokta geçerli yükseltide durur. Ardından pozitif X ekseni üzerinde bir nokta ve XY düzlemi üzerinde bir nokta, geçerli UCS'de okunur: ikisinde de Enter eksenleri olduğu gibi bırakır. Tek nokta UCS'yi taşır; üç nokta onu istenen her yöne döndürür.

Komutlar bundan sonra UCS'nin XY düzleminde çalışır: <Command id="LINE" /> ve <Command id="CIRCLE" /> onun üzerine çizer, <Command id="BOX" /> ve <Command id="EXTRUDE" /> onun Z'si boyunca ondan yükselir. UCS değiştiğinde her nesne kendi düzlemini korur; <Command id="PLAN" /> geçerli UCS'ye tam yukarıdan bakar. UCS çizimde kaydedilir ve her çalıştırma tek bir geri alma adımıdır. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Face

UCS'yi bir katının yüzeyine hizalar: imlecin altındaki yüzey parlar, UCS simgesi UCS'nin nereye gideceğini gösterir ve bir tıklama onu alır; orijin seçilen noktada, Z katının dışına doğrudur. X, imlecin yüzeye girdiği yere en yakın kenar boyunca, o kenar dik duruyorsa da yatay uzanır. Ardından <Keyword id="Next" /> bakış doğrultunuz boyunca arkadaki sonraki yüzeye geçer (bir kenarda, onun öteki yüzeyine), <Keyword id="Xflip" /> ve <Keyword id="Yflip" /> UCS'yi X ya da Y ekseni etrafında yarım tur döndürür, Enter da kabul eder. Altında katı yüzeyi olmayan bir nokta <Message id="noSolidSurfaceOrMesh" /> der ve UCS biter.

### NAmed

Adla kaydedilmiş UCS'ler. <Keyword id="Save" /> geçerli olanı saklar; önceden kaydedilmiş bir adı değiştirmeden önce <Keyword id="Yes" /> ya da <Keyword id="No" /> sorar. <Keyword id="Restore" /> kaydedilmiş birini geçerli yapar, adı büyük ya da küçük harfle yazılabilir; <Keyword id="Delete" /> virgüllerle ve joker karakterlerle adlar alır; <Keyword id="?" /> onları her birinin orijini ve eksenleriyle listeler. Bir ad boşluk içerebilir ama `<>/\":;|,=*?` ya da ters tırnak içeremez: <Message id="invalidUcsName" />.

### OBject

UCS'yi seçtiğiniz bir nesneye hizalar: bir çizgi, çember, yay, elips, polyline, spline, tek satırlı yazı, çok satırlı yazı, öznitelik tanımı ya da blok referansı. Orijin ve X ekseni AutoCAD'in her tür için koyduğu yere gider, Z de nesnenin kendi normalidir; böylece UCS nesnenin düzleminde durur. Kilitli katmandaki bir nesne seçilebilir. Bir tarama <Message id="ucsNoCoordinateSystem" /> der ve UCS, UCS'yi olduğu gibi bırakarak biter.

### Previous

Bir önceki UCS'ye döner; bir oturumda adlı ve ortografik olanlar dahil on taneye kadar geriye. Hiç kalmadığında: <Message id="noPreviousUcs" />.

### View

Orijini koruyarak XY düzlemini bakış doğrultunuza dik, X'i ekranın yatayı boyunca çevirir: bundan sonra yazılan yazı, bir 3D görünümde ekranda düz okunur.

### World

Hiç kıpırdamayan dünya koordinat sistemine döner. İlk istemin varsayılanıdır, bu yüzden orada Enter onu seçer; yükseltiyi de 0'a geri getirir.

### X

UCS'yi X ekseni etrafında döndürür: varsayılan olarak 90 derece, yazılan bir açı ya da açıyı veren bir nokta. Pozitif açı sağ el kuralına göre döndürür; böylece 90, XY düzlemini eski X ekseni üzerinde dikeltir.

### Y

UCS'yi, <Keyword id="X" /> seçeneğinin X etrafında yaptığı gibi Y ekseni etrafında döndürür.

### Z

UCS'yi, <Keyword id="X" /> seçeneğinin X etrafında yaptığı gibi Z ekseni etrafında döndürür: 30, yukarıdan bakıldığında X ve Y'yi saat yönünün tersine 30 derece döndürür.

### ZAxis

Yeni bir orijin (Enter geçerli olanı korur), sonra pozitif Z ekseni üzerinde bir nokta: XY düzlemi ona dik durur, X'i dünya XY düzlemine yatay tutulur. Çakışan iki nokta <Message id="pointsAreCoincident" /> der. Onun <Keyword id="Object" /> seçeneği bir çizgi, yay, açık polyline ya da spline alır: orijin seçilen yere en yakın uçta, Z de onun boyunca dışarıyı gösterir.

## Missing

MellowCAD'de olmayan yüzey nesneleri ve mesh'ler üzerinde <Keyword id="Face" />, bir katı üzerinde de pencere ve çit modları. İlk istemde listelenen ama burada reddedilen Apply ve SEction; tek bir görüntü penceresi olduğu ve kesit nesneleri bulunmadığı için. UCS iletişim kutusu (UCSMAN), simgenin tutamaçları ve sağ tık menüsü, yerleştirilirken yeni UCS'yi gösteren simge. UCS ile birlikte dönen artı imleci: <Command id="PLAN" /> görünümü onunla hizalayana kadar ekranda dik kalır. UCSFOLLOW ve UCSVP. Bir ölçü üzerinde <Keyword id="OBject" />, seçiminde de Group. Ortografik bir UCS'nin koruduğu derinlik. Uzun bir listedeki Press ENTER to continue duraklaması.

## Questions

### AutoCAD'de UCS World'e nasıl sıfırlanır?

UCS'yi çalıştırın ve Enter tuşuna basın: <Keyword id="World" /> varsayılandır. Çizime yeniden tam yukarıdan bakmak için <Command id="PLAN" /> komutunu çalıştırın ve <Keyword command="PLAN" id="World" /> seçeneğini seçin.

### UCS nasıl döndürülür?

UCS'yi çalıştırın, <Keyword id="Z" /> seçeneğini seçin ve açıyı yazın: `30` X ve Y'yi saat yönünün tersine 30 derece döndürür. <Keyword id="X" /> ve <Keyword id="Y" /> XY düzlemini yukarı eğer, varsayılan olarak 90 derece.

### UCS ile WCS arasındaki fark nedir?

Dünya koordinat sistemi (WCS) hiç kıpırdamaz; kullanıcı koordinat sistemi (UCS) sizin taşıyıp döndürdüğünüz sistemdir. Başlangıçta ikisi aynıdır ve UCS geçerli olanın `*WORLD*` olduğunu söyler. Yazdığınız koordinatlar UCS'de okunur ve çizdiğiniz şey onun XY düzleminde durur.

### 3D katının yüzeyine nasıl çizim yapılır?

UCS'yi yüzeyin üzerine taşıyın. UCS, <Keyword id="Face" />, sonra yüzeye tıklayıp Enter tuşuna basın: UCS yüzeyin üzerinde durur, Z katının dışına doğrudur. Bir kutunun üstünde yalnızca orijin de yeterlidir: oturumdaki gibi UCS, sonra üst yüzeyin bir köşesi, sonra Enter. Ardından çizin: çizdiğiniz şey yüzeyin üzerinde durur.
