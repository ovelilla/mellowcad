---
title: "Polecenie WIDOK (VIEW) w AutoCADzie"
metaTitle: "WIDOK w AutoCADzie: widoki nazwane, izometria"
description: "Jak w AutoCADzie polecenie WIDOK (VIEW, -WIDOK) zapisuje i przywraca widoki nazwane oraz ustawia widoki prostokątne i izometryczne, z LUW każdego."
figure: "Klocek ze stopniem narysowany w rzucie: -WIDOK i Izometryczny SW, i widać go z południowego zachodu i z góry, w stylu wizualnym Ukryty."
sourceHash: "6fdc0c0810f8"
---

Polecenie WIDOK (VIEW) ustawia widok na jeden z dziesięciu predefiniowanych widoków AutoCADa, sześciu prostokątnych, patrzących prosto na jedną stronę modelu, i czterech izometrycznych, patrzących z góry od narożnika, oraz przechowuje twoje własne widoki pod nazwą, aby można było do nich wrócić. Nic w rysunku się nie przesuwa. WIDOK uruchamia <Command id="-VIEW" />, formę dla wiersza polecenia: jego pierwszy monit wymienia opcje <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> i <Keyword id="Window" />, ale przyjmuje też od razu nazwę widoku predefiniowanego, tak jak podają ją menu AutoCADa: <Command id="-VIEW" />, potem <Keyword id="SWiso" />. Każdy widok predefiniowany pokazuje cały rysunek i wyświetla <Message id="regeneratingModel" />.

Kontrolka widoku w lewym górnym rogu rysunku wymienia te same dziesięć widoków i uruchamia <Command id="-VIEW" />, a ściany i narożniki ViewCube również ustawiają te widoki, pozostawiając LUW bez zmian. Każde wykonanie polecenia WIDOK to jeden krok cofania, więc <Command id="U" /> cofa widok razem z ustawionym przez niego LUW, a także zapisanie lub usunięcie widoku. Widoki nazwane są zapisywane w rysunku oraz w tabeli widoków pliku DXF. Wpisane z apostrofem wewnątrz innego polecenia, zapisuje i wypisuje widoki oraz przywraca widok patrzący w tym samym kierunku; gdy miałoby obrócić widok, odmawia działania z komunikatem <Message id="requiresRegen" />. Funkcje 3D w MellowCAD obejmują tylko bryły i wciąż są częściowe.

## Options

### ?

Wypisuje zapisane widoki według nazwy: Enter wypisuje wszystkie, można też wpisać nazwy i symbole wieloznaczne (`*`, `?`), oddzielone przecinkami. Przy każdym stoi `M`, oznaczające przestrzeń modelu, a gdy żaden nie pasuje, wyświetla <Message id="noMatchingViews" />.

### Delete

Usuwa podane widoki: nazwy i symbole wieloznaczne, oddzielone przecinkami, pisane literami dowolnej wielkości. Nic nie wyświetla albo wyświetla <Message id="noMatchingViewNames" />, gdy żaden nie pasuje; Enter niczego nie usuwa.

### Orthographic

Pyta, na którą stronę patrzeć, domyślnie <Keyword id="Top" />, więc Enter daje rzut z góry: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> lub <Keyword id="Right" />. Każdy jest ustawiony prosto: <Keyword id="Top" /> pokazuje X w prawo i Y w górę, <Keyword id="Front" /> X w prawo i Z w górę, a <Keyword id="Bottom" />, widziany od spodu, X w lewo. Wpisana przy pierwszym monicie, każda strona działa bez tej opcji.

Każdy obraca też LUW przodem do ciebie, wychodząc od osi układu globalnego bez względu na wcześniejszy LUW, z początkiem w `0,0,0`, tak jak robi to opcja ortogonalna polecenia <Command id="UCS" />: po widoku z przodu płaszczyzna XY to przód, więc to, co rysujesz, leży płasko na ekranie, a LUW nazywa się `*PRZÓD*`. Po widoku z góry ma osie układu globalnego i nazywa się `*GÓRA*`.

### Restore

Przywraca zapisany widok według nazwy, pisanej literami dowolnej wielkości: miejsce, z którego patrzył, jego skręcenie, środek oraz wysokość i szerokość, dopasowane do okna w jego obecnym rozmiarze. Przywraca też zapisany z nim LUW i jego styl wizualny, z tym że styl 3D pozostawia Model szkieletowy 2D bez zmian. Nazwa, której nie zapisano, jest odrzucana i monit pyta ponownie, a symbol wieloznaczny daje <Message id="invalidViewName" />.

