---
title: "Befehl AUSSCHNT (VIEW) in AutoCAD"
metaTitle: "AUSSCHNT in AutoCAD: benannte und ISO-Ansichten"
description: "So speichert AutoCADs AUSSCHNT (VIEW, -VIEW) benannte Ansichten, holt sie zurück und wechselt in die orthogonalen und isometrischen, samt BKS. Online testen."
figure: "Ein gestufter Block im Grundriss: -AUSSCHNT und ISO-Ansicht SW, und er wird von Südwesten und von oben gesehen, im visuellen Stil Verdeckt."
sourceHash: "6fdc0c0810f8"
---

AUSSCHNT (VIEW) dreht die Ansicht in eine der zehn voreingestellten Ansichten von AutoCAD, sechs orthogonale, die frontal auf eine Seite des Modells blicken, und vier isometrische, die von einer Ecke herabblicken, und behält Ihre eigenen Ansichten unter einem Namen, um zu ihnen zurückzukehren. In der Zeichnung bewegt sich nichts. AUSSCHNT startet <Command id="-VIEW" />, die Befehlszeilenform: Ihre erste Eingabeaufforderung listet <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> und <Keyword id="Window" /> auf, und sie nimmt auch gleich den Namen einer voreingestellten Ansicht entgegen, wie AutoCADs Menüs es beantworten: <Command id="-VIEW" />, dann <Keyword id="SWiso" />. Jede voreingestellte Ansicht zeigt die gesamte Zeichnung und meldet <Message id="regeneratingModel" />.

Die Ansichtssteuerung oben links in der Zeichnung listet dieselben zehn Ansichten auf und startet <Command id="-VIEW" />, und auch die Flächen und Ecken des ViewCube drehen in sie, wobei das BKS bleibt, wie es ist. Jeder AUSSCHNT ist ein Schritt, den <Command id="U" /> zurücknimmt, samt dem BKS, das er gesetzt hat, und ebenso eine gespeicherte oder gelöschte Ansicht. Die benannten Ansichten werden in der Zeichnung gespeichert, und in der Ansichtstabelle einer DXF-Datei. Mit Apostroph innerhalb eines anderen Befehls getippt, speichert er und listet auf, und er holt eine Ansicht, die in dieselbe Richtung blickt; eine, die die Ansicht dreht, weist er mit <Message id="requiresRegen" /> ab. MellowCADs 3D besteht nur aus Volumenkörpern und ist noch unvollständig.

## Options

### ?

Listet die gespeicherten Ansichten nach Namen auf: Die Eingabetaste listet alle auf, oder geben Sie Namen und Platzhalter (`*`, `?`) ein, durch Kommas getrennt. Jede steht mit `M` für den Modellbereich, und wenn keine passt, meldet er <Message id="noMatchingViews" />.

### Delete

Löscht die Ansichten, die Sie nennen: Namen und Platzhalter, durch Kommas getrennt, gleich in welcher Schreibung. Er meldet nichts, oder <Message id="noMatchingViewNames" />, wenn keine passt; die Eingabetaste löscht nichts.

### Orthographic

Fragt nach der Seite, auf die geblickt wird, standardmäßig <Keyword id="Top" />, sodass die Eingabetaste dort die Draufsicht ergibt: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> oder <Keyword id="Right" />. Jede steht aufrecht: Top zeigt X nach rechts und Y nach oben, Front X nach rechts und Z nach oben, und Bottom, von unten gesehen, X nach links. Bei der ersten Eingabeaufforderung getippt, funktioniert jede Seite auch ohne die Option.

Jede dreht außerdem das BKS so, dass es Ihnen zugewandt ist, aus den Achsen des Weltkoordinatensystems, wie auch immer das BKS vorher stand, mit seinem Ursprung bei `0,0,0`, wie es die orthogonale Option von <Command id="UCS" /> tut: Nach Front ist seine XY-Ebene die Vorderseite, sodass das, was Sie zeichnen, flach auf dem Bildschirm liegt, und das BKS heißt `*FRONT*`. Nach Top hat es die Achsen des WKS und heißt `*TOP*`.

### Restore

Holt eine gespeicherte Ansicht über ihren Namen zurück, gleich in welcher Schreibung: von wo sie blickte, ihre Drehung, ihre Mitte sowie ihre Höhe und Breite, eingepasst in das Fenster, wie es jetzt ist. Er holt auch das mit ihr gespeicherte BKS und ihren visuellen Stil zurück, nur dass ein 3D-Stil 2D-Drahtkörper unverändert lässt. Ein nicht gespeicherter Name wird abgelehnt und erneut erfragt, und ein Platzhalter meldet <Message id="invalidViewName" />.

### Save

