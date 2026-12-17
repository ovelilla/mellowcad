---
title: "Commande VUE (VIEW) dans AutoCAD"
metaTitle: "VUE dans AutoCAD : vues nommées et isométriques"
description: "Comment VUE (VIEW, alias VU, -VUE) d'AutoCAD enregistre et rappelle les vues nommées et passe aux vues orthogonales et isométriques, avec leur SCU. Essayez-le."
figure: "Une pièce en gradins dessinée en plan : -VUE et Isométrique orientée S-O, et elle est vue du sud-ouest et d'en haut, dans le style visuel Masqué."
sourceHash: "6fdc0c0810f8"
---

VUE (VIEW) oriente la vue vers l'une des dix vues prédéfinies d'AutoCAD, six vues orthogonales, qui regardent un côté du modèle de face, et quatre vues isométriques, qui regardent vers le bas depuis un coin, et garde vos propres vues sous un nom, pour y revenir. Rien ne bouge dans le dessin. VUE lance <Command id="-VIEW" />, la forme en ligne de commande : sa première invite propose <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> et <Keyword id="Window" />, et elle accepte aussi directement le nom d'une vue prédéfinie, comme y répondent les menus d'AutoCAD : <Command id="-VIEW" />, puis <Keyword id="SWiso" />. Chaque vue prédéfinie cadre tout le dessin et affiche <Message id="regeneratingModel" />.

Les contrôles de la vue, en haut à gauche du dessin, listent les mêmes dix vues et lancent <Command id="-VIEW" />, et les faces et les coins du ViewCube y mènent aussi, en laissant le SCU tel quel. Chaque VUE est une étape d'annulation : <Command id="U" /> défait donc la vue, avec le SCU qu'elle a fixé, et défait une vue enregistrée ou supprimée. Les vues nommées sont enregistrées dans le dessin, et dans la table des vues d'un DXF. Tapée avec une apostrophe à l'intérieur d'une autre commande, elle enregistre et liste, et rappelle une vue qui regarde dans la même direction ; celle qui oriente la vue autrement refuse avec <Message id="requiresRegen" />. La 3D de MellowCAD ne connaît que les solides et reste partielle.

## Options

### ?

Liste les vues enregistrées, par nom : Entrée les liste toutes, ou tapez des noms et des caractères génériques (`*`, `?`), séparés par des virgules. Chacune est suivie de `o`, pour l'espace objet, et quand aucune ne correspond elle affiche <Message id="noMatchingViews" />.

### Delete

Supprime les vues que vous nommez : des noms et des caractères génériques, séparés par des virgules, majuscules ou minuscules. Elle n'affiche rien, ou <Message id="noMatchingViewNames" /> quand aucune ne correspond ; Entrée ne supprime rien.

### Orthographic

Demande le côté à regarder, <Keyword id="Top" /> par défaut, si bien qu'Entrée y donne la vue en plan : <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> ou <Keyword id="Right" />. Chacune est droite : la vue Haut montre X vers la droite et Y vers le haut, la vue Avant X vers la droite et Z vers le haut, et la vue Bas, vue d'en dessous, X vers la gauche. Tapé à la première invite, chaque côté fonctionne sans l'option.

Chacune oriente aussi le SCU face à vous, à partir des axes du SCG quel qu'ait été le SCU, avec son origine en `0,0,0`, comme le fait l'option orthogonale de <Command id="UCS" /> : après Avant, son plan XY est la face avant, si bien que ce que vous dessinez se trouve à plat sur l'écran, et le SCU s'appelle `*AVANT*`. Après Haut, il a les axes du SCG, et s'appelle `*HAUT*`.

### Restore

Rappelle une vue enregistrée par son nom, majuscules ou minuscules : d'où elle regardait, son basculement, son centre, sa hauteur et sa largeur, ajustées à la fenêtre telle qu'elle est maintenant. Elle rappelle aussi le SCU enregistré avec elle, et son style visuel, sauf qu'un style 3D laisse Filaire 2D tel quel. Un nom non enregistré est refusé et demandé à nouveau, et un caractère générique affiche <Message id="invalidViewName" />.

### Save

