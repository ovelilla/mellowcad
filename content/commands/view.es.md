---
title: "Vistas en AutoCAD: comando VISTA (VIEW)"
metaTitle: "Vistas guardadas e isométricas: VISTA (VIEW)"
description: "Cómo funciona VISTA (VIEW, alias VI) de AutoCAD en español: guardar y restituir vistas con nombre, las ortogonales, las isométricas y su SCP. Pruébalo."
figure: "Una pieza escalonada dibujada en planta: -VISTA e Isométrica SO, y se ve desde el suroeste y desde arriba, con el estilo visual Oculto."
sourceHash: "6fdc0c0810f8"
---

VISTA (VIEW en inglés) gira la vista hacia una de las diez vistas predefinidas de AutoCAD, seis ortogonales, que miran de frente a un lado del modelo, y cuatro isométricas, que miran hacia abajo desde una esquina, y guarda vistas tuyas con nombre, para volver a ellas. Nada del dibujo se mueve. VISTA ejecuta <Command id="-VIEW" />, la forma de la línea de comando: su primera solicitud ofrece <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> y <Keyword id="Window" />, y también admite directamente el nombre de una vista predefinida, como hacen los menús de AutoCAD: <Command id="-VIEW" /> y después <Keyword id="SWiso" />. Cada vista predefinida encuadra todo el dibujo y dice <Message id="regeneratingModel" />.

Los controles de vista de la esquina superior izquierda del dibujo listan las mismas diez vistas y ejecutan <Command id="-VIEW" />, y las caras y las esquinas del ViewCube también giran hacia ellas, sin cambiar el SCP. Cada VISTA es un paso de deshacer, así que <Command id="U" /> deshace la vista junto con el SCP que fijó, y también una vista guardada o suprimida. Las vistas con nombre se guardan en el dibujo, y en la tabla de vistas de un DXF. Escrito con un apóstrofo dentro de otro comando, guarda, lista y restituye una vista que mira hacia el mismo lado; una que gira la vista se niega con <Message id="requiresRegen" />. El 3D de MellowCAD es solo de sólidos y aún parcial.

## Options

### ?

Lista las vistas guardadas, por nombre: Intro las lista todas, o escribe nombres y comodines (`*`, `?`), separados por comas. Cada una aparece con `M`, de espacio modelo, y si ninguna coincide dice <Message id="noMatchingViews" />.

### Delete

Suprime las vistas que nombres: nombres y comodines, separados por comas, sin distinguir mayúsculas. No dice nada, o <Message id="noMatchingViewNames" /> si ninguna coincide; Intro no suprime nada.

### Orthographic

Pide el lado al que mirar, <Keyword id="Top" /> por defecto, así que Intro ahí da la planta: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> o <Keyword id="Right" />. Todas se ven derechas: Superior muestra X a la derecha e Y arriba, Frontal X a la derecha y Z arriba, e Inferior, vista desde abajo, X a la izquierda. Escrito en la primera solicitud, cada lado funciona sin elegir la opción.

Cada una gira además el SCP para que quede de cara a ti, a partir de los ejes universales sea cual sea el SCP, con su origen en `0,0,0`, como hace la opción ortogonal de <Command id="UCS" />: después de Frontal su plano XY es la cara frontal, así que lo que dibujas queda plano en la pantalla, y el SCP se llama `*FRONTAL*`. Después de Superior tiene los ejes universales, y se llama `*SUPERIOR*`.

### Restore

Restituye una vista guardada por su nombre, en mayúsculas o minúsculas: desde dónde miraba, su giro, su centro y su altura y anchura, encajadas en la ventana tal como está ahora. Restituye también el SCP guardado con ella y su estilo visual, salvo que uno 3D deja como está Estructura alámbrica 2D. Un nombre que no está guardado se rechaza y se vuelve a pedir, y un comodín dice <Message id="invalidViewName" />.

### Save

