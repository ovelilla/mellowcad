---
title: "Fazowanie krawędzi bryły w AutoCADzie: polecenie FAZOWKRAW (CHAMFEREDGE)"
metaTitle: "Fazowanie krawędzi w AutoCADzie: FAZOWKRAW"
description: "Jak sfazować krawędzie bryły 3D w AutoCADzie poleceniem FAZOWKRAW (CHAMFEREDGE): krawędzie jednej ściany, Pętla, dwie odległości. Wypróbuj za darmo."
figure: "Prostopadłościan widziany od południowego wschodu: FAZOWKRAW z obiema odległościami 6 ścina dwie górne krawędzie przy jego przednim narożniku, które spotykają się w linii."
sourceHash: "9663e7fa4d2d"
---

Polecenie FAZOWKRAW (CHAMFEREDGE) ścina krawędzie bryły 3D. Podaje dwie bieżące odległości, a potem pyta o krawędź i, po pierwszej, o kolejne na tej samej ścianie, aż do Enter: kliknięcie bierze krawędź pod kursorem, a wpisany punkt – krawędź, która przez niego przechodzi. Krawędź, która nie ma wspólnej ściany z wcześniej wybranymi, daje komunikat <Message id="edgesOneFace" />, a krawędź innej bryły <Message id="chamferMultipleBodies" />. W miarę wskazywania krawędzi bryła jest rysowana tak, jak będzie wyglądać. Enter prosi potem o ponowne naciśnięcie Enter, aby zaakceptować fazowanie, albo o zmianę odległości dla tej fazy; ten Enter ją tworzy.

Pierwsza odległość biegnie wzdłuż ściany wspólnej dla krawędzi; dla pojedynczej krawędzi wzdłuż ściany, którą wybiera AutoCAD: przedniej dla górnej przedniej krawędzi prostopadłościanu, górnej dla obrzeża walca, a tam, gdzie krawędź powstała z sumy, różnicy lub przecięcia płatem, ściany bryły, którą zsumowano lub przecięto jako pierwszą. Obok zakrzywionej ściany każda odległość jest mierzona od krawędzi w linii prostej. Prosta krawędź między dwiema płaskimi ścianami lub biegnąca wzdłuż zakrzywionej staje się płaskim pasem; okrągła krawędź otworu, obrzeża, szyjki na kuli lub odsadzenia wału pasem stożka; każda inna krawędź, na przykład tam, gdzie występ łączy się z walcem lub ukośna belka leży na prostopadłościanie, pasem prostych linii między ścianami. Fazy spotykające się w narożniku łączą się w linii, a trzecia krawędź narożnika, sfazowana w późniejszym uruchomieniu polecenia, zostaje przycięta przez pozostałe dwie fazy, tak że wszystkie trzy spotykają się w punkcie. Odległości są proponowane ponownie przy następnym użyciu. Bryła zachowuje warstwę i właściwości, ale traci to, z czego powstała: prostopadłościan nie jest już prostopadłościanem. Całe polecenie to jeden krok cofania. 3D w MellowCAD to tylko bryły 3D, na razie częściowo.

## Options

### Loop

Bierze wszystkie krawędzie wokół ściany: wskaż jedną krawędź, a potem <Keyword id="Accept" /> dla pokazanej pętli albo <Keyword id="Next" /> dla pętli drugiej ściany, do której należy krawędź. <Keyword id="Edge" /> wraca do pojedynczych krawędzi.

### Distance

Pyta o pierwszą odległość, potem o drugą, każdą wpisaną lub jako odległość między dwoma punktami; 0 lub mniej daje komunikat <Message id="distanceTooSmall" />. <Keyword id="Expression" /> przyjmuje odległość jako wzór. Przy monicie akceptacji pyta o odległość na powierzchni bazowej i na drugiej powierzchni, tylko dla tej fazy.

## Missing

Faza obok zakrzywionej ściany kończąca się w miejscu, w którym spotykają się dwie wcześniejsze fazy lub zaokrąglenia, albo trzecia faza narożnika tak szeroka, że spotyka pozostałe dwie za linią między nimi: tu kończy się błędem modelowania. Pojedyncza krawędź powstała z wyciągnięcia, obrotu lub wcześniejszego zaokrąglenia, z dwiema różnymi odległościami, może odłożyć pierwszą wzdłuż innej ściany niż AutoCAD. Dwa uchwyty strzałek, które AutoCAD pokazuje przy monicie akceptacji, po jednym na odległość. Wskazanie krawędzi bryły w poleceniu <Command id="CHAMFER" />, na które AutoCAD też pozwala. Faza rysowana jako siatka podczas wskazywania oraz powierzchnie.

## Questions

### Jak sfazować krawędź bryły 3D w AutoCADzie?

Uruchom polecenie FAZOWKRAW, wybierz <Keyword id="Distance" /> i podaj obie odległości, wskaż krawędzie jednej ściany, a potem dwa razy naciśnij Enter: raz, aby zakończyć wskazywanie, i raz, aby zaakceptować. `6` i `6` z sesji ścinają dwie górne krawędzie prostopadłościanu.

### Dlaczego FAZOWKRAW mówi, że krawędzie muszą należeć do jednej ściany?

Krawędzie jednej fazy mają wspólną ścianę: wzdłuż niej biegnie pierwsza odległość. Krawędzie innej ściany sfazuj w drugim wywołaniu.

### Dlaczego FAZUJ nie działa na bryle 3D?

<Command id="CHAMFER" /> w AutoCADzie także ścina krawędź bryły, ale w MellowCAD jeszcze nie: użyj FAZOWKRAW, a do zaokrąglenia krawędzi <Command id="FILLETEDGE" />.

### Jak sfazować krawędź otworu?

Wskaż jego okrągłą krawędź tam, gdzie styka się z płaską ścianą: faza jest pasem stożka wokół otworu.