Enregistre la vue à l'écran sous un nom, avec le SCU et le style visuel, et affiche <Message id="viewUcsSaved" />. Un nom déjà enregistré demande s'il faut le remplacer, ce qu'il ne fait pas par défaut. Un nom avec un caractère générique, `<`, `>` ou un guillemet affiche <Message id="invalidViewName" /> et est demandé à nouveau ; Entrée n'enregistre rien.

### sEttings

Proposée comme dans AutoCAD, mais pas encore là : elle affiche <Message id="invalidOptionKeyword" />.

### Window

Enregistre une fenêtre de la vue sous un nom, sans l'afficher : donnez le nom, puis deux coins opposés. Une vue enregistrée ainsi ne garde pas de SCU, et remplace sans demander une vue du même nom. Entrée ou une mauvaise réponse à un coin affiche <Message id="invalidWindowSpecification" /> et reprend la fenêtre depuis le début.

### SWiso

Isométrique sud-ouest : regarde vers le bas depuis le coin avant gauche, en voyant l'avant, le côté gauche et le dessus. Le SCU reste tel quel. C'est la vue de la figure.

### SEiso

Isométrique sud-est : regarde vers le bas depuis le coin avant droit, en voyant l'avant, le côté droit et le dessus. Le SCU reste tel quel.

### NEiso

Isométrique nord-est : regarde vers le bas depuis le coin arrière droit, en voyant l'arrière, le côté droit et le dessus. Le SCU reste tel quel.

### NWiso

Isométrique nord-ouest : regarde vers le bas depuis le coin arrière gauche, en voyant l'arrière, le côté gauche et le dessus. Le SCU reste tel quel.

## Missing

<Keyword id="sEttings" /> : l'arrière-plan d'une vue, son cliché des calques, sa catégorie, sa coupe 3D, un style visuel à part, et si une vue garde le SCU (toujours, ici). Le Gestionnaire de vues, que VUE ouvre dans AutoCAD. Les vues en perspective. Sans rien de dessiné, une vue prédéfinie garde le zoom, là où AutoCAD cadre les limites du dessin. UCSORTHO et UCSBASE comme variables : une vue orthogonale aligne toujours le SCU, à partir des axes du SCG. Le SCU aligné dans la liste <Keyword command="UCS" id="Previous" /> de <Command id="UCS" />.

## Questions

### Comment enregistrer une vue dans AutoCAD ?

Tapez <Command id="-VIEW" />, puis <Keyword id="Save" /> et un nom : la vue à l'écran est gardée, avec son SCU. <Command id="-VIEW" />, <Keyword id="Restore" /> et le nom la rappellent. <Keyword id="Window" /> enregistre plutôt une fenêtre de la vue, désignée par deux coins.

### Comment avoir une vue isométrique dans AutoCAD ?

Tapez <Command id="-VIEW" />, puis <Keyword id="SWiso" /> pour l'isométrique sud-ouest ; <Keyword id="SEiso" />, <Keyword id="NEiso" /> et <Keyword id="NWiso" /> donnent les trois autres coins. Ou choisissez Isométrique orientée S-O dans les contrôles de la vue, en haut à gauche, ou cliquez sur un coin supérieur du ViewCube. <Command id="VSCURRENT" /> avec <Keyword command="VSCURRENT" id="Hidden" /> masque les arêtes situées derrière.

### Quelle est la commande de la vue de dessus ?

<Command id="-VIEW" />, puis <Keyword id="Top" />, qui met aussi le SCU sur les axes du SCG. <Command id="PLAN" /> regarde au contraire le SCU courant à la verticale, et le laisse tel quel.

### Pourquoi mon SCU a-t-il changé après une vue de face ?

Une vue orthogonale oriente le SCU face à vous, pour que ce que vous dessinez se trouve dans le plan de l'écran ; une vue enregistrée rappelle le SCU avec lequel elle a été enregistrée. <Command id="UCS" /> puis Entrée ramènent au SCG ; <Command id="U" /> défait la vue et son SCU ensemble.

### Où est le Gestionnaire de vues ?

VUE lance <Command id="-VIEW" /> sur la ligne de commande : il n'y a pas de Gestionnaire de vues, mais les vues nommées sont là : <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> et <Keyword id="?" /> pour les lister.