Guarda con un nombre la vista que hay en pantalla, con el SCP y el estilo visual, y dice <Message id="viewUcsSaved" />. Un nombre ya guardado pregunta si se reemplaza, No por defecto. Un nombre con un comodín, `<`, `>` o comillas dice <Message id="invalidViewName" /> y se vuelve a pedir; Intro no guarda nada.

### sEttings

Aparece como en AutoCAD, pero aún no está: dice <Message id="invalidOptionKeyword" />.

### Window

Guarda con un nombre una ventana de la vista, sin mostrarla: indica el nombre y después dos esquinas opuestas. Una vista de Ventana no guarda SCP, y reemplaza sin preguntar una vista con ese nombre. Intro o una respuesta incorrecta en una esquina dice <Message id="invalidWindowSpecification" /> y empieza la ventana de nuevo.

### SWiso

Isométrica suroeste: mira hacia abajo desde la esquina de delante a la izquierda, y ve la cara frontal, el lado izquierdo y la parte superior. El SCP se queda como está. Es la vista de la figura.

### SEiso

Isométrica sureste: mira hacia abajo desde la esquina de delante a la derecha, y ve la cara frontal, el lado derecho y la parte superior. El SCP se queda como está.

### NEiso

Isométrica noreste: mira hacia abajo desde la esquina de detrás a la derecha, y ve la cara posterior, el lado derecho y la parte superior. El SCP se queda como está.

### NWiso

Isométrica noroeste: mira hacia abajo desde la esquina de detrás a la izquierda, y ve la cara posterior, el lado izquierdo y la parte superior. El SCP se queda como está.

## Missing

<Keyword id="sEttings" />: el fondo de una vista, su instantánea de capas, su categoría, su sección automática, un estilo visual fijado aparte, y si una vista guarda el SCP (aquí, siempre). El Administrador de vistas, que VISTA abre en AutoCAD. Las vistas en perspectiva. Sin nada dibujado, una vista predefinida conserva el zoom, donde AutoCAD encuadra los límites del dibujo. UCSORTHO y UCSBASE como variables: una vista ortogonal siempre alinea el SCP, a partir de los ejes universales. El SCP alineado en la lista de <Keyword command="UCS" id="Previous" /> de <Command id="UCS" />.

## Questions

### ¿Cómo se guarda una vista en AutoCAD?

Escribe <Command id="-VIEW" />, después <Keyword id="Save" /> y un nombre: se guarda la vista que hay en pantalla, con su SCP. <Command id="-VIEW" />, <Keyword id="Restore" /> y el nombre la recuperan. <Keyword id="Window" /> guarda en cambio una ventana de la vista, designada con dos esquinas.

### ¿Cómo se pone la vista isométrica en AutoCAD?

Escribe <Command id="-VIEW" /> y después <Keyword id="SWiso" /> para la isométrica suroeste; <Keyword id="SEiso" />, <Keyword id="NEiso" /> y <Keyword id="NWiso" /> dan las otras tres esquinas. O elige Isométrica SO en los controles de vista de la esquina superior izquierda, o haz clic en una esquina superior del ViewCube. <Command id="VSCURRENT" /> con <Keyword command="VSCURRENT" id="Hidden" /> oculta las aristas de detrás.

### ¿Cuál es el comando de la vista superior?

<Command id="-VIEW" /> y después <Keyword id="Top" />, que además pone el SCP con los ejes universales. <Command id="PLAN" />, en cambio, mira en perpendicular al SCP actual y lo deja como está.

### ¿Por qué ha cambiado el SCP después de una vista frontal?

Una vista ortogonal gira el SCP para que quede de cara a ti, de modo que lo que dibujas queda en el plano de la pantalla; una vista guardada recupera el SCP con el que se guardó. <Command id="UCS" /> e Intro vuelven al Universal; <Command id="U" /> deshace la vista y su SCP a la vez.

### ¿Dónde está el Administrador de vistas?

VISTA ejecuta <Command id="-VIEW" /> en la línea de comando: no hay Administrador de vistas, pero las vistas con nombre sí están: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> y <Keyword id="?" /> para listarlas.
