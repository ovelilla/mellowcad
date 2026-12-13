---
title: "Comanda LEADER în AutoCAD: linie de indicație cu text"
metaTitle: "LEADER (LEAD) în AutoCAD: linie de indicație"
description: "LEADER (LEAD) din AutoCAD: linia de indicație de la săgeată la text, segmentul orizontal, formatul, diferența față de MLEADER. Încercați-o gratuit în browser."
figure: "O gaură și nota ei: LEADER de pe circumferința cercului, două puncte, apoi două rânduri de text; ultimul segment urcă, așa că un segment orizontal îl leagă de text."
sourceHash: "3e9e26bfe826"
---

Comanda LEADER (linie de indicație) trasează o linie de la o săgeată la o notă. Indicați punctul de start, unde vine săgeata, apoi câte puncte doriți; de la al doilea încolo, solicitarea propune <Keyword id="Annotation" />, pe care o alege și Enter, <Keyword id="Format" /> și <Keyword id="Undo" />. Enter la primele două puncte încheie comanda fără să deseneze nimic. Tastați apoi nota rând cu rând, cu Enter după fiecare, și Enter pe un rând gol ca să terminați: linia de indicație și textul ei, un text multilinie, sunt create împreună într-un singur pas, pe stratul curent, cu culoarea, tipul de linie și grosimea de linie curente.

Textul își ia înălțimea, distanța față de linie și poziția din stilul de cotare curent: după capătul liniei de indicație, sau înaintea lui când linia vine din dreapta, și deasupra ultimului segment, care continuă pe sub text. Când ultimul segment urcă mai mult de 15° față de orizontală, LEADER adaugă un segment orizontal (hook), o linie scurtă orizontală cât săgeata de lungă, care se termină în punctul indicat. Săgeata este cea închisă și plină, desenată doar când primul segment are cel puțin dublul lungimii ei.

Linia de indicație își urmează textul: mutați, rotiți sau scalați textul și capătul liniei merge cu el, segmentul orizontal fiind calculat din nou; ștergeți textul și linia rămâne, fără segment orizontal. O linie de indicație și textul ei copiate împreună rămân o pereche. Manipulatoarele liniei de indicație sunt în punctele ei; paleta „Proprietăți” arată tipul, mărimea săgeții, distanța și poziția textului și scara ei.

## Options

### Annotation

Cere textul, rând cu rând. Enter la primul rând cere în schimb alt tip de adnotare: <Keyword id="Mtext" /> (valoarea implicită) deschide editorul de text la capătul liniei de indicație, unde Enter trece la un rând nou, iar Ctrl+Enter sau un clic în afară termină; <Keyword id="Copy" /> pune la capăt o copie a unui text multilinie, a unui text pe o singură linie sau a unei referințe de bloc pe care o selectați, refuzând orice altceva cu <Message id="leaderCopyRefused" />; <Keyword id="None" /> desenează doar linia de indicație.

### Format

Stabilește cum este desenată linia de indicație, apoi revine la puncte: <Keyword id="Spline" /> o face o curbă netedă prin puncte, <Keyword id="STraight" /> din nou segmente drepte, <Keyword id="Arrow" /> pune săgeata înapoi, iar <Keyword id="None" /> o omite. Enter păstrează formatul așa cum este.

### Undo

Anulează ultimul punct și îl cere din nou. La al doilea punct nu este nimic de anulat, iar <Message id="invalidInputCapital" /> spune asta.

## Missing

Adnotările Tolerance și Block: MellowCAD nu are obiect de toleranță geometrică, iar un bloc nu se inserează din interiorul comenzii LEADER, așa că solicitarea de opțiuni listează Copy, None și Mtext. Celelalte săgeți în afară de cea închisă și plină, precum și culoarea și grosimea de linie proprii ale liniei de indicație din stilul de cotare. QLEADER și MLEADER, linia de indicație rapidă și linia de indicație multiplă, nu există încă: liniile de indicație multiple dintr-un DXF se deschid și se salvează din nou, dar nicio comandă nu creează una și nu îi editează liniile.

## Questions

### Care este aliasul comenzii LEADER în AutoCAD?

`LEAD`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_LEADER` în orice limbă a AutoCAD-ului.

### Care este diferența dintre LEADER și MLEADER?

LEADER este comanda mai veche: o linie de indicație și un text separat, pe care linia îl urmează. MLEADER, pe care AutoCAD o recomandă acum, creează un singur obiect de tip linie de indicație multiplă, cu stiluri proprii și mai multe linii de indicație spre aceeași notă. MellowCAD are LEADER; deschide și salvează atât liniile de indicație, cât și liniile de indicație multiple ale unui fișier DXF, dar nu are MLEADER ca să creeze sau să editeze una.

### Cum fac o linie de indicație cu text în AutoCAD?

Rulați LEADER, indicați punctul spre care arată, apoi locul unde trebuie să fie textul, apăsați Enter și tastați textul, rând cu rând. Enter pe un rând gol termină. Enter la primul rând dă în schimb celelalte adnotări, printre ele editorul de text.

### Cum schimb mărimea săgeții liniei de indicație?

Selectați linia de indicație și schimbați „Mărime săgeată” în paleta „Proprietăți”, ceea ce se aplică doar acelei linii; sau schimbați mărimea săgeții în stilul de cotare, pe care o urmează fiecare linie de indicație cu acel stil. Lungimea segmentului orizontal urmează și ea mărimea săgeții.

### De ce linia de indicație nu are săgeată?

Fie None din Format a omis-o, fie primul segment este mai scurt decât dublul mărimii săgeții, caz în care nici AutoCAD nu desenează săgeata. Indicați al doilea punct mai departe de primul sau setați o mărime mai mică a săgeții.