### Save

Zapisuje widok widoczny na ekranie pod nazwą, razem z LUW i stylem wizualnym, i wyświetla <Message id="viewUcsSaved" />. Przy nazwie już zapisanej pyta, czy ją zastąpić, domyślnie <Keyword id="No" />. Nazwa z symbolem wieloznacznym, `<`, `>` lub cudzysłowem daje <Message id="invalidViewName" /> i monit pyta ponownie; Enter niczego nie zapisuje.

### sEttings

Wymieniona tak jak w AutoCADzie, ale jeszcze niedostępna: wyświetla <Message id="invalidOptionKeyword" />.

### Window

Zapisuje pod nazwą fragment widoku wskazany oknem, bez wyświetlania go: podaj nazwę, a potem dwa przeciwległe narożniki. Widok zapisany oknem nie przechowuje LUW i bez pytania zastępuje widok o tej samej nazwie. Enter lub niewłaściwa odpowiedź przy narożniku daje <Message id="invalidWindowSpecification" /> i okno zaczyna się od nowa.

### SWiso

Izometria południowo-zachodnia: patrzy z góry od narożnika z przodu po lewej, widząc przód, lewy bok i górę. LUW pozostaje bez zmian. To widok z sesji.

### SEiso

Izometria południowo-wschodnia: patrzy z góry od narożnika z przodu po prawej, widząc przód, prawy bok i górę. LUW pozostaje bez zmian.

### NEiso

Izometria północno-wschodnia: patrzy z góry od narożnika z tyłu po prawej, widząc tył, prawy bok i górę. LUW pozostaje bez zmian.

### NWiso

Izometria północno-zachodnia: patrzy z góry od narożnika z tyłu po lewej, widząc tył, lewy bok i górę. LUW pozostaje bez zmian.

## Missing

<Keyword id="sEttings" />: tło widoku, zapisany stan warstw, kategoria, przekrój na żywo, styl wizualny jako osobne ustawienie oraz to, czy widok przechowuje LUW (tutaj zawsze). Menedżer widoków, który WIDOK otwiera w AutoCADzie. Widoki perspektywiczne. Gdy nic nie narysowano, widok predefiniowany zachowuje powiększenie, podczas gdy AutoCAD pokazuje granice rysunku. UCSORTHO i UCSBASE jako zmienne: widok prostokątny zawsze wyrównuje LUW, od osi układu globalnego. Wyrównany LUW na liście <Keyword command="UCS" id="Previous" /> polecenia <Command id="UCS" />.

## Questions

### Jak zapisać widok w AutoCADzie?

Wpisz <Command id="-VIEW" />, potem <Keyword id="Save" /> i nazwę: widok z ekranu zostaje zachowany razem z jego LUW. <Command id="-VIEW" />, <Keyword id="Restore" /> i nazwa przywracają go. <Keyword id="Window" /> zapisuje zamiast tego fragment widoku wskazany dwoma narożnikami.

### Jak uzyskać widok izometryczny w AutoCADzie?

Wpisz <Command id="-VIEW" />, potem <Keyword id="SWiso" /> dla izometrii południowo-zachodniej; <Keyword id="SEiso" />, <Keyword id="NEiso" /> i <Keyword id="NWiso" /> dają trzy pozostałe narożniki. Albo wybierz Izometryczny SW w kontrolce widoku w lewym górnym rogu lub kliknij górny narożnik ViewCube. Polecenie <Command id="VSCURRENT" /> z opcją <Keyword command="VSCURRENT" id="Hidden" /> ukrywa krawędzie z tyłu.

### Jakie polecenie daje widok z góry?

<Command id="-VIEW" />, potem <Keyword id="Top" />, które ustawia też LUW na osie układu globalnego. Polecenie <Command id="PLAN" /> pokazuje natomiast z góry bieżący LUW i pozostawia go bez zmian.

### Dlaczego LUW zmienił się po widoku z przodu?

Widok prostokątny obraca LUW przodem do ciebie, aby to, co rysujesz, leżało na ekranie; zapisany widok przywraca LUW, z którym go zapisano. <Command id="UCS" /> i Enter wracają do układu globalnego; <Command id="U" /> cofa widok razem z jego LUW.

### Gdzie jest Menedżer widoków?

WIDOK uruchamia <Command id="-VIEW" /> w wierszu polecenia: nie ma Menedżera widoków, ale widoki nazwane są dostępne: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> i <Keyword id="?" /> do ich wypisania.
