---
title: "Comando PREMTRASC (PRESSPULL) in AutoCAD"
description: "Come funziona PREMTRASC (PRESSPULL) di AutoCAD in italiano: un oggetto chiuso, un'area delimitata o la faccia di un solido, prompt per prompt. Provalo online."
figure: "L'area tra un rettangolo e un cerchio premuta di 8 verso il basso: una piastra con un foro, vista da sud-est nello stile visivo Nascosto."
sourceHash: "1f06a970bb0e"
---

PREMTRASC (PRESSPULL) estrude ciò che clicchi: un oggetto chiuso, un'area racchiusa da oggetti attorno al clic o una faccia piana di un solido 3D. Clicca, poi digita l'altezza oppure muovi il cursore e clicca: un'altezza positiva trascina, una negativa preme. Un oggetto chiuso o un'area diventa un nuovo solido, lo stesso che farebbe <Command id="EXTRUDE" />, e gli oggetti restano; le isole di un'area sono fori al suo interno, come nella sessione. Una faccia aggiunge il suo prisma al solido o lo toglie: la faccia superiore di un parallelepipedo, trascinata, lo rende più alto. La richiesta si ripresenta per il clic successivo fino a Invio, e l'intera serie è un solo passaggio di annullamento.

Tieni premuto Ctrl e si illumina la faccia che un clic selezionerebbe; Ctrl+clic esegue invece l'offset di quella faccia, con le facce adiacenti prolungate fino a raggiungerla, così un lato inclinato mantiene la sua inclinazione. Come in AutoCAD, PREMTRASC funziona a clic: un numero o un punto digitato alla prima richiesta riceve come risposta <Message id="presspullClick" />, e la richiesta viene riproposta.

## Options

### Multiple

Alla richiesta dell'altezza, o della distanza di offset: continua a cliccare per aggiungere altri elementi, oggetti chiusi e aree oppure facce di uno stesso solido, poi premi Invio, e un'unica altezza vale per tutti. Una faccia cliccata dopo un oggetto o un'area viene scartata.

## Missing

La faccia piana di un solido ottenuto con lo sweep (SWEEP), che viene rifiutata. Una faccia curva, di cui AutoCAD esegue l'offset: qui il clic non trova alcuna faccia. Un offset le cui facce adiacenti sono coni, sfere o tori, oppure piani e facce curve insieme, o che spingerebbe una faccia attraverso quella opposta: il solido resta com'era. Le aree che IMPRINT e IMPLIEDFACE creano su una faccia, e Ctrl+Maiusc+E. Un oggetto aperto, che AutoCAD estrude in una superficie: le superfici non ci sono ancora. Durante il trascinamento l'anteprima mostra il prisma della faccia o il nuovo solido, non il solido come sarà, e una faccia si illumina solo con Ctrl. Un'area delimitata fuori dal piano dell'UCS non è stata verificata.

## Questions

### Qual è la differenza tra PREMTRASC ed ESTRUDI?

<Command id="EXTRUDE" /> prende gli oggetti chiusi che selezioni, li cancella come stabilisce DELOBJ e offre una direzione, un angolo di rastremazione e un'espressione. PREMTRASC prende dei clic, un oggetto chiuso, l'area dentro più oggetti o una faccia di un solido, che aggiunge a quel solido o da cui sottrae, e conserva gli oggetti. Partendo da un oggetto, i due comandi creano lo stesso solido.

### Come si estrude la faccia di un solido?

Avvia PREMTRASC, clicca la faccia e indica la distanza: una positiva la trascina verso l'esterno e il solido cresce, una negativa la preme verso l'interno. Tieni premuto Ctrl mentre clicchi per eseguire invece l'offset della faccia. Per ora solo facce piane.

### Perché PREMTRASC non funziona?

Vuole un clic su qualcosa di chiuso. PREMTRASC risponde con <Message id="presspullClick" /> a un numero o a un punto digitato alla prima richiesta, a un clic su un oggetto aperto o su una faccia curva, e chiede di nuovo. Clicca su un oggetto chiuso, dentro un'area che gli oggetti chiudono in pianta o su una faccia piana di un solido.

### Esiste un alias per PREMTRASC?

Non ha alias: digita PREMTRASC, oppure `_PRESSPULL` in qualsiasi lingua di AutoCAD. Ctrl+Maiusc+E, la combinazione di tasti di AutoCAD per questo comando, non è ancora disponibile.
