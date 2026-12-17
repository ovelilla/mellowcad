---
title: "Comando VISTA (VIEW) in AutoCAD"
metaTitle: "VISTA AutoCAD: viste con nome e assonometriche"
description: "Come VISTA (VIEW, V, -VIEW) di AutoCAD memorizza e richiama le viste con nome e passa alle ortogonali e alle assonometriche, con il loro UCS. Provalo online."
figure: "Un blocco a gradini disegnato in pianta: -VIEW e SW assonometrica, e lo si vede da sud-ovest e dall'alto, nello stile visivo Nascosto."
sourceHash: "6fdc0c0810f8"
---

VISTA (VIEW) porta la vista su una delle dieci viste predefinite di AutoCAD, sei ortogonali, che guardano frontalmente un lato del modello, e quattro assonometriche, che guardano dall'alto da uno spigolo, e conserva viste tue con un nome, per tornarci. Nulla nel disegno si muove. VISTA esegue <Command id="-VIEW" />, la forma da riga di comando: la sua prima richiesta elenca <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> e <Keyword id="Window" />, e accetta anche subito il nome di una vista predefinita, come gli risponde il menu di AutoCAD: <Command id="-VIEW" />, poi <Keyword id="SWiso" />. Ogni vista predefinita inquadra l'intero disegno e segnala <Message id="regeneratingModel" />.

Il controllo vista in alto a sinistra del disegno elenca le stesse dieci viste ed esegue <Command id="-VIEW" />, e anche le facce e gli angoli del ViewCube passano a esse, lasciando l'UCS com'è. Ogni VISTA è un passo di annullamento, quindi <Command id="U" /> ripristina la vista, con l'UCS che aveva impostato, e annulla una vista memorizzata o cancellata. Le viste con nome sono salvate nel disegno, e nella tabella delle viste di un DXF. Digitato con un apostrofo all'interno di un altro comando, memorizza ed elenca, e richiama una vista che guarda nella stessa direzione; una che ruota la vista rifiuta con <Message id="requiresRegen" />. Il 3D di MellowCAD è fatto solo di solidi, ed è ancora parziale.

## Options

### ?

Elenca le viste memorizzate, per nome: Invio le elenca tutte, oppure digita nomi e caratteri jolly (`*`, `?`), separati da virgole. Ognuna è seguita da `m`, per lo spazio modello, e quando nessuna corrisponde segnala <Message id="noMatchingViews" />.

### Delete

Cancella le viste che nomini: nomi e caratteri jolly, separati da virgole, maiuscoli o minuscoli. Non dice nulla, o <Message id="noMatchingViewNames" /> quando nessuna corrisponde; Invio non cancella nulla.

### Orthographic

Chiede il lato da guardare, <Keyword id="Top" /> per impostazione predefinita, quindi Invio lì dà la pianta: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> o <Keyword id="Right" />. Ognuna è in posizione verticale: Alto mostra X a destra e Y in alto, Fronte X a destra e Z in alto, e Basso, visto da sotto, X a sinistra. Digitato alla prima richiesta, ogni lato funziona senza l'opzione.

Ognuna ruota anche l'UCS perché sia rivolto verso di te, dagli assi globali qualunque fosse l'UCS, con la sua origine in `0,0,0`, come fa l'opzione ortogonale di <Command id="UCS" />: dopo Fronte il suo piano XY è il fronte, quindi ciò che disegni giace piatto sullo schermo, e l'UCS si chiama `*FRONT*`. Dopo Alto ha gli assi globali, e si chiama `*TOP*`.

### Restore

Richiama una vista memorizzata per nome, maiuscolo o minuscolo: da dove guardava, la sua torsione, il suo centro e la sua altezza e larghezza, adattate alla finestra com'è ora. Richiama anche l'UCS memorizzato con essa e il suo stile visivo, salvo che uno stile 3D lascia Wireframe 2D com'è. Un nome non memorizzato viene rifiutato e richiesto di nuovo, e un carattere jolly segnala <Message id="invalidViewName" />.

### Save