Speichert die Ansicht auf dem Bildschirm unter einem Namen, mit dem BKS und dem visuellen Stil, und meldet <Message id="viewUcsSaved" />. Ein bereits gespeicherter Name fragt, ob er ersetzt werden soll, standardmäßig nicht. Ein Name mit Platzhalter, `<`, `>` oder Anführungszeichen meldet <Message id="invalidViewName" /> und wird erneut erfragt; die Eingabetaste speichert nichts.

### sEttings

Aufgelistet wie in AutoCAD, aber hier noch nicht vorhanden: AUSSCHNT meldet <Message id="invalidOptionKeyword" />.

### Window

Speichert ein Fenster der Ansicht unter einem Namen, ohne es zu zeigen: Geben Sie den Namen ein, dann zwei gegenüberliegende Ecken. Eine so gespeicherte Ansicht behält kein BKS und ersetzt eine Ansicht dieses Namens ohne Rückfrage. Die Eingabetaste oder eine falsche Antwort bei einer Ecke meldet <Message id="invalidWindowSpecification" /> und beginnt das Fenster von vorn.

### SWiso

Isometrie Südwest: blickt von der Ecke vorn links herab und sieht die Vorderseite, die linke Seite und die Oberseite. Das BKS bleibt, wie es ist. Es ist die Ansicht der Sitzung.

### SEiso

Isometrie Südost: blickt von der Ecke vorn rechts herab und sieht die Vorderseite, die rechte Seite und die Oberseite. Das BKS bleibt, wie es ist.

### NEiso

Isometrie Nordost: blickt von der Ecke hinten rechts herab und sieht die Rückseite, die rechte Seite und die Oberseite. Das BKS bleibt, wie es ist.

### NWiso

Isometrie Nordwest: blickt von der Ecke hinten links herab und sieht die Rückseite, die linke Seite und die Oberseite. Das BKS bleibt, wie es ist.

## Missing

<Keyword id="sEttings" />: der Hintergrund einer Ansicht, ihr Layerschnappschuss, ihre Kategorie, ihr Liveschnitt, ein eigener visueller Stil und ob eine Ansicht das BKS behält (hier immer). Der Ansichts-Manager, den AUSSCHNT in AutoCAD öffnet. Perspektivische Ansichten. Bei leerer Zeichnung behält eine voreingestellte Ansicht den Zoom, bei dem AutoCAD die Zeichnungsgrenzen zeigt. UCSORTHO und UCSBASE als Variablen: Eine orthogonale Ansicht richtet das BKS immer aus, ausgehend von den Achsen des WKS. Das ausgerichtete BKS in der Liste der Option <Keyword command="UCS" id="Previous" /> von <Command id="UCS" />.

## Questions

### Wie speichere ich in AutoCAD eine Ansicht?

Geben Sie <Command id="-VIEW" /> ein, dann <Keyword id="Save" /> und einen Namen: Die Ansicht auf dem Bildschirm wird behalten, samt ihrem BKS. <Command id="-VIEW" />, <Keyword id="Restore" /> und der Name holen sie zurück. <Keyword id="Window" /> speichert stattdessen ein Fenster der Ansicht, über zwei Ecken gewählt.

### Wie bekomme ich in AutoCAD eine isometrische Ansicht?

Geben Sie <Command id="-VIEW" /> ein, dann <Keyword id="SWiso" /> für die Isometrie Südwest; <Keyword id="SEiso" />, <Keyword id="NEiso" /> und <Keyword id="NWiso" /> ergeben die anderen drei Ecken. Oder wählen Sie ISO-Ansicht SW in der Ansichtssteuerung oben links, oder klicken Sie auf eine obere Ecke des ViewCube. <Command id="VSCURRENT" /> mit <Keyword command="VSCURRENT" id="Hidden" /> blendet die Kanten dahinter aus.

### Welcher Befehl ergibt die Draufsicht?

<Command id="-VIEW" />, dann <Keyword id="Top" />, was auch das BKS auf die Achsen des WKS setzt. <Command id="PLAN" /> blickt stattdessen auf das aktuelle BKS herab und lässt es, wie es ist.

### Warum hat sich mein BKS nach einer Vorderansicht geändert?

Eine orthogonale Ansicht dreht das BKS so, dass es Ihnen zugewandt ist, damit das, was Sie zeichnen, auf dem Bildschirm liegt; eine gespeicherte Ansicht holt das BKS zurück, mit dem sie gespeichert wurde. <Command id="UCS" /> und die Eingabetaste gehen zurück zum WKS; <Command id="U" /> nimmt die Ansicht und ihr BKS zusammen zurück.

### Wo ist der Ansichts-Manager?

AUSSCHNT startet <Command id="-VIEW" /> in der Befehlszeile: Es gibt keinen Ansichts-Manager, aber die benannten Ansichten sind da: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> und <Keyword id="?" />, um sie aufzulisten.
