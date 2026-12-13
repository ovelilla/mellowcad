---
title: "Comanda LAYER în AutoCAD: gestionarea straturilor (layere)"
metaTitle: "LAYER (LA) în AutoCAD: gestionarea straturilor"
description: "Cum funcționează LAYER (LA) din AutoCAD: „Manager proprietăți straturi”, strat nou, ștergere, strat curent, dezactivat, blocat. Încercați-o gratuit."
figure: "Trei straturi, fiecare făcut curent înainte de a desena pe el: pereți cu alb, o ușă cu galben, o axă cu roșu și tipul de linie Center."
sourceHash: "e195245adf85"
---

Comanda LAYER (strat) deschide „Manager proprietăți straturi” (Layer Properties Manager), unde straturile unui desen sunt create, denumite și configurate. Ca în AutoCAD, este o paletă, nu o casetă de dialog: rămâne deschisă cât timp desenați, plutind deasupra desenului sau andocată lângă el, până când o închide <Command id="LAYERCLOSE" />, iar tastată cu apostrof în față în interiorul altei comenzi, se deschide fără să încheie acea comandă. Fiecare obiect se află pe un strat, iar culoarea, tipul de linie și grosimea de linie ale lui, când sunt După strat (ByLayer), sunt cele ale stratului. Obiectele noi se plasează pe stratul curent.

Fiecare strat este un rând, cu coloanele în ordinea din AutoCAD: Stare, cu o bifă la stratul curent, apoi Nume, Activat, Blocare, Culoare, Tip de linie și Grosime de linie; rândurile sunt ordonate după nume, iar linia de stare de sub ele le numără. „Strat nou” (New) adaugă un strat cu culoarea, tipul de linie și grosimea de linie ale stratului selectat, cu numele deschis pentru tastare, și lasă stratul curent neschimbat. „Setare ca curent” (Set Current), sau un dublu clic pe un rând, face un strat curent. Un clic pe numele stratului selectat, sau F2, îl redenumește, iar un nume deja folosit sau cu caractere pe care AutoCAD le interzice este refuzat, la fel ca redenumirea stratului 0. „Ștergere strat” (Delete) elimină un strat, dar niciodată stratul 0, stratul curent sau unul care conține obiecte: caseta de dialog „Strat - Nu a fost șters” a AutoCAD-ului spune care dintre ele. Fiecare modificare din manager este un pas pe care U îl anulează, cele consecutive împreună. Cu tastatura în manager, Alt+N, Alt+D și Alt+C sunt „Strat nou”, „Ștergere strat” și „Setare ca curent”, cum spun sfaturile lor ecran, iar tastele săgeți parcurg rândurile și celulele. În linia de comandă, -LAYER face același lucru fără paletă, cu solicitările AutoCAD-ului, și în scripturi.

## Missing

LAYDEL și celelalte instrumente ale panoului „Straturi”: Make Object's Layer Current, Match Layer, Layer Previous și restul, precum și pictogramele de activare, înghețare și blocare din lista lui verticală. Straturile nu pot fi înghețate, iar managerul nu are coloanele Freeze, Plot, Transparency, Plot Style, New VP Freeze și Description, nu permite reordonarea coloanelor sau sortarea după altă coloană, nu are filtre de straturi, arbore sau căutare, stări ale straturilor sau casetă de dialog de setări. Rularea comenzii LAYER nu este un pas de anulare separat. Un strat nou este sortat imediat, pe când AutoCAD îl arată sub cel selectat până la redenumire, iar grosimea de linie a stratului 0 este 0,25 mm, nu Default. LAYLOCKFADECTL nu poate fi tastată: obiectele unui strat blocat sunt mereu estompate la jumătate.

## Questions

### Care este aliasul comenzii LAYER în AutoCAD?

`LA`, apoi Enter sau tasta Spațiu; și `DDLMODES`, iar `_LAYER` în orice limbă a AutoCAD-ului. Deschide „Manager proprietăți straturi”, iar <Command id="LAYERCLOSE" /> îl închide.

### Cum schimb stratul unui obiect în AutoCAD?

Selectați obiectul, apoi alegeți stratul din lista verticală „Straturi” a panglicii (fila „Pornire”): obiectul trece pe el într-un singur pas de anulare, iar stratul curent rămâne cum era. Rândul „Strat” din paleta „Proprietăți” face același lucru. Fără nimic selectat, lista verticală face curent stratul ales.

### Cum șterg un strat în AutoCAD?

Selectați-l în „Manager proprietăți straturi” și apăsați „Ștergere strat”. Stratul 0, stratul curent și un strat care conține obiecte, inclusiv într-o definiție de bloc, nu pot fi șterse: mai întâi ștergeți sau mutați obiectele lui și faceți curent alt strat.

### Care este diferența dintre a dezactiva un strat și a-l bloca?

Un strat dezactivat își ascunde obiectele: ele nu pot fi selectate sau folosite pentru fixare și ies din selecție. Obiectele unui strat blocat rămân vizibile, estompate, și pot fi selectate și folosite pentru fixare, dar nicio comandă nu le modifică: una care le primește le numără și le lasă deoparte. Dezactivarea stratului curent cere mai întâi confirmare, ca în AutoCAD.

### Cum creez un strat nou în AutoCAD?

Apăsați „Strat nou” în „Manager proprietăți straturi” și tastați-i numele: stratul ia culoarea, tipul de linie și grosimea de linie ale celui selectat, pe care le schimbați apoi în rândul lui. Faceți-l curent ca să desenați pe el.