Memorizza la vista sullo schermo con un nome, con l'UCS e lo stile visivo, e segnala <Message id="viewUcsSaved" />. Un nome già memorizzato chiede se sostituirlo, e per impostazione predefinita non lo sostituisce. Un nome con un carattere jolly, `<`, `>` o le virgolette segnala <Message id="invalidViewName" /> e viene richiesto di nuovo; Invio non memorizza nulla.

### sEttings

Elencata come in AutoCAD, ma non ancora disponibile: segnala <Message id="invalidOptionKeyword" />.

### Window

Memorizza una finestra della vista con un nome, senza mostrarla: dai il nome, poi due angoli opposti. Una vista memorizzata così non conserva l'UCS, e sostituisce senza chiedere una vista con quel nome. Invio o una risposta sbagliata a un angolo segnala <Message id="invalidWindowSpecification" /> e ricomincia la finestra.

### SWiso

Assonometrica sud-ovest: guarda dall'alto dallo spigolo davanti e a sinistra, vedendo il fronte, il lato sinistro e la sommità. L'UCS resta com'è. È la vista della sessione.

### SEiso

Assonometrica sud-est: guarda dall'alto dallo spigolo davanti e a destra, vedendo il fronte, il lato destro e la sommità. L'UCS resta com'è.

### NEiso

Assonometrica nord-est: guarda dall'alto dallo spigolo dietro e a destra, vedendo il retro, il lato destro e la sommità. L'UCS resta com'è.

### NWiso

Assonometrica nord-ovest: guarda dall'alto dallo spigolo dietro e a sinistra, vedendo il retro, il lato sinistro e la sommità. L'UCS resta com'è.

## Missing

<Keyword id="sEttings" />: lo sfondo di una vista, l'istantanea layer, la categoria, la sezione 3D, uno stile visivo a parte, e se una vista conserva l'UCS (sempre, qui). Gestione viste, che VISTA apre in AutoCAD. Le viste prospettiche. Senza nulla disegnato, una vista predefinita mantiene lo zoom dove AutoCAD inquadra i limiti del disegno. UCSORTHO e UCSBASE come variabili: una vista ortogonale allinea sempre l'UCS, dagli assi globali. L'UCS allineato nell'elenco <Keyword command="UCS" id="Previous" /> di <Command id="UCS" />.

## Questions

### Come si salva una vista in AutoCAD?

Digita <Command id="-VIEW" />, poi <Keyword id="Save" /> e un nome: la vista sullo schermo viene conservata, con il suo UCS. <Command id="-VIEW" />, <Keyword id="Restore" /> e il nome la richiamano. <Keyword id="Window" /> memorizza invece una finestra della vista, scelta con due angoli.

### Come si ottiene una vista assonometrica in AutoCAD?

Digita <Command id="-VIEW" />, poi <Keyword id="SWiso" /> per l'assonometrica sud-ovest; <Keyword id="SEiso" />, <Keyword id="NEiso" /> e <Keyword id="NWiso" /> danno gli altri tre spigoli. Oppure scegli SO assonometrica nel controllo vista in alto a sinistra, o clicca un angolo superiore del ViewCube. <Command id="VSCURRENT" /> con <Keyword command="VSCURRENT" id="Hidden" /> nasconde gli spigoli dietro.

### Qual è il comando per la vista dall'alto?

<Command id="-VIEW" />, poi <Keyword id="Top" />, che imposta anche l'UCS sugli assi globali. <Command id="PLAN" /> guarda invece dall'alto l'UCS corrente, e lo lascia com'è.

### Perché il mio UCS è cambiato dopo una vista frontale?

Una vista ortogonale ruota l'UCS perché sia rivolto verso di te, così ciò che disegni giace sullo schermo; una vista memorizzata richiama l'UCS con cui era stata memorizzata. <Command id="UCS" /> e Invio tornano a Globale; <Command id="U" /> annulla la vista e il suo UCS insieme.

### Dov'è Gestione viste?

VISTA esegue <Command id="-VIEW" /> alla riga di comando: non c'è Gestione viste, ma le viste con nome ci sono: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> e <Keyword id="?" /> per elencarle.
