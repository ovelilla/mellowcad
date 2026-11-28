---
title: "Extruir en AutoCAD: EXTRUSION (EXTRUDE)"
metaTitle: "Extruir en AutoCAD: comando EXTRUSION (EXTRUDE)"
description: "Cómo funciona EXTRUSION (EXTRUDE, alias EXT) de AutoCAD en español: de un perfil 2D cerrado a un sólido 3D, altura, Dirección e Inclinación. Pruébalo gratis."
figure: "Una polilínea cerrada en forma de L extruida 20 hasta un sólido, vista después desde el sureste con el estilo visual Oculto."
sourceHash: "ef16737682ff"
---

EXTRUSION (EXTRUDE en inglés) convierte perfiles 2D cerrados en sólidos 3D: saca cada uno en línea recta de su plano, a la altura que le das. Designa los perfiles —círculos, elipses, polilíneas o splines cerradas, regiones— y pulsa Intro; después escribe la altura o precísala con un punto. La última altura es la opción por defecto de la siguiente ejecución. Cada perfil se convierte en un sólido propio, en la capa actual, y se borra, como indica DELOBJ por defecto. El comando entero es un paso que Deshacer revierte.

El 3D de MellowCAD es solo de sólidos, y aún parcial: un perfil abierto, que AutoCAD convierte en superficie, recibe <Message id="sweepRefusedType" /> y sale del conjunto de selección.

## Options

### MOde

Pide <Keyword id="SOlid" /> o <Keyword id="SUrface" />. <Keyword id="SOlid" /> es la opción por defecto y la única que hay: sin objetos de superficie todavía, <Keyword id="SUrface" /> se rechaza.

### Direction

En lugar de una altura, dos puntos dan la dirección y la longitud: los perfiles se extruyen a lo largo de esa línea, inclinados si ella lo está. Una dirección contenida en el plano del perfil recibe <Message id="directionParallel" />, y el comando termina.

### Path

Pide una trayectoria —una línea, un arco, una polilínea, una polilínea 3D, una elipse o una spline— y barre cada perfil a lo largo de ella allí donde está el perfil: la trayectoria se lleva hasta el perfil desde su extremo más cercano a él, y el perfil no se gira para quedar de cara a ella, así que una trayectoria que sale del perfil en oblicuo da un sólido inclinado. Una trayectoria contenida en el plano del perfil recibe <Message id="sweepCoplanar" />, y el comando termina; lo mismo ocurre con el propio perfil o con un objeto que no es una curva. <Keyword id="Taper" /> pide el ángulo y otra vez la trayectoria, pero una inclinación a lo largo de una trayectoria aún no está hecha: recibe <Message id="extrudeUnable" />. Para poner antes el perfil perpendicular a la trayectoria, ejecuta <Command id="SWEEP" />.

### Taper

Pide un ángulo entre −90 y 90 grados y después otra vez la altura: un ángulo positivo estrecha el sólido a medida que sube; uno negativo lo ensancha. Un círculo que se cierra antes de llegar a la altura acaba en un punto, un cono; un perfil que no admite la inclinación no crea nada.

### Expression

La altura como expresión: `2*3` es 6. Por ahora, solo aritmética.

## Missing

Una inclinación a lo largo de una trayectoria, y una polilínea de ajuste de spline como trayectoria. El modo <Keyword id="SUrface" /> y los perfiles abiertos, de los que AutoCAD hace superficies: aún no hay objetos de superficie. Las caras de los sólidos y las áreas que un clic encuentra dentro de unos objetos, que toma <Command id="PRESSPULL" />. Una inclinación sobre una elipse, una spline o un arco que se une al segmento siguiente en una esquina. Los parámetros y las funciones de <Keyword id="Expression" />. <Command id="EXPLODE" /> de un sólido extruido con lados curvos, que AutoCAD convierte en superficies y regiones. Sus pinzamientos, y su altura y su ángulo de inclinación editados en la paleta Propiedades.

## Questions

### ¿Cómo se llama el comando EXTRUSION en inglés?

EXTRUDE. En AutoCAD en español es EXTRUSION, con el alias `EXT`, y el nombre inglés también funciona en cualquier idioma con un guion bajo delante: `_EXTRUDE`.

### ¿Cómo extruir en AutoCAD 3D?

Dibuja el contorno como un solo objeto cerrado —una polilínea cerrada, un círculo o una región—, ejecuta EXTRUSION, desígnalo, pulsa Intro y escribe la altura. Visto desde arriba, un sólido parece su contorno: gira la vista con el ViewCube, o con <Command id="-VIEW" /> y <Keyword command="VIEW" id="SEiso" />, para verlo en 3D.

### ¿Por qué EXTRUSION no crea un sólido?

El perfil está abierto o se cruza consigo mismo. Una línea, un arco o una polilínea abierta dan una superficie en AutoCAD, y MellowCAD aún no tiene superficies: EXTRUSION dice <Message id="sweepRefusedType" /> y los quita del conjunto de selección; un perfil que se cruza consigo mismo recibe <Message id="sweepSelfIntersecting" />, y también sale. Une las piezas con <Command id="JOIN" />, haz con ellas una región con <Command id="REGION" /> o haz clic dentro de ellas con <Command id="PRESSPULL" />.

### ¿Cómo extruir una forma con un agujero?

Haz de ella una sola región: <Command id="REGION" /> sobre el contorno y el agujero, y después resta con <Command id="SUBTRACT" /> la región del agujero de la del contorno. Extruye esa región y el agujero atraviesa el sólido. O ejecuta <Command id="PRESSPULL" /> y haz clic entre el contorno y el agujero.

### ¿Cómo extruir a lo largo de una trayectoria?

Elige <Keyword id="Path" /> en la solicitud de la altura y designa la trayectoria: el perfil se barre a lo largo de ella desde donde está, inclinado si la trayectoria sale de él en oblicuo. <Command id="SWEEP" /> hace lo mismo, pero antes pone el perfil perpendicular a la trayectoria, y añade una escala y una torsión.
