# Sólidos 3D con núcleo propio — brief

> **Estado:** la fase 7 (SWEEP, LOFT) está investigada y planeada en cinco entregas, 7a a 7e
> (27/11/2026, §4); la 7a, SWEEP sobre las superficies que ya hay, y la 7b, la superficie de
> barrido general con SWEEP por splines, elipses y polilíneas 3D, Scale, Twist y EXTRUDE Path, están
> hechas (28/11/2026); la 7c, en parte (29/11/2026): la superficie NURBS del B-rep y LOFT por
> secciones cerradas de un mismo tipo, Ruled y Smooth fit; la 7d, en gran parte (29/11/2026): la
> intersección general de dos superficies por marcha, y con ella las booleanas, SLICE, SECTION y
> PRESSPULL contra barridos, NURBS y los pares analíticos sin forma cerrada; la 7d-2, en gran parte
> (30/11/2026): la tangencia a lo largo de una arista, las caras que se apoyan una en otra, los dos
> fallos de la extrusión de spline y el coste (malla, MASSPROP, Hidden, la órbita fluida); la
> 7d-3, en gran parte (30/11/2026): el corte a escuadra de un barrido y la lente del LOFT, los
> cortes de un barrido con torsión, la marcha por un polo o un ápice; la 7d-4, en gran parte
> (30/11/2026): la esquina de SWEEP junto a un arco con perfil curvo o fuera del recorrido, los
> lazos entre las líneas de las rejillas, Hidden en la mitad del tiempo; la 7d-5, en parte
> (30/11/2026): los sólidos de una spline cerrada sujeta, que se medían mal, y el perfil de lados a
> escuadra por dentro de una esquina junto a un arco; la 7d-6, en gran parte (30/11/2026): la lente
> fina medida desde la altura de su lazo, el perfil curvo u oblicuo por dentro de esa esquina y las
> extrusiones de splines que comparten un tramo; la 7d-7, en parte (1/12/2026): las dos propiedades
que fallaban al azar, las extrusiones medidas desde la altura de su lazo, la esquina entre dos
arcos y la bola tangente en el ápice; la 7d-8, en parte (1/12/2026): la bola tangente en el ápice
de otros conos exacta o rehusada, nunca errónea, el giro del perfil de SWEEP donde un arco sale hacia
−X (s131–s136 por el comando) y la esquina que AutoCAD trunca, rehusada, las extrusiones de splines
que se cruzan; la 7d-9, en parte (1/12/2026): la barra junto al ápice exacta y la bola un pelo dentro de
la tangencia rehusada al momento, las bolas tangentes en el ápice hechas donde se rehusaban (402 de
600, la cúspide medida a lo largo de un paralelo), por qué el cono sigue midiéndose desde su ápice,
y la esquina que AutoCAD trunca entre dos arcos, sondeada y construida; la 7d-10, en parte (1/12/2026):
las cifras erróneas sin aviso anteriores a la 7d-9 (las barras y la bola tangentes por dentro, la
barra junto al ápice, las extrusiones de splines que salen de un extremo con una tangente, una
intersección vacía) arregladas o rehusadas, y las bolas grandes tangentes en el ápice exactas; la
7d-11, en parte (2/12/2026): las cifras erróneas que dejó la 7d-10 (las barras de radios casi iguales
y las casi paralelas, el toro enorme, la barra junto al ápice, las extrusiones de splines casi a ras)
arregladas o rehusadas; la 7d-12, en parte (5/12/2026): los casquetes finos de un toro exactos, las
cajas y los cilindros a un pelo combinados otra vez (una regresión de la 7d-11) y los prismas espejados
rehusados; la 7d-13, en parte (5/12/2026): las piezas separadas medidas cada una desde su ápice,
los momentos de MASSPROP de una tapa de spline como su volumen y `lyingApart` leído en cada tramo,
el tubo de s64 girado medido bien y construido girado exacto, las extrusiones de splines casi
tangentes en su extremo común y las separadas menos de una centésima de la tolerancia exactas, la
lámina entre ellas rehusada, el círculo racional extruido con un cilindro a un pelo (intersecciones
y diferencias exactas, la unión que pide un escalón más estrecho que la tolerancia rehusada) y la
barra un pelo por dentro de una bola medida desde el nodo del toque (6/12/2026), y el 15/12/2026
el punto de medida que dependía del orden de caras, las bolas tangentes en el ápice que rehusaba el
tope de nodos, el polo de una bola cortado solo donde el encuentro pasa por él, la revolución lejos
a lo largo de su eje medida bien y lo demás de su punto 2 medido sin cifras erróneas, y después el
círculo entre dos arcos por VALLEY y las bolas tangentes a 1e5 que rehusaba el montaje, y el
16/12/2026 la spline por dentro de la esquina sondeada (AutoCAD la hace por la misma regla; aquí
sigue rehusada) y la punta de la pirámide, las bolas de `placeOf` y el tramo compartido corto a
1e5 medidos, sin regla, y después el LOFT a un punto lejos del origen medido bien, el ápice cerca
del polo de una bola combinado, el extremo del dominio que mueve una cara desplazada, el dominio de
un trozo de un cilindro largo medido (no entra: antes, las ramas degeneradas de `conicCurves`
independientes del marco) y la caja girada 89,99999° descartada, y esa noche la rendija de la
costura que `gathered` tomaba por contorno, el roce de una arista con sus caras en Hidden y el
plano por un cilindro en forma cerrada medido, y el 17/12/2026 ese plano dentro, con el toque de AutoCAD (1e-6 de hondo, donde esté el sólido), las caras planas medidas desde un punto propio, el empalme que se plegaba pasada la curvatura de la arista y la cara de un empalme medida por sus propias filas (lejos del origen, y reflejada); la 7c-2, en parte
(12/12/2026): POint con un punto y una sección, y lo demás de LOFT investigado y anotado, y el
13/12/2026 Path (salvo la polilínea de varios tramos y el recorrido fuera de un plano) y Guides con
una guía por secciones que son una forma trasladada (lo demás de Guides, medido y anotado), y el
13/12/2026 por la noche el cuadro Loft Settings (Join multiple edges, investigado: da una
superficie, no se construye); la 7e,
en gran parte (12/12/2026): FILLETEDGE y CHAMFEREDGE junto a caras curvas (la bola que rueda, una
NurbSurface, y los casos de forma cerrada), los dos radios que se encuentran (f01) y la cara
estrecha (f05), y el 13/12/2026 el extremo de un círculo sobre una cara curva, la bola sobre una
cara estrecha junto a un círculo o en un rincón y la arista abierta sin forma cerrada (f12–f16,
c12–c14), y el 15/12/2026 lo que quedaba (la bola junto a un arco o cortada por las caras de más
allá, f17–f20; la cara base de una arista suelta, c25–c29), salvo el canto lejano oblicuo; lo
siguiente, de la 7d-13 (§4): la cara de un cono elíptico medida según dónde empieza su `v`, que
es lo que le falta al recorte del dominio con el plano por un cono en forma cerrada (escrito y
leído el 17/12/2026, en su parche), y los tres defectos que la rendija en `faceRegion` alcanza. Las fases 1 a 6, hechas (la 6c el 27/11/2026). Se borra cuando la fase 7 esté hecha; hasta entonces cada entrega cerrada se marca
> aquí.

## 1. Objetivo

Que un usuario de AutoCAD modele sólidos aquí como allí: primitivas, extrusión y revolución de
perfiles 2D, booleanas, empalmes, secciones, con los comandos, prompts y opciones de AutoCAD 2027.
Sin sólidos, el 3D de la herramienta está incompleto: casi todo el 3D real de AutoCAD gira en torno
a ellos.

## 2. Decisiones

- **Núcleo propio, sin dependencias de terceros.** Como el resto del motor: la geometría, las NURBS
  y las intersecciones ya son nuestras, y el núcleo de sólidos se construye sobre ellas, en `cad/`
  (puro, sin DOM, probado con el harness y con tests de propiedades).
- **Canvas, sin WebGL.** Es como lo dibuja AutoCAD: en 2D Wireframe un sólido son sus aristas y sus
  isolíneas (ISOLINES 4); en Hidden, solo las líneas visibles, que calcula el motor y emite como
  primitivas (sirven igual al canvas, al SVG de la landing y a una exportación futura). El sombreado
  (Conceptual) se pinta con triángulos ordenados por profundidad. Un presentador WebGL sería otro
  presentador de la misma escena, solo si algún día lo pide el rendimiento.
- **Un sólido es un B-rep, no una malla** (§3). La malla se deriva para pintar; nunca se guarda
  como el sólido.
- **Fidelidad: AutoCAD 2027 es la especificación**, como siempre. La consola da MASSPROP (volumen,
  centroide, momentos de inercia) de cualquier sólido: números exactos para los tests de cada
  comando.
- **Superficies acotadas al principio**: planos, cilindros, conos, esferas, toros y las superficies
  de extrusión y revolución de lo que ya dibujamos. Sus intersecciones son casi todas analíticas.
  Las NURBS generales (SWEEP, LOFT) van al final.

## 3. Qué es un sólido aquí

Un **B-rep** (representación por fronteras), como el ACIS de AutoCAD:

- **Geometría exacta**: cada cara lleva su superficie (un plano, un cilindro de radio 10…), cada
  arista su curva (una recta, un arco, una elipse de intersección), cada vértice su punto.
- **Topología**: qué caras comparten cada arista, en qué orden la recorren (bucles), qué lado es el
  interior. Es lo que hace que el sólido sea cerrado y que se pueda preguntar si un punto está
  dentro.
- **Tolerancia única** del modelo (ACIS usa 1e-6), fijada desde el primer día: decide cuándo dos
  puntos, aristas o caras son la misma.

La malla (los triángulos que se pintan) se deriva del B-rep con la densidad que pida la vista.

## 4. Fases

Cada una se entrega terminada (skill `finish-feature`), con su investigación en AutoCAD antes.

1. **REGION y booleanas 2D** (UNION, SUBTRACT, INTERSECT de regiones): la primera topología
   (caras planas, bucles, aristas) y las booleanas sin intersección de superficies. Útil por sí
   sola. **Hecha** (31/10/2026): el núcleo plano en `cad/geometry/planarCurves.ts` y
   `planarRegions.ts` (aristas exactas —rectas, arcos, arcos elípticos, trozos de NURBS—, la
   tolerancia única `MODEL_TOLERANCE` de 1e-6), la entidad `region` (fichero versión 42) y sus
   comandos; lo que falta, en las entradas de REGION y UNION de `docs/coverage/`.
2. **La entidad sólido**: estructura, guardado (versión del fichero), primitivas (BOX, CYLINDER,
   SPHERE, CONE, WEDGE, TORUS, PYRAMID), alámbrico con isolíneas, selección, grips de las
   primitivas, snaps a vértices, aristas y centros, MOVE / COPY / ROTATE / SCALE / MIRROR, MASSPROP.
   En tres entregas: **2a hecha** (31/10/2026): la entidad `solid3d`, un B-rep en
   `cad/geometry/solids.ts` (vértices, aristas con su curva, caras con su superficie y bucles de
   coaristas; cada cara plana, una región de su plano), su fichero (versión 43), BOX, el alámbrico
   (aristas; ISOLINES guardada con el dibujo), selección, snaps y las transformaciones; lo que falta,
   en la entrada de BOX de `docs/coverage/draw.md`. **2b hecha** (1/11/2026): CYLINDER, CONE,
   SPHERE, WEDGE, TORUS y PYRAMID, con las isolíneas de sus caras curvas: la primitiva guardada es
   una unión por tipo, los valores por defecto compartidos entre primitivas, el núcleo con
   círculos, elipses, ápices, cilindros, conos, esferas y toros (caras sin aristas o con aristas
   degeneradas), el fichero en la versión 46; lo que falta, en sus entradas de `draw.md`. **2c:**
   MASSPROP y los grips de las primitivas. **Hecha** (1/11/2026): MASSPROP con las integrales
   exactas por cara en `cad/geometry/massProperties.ts` (el flujo de cada cara por el teorema de la
   divergencia, Green en las planas, Jacobi para los ejes principales como el de AutoCAD), el
   informe de sólidos y regiones en el SCP actual y el fichero `.mpr` (su entrada en
   `inquiry.md`); los grips de las siete primitivas y sus filas de Geometry en la paleta, en
   `cad/domain/solidGrips.ts` (dónde está cada uno, qué hace arrastrarlo y qué valores rechaza la
   paleta, medidos en el escritorio, solid/g01); lo que falta, en sus entradas de `draw.md`.
   **Fase 2 hecha.**
3. **De 2D a 3D**: EXTRUDE, REVOLVE, PRESSPULL de regiones y perfiles cerrados. **Hecha**
   (1/11/2026): el núcleo de barridos en `cad/geometry/sweeps.ts` (las caras que hace ACIS: planos,
   cilindros, conos, esferas, toros, cilindros elípticos y extrusiones y revoluciones de elipses y
   splines; aristas spline) y `faceDomains.ts` (cada cara barrida lleva su dominio en su superficie,
   integrado con reglas exactas: volumen y MASSPROP exactos, contrastados con la consola), el
   fichero en la versión 47; EXTRUDE (altura, Direction, Taper angle, Expression, DELOBJ), REVOLVE
   (eje por dos puntos, Object, X/Y/Z, STart angle, Reverse, EXpression) y PRESSPULL de objetos
   cerrados y áreas delimitadas, con LIST y el Solid type de la paleta; lo que falta, en sus
   entradas de `draw.md` (Path y SUrface, una conicidad con aristas cónicas, un eje fuera del plano
   del perfil). **Pendiente de escritorio** (no se pudo abrir el AutoCAD de escritorio en esta
   sesión): los grips de perfil y altura de un sólido extruido y uno revuelto y las filas de su
   paleta (MPGRIPDATA con -VIEW _SWISO), lo que PRESSPULL muestra al pasar y arrastrar, y lo que
   quedó de la 2c (las cajas dinámicas de las esquinas de BOX y los cuadrantes de CYLINDER con Ortho,
   Polar y un snap; Elliptical = Sí en un cilindro circular; Type de la pirámide en la paleta).
4. **Booleanas 3D** entre planos y cuádricas. **Hecha** (1/11/2026): las caras curvas se miden por
   Green en sus parámetros, sobre sus bucles (`cad/geometry/faceRegions.ts`; polos, el corte de un
   toro), exactas como antes; el núcleo de booleanas en `cad/geometry/solidBooleans.ts`
   (clasificación punto–sólido en `brepQueries.ts`, las intersecciones con forma cerrada en
   `intersections.ts`: plano con plano, cilindro, cono —elipse, parábola, hipérbola, rectas por el
   ápice—, esfera, toro y barridos en sus casos; superficies coaxiales; superficies de una misma
   dirección; cilindros de ejes que se cortan), con tests de propiedades (cerrado, Euler, la
   identidad de volúmenes) y contrastado con MPDUMP y MASSPROP (union/k01–k08); UNION, SUBTRACT e
   INTERSECT de sólidos y regiones mezclados, con LIST del compuesto (union/s01–s10). Lo que falta,
   en su entrada de `docs/coverage/modify.md`: las intersecciones sin forma cerrada (fase 7), la
   tangencia en una esquina, las láminas finas, que el núcleo rechaza con `1 boolean operation(s)
   failed.` (1 de cada 1.000 pares al azar). **Pendiente:** PRESSPULL sobre caras de sólidos (clic:
   extruir la cara; Ctrl+clic: desplazarla), que pide escoger caras con el cursor, de la fase 6
   (subobjetos), y desplazar caras con sus vecinas extendidas (SOLIDEDIT); INTERFERE, que la
   consola no carga (AcInterfere.dll) y cuyo diálogo pide el escritorio.
5. **Estilo Hidden** (líneas ocultas en el motor), sombreado en canvas, VSCURRENT. **Hecha**
   (1/11/2026): las líneas ocultas en `cad/geometry/hiddenLines.ts` (aristas y siluetas de las
   caras curvas —reglas de cilindros, conos y extrusiones, el círculo máximo de la esfera, el
   contorno de toros y revoluciones trazado en sus parámetros—, cortadas por rayos hacia el
   observador contra las caras de todos los sólidos, con topes documentados), contrastadas con los
   planos de la consola (visualstyle/p01–p06) y con tests de propiedades; la malla de cada cara en
   `cad/geometry/faceMesh.ts` (rejilla en sus parámetros, nunca guardada); VSCURRENT con 2D
   Wireframe, Hidden y Conceptual (Gooch ajustado al plano p03, aristas en color 7), el estilo
   guardado en el dibujo (versión 48), el SVG de Hidden con su snapshot; medido en Chrome con 24
   sólidos: unos 50 ms al girar la vista y menos de 10 ms al moverse. Lo que falta, en la entrada
   de VSCURRENT de `docs/coverage/view.md`: los demás estilos y Other, que Hidden oculte objetos que
   no son sólidos (líneas, la rejilla), las siluetas de 3 px y el tinte de un color en Conceptual;
   HIDE, que en 2027 es la vista facetada y temporal de 2D Wireframe (p04).
6. **Edición**, en tres entregas. **6a:** los subobjetos con Ctrl+clic (cara, arista y vértice, su
   resaltado, sus grips y la selección que los guarda), PRESSPULL sobre caras de sólidos (clic:
   extruir la cara; Ctrl+clic: desplazarla con sus vecinas extendidas; pendiente de la fase 4),
   SLICE y SECTION. **Hecha** (1/11/2026): el núcleo en `cad/geometry/solidEdits.ts` (cortar un
   B-rep por un plano con las booleanas contra el semiespacio, su sección como región del plano,
   extruir una cara con su prisma y desplazarla con sus vecinas extendidas: entre planos moviendo
   sus vértices, con vecinas curvas a escuadra por el prisma) y un arreglo de las booleanas (caras
   coincidentes con las aristas al revés); los subobjetos en `cad/application/subobjectPick.ts` y
   `cad/domain/solidSubobjects.ts`, guardados aparte en la selección; PRESSPULL sobre caras, SLICE
   y SECTION (`PlaneCutTool`), contrastados con la consola (slice/s01–s13, section/c01–c10,
   solidedit/e01–e05) y el escritorio (subobjetos y PRESSPULL en una caja). Lo que falta, en sus
   entradas de `modify.md`, `draw.md` y `command-line.md`: arrastrar los grips de subobjetos y
   MOVE, ROTATE, SCALE y ERASE sobre ellos (6c), SUBOBJSELECTIONMODE, el desfase junto a conos,
   esferas o toros, las superficies. **6b:** FILLETEDGE y CHAMFEREDGE en los casos analíticos y
   SOLIDEDIT de caras. **Hecha** (1/11/2026): el núcleo de empalmes y chaflanes en
   `cad/geometry/solidBlends.ts` (sin booleanas: la topología se rehace alrededor de las aristas —
   cilindro o plano en una arista recta entre planos, toro o cono en un círculo entre plano y
   cilindro coaxial, los extremos en la cara de enfrente, cadenas tangentes, inglete con elipse,
   esquina esférica, cara gastada del todo—, con las cifras de la consola), y en `solidEdits.ts` el
   plano de una cara cambiado (Rotate, Taper), el desfase con vecinas coaxiales (el tronco de e03,
   321.9504), Delete de agujeros y tiras, Extrude con inclinación; FILLETEDGE y CHAMFEREDGE
   (`EdgeBlendTool`: clic, Ctrl+Espacio, punto tecleado, Chain, Loop, Radius, Distance, Expression,
   la vista previa y el pinzamiento del radio; FILLETRAD3D en el dibujo, versión 49) y SOLIDEDIT de
   caras (`SolideditTool`: Extrude, Move, Rotate, Offset, Taper, Delete y Copy, con los botones del
   panel), contrastados con la consola (filletedge/f01–f07, chamferedge/c01–c07,
   solidedit/e06–e12) y el escritorio (la arista al pasar, la vista previa, el pinzamiento, el
   diálogo de coLor). Lo que falta, en sus entradas de `modify.md`: empalmes de dos radios o sobre
   caras curvas, la bola que rueda sobre una cara estrecha (f05), coLor y mAterial, Edge y Body,
   las caras curvas en Move, Rotate, Taper y Copy, las ediciones que cambian la topología (e12).
   **6c, lo siguiente:** 3DMOVE y 3DROTATE (también de subobjetos, con MOVE,
   ROTATE, SCALE y ERASE sobre ellos y el modo SUbobject de `Select objects:`, que la consola mostró
   en solid-edits/p241–p264: SUB-01 de `docs/plans/solid-edits-review.md`), UCS Face y el SCP dinámico (UCSDETECT).
   **6c hecha** (27/11/2026): UCS Face sobre sólidos (`08909487`), el SCP dinámico (`a5b113db`),
   los subobjetos como conjunto de MOVE, COPY, ROTATE, SCALE y ERASE (SUB-01, SED-08: `3db85422`),
   3DMOVE con su gizmo (`4ff7d096`) y 3DROTATE con el suyo; lo que falta, en sus entradas de
   `coordinate-systems.md`, `drafting-aids.md`, `command-line.md` y `modify.md` (el menú del gizmo,
   DEFAULTGIZMO, 3DSCALE, el estilo 3D Wireframe, un vértice movido y una cara girada en su plano,
   que AutoCAD triangula). **El plan de la 6c** (27/11/2026), por lo que cada pieza necesita de la
   anterior; un commit por pieza, cada una cerrada con `finish-feature` y leída por un segundo
   contexto:
   1. **UCS Face sobre sólidos** (`docs/coverage/coordinate-systems.md`). La consola (ucs/p500–p553):
      la cara es la que el rayo de la vista cruza primero por el punto (un punto tecleado también);
      el origen, el punto de la cara; Z, su normal hacia fuera (en una curva, la del punto); X, a lo
      largo de la arista recta de la cara más cercana al punto, o en horizontal (Z × normal) si esa
      arista es vertical o no hay recta; su sentido, hacia abajo, luego +X, luego −Y del SCU (p552:
      no el SCP). `Enter an option [Next/Xflip/Yflip] <accept>:` (25649; sin Next, 43707, cuando el
      rayo no cruza otra cara: una esfera, p516); Next, la cara siguiente del rayo, en ciclo, o la
      otra cara de la arista si el punto cae en una (p503, p506, p521–p523); Xflip y Yflip, 180°
      sobre X o Y; LASTPOINT, el punto dado; U, `UCS`. Lo que la consola no enseña (la vista previa
      del icono al pasar, el resaltado de la cara) lo da el escritorio. Da el marco de cara que usan
      2 y 4.
   2. **UCSDETECT** (el SCP dinámico): la variable (registro, 1, transparente, p519), F6 y su botón
      de la barra de estado (oculto por defecto en la de AutoCAD, 20052–20053, 33750); con un comando
      de dibujo pidiendo un punto, el cursor sobre una cara plana de un sólido alinea el plano de
      trabajo con ella hasta que el comando acaba (la ayuda, About Aligning the UCS Dynamically).
      Cuándo se adquiere y se suelta, qué X lleva y cómo se ve: el escritorio.
   3. **Los subobjetos como conjunto** (SUB-01, SED-08): el modo SUbobject y Ctrl+clic en `Select
      objects:` de MOVE, ROTATE, SCALE, ERASE y COPY, un subobjeto preseleccionado como preselección;
      MOVE, ROTATE y SCALE dan forma al sólido por ellos con las vecinas extendidas (el núcleo: cara
      movida, girada y escalada; arista movida con sus caras planas inclinadas; vértice movido con
      sus caras partidas en triángulos, solid-edits/p244–p249, p261, p262), COPY copia el sólido
      entero (p247), ERASE lo deja y le quita la primitiva (p241, p264). Lo necesitan 4 y 5.
   4. **3DMOVE** (`3M`, es `DESPLAZA3D`): los prompts de MOVE (3dmove/p01–p14; `U` lo nombra, no es
      transparente, `Regenerating model.` al acabar en una vista 3D en 2D Wireframe, que pasa a 3D
      Wireframe mientras dura), y en una vista 3D el gizmo de desplazar en el centro del conjunto:
      ejes y planos que se iluminan, el arrastre restringido y sus prompts (`Specify stretch point or
      [Base point/Copy/Undo/eXit]:`, 25356, por confirmar en el escritorio). Sin botón en la cinta
      de Drafting & Annotation (está en la de 3D Modeling): tecleado, con su WHY.
   5. **3DROTATE** (`3R`, es `ROTACION3D`): en planta, los prompts de ROTATE (3drotate/p06); en una
      vista 3D, `Specify base point:` (Intro: el centro del gizmo), `Pick a rotation axis:` (solo con
      el ratón sobre un anillo del gizmo: la consola dice `Invalid 2D point.`, p01–p05), `Specify
      angle start point or type an angle:` y `Specify angle end point:` (21206, 21735). Reutiliza el
      gizmo de 4.

   El escritorio (una sesión, con el ratón y la palabra del dueño): la vista previa y el resaltado de
   UCS Face; cuándo UCSDETECT adquiere una cara, su X y su aspecto; los gizmos de 3DMOVE y 3DROTATE
   (tamaño, colores, qué se ilumina, el arrastre, los prompts trazados con su `initget`) y el menú
   contextual del gizmo. Lo que se decida dejar fuera (el menú del gizmo, DEFAULTGIZMO a `Command:`,
   GTLOCATION, 3DSCALE) va a Missing de cada entrada.
   **Resuelto el 27/11/2026** lo visto el 6/11 en el navegador (ZOOM Extensión en Isométrica SO
   dejaba el cilindro de la brida, Ø100 × 14, de borde a borde, su canto bajo la línea de comandos
   flotante): el motor encuadraba el contorno de los objetos, y AutoCAD, en una vista 3D o una planta
   girada, la caja de EXTMIN y EXTMAX tal como la ve la vista (zoom/z01–z03: 94.1265 donde el
   contorno mide 69.2); la entrada de ZOOM en `docs/coverage/view.md`.
7. **SWEEP, LOFT** y superficies NURBS generales; las booleanas y empalmes que las tocan.
   **La investigación** (27/11/2026, consola en en-US y es-ES, trazada, con MPDUMP y MASSPROP:
   `scripts/research/probes/sweep/` y `scripts/research/probes/loft/`): ACIS hace analítico lo que
   puede y NURBS lo demás. SWEEP: un círculo por una recta, un cilindro (s01, 4712.3890); por un arco, un
   toro (s03, 789.5683, Pappus); por una polilínea, un cilindro por tramo cortados a inglete, la
   arista de la esquina una elipse (s04, 2261.9467, la longitud entera por el área); por una spline,
   una NurbSurface bicúbica ajustada, 46 × 82 puntos de control, periódica en u (s05, 1221.8824:
   la cifra de su aproximación); con Scale 0.5 por una recta, una NurbSurface aunque es un cono
   (s08, 2748.8936, el tronco exacto). Los prompts: `Select objects to sweep or [MOde]:` (33780),
   `Select sweep path or [Alignment/Base point/Scale/Twist]:` (33632; una selección de un objeto:
   FOO da `*Invalid selection*` y la lista de modos; Intro acaba el comando sin hacer nada),
   Alignment `Align sweep object perpendicular to path before sweep [Yes/No]<Yes>:` (33638/33639,
   el último su defecto), Base point `Specify base point:`, Scale `Enter scale factor or
   [Reference/Expression]<1.0000>:` (`Value must be positive and nonzero.`; Reference pide dos
   longitudes y LIST dio 0.5 para 5 → 10, **por releer**), Twist `Enter twist angle or allow
   banking for a non-planar sweep path [Bank/EXpression]<0.0000>:` (29554; Bank lo activa y el
   defecto pasa a `<Bank>`, 33754; un ángulo lo apaga). Un recorrido en el plano del perfil sin
   alinear: `Path curve is coplanar with or tangent to the plane of the profile curve.` y `Unable to
   sweep 1 selected objects.` (s02, s09); el perfil mismo como recorrido, `Profile curve may not be
   selected as path curve.` (s15). Alineado, el perfil lleva su base (la de EXTRUDE, o Base point)
   al principio del recorrido, el extremo más cercano al punto con que se designó (s36–s38; con
   Last, el principio dibujado: s23, s24, s39, salvo s28, que empezó por el otro, **por fijar**);
   ya a escuadra con el recorrido, no gira (s25, s27, s29, s30); si no, su normal va a la tangente T,
   su X a Z × T normalizado si T.y ≤ 0 o a T × Z si T.y > 0 (a X si T va por Z) y su Y a T × X, sea
   cual sea su giro de partida (s13, s16–s26, s31–s35, s38: un perfil vertical y uno horizontal
   acaban igual). LIST: `Solid type = Sweep`, `Sweep length`, `Profile
   rotation`, `Scale along path`, `Twist along path`, `Bank`. LOFT: `Select cross sections in
   lofting order or [POint/Join multiple edges/MOde]:` (33616), ` 2 cross sections selected`,
   `Enter an option [Guides/Path/Cross sections only/Settings] <Cross sections only>:` (34735); dos
   círculos coaxiales dan un cono exacto (l01, 3665.1914), tres o un rectángulo y un círculo
   NurbSurfaces (l02, l03); una sola sección, `At least two profiles must be selected.` (l04). El
   escritorio (la vista previa al pasar por el recorrido, los pinzamientos, el cuadro Loft
   Settings) quedó sin ver: una ventana ajena se abrió encima y se dejó para la entrega de cada
   comando.

   **El plan**, por lo que cada pieza necesita de la anterior; cada entrega con su investigación,
   `new-command` por comando, `finish-feature`, un commit por pieza y la segunda lectura:
   - **7a — SWEEP sobre las superficies que ya hay.** Todo el diálogo de SWEEP (MOde, Alignment,
     Base point, Scale, Twist, Bank, Expression), y el sólido cuando el núcleo de la fase 3 lo hace
     exacto: un perfil cerrado (círculo, elipse, polilínea, spline cerrada, cara de región) por una
     recta, un arco o una polilínea plana de rectas y arcos, con las esquinas a inglete (los tramos
     son extrusiones y revoluciones, el inglete el corte por el plano bisector de `solidEdits.ts` y
     la unión de `solidBooleans.ts`); LIST, la paleta, el fichero. Un recorrido de spline, elipse o
     polilínea 3D, un Scale distinto de 1 y un Twist distinto de 0 dicen `Unable to sweep 1 selected
     objects.` hasta la 7b, anotado en su entrada. **Por qué cabe en una sesión:** no añade
     superficies; usa lo que MASSPROP, Hidden, las booleanas y los subobjetos ya saben de
     extrusiones y revoluciones, y su trabajo es el comando y su objeto, como EXTRUDE en la fase 3.
     **Hecha** (28/11/2026): el núcleo en `cad/geometry/pathSweeps.ts` (el perfil llevado al
     principio del recorrido y girado por el marco que viaja con él; extrusiones por los tramos
     rectos y revoluciones por los arcos; en cada esquina, las paredes de los dos tramos prolongadas
     hasta cruzarse —en el plano bisector entre rectas, sobre la superficie del arco junto a un
     arco—, todo unido con las booleanas), los recorridos en `cad/domain/sweepPaths.ts` y SWEEP
     (`SweepTool`) con todo su diálogo en los nueve idiomas de comandos, LIST, la paleta y el
     fichero (versión 66), contrastados con la consola (sweep/s01–s74) y el escritorio (d01: sin
     vista previa al pasar por el recorrido, los pinzamientos y la paleta). Lo cerrado antes de
     construir: Last empieza por el extremo más cercano al origen del SCU (s40–s44; s28 era eso);
     Reference da la primera longitud entre la segunda (s45–s47: el 0.5 de 5 → 10 era bueno); un
     recorrido que no es curva dice `The selected path curve is not valid.` (una XLINE, antes,
     `Path object is not a valid type.`) y se pregunta otra vez; DELOBJ 2 y 3 borran también el
     recorrido, 1 no, y −3 pregunta; las esquinas con un perfil no circular funden sus caras
     coplanares y un recorrido cerrado no lleva tapas. Lo que falta, en su entrada de
     `docs/coverage/draw.md`: los recorridos de la 7b, Scale y Twist, un perfil curvo por un arco
     con esquina (un toro contra un cilindro, 7d), un perfil fuera del recorrido en una esquina junto
     a un arco (s78), los pinzamientos y la edición en la paleta.
   - **7b — la superficie de barrido general en el B-rep**: un perfil llevado por un recorrido
     cualquiera, con su marco (alineado, inclinado o no), su escala y su torsión, evaluado de forma
     exacta (no la NURBS ajustada de ACIS, cuya cifra es la de su aproximación: los tests comparan
     con la exacta y anotan la diferencia como se hizo con k05); su evaluación y sus derivadas, la
     inversión (de un punto a sus parámetros), la normal, la malla, las isolíneas, la silueta de
     Hidden (el contorno en parámetros de toros y revoluciones), los cortes de un rayo
     (subdivisión y Newton), la clasificación punto–sólido, MASSPROP por cuadratura de Gauss sobre
     el dominio recortado, las transformaciones y el fichero. Con ella, SWEEP por splines,
     polilíneas 3D y elipses, Scale y Twist, y EXTRUDE Path.
     **Hecha** (28/11/2026): la superficie `sweep` del B-rep y la arista `swept` (la trayectoria de
     un punto del perfil) en `cad/geometry/railSweeps.ts`, exactas: el perfil llevado por el marco
     del recorrido (girado en su plano; de rotación mínima en el espacio, integrado por RK4 con el
     giro de la tangente acotado a 1/256 rad por paso), escalado y torcido linealmente en el
     parámetro del recorrido; su evaluación y derivadas, la inversión (Gauss–Newton desde una
     rejilla guardada), el nivel, la malla, las isolíneas, el contorno de Hidden, los cortes de un
     rayo (Newton desde los triángulos de la rejilla), la clasificación punto–sólido, MASSPROP por
     Gauss sobre el dominio, las transformaciones, la caja y el fichero (versión 67); las
     booleanas contra ellas dicen `unsupported` enseguida (7d). Con ella, SWEEP por splines,
     elipses y arcos elípticos, polilíneas 3D (las de la 7a, a inglete en el espacio), cadenas
     tangentes con Scale y Twist y un perfil sin alinear a lo largo de un arco, y EXTRUDE Path,
     contrastados con la consola (sweep/s79–s119). Lo cerrado antes de construir: sin Bank el marco
     en el espacio es el de rotación mínima (s83, s87), y la regla de la 7a vale con la tangente en
     3D; Bank no cambia nada en una polilínea 3D (s80) y a lo largo de una curva en el espacio sigue
     una ley no identificada (s84, s86, s88: a Missing); Scale y Twist son lineales en el parámetro
     del recorrido (s91, s99), por longitud en una cadena (s92), y AutoCAD los rehúsa con una
     esquina (s89, s90); el Twist pasa de una vuelta (s94) y LIST lo escribe módulo 360; Reference
     no admite 0; la palabra `On` de Bank en los nueve idiomas (s111); s05 da 1221.8824 por la
     longitud aproximada de ACIS (97.2344), la exacta 1221.8813 (s114; corregido en la 7d: 4π por
     97.2343093 es 1221.8823671, la del B-rep de ACIS, ssi/i14); EXTRUDE Path no alinea el
     perfil y lleva el recorrido a su base desde su extremo más cercano (x12, s100, s112), con sus
     propias negativas, que acaban el comando (s116–s118), y su Taper angle hace un ahusamiento a
     lo largo del recorrido (s115: a Missing); Window toma el extremo como Last y Fence el de su
     cruce (s102, s103); una RAY es `Path object is not a valid type.` (s105); un Base point fuera
     del plano se proyecta (s106); DELOBJ conserva un perfil que falló (s108). Lo que falta, en sus
     entradas de `draw.md`: la polilínea ajustada a spline (s113: 867.8850, sin explicar), la hélice
     (no hay HELIX; la consola se cuelga en su altura), Bank en el espacio, el ahusamiento por
     recorrido, s78 (la superficie general no hace esquinas), los pesos de tres perfiles (s107) y
     las booleanas, SLICE y SECTION contra estas caras (7d). Con ella, la revolución de un tramo de arco
     toma solo un perfil en un plano que contiene el eje; uno a su lado va al barrido general.
   - **7c — LOFT** sobre una superficie NURBS de verdad (la de 7b para los métodos numéricos): el
     paso por las secciones (Smooth fit, Ruled, Normal to, Draft angles), Cross sections only,
     Guides, Path, POint, Join multiple edges, MOde, el cuadro Loft Settings y sus variables
     (LOFTNORMALS, LOFTANG1/2, LOFTMAG1/2, LOFTPARAM), cerrado; los casos que ACIS hace analíticos
     (l01).
     **Hecha en parte** (29/11/2026; lo demás, la 7c-2): la superficie `nurbs` del B-rep
     (`cad/geometry/nurbsSurfaces.ts`: racional, evaluada con sus derivadas desde su forma
     homogénea, sus isocurvas exactas, invertida en `u` al reflejarse) en todo lo que el núcleo lee
     de una cara —nivel, periodos, caja, malla, isolíneas, contorno y rayos de Hidden,
     punto–sólido, MASSPROP por Gauss en cada tramo de nudos, transformaciones, validación y
     fichero (versión 68)—; las booleanas contra ella dicen `unsupported` enseguida (7d). Los
     métodos numéricos de la 7b (la rejilla de semillas, la inversión, los extremos, los cortes de
     un rayo) pasaron a `cad/geometry/surfacePatches.ts`, sobre cualquier superficie dada por su
     marco, y los usan el barrido y la NURBS. Con ella, el sólido de LOFT
     (`cad/geometry/lofts.ts`) y LOFT (`LoftTool`) en los diez idiomas de comandos: Cross sections
     only, Ruled y Smooth fit por LOFTNORMALS, los filtros de la designación, DELOBJ, LIST, el
     botón de 3D Tools, las seis variables guardadas en el dibujo (versión 69). **Lo cerrado antes de
     construir** (loft/l01–l31, MPDUMP volcando ya los nudos y puntos de control de una NURBS): la
     premisa de que la NURBS de ACIS *es* la superficie no se sostiene. MPDUMP da un ajuste (un
     círculo en 21 tramos cúbicos de nudos adaptativos, l02, l05), pero MASSPROP es el de una
     superficie exacta, a 10⁻¹² (l02 5864.3063, l05 6979.2219, l06 6302.3650, l08 6310.6959): a
     través de las secciones, la Hermite cúbica C1 con las tangentes de Bessel (la parábola por cada
     sección y sus vecinas; en los extremos, por las tres primeras o últimas) y parámetros por
     cuerda (los nudos dobles de la arista de costura de l05, 0.19791 y 0.78302); a lo largo de
     cada sección, su propio parámetro, lineal (el ángulo excéntrico de una elipse, l12; los lados
     de un polígono uno a uno, l13). Ruled une cada dos en recto, una cara por hueco (l23). Cada
     sección empieza donde su centro ve el principio de la primera (l12, l19); un polígono, en el
     giro de sus vértices más cercano al de la anterior (l11, l21: girado 60° casa como −30°). Simplify
     hace conos y cilindros de secciones coaxiales semejantes (l01, l23, l25) y planos de lados
     coplanarios (l13). En lo que se construye, esa superficie es una NURBS de verdad: todas las
     secciones de un loft llevan la misma forma racional (los cuatro cuartos de una elipse desde su
     principio), así que la red de la Hermite son sus puntos de control combinados. Las variables
     (l28, l31): LOFTPARAM de 0 a 31, LOFTNORMALS de 0 a 6, LOFTANG1/2 llevados a una vuelta,
     LOFTMAG1/2 no negativos. Los mensajes por id (33616, 34735, 9316, 33621, 33622) y por la
     consola en cada idioma (l27, l29: el tipo no válido, abiertas y cerradas mezcladas, filtrados
     al encontrarlos, antes de la cuenta). Lo que falta, en la entrada de LOFT de
     `docs/coverage/draw.md`.
   - **7c-2 — lo que queda de LOFT**, cada cosa con su investigación: el emparejamiento de
     secciones distintas (un rectángulo con un círculo, l03, l09, l16–l18: ACIS parte el círculo
     en puntos de los que uno no sigue ninguna regla probada; un cuadrado con un pentágono, l10);
     el espaciado de tres o más secciones cuyos puntos correspondientes no distan lo mismo (l14:
     0.63747 donde la distancia media da 0.63546); la spline cerrada como sección (l20: casa por su
     parámetro, su principio visto desde un centro que queda a 0.001° de la media de sus puntos);
     las polilíneas con arcos, las regiones con agujeros, la polilínea 3D fuera de un plano (l27);
     Normal to y Draft angles (LOFTNORMALS 2–6, LOFTANG1/2, LOFTMAG1/2: las tangentes de los
     extremos), Close y Periodic (LOFTPARAM 8 y 16); POint, Guides, Path y Join multiple edges; el
     cuadro Loft Settings (Settings) en el editor, sus controles por id en cada idioma, y lo que el
     escritorio enseña (la vista previa en el prompt de opciones, los pinzamientos, la paleta).
     Todo eso dice hoy `The selected entities are not valid.`, la última línea de AutoCAD cuando
     no puede (l30).
     **Hecha en parte** (12/12/2026): POint, con un punto y una sección cerrada en cualquiera de
     los extremos, en los diez idiomas de órdenes (l35–l50): sus prompts, COntinuity y Bulge
     magnitude, los mensajes de un punto sin curva cerrada, y el sólido exacto (G0: el cono o la
     pirámide; G1: la parábola que sale plana del punto, con la mitad del bulge por el radio en un
     círculo o una elipse y el bulge entero por el punto proyectado en un polígono). Para medir la
     cara de un polígono que acaba en el punto, `faceRegions.ts` recorre ahora la fila del polo
     también en una superficie no periódica. **Investigado y anotado sin construir** (la entrada
     de LOFT en `docs/coverage/draw.md`, l51–l65): el emparejamiento (la ley de la superficie
     lado–arco, exacta pero no NURBS, y las dos familias de reparto; lo que elige entre ellas, no),
     el espaciado (seis leyes descartadas), Normal to (magnitud fijada, el otro extremo no), Draft
     angles (la magnitud 0 es una optimización de ACIS), Close y Periodic (dependen del
     espaciado), y el punto con dos o más secciones o en los dos extremos (ACIS no da ahí la
     Hermite de sus propias columnas), y Join multiple edges, que en la consola rehúsa las líneas
     en cualquier orden (l67, l68): une aristas de sólidos o superficies, por comprobar en el
     escritorio.
     **Path, hecho** (13/12/2026, l69–l112): la superficie `pathLoft` del B-rep
     (`cad/geometry/pathLoftSurfaces.ts`, `cad/geometry/pathLofts.ts`): la red NURBS de las
     secciones llevadas al marco del principio del recorrido, quíntica en su parámetro, cada fila
     llevada por el marco de SWEEP a su estación; una NURBS sin más a lo largo de una recta. Lo
     cerrado antes de construir, contra Brep.GetVolume a 10⁻¹⁵: cada sección en la estación donde
     el recorrido cruza su plano, en el parámetro propio del recorrido (l86, l108, no su longitud);
     casadas en el marco desde la última (l85, l100, l104); entre ellas la Hermite quíntica C2 de
     pendientes centrales y la mitad de la segunda diferencia (l73, l78–l84, l94: la matriz de Gram
     exacta, denominador 27720); Ruled no cambia nada (l90), un punto en un extremo va recto (l102).
     Booleanas, SLICE, malla, Hidden, isolíneas y fichero (versión 71) la leen como a un barrido
     (l110–l112). Rehusado y anotado: la polilínea de varios tramos (l101, ACIS ajusta su propio
     recorrido), el recorrido fuera de un plano (l99: ni el marco de rotación mínima ni el de
     Frenet), LOFTNORMALS 2–6 con él (l106). **Guides, hecho en parte** (13/12/2026, l113–l147):
     sus prompts y mensajes en los diez idiomas (el Join de su prompt es otra palabra que el de las
     secciones en seis), los códigos de ACIS de una guía que no sirve al encontrarla y al cerrar, y
     el sólido de una guía por secciones que son una forma trasladada: la primera llevada a lo
     largo de la guía sin girar, exacto contra Brep.GetVolume y GetSurfaceArea a 1e-8 (l118–l123,
     l145, l147), en el barrido general del núcleo con un marco fijo (versión 72); con Ruled la guía
     no cuenta (l142, l144). Medido y anotado sin construir: con secciones distintas la guía sigue
     llevando cada nivel, S = G(v) + R(u, v) con R independiente de la forma de la guía (l137,
     l138), pero R escala un círculo por 3v² − 2v³ en el plano de la guía y por una ley sin fijar a
     través (l137), y un polígono se dobla en cada esquina (l141); varias guías se mezclan en la
     forma de Gordon con trozos de Hermite cúbicos, C1 y locales, de pendientes sin fijar (l140).
     **El cuadro Loft Settings, hecho** (13/12/2026, escritorio d01 y l153): Settings lo abre en
     el editor, en los 22 idiomas (los rótulos de acadres 33662, 33771–33774, 9018 y 9020 en los
     diez de AutoCAD; los de la ayuda en japonés, coreano y chino, el diálogo no estando en
     disco; nuestros, †, en los otros ocho), sobre LOFTNORMALS, LOFTANG1/2, LOFTMAG1/2 y
     LOFTPARAM; su OK hace el loft con lo que tiene y acaba **sin escribir ninguna variable**
     (Normal to la primera dio el 5069.8203 de LOFTNORMALS 2 con LOFTNORMALS en 1; los ángulos
     30 y 60 con magnitudes 1 y 2, el 3813.5219 de la consola sin tocar LOFTANG1 ni LOFTMAG1), su
     Cancel vuelve a las opciones; lo que el núcleo no construye (Normal to, Draft angles, Close,
     G2 en un punto) dice la última línea, como las variables. **Join multiple edges, investigado
     y no construido** (l149–l152): une aristas de un sólido elegidas en SUbobject (Ctrl en el
     escritorio) y el loft por ellas es siempre una LOFTEDSURFACE, nunca un sólido, aun en MOde
     SOlid; aquí no hay superficies. **Lo que el cuadro dejó sin verificar, cerrado** (14/12/2026,
escritorio d02, l154, l155): con un punto, la continuidad y el bulge de su extremo abren con los de
la ejecución y el bulge se apaga en G0; G2 en un punto hace el sólido de G1 (2565.762225594191 los
dos), ya construido; Close cuenta el punto para sus tres secciones, y su OK dice dos veces
`Point may not be used as cross section when closed option is set.` (acdb26res 9380) y la última
línea, como el Close de LOFTPARAM al elegir el punto (l154, l155); la vista previa del sólido sigue
detrás del cuadro y cambia con cada elección (no construida, como toda la vista previa de LOFT).
**Los dos cabos del cuadro, cerrados** (15/12/2026, escritorio d03; MellowProbe no cargó, leído
por COM y por UIA en el historial de la línea de comandos): el Close de LOFTPARAM donde no se puede
elegir (dos secciones, o Normal to) abre sin marcar y en gris, y OK hace el loft abierto (3665.19 y
3354.5, los de LOFTPARAM 7); nuestro cuadro lo enseñaba marcado y lo aplicaba, ya corregido. Un
punto en cada extremo cuenta cuatro secciones, la vista previa falla (`Error Code Number is
114066`) y con Close su OK dice lo mismo que con uno.
**Las leyes de Guides, medidas y no fijadas** (14/12/2026, l156–l162): la NurbSurface de ACIS es
un ajuste Hermite bicúbico exacto en sus nudos, y allí, con círculos o elipses semejantes, R va por
3v² − 2v³ a lo largo de la normal de la sección en la guía y por 3v² − 2v³ + m(u)(v − 3v² + 2v³) a
lo largo de su tangente, m una función universal del parámetro de la sección sin forma cerrada
encontrada; una guía recta es la reglada; varias guías, pesos que pasan de sus vecinas (l140). Lo
siguiente de la 7c-2: m(u), o el emparejamiento. (15/12/2026: tampoco leyendo u como el parámetro
NURBS del círculo, de 2, 3, 4 u 8 arcos racionales, en vez de la fracción del ángulo: 1/(1 + sin θ/2)
sigue a 2e-3 o 3e-3 de las cinco muestras, y las demás formas, peor.)
**El emparejamiento, medido otra vez y no fijado** (14/12/2026, l163–l171, unas 360 sondas): dónde
parte ACIS el círculo se lee exacto en los vértices del B-rep; el ángulo «visto» es desde el
centroide de los lados del polígono, ponderados por su longitud; la familia espaciada ancla la
esquina vista más cerca del principio del círculo en el paso de 3,6° más cercano a su ángulo. Lo que
elige entre las dos familias sigue sin regla: solo cerca de la bisectriz de dos esquinas, y allí
salta cada 0,25–1° del principio del círculo y con su radio, no con la altura, el orden ni el
sentido; ninguna medida de torsión de las dos lo reproduce. Como el caso corriente (RECTANG y
CIRCLE concéntricos) cae en esa bisectriz, no se construye; lo siguiente de la 7c-2 es m(u).
   - **7d — la intersección superficie–superficie general** (§5): puntos de partida por
     subdivisión de los dominios, marcha predictor–corrector con la tolerancia única, las curvas
     como NURBS de aristas; con ella las booleanas, SLICE y SECTION de las caras de 7b y 7c y de los
     pares analíticos sin forma cerrada que `modify.md` deja aquí (cilindros cruzados, conos, toros,
     extrusiones), y PRESSPULL sobre ellas.
     **Hecha en gran parte** (29/11/2026; lo demás, la 7d-2): `cad/geometry/surfaceMeetings.ts`
     lee cada superficie por su nivel (`surfaceLevel`), así que un solo método sirve para todo par
     sin forma cerrada: semillas por subdivisión del espacio de la caja donde los dos niveles pueden
     anularse (los pares analíticos, de nivel barato) o por la rejilla de parámetros de un barrido o
     una NURBS (cambios de signo del nivel de la otra: dos tubos casi coincidentes, i30, llevaban la
     subdivisión al fondo en toda la caja, 22 s, ahora 0,9); marcha predictor–corrector en el plano
     normal a la tangente, el paso partido por giro y por fallo del corrector, hasta salir de la
     caja o del parche o cerrar el lazo; la curva, una cúbica C1 de nudos dobles por los puntos con
     su tangente, como la de ACIS, partida hasta quedar a un cuarto de la tolerancia (una centésima
     junto a un plano, cuya cara Green mide sobre la spline); los nodos donde las superficies se
     tocan (i26, el ocho de dos cilindros tangentes por dentro) puestos en cada pasada y el lazo
     partido en ellos. MASSPROP mide la cara sobre la intersección exacta, no sobre el ajuste
     (`faceSamples` corrige cada punto de Gauss sobre las dos superficies, ahora por grupos de
     tramos y también contra un plano). **Lo cerrado antes de construir** (ssi/i01–i32, consola
     trazada con MPDUMP y MASSPROP): ACIS guarda la intersección como NurbCurve3d cúbica no
     racional de nudos dobles (66 puntos de control en los lazos de i01, 90 en el toro de i07), a
     1e-4–4e-4 de las superficies: un ajuste; MASSPROP da la cifra de ese ajuste (i01 1882.6729), el
     volumen del B-rep (MPDUMP) se acerca a la exacta pero se aparta hasta 6e-5 (i03, i05, i30), y
     el AREA de las regiones de SECTION es la de sus curvas ajustadas (i08 120.4603, i18 85.5216
     contra 120.4580632 y 85.4521112). Cada cifra de los tests es la exacta, contrastada con una
     integral propia (cilindros, cono, lente de i30, sección del toro y del LOFT por su meridiano).
     AutoCAD acaba la booleana en todos los casos límite probados: tangencia exterior en un punto
     (i19), contacto de una esfera (i22), tangencia interior (i26), caras planas coincidentes con el
     borde de la NURBS (i21), tubos casi coincidentes (i30), un cilindro tangente a las caras de una
     caja en sus aristas (i32: 1589.0486); ninguno dio `1 boolean operation(s) failed.` ni un
     Modeling Operation Error. Arreglos que salieron por el camino: la NURBS y el barrido de perfil
     spline se evaluaban fuera de su dominio como polinomio en vez de dar la vuelta (un agujero
     que cruza la costura de un LOFT daba 0,6 de más); la cifra exacta de s05 (7b) es 1221.8823671,
     no 1221.8813. La segunda lectura encontró volúmenes erróneos sin aviso (la integración por
     grupos de tramos junto al polo de una esfera, a 0,02; la fusión de caras de cualquier tipo que
     comparten superficie; un lazo pequeño entre las líneas de la rejilla de un LOFT, la unión
     como si no se tocaran) y un coste cuadrático en los nodos: arreglados y con su test. La
     propiedad de pares al azar encontró después un anillo que atraviesa una caja inclinada cuya
     unión salía 4e-4 corta, cerrada y con Euler bien: la cara de un toro con agujeros se
     desenrollaba por un corte elegido entre los primeros puntos de sus aristas, a través de los
     agujeros (un fallo anterior a la 7d, que ahora elige el mayor hueco entre todas sus muestras).
     Lo que falta, en sus entradas de `modify.md` y `draw.md`.
   - **7d-2 — lo que queda de la intersección general**, cada cosa con su investigación: la
     tangencia a lo largo de una arista (i32, s04: el núcleo dice `1 boolean operation(s) failed.`
     donde AutoCAD une); caras generales que yacen una sobre otra donde se encuentran (dos barridos
     o NURBS que coinciden en parte; un cilindro sobre una spline circular extruida); una
     intersección marchada que pasa por el polo de una esfera o el ápice de un cono (hoy rehusada:
     la cara pliega allí sus parámetros); los lazos menores que una casilla de las semillas (1/96
     de la caja) o entre dos líneas de las rejillas de las dos superficies; la esquina de SWEEP
     junto a un arco con perfil curvo (s64, s78), que la 7a sigue rehusando aunque su intersección
     ya exista; el tiempo (un par con una NURBS o un barrido tarda alrededor de un segundo, y
     MASSPROP otro; un muelle de cinco espiras cortado por un plano, casi un minuto en medirse;
     Hidden, un segundo por vista para el tubo de s05 unido a una caja, y la malla de Conceptual,
     cinco segundos la primera vez: `pointInFaces` sobre aristas spline de cientos de tramos).
     Dos fallos anteriores a la 7d que encontró su segunda lectura, en el corte de una extrusión de
     spline: un plano casi a escuadra con su eje (normal (0.3, 0.1, 1)) deja una mitad de volumen
     negativo, y un perfil de spline periódica lanza un `TypeError` en `bsplineInsertKnot` en vez de
     `1 boolean operation(s) failed.`.
     **Hecha en gran parte** (30/11/2026; lo demás, la 7d-3). **Lo cerrado antes de construir**
     (ssi/i33–i42, consola trazada con MPDUMP y MASSPROP): ACIS acaba todos los casos. Un
     rectángulo barrido apoyado en la tapa de una caja (i33) tiene sus caras planas como Planes y la
     tapa queda con su huella como agujero (V16 E24 F11); dos que se cruzan en un plano funden sus
     tapas (i34, V32 E48 F18); un cilindro sobre una spline circular exacta extruida deja la cara
     del cilindro donde coinciden y la NURBS debajo (i35); la barra de radio 3 a 3 del centro de una
     bola de 5 deja dos aristas de polo a polo (i36, V2 E2 F2) y el cono atravesado por su vértice
     una arista cerrada con su vértice en el ápice (i38); s78 da 668.4956 (i40), s64 897.7274 en su
     B-rep; la extrusión cortada por el plano de normal (0.3, 0.1, 1), 308.2674276 y 307.6492391
     (i41), y la de spline periódica, dos mitades iguales de 333.0435148 (i42). **Hecho:** un corte
     que sale tangente a la arista en que acaba gira hacia donde va su cuerda (i32: 1589.0486225, la
     topología de ACIS); la cara plana de un barrido es un plano, medido por la trayectoria exacta
     de sus aristas (i33 y i34, las cifras y la topología de ACIS); dos caras de superficies
     distintas que coinciden en su solape se clasifican como de una superficie sin fundirse (i35:
     375π); la arista de barrido cortada lleva su tramo (`span`, fichero versión 70); el perfil de
     spline cerrado se evalúa dentro de su dominio en la extrusión y la revolución (i41) y una spline
     no acotada se parte en el final de su dominio (i42). Arreglos que salieron por el camino, cada
     uno con su test: el lazo de una cara leído desde los extremos de una curva marchada, que quedan
     a su ajuste del vértice (6e-6 en una pared, 6e-7 en la tapa de un corte); las semillas de
     rejilla que no veían la caja delgada de un plano a escuadra con el recorrido se ensancharon,
     pero eso destapó una cifra errónea (abajo) y se deshizo; la esfera cortada por un plano que pasa por su polo, cuya `u` en el polo era
     la de la muestra vecina (24.61 por 30.40); el contorno de un barrido en Hidden, oculto por su
     propia cara rozada (se veían 3,4 de 194). PRESSPULL rehúsa la cara plana de un barrido (su
     prisma seguiría las trayectorias ajustadas). **El coste**, medido antes y después: la malla de
     Conceptual del tubo de s05 unido a una caja, de 7,2 s a 0,3 s (las splines de una cara plana
     en cuerdas, el contorno de una curva por sus muestras); MASSPROP de media espiral de un muelle
     de cinco, de 24 s a 1,4 s (el movimiento del barrido recordado por su parámetro mientras se
     mide una cara, y cada lazo integrado desde su propia altura, con la banda que le falta si da
     la vuelta); Hidden, de 1,3 a 0,4 s por vista (los triángulos de la rejilla en bloques con su
     caja), y en Chrome la órbita en
     Hidden y Conceptual, de 230 ms a 16,7 ms por fotograma: mientras se arrastra, las líneas ocultas
     son las de la vista de partida, recalculadas al soltar (en VSCURRENT, Deviations). Tests de
     propiedades con LOFT, tangencias y caras que se apoyan (cerrado, Euler, la identidad de
     volúmenes), y una tabla para el cilindro sobre la spline circular, que bajo la cobertura del
     gate no cabía en el tiempo de una propiedad. Lo que falta, en sus entradas de `modify.md`,
     `draw.md` y `view.md`.
   - **7d-3 — lo que queda de la intersección general**: la marcha por un polo o un ápice (i36–i39:
     2 aristas de polo a polo; puesto el polo en la curva, la cara salió 9e-4 de más, porque junto al
     polo la tasa de `u` a lo largo de la curva divide el redondeo de la posición por el cuadrado de
     la distancia: hace falta otra forma de integrar ese tramo, en `u`, o el polo como límite
     analítico); la esquina de SWEEP con perfil curvo junto a un arco (s64: el toro y el cilindro, su
     intersección ya marchada, 897.7274 en el B-rep de ACIS; s78, el perfil fuera del recorrido,
     668.4956); los lazos menores que una casilla de las semillas, sin cota que rehúse; dos caras
     generales que coinciden en parte y luego se separan; un plano a escuadra con el recorrido de un
     barrido cuyo perfil está en un plano a escuadra también (un rectángulo por un recorrido recto):
     las semillas no ven su cara, más delgada que una casilla de la rejilla, y el corte se rehúsa;
     leídas a una casilla de la caja lo encuentran, pero destapan un LOFT junto a una caja cuyo lado
     su cintura libra por poco (x de 0 a 10,08, z de 13,7 a 23,78), con las tres booleanas
     erróneas, la intersección 2,6e-3 de más sobre su integral (la 7d lo rehusaba, y así sigue);
     algunos cortes de un barrido con torsión por una caja, que fallan; el contorno del LOFT bajo
     su cintura en Hidden, que falta (anterior a la 7d-2); Hidden sigue a 0,4 s por vista con
     barridos, lo que se nota al soltar la órbita.
     **Hecha en gran parte** (30/11/2026; lo demás, la 7d-4). **Lo cerrado antes de construir**
     (ssi/i43–i51, consola con MASSPROP y Hidden ploteado; MPDUMP no cargó: el Control de
     aplicaciones de Windows bloquea desde esa mañana el plugin sin firmar, así que la topología de
     ACIS de i43–i47 queda sin ver): el LOFT junto a la caja da en MASSPROP 414.2643, 6474.1989 y
     5450.0291, que ni siquiera suman (0,036): la exacta por integral propia es 414.2505635 (no la
     414.3005720 que citaba el encargo), 6474.2482352 y 5450.0557232; el rectángulo barrido por un
     recorrido recto se corta a escuadra en 120 y 120 (i46), y escalado a la mitad y torcido un
     cuarto de vuelta en 63.7599 y 36.5905, el barrido ajustado de ACIS (i47; los exactos,
     63.8053310 y 36.5946690); el contorno del LOFT en Hidden, de frente, en isométrica SO, desde
     arriba y desde abajo (i48–i51), es el que ya dibuja el núcleo. **Hecho:** las semillas leen
     los puntos de la rejilla a una casilla de la caja de solape, y la que cae fuera se busca otra
     vez desde su punto metido en la caja; la lente se medía mal por dos causas, una astilla de
     tramo de 4e-12 en la esquina del corte (su cuerda era el error de la esquina, y los puntos de
     Gauss caían en la otra rama de la curva) y la cara plana medida sobre la spline mientras la
     curva se medía sobre la intersección (el sólido no cerraba: su volumen cambiaba con el punto
     de referencia, 6e-7); la marcha por un polo o un ápice parte allí la curva como ACIS (i36,
     i37: dos aristas de polo a polo, V2 E2 F2; i38: una arista cerrada con su vértice en el ápice,
     V2 E2 F3; i39 V3 E3 F3), y la cara de una esfera cuyos bordes pasan junto a un polo se mide
     sobre otro eje de la esfera, el que deja sus bordes más lejos de los polos (el área y el flujo
     no dependen del eje; así nada se pliega donde corren los lazos): bola∩barra 173.8949731,
     cono∩barra 68.7748173, exactas. Arreglos que salieron por el camino: una arista cerrada de un
     solo tramo en una cara plana se perdía (la segunda lectura); una normal con −0 en una cara
     plana volteada; un nudo buscado donde las superficies se cruzan lejos de tocarse (una barra a
     una millonésima del ápice, 10 s a 1,9); y de la segunda lectura, un segmento de bola girado
     cuya tapa queda junto al polo, medido sobre el otro eje con el dominio del primero (una bola
     entera de menos), y una bola tangente en el ápice a una generatriz del cono, que se colgaba
     minutos en sus nudos y ahora se rehúsa al momento. **El coste**, medido: los ficheros de tests de
     sólidos tardan lo que tardaban, y Hidden sigue a 0,4 s por vista con el tubo de s05 unido a
     una caja (939 puntos muestreados por vista, 3,6 rayos cada uno: el corte del rayo con el
     barrido el 35 %, el punto en la cara de la caja a través de sus agujeros de spline el 22 %,
     en la del barrido el 14 %, los contornos el 20 %). Tests de propiedades con cajas junto a la
     cintura del LOFT, cajas contra un barrido torcido y barras por polos y ápices o junto a ellos
     (cerrado, Euler, la identidad de volúmenes); la tabla de cada cifra, contra su integral.
   - **7d-4 — lo que queda de la intersección general**, cada cosa con su investigación: la esquina
     de SWEEP con perfil curvo junto a un arco (s64: el tramo de toro y el cilindro del relleno de
     la esquina son tangentes a lo largo del círculo del perfil donde empieza el arco, una
     tangencia a lo largo de una curva que la marcha rehúsa; s78: `spansPath` rehúsa un perfil
     fuera del recorrido, y el relleno pide otra forma de cruzar las paredes); los lazos menores
     que una casilla de las semillas (un criterio: todo lazo cerrado de la intersección rodea, en
     una de las superficies, un punto donde las normales son paralelas, un extremo del nivel de la
     otra; buscar esos puntos en las casillas finas y marchar desde ellos, o rehusar si hay uno sin
     lazo); dos caras generales que coinciden en parte y luego se separan; una barra a una
     millonésima del ápice de un cono (rehusada o 1,9 s) y una bola tangente en el ápice a una
     generatriz (rehusada: más de ocho nudos se toman por tangencia a lo largo de una curva); el coste de Hidden (arriba: los
     polígonos de las caras guardados para el punto en la cara, menos muestras donde nada cruza);
     la topología de ACIS de i43–i47 en MPDUMP cuando Windows deje cargar el plugin.
     **Hecha en gran parte** (30/11/2026; lo demás, la 7d-5). **Lo cerrado antes de construir**
     (sweep/s120–s124 y ssi/i52–i64, consola con MASSPROP; MPDUMP sigue sin cargar: NETLOAD falla
     como el 30/11 por la mañana, y la topología de ACIS de s64, s78 e i43–i47 queda sin ver): el
     perfil fuera del recorrido por el lado de fuera de la esquina, con el arco girando hacia
     cualquiera de los dos lados, es el relleno de dos tramos ingletados (s121 989.0178, s123
     714.1593, s124 1032.0549: 208π + 34π², 400 + 100π y 184π + 46π²; una esquina que no sea recta,
     sin sonda); por el lado de dentro (s120 481.9313, s122 810.9587) ninguna regla sencilla de
     paredes que acaban donde se cruzan da la cifra a 1e-3; la bola tangente en el ápice a una
     generatriz del cono (i52–i55): ACIS la combina, su intersección 2.5133 (0,8π exacta), su unión
     y su diferencia 1e-3 lejos de las exactas (306.1182119 y 259.2861137); una barra de 0,05 que
     roza una bola o la cintura de un LOFT (i56–i61): ACIS las une, con las cifras de su LOFT
     ajustado; dos extrusiones de spline que comparten su primer tramo (i62–i64): ACIS las combina,
     4646.875, 3758.3333 y 888.5417, que suman. **Hecho:** s64, el toro y el cilindro del relleno
     tangentes a lo largo del círculo del perfil, arista de las dos caras: las booleanas aceptan una
     tangencia a lo largo de una curva donde cada punto de contacto queda fuera de una de las caras
     o en una arista de las dos (`apart`), y la rechazan como antes en lo demás (897.7274121 por
     integral propia); s78, s121, s123 y s124, el relleno ingletado (`cornerSection`), exactos; los
     lazos entre las líneas de las rejillas, buscados desde el punto de normales paralelas que
     rodean (`loopSeeds`, con un tope documentado que rehúsa), en las rejillas de un parche y de las
     superficies analíticas: la barra que roza el LOFT fuera de sus líneas, que se unía como si no
     se tocaran; Hidden de 529 a 232 ms por vista con el tubo de s05 unido a una caja (las muestras
     de una spline guardadas y pasadas por tramos, los parámetros del rayo dados al punto en la
     cara), y en Chrome el peor fotograma al soltar la órbita de 300–383 a 150–183 ms, las líneas
     idénticas byte a byte. Arreglos que salieron por el camino, de la segunda lectura: el recurso a
     las rejillas cuando el octree se queda sin casillas rehúsa si no ven contacto; las puntas de un
     lazo fino ya no se toman por nudos. Tests de propiedades: círculos de radio al azar en la
     esquina, sobre el recorrido o fuera (a 5e-8 de su integral), cajas en la esquina (identidad de
     volúmenes o negativa), barras que rozan una bola o el LOFT (a 5e-8 de la integral de la lente).
   - **7d-5 — lo que queda de la intersección general**, por este orden:
     1. **La extrusión de una spline cerrada sujeta (clamped) se mide mal**, sin aviso, y es
        anterior a la fase 7 (sigue igual en `aa79bbf8`): JOIN de una spline de control y una
        línea, o una región de ellas, extruidas 10, dan −1252.78 donde AutoCAD da 3758.33 (el área
        de la región, 375.83, es buena); una spline cerrada sujeta sin nudo triple, flujo lateral
        cero. `surfacePeriods` toma la cara por periódica en u porque la spline cierra, y la regla
        de la costura, en el punto de partida, se lleva a u = 0 o a u = 4, que son el mismo; las
        splines periódicas de i41 e i42 no lo destapan porque su vector de nudos no es sujeto.
        Arreglarlo o rehusarlo antes de nada más.
     2. El perfil por el lado de dentro de una esquina junto a un arco (s120, s122), que hoy se
        rehúsa: hallar la regla de ACIS (más sondas, y MPDUMP si carga).
     3. Dos caras generales que coinciden en un tramo y luego se separan (i62–i64), hoy
        `1 boolean operation(s) failed.`.
     4. La bola tangente en el ápice a una generatriz (i52–i55), hoy rehusada.
     5. La medida de una lente de 1e-4 de hondo (1.3e-7 donde es 2.2e-8): el flujo de sus caras,
        lejos del origen, casi se cancela.
     6. Lo que queda del coste de Hidden: los rayos contra el barrido (un tercio), el cruce de un
        lazo con su arista biseccionado por la inversión del barrido (un sexto), los contornos.
     **Hecha en parte** (30/11/2026; lo demás, la 7d-6). **Lo cerrado antes de construir**
     (ssi/i65–i74 y sweep/s125–s130, consola con MASSPROP; MPDUMP cargó una vez, a las 13:25, y
     volvió a fallar en todas las sondas siguientes, así que la topología se leyó con EXPLODE): la
     causa del punto 1 no era `surfacePeriods`, sino la proyección sobre el perfil: Gauss–Newton
     desde la muestra anterior se queda en la rama de este lado de una esquina (la costura de la
     spline sujeta, o la junta C0 que deja JOIN) y la arista superior se leía hacia atrás por la
     línea; ACIS parte la cara lateral en la junta C0 (i73: dos regiones, una superficie y una
     región; i74, la spline cerrada sobre sí misma, una sola cara con la costura en la esquina);
     EXTRUDE 3758.3333 (i65) y 3338.8889 (i66), REVOLVE 33908.0074 (i67) y su cuarto, SWEEP
     58313.8574 (i70), un agujero por la esquina 3723.5544 (i68), SLICE por la esquina 155.8884 y
     3602.3327 (i69: las mitades de ACIS no suman su todo, 0,11 de menos; la exacta, 155.9901574) y
     385.3059 (i72; la exacta, 385.3066632). Del punto 2, la regla de ACIS: cada punto del perfil
     recorre el desplazado del recorrido a su distancia, los desplazados del tramo recto y del arco
     recortados donde se cruzan; el volumen de un rectángulo, el área entre los desplazados
     recortados de sus dos lados por su altura (s120 481.9313, s125 419.8038, s127 y s128 la mitad y
     el doble), a la última cifra de MASSPROP, y el de un círculo a 5e-3 (s122, s126, s129, s130: la
     superficie ajustada de ACIS en la esquina). **Hecho:** el punto 1 de raíz (el perfil partido en
     sus esquinas C0, una cara por tramo y el recto un plano, como ACIS; la proyección probada a los
     dos lados de la esquina de la costura; el nivel junto a esa esquina, con las normales de sus dos
     lados; las booleanas recorren los lazos de una cara plegada en sus parámetros), con todo lo que
     compartía la causa: REVOLVE, SWEEP, las booleanas, SLICE; Hidden y la malla de Conceptual, sin
     cambio. El punto 2 para un perfil de lados a escuadra con el plano del recorrido o a lo largo
     de él (el corte entre el tramo y el arco, el cilindro de la parábola de puntos a la misma
     distancia de la recta y de la circunferencia), exacto contra la integral propia, en 2,5 s
     (0,16 s por el lado de fuera). Arreglos que salieron por el camino: la propiedad de la barra que
     roza una bola (7d-4) fallaba al azar en la puerta (la marcha desde la punta del lazo daba más de
     una vuelta: 12 s y negativa; ahora 115 ms y exacta), y las propiedades de `pathSweeps.test.ts`
     morían a los 30 s por defecto antes de su propio límite. La segunda lectura encontró el signo
     junto a una punta aguda, los nudos lisos de un arco NURBS tomados por esquinas (5 veces el coste)
     y una búsqueda global de más; la de la pieza 2, un arco largo bajo un perfil alto recortado
     también más allá del segundo cruce de su desplazado con la recta (3432.07 donde es 3498.13):
     arreglados, cada uno con su test. **Encontrado y sin arreglar:** la propiedad de la barra que
     roza una bola (7d-4) da, en algunas posiciones, una lente hasta un 21 % corta sin aviso (abajo,
     el punto 1 de la 7d-6); falla al azar en la puerta.
   - **7d-6 — lo que queda de la 7d-5**:
     1. **Una lente fina medida corta sin aviso**, anterior a la 7d-5: una barra de 0,02 que entra 0,001 en
        una bola de 10 en φ = 1.6112011410633063, 0.0344730377 bajo el ecuador (la semilla 766618943
        de la propiedad de `surfaceMeetings.test.ts`), 1.095e-6 donde la integral da 1.396e-6; con
        las entradas redondeadas a 4 cifras, bien. La curva de corte es buena (±0.14145 a lo largo
        de la barra, sobre la esfera a 1e-10) y el volumen no cambia al mover el sólido, así que el
        fallo está en cómo se integran sus caras sobre un lazo tan fino; no son los grupos de tramos
        (`GROUP_SPANS` a 1 da lo mismo). Primero de todo: hallarlo, o rehusar.
     2. El perfil curvo u oblicuo por dentro de una esquina junto a un arco (s122, s126, s129,
        s130), rehusado: las dos piezas recortadas se apoyan una en otra sobre el cilindro de la
        parábola, y sus bordes allí son curvas marchadas aparte (cilindro o cono contra el corte, y
        toro contra el corte) que no casan; hace falta que las dos piezas compartan esa curva
        (hacer la cara del corte una sola vez, o construir la esquina como un barrido de la
        parábola). Entre dos arcos, sin sonda.
     3. Dos caras generales que coinciden en un tramo y luego se separan (i62–i64: ACIS 4646.875,
        3758.3333 y 888.5417; la unión es B, la intersección A), hoy `1 boolean operation(s)
        failed.`: las dos splines comparten su primer tramo y se separan en el nudo con contacto C2
        (la distancia crece como el cubo), así que con la tolerancia de 1e-6 parecen coincidir
        ~0,02 de parámetro más allá; `curveMeetings` no ve el tramo compartido entre dos splines
        distintas. Camino: partir las caras en el nudo donde se separan y tratar la parte común como
        caras apoyadas.
     4. La bola tangente en el ápice a una generatriz (i52–i55), rehusada; su test «al momento»
        pasó de su límite de 5 s bajo una puerta cargada (6,5 s; 0,9 s solo).
     5. La lente de 1e-4 de hondo (1.3e-7 donde es 2.2e-8): la medida ya parte de un vértice del
        sólido; la cancelación viene del espesor frente al tamaño, y pide más precisión por cara.
     6. El coste de Hidden (los rayos contra el barrido, el cruce de un lazo con su arista, los
        contornos), sin tocar en la 7d-5.
     **Hecha en gran parte** (30/11/2026; lo demás, la 7d-7). **Lo cerrado antes de construir**
     (sweep/s131–s134, consola con MASSPROP; MPDUMP carga otra vez desde esta sesión, dos sondas
     seguidas): la esquina entre dos arcos sigue la misma regla (s131 713.7749 y s132 837.0690 por
     dentro; por integral propia de los desplazados recortados, 713.7750068 y 837.0674941; el
     cilindro de corte, el de la cónica de puntos a igual distancia de las dos circunferencias), y
     ACIS une i62 en una sola cara NURBS, la de B, con sus aristas cortadas donde se separan (V6 E8
     F4). **Hecho:** el punto 1 de raíz: la cara de la bola integraba sus columnas desde el polo,
     10³ cada una para una lente de 10⁻⁶, y la lente salía según dónde cayera alrededor de la bola,
     del 47 % corta a 54 veces ella; ahora cada lazo se integra desde su propia altura en toda
     superficie de `v` abierto, y la marcha que sale de la punta aguda de una lente (perdida por un
     lado, titubeante al volver, o sin cerrar nunca) se repite desde donde el lazo corre más recto:
     2.200 barras barridas, la peor a 7e-8 de su integral, ninguna rehusada, y la lente de 1e-4 de
     hondo (el punto 5) exacta también; la propiedad, ahora desde 1e-4 de hondo y con cota de una
     millonésima (antes, un 3,6 % de la lente). El punto 2 para un círculo o un perfil oblicuo
     (s122 810.9539436, s126 758.6291299, s129 202.6688481, s130 824.8970399, a 2e-9 de su integral
     y a 5e-3 de la superficie ajustada de ACIS): las dos piezas recortadas se reconocen en la curva
     que marchan cada una (`pieceUse`, `traceMeetings`), y salieron por el camino dos caras tomadas
     por apoyadas por los puntos de su borde común y una tira de 2e-4 de un toro contada dentro de
     su cara; el coste, de 7,1 a 3,4 s (Newton completo en la proyección sobre un perfil de spline).
     El punto 3 para dos extrusiones de splines: i62–i64 exactas, y la propiedad con el tramo
     compartido al principio o al final y alturas iguales o distintas; por el camino, un corte a
     4e-16 de un nudo que dejaba un tramo de esa anchura con su derivada sin sentido, y el recorrido
     de una cara donde dos curvas tangentes con contacto C2 salen de un vértice (las cuerdas, a una
     misma distancia); la segunda lectura de la pieza 3 encontró dos caras de una misma superficie,
     vecinas tras un corte, medidas sobre el «encuentro» de la superficie consigo misma (6839.45
     donde es 6839.41, sin aviso), arreglado, y una extrusión de una spline CV de 20 puntos medida
     un 4,6 % corta desde el primer arreglo de la sesión (la altura propia de cada lazo): las
     extrusiones vuelven a medirse desde su base, con su test, y la puerta de la pieza 3 halló lo
     mismo en un cono (una barra por su ápice, 1,4e-9 fuera de la identidad): los conos, desde su
     ápice; por qué perdían eso, sin hallar. **Encontrado y sin arreglar:** dos propiedades anteriores a esta sesión que
     fallan al azar en la puerta: la identidad de volúmenes de una caja en la esquina de s64
     (`pathSweeps.test.ts`, unas 5 de 300 a 1e-6, las caras del toro y del cilindro cortados a 3e-9
     de su flujo) y «holds a curved profile's corners beside an arc» (semilla 158228354: un
     círculo de radio 1.6956 sobre la trayectoria rehusado, igual en 9739967c).
   - **7d-7 — lo que queda de la 7d-6**, por este orden:
     1. Las dos propiedades que fallan al azar en la puerta (arriba): reproducirlas y arreglarlas
        de raíz; y por qué la cara de una extrusión medida desde la mitad de su lazo pierde un
        4,6 % con una spline de 20 puntos, y la de un cono 1,4e-9 (hoy, desde su base y su
        ápice, como antes).
     2. La esquina entre dos arcos con el perfil por dentro (s131, s132): el cilindro de la cónica
        en `insideCut` y el recorte de un arco a cada lado.
     3. Dos extrusiones de splines con los mismos extremos que se cruzan entre ellos, rehusadas
        más de la mitad de las veces (sin tramo compartido; sin sonda); dos que se tocan cara
        contra cara en su tramo compartido (la unión rehusada), y las caras de barridos, NURBS o
        revoluciones que coinciden en parte.
     4. La bola tangente en el ápice a una generatriz (i52–i55), rehusada.
     5. Un perfil con splines por dentro de una esquina junto a un arco, rehusado al momento (sus
        encuentros tardan más de 10 s y alguno se rehúsa).
     6. El coste de Hidden, sin tocar.
     **Hecha en parte** (1/12/2026; lo demás, la 7d-8). **Lo cerrado antes de construir**
     (sweep/s135, s136, consola con MASSPROP; MPDUMP carga, dos sondas seguidas al empezar): el
     rectángulo entre dos arcos sigue la regla de los desplazados recortados a la última cifra
     (421.5763 y 554.8044). **Hecho:** el punto 1 de raíz, las dos propiedades: el vértice donde
     una cara corta una arista marchada quedaba en su spline, a 2–3e-7 del punto de las tres
     superficies, y el corte con que se desenrolla la cara del toro (cerrada en u y en v) cruzaba
     las aristas marchadas en su spline y no en su encuentro (el tubo de s64, 2,6e-7 sobre su
     integral; ahora 5,6e-10): 1.300 cajas, ninguna rehusada, la peor a 7,9e-10 (antes 7,9e-7) y
     la cota de la propiedad a 5e-9; el círculo de 1.6956, un nodo de tangencia tomado de un punto
     difuso a 1,2e-6 y puesto dos veces en cada pasada: ahora el punto donde las normales son
     paralelas, una vez por pasada (600 radios, ninguno rehusado, el peor a 5,6e-10, cota 5e-9).
     De ahí salió el punto 4: la bola tangente en el ápice (i52–i55) se combina en los dos
     órdenes, exacta (0,8π, 306.1182119, 259.2861137); la lectura de su revisión halló la pasada
     partida en el arranque de una pista cerrada. Las del punto 1, segunda parte: el lado de una
     extrusión leía el final de su arista en la rama equivocada del perfil (u 14,24 de 17), la
     arista marchada junto al ápice de un cono giraba media vuelta de u dentro de un tramo, y
     `sameSurface` no reconocía una extrusión consigo misma (6839.45 donde es 6839.41): las tres
     arregladas, y las extrusiones se miden desde la altura propia de su lazo; los conos vuelven a
     su ápice (una barra que les quita el ápice salía 1,06e-7 fuera desde la mitad; sin hallar).
     El punto 2:
     el cilindro de la cónica (elipse, hipérbola o mediatriz) como Bézier racional cuadrática,
     exacta: s131 713.7750068, s132 837.0674941, s135 y s136 a 1e-9 de su integral; uno de cada
     diez círculos ahí se rehúsa, y su segunda lectura halló una esquina de más de unos 145° medida un
     5,7 % larga sin aviso y piezas que se solapan: ahora se rehúsan (600 esquinas al azar, 461
     hechas a 1,2e-10 de su integral). **Encontrado y sin arreglar:** el comando SWEEP recorre una
     polilínea de arcos designada más cerca de su final desde ese final (la regla de s36–s38) y
     AutoCAD, en s131–s136, desde su principio: el perfil cae al otro lado (nuestra s131 es su
     s133); de 100 bolas tangentes en el ápice de otros conos, 81 se rehúsan (en 1,3 s; antes
     hasta 86 s) y de las 19 combinadas, cinco rompen la identidad de volúmenes entre 3,6e-7 y
     2,5e-6 (tres ya antes).
   - **7d-8 — lo que queda de la 7d-7**, por este orden:
     1. Las bolas tangentes en el ápice que se combinan con la identidad rota hasta 2,5e-6
        (cinco de 100, tres ya en la 7d-6): hallarlo, o rehusar. Un resultado erróneo sin aviso.
     2. El sentido en que SWEEP recorre una polilínea designada más cerca de su final (s131–s136
        frente a s36–s38): sondear la regla de AutoCAD (¿por segmento?, ¿por tipo de objeto?).
     3. Dos extrusiones de splines con los mismos extremos que se cruzan entre ellos (sin sonda),
        dos que se tocan cara contra cara en su tramo compartido, y las caras de barridos, NURBS o
        revoluciones que coinciden en parte.
     4. El círculo entre dos arcos rehusado una de cada diez veces (la unión de las dos piezas).
     5. Por qué un cono al que una barra quita el ápice, medido desde la mitad de su lazo, sale
        1,06e-7 fuera (hoy, desde su ápice); y la propiedad de las barras por el ápice, que con
        8 tiradas y un 18 % de rehúses falla «más hechas que rehusadas» una puerta de cada 25.
     6. Un perfil con splines por dentro de una esquina junto a un arco; el coste de Hidden.
     **Hecha en parte** (1/12/2026; lo demás, la 7d-9). **Lo cerrado antes de construir**
     (sweep/s137–s190 y ssi/i75–i78, consola con MASSPROP; MPDUMP no cargó, NETLOAD falló dos
     veces seguidas al empezar, y la topología se leyó con EXPLODE): SWEEP recorre el camino desde
     el extremo más cercano a la designación, en planta, por los extremos del camino entero, en
     líneas, arcos, polilíneas de tramos o de arcos y splines (s137–s165: la regla de s36–s38, ya la
     nuestra; en la consola, designar un arco pide PICKBOX 40, porque la designación cae en su
     teselado); lo que difería en s131–s136 era el giro del perfil: donde un arco sale hacia −X,
     AutoCAD pone su X en +Y, como hacia +X, gire hacia donde gire y desde cualquier extremo
     (s166–s177), y una línea hacia −X la pone en −Y (s138): la T.y del arco allí es el seno de π.
     Recorrida s131 desde su principio, con el primer arco encogiendo su desplazado hacia la
     esquina, AutoCAD deja un sólido cortado cerca del cruce de los desplazados, sin la pieza del
     segundo arco (s158 77.8282, s178 322.2290, s179 169.3996, s185, s187), con una regla sin hallar;
     con el primero creciendo, o los dos, la regla de los desplazados recortados (s159, s182, s183,
     s188). Dos extrusiones de splines CV por los mismos extremos que se cruzan tres veces (i75–i78):
     ACIS las combina, 4337.0692 y 3179.5888 (7 piezas tras EXPLODE), y con una 15 de alta 6216.2430
     y 3179.6125, las cifras de su ajuste (las exactas, 4337.0778391, 3179.5888276 y 6216.2445057).
     **Hecho:** el punto 1: de 300 bolas tangentes en el ápice de otros conos, en los dos órdenes,
     ninguna errónea (en `b6bcc970`, 22 y 24 fuera de 1e-9 de sus volúmenes, una un 8,5 %), 59 y 55
     hechas a 1e-9 de su integral por secciones, las demás rehusadas; tres causas: el nodo que la
     marcha tomaba junto al ápice, 3,8e-4 fuera de él, puesto en el lazo en su lugar; la cara de la
     bola medida con su lazo a un seno de 0,34 de su polo, 1,4e-6 fuera (ahora sobre otro eje desde
     0,6: medido, sin explicar); y lo que queda, la cara de la bola junto a un encuentro casi tangente
     al cono en toda su vuelta, que la booleana mide otra vez y rehúsa si no cierra (`brepOpening`),
     también con un cilindro por el ápice: la segunda lectura halló uno, anterior a la sesión, con el
     ápice 1e-6 dentro de su lado, 9,18e-3 fuera, y ahora se rehúsa. El punto 2: el giro del perfil
     en el arco, s131–s136 por el comando con las cifras de AutoCAD, y la esquina que AutoCAD trunca,
     rehusada. Del punto 4, las extrusiones que se cruzan, exactas por el comando (ya lo eran en
     `b6bcc970`, con JOIN y con REGION: las 20 de un barrido; la cifra de la 7d-7 no se reproduce),
     con su sonda y su propiedad, y las páginas de UNION, SUBTRACT e INTERSECT ya no las cuentan
     entre lo rehusado. Del punto 5, la propiedad de las barras por el ápice, con 16 tiradas y «al
     menos tantas hechas como rehusadas» (una puerta de cada ~2.500), y la del círculo entre dos arcos,
     que fallaba una de cada ~35 (los círculos por VALLEY rehusados un 13 %, como antes), con 6
     tiradas y los rectángulos contados como hechos. **El punto 3, hallado en
     parte:** desde la mitad del lazo, la regla a lo largo del encuentro perdía 1,01e-6 de la media
     vuelta que da u junto al ápice (desde el ápice no cuesta nada: la columna es nula allí);
     comprobada contra la carrera de u y partida, esa semilla salió exacta (4,5e-13), pero la segunda
     lectura halló otra barra, cuyo lado pasa a 1e-5 del ápice, 1,4e-7 fuera desde la mitad (2e-11
     desde el ápice), y los conos siguen midiéndose desde el ápice, con el porqué escrito en
     `loopReference`. **Encontrado y sin arreglar:** por qué la cara de la bola junto a un encuentro
     casi tangente sale fuera (ni la regla, ni la derivada, ni un salto de rama: medido y
     descartado); algunas que la base daba exactas, ahora rehusadas (8 y 15 de 300); y de la segunda
     lectura, anteriores a la sesión, una bola un pelo dentro de la posición tangente que tarda más de
     un minuto, y una barra horizontal que pasa a 3,3e-6 del ápice combinada como si no se tocaran
     (comparten 0,0044).
   - **7d-9 — lo que queda de la 7d-8**, por este orden:
     1. Lo que la segunda lectura halló junto al ápice, anterior a la sesión y sin arreglar: la
        barra horizontal combinada como si no se tocara (0,0044 sin aviso) y la bola un pelo dentro
        de la tangencia que no acaba.
     2. La bola tangente en el ápice que se rehúsa (241 y 245 de 300, AutoCAD combina i52): por qué
        la cara de la bola junto a un encuentro casi tangente al cono pierde hasta 1e-6, y por qué
        medirla sobre un eje a 0,6 de su lazo lo arregla; el parche de la bola sin punto interior
        junto a la cúspide del ápice (la 31, la 81); y el cono desde la altura de su lazo (la barra a
        1e-5 del ápice).
     3. La esquina entre dos arcos alcanzada por un desplazado que encoge (s158, s178, s179, s185,
        s187): la regla con que AutoCAD la trunca.
     4. Dos extrusiones de splines que se tocan cara contra cara en su tramo compartido (la unión
        rehusada) y las caras de barridos, NURBS o revoluciones que coinciden en parte.
     5. La propiedad «keep their volume and moments through a mirror and a scale» de
        `sweeps.test.ts`, que falló en la puerta con la semilla 90905575 (un revolve de radio 0,03 a
        mil del origen, 5,17e-8 sobre su cota de 5e-8; igual en `b6bcc970`): reproducida, sin
        arreglar.
     6. El círculo entre dos arcos rehusado una de cada diez veces; un perfil con splines por dentro
        de una esquina junto a un arco; el coste de Hidden.
     **Hecha en parte** (1/12/2026; lo demás, la 7d-10). **Lo cerrado antes de construir**
     (sweep/s158, s178, s179, s185 y s187 otra vez, con MPDUMP, que vuelve a cargar: tres sondas
     seguidas al empezar): la esquina entre dos arcos alcanzada por un desplazado que encoge, con el
     segundo creciendo, es el primer tramo menos el agujero del segundo, lo que queda hacia su centro
     desde su pared interior dentro de sus ángulos, y del segundo tramo solo esa pared (las caras de
     s178: el toro del primer arco, un trozo del toro del segundo, R 23, y la tapa de salida); por una
     integral propia de esa región, s158 77.8275932, s178 322.2257390, s179 169.3995704 y s187
     77.6072295 (MPDUMP 77.8275937, 322.2257117 y 77.6072335); con los dos encogiendo (s185, 90.8398)
     AutoCAD guarda los dos tramos, cortados por otra regla, sin hallar. **Hecho:** el punto 1: la
     barra horizontal, exacta en los dos órdenes (la punta de su lazo junto al ápice se curva con un
     radio de 9,5e-7 y la marcha, con su giro por paso limitado aun en el paso más corto, se perdía:
     ahora toma hasta 0,6 ahí); un lazo de diez tolerancias es un punto de contacto, y un encuentro
     abierto con un extremo dentro de las dos caras se rehúsa en vez de perderse sin aviso; la bola
     un pelo dentro de la tangencia, rehusada en 1 s (más de 2.000 pares de tramos casi tangentes es
     tocarse a lo largo de una curva). De 400 barras al azar junto al ápice, 23 erróneas sin aviso en
     `571d457b` (26 en `b6bcc970`), ninguna ahora, 682 hechas. El punto 2, hallado de raíz: la
     cúspide del lazo en el ápice, sus dos ramas más cerca que el ajuste de la spline, donde los
     puntos de Newton caían en una u otra; sobre un eje cuyo meridiano sigue la cúspide las ramas se
     separan en `u` y la regla perdía 7e-7 de su vuelta (por eso salía exacta «sobre otro eje»): la
     cara de la bola se mide sobre `n × d`, donde siguen un paralelo, y a 1e-4 de la arista de la
     cúspide las dos caras miden sobre la spline; el nodo que `withNodes` tomaba a 1,5e-4 del ápice
     dejaba una astilla del cono sin punto interior (la 31, la 81): ya no. De 300 bolas tangentes en
     los dos órdenes, 402 de 600 hechas (109 en `571d457b`), ninguna errónea, lo compartido a 1e-12
     y la unión y las diferencias a 8,8e-9 en el mío y hasta 3,5e-8 (1,2e-10 de los volúmenes) en el
     de la segunda lectura; un pelo a cada lado, 103 de 400 (31; 57 pasaban de dos minutos). La
     segunda lectura (una hora, sus integrales propias) halló dos cifras erróneas nuevas, arregladas
     en `4ec06491`: una barra horizontal a 5,5e-7 del ápice combinada como si no se tocaran (la marcha
     cerrada en el ápice por puntos que Newton no asentó; ahora `refined` los rehúsa y un tramo de
     encuentro fuera de las dos superficies se rehúsa en vez de saltarse), y una bola cortada por dos
     barras tangentes entre sí, cuya cúspide no está en un ápice, medida sobre el eje de la cúspide
     4,3e-8 fuera (el eje y la spline de la cúspide, solo en el ápice de un cono). El punto 3,
     hallado: `u` gira media vuelta en 1e-5 junto al ápice y `PIECE_UNEVENNESS` deja la pieza con
     ese pico entera, Gauss 1e-4 corto en ella; a 1e-6 de vuelta
     el cono desde la mitad sale exacto (3,9e-11 la barra a 1e-5), pero de 300 barras rehúsa 22 más
     que desde el ápice, en el triple de tiempo: el cono sigue midiéndose desde el ápice, con el
     porqué en `loopReference`. El punto 4: la regla, construida para un camino de esos dos arcos
     (un perfil que de altura en altura no se cruza a sí mismo y cuyo final cae en el agujero),
     s158, s178, s179 y s187 por el comando, y de 300 esquinas al azar con un rectángulo, 295 hechas
     a 3e-11 de una de dos integrales propias por secciones; s185 y lo demás, rehusado. Su segunda
     lectura (1.160 esquinas, 11 perfiles) halló el perfil leído a 63 alturas: una muesca más fina
     que su paso o el vértice de un triángulo entre ellas, 1,5e-5 y 1e-8 fuera sin aviso; ahora se
     lee exacto (un perfil convexo: los vértices de un polígono, los extremos de un círculo o una
     elipse; lo demás, rehusado), en `e69bb8a9`, que arregla también una regresión de `4ec06491`: un
     cono con una barra inclinada cuyas tapas alcanzan el otro manto rehusado (la cónica de un plano
     sigue tras el ápice fuera de las dos caras).
     **Encontrado y sin arreglar:** la propiedad «holds vol(A ∪ B) … for splines through the same
     ends that cross between them» (`sharedStretchSolids.test.ts`) falló en la puerta de la primera
     pieza con un contraejemplo de dos splines casi a ras en un tramo (encogido: 9,12e-6 fuera sin
     aviso, igual en `571d457b`; 1 de 300 en un barrido): su `within` tomaba `fc.integer`, que
     fast-check sesga hacia los extremos y llevaba varias medidas al mínimo, como el de
     `surfaceMeetings.test.ts` y el de `pathSweeps.test.ts` (sin sesgo desde `e1719a94`).
   - **7d-10 — lo que queda de la 7d-9**, por este orden:
     1. Cifras erróneas sin aviso anteriores a la sesión: dos extrusiones de splines casi a ras en un
        tramo (9,12e-6; `within` ya sin sesgo, `e1719a94`, lo hace raro, no lo arregla), dos barras en
        ángulo recto tangentes por dentro (4,4e-5 en un orden), una bola y una barra a 1,6e-9 de la
        tangencia por dentro (5,6e-6 en un orden) y una barra junto al ápice (9e-9); y las uniones de
        las bolas tangentes en el ápice hasta 3,5e-8 que `brepOpening` no distingue.
     2. Las bolas tangentes en el ápice que aún se rehúsan (198 de 600: 162 «unsupported», el tope de
        pares o la búsqueda de lazos, 36 «failed»), y las de un pelo a cada lado (297 de 400).
     3. La esquina entre dos arcos con los dos desplazados encogiendo (s185, 90.8398), con más
        tramos que esos dos o con un perfil no convexo (sin sonda).
     4. Dos extrusiones de splines que se tocan cara contra cara en su tramo compartido (la unión
        rehusada) y las caras de barridos, NURBS o revoluciones que coinciden en parte.
     5. La semilla 90905575 de `sweeps.test.ts` (un revolve de radio 0,03 a mil del origen, 5,17e-8
        sobre su cota de 5e-8), sin tocar.
     6. El círculo entre dos arcos rehusado un 13 % por VALLEY; un perfil con splines por dentro de
        una esquina junto a un arco; el coste de Hidden.
     **Hecha en parte** (1/12/2026; lo demás, la 7d-11). **Lo cerrado antes de construir**
     (sweep/s185 otra vez con MPDUMP, que carga: dos sondas seguidas al empezar): con los dos
     desplazados encogiendo, AutoCAD deja cuatro caras: la tapa de entrada entera, el toro del primer
     arco (R 17) hasta su encuentro con el del segundo, que pasa por el cruce de los desplazados
     ((36.087119, 3.456440), arriba y abajo del tubo), el toro del segundo (R 7) desde allí, y la
     tapa de salida cortada por el tubo del primero (1.06774 de π). La regla candidata, la unión de
     los dos tramos menos la cola del primero más allá del tubo del segundo y la cabeza del segundo
     antes del primero, da esas cuatro caras con sus áreas a 6e-5, pero 90.83707 donde MPDUMP da
     90.8397527: AutoCAD guarda 2,7e-3 más, una rebanada entre los dos tubos junto al cruce, sin
     hallar (nuestras cifras de esas piezas, contrastadas con una integral propia por rebanadas).
     **Hecho:** el punto 1 de raíz, cada contraejemplo como test fijo que falla sin el arreglo: el
     encuentro cortado en un nodo donde las superficies se tocan, que con una holgura menor que la
     tolerancia es un cuello, se mide sobre la spline a través de él (`touchReach`, la spline doblada
     sobre el encuentro donde cede a él), y las pistas donde se pone un nodo se comprueban otra vez
     contra el encuentro (un tramo de 0,126 marchado a través del nodo quedaba combado 1e-2 junto a
     él); un resultado cortado así se mide otra vez y se rehúsa si no cierra; un grupo de tramos no
     mide más de ocho de los que tiene al lado (la barra junto al ápice, 2e-9 de `u` perdidos); el
     encuentro de dos curvas se toma solo donde Newton se asienta (las splines que salen de un
     extremo con una tangente, empalmadas en un punto a 6,6e-7 de la otra); y dos sólidos cuyas
     caras se cruzan nunca dan una intersección ni una diferencia vacías (una bola tangente en el
     ápice, su encuentro duplicado por un lazo de 0,0094, vacía donde comparten 0,21). El punto 2,
     hallado: la cara de fuera de la bola alcanza un polo del eje con que se mide y sus columnas
     subían desde él, tan largas como la bola; desde la altura de su lazo, exactas (6e-11). Barridos
     de 300 semillas por familia, en los dos órdenes, contra integrales propias comprobadas de dos
     maneras (la base `bccc07d8` y ahora; por semilla y orden, hechas a 1e-9, rehusadas, erróneas):
     barras tangentes por dentro, 187, 259 y 154 (una 22 fuera), ahora 331, 269 y 0 (la peor a
     2,7e-10; `571d457b`, como la base); una bola y una barra así, 31, 334 y 235, ahora 252, 347 y 1
     (1,4e-9); la barra junto al ápice, 292, 300 y 8, ahora 300, 300 y 0; las bolas tangentes en el
     ápice, 395, 198 y 7, ahora 404, 196 y 0 (2e-10); un pelo a cada lado (200), 88, 292 y 20, ahora
     102, 296 y 2 (7e-9 y 1,5e-9, las dos ya en la base); las extrusiones de splines, 5 y 1 erróneas
     de 300, ahora ninguna (98 de la tanda uniforme). **Encontrado y sin arreglar:** las dos bolas
     de un pelo de arriba (lo compartido 7e-9 corto, en los dos órdenes), la bola con la barra a
     1,4e-9; la semilla 90905575 de `sweeps.test.ts` reproducida (una revolución de volumen 7e-8 a 244
     del origen a lo largo de su eje, 5,9e-8 sobre su cota relativa), sin arreglar. La segunda lectura
     (una hora, sus integrales propias, dos maneras cada una) confirmó las cinco familias, unas 600
     cifras erróneas de la base hechas exactas o rehusadas sin coste, y halló, anteriores a la sesión
     e iguales en la base: dos barras en ángulo recto de ejes que se cortan y radios a 6e-6, lo
     compartido 2,4e-4 corto en los dos órdenes; una barra cuyo lado pasa a menos de 1e-7 del ápice,
     la barra primero, hasta 3,3e-7; dos extrusiones de splines con sus dos primeros puntos comunes y
     alturas distintas, una unión 8,4e-8 fuera (la base, 1,2e-7); dos que se cruzan a ángulo rasante,
     una diferencia vacía donde es 5,9e-4 (las normales casi paralelas: la negativa de la vacía no
     la ve); y dos bolas con barra a 1,2 y 1,8e-9. La comprobación otra vez tras los nodos rehúsa
     algunos casos que la base hacía en parte bien (15 de 612 operaciones en sus barras; esos casos
     tenían otras a 4e-5). La puerta del commit de documentación halló una regresión de la primera
     pieza: una caja en la esquina de s64 (la semilla 1573079614 de `pathSweeps.test.ts`), 6,1e-5
     fuera, donde el toro y el cilindro del relleno se tocan exactamente y no hay cuello: el tramo
     sobre la spline crece ahora con la holgura de las superficies en el nodo (nada donde es cero);
     un umbral de la holgura, probado antes, dejaba fuera cuellos de 1e-14 (6,2e-9; su segunda
     lectura). Su segunda lectura (3.000 casos más, girados y lejos del origen) no halló nada contra
     él, y sí, anteriores: el tubo de s64 girado en el espacio, cajas hasta 4,3e-6 fuera (girado y a
     1.000 del origen, el tubo no se hace), y dos barras de un mismo radio a 1e-10–1e-9 del toque,
     hasta 1,06e-8. Otra semilla de esa puerta, una caja con un toro enorme (1455761761 de
     `solidBooleans.test.ts`, 1,06e-5 fuera de la identidad), es anterior: igual en la base.
   - **7d-11 — lo que queda de la 7d-10**, por este orden:
     1. Cifras erróneas sin aviso anteriores, halladas por la segunda lectura de la 7d-10: las barras
        en ángulo recto de radios a 6e-6 (2,4e-4), la barra a menos de 1e-7 del ápice (3,3e-7), las
        extrusiones de splines con dos puntos comunes y alturas distintas (8,4e-8) y las que se
        cruzan a ángulo rasante (una diferencia vacía, 5,9e-4); las bolas de un pelo junto a la
        tangencia en el ápice con lo compartido 7e-9 corto (dos de 400), y la bola con la barra
        tangente por dentro a 1,2–1,8e-9; la caja con el toro enorme (semilla 1455761761, 1,06e-5),
        el tubo de s64 girado (4,3e-6; a 1.000, sin hacer) y las barras de un mismo radio a 1e-10 del
        toque (1,06e-8).
     2. Las bolas tangentes en el ápice que aún se rehúsan (196 de 600, casi todas «unsupported» en
        el encuentro: el tope de pares, la búsqueda de lazos o el encuentro sin verificar), y las de
        un pelo a cada lado (296 de 400).
     3. La esquina entre dos arcos con los dos desplazados encogiendo (s185: la rebanada de 2,7e-3
        entre los tubos que AutoCAD guarda), con más tramos o con un perfil no convexo.
     4. Dos extrusiones de splines que se tocan cara contra cara en su tramo compartido y las caras
        de barridos, NURBS o revoluciones que coinciden en parte.
     5. La semilla 90905575 de `sweeps.test.ts`; el círculo entre dos arcos rehusado un 13 % por
        VALLEY; un perfil con splines por dentro de una esquina junto a un arco; el coste de Hidden.
     **Hecha en parte** (2/12/2026; lo demás, la 7d-12). MPDUMP carga (dos sondas seguidas). **Hecho**
     el punto 1, de raíz o rehusado, cada contraejemplo como test fijo, con barridos de cientos de
     semillas en los dos órdenes (holguras log-uniformes desde 1e-15, giros, hasta 1.000 del origen)
     contra integrales propias por secciones partidas, en `bccc07d8`, `0e21e870` y ahora (hechas a
     1e-9 / rehusadas / erróneas): las barras de ejes que se cortan y radios casi iguales, el cuártico
     ajustado por puntos parejos en el ángulo que cortaban el codo (2,44e-4): refinado donde gira,
     graduado entre cuerdas vecinas (su segunda lectura halló el cruce casi paralelo, 1,2e-7) y
     empezado donde la altura es mayor; radios a 1e-12–1e-9 de sí, ejes a 1e-12 del radio–la
     tolerancia o a menos de 0,005 rad de paralelos con radios distintos, rehusados (cruzadas
     294/20/286 → 518/82/0; ejes separados 287/43/70 → 177/223/0; casi paralelas 0/178/222 → 400/0/0
     a 1,6e-11 relativo); el toro enorme (la semilla 1455761761): lo que queda de un toro al que un
     plano quita un casquete, con los cruces del corte vueltos dos veces al revés (1,3e-4 del
     casquete; su segunda lectura: 46 cifras más cerca, ninguna peor); la barra junto al ápice, una
     apertura en el ápice medida desde otro punto: volumen y momentos ahora desde el ápice
     (`brepMeasurePoint`; 290/82/28 → 312/88/0); las extrusiones de splines: la de dos puntos comunes,
     la tapa medida sobre su spline con cuerdas a sus vértices (8,4e-8), y las caras que yacen una en
     otra a menos de diez tolerancias, o dos planos tomados por uno, separadas más de una centésima
     de ella, rehusadas (5,9e-4, 2,4e-3, 1,46e-6, 6,1e-2: rasantes 101/103/188 → 106/180/110 antes de
     las dos últimas negativas; dos puntos comunes 292/105/3 → 295/105/0); las barras de un mismo
     radio a 1e-10 del toque, rehusadas. La segunda lectura del ápice y la de las dos últimas
     negativas de las splines no llegaron a informar: se acabó su presupuesto (sin segunda lectura).
     **Sin arreglar** (anterior): el tubo de s64 girado, cuyo propio volumen sale 4,5e-4 fuera (los
     puntos del encuentro donde el toro y el cilindro se tocan, mal condicionados una vez girado; un
     suelo de ruido en `touchReach` lo bajaba a 1e-7 pero rompía las barras y bolas tangentes por
     dentro, 0 → 28 erróneas: descartado, como en la 7d-10), y construido girado SWEEP lo rehúsa en
     casi todos los ángulos; las bolas de un pelo junto a la tangencia en el ápice (una de 150,
     3,8e-9) y la bola con la barra por dentro (3 de 400, 1,1–1,4e-9). **Encontrado**, anterior y
     sin arreglar: un toro de cuerno o a 6,4e-4 de serlo con una caja, del 10 al 200 % fuera
     (comprobado con un Monte Carlo propio: 22 %), casquetes finos junto a la tangencia exterior
     (2,3e-4 del casquete), siete diferencias de toro y caja devueltas abiertas, dos extrusiones de
     splines que llegan casi tangentes a su extremo común (2,4e-4 en tres de seis operaciones), las
     separadas menos de una centésima de la tolerancia (la lámina perdida), un círculo racional
     extruido y un cilindro de radios a 1e-11–1e-8 (3,1e-6) y la elipse de dos cilindros de un radio a
     0,004 rad de paralelos (1,6e-9). Los puntos 2 a 5, sin tocar: las bolas tangentes en el ápice
     siguen igual (217/83/0 de 300 en `0e21e870` y ahora).
   - **7d-12 — lo que queda de la 7d-11**, por este orden:
     1. Cifras erróneas sin aviso anteriores: el toro de cuerno o casi con una caja (10–200 %), los
        casquetes finos de un toro, las diferencias devueltas abiertas, el tubo de s64 girado (4,5e-4)
        y su construcción girada rehusada, las extrusiones de splines casi tangentes en su extremo
        común (2,4e-4), las separadas menos de una centésima de la tolerancia y el círculo racional
        con el cilindro a 1e-8, las bolas de un pelo junto al ápice (3,8e-9) y la bola con la barra
        por dentro (1,4e-9). Y la segunda lectura que faltó: el ápice, `lyingApart` y `sameApart`.
     2. Los puntos 2 a 5 de la 7d-11.

     **Adelantado** (3/12/2026), por las tres semillas que tumbaban la puerta de cualquier sesión:
     dos extrusiones de splines que se cruzan otra vez a menos de una muestra de su extremo común
     fallaban (la recta del cruce perdida, la lámina entre ellas sin punto con que clasificarla, o
     un punto de ella leído dentro de la tapa del otro por un rayo casi a lo largo de la spline), y
     `brepVolume` de un cono a 3,6e-15 de un cilindro salía 1,8e-2 fuera (sus alturas medidas desde
     el ápice, a 1,4e13). En un barrido de 400 casos de la propiedad de los cruces, de 4 fallos a 1,
     que el arreglo del rayo resuelve (en la prueba fija); en otros 400 con todo, 1: una lámina de 2,7e-5 de ancho a 0,06 del extremo, casi tangentes, que sigue
     en el punto 1 con las demás casi tangentes.

     **Hecha en parte** (5/12/2026; lo demás, la 7d-13). **Hecho**: los casquetes finos de un toro,
     que una caja quita por fuera: la cara alrededor del toro se desenrolla en un corte puesto en el
     mayor hueco entre sus lazos, al otro lado del tubo para un lazo pequeño, y sus columnas
     recorrían medio tubo hasta él; un casquete de 1e-5 de un toro de 10 y 3 salía −1,6e-6 donde es
     1,96e-9, y uno de 1e-4 de 5 y 3, un 4,9 % fuera. Ahora un lazo que no gira en `u` las integra
     desde la mitad de su propia altura (`cutLoopReference`), como ya hacían los barridos y las NURBS:
     de 1e-1 a 1e-5 de grueso, de pie y girados a 1.000 del origen, a menos de 1e-8 de su integral
     propia (su segunda lectura, unas 1.000 booleanas y las 644 pruebas de toros: igual o mejor en
     todo, ninguna peor). **No reproducido**: el toro de cuerno o a 6,4e-4 de serlo con una caja (unas
     3.500 operaciones, aquí y en `91a56cf9`: todas exactas o rehusadas, ninguna abierta). **La
     segunda lectura que faltó** (el ápice, `lyingApart` y `sameApart`): una regresión de la 7d-11,
     cajas y cilindros apilados o de lado a 2e-8–5e-7 rehusados todos (`sameApart` rehusaba cualquier
     par de planos así; antes se combinaban perdiendo solo la lámina), arreglada: solo se rehúsan
     planos limitados por una arista spline o de barrido; y dos prismas, uno reflejado sobre el otro,
     con las tapas a 1e-9–1e-6, la unión 0,102 fuera, ahora rehusados (`sameApart` lee puntos de sus
     aristas, no solo los vértices, a una diezmilésima de la tolerancia).
   - **7d-13 — lo que queda de la 7d-12**, por este orden:
     1. De la segunda lectura del ápice (sin arreglar, cifras pequeñas): dos ápices de cono en un
        sólido, medido desde el primero (1e-7 relativo, la unión de dos uniones barra–cono); la punta de
        una pirámide con una barra que pasa a 2e-8 (3,2e-7 absoluto: el mismo agujero que el cono, que
        `brepMeasurePoint` no cubre); los momentos de MASSPROP de la tapa de spline, medidos aún sobre
        sus lazos sin ajustar (`planeFaceMoments`, 1,4e-11); el muestreo de `lyingApart`, que se salta
        un bulto entre muestras (tapado por otra negativa, que tarda 35–70 s).
     2. El punto 1 de la 7d-12 sin tocar: el tubo de s64 girado y su construcción girada rehusada,
        las extrusiones de splines casi tangentes en su extremo común (2,4e-4), las separadas menos de
        una centésima de la tolerancia, el círculo racional con el cilindro a 1e-8, las bolas de un
        pelo junto al ápice (3,8e-9) y la bola con la barra por dentro (1,4e-9).
     3. Los puntos 2 a 5 de la 7d-11.

     **Hecha en parte** (5/12/2026). **Hecho** del punto 1: un sólido de piezas que no comparten
     arista se mide pieza a pieza, cada una desde su propio punto (`brepMeasureParts`): dos uniones de
     barra y cono, cada una con su agujero en el ápice, a 1.000 una de otra, salían 6,9e-5 fuera (8,3e-5
     la otra primero), y MASSPROP igual; ahora exactas. Los momentos de MASSPROP leen la arista spline
     de una tapa como su volumen (`planeSplineEdge`: su curva y dos cuerdas a sus vértices), 8,4e-8 →
     exacto. `lyingApart` lee cada tramo de la spline y afina alrededor del más lejano: un punto de
     control movido 2e-8 entre dos muestras se leía 8,2e-9, bajo la traza, donde se separan 1,2e-8.
     Su segunda lectura: las piezas, a 1e5 del origen, con huecos e islas, y los momentos, sumables a
     9e-14, iguales o mejores que antes; la primera versión de `lyingApart`, que seguía la otra curva por
     Newton, no pasaba la costura de una spline cerrada y rehusaba dos anillos dibujados desde otro
     punto (24 de 24, exactos antes): ahora cada muestra se lee sobre toda la curva, y Newton solo afina.
     **Sin arreglar**: la punta de la pirámide (3,2e-7; no hay un punto genérico donde está el agujero,
     y medir desde los vértices cercanos es una heurística), anotada en la cobertura; dos agujeros en
     una misma pieza siguen medidos desde el primero. Los puntos 2 y 3, sin tocar.

     **Después, el mismo día**, del punto 2: el tubo de s64 girado en el espacio. Su volumen salía
     5,6e-4 fuera (2 giros de 10) y no por el ajuste del encuentro: junto al extremo de la arista
     marchada donde el toro toca el cilindro de la pierna, el punto del encuentro que Newton buscaba
     en una unión 1,3e-11 tras el extremo caía 5,6e-5 lejos para una cara y 6,7e-5 para la otra, que
     ya no cerraban. Compartido por las dos caras, sigue fuera de las dos superficies (6,2e-7 del
     tubo). Ahora el punto de Newton en esa unión se toma solo si dista de la spline menos que ella del
     vértice del extremo más cercano (las dos curvas salen de él), y si no, el de la spline: girado,
     dentro de 3e-9 del exacto (40 giros; 7e-9 a 1.000 del origen), y las cajas en su esquina dentro
     de 1,8e-9 (300 operaciones; antes 15 hasta 8,3e-4). Ni por una distancia fija (la primera
     versión: el ajuste crece con SCALE, y rechazaba puntos buenos del tubo escalado y de barras a 1e5
     del origen) ni solo donde Newton converge (la segunda: junto a un cuello no converge y su punto
     es bueno; rompía una barra 1,5e-9 tras la tangencia y los sólidos con cuello escalados): las dos,
     halladas por su segunda lectura. Y `touchReach` dejaba fuera de una cara el resto de una arista de un solo
     tramo cuando el cuello acababa dentro de él (una unión 4,8e-6 abierta, rehusada). **Sin
     arreglar**: construido girado, SWEEP lo sigue rehusando en la mayoría de los ángulos (de 20 giros
     al azar, 9 hechos): la marcha a lo largo del círculo donde el toro y el cilindro del relleno se
     tocan, ya no exacto, encuentra dos ramas pegadas y pasa del tope de pares de nudos; descartadas
     esas ramas (fuera de las dos caras, normales paralelas), se hacen todos, pero hasta 2,7e-6 fuera:
     el vértice donde la pierna corta ese círculo cae 1,3e-7 fuera, mal condicionado entre dos
     superficies tangentes. Pide poner ese vértice sobre el círculo exacto; sin hacer.

     **Después, el 6/12/2026**, el tubo construido girado: hecho, los 20 giros al azar dentro de
     2,6e-13 (antes 9 hechos, hasta 3,2e-9 fuera) y en la mitad del tiempo, y girado sobre (1, 2, 3)
     cada 0,1 rad hasta 3, todos (antes 2 de 30). Tres piezas. El toro y el cilindro del relleno, que
     se tocan a lo largo del círculo del perfil, ya no se marchan: su encuentro tiene forma cerrada,
     ese círculo más el lazo `y² = 4R(R − x)` sobre el cilindro, que lo cruza arriba y abajo
     (`meridianTouch`); sin ella, 5 de 20 rehusados. El vértice de 1,3e-7 no venía de ese encuentro
     sino del paso 1 de la booleana: la circunferencia del extremo de la pierna toca el toro en el
     punto alto y el bajo del tubo, y `curveSurfaceHits` buscaba ese toque donde el nivel es menor,
     una raíz doble que el redondeo deja plana en √ε (2,8e-7 fuera); ahora, donde la pendiente
     `∇nivel · curva′` cruza cero, que es simple (sin esto, 3,2e-9 fuera). Y la pierna, cuyo eje
     pasa por el centro del toro, se encuentra con él en forma cerrada también, dos lazos
     `x² = R² ± 2Ry` que se cruzan en esos puntos (`radialTouch`): no cambia el volumen, pero la
     marcha costaba el doble y dejaba las caras de al lado 1e-9 fuera de su área (3,5e-12 ahora).
     Los lazos, por 256 puntos: por 64, las áreas 1,5e-9 fuera. Con la pierna oblicua al toro (una
     esquina de 60° o de 120°, su encuentro aún marchado), 10 giros de cada una dentro de 2,6e-13 del
     tubo sin girar: el toque arriba y abajo lo sitúa la pendiente. La segunda lectura: por un número
     fijo de puntos el lazo quedaba fuera en proporción al tamaño (2,1e-5 con un toro de 2000 y tubo
     de 200); ahora se dobla hasta quedar en la cuarta parte de la tolerancia, como la marcha
     (`touchLoop`), o se marcha.

     **Después, el 6/12/2026**, del punto 2: las extrusiones de splines que llegan casi tangentes a
     su extremo común. Reproducido en un barrido de 800 pares que se cruzan, con el segundo punto
     de control de uno igual al del otro más 1e-6–1e-2 (tangentes a ~5e-5): 62 con alguna
     operación fuera, casi todos tres de seis. Dos causas, las dos la lámina entre el extremo y un
     cruce a 0,01–0,1 de él. (1) Con la lámina bajo diez tolerancias, las aristas de A y de B del
     cruce al extremo eran un trozo, la curva del primero: la cara de B que la unión guarda allí
     quedaba con aristas de A, 4,2e-7 fuera (un tercio de la lámina). Ahora cada trozo guarda la
     curva de cada arista y las superficies de sus caras, y toma la de las caras que lo usan
     (`nativeCurves`); donde dos de ellas se pliegan una sobre otra (la lámina misma, en una
     diferencia) se rehúsa, y donde se encuentran en ángulo queda la primera, como antes (las
     piezas de SWEEP en el interior de un giro, s122–s136, rehusadas por la primera versión). (2)
     Con la lámina más ancha, el cruce caía dentro de la última cuerda de las muestras del encuentro
     de las secciones y Newton acababa en el extremo: sin esa regla, la lámina se perdía en las
     seis, 3,3e-6. Ahora se sondea la primera cuerda desde un extremo común como ya hacía
     `curveSurfaceHits` (`endCrossings`), sin leer el signo del redondeo (la primera versión
     inventaba cruces y rehusaba pares exactos de tangentes a 2e-7) y dejando fuera solo láminas
     de área bajo 1e-12 del tamaño al cuadrado; una más fina que la tolerancia y mayor se rehúsa.
     Sobre 200 pares: fuera 58 → 0 operaciones, rehusadas 324 → 360 (la diferencia que contiene la
     lámina, y las seis donde no se puede ordenar); ×1.000, 60 pares, 4 → 0; a 1e5 del origen,
     igual (allí la lámina queda bajo la tolerancia). Su segunda lectura: ninguna regresión en las
     suites (1.722 booleanas comparadas), los tres casos fijos bajo 21 transformaciones (escalas de
     0,01 a 1.000, a 1e5, girados, reflejados), 128 operaciones de rehusadas o fuera a exactas, 42 de
     fuera a rehusadas y 10 de exactas por suerte del orden o a 1e-9 a rehusadas; conos y cilindros
     de radios a 2e-8–2e-6, 16 mejores, ninguno peor. **Sin arreglar**: dos curvas exactas distintas a
     un pelo donde sus caras se encuentran en ángulo (un cilindro sobre otro 3e-7 más ancho, una
     cuña de más de 5,7° entre conos: 6,3e-8–1,9e-6, anterior), la lámina más ancha que diez
     tolerancias medida a 2,4e-6 de sí misma (a ×30 y más; nada frente a los operandos), y dos
     cruces dentro de la primera cuerda (teórico, sin caso).

     **Después, el mismo día**, del punto 2: las separadas menos de una centésima de la tolerancia.
     Reproducido en 40 pares, un punto de control de uno movido 1e-11–1e-8: tres operaciones de seis
     fuera en todos (76 de 240, 1,8e-9 a 6,7e-7). Sus caras laterales, a menos de una traza, se
     ordenaban como una superficie («same») y `keeps` guardaba la del primer sólido fuera la de
     fuera o la de dentro. Ahora una pieza que yace así sobre una cara de otra superficie, toda de
     un lado de ella por encima del redondeo (`SIDE_FLOOR`, una millonésima de la tolerancia), es
     de fuera o de dentro (`sideOf`); con puntos a los dos lados (caras que se cruzan: las piezas de
     SWEEP) sigue siendo una. Y su arista, la curva del otro: `otherVariant` mide la separación en
     varios puntos (en el medio estas curvas coinciden) y desde ese mismo umbral. Las dos
     despreciables, la de la entrega anterior incluida, bajan a 1e-18 del tamaño al cuadrado, y la
     longitud de una pieza se lee a lo largo de ella: su segunda lectura halló que con 1e-12 la
     diferencia que es la lámina salía a dos tercios de ella (13 de 40 semillas) y que una pieza
     cerrada, de cuerda nula, nunca se rehusaba (dos anillos, uno 1e-8 más ancho en un punto,
     3,2e-7). Desplazados: fuera 76 → 0, rehusadas 0 → 40 (la diferencia que es la lámina); cruces
     de la entrega anterior, fuera 26 → 0 frente a la base, con 5 de 100 pares ahora rehusados
     enteros (láminas más finas que la tolerancia que salían ~1e-9 fuera). A 1e5 del origen (la
     tolerancia 1e-4), de 30 a 21 fuera, a 1e-11 relativo, anterior. Su segunda lectura: los signos
     bien girados y reflejados, de ×0,01 a ×1.000, a 1e4 y 1e5; SWEEP en el interior de un giro y
     una caja contra sí misma inclinada 1e-13–1e-9, iguales; 4–17 % más de tiempo en las booleanas.
     **Sin arreglar** (anterior, igual antes y después): splines que se cruzan dentro de la traza
     (dos puntos movidos a lados opuestos: 42 de 240 fuera, 2e-8–6,1e-7, la lámina perdida), caras
     que yacen así espalda con espalda (una losa sobre una spline movida: 22, hasta 8e-8) y el
     círculo racional con el cilindro (2 de 6 aún fuera, un tercio de la lámina, hasta 5,2e-7).

     **Después, el mismo día**, del punto 2, tras una sesión perdida sin commit (sus tres parches,
     recuperados de sus worktrees y releídos): el círculo racional con el cilindro, en tres
     arreglos. (1) `traceNearest` tomaba por segmento toda traza en [0, 1] de derivadas finales
     iguales: el borde de la tapa del círculo (y una Bézier abierta de SPLINE, hallazgo de su segunda
     lectura) se leía a 10 de sus propios puntos; ahora lo dice la traza (`straight`, solo las
     aristas rectas). (2) Un encuentro a lo largo de la arista de una cara guarda su propia curva
     como variante de esa pieza (`meetingVariant`): intersecciones y diferencias de 1.080 casos,
     88 + 88 y 86 de fuera o abiertas a exactas, 16 a rehusadas, ninguna peor. (3) La unión que
     pide entre los lados un escalón más estrecho que la tolerancia, rehusada (`nativeCurves`,
     `STEP_MARGIN`): 418 uniones fuera → rehusadas (el cono sobre un cilindro un pelo más ancho,
     también), ninguna exacta a fuera; cuesta 112 uniones exactas a 1e-12–3e-12, bajo el suelo
     de las variantes; SWEEP, `solidPair` y las extrusiones con tramo común, idénticos. Del mismo
     punto 2: las bolas de un pelo junto al ápice (3,8e-9) no se reproducen en 200 casos ni en HEAD
     contra secciones por la latitud de la bola (las secciones por altura, atascadas en las raíces
     de los polos, daban 3,7e-9 en uno: el error era de la referencia); la bola con la barra un pelo
     por dentro, 5 de 1.200 operaciones a 5,4e-10–8,2e-10, la barra primero: el resultado queda
     abierto por un poro en el nodo del toque y se medía desde un vértice de la tapa; ahora, como en
     el ápice, desde un vértice donde dos caras se tocan (`brepMeasurePoint`): 5 → 0 fuera;
     girado y reflejado 9 → 0, ×1.000 19 → 4, a 1e5 12 → 5 (lo peor, de 2e-7 a 1,9e-9).
     **Encontrado**, anterior y sin arreglar: el anillo en el interior del giro de
     `pathSweeps.test.ts` (ELL) rehusado en 1 de 36 casos (la puerta cae ~4 % de las veces): las
     piezas recta y del arco, tangentes en la junta, comparten la cara de recorte, y la tira de ella
     más estrecha que la tolerancia se cae; la unión queda abierta ~1e-6 y `MAX_OPENING` la rehúsa,
     y una unión intermedia de las dos mitades del toro sin marca de toque pasa 6e-7 fuera.
     **Sin arreglar** (anterior, igual antes y después): splines que se cruzan dentro de la traza
     (40 pares movidos 1e-11–1e-8 a lados opuestos: las 240 operaciones fuera, 8e-10–8,2e-7, y la
     diferencia que es la lámina sola devuelta vacía), dos círculos racionales de costuras
     distintas a un pelo (hasta 1,1e-7) y un cilindro sobre otro un pelo más ancho, tomados por una
     superficie como ACIS (la política de la 7d-12: se pierde la lámina).

     **Después, el 6/12/2026**, el anillo en el interior del giro. No era la tira de la cara de
     recorte: el tubo recto y el toro del arco se tocan, normales paralelas, en lo más alto y lo más
     bajo del perfil, y la arista que comparten tras la unión (la de cada pieza con su recorte, que
     la unión quita) pasa por esos toques sin vértice en ellos. Medida sobre el encuentro tubo–toro,
     un punto de Gauss a 6e-5 del toque tomaba su tangente, el producto de las normales, 1e-5 fuera:
     esa sola columna dejaba la cara del toro 5e-7 fuera de su flujo (medida contra el cilindro
     parabólico del recorte, la misma unión cerraba a 1,75e-15). Ahora `meetingNodes` busca los
     toques en el interior de la arista (`interiorTouches`: en torno a cada corte de la spline donde
     el seno de las normales baja a un mínimo de 0,15 o menos, por sección áurea), la parte allí y
     mide las dos caras sobre la spline mientras ese seno no pasa de 1e-3 (`TOUCH_SPLINE`), doblada
     hacia el encuentro donde acaba; por el hueco, como en un extremo, no vale: el toque es exacto,
     su hueco nulo, y cada cara tomaba allí su propio punto de Newton (3,9e-8, abierta 1e-10). Los
     dos casos fijos, rehusado y 6e-7 sin aviso, exactos (5,6e-11 y 4,2e-11). En 100 anillos al
     azar: fuera de 5e-10 13 → 8, el peor 3,65e-8 → 2,5e-9; 7 de los 8, iguales antes y después, no
     son toques (buscados en todo mínimo, las mismas cifras: causa sin establecer), y el octavo pasa
     de 3,8e-10 a 5,1e-10. A ×0,01 y ×1.000, a 1e4 y 1e5 del origen, girado y reflejado (24 cada
     uno): rehusados 2 → 0, mejor o igual en todo (a 1e5 el peor 2,4e-7 → 5,3e-8). La familia de la
     bola tangente en el ápice, que también tiene toques interiores: 120 casos, mismas clases y
     cifras. Su segunda lectura: las dos caras hallan los mismos toques (367 en 128 barridos), y en
     las familias donde la booleana ya corta el encuentro en el toque (toro y barra a lo largo del
     tubo o de un radio, bolas en el ápice, barras tangentes por dentro, toro y caja tangentes; unas
     300 operaciones) todo idéntico al bit; halló que la primera versión, que pedía a un vecino del
     corte el doble de seno, perdía toques dentro de un tramo extremo o largo (2,3e-7 a 1e5 del
     origen; ahora 1,5e-9), y que el seno sin pista de proyección costaba un 5 % en las NURBS. Un
     2–6 % más de tiempo en las pruebas de SWEEP, de los encuentros y de LOFT. **Sin arreglar**: un
     anillo reflejado 5,6e-8 fuera, igual antes y después.
     **Después, el mismo día**, del punto 2: las splines que se cruzan dentro de la traza. Sus
     lados, a menos de una traza, son caras que yacen una sobre otra en parte (`partlyLying`), y su
     encuentro solo daba rulings donde los tramos compartidos acaban: las caras enteras, con puntos
     a los dos lados, quedaban como una superficie y se perdía la lámina de un lado u otro. Ahora
     `parallelMeets` añade, dentro de cada tramo compartido, el ruling donde la separación con signo
     cambia de lado por encima del redondeo (`overlapCrossings`, el mismo suelo que `SIDE_FLOOR`);
     las caras se parten allí y `sideOf` ordena cada trozo. Y las caras espalda con espalda, que
     `placeOf` tomaba por una superficie sin mirar de qué lado quedaba cada una («opposite»), pasan
     también por `sideOf`: la ranura entre ellas y la lámina donde se solapan se rehúsan como las
     demás láminas. En 40 pares (dos puntos movidos 1e-11–1e-8 a lados opuestos, 240 operaciones):
     116 de fuera a exactas, 54 vacías a rehusadas (la diferencia que es una lámina), 8 exactas por
     debajo de 5e-10 a rehusadas, ninguna fuera (peor 6e-7 → 2e-11). La losa sobre una spline
     movida, cruzada o de un lado (20 pares cada una): 110 de fuera o erróneas a exactas o rehusadas
     (la unión y la intersección; las diferencias, exactas). A ×0,01, 1e4, girado y reflejado (10
     pares, 60 operaciones cada uno), todo exacto o rehusado; a ×1.000 lo fuera es 7e-15 relativo, y
     a 1e5 del origen, con la tolerancia allí, quedan fuera las mismas que antes en el redondeo
     (~1e-13 relativo, dos rehusadas antes ahora a 1,3e-9 y 1,9e-9). La movida de un lado (la
     entrega anterior), idéntica; SWEEP en el interior de un giro, idéntico; un 8 % más de tiempo en
     la suite de estas booleanas. Su segunda lectura (siete familias, también tres cruces o más, dos
     cruces juntos y un cruce dentro de un tramo compartido; girados, reflejados, ×1.000): nada de
     exacto o rehusado a fuera, ninguna fuera en el origen; de paso, un círculo racional extruido en
     un agujero cilíndrico un pelo distinto, de 1,55e-6 fuera a exacto o rehusado. Halló que a 1e4 y
     1e5 del origen siguen fuera, igual que antes, las láminas bajo el suelo, que crece con la
     tolerancia (una losa espalda con espalda a 1e4, la intersección vacía donde comparten 2,5e-9;
     hasta 1,9e-8 a 1e5), y que a ×1.000 se rehúsan algunas láminas de redondeo antes vacías: **sin
     arreglar**, en la cobertura.
     **Después, el mismo día**, del punto 3: dos círculos racionales extruidos de costuras distintas
     a un pelo. Cada tapa la corta el lado del otro a lo largo de su propio círculo, que es la
     arista de la tapa; ese encuentro, una spline cerrada, solo se tomaba por variante de la pieza
     si empezaba en su vértice (`meetingVariant`), y con otra costura no: la tapa se quedaba con su
     círculo y el lado con el suyo, a un pelo, y el sólido salía abierto (de 6e-10 a 1,4e-6 de su
     volumen; medido bien solo desde un punto a la altura de la tapa) y la unión, hecha, hasta
     9,1e-7 fuera. Ahora una spline cerrada que pasa por el vértice de la pieza se reabre allí
     (`closedFrom`) y es su variante, como ya lo era un círculo o una elipse. En 40 pares, de radios
     1e-11 a 1e-7 distintos y costuras al azar (240 operaciones): 66 abiertas → 33 exactas y
     cerradas y 33 rehusadas (las uniones, por el escalón, y la diferencia que contiene la lámina,
     como con la misma costura), ninguna abierta. Su segunda lectura, 2.100 booleanas (el círculo
     racional, una elipse racional, splines cerradas periódicas y sujetas reabiertas en otro punto,
     el cilindro; ×0,01, ×1.000, a 1e4 y 1e5, girado y reflejado; vértices a 1e-16–1e-7 de un nudo;
     splines cerradas que coinciden solo en parte): abiertas 322 → 70, ninguna peor; las 70 que
     quedan, a ×1.000, 1e4 y 1e5, idénticas al bit antes y después (hasta 3,2e-8, ~1e-10 del
     volumen). Halló la misma variante añadida dos veces (el encuentro llega cortado en el vértice,
     una vez por tramo), ahora una. **Sin arreglar** del punto 3: el sólido con dos poros de toque
     (i28; repartir la apertura entre los dos nodos, de los que solo se conoce la suma) y la barra
     dentro de una bola a ×1.000 (no reproducida: construida de lado a lado de la bola, se rehúsan
     las seis, con estos cambios y sin ellos; falta cómo era la barra).
     **Después, el 7/12/2026**, lo que salía exacto pero abierto junto a un toque. Desde el
     extremo de una arista donde las superficies se tocan, las dos caras miden sobre la spline por
     el cuello (`touchReach`), y cada nodo queda a su ajuste fuera de su superficie: `faceSamples`
     lo pone en su pie y le daba de ancho de columna la marcha de la spline leída en el marco de
     la superficie, que es (1 − hκ) la del pie, y las columnas no llegaban a donde caía el nodo
     siguiente (un toro con una barra a 1,5e-11 de la tangencia por arriba: las seis operaciones
     exactas medidas desde el toque, abiertas 1,9e-9 a 5,9e-9). Ahora se lee en el marco de la
     superficie paralela que pasa por el nodo (`frameThrough`). En un barrido de dos familias (la
     barra a un pelo dentro de la bola y el toro con una barra tangente por arriba, por abajo o
     por ambos lados, exacta o a 1e-15–1e-8; 120 operaciones por colocación: en el origen, ×0,01,
     ×1.000, a 1e4 y 1e5, girado y reflejado): la bola, abiertas 142 → 79 y fuera 27 → 0; el
     toro, abiertas 252 → 199 y fuera 190 → 172, sin rehusadas nuevas. Su segunda lectura
     (1.512 booleanas, también revoluciones, extrusiones, barridos y NURBS, Steinmetz, conos y
     bolas en el ápice, lofts): nada peor, +1 % de tiempo; bajó el umbral de 1e-12 a 1e-15 de
     las coordenadas (a 1e4 dejaba sin corregir casi todos los nodos de un cuello) y halló, igual
     antes y después, **sin arreglar**: un toro con una barra a 1e-11 por arriba, las seis 0,16
     fuera sin aviso (abiertas 1e-7 a 1e-5; en mi barrido, otros dos así por abajo, 1,6 y 1,9), la
     unión y la diferencia de una barra a un pelo dentro de una bola a ×0,01 que ignoran lo que
     comparten, y a 1e4 errores de 7e-10 a 1,6e-9 en revoluciones con barridos. Y en mi barrido,
     igual antes y después: el toro con la barra tangente por arriba y por abajo a 1e5 del origen,
     220 fuera de 2.553.
     **Después, el mismo día**, del punto 3: el sólido con dos poros de toque (i28). No hacía
     falta repartir la apertura entre los nodos: en cada toque el hueco entre las superficies es
     exactamente nulo, así que el alcance por el hueco (`TOUCH_GAP_REACH`) no tomaba la spline
     desde el extremo de ninguna arista allí, y cada cara tomaba su propio punto de Newton junto
     al toque, mal condicionado: un poro en cada nodo. Ahora, desde el extremo de una arista donde
     las superficies se tocan y las normales se apartan al alejarse (a medio camino de donde su
     seno llega a `TOUCH_SPLINE` ya va por la mitad, `TOUCH_RISE`; en un tramo donde siguen
     tocándose, como s64, sigue en nada), las dos caras miden sobre la spline mientras el seno no
     pasa de 1e-3, como junto a un toque interior. i28: las seis, de hasta 5,3e-8 fuera y abiertas
     1,7e-7 a 5,8e-7, a exactas (≤ 3e-11) y cerradas (≤ 1,5e-10). En el mismo barrido, sobre el
     arreglo anterior: el toro, fuera 170 → 109 y abiertas 191 → 126 (60 mejor, 5 peor: la barra
     tangente por arriba y por abajo, medida desde uno de sus cuatro toques, tres a 1e5 del origen
     de 4,5e-10 a 1,4e-9–2,8e-9); la bola, abiertas 15 → 0, nada peor. Su segunda lectura (i28
     girado, reflejado, ×0,01, ×1.000, a 1e4 y 1e5; tori y barras tangentes de varias formas, la
     bola y la barra, dos barras tangentes dentro de una bola, barras cruzadas, s64, conos y bolas
     en el ápice, los tubos en el interior de un giro): nada peor salvo ruido a 1e5; dos barras
     tangentes dentro de una bola, abiertas 1,7e-10 → 3,4e-12; con hueco por encima de ~1e-13,
     idéntico al bit; el seno a medio camino, 5e-4 en los 928 extremos de las suites, y ningún
     tramo tangente llega hoy a esa guarda. Halló, igual antes y después, **sin arreglar**: un toro
     (10, 3) con una barra de radio 2 en x 9,9, z 1, que asoma 1,7e-3 por arriba, la intersección
     4,1e-3 fuera, cerrada y sin aviso.
     **Después, el mismo día**, del punto 3: la barra dentro de una bola a ×1.000 cuya diferencia
     salía cerrada al doble de volumen. La barra pasaba 1.000 más allá de la bola por cada lado
     (no 1), y así sale igual en HEAD, con cualquier eje de la bola: la barra menos la bola, abierta
     0,27 de su volumen; las otras cinco, rehusadas. El encuentro son dos lazos, sobre la mitad de
     la bola y bajo ella, que junto al toque (la barra asoma 4e-9) dejan dos caminos a 0,009 entre
     los mismos vértices; al partir el lado de la barra, una pieza no la usa ninguna región y otras
     una sola vez, y la región de arriba pierde su lazo: acotada solo por el círculo de su tapa, es
     otra vez el lado entero. Ahora una cara cuyas regiones no usan cada pieza del corte una vez en
     cada sentido (`cutEvenly`) hace medir el resultado otra vez, y se rehúsa si no cierra, como
     junto a un toque. La primera versión marcaba todo lazo cerrado que pasara por un toque; su
     segunda lectura la halló cara (+36 % en las barras dentro de una bola, donde salta en un
     tercio) y propuso esta, que apunta al defecto: en su recuento marca 41 resultados de las
     suites, que cierran (6e-14), y ninguno de sus barridos (4.650 booleanas). En el mío, las
     1.680 idénticas y el mismo tiempo. **Sin arreglar**: montar bien esas regiones (los dos
     caminos tomados por uno).

     Del punto 2, los ocho anillos de SWEEP en el interior del giro, diagnosticado sin arreglar.
     El error no nace solo en las uniones: en los tres casos dados, el primer tramo recto (el tubo
     menos la herramienta de la parábola) sale fuera y abierto en lo mismo (3,1e-10 a 1,8e-9),
     mientras el último, su gemelo simétrico en ELL, sale exacto (3e-13); en LEFT la pieza del arco
     sale además −2,5e-9. Cara a cara contra su gemelo, el lado del tubo y la cara de recorte
     difieren cada una 1e-10 a 6e-10. Descartado: los nodos de la arista de recorte están sobre las
     dos superficies a 1e-14, ninguno tomado de la spline; el lazo cierra en su vértice; partir cada
     grupo de la regla en cuatro no mueve nada. Las uniones suman lo suyo: las dos caras de recorte
     pegadas difieren 2e-10 a 4e-10 y las dos mitades del toro fundidas pierden 3e-10 a 1,9e-9. El
     reflejado de 5,6e-8, sin mirar.
     **Después, el mismo día**, del punto 2: la barra a un pelo dentro de una bola a ×0,01, la barra
     primero. `withNodes` hallaba junto al toque dos pares de pasos a 1,3e-4 uno de otro, más de lo
     que junta en un nodo (100 tolerancias, aquí 1e-2 del tamaño), y Newton llevaba ambos al mismo
     toque: puesto dos veces en la curva, a 7e-18, cortaba una pieza sin longitud y el resto no
     cerraba lazo; nada se cortaba, y la unión daba las dos enteras, la diferencia la barra entera y
     la intersección nada (1,2e-5 fuera de 3,3e-5). Ahora los nodos cuyo punto es uno se funden: las
     tres, exactas (relativo ≤ 8e-12). En el barrido (la bola y la barra a ±1e-15–1e-8, 40 por
     colocación, siete colocaciones), nada peor. Su segunda lectura (1.510 casos: bola y barra, toro
     y barra, cilindros cruzados, bolas en el ápice de un cono; ×0,01, ×1.000, 1e4 y 1e5, girados y
     reflejados): nada peor, 4 mejor (una barra en una bola a ×0,01, 411 fuera llevado a escala 1, a
     exacta), la fusión en 16 de ellos, el mismo tiempo. Halló, igual antes y después, **sin
     arreglar**: toros con una barra a ×0,01 de 1e-10 a 1e-9 fuera en relativo, aceptados porque
     `brepOpening` mide la apertura sobre max(1, volumen), absoluta por debajo de 1; y una bola en el
     ápice de un cono 1e-8 fuera de su sitio, 2,8e-9 fuera.
     **Después, el mismo día**, del punto 1: el toro con una barra a un pelo de la tangencia, fuera
     sin aviso. La marcha atraviesa recta cada toque (pasos de 0,07 frente a ramas a 1e-5) y el lazo
     se cruza a sí mismo allí; `withNodes` buscaba dónde pasan más cerca dos tramos moviendo un
     parámetro cada vez, un intento por paso, y en el valle diagonal de dos tramos que se cruzan se
     quedaba a 7,5e-4 donde se cruzan a 7e-8: sin nodo, el lazo sin cortar acotaba cada cara como si
     diera la vuelta (en el lado de la barra, 7,5 rad de `u` donde son 5,05), y las dos caras, mal
     por igual, cerraban: las seis 0,16 fuera. Ahora se remata con Gauss–Newton (`nearestPasses`).
     Al hallarse nodos que antes no, salió un hueco que antes tapaba el rehúse: un toque donde se
     cruzan dos curvas del encuentro, cada una cortada allí una vez, no hacía medir otra vez el
     resultado (la barra 3,5e-10 pasada bajo un toro: abiertas hasta 1,7e-3, 9e-5 fuera); ahora un
     corte interior en un toque lo hace (no los extremos de un lazo cerrado en su propio nodo, como
     antes: eso doblaba el tiempo de las bolas). Bajar `MAX_OPENING` de 3e-9 a 1e-9, probado y
     retirado, rehusaba resultados sanos de 1,07e-9 a 2,2e-9 (la bola de dos barras tangentes, el
     triángulo inclinado de SWEEP; lo vio su segunda lectura). Los casos dados de 0,16, 1,6 y 4,1e-3
     (la barra que asoma 1,7e-3), exactos (≤ 1,8e-12) y cerrados; el de 1,85 de 270 no lo
     reproduzco: exacto en HEAD y después con esos parámetros. **Queda, nuevo**: en una ventana
     estrecha (la barra 6,0e-10–6,2e-10 pasada bajo un toro de 10,3 y 3,7, cx 7,98), una unión, una
     diferencia o una intersección de 4,8e-9 a 7e-8 fuera, abierta 1,4e-9 de su volumen, que HEAD
     rehusaba; en esa misma ventana HEAD daba otras fuera (1,8e-4 a 6e-10 justo), y fuera de ella
     (80 valores de 2e-10 a 1,5e-9) nada. Su segunda lectura (P1 sin el primer cambio de hoy, 1.400
     casos: toros y barras arriba, abajo, de lado y cruzando el eje, bolas y barras, cilindros
     cruzados, bolas y conos; ×0,01, ×1.000, 1e4 y 1e5, girados y reflejados): en el origen 256 de
     rehusadas a exactas y 56 de fuera a exactas, 192 más en torno a los casos dados; halló esa
     ventana y, a ×0,01 y sin el primer cambio, un toro y una barra 5e-11 dentro de la tangencia
     cuya unión daba la barra sola (dos nodos de un toque, que el primer cambio funde: rehusadas
     ahora, su prueba); un 5–15 % más de CPU en las suites.
     **Después, el mismo día**, del punto 1: la barra tangente arriba y abajo a 1e5 del origen, la
     barra primero (220 fuera de 2.553). Los cortes del encuentro junto a sus toques caen allí a unos
     pocos bits de un nudo (1,6e-11), y `splineStretch` solo los llevaba al nudo dentro de 1e-12 del
     parámetro: el tramo dejado entre ambos era un punto, la derivada en el toque nula, el paseo por
     el lado de la barra no veía salida del toque y juntaba tres parches en uno, perdiendo los del
     toro. Ahora el ajuste cuenta también el redondeo de las coordenadas (`roundingStep`, 1e-14 de su
     tamaño a la velocidad media de la spline). Las seis, al redondeo de allí (≤ 5,7e-9, lo que ya
     daba el toro primero).
     Los tres cambios juntos, en un barrido de 45 toros con una barra tangente por arriba, por abajo
     o por ambos, a ±1e-15–1e-8 (270 operaciones por colocación; la referencia `torusBarShared`
     cortando también en −x: sin ello, un toro casi de cuerno con la barra cruzando su eje daba
     1,35e-8 «fuera» que eran de la referencia): fuera de 5e-10 en el origen 14 → 2 (el peor 6,1 →
     6,9e-10), girado 16 → 2, reflejado 17 → 2, ×0,01 36 → 26 (relativo; el peor 1,4e-2 → 1,2e-9),
     a 1e4 44 → 32 (6,1 → 1,9e-8), ×1.000 8 → 2 (1e-3 → 1e-11 relativo); a 1e5 77 → 93 (87,7 →
     2,1e-7), por 29 rehusadas antes que ahora salen al redondeo de allí (tolerancia 1e-4). En el
     origen, nada peor. La bola con la barra (40 por colocación): 36 mejor, nada peor, +2 % de
     tiempo. 50 anillos de SWEEP en el interior del giro, idénticos al bit (y 100 más con versiones previas del cambio). Los toros, un 45 % más
     de tiempo en las operaciones hechas antes y después (la medida de más donde dos curvas se
     cruzan en un toque). **Sin arreglar**, igual antes y después: los anillos del punto 2 (en estos
     50, 2 fuera, el peor 1,1e-9) y la barra tangente arriba y abajo en el origen (punto 4).
     Su segunda lectura (2.640 booleanas: toros y barras en ocho colocaciones, 32 desplazamientos de
     3e4 a 1e6, extrusiones de splines que comparten tramo o se cruzan, lofts con cajas y cilindros,
     prismas de círculo racional): nada peor, 128 de rehusadas a exactas y 20 de fuera a exactas lejos
     del origen, nada distinto en el origen ni a ×0,01, el mismo tiempo; halló el margen justo (cortes
     llevados al nudo hasta 0,93 del paso, seis a 1,1 sin llevar), y el paso pasa de 1e-15 a 1e-14 (unos 45–90 bits; idéntico en 1.860 booleanas más). Igual antes y después, **sin
     arreglar**: una barra 1e-11 sobre la cima de un toro (12,7, 6,82; q 3,25) 1,29e-4 fuera a 1e5 y a
     ×0,01, exacta en el origen; la cintura de un loft cortada por el lado de una caja, su identidad
     4,5e-8 fuera; lofts a 1e5 cuya unión depende del orden en 2,4e-6.
     En otra semilla (45 toros más, con los tres cambios), **nuevo y sin arreglar**: reflejado, la
     barra 2e-11 bajo la cima de un toro (8,26, 5,61; q 3,87, x 6,24), la unión y la diferencia
     1,08e-6 fuera, abiertas 1e-9 de su volumen, donde HEAD las rehusaba (sin reflejar o girado,
     exactas); como la ventana de 6e-10, su apertura no se distingue de la de resultados sanos
     (1,07e-9 la bola de dos barras tangentes), así que `MAX_OPENING` no basta: falta medir de otro
     modo cuándo un nodo hallado por `nearestPasses` deja las caras abiertas.
     **7/12/2026, por la tarde**, del punto 1: la ventana estrecha (la barra 6e-10 pasada bajo el
     toro de 10,3 y 3,7) y el caso reflejado, fuera sin aviso desde 6dc55550. Cara a cara: las dos
     caras de cada arista miden la misma curva (cancelan a 2,5e-10), pero cada cara por Green no
     coincide con ½∮p×dp sobre sus propios nodos (2,4e-6 a 4,7e-6, frente a ≤ 1,7e-9 en los casos
     exactos): el nudo no está en la curva. Con un hueco dentro de la tolerancia el encuentro junto a
     cada toque no es una X sino un cuello de dos ramas a 1e-4; la marcha lo cruza de una rama a la
     otra en un paso de 0,07, `withNodes` pone el nodo exacto (seno 0), y el `refined` de después
     asienta el medio de los tramos del nodo en una rama o en la otra, doce vueltas: la curva hace
     zigzag por el cuello (527 puntos donde 210), la booleana la ve cruzar la otra curva en cinco
     puntos junto al nodo, y las caras quedan abiertas 1e-6 en ∑n·dA. Dejar ese tramo sin partir
     (la X) daba las seis exactas en w1, w2, w4 y el reflejado, w35 y la bola a ×1.000 (las seis,
     ≤ 1,8e-14), pero hacía, donde HEAD rehusaba, resultados con otra falla latente (una bola
     girada 57 fuera, cerrada; toros a ×1.000 de 0,6 a 5e11; toros reflejados de 1,3e-7 a 3,4e-7,
     abiertos 8e-6), y ninguna lectura los separaba de los sanos: la apertura sobre D² o D³ (las
     suites llegan a 9,4e-11 de D³; esos, 1,3e-10 a 4,4e-10), la matriz ∫(p−o)⊗n, que sí ve dos
     poros que se cancelan (las suites llegan a 1,1e-8 del volumen; el toro con la barra a 1e5,
     2,2e-8), ni el seno (los sanos saltan de rama con 6e-5 a 4e-3). Rehusar todo salto rompía seis
     pruebas sanas (la bola tangente en el ápice, la tapa fina del toro, el lazo en el bulto del
     loft). Queda: se rehúsa el encuentro donde un tramo **de un nodo** se partiría en otra rama.
     En tres semillas del barrido (toros con la barra arriba, abajo y a ambos lados, y la bola con
     la barra; siete colocaciones; 6.300 booleanas por modo), solo rehúses de más, ninguno hecho
     donde HEAD rehusaba: fuera → rehusado, el reflejado (2), 3 bolas en el origen, 2 a ×1.000;
     exacto → rehusado, 3 bolas en el origen y 3 a 1e4, 3 toros reflejados, 27 bolas y 5 toros a
     ×1.000; el mismo tiempo; los 150 anillos, idénticos al bit. w35 y la bola a ×1.000 siguen
     rehusados. Su segunda lectura (9.324 booleanas: toros con una barra o una caja por el ecuador
     interior y exterior, el cuello de un loft con una caja, cilindros cruzados tangentes, bolas en
     el ápice de un cono y la ventana desplazada; siete colocaciones): ninguna de rehusada a hecha;
     fuera → rehusado 9 (5,59e-7 la ventana con cx +0,05, 2,21e-6 el reflejado 2,09e-11 pasado);
     exacto → rehusado 75 (30 toros con una caja, 18 barras por el ecuador exterior, 12 cuellos de
     loft); y halló que un null de `refined` se volvía «unsupported», que deja pasar el par de caras
     si `facesMayMeet` dice que no: ahora es «unresolved», que siempre se rehúsa. **Sin arreglar**, igual antes y después: la familia del punto 4 (la barra tangente
     arriba y abajo, hasta 1e-9 fuera; sus dos caras miden el tramo entre toques 2e-10 distinto,
     cada una con sus propios puntos), y el punto 2.
     **Después, el mismo día**, del punto 2, **sin arreglar**: los toros y barras a ×0,01 de 1e-10
     a 1e-9 relativo fuera (hasta 3,7e-7 en el barrido). Probado y retirado: leer la apertura sobre
     el propio volumen del sólido (o una diezmilésima del cubo de la diagonal de su caja, hasta 1)
     en vez de max(1, volumen). En mi barrido, a ×0,01, 24 toros y 6 bolas de fuera a rehusados (el
     peor 3,7e-7 → 2,9e-9) y nada distinto en otras colocaciones; pero su segunda lectura (1.206
     booleanas a ×1, ×0,1 y ×0,01: bolas en el ápice de un cono, toros y barras, barras cruzadas,
     cajas y cilindros, lofts) halló que a escala pequeña la apertura la dominan poros del tamaño de
     la tolerancia absoluta (`toleranceOf`: 1e-6 bajo 1000, 1e-4 del tamaño a ×0,01), del orden de
     tol²·D, igual en los exactos que en los erróneos: rehusaba 14 exactos (bolas en un ápice a ×0,1
     y ×0,01, error 1e-14, apertura de 3,7e-9 a 2,4e-7 de su volumen) por 6 erróneos y dejaba pasar
     otros 5 (1,3e-10 a 3,1e-10); el caso dado se rehusaba por un margen de 1,33. No es la lectura
     sino la tolerancia fija a esa escala: decisión del dueño (o la tolerancia escala hacia abajo, o
     a ×0,01 el criterio de 1e-10 relativo queda bajo lo que el núcleo garantiza). También **sin
     arreglar**: la barra 1e-11 sobre la cima del toro (12,7, 6,82) a 1e5 y a ×0,01, 1,29e-4 fuera
     (a 2,6 tolerancias del borde de cada tapa, la luna de cada tapa fuera del toro se corta bien,
     dentro de las dos caras, y se pierde después, al ordenar el parche; las dos, opuestas, se
     cancelan en ∑n·dA; la matriz ∫(p−o)⊗n la ve, 2,2e-8 de su volumen, pero las suites llegan a
     1,1e-8), y la barra de 0,93 sobre el toro (10,09, 5,66) a 1e4: no es una barra sobre la cima
     sino tangente por fuera a y = 0, 1,2e-9 dentro (un cuello entre dos lentes que llegan a
     3,6e-3 en y = ±2,08), y la intersección sale vacía; en el origen se rehúsa.
     Del punto 3, sin trabajar: los 150 anillos regenerados con la distribución de la propiedad
     (los dos cambios de hoy, idénticos al bit en ellos): 8 fuera de 5e-10 y 28 abiertos más de
     5e-10, todos los de fuera por ELL (`away`), con (c, share, h) y su error: (2,1627, 0,7940,
     1,2664) −3,13e-9; (4,5019, 0,4949, −2,6911) −1,13e-9; (3,3467, 0,5352, 2,0095) 5,7e-10;
     (2,8853, 0,3334, 1,9808) 1,15e-9; (2,2261, 0,4440, −0,9707) 5,9e-10; (4,2979, 0,6339, −2,6994)
     6,7e-10; (3,6752, 0,4128, 0,2677) 5,9e-10; (3,9837, 0,8220, 1,5239) −1,12e-9.
     **7/12/2026, por la noche**, del punto 2: la barra 1e-11 sobre la cima del toro (12,7, 6,82;
     q 3,25) a 1e5 y a ×0,01, 1,29e-4 fuera. No se perdía al ordenar el parche sino antes, al hacer
     los trozos: el corte del plano de cada tapa con el toro (la cuerda de la luna, 0,116) y el
     trozo del borde de la tapa van entre los mismos vértices, a 4,2 tolerancias en lo más alto de
     la luna, dentro de las diez con que `pieceUse` reconoce un trozo hallado dos veces: se tomaban
     por uno, la tapa quedaba sin cortar y se ordenaba dentro entera. Ahora un tramo del encuentro
     que se tomaría por un trozo de mismos extremos del que se aparta más de media tolerancia se
     rehúsa; en las siete suites, los tramos tomados así por uno distan 0,22 tolerancias como mucho.
     Mantenerlos como dos trozos (probado) rehusaba lo mismo más tarde, al ordenar la luna. La primera
     versión, a una tolerancia y también entre trozos de aristas, la corrigió su segunda lectura
     (17.000 booleanas): rehusaba dos cilindros de tapas coplanarias a 2–9 tolerancias que HEAD unía
     exactos (dos aristas fundidas), y en su familia de lunas HEAD daba fuera desde media tolerancia
     de alto hasta siete (de 6,7e-10 a 2,6e-4). En mi barrido, 9.144 operaciones por modo (la barra
     arriba, abajo y por ambos lados, la bola y la barra, el toro con una caja y con una barra por el
     ecuador exterior, la bola en el ápice, los cilindros cruzados, el cuello del loft con una caja;
     siete colocaciones, dos semillas; 72 anillos): fuera → rehusado 28 (hasta 8e-6 relativo), nada
     más, el mismo tiempo; en otro con una familia de lunas (4.230 por modo): las 107 de 0,5 a 10
     tolerancias, todas fuera, rehusadas, ningún exacto rehusado, +0,9 % de tiempo. La segunda
     lectura de esta versión (6.834 por modo): cientos de fuera → rehusado, y 42 exactos rehusados
     (29 lunas a ×1.000, donde HEAD daba de 7e-12 a 3,1e-10, y 13 sólidos cortados a 1e4 o 1e5 del
     origen y traídos de vuelta, cuyas aristas se ajustaron a una tolerancia mayor; en esa familia
     HEAD daba 68 fuera y 53 exactos). **Sin arreglar**: las lunas de menos de media tolerancia,
     fundidas por ella (de 6e-10 a 8,3e-9).
     **Después, el mismo día**, del punto 2, **sin arreglar**: la barra de 0,93 tangente por fuera
     al toro (10,09, 5,66) a 1e4 del origen, las seis sin lo que comparten. La marcha cruza recto el
     cuello entre las dos lentes, en tramos de 0,39 y 0,56, y su lazo es un ocho; sus dos pasos por
     el cuello, a 3,3e-7 (la tolerancia allí, 1e-5), las normales paralelas a 9e-8, parten el lazo
     en 5,56 y 6,30, dentro de diez de esos tramos (`NODE_LOBE`): `withNodes` los toma por una
     vuelta del lazo y no pone nodo, y los dos lóbulos, sin cortar, corren en sentidos opuestos. En
     el origen los tramos son cortos, se hallan nodos y la regla de 6a1b5a7a lo rehúsa. Probado y
     retirado: tomar por nodo un par así que parta un lazo cerrado en dos trozos de más del 5 % (en
     las suites, los pares descartados que llegan a un nodo, 2,5e-3 como mucho). Con el alcance de
     siempre (100 tolerancias) rehusaba lazos diminutos que HEAD hacía exactos (una bola rozando un
     toro; sus lados, a menos de 100 tolerancias todo alrededor); con una tolerancia, el caso salía
     exacto a 1e4, pero con la barra primero a 1e4 otro cuello, a 9,6–99 tolerancias, seguía sin lo
     que comparten, y a ×0,01 hacía fuera (3,4e-9 de su tamaño, 3e-4 de lo que comparten) 9
     operaciones que HEAD rehusaba (su segunda lectura). Falta decidir el cuello sin depender de la
     longitud de los tramos con que la marcha lo cruzó.
     **Después, el mismo día**, de los puntos 4 y 3: la barra tangente arriba y abajo, y los anillos
     de SWEEP en el interior del giro, la misma causa. Cara a cara (½∑w·p×d de las dos caras de cada
     arista y, por cara, Green frente a Stokes sobre sus propios nodos), el ejemplo reflejado de 1,1e-9
     tenía aristas que cancelaban 1e-11–4e-11 donde las de nodo a nodo cancelan 1e-12, y Green−Stokes
     de 6,4e-10 en la cara del toro: las de las aristas que acaban en el vértice de una costura. El
     primer punto de un lazo cerrado es la semilla de la marcha, que `ontoBothWith` deja a una
     milésima de la tolerancia de las superficies (los demás, por Newton, a su redondeo), y es la
     costura de su spline, que la booleana corta en un vértice en cuanto corta el lazo en otro sitio;
     cada cara mide el extremo de sus aristas en un punto del encuentro, en el plano de su propio
     grupo, y con la costura fuera del encuentro (aquí 2,2e-10; tal como se dibuja, 1e-15) los dos
     extremos allí eran dos puntos y las caras no cerraban. Ahora se asienta ese punto sobre las dos
     superficies por Newton, si no queda más lejos (no en un nodo, que ya lo está, ni en un polo o
     un ápice, donde `atPoles` cerró el lazo: asentarlo allí movía rehúses de la bola en el ápice en
     los dos sentidos). Probado también arrancar el lazo en un nodo: arregla el ejemplo pero solo
     donde hay nodos, y en el barrido salía peor. Compartir los nodos de una arista entre sus dos
     caras, probado: sin efecto. El ejemplo, 3e-11; los ocho anillos del brief, ≤ 2e-11 y cerrados.
     En un barrido de 2.291 operaciones por modo (la barra arriba, abajo, por ambos lados y tangente
     por fuera, la bola y la barra, la bola en el ápice, los cilindros cruzados; siete colocaciones;
     anillos en el origen, a 1e4 y 1e5): fuera → exacto 67 de la barra por ambos lados (29 a ×0,01) y
     7 anillos, exacto → fuera 2 a 1e5 (de 3,4e-10 a 6,3e-10, su redondeo), ningún rehúse distinto,
     −4 % de tiempo; 150 anillos al azar en el origen, 14 fuera (hasta 1,7e-9) y 28 abiertos en HEAD,
     ahora los 150 exactos y cerrados. Su segunda lectura (1.564 pares y 28 barridos: la barra arriba
     y abajo, la barra dentro de la bola, cilindros cruzados, la bola en el ápice, varillas por los
     polos de una bola, los anillos, lofts cortados; siete colocaciones): fuera → exacto 246, ninguno
     al revés, ningún rehúse distinto, el mismo tiempo; asentar la semilla antes de marchar, la
     alternativa, cambiaría todas las marchas. **Sin arreglar** del punto 4: con las tapas de la barra
     cortando el toro (14,58, 7,50; la barra en x 9,18), hasta 3,8e-9 fuera, todos los vértices sobre
     el encuentro (≤ 5e-14): la cara del toro acotada por cuatro aristas de toque a toque no cuadra
     Green con Stokes (3,1e-10); `TOUCH_SPLINE` a 1e-2 lo deja exacto (a 3e-2 vuelve a fallar, el
     ajuste de la spline), pero en un barrido de 2.966 operaciones solo mueve 4, sin empeorar nada:
     no tomado. Y a 1e4 y 1e5 de la misma familia, hasta 2,8e-8 y 6,3e-7.
     **8/12/2026**, del punto 2b: la barra de 0,93 tangente por fuera al toro (10,09, 5,66) a 1e4,
     las seis exactas (≤ 2,8e-11) y cerradas. Medido otra vez: los tramos que cruzan el cuello son de
     0,64 y 0,51 y los dos pasos distan 5,25 y 6,61 a lo largo del lazo (no 0,39, 0,56, 5,56 y 6,30).
     Ahora dos pasos de un lazo cerrado a menos de `NODE_LOBE` tramos no son una vuelta si sus
     cuerdas se cruzan en el plano tangente y la curva se aleja de ellos más de dos tramos por ambos
     lados (`crossingLoop`), salvo un lazo que arranca en un polo (`closing`; sin esa salvedad, 90
     bolas en el ápice pasaban de exactas a rehusadas); `near` los tiene por dos pasos, y si un lóbulo
     tiene menos de 10 tolerancias de hondo (`lobeDepth`, `LENS_DEPTH`) se rehúsa el encuentro: a
     ×0,01, con lentes de 3,1 tolerancias (8,42, 5,64; q 0,457), cortado en el cuello, la intersección
     salía 3e-4 de sí misma fuera donde HEAD rehusaba. En las siete suites ningún par nuevo. En mi
     barrido (12.252 operaciones por modo: tout, la barra arriba, abajo y por ambos lados, la bola y la
     barra, el toro con una caja y con una barra por el ecuador exterior, la bola en el ápice, los
     cilindros cruzados, el loft con una caja y las lunas; siete colocaciones; anillos): solo tout
     cambia, fuera → exacto 50 (45 a ×0,01), fuera → rehusado 21 (a 1e5), rehusado → exacto 9, el
     mismo tiempo. Su segunda lectura (8.526 por modo, 21 familias): fuera → exacto 142 (la peor,
     9,77e-2 a ×0,01), fuera → rehusado 78, rehusado → hecho 30 (28 exactos, 2 exactos abiertos
     7,3e-10 a 1e4, su redondeo), ninguno de exacto a fuera o rehusado, el mismo tiempo. **Sin
     arreglar**: el caso a ×0,01, de 1,1e-9 a 2,3e-9 de su tamaño (antes 9,7e-4), algunas uniones
     abiertas hasta 2,8e-8; la lente de 33 tolerancias y la de 3,1 fallan casi igual, así que no es
     `LENS_DEPTH` lo que lo separa: es la tolerancia a esa escala, que espera la palabra del dueño.
     Del punto 3, **sin arreglar**, lo medido: apagando la regla de 6a1b5a7a sobre todo lo que HEAD
     rehúsa en ese barrido, salta en unas 1.200 operaciones, de las que 1.043 se rehúsan igual más
     adelante; de las 142 que solo ella rehúsa, 136 salen exactas (51 lunas a ×1.000, 22 tout a
     ×1.000, tbox, ttop) y 6 fuera (tout a ×0,01, 4,6e-7, abierta 2,4e-5; un loft a 1e5, 3,3e-8),
     más los dos casos de la ventana de su prueba. Ninguna lectura del salto los separa: ni que el
     refinado converja (los exactos saltan casi todos hasta la ronda 11 sin converger, como la
     ventana), ni el seno en el medio del tramo (la ventana 4e-7 a 1,4e-5; los exactos 1e-7 a 7e-4),
     ni el salto sobre la cuerda (0,5 a 4,8 frente a 0,6 a 28) o sobre el ajuste, ni los cruces de
     tramos junto al nodo tras refinar (la ventana 1.590 y 6.806; 88 exactos más de 100, los 6
     fuera ninguno).
     **Después, el mismo día**, del punto 4: la barra tangente arriba y abajo con las tapas cortando
     el toro (14,58, 7,50; la barra en x 9,18), exacta (≤ 1,1e-10) y cerrada (≤ 3,8e-10) en el
     origen, ≤ 4e-10 reflejada y girada, ≤ 5,8e-10 a 1e4. No era la tangente ni el ajuste de la
     spline sino la cuadratura: el primer grupo del encuentro tras el tramo de spline junto a un
     toque (seno 1e-3, a 9,6e-3 del toque en la cuerda) cubría ocho tramos hasta 5,46 con una sola
     regla, y ∑w·d se apartaba de la cuerda 2,2e-11 (los demás grupos, ≤ 1e-12); el doble de puntos
     en todo dejaba 1,7e-9.
     Ahora el grupo pegado a un toque se corta donde se dobla su distancia al toque
     (`towardTouches`): la cara del toro, Green frente a Stokes de 3,1e-10 a 3e-11. En mi barrido
     (11.055 operaciones por modo; la barra arriba, abajo, por ambos lados y tangente por fuera, la
     bola y la barra, cilindros cruzados, la bola en el ápice, lunas, el toro con una caja y con una
     barra por el ecuador exterior, el loft con una caja; siete colocaciones; anillos): en la barra
     por ambos lados fuera → exacto 178 y 159 abiertos cerrados (lo que queda en el origen, un caso
     de 8,9e-10 cuyas tapas acaban justo antes de los toques; a 1e4 hasta 4,3e-9, a 1e5 de 3e-7 a
     2e-8), anillos a 1e4 19 fuera → exactos; exacto → fuera 21 a 1e5 (hasta 4,7e-9, su redondeo:
     la mediana de |error| allí, 9e-10 en los dos modos) y 4 a 1e4 rozando el umbral (≤ 7,4e-10);
     +4 % el tiempo de las booleanas. Su segunda lectura (4.620 booleanas y 150 barridos por modo):
     ningún rehusado → hecho, 2 lofts a 1e5 abiertos rehusados, fuera → exacto 72, abiertos cerrados
     169, el caso exacto y cerrado; una unión caja ∪ toro (la cara tangente al ecuador interior)
     abierta de 1,9e-10 a 8,6e-10 (su error 2e-10), por los puntos que el corte concentra junto al
     seno 1e-3; medir (volumen y apertura) cuesta +22 % en esas familias (+47 % en la barra por
     ambos lados): hasta 11 trozos por grupo, mediana 4 a 6.
     **8/12/2026, por la tarde**, de lo que quedaba del punto 4: la barra 1e-11 más fina que el tubo,
     tangente arriba y abajo, cuyas tapas acaban 0,027 antes de los toques (con las cuatro cifras:
     7,0905 y 4,7778, la barra en x 6,9047, L 1,5855; hasta 5,9e-10 fuera y abierta 9,5e-10, reflejada
     5,5e-10). Era cuadratura: el encuentro va de tapa a tapa doblándose hacia los toques sin toque en
     el tramo hacia el que graduar, y una regla sobre ocho tramos hasta cada tapa fallaba su cuerda
     (∑w·d frente a la cuerda entre sus puntos del encuentro) por 1,3e-10 de 2,35 (los demás grupos,
     ≤ 4e-13). Ahora un tramo cuyo seno de las normales es pequeño en su extremo (< 1e-2) y cae hacia
     él se gradúa hacia el toque que habría más allá, donde ese seno llegaría a cero
     (`TOUCH_BEYOND`): el caso, 1,4e-12 y cerrado. Probado y retirado: partir por mitades toda regla
     que falle su cuerda. Arreglaba esto y las lunas, pero, al bajar el error de la regla, dejaba ver
     fallas que HEAD rehusaba solo porque ese error les subía la apertura sobre `MAX_OPENING`
     (una bola a 1e-8 del ápice de un cono, girada, de rehusada a 2,2e-9 fuera; lunas reflejadas,
     2,4e-8; la segunda lectura y mi barrido), y ningún umbral de apertura las separa de lo sano (los
     cortes por el ápice y la cúspide de las suites abren 2e-10 a 2,4e-10, esas fallas de 2e-10 a 1e-9);
     ni la diferencia Green−Stokes por cara (exactos de hasta 1e-9·D², erróneos de 1e-16·D²).
     **Después, el mismo día**, la caja con una cara tangente al ecuador interior del toro (en mi
     barrido 13,79 y 8,80, δ −1e-15: 5,9e-10 fuera, la unión abierta hasta 1,9e-9). No era
     cuadratura: con cuatro veces los puntos seguía en 1,2e-10, y movía al azar, en los dos signos, con
     el seno al que la spline cede el encuentro. Junto al toque Newton deja cada punto del encuentro
     desplazado de lado el redondeo de los niveles entre el seno (1e-12 a 1e-3), y la tangente de cada
     nodo es la del campo allí, no la del camino que trazan los puntos: la regla falla su cuerda por
     ese ruido. En un toro Green menos Stokes es −½ρ(v_ref)²·du, y la `u` de un lazo cerraba solo a
     4,8e-13 (su imagen especular, a 8,6e-16): por una columna de 250, 1,2e-10; un plano lo multiplica
     por su brazo. Ahora lo que la regla de cada trozo falla de su cuerda se devuelve a sus dos
     extremos, mitad y mitad, entre superficies de forma cerrada y hasta 1e-7 de la cuerda
     (`runClosed`): el caso, 1,6e-11. Su apertura en algunas uniones sigue hasta 1e-9: `brepOpening`
     lee el área vectorial de un plano por flujos desde puntos a 30 de él, y un plano de 3.000 nodos
     redondea allí 6,6e-11 (su normal por su área, a 5e-14).
     **Después, el mismo día**, el coste de graduar (+22 % al medir, +47 % la barra arriba y abajo,
     según la segunda lectura de cd1c9427; la de hoy mide de 7 % a 10 %):
     cada corte, cuatro veces más lejos del toque que el anterior y no dos (`TOUCH_GRADE`): la mitad de
     trozos, la barra cuyas tapas cortan el toro 7,3e-12 (antes 3,6e-11), y al medir −7,8 % (las lunas
     finas, −20,5 %). Probado y retirado: no graduar y partir la regla donde falla su cuerda (esa barra
     1e-9 fuera salvo tomando toda mitad que mejore, y entonces no más barato); cuatro veces exigiendo
     mitades cuatro veces mejores (lunas en el origen, 8,4e-10). Su segunda lectura, de los tres
     commits de la tarde intercalados con HEAD (16.632 y 5.928 booleanas por estado): ningún rehusado →
     erróneo ni hecho → rehusado; fuera → exacto 43, 40 y 9; exacto → fuera 0, 11 y 2, todos a 1e4 y
     1e5 (≤ 1,8e-9, su redondeo); abiertos → cerrados 80, 89 y 13; al medir +2,2 %, +6,8 % y −2,2 %
     frente a HEAD; las siete suites, en verde.
     **Después, el mismo día**, del punto 3, **sin arreglar**. Probado y retirado: que la regla de
     6a1b5a7a no rehúse el encuentro sino que lo marque, y que la booleana rehúse su resultado si alguna
     cara curva no cuadra su ∑w·n por Green en sus parámetros con el de Stokes sobre sus nodos (en su
     ventana, de 2,5e-6 a 4,7e-6; en los 6 fuera de mi barrido con la regla apagada, de 7e-6 a 1,5e-5
     de k²; en los exactos, ≤ 1,2e-12 de k²). En mi barrido daba 24 exactas a ×1.000 y nada mal,
     pero su segunda lectura halló lunas a ×1.000 (de 0,01 a 0,3 tolerancias, g +1e-11; también a
     ×100, ×200, ×500 y ×5.000) donde el encuentro marcado deja los trozos del lado equivocado: la
     unión vacía, la intersección la barra entera, el toro menos la barra con volumen negativo, todo
     cerrado y con Green y Stokes de acuerdo (2,5e-16); y que en 3.472 de 10.372 resultados sanos las
     dos medidas se separan más de 1e-12 del tamaño al cuadrado (junto a un ápice, hasta 4,2e-8).
     Sigue la regla. Halló también, igual en HEAD y en los tres commits: la luna de 0,01 tolerancias
     en el origen, girada o reflejada, el toro menos la barra 5,6e-8 fuera; lunas a ×1.000 con g
     ±1e-13 de 2,2e-9 a 1,2e-8; a ×0,01 casi todas las familias del toro, hasta 5,75e-7 de k³; la bola
     a 1e-8 del ápice de un cono en el origen, 8,3e-9.
     **8/12/2026, por la noche**, del punto 1: las lunas de tapa bajo la tolerancia que salían miles
     de veces su tamaño fuera (a 1e5 y a ×1.000; en mi barrido también en el origen, girada y a 1e4,
     de 1e-4 tolerancias de alto). Cara a cara: la tapa acaba junto al toque y, a través de la luna,
     las dos ramas del encuentro quedan a menos de la tolerancia una de otra; una se cortaba en el
     cruce de la tapa y la otra pasaba el suyo a 1,2 tolerancias y seguía de toque a toque sin cortar
     (×1.000), o el cruce se tomaba en lo alto de la tapa, a 3,5 tolerancias de su rama, porque esa
     muestra del borde de la tapa caía en la banda «plana» de `curveSurfaceHits` (1e5): los cortes
     del toro, sin cerrar, se podaban todos (`pruned`) y la cara del toro se perdía entera: la unión
     vacía, la intersección la barra entera. Ahora se rehúsa si la poda quita una pieza a lo largo de
     la cual las caras se cruzan (la de un toque, no). Probado y retirado: leer el signo de esa
     muestra «plana» por encima del redondeo (a 1e5 de rehusado a 1e-8 fuera; a ×0,01 un exacto a
     1,1e-9) y rehusar todo tramo abierto que salga de una cara sin vértice (rehusaba lo exacto a
     ×0,01, donde las dos ramas van de toque a toque juntas). En mi barrido (lunas de 1e-4 a 0,5
     tolerancias, siete colocaciones, 6.666 operaciones por modo; y la barra arriba, abajo, por ambos
     lados y por fuera, la bola y la barra, el toro con una caja, la barra vertical por el ecuador
     exterior y los cilindros cruzados, 3.360): fuera → rehusado 88, nada más cambia, el mismo
     tiempo; en otro (5.700 por modo, con bolas junto al ápice y lunas de pelo hasta 1e-7), 60 más.
     Su segunda lectura: nulo → rehusado 30, fuera → rehusado 45, nada exacto rehusado ni vuelto
     erróneo, el mismo tiempo.
     **Después, el mismo día**, del punto 1: la luna de 0,01 tolerancias en el origen (el toro menos la
     barra 5,6e-8 fuera, abierto 7,3e-6, girada y reflejada). Cara a cara, una rama fallaba su cuerda
     en 6e-8: junto al toque las dos caras miden por la spline, cuya traza acaba en el vértice
     (`endsOnVertices`) mientras su derivada es la de la spline, que queda a 1,2e-7 de él. Ahora el
     tramo medido por la spline desde un extremo se dobla sobre su vértice. Eso solo dejaba pasar lo
     que HEAD rehusaba por ese hueco (su segunda lectura: la barra 1e-9 sobre el toro con la tapa a
     5,4e-6 del toque, a 1e4 1,7e-9 fuera y cerrada; a ×0,01 hasta 9e-8 de k³ antes y después): la
     Green de cada cara se apartaba de su Stokes justo la pared entre los nodos de la spline, hasta
     3,2e-8 fuera de cada superficie, y su pie en la suya. Ahora cada nodo fuera de su superficie
     añade como muestra propia la pared hasta el punto de sus parámetros, donde acaba su columna
     (`faceSamples`; la variante de su segunda lectura: sin búsqueda, y una caja en el ecuador del
     toro a 1e4 exacta también). Su segunda lectura: ningún rehúse ni hecho distinto, fuera → exacto
     y cerrado 234, peor 8, todos a 1e5 en su redondeo. En mi barrido (5.700 por modo): fuera →
     exacto 101, rehusado → exacto 35 (cerrados), abierto → cerrado 97; exacto → fuera 5 y cerrado →
     abierto 12, todos a 1e4 y 1e5 en su redondeo; +1,6 % de tiempo. Con esto, en seis colocaciones
     de siete cada familia sale exacta o rehusada; a 1e5, hasta 4,8e-9. Medido otra vez el refinado
     del punto 2 (partir por mitades la regla que falla su cuerda más allá de lo que se devuelve): en
     3.360 operaciones no cambia nada; no tomado.
     **Después, el mismo día**, del punto 1: la bola a 1e-8 del ápice de un cono (en el origen cinco de
     seis 8,3e-9 fuera, girada rehusada, reflejada exacta por suerte). Cara a cara: el encuentro pasa
     el ápice a menos de la tolerancia y se corta allí, en el ápice, mientras la regla de su último
     trozo lo rodea: fallaba su cuerda por esa distancia (1e-8 en 4,2e-6), más de lo que `runClosed`
     devuelve. Ahora lo que falla un trozo que acaba en el ápice se devuelve sin tope: las dieciocho
     exactas y cerradas. En mi barrido: rehusado → exacto 24, fuera → exacto 12, abierto → cerrado
     22, nada a peor; su segunda lectura, rehusado → exacto 27 y 70 (barras junto al ápice), fuera →
     exacto 15, nada a peor, el mismo tiempo.
     **9/12/2026**, del punto 1, medido otra vez en HEAD (6.552 booleanas de trece familias, el
     loft y una barra en el prisma de un círculo racional por la identidad, siete colocaciones): el
     toro con la caja desde R + r − 1e-5 sale exacto a ×1.000 y girado (la intersección, 1e-17 de
     k³) y rehusado en las demás colocaciones; abierta a ×1.000 la unión con la caja primero, 1e-7
     de k³, donde la misma caja apartada del toro abre 1,35e-8: el redondeo de `brepOpening` en
     planos de 2e4. El cono con la bola, δ 1e-7, a ×0,01: exacto (2e-13). Halló una falla nueva:
     la barra tangente por fuera de un toro 2,5e-9 dentro de él en y = 0 (7,966 y 3,106; la barra
     de 0,732 en x 7,946), hundida 5,6e-5 en el tubo a cada lado. La marcha seguía el encuentro,
     fallaban sus nodos (`withNodes`), «unsupported», y la booleana preguntaba entonces a las
     muestras de las caras (`facesMayMeet`), que no ven lentes de 0,009 de ancho: sin cortar, las
     seis como si no se tocaran, 4,5e-7 fuera, en el origen, a 1e4 y a ×1.000. Ahora, pasadas las
     semillas, un fallo de la marcha, de la comprobación de sus tramos o de sus nodos sobre lo
     seguido, donde las dos caras alcanzan un punto suyo, es «unresolved» y se rehúsa. En mi
     barrido (3.276 por modo): nada cambia, el mismo tiempo. Su segunda lectura (3.192 por modo:
     esa barra con g de ±1e-13 a ±1e-7 y seis familias más, siete colocaciones): fuera →
     rehusado 213, nada más, el mismo tiempo; a propuesta suya, el fallo mira también lo seguido
     antes y la salida en que las semillas cayeron a las rejillas sin toques (`fellBack`). Halló,
     igual antes y después, la misma barra 1e-9 dentro: un lazo en ocho sin nodo (el commit
     siguiente).
     **Después, el mismo día**, del punto 1, lo que halló esa segunda lectura: la misma barra 1e-9
     dentro del toro en y = 0, sus dos lentes unidas por un puente de 7e-5, en el origen (la barra
     primero) y reflejada (el toro primero), las seis como si no se tocaran, cerradas. Cara a cara:
     las caras tomaban el exterior del lazo (áreas de 67 y 61 donde el puente y sus lentes no llegan
     a 0,02) porque sus lóbulos giraban en sentidos opuestos: las comprobaciones de los tramos
     asentaban sus medios a uno y otro lado del puente, donde las superficies distan menos que el
     redondeo, y el encuentro se cruzaba a sí mismo sin nodo. Y en mi barrido, a ×0,01, lentes de 2,4
     tolerancias marchadas en tramos de 6,5e-3 cuyas cuerdas se cruzan en el cuello, cada lóbulo a
     1,95 tramos de él: `crossingLoop` pide dos, lo tomaba por una vuelta, y la lente se perdía
     entera (6,8e-6 de k³). Ahora se rehúsa una pista cuya curva (cada tramo en ocho cuerdas de su
     cúbica, por su distancia exacta) se cruza a sí misma lejos de sus nodos, polos y ápices (el
     alcance de `withNodes`) y corre más de cien tolerancias desde el cruce a cada lado
     (`LOOP_AWAY`): una arista que se corta no es curva de un sólido, aunque a veces el volumen salga
     bien (un cuello a ×1.000, exacto, rehusado ahora); y un cruce que el lazo deja antes de dos
     tramos, si corre cien tolerancias y su lóbulo tiene menos de diez (`lobeDepth`). Probado y
     retirado: pedir un tramo y no dos en `crossingLoop` (ponía nodo en un cuello de 180 tolerancias
     a 1e4, de rehusado a 5,3e-6 fuera); el cruce sin alcance de polos (32 exactos de bolas junto al
     ápice de un cono rehusados, que se cruzan a 3,6e-5 de él) ni de nodos (un cuello a ×1.000 cruzado
     a 1,2e-2 del suyo); sus cuerdas en vez de su curva; y, de su segunda lectura, sin la carrera
     mínima (rompía dos pruebas: la tapa fina que una caja saca de un donut, plegada en su costura en
     cuerdas de 3e-7, y el lazo de un plano en el bulto de un loft), con `segmentGap`, que muestrea
     cinco puntos y no veía cruces de cuerdas de 0,2 (lentes de cien tolerancias reflejadas, 1,25e-6
     fuera), y barrido solo por x (×5 a ×8 cuando la pista queda en un plano x constante). En mi
     barrido, antes y después en un proceso (4.662 por modo: trece familias, el cuello con diez
     semillas y el loft a dy 0,04; siete colocaciones): fuera → rehusado 111, en todas; sano →
     rehusado 30, todos cuellos a ×1.000 cuya curva se cruza; nada exacto a erróneo; la misma CPU
     (−2,6 %, en los cuellos −11 %). Del punto 2, medido en el mismo barrido (la regla apagada sobre
     estos dos commits): rehusado → exacto 20 (lunas y cuellos), pero rehusado → fuera 2, un cuello
     a ×0,01 (1,4e-4): la regla no se retira. Su segunda lectura (14.280 booleanas): fuera →
     rehusado 41, exacto → rehusado 4 (a ×1.000 y a 1e4), nada a peor, el mismo tiempo. Queda,
     igual antes y después, la bola junto al ápice de un cono a ×0,01, hasta 2,1e-9 de k³ (9 de 36).
     **Después, el mismo día**, de la segunda lectura del primer arreglo: una barra tangente por
     fuera de un toro a 1e4 (8,744 y 4,953; la barra de 0,673 en x 8,6855, z 5,62537, la barra
     primero) lanzaba un `TypeError` y no un rehúse, igual en HEAD: un lazo de un parche cuya región
     salía sin lazos se leía como uno. Ahora se rehúsa.
     **Después, el mismo día**, del punto 1: la barra tangente por fuera del toro (10,093 y 5,659; la
     barra de 0,928 en x 9,894, z 6,585) trasladada 1e4, la barra primero, con el volumen exacto
     pero abierta (la unión 1,6e-6, la barra menos el toro 1,3e-7). Cara a cara: el grupo del
     extremo de una lente, que gira 0,35 sobre su cuerda (más que `GROUP_TURN`), se mide sobre la
     spline del encuentro, y a 1e4 (la tolerancia 1e-5) esa spline acababa 6e-7 del punto del
     encuentro donde acaban los grupos vecinos: las dos caras, el mismo hueco. Ahora ese tramo se
     dobla sobre esos dos puntos: las seis cerradas. En mi barrido, antes y después en un proceso
     (6.048 booleanas de doce familias y 5.040 de la bola junto al ápice del cono, siete
     colocaciones): en las doce, nada cambia; en el cono, fuera → rehusado 1, abierto → exacto 1,
     exacto → rehusado 3 (un caso girado cuya intersección ya se rehusaba), exacto → abierto 2 (a
     1e4, de 4,6e-10 a 5,2e-10 y de 4,9e-10 a 5,9e-10, en el umbral); la misma CPU. Su segunda
     lectura (918 booleanas: barras y bolas tangentes, cilindros cruzados, cajas en los ecuadores
     del toro): abierto → cerrado 4, nada a peor; y halló que en un extremo de la arista la flexión
     deshacía la de `endOff` (forzada, la barra tangente por dentro a la cima del toro de cd296cb5
     1,2e-7 fuera y abierta 1,2e-6): ahora se mide contra la curva ya doblada sobre el vértice.
     Probado y **no tomado**, del punto 1: la bola tangente en el ápice del cono a ×0,01 (2,15e-9 y
     1,11e-9 de k³, cerradas) es una cúspide semicúbica donde las dos ramas del encuentro van más
     juntas que el ajuste de la spline, y Newton desde ella cae en una u otra: un trozo que cruza
     falla su cuerda en el hueco, devuelto en sus extremos, donde las columnas de la bola tienen
     otra altura. En una cúspide la tangente del encuentro va hacia el ápice en una rama y hacia
     fuera en la otra, y con eso se sujeta cada punto a su rama (el sentido leído una vez por arista,
     con las dos superficies en un orden fijo, y quitado el tramo sobre la spline junto a la
     cúspide): las dos exactas y cerradas (4e-14 y 2e-11), y en 5.040 booleanas de ese cono,
     rehusado → exacto 170, fuera → exacto 38 (los 33 de ×0,01 entre ellos), abierto → exacto 370;
     pero fuera de nuevo 4 (a 1e4, una bola de 1,12 con δ −1e-10, hasta 1,3e-8) y abiertos 38,
     +12 % de CPU. Conservar el tramo sobre la spline arregla ese caso y vuelve a abrir las
     tangentes exactas (δ = 0) de i52 y la 7d-8: sin hacer.
     **Después, el mismo día**, de lo mismo: aquel caso de 1e4 (cr 5,317, ch 6,602, ρ 1,123,
     δ −1e-10). Cara a cara, junto al ápice los puntos del encuentro se dispersaban 1e-7 de una rama
     a otra (las ramas, a 1e-5 del ápice, a 3e-8): allí el signo de la tangente es el del redondeo, y
     sin el tramo sobre la spline cada cara tomaba otros puntos. La zona de la spline definida por el
     seno de las normales en su punto (bajo 1e-5 o 1e-4, a menos de 1e-2 de la caja) y no por una
     distancia fija: ese caso exacto y cerrado (1,7e-10), las dos nuevas pruebas y las del ápice
     (i52, la 7d-8) en verde. En 5.040 booleanas de ese cono, con 1e-5: rehusado → exacto 170,
     fuera → exacto 38, abierto → exacto 373, nada fuera; pero abiertos 39 (exacto → abierto 24,
     rehusado → abierto 15; de 5e-10 a 1,9e-7, la mediana 7,4e-9), que el control del núcleo deja
     pasar porque mide la apertura relativa al volumen (`MAX_OPENING`, 3e-9), +13 % de CPU; con
     1e-4, 47. Cada cara deja su lazo sin cerrar por dentro en la frontera de la zona (∑w·d de la
     del cono 4,5e-6), igual que en HEAD (1,9e-6) pero sin que sus Green coincidan. Probado y
     retirado: doblar la zona como el tramo de un toque, sobre el punto del encuentro donde acaba
     (`touchReach`): otro caso a 1e4 1,4e-8 fuera; y, en la resiembra, un umbral de seno, el lado
     más cercano o un alcance de 1e-3 de la caja, que no cambian nada. Sin hacer.
     **15/12/2026**, el nodo de toque que dependía del orden de caras (desde `eeff9177` la booleana
     pone primero las del segundo sólido, y la bola cortada por dos barras tangentes de la 7d-9 pasó
     de exacta a 5e-9 en la unión y la resta). No era la booleana: en los dos órdenes da las mismas
     caras, aristas (a 2e-15) y vértices, solo numerados de otro modo, y medido desde un mismo punto
     el volumen es el mismo. Lo que cambiaba era el punto de la medida: el toque de las dos barras no
     es arista de ninguna cara (el lado del agujero y el de la barra se pinzan en él sin compartir
     arista), `touchVertex` no lo veía y se medía desde el primer vértice, el que tocara. El
     resultado queda abierto por una rendija a lo largo de la normal común de las barras (5,3e-9 por
     unidad), que cualquier punto de su plano tangente, los dos toques entre ellos, mide como nada.
     Ahora `touchVertex` toma también un vértice donde dos caras curvas sin arista común allí tienen
     normales paralelas (los planos no, que se miden exactos desde cualquier punto; las normales, una
     vez por cara y vértice: en el vértice de una pirámide de 1.024 caras el par costaba 122 ms).
     Exacta en los dos órdenes (≤ 1,9e-13); la prueba, sin la cota ni el orden invertido.
     Su segunda lectura (que halló la causa por su cuenta): ninguna prueba distinta; el punto se
     mueve en 60 llamadas de las suites del motor, todas a menos de 1e-12 salvo la del caso; en un
     barrido de bolas con agujero y barra tangente al azar (125 resultados, siete colocaciones),
     mejor 20, peor 22 (hasta 4,9e-9, de 3,6e-9), igual 11, el peor relativo de 1,1e-9 a 3,5e-10:
     es la misma política que en un ápice, que tapa la rendija y no la cierra. **Sin arreglar**: esa
     rendija (cerrarla es cosa de la booleana, donde las barras salen de la bola); el mismo caso
     trasladado 1e4, a ×0,01 o girado se rehúsa («failed»), como el 55 % de las booleanas de esas
     bolas al azar.
     Halló también un toro con una barra tangente por dentro del ecuador exterior que no acababa en
     8 min (R 2,2573, ρ 0,83388, la barra de 0,47441 en 2,61677): no reproducido, 0,2 s cada
     operación.
     **Después, el mismo día**, del punto 3 (el 2 de la 7d-11): las bolas tangentes en el ápice que
     aún se rehusaban. De 600 booleanas (100 bolas en otros conos, sus seis operaciones), 177
     rehusadas, 153 porque `withNodes` hallaba más de `MAX_NODES` nodos (de 9 a 24, hasta 103 a
     ×1.000), el tope que separa un cruce de una tangencia a lo largo de una curva; pero eran la
     esquina del lazo en el ápice, por donde sus dos ramas corren dentro del ajuste un trecho, que
     la misma función descarta un paso después (`closing`). Ahora el tope cuenta solo los nodos que
     quedan: rehusadas 177 → 48, ninguna fuera. En 50 bolas más, sus seis booleanas en siete
     colocaciones (2.100): hechas 1.326 → 1.734, todas dentro de 7,5e-11 de su tamaño (≤ 6,3e-13 en
     el origen); a un pelo, 1e-12 a 1e-7, 1.138 → 1.312; la barra dentro de una bola, idéntica; el
     peor tiempo, 2,3 s. Su segunda lectura (13 familias con polos y ápices: varillas por los polos
     de una bola, barras junto a un ápice, conos que comparten ápice, bolas en un toro por su polo;
     siete colocaciones): rehusado → exacto 310, rehusado → abierto 3 (a ×1.000 y reflejada, de
     1,8e-9 a 1,5e-8 de su volumen, como otras de esa familia ya antes), nada a peor; donde el tope
     no saltaba el camino es el mismo; una tangencia de verdad a lo largo de una curva (dos conos
     de un ápice a lo largo de una generatriz) sigue rehusada. La instantánea del inglés usaba este
     caso (i52 a ×10) como la unión que el núcleo rehúsa: ahora la hace, como AutoCAD, y el mensaje
     se enseña con un cono sobre un cilindro un pelo más estrecho. **Queda rehusado**, por causa,
     en las 2.100 tangentes: lo que `placeOf` no puede situar (105, la lámina del cono entre las
     ramas de la cúspide), la apertura tras un toque (70), la regla del salto de rama de `6a1b5a7a`
     (93), el montaje de una arista usada desigual (47) y aún el tope a ×1.000 (33, hasta 90 nodos
     fuera de la esquina); en las 2.100 a un pelo, además, `refined` sin resultado sobre la pista
     (309) o junto a un polo (66). La segunda lectura vio, igual antes y después, una varilla
     vertical a 1e-6 de un polo con hasta 4e-7 fuera, sin decidir si es el núcleo o su referencia.
     **Después, el mismo día**, el punto 2 medido otra vez en HEAD, cada familia contra una integral
     propia (las áreas de las splines partidas en sus cruces; la bola por sus latitudes; el círculo
     racional, exacto), sus seis booleanas y siete colocaciones (en el origen, girada, reflejada,
     ×0,01, ×1.000, a 1e4 y a 1e5), exacta a 5e-10 de max(1, V): **ninguna cifra errónea en
     ninguna**, medido y descartado lo que queda. Las extrusiones de splines casi tangentes en su
     extremo común (el penúltimo punto de una el de la otra más 1e-6 a 1e-2; 100 pares en el origen y
     25 en las demás): 385 exactas, 194 rehusadas y 21 sin nada común en el origen, y en las seis
     colocaciones de 87 a 115 exactas de 150, el resto rehusadas. Las separadas o cruzadas a menos de
     una centésima de la tolerancia (40 pares cada una, un punto movido 1e-11 a 1e-8, o dos a lados
     opuestos): en el origen, girada, reflejada y a ×1.000, exactas o rehusadas; a ×0,01, 1e4 y 1e5,
     23 a 34 diferencias que son la lámina sola devueltas vacías (hasta 5,5e-9 de unos 5.000, 1e-12),
     más fina allí que la tolerancia: la política de tomarla por contacto. El círculo racional con el
     cilindro y con otro de otra costura (60 casos, radios a 1e-11–1e-7): exactas o rehusadas, la peor
     aceptada a 2,3e-11 de su volumen. Las bolas de un pelo junto al ápice (60, 1e-12–1e-7 del sitio
     tangente) y la barra un pelo dentro de una bola (60, 1e-15–1e-8): exactas o rehusadas, abiertas
     ninguna por encima de 3e-9, la peor aceptada a 1,5e-10. Y, sin pedirla, una familia vecina con
     cifras erróneas: la varilla vertical junto al polo de una bola que vio la segunda lectura (el
     commit siguiente).
     **Después, el mismo día**, esa familia: una barra vertical cuyo lado pasa a δ de los dos polos
     de una bola (40 casos, δ de 1e-9 a 1e-5, siete colocaciones): 13 de 240 fuera en el origen, la
     barra primero (hasta 1,2e-7, cerradas), y 34 a ×0,01, 1e4 y 1e5 (hasta 2e-6). Medir desde el
     polo, probado primero (como el ápice), arreglaba la mitad y su segunda lectura lo rechazó: tapa
     el síntoma y empeora 28 casos. La causa, suya: `atPoles` tomaba un polo por punto del
     encuentro con que las dos superficies pasaran a la tolerancia de él, cortaba la curva allí, y
     cada cara, leyendo ese vértice en su superficie, dejaba un poro tan ancho como δ en cada polo.
     Ahora el polo de una bola se corta solo a `POLE_ON` (1e-12) del tamaño del encuentro, o a su
     redondeo lejos del origen (`POLE_ROUNDING`), y el paso junto a él queda a la medida de la cara,
     como ya decía su comentario; el ápice de un cono conserva la tolerancia (cuatro pruebas de
     barras un pelo pasado el ápice solo salen cortadas allí). Una milésima de la tolerancia, la
     primera versión, aún cortaba a 1e5 (crece con las coordenadas) y a ×0,01. En la familia, δ de
     1e-13 a 1e-7 y 0 (60 + 12 casos, siete colocaciones): todas exactas, antes 13 a 34 fuera por
     colocación. Su segunda lectura (176 casos, 7.392 booleanas por modo: la barra, la barra con la
     costura hacia los polos, δ a cada lado del umbral, varillas inclinadas junto a un polo o por los
     dos, dos bolas que se tocan en un polo, el polo sobre el lado o el ápice de un cono, cajas que
     pasan junto a un polo, las familias de las suites; δ hasta 5e-12; también a 1e6 y 1e7): fuera →
     exacto 95, rehusado → exacto 6, nada a peor; a 1e7 quedan 8 fuera hasta 1,5e-9, iguales que
     antes, donde el suelo de redondeo ya pasa de 1e-7. **Sin arreglar**, igual antes y después (no pasan por `atPoles`): a ×1.000, una caja
     cuya tapa pasa 1e-7 a 1e-3 bajo el polo (la bola menos la caja, de 1,1e-9 a 4,3e-5 fuera) y una
     bola dentro de otra que asoma 1e-7 por el polo (2,3e-5). Y cuatro sitios que aún preguntan si
     una pista arranca a la tolerancia de un polo como señal de que `atPoles` la cortó allí
     (`withNodes`, su lóbulo, `seamSettled`): ningún caso lo pisó.
     **Después, el mismo día**, del punto 3 (el 5 de la 7d-11), la semilla 90905575 de
     `sweeps.test.ts`: una revolución de un perfil de 0,04 a 1.030 a lo largo de su eje y 0,03 de
     él, de 7e-7, salía 5,2e-8 de sí corta en unas escalas y exacta en otras. Mi primera lectura
     (subir la cota de la propiedad al cubo de su tamaño) la rechazó su segunda lectura, que halló
     la causa: `revolutionOut` saca la dirección hacia el perfil restando a un punto a 1.030 del
     origen del eje su proyección, que deja 1,7e-12 sin escuadra; las aristas circulares de la cara
     se leen entonces a v 2,2e-8 dentro de ella y cada columna se queda corta. Ahora se proyecta
     otra vez fuera del eje: 1,3e-11 de su volumen (prueba fija contra Pappus); en 6.000 tiradas de
     la propiedad, el peor error relativo de 1,1e-9 a 7e-10. Una tercera lectura confirmó la cifra de
     Pappus por su cuenta (1,8e-12), halló otro caso así en 3.000 tiradas más (6,3e-9 → 1,6e-13) y el
     mismo defecto en `profileOut` (`intersections.ts`), que da el meridiano de una revolución en sus
     secciones: arreglado igual. Del mismo punto, el círculo entre dos
     arcos por VALLEY, medido: 17 de 150 rehusados (11 %), todos en el montaje de la unión de las dos
     piezas recortadas (`assembled`), una arista usada en un solo sentido: el encuentro de los dos
     toros, sobre el plano bisector de la esquina, va partido en un vértice para la cara de un toro
     y entero para la del otro (un vértice al que no llega ninguna otra arista), sin arreglar; es la
     misma salida que 47 de las bolas tangentes en el ápice.
     **Después, el mismo día**, el punto 1 de lo que quedaba (la unión de toros por VALLEY) y las
     rehusadas en el montaje de las bolas tangentes, dos causas distintas. VALLEY: los dos toros
     recortados tocan el cilindro del corte en un mismo lazo, marchado aparte en cada pieza; corren
     juntos solo 0,036 y se cruzan dentro a 2,6e-15. `traceMeetings` descartaba el cruce si un paso
     de una centésima de la primera curva seguía sobre la otra: desde la arista larga el paso salía
     del tramo común y la cortaba, desde la corta no. Ahora la decisión es del par: se descarta solo
     si los pasos de las dos siguen sobre la otra (o una va entera a lo largo de la otra), y se corta
     en las dos. Rehusados 12 → 0 de 150 círculos, el peor a 1,3e-11 de su integral. La primera forma,
     descartar si cualquiera de los dos pasos sigue, la rechazó su segunda lectura: pierde el cruce
     verdadero de una arista corta a pocos grados (una región de spline de 0,1 que roza otra, rehusada
     en el origen, 18 booleanas). La de ahora, la suya: 364 rehusadas → exactas, 14 exactas →
     rehusadas, ninguna fuera ni abierta; las 14, dos extrusiones de splines con un tramo común más
     corto que una centésima de la larga, a 1e5 y la larga primero (los cruces hallados a lo largo del
     tramo cortan las dos aristas en piezas que no se pueden clasificar; antes solo una), anotadas.
     Las 47 «assembled» de las bolas no eran esto (idénticas con y sin el cambio): 84 de 86 a 1e5, el
     único corte del lazo (el ápice) a 1,8e-11 de su costura, y el lazo partido allí dejaba un tramo
     de 1,6e-11 con los dos extremos en un vértice, tomado por el punto del ápice y cortando la cara
     de la bola en los dos sentidos. Ahora, de un lazo partido por su costura, no es tramo la parte
     cuyos extremos son un mismo vértice del conjunto y que no se aparta de él más que la
     tolerancia (la identidad, propuesta por su segunda lectura en lugar de la distancia: cierra una
     ventana de una a dos tolerancias). En 50 bolas tangentes y 50 a un pelo, sus seis booleanas en
     siete colocaciones: hechas 1.720 → 1.797 y 1.364 → 1.427 de 2.100, el montaje 86 y 71 → 0, nada
     peor. Su segunda lectura: 70 de 5.712 rehusadas → exactas, todas a 1e4 y 1e5, ninguna a peor.
     Del punto 2, las rehusadas que quedan en esas 2.100 tangentes y 2.100 a un pelo, por causa:
     `placeOf` 117 y 177; la apertura tras un toque 87 y 88; el salto de rama o los tramos tras los
     nodos 87 y 72; el tope de nodos (`withNodes` sin resultado) 6 y 48; `refined` sin resultado
     sobre la pista 0 y 195, junto a un polo 0 y 72, sobre un tramo añadido 0 y 21; el extremo de una
     curva abierta dentro de las dos caras, 6 y 0 (a ×1.000). **Medido y descartado**: la apertura.
     Las 175 rehusadas por ella, medidas saltándose el control, son exactas (la peor a 3,7e-11), con
     aperturas de 3e-9 a 1,3e-7; 165 a 1e5, donde la tolerancia es 1e-4 y el ajuste de la marcha
     crece con ella. Una cota proporcional a la tolerancia las haría casi todas, pero el control está
     para lo que no se conoce, y en ninguna familia medida (el toro con una barra tangente, la barra
     tangente dentro de una bola, la barra junto al ápice o junto a los polos: 8.400 booleanas) salta
     sobre un resultado erróneo con que ver dónde caen los malos a esa escala: sin regla, se deja.
     `placeOf`, el salto de rama y `refined`, sin tocar.
     **Después, el mismo día**, el punto 4: los cuatro sitios que tomaban por corte de `atPoles` que
     una pista empezara a la tolerancia de un polo (`seamSettled`, el lóbulo de `withNodes` y su
     `atPole` y `closing`) preguntan ahora si empieza en el propio punto del polo, que `atPoles` pone
     allí y que `refined` y `withNodes` conservan (`startsAtPole`); `atPole`, solo junto a un polo
     donde empieza una pista cerrada. Sin cambio en las 2.100 bolas tangentes ni en las 1.260 de la
     barra junto a los polos (idénticas al bit). Su segunda lectura, que siguió el punto por todos los
     pasos: 8.778 booleanas por árbol en diez familias de polos y ápices, siete colocaciones, ninguna
     cambia de clase; en una familia construida para alcanzarlo (el eje de la bola girado para que su
     polo quede a δ del inicio del lazo, sin cortarse) `seamSettled` decide distinto 276 veces, y el
     peor error baja de 1,6e-12 a 7e-15 en el origen: sin caso que falle sin el cambio, sin prueba
     nueva. Vio, igual antes y después: el polo de una bola en el ápice de un cono, rehusado siempre;
     una bola dentro de otra que asoma 1e-4 por su polo, a ×0,01, hasta 6,3e-8 fuera (la forma
     cerrada de dos esferas, no la marcha), sin arreglar.
     **Después, el mismo día** (otra sesión), del punto 1 de lo que quedaba (los 3 a 5 de la 7d-11).
     La esquina de s185, sondada otra vez con MPDUMP: su `Brep.GetVolume` es 90.8371223, no el
     90.8398 de MASSPROP (la medida de ACIS, como en FILLETEDGE); la regla candidata (cada tramo
     menos lo que queda más allá de la pared exterior del otro, dentro de los ángulos del otro),
     integrada por secciones, 90.8370720, con las mismas cuatro caras y vértices y la tapa de
     salida a 1,3e-8 (1.0677404); las aristas de encuentro que guarda ACIS se apartan de los toros
     hasta 5,3e-4 (su ajuste), de ahí los 5e-5. No había rebanada: era MASSPROP. Tres sondas más
     (s191 un cuadrado, exacto a 1e-11, 113.6333576; s192 un círculo de 1,5; s193 otro segundo arco)
     la confirman, y el núcleo la construía exacta (≤ 4e-12). Pero en 47 esquinas al azar de dos
     desplazados que encogen cuyas piezas se cruzan, AutoCAD hace eso en 22 y en las otras 25 guarda
     solo el primer tramo hasta la pared exterior del segundo, o barre la esquina con una superficie
     general (caras NURBS), y rehúsa otras 26; ningún rasgo de la geometría (dónde se cruzan los
     ejes y las paredes a lo largo de cada arco, el giro, los radios) las separa sin una cota
     ajustada a la muestra. **Medido y descartado**: s185 sigue rehusada, con lo medido en
     `arcsCut` y en la cobertura de SWEEP.
     De las caras que se apoyan una en otra solo en parte: dos extrusiones de splines espalda con
     espalda en su tramo compartido (la unión rehusada) no fallaban por el apoyo, sino porque las
     dos splines acaban en un mismo punto y los sólidos se tocan allí a lo largo de una recta, una
     arista que la unión usaba dos veces en cada sentido; lo mismo dos cajas arista con arista.
     AutoCAD une los dos y deja esa arista con cuatro caras (union/k09, V14 E23 F12, un shell;
     ssi/i79, V10 E17 F8, 14111.458333333334). Ahora el montaje acepta una pieza usada dos veces en
     cada sentido si las cuatro caras que la rodean alternan sólido y vacío (`pinched`), y
     `brepIsClosed` la admite: las dos uniones exactas, con la topología de AutoCAD, en las siete
     colocaciones, y las booleanas siguientes sobre ese sólido (una caja a través de la arista, por
     ella, la mitad de arriba, la esquina que completa la L, el sólido consigo mismo) exactas.
     Su segunda lectura (18 familias en las siete colocaciones: cajas arista con arista de otros
     tamaños, giradas sobre la arista o tocándose en parte de ella, prismas, cuñas, el borde de un
     cilindro en el de un agujero, splines extruidas; y sobre la unión, cajas a través, por la línea,
     la mitad, inclinadas, una varilla a lo largo, una bola, el sólido consigo mismo): de 1.536 casos
     comunes, 210 pasan de rehusados a exactos y ninguno cambia más (idénticos al bit), el peor a
     8e-12; seis caras en una arista, rehusado como antes; FILLETEDGE y CHAMFEREDGE sobre esa arista
     rehusados. Halló que `eulerHolds` (las pruebas) tomaba por rota una arista circular de un solo
     vértice o un lazo en ocho por el vértice pinzado: ahora separa cada arista de cuatro caras por
     sus dos cuñas de sólido. **Sin arreglar**, igual antes y después: dos cajas que se solapan 1e-6
     en la arista, 1,7e-5 fuera (a 1e-5, rehusadas), y una caja girada 89,99999° sobre la arista
     común, rehusada después de la unión. Las revoluciones coaxiales cuyos perfiles comparten un tramo
     y se separan se rehúsan («unsupported», de 9 a 70 s): el apoyo parcial solo conoce extrusiones.
     **Después, el mismo día**, del punto 2 de lo que quedaba (lo que vio la segunda lectura del
     punto 4). El polo de una bola en el ápice de un cono, rehusado siempre: con el cono coaxial, la
     forma cerrada ya lo hacía exacto; inclinado, la búsqueda de lazos de la marcha se rendía
     («unresolved»), los parámetros de las dos superficies plegados en un mismo punto. Ahora, si la
     marcha se rehúsa y el ápice cae en un polo de la esfera, se repite con la esfera girada sobre un
     eje a escuadra del suyo (el que deja sus polos más lejos del cono): la misma superficie y el
     mismo encuentro, que vuelve como curva en el espacio; lo demás de la booleana lee las caras con
     su parametrización de siempre. En cuatro conos largos (la referencia, las cuerdas de la bola
     desde el polo dentro del cono, (2ρ cos γ)³/3 por estereorradián) en las siete colocaciones,
     exactos a 1e-12, antes rehusados en 52 de 56. Su segunda lectura (61 familias, siete
     colocaciones, seis booleanas, contra referencias propias por rayos desde el ápice con
     Gauss–Kronrod): 2.076 rehusadas → exactas, nada a peor, el peor a 1e-12; vio dos cosas,
     arregladas: con el cono justo por un polo de la esfera girada quedaban vértices de más (ahora se
     elige el eje), y con el ápice 1e-9 fuera del polo a ×1.000 tres resultados con el volumen exacto
     pero sin cerrar para `brepIsClosed` (un vértice fuera de una cara más de lo que esta admite,
     dentro de la tolerancia de la booleana), que el dibujo perdería al abrirse: ahora la booleana
     rehúsa todo resultado que no cierre (las 30 suites de sólidos, igual). **Sin arreglar**: el ápice
     a 1e-5 del polo, rehusado como antes. Del mismo punto, **medido y descartado**: la bola dentro de
     otra que asoma 1e-4 por su polo, a ×0,01, pierde el casquete que asoma (π·1e-7 en la escala ×1,
     exacto), de 1e-6 de alto, la tolerancia: la política de la lámina más fina que la tolerancia, no
     la forma cerrada; a ×1, con un casquete de 1e-6, se rehúsa. Y las dos cajas que se solapan 1e-6
     en la arista (1,7e-5 fuera, de la segunda lectura del commit anterior): la arista de una a la
     tolerancia de las dos caras de la otra, la cuña entre ellas más fina que la tolerancia, la misma
     política (a 9e-7 exacta, de 1,1e-6 en adelante rehusada).
     **Después, el mismo día**, del punto 1 (las caras que se apoyan una en otra solo en parte): dos
     revoluciones de splines sobre un mismo eje cuyos meridianos comparten un tramo y se separan, que
     todas las booleanas rehusaban («unsupported», de 9 a 70 s): el apoyo parcial solo conocía dos
     extrusiones de una misma dirección. Ahora las secciones que se comparten son también los
     meridianos de dos revoluciones coaxiales (`sharedSections`), y lo que las corta donde se separan,
     círculos sobre el eje en vez de rectas. Contrastado con la consola (ssi/i80–i82, un cuarto de
     vuelta sobre Y de splines de control): espalda con espalda 2178.7490468, V10 E17 F8 como el de
     ACIS; una dentro de otra 767.8030629 y 590.3576195, los de ACIS al último dígito (una cara o dos
     según el orden, como ACIS en cada operación); por Pappus exactas en el cuarto de vuelta y en la
     vuelta entera, y en las siete colocaciones.
     Su segunda lectura (familias con el tramo común al principio, al final o en medio, espalda con
     espalda, una dentro de otra, que se cruzan después o a un pelo, de un cuarto, media, 300° o
     una vuelta, de giros distintos que se solapan o se tocan en un plano meridiano; siete
     colocaciones, seis booleanas; contra Pappus por Gauss, que da las tres cifras de AutoCAD a
     3e-16): de rehusadas en 29 a 272 s a exactas (peor 4e-12), nada exacto a peor, y donde se tocan
     en un plano meridiano, ya exactas antes, cinco veces más rápidas y con menos aristas. Vio que el
     margen de los ejes (1e-9 del tamaño) no lo mide nada: los meridianos se leen cada uno de su
     perfil; ahora `lyingApart` suma el doble de la distancia entre los ejes, y el encuentro coaxial
     solo toma un tramo común con ese margen. **Sin arreglar**: el tramo común que empieza en el
     eje con la vuelta entera (rehusado; el cuarto de vuelta, exacto), y un punto de control movido
     1e-7 a ×0,01, una lámina más fina que la traza: la intersección 2,6e-9 fuera, antes rehusada.
     **Después, el mismo día**, del punto 1, el coste de Hidden en el tubo de s05 unido a una caja:
     medido con el perfilador, la mitad se iba en los rayos contra la cara del barrido (Newton, cada
     paso el marco del barrido en una `v` nueva) y un sexto en buscar la semilla más cercana de la
     rejilla para cada punto. Sin cambiar una sola cuenta: la tangente de salida del raíl y su alcance,
     guardados por movimiento y por raíl; la derivada del raíl en `v`, una vez por paso en vez de dos;
     el triángulo de la rejilla contra el rayo, por componentes, sin crear vectores; la semilla más
     cercana, bloque a bloque, saltando los que no pueden mejorarla (el primero de los iguales, como
     antes). De 318 a 205 ms por vista isométrica, de 640 a 438 en planta, de 508 a 332 rasante; las
     líneas idénticas al bit en las cuatro vistas.
     Su segunda lectura (18 sólidos con caras de barrido, de LOFT con trayectoria y de EXTRUDE por un
     camino, sueltos, unidos o restados; Hidden desde cuatro vistas, MASSPROP, booleanas y unas
     135.000 consultas de parámetros, cada número por su patrón de bits): ningún bit distinto; Hidden
     de 1,3 a 1,8 veces más rápido en todos. Vio que con la consulta dentro de todas las cajas la
     semilla se buscaba leyendo dos veces las filas compartidas (2× más lenta): ahora cada bloque lee
     solo las suyas.
     **16/12/2026**, del orden que puso el dueño, el punto 1: el perfil de spline por dentro de la
     esquina, que `insideCut` rehúsa al momento. **AutoCAD lo hace por la misma regla** que el
     rectángulo y el círculo, cada punto a lo largo de su desplazamiento, recortados donde se
     cruzan: sweep/s194 (el recorrido de s120, una SPLINE cerrada por cinco puntos), s195 y s196 (las
     esquinas entre dos arcos de s131 y s132), `Brep.GetVolume` 653.2676118, 571.6443804 y
     751.0471732 contra la integral de la regla sobre la spline, 653.2676111, 571.6443843 y
     751.0471722 (su ajuste; MASSPROP 653.2615, 571.6518 y 751.0488). Quitada la negativa, el núcleo
     las hace por el camino de siempre, pero su segunda lectura (294 splines de ajuste, CV y círculos
     racionales al azar, en ELL, LEFT, HILL, VALLEY y esquinas al azar, siete colocaciones) halló 162
     hechas, **12 fuera** de 1,5e-9 a 2,4e-9 (splines no racionales: las aristas marchadas de las
     piezas, ajustadas a un cuarto de la tolerancia), y las 132 rehusadas tras 3 a 70 s cada una,
     antes al momento; LEFT, siempre (el arco que sigue tangente a un tramo recto: `pathSweepBrep`
     nunca une la revolución y la extrusión de una spline donde se tocan tangentes, 0 de 19 al azar
     en 3 a 48 s, también sin esquina, donde un recorrido liso cae después al barrido general). La
     propia s194 junto a un arco se rehúsa por la apertura: la pieza recta, sola, 5,2e-9 abierta
     por su arista marchada, y una regla que aceptara la apertura heredada de los operandos la medía
     1,9e-9 fuera (el control acierta). **Medido y descartado**: la negativa se queda, con su porqué
     y las sondas en el comentario y en la cobertura. El punto 2, la punta de la pirámide, medido
     otra vez: no es un poro sino una rendija a lo largo de las caras que pasan por la punta, donde
     la booleana funde en ella los puntos del encuentro a la tolerancia; el error crece con la
     distancia de la barra a la punta, de diez a trece veces ella en volumen (2e-7 a 2e-8, 1,6e-6 a
     1e-7, 1,6e-8 con la barra 1e-9 fuera de la punta), la resta barra − pirámide exacta, y medido
     desde la punta, exacto en las dieciocho (≤ 4e-13). Pero nada del B-rep dice qué vértice es la
     punta, y con varias fusiones ningún punto las cubre todas: **medido y descartado**, anotado en
     la cobertura. Del punto 3, `placeOf` (117 de las 2.100 bolas tangentes y 177 de las 2.100 a un
     pelo, la semilla 777 de la sesión anterior): **una causa única**, un trozo del cono (o de la
     bola, 9 y 12) entre las dos ramas de la cúspide más estrecho que la holgura de cinco
     tolerancias a cada lado que pide `insidePoints`, sin un solo punto interior que probar. Pero
     sin regla que lo cierre: leído su lado en el medio de la lámina, entre sus dos bordes más
     largos (como `sideOf`), cae dentro en 36 de 42 (8 bolas, siete colocaciones) y la booleana se
     rehúsa igual, en el montaje, con piezas usadas de forma desigual. **Medido y descartado**. El
     salto de rama y `refined`, sin tocar.
     Del punto 4, las 14 booleanas de dos extrusiones de spline con un tramo compartido corto a 1e5,
     reproducidas con pocos puntos (una spline sujeta de 20 tramos en x ∈ [0, 10]; A bajo ella en
     [0, 6] o [3, 6], B sobre ella desde 6 − 0,002…0,05; 12 semillas, siete colocaciones: 21
     rehusadas, todas a 1e5 con A primero, en 0,5 s). Newton se asienta en cualquier punto del tramo
     y corta las dos aristas unas cincuenta veces, a 1,2e-4, la tolerancia allí. Probado: que un
     encuentro dentro de un tramo donde las dos curvas yacen una sobre otra al redondeo (una
     millonésima de la tolerancia, a los dos lados hasta sus vecinos) no corte, solo los extremos
     del tramo: las 504 de la familia exactas, y en su segunda lectura 43 más de splines que se
     separan en un nudo y 140 de tangencias, pero 250 booleanas exactas de dos discos tangentes por
     dentro, de radios 4,98–4,9995 sobre 5, a ×20 y más, rehusadas: junto a una tangencia las
     curvas yacen también a menos del redondeo a lo largo de √(2·umbral/Δκ), más que la tolerancia,
     y la decisión, tomada sobre la lista de cada arista, deja de ser la misma en las dos. A 1e5 ese
     tramo y el compartido miden lo mismo, unas decenas de tolerancias: ninguna longitud los separa.
     **Medido y descartado**.
     **Después, el mismo día**, del punto 5: el tramo de revolución que empieza en el eje con la
     vuelta entera. Las seis booleanas se rehusaban en `placeOf` en 0,2 s: la cara de cada sólido
     no tenía un solo punto interior, y `facePlace` leía fuera de ella todos sus puntos. Una vuelta
     entera de un perfil que acaba en el eje llega al polo solo en lo alto de `v`, con su único lazo
     abajo, el borde; `faceRegion` daba `top` (la cara sigue hasta lo alto de sus parámetros) solo
     con polos en los dos extremos, y sin él la paridad del rayo hacia arriba no cruzaba nada.
     Ahora también con el polo arriba solo, por la misma regla de vueltas. No era de los tramos
     compartidos: **toda** booleana de una vuelta entera de un perfil que acaba en su eje se rehusaba
     (una caja por el eje, cuatro perfiles en los dos sentidos, siete colocaciones: 168 de 168,
     ahora exactas). Su segunda lectura (revoluciones de 360°, −360°, 120° y 300° sobre Y y X,
     conos, bolas, toros, manzanas y LOFT a un punto, contra una caja por el eje, con taladros y
     cortes previos, siete colocaciones): rehusadas de 4.098 a 897 y de 1.938 a 168, ninguna exacta a
     peor, los volúmenes, áreas y momentos de las piezas idénticos al bit; pero dos familias de
     rehusada a errónea. Dos medias bolas unidas daban 0: `merged` funde dos caras de una superficie
     con el dominio de la primera, que llegaba solo a su polo; ahora el `v` de las dos (donde `v` no da
     la vuelta), la propuesta de la lectura. La segunda lectura de eso (29 familias, siete
     colocaciones, seis booleanas): 49 a mejor (de 0 o de −50 % a exactas, y de rehusadas a exactas),
     ninguna a peor, los momentos exactos a 1e-15; y halló, anterior, que una media bola unida a su
     imagen en un espejo o girada media vuelta (MIRROR3D, ROTATE3D) daba 0 sin aviso, antes y
     después: `sameSurface` toma por una dos esferas de ejes distintos, y sus `v` son de marcos
     distintos. Ahora la de una esfera es toda su latitud, y la de un cilindro, la del segundo leída
     sobre el eje del primero (su propuesta): 28 de 28 exactas. Su lectura de esa versión: 77 de 1.218 booleanas a
     mejor, ninguna a peor ni fuera; vio, de dibujo y anterior, que un trozo cortado de un cilindro
     de 1e4 de largo guarda el dominio del primitivo y su malla no sale (−87 %), ahora en los dos
     órdenes de una unión. Y un LOFT a un punto taladrado, a 1e4 y 1e5, 6 erróneas
     de un defecto anterior: el LOFT a un punto ya sale mal ahí sin el cambio (hallazgo suyo, sin
     reproducir aquí con otra colocación, donde se rehúsa). Las columnas de `faceSamples` del polo a
     sí mismo, que no suman nada, se saltan.
     **Después, el mismo día**, del orden que puso el dueño. El punto 1, el LOFT a un punto con una
     caja por su eje a 1e4 y 1e5 (15,9 y 2,44e4 fuera, reproducido con la colocación de la segunda
     lectura): no era la geometría, que vuelta al origen medía 128,2817000221 (245π/6, exacto),
     sino la medida. Leído desde la muestra anterior, el ápice quedaba 3,7e-10 fuera de su polo en
     `v` (la búsqueda se para en su redondeo), sin pinzamiento allí: el lazo no recorría el polo y
     se unía al otro meridiano media vuelta más allá. Ahora el extremo que es el propio vértice de
     su arista y cae en el punto del polo a 64 ulps de las coordenadas está en el polo
     (`mapStretch`). Su primera lectura vio que con la holgura de antes, 1e-9 del tamaño, un
     vértice o un corte a 1e-7–1e-4 del polo pasaba por él: 67 rehusadas a erróneas (hasta 2,6e16),
     falta de memoria; y la segunda, que la red que lo frenaba (todo vértice en un polo sobre cada
     cara a 64 ulps, y la apertura medida) rehusaba 490 exactas: la booleana funde en el polo a su
     tolerancia lo que pasa a menos. Ahora la red mira solo donde la regla actuó (`snapped`: un
     extremo puesto en el polo por su punto y no por el pinzamiento) y rehúsa un vértice allí que
     otra cara no pasa a 64 ulps (`grazedPole`: la lámina más fina que la tolerancia), sin medir la
     apertura. Su tercera lectura (19 familias de polos: LOFT a un punto, esferas, vueltas de
     líneas, arcos y splines que acaban en el eje, conos, manzanas, limones; 26 a 40 compañeros
     a 0–5e-5 del polo; siete colocaciones, seis booleanas; 17.216 y 2.376 de umbral): de
     rehusadas a exactas 89, de erróneas a exactas 34 (32 groseras), de groseras a rehusadas 30,
     ninguna a errónea, ni faltas de memoria ni desbordamientos nuevos, el tiempo igual. **Sin
     arreglar**: 12 exactas a rehusadas, dos splines giradas una vuelta lejos del origen (CV
     0,8 2,7.5 4.5,5 5,2 5,0 con una barra coaxial r 1,5 a 1e5; CV 0,8 2,8 4,6 5,3 5,0 con una bola
     r 1,5 en su polo a 1e4): leído el polo, la cara se parte allí en una pieza que es solo la
     costura subiendo y bajando, de área 0, y `placeOf` no le halla punto; por qué la parte así
     `gathered`, sin examinar.
     El punto 2, el trozo de un cilindro de 1e4 que guarda el dominio del primitivo: la regla es
     entera (la `v` lineal de un cilindro, un cono o una extrusión no tiene extremo dentro de la
     cara, salvo el ápice de un cono que sus lazos rodean), y recortado el dominio a lo que alcanzan
     sus aristas la malla y Hidden salen como los de la misma pieza hecha corta (antes un 23–30 %,
     un 0,03 % la punta de un cono) y 1.577 booleanas largas de erróneas a exactas; pero sus dos
     lecturas hallaron lo que lee el dominio: `planeQuadric` centra su marco en el origen o el
     ápice proyectado y ajusta la cuadrática a `size`, la caja, y con la caja estrecha y el origen a
     5e4 el encuentro salía 6e-3 fuera (un segundo corte oblicuo rehusado o +67 %); centrado en la
     caja sale a 1e-15, pero sus ramas degeneradas (`det`, `|dw| ≤ tol`, las rectas paralelas)
     dependen del marco: un plano casi a lo largo de una generatriz, según la colocación, nada, una
     recta o dos, 12 exactas a rehusadas, y un empalme cuyo volumen después no acababa (memoria).
     Quedaban además Hidden de un taladro cruzado a ×1000 (0,047 fuera) y un cono elíptico cortado a
     ×0,01 (5e-9). **No entra**: lo que falta antes es que las ramas degeneradas de `conicCurves`
     no dependan del marco. Entra de ello, con su lectura propia, `movedRings`: el extremo del
     dominio que mueve una cara desplazada es el que su anillo acota (el lado de las otras aristas
     de la cara), no el más cercano; ya fallaba sin el recorte (el pie de un trozo cortado sobre
     13 bajado a 12 dejaba la cara fuera de su dominio: sin isolíneas ni siluetas): 14 erróneas a
     exactas, 1.232 dominios y 1.110 isolíneas arreglados, nada a peor, 6.906 de 8.278 idénticos al
     bit.
     El punto 3: el ápice cerca del polo. La esfera girada solo se probaba con el ápice en el polo
     a la tolerancia; de 1e-6 a 1e-3 se rehusaba igual. Ahora también con el ápice a una décima
     del radio del polo (`POLE_NEAR`): su segunda lectura, 5.685 booleanas de rehusadas a exactas,
     ninguna a peor (cero exactas a otra cosa, cero rehusadas a erróneas en el barrido y en 15.480
     de fuzz), los reintentos fallidos un 15 % del tiempo de su negativa; la primera versión
     (un polo en la caja del encuentro) sacó una errónea, 2,5e-9 a ×0,01 en un cono tangente cerca
     del polo con el ápice lejos, y reintentos inútiles lejos de los polos. La caja girada
     89,99999° sobre la arista común: se rehúsa también contra una sola caja, de 89,99° a
     89,99999° y a 1e-5° de cubrirla: las caras lejanas quedan a menos de la tolerancia sobre una
     lámina de 10θ² de grueso, todo punto de ella en los dos bordes; tomada como apoyada en la
     cara, el montaje cierra pero sale 5e-6 a 7,6e-6 fuera a 0,01°: **medido y descartado**.
     **El 16/12/2026 por la noche**, del orden que puso el dueño. El punto 1, el retroceso de
     `042d264e`: las 12 booleanas de dos vueltas enteras de splines que acaban en el eje, lejos
     del origen, rehusadas en `placeOf`. Leído el polo, `walked` empieza un lazo por la costura y
     lo cierra al volver por ella, apartado del círculo que corta el casquete: un lazo que recorre
     cada pieza una vez en cada sentido, una rendija, de área 5,8e-24, que con el polo leído
     exacto salió positiva y `gathered` tomó por contorno de una pieza sin punto interior. Una
     rendija no acota nada: nunca es contorno (`slit`). Las 12, exactas otra vez (≤ 2,1e-10). Su
     segunda lectura (28 familias de polos con 9 nuevas, siete colocaciones, seis booleanas,
     unas 35.000; dos loterías de giros al azar a 0 a 1e5): 554 y 846 de rehusadas a exactas,
     ninguna a peor, solo en caras de revolución de splines. Vio, anterior: la misma decisión
     por el signo en `faceRegion`, donde una vuelta entera de un perfil con los dos extremos en
     el eje (su único lazo, la costura de polo a polo) mide 0 según el giro (15 a 21 de 39
     colocaciones, también en el origen girado). La misma regla allí (sin rendijas en el área
     que decide `top`): sus medidas, 108 de mal a bien y ninguna a peor; pero sus booleanas, de
     un sólido que antes medía 0, llegan a defectos del núcleo que ya estaban: 72 de rehusadas
     a erróneas (66 cajas casi en el eje a 1e4 y 1e5, 6e-10 a 2,5e-5, como revSplA y B en
     main; 6 groseras, una barra a 1e-7 del eje por los dos polos a 1e5, una resta de volumen
     negativo) y 21 exactas a rehusadas (una tapa de 1e-4 lejos, como revSplA y B en main).
     **No entra**: medida, con su parche en `research/proposals/7d-13-slit-faceRegion.patch`.
     Su segunda lectura del 17/12/2026, sobre lo de ese día (19 perfiles de vuelta entera con
     los dos extremos en el eje y sus controles, siete colocaciones y 700 al azar; 1.089
     booleanas y cortes): sola, la medida pasa de errónea a exacta en 394 filas y ninguna a
     peor (la malla de 0 a su área, las isolíneas y Hidden de nada a algo); en booleanas, 116
     de rehusadas y 74 de erróneas a exactas, 11 de exactas a rehusadas (el casquete de 1e-4
     junto a un polo que main no cortaba y cabía en la tolerancia) y **15 de rehusadas a
     erróneas**, cada una un defecto anterior que main ya da donde lee bien el sólido: (A) una
     barra con el eje a 1e-6 del eje de la revolución, en el origen: los dos sólidos se dan
     por separados, la unión 540,75 donde 460,06 (en main, con el perfil 0,-4 6,-3 2,1 4,5 0,7
     y la barra a 1e-6: 482,27 donde 409,96); (B) un plano por el polo de arriba a 1e4 (en
     main, 3,5 a 4,7 donde 8,11 en tres giros, y 126,307 donde 127,626 en el origen a 80°);
     (C) la cara de una caja a 1e-3 y 1e-6 del eje a 1e5 (−6,6e-7 y 5e-5; en main ±9e-7); (D)
     una bola a 1e-9 del polo a ×0,01, 5,3e-10, en el filo. Además, anteriores e iguales con y
     sin la regla: un perfil con los extremos a 1e-8–1e-6 del eje mide 0 (201 de 201), un
     elipsoide hecho por REGION mide −5e-14 (su cara sin lazos) y un perfil con un vértice
     doble junto al polo no acaba a 1e4. Sigue sin entrar: antes, A, B y C.
     Del punto 2, lo que quedaba sin causa del recorte: Hidden de un taladro cruzado a ×1000
     (0,047 fuera). Un rayo desde la arista, casi tangente a una de sus caras, la cortaba de nuevo
     a la raíz del desvío del propio punto (su ajuste, 2e-8; el redondeo lejos) por la curvatura,
     más allá de `gap`, que crece con el tamaño de la escena: con el dominio sin recortar la
     escena era mayor y no se veía, pero ya a ×1 el borde de un taladro en un cilindro elíptico
     se ocultaba 0,035 antes de pasar tras su silueta (rayos marchados por las ecuaciones del
     sólido). Ahora una arista roza sus dos caras como ya lo hacía una silueta, sin
     `GRAZE_DEPTH` (perdía ocultaciones reales a 0,06): la cuerda que no se hunde más que el
     desvío del propio punto, leído solo en las caras de nivel en forma cerrada (`CLOSED_LEVEL`).
     Tres lecturas: la primera (37 sólidos, siete colocaciones, seis vistas, contra una verdad
     implícita propia) 281 a mejor y ninguna a peor, pero una media luna de 0,05 extruida 1000
     dejaba ver aristas tras su pared: `surfaceLevel` de una extrusión, por búsqueda del pie, lee
     0,074 fuera en su propia arista; la segunda, con ese desvío acotado a 10 `gap`, 38 de 234
     perfiles finos a peor; la tercera, solo en planos, cilindros, conos, esferas y toros: 281 a
     mejor, 0 a peor, los 234 perfiles finos como en main, sin coste. Queda: las aristas sobre
     extrusiones, revoluciones, barridos y NURBS como en main (el mismo taladro hecho por LOFT,
     0,010 a 0,069 según la colocación), el gemelo de abajo del mismo borde (su vértice cae a
     0,0185 de la transición y el medio tramo junto a él no se muestrea, `runsWhere`) y una
     vista rasante a ×0,01 (el mínimo de `gap`).
     El punto 2, las ramas degeneradas de `conicCurves` que dependían del marco. Las 12 exactas
     que el marco en la caja rehusaba eran una sola decisión: `|dw| ≤ tol` daba dos rectas a lo
     largo del eje para un plano a 1e-6 rad de él, 3,3e-6 fuera del cilindro en los extremos de
     la pieza; desde el pie del cilindro su `dw` pasaba la tolerancia y salía la parábola,
     exacta. Probado y leído tres veces: (1) rectas solo si la deriva de la parábola cabe (su
     lectura: 2.342 rehusadas a exactas, pero 64 exactas a rehusadas y 204 rehusadas a fuera:
     cerca de la tangencia esa deriva es grande y las rectas yacen a 2e-8, y la parábola, con
     sus puntos a 1e11, no se corta); (2) rectas solo si están en la superficie en toda la
     caja, y el marco del cilindro en el punto de su eje más cercano a la caja (9.209 a
     exactas; 92 exactas a rehusadas, 125 a fuera y 615 rehusadas a fuera, y parábolas de `dw`
     nulo); (3) **sin ajuste para el cilindro** (`planeCylinder`): su elipse en forma cerrada
     por sus propios parámetros (semidiámetros conjugados `r X − r (nX / n·a) a` y `k r Y − k r
     (nY / n·a) a`), entera salvo que sea más de mil veces la caja, entonces sus arcos en la
     caja como cuadráticas racionales de puntos tomados allí, y cuerdas solo donde se apartan
     menos que el redondeo de las coordenadas. Su lectura: las curvas siempre sobre las dos
     superficies (en main 5.555 fuera, hasta 0,76), las rectas tangentes halladas en las siete
     colocaciones (en main 16 de 26 a 1e4), 15.984 rehusadas y 1.633 erróneas a exactas, los
     conos idénticos al bit, Steinmetz exacto; y 141 exactas a rehusadas (una astilla de 1e-9
     de hondo, su cuerda 2,8e-6 leída como dos rectas; ahora el toque se decide por la
     profundidad a los dos lados, y exactas), un `TypeError` (dos barras a 5e-9 rad, el cruce
     de sus ejes NaN; ahora rehusadas, como en main), 336 secciones de rehusadas a fuera, casi
     todas a 1e4 y 1e5 (mediana 4,5e-9: el área de una región se integra con sus coordenadas
     del mundo, `facesArea`, que allí cancelan), 44 de una barra de radio 1e-3 por la tapa de
     una caja cuyo volumen por momentos es exacto y por flujo 8e-5 fuera, y un empalme de 0,3
     sobre la elipse de un corte a 1,2 rad, que en main medía 280,7513 o 280,7452 según dónde
     estuviera el origen del cilindro y con la elipse exacta −2,4e7 en las dos (el defecto de
     FILLETEDGE anotado en la cobertura, la bola sobre el corte oblicuo de un tronco). **No
     entra todavía**: su parche, con esas dos correcciones, en
     `research/proposals/7d-13-point2-plane-cylinder.patch`; lo que falta antes, esa barra, el
     área de una región lejos del origen y el empalme. El marco de un cono no puede ir a su
     ápice si la caja queda lejos (un cono de 5e4 cortado junto a su pie: 1,7e-2 fuera), y en
     la caja vuelven sus ramas: el marco híbrido (el ápice si está a menos de un tamaño de caja)
     deja sus secciones idénticas al bit, en `research/proposals/7d-13-point2-frame.patch` con el
     recorte. Del recorte quedan además el cono elíptico a ×0,01 (5e-9 fuera: su medida depende
     de dónde empieza `v`, −8e-9 a +5e-9 según el margen, exacta desde el ápice; sin causa
     hallada), dos PRESSPULL de exactos a rehusados (`surfacesMeet` «unsupported» entre el lado
     del prisma y el cono, con la caja del dominio recortado) y el empalme del tronco de 1e5, que
     ya en main mide 207,461, 207,515 o −3e31 según la colocación.
     **El 17/12/2026, el plano por un cilindro entra**, con lo que faltaba antes y lo que hallaron
     sus cuatro lecturas. (1) La barra de radio 1e-3 por la tapa y el lado de una caja: el
     vértice del corte queda 1,6e-10 fuera de su elipse, el lazo de la tapa abierto por eso, y
     su área por Green desde el punto de medida del sólido, a 7 de distancia, salía mal por el
     hueco por esa distancia (8e-5 del volumen). Una cara plana se mide ahora desde su propio
     primer vértice (`planeFacePoint`), área y momentos, y un lazo plano desde su propio
     inicio (`loopArea`): las secciones a 1e4 y 1e5 perdían su área en términos de 1e10 (4e-7
     de 113). (2) El empalme de 0,3 sobre el corte a 1,2 rad, y el del tronco: la bola se
     colocaba en el plano normal a la arista, y donde su centro pasa del centro de curvatura
     de la arista (1,63 de una punta que gira en 1,09) ese plano contiene tres bolas y la que
     se tomaba corría hacia atrás por su curva 0,8 rad: la red se ajustaba a secciones
     desordenadas. Ahora se detecta (`folds`) y la bola se coloca con el plano de su propio
     arco sobre el punto de la arista (`ballOver`): 280,7317316 con el cilindro en cualquier
     origen, 207,5148965 el tronco. Referencia sin ajuste: la cuña que deja la bola integrada
     en los planos normales a la curva de su centro (280,73173185001514, y AcBr de la sonda
     nueva filletedge/f21, 280,7317318500151). (3) Lejos del origen el empalme medía 1e106: la
     curva de contacto, fila exacta de su NURBS, dejaba de leerse como fila (su `v`, buscada
     desde sus puntos, se mueve 3,7e-9 a 1e4 y 6e-7 junto a un giro cerrado) y se medía como
     encuentro de dos superficies tangentes. Ahora se lee en el propio parámetro de la arista,
     sin buscar (`boundaryRow`), también recorrida al revés: un sólido empalmado y reflejado
     (MIRROR) medía 7,7e51 en el origen, ya en main. (4) El toque: AutoCAD no corta un cilindro
     con un plano hasta 1e-6 dentro de su lado, en el origen y a 1e5 (`Slicing plane does not
     intersect the selected solid.`; a 1,05e-6 corta; en 1,0e-6 justo SECTION deja región y
     SLICE no corta; slice/s14–s26), así que el toque se decide a 1e-6 fijo, no a la
     tolerancia que crece con las coordenadas, y por cuánto pasa del plano el borde de la
     propia cara (`faceBeyond`), no su caja, acolchada un 3 %: un plano inclinado que roza una
     barra corta, o una cara cortada en oblicuo, quedaban rehusados. Más hondo y hasta lo que la
     booleana separa (5e-5 en el origen) se rehúsa, nunca sale entero. El test del bisel de
     f16 queda a 5e-10·V con su medida: apretando el ajuste 5, 25 y 125 veces el bisel va a
     924,79734528656, la cifra de AcBr a 4e-10, y lo que se mueve 1,8e-7 es nuestro ajuste
     (de los 2e-6 que su área de 8 permite). Sus lecturas (dos lectores, cuatro pasadas cada
     uno; 112.646 booleanas, cortes, secciones y PRESSPULL de 22 sólidos en las siete
     colocaciones, y 1.092 empalmes con su espejo): en sólidos, 18.387 de rehusadas y 3.520 de
     erróneas a exactas, ninguna de exacta a errónea; 20 de exactas a rehusadas (13 PRESSPULL
     sueltos, 4 de una barra escalonada a 1e5 a 1,5705 rad, 3 de una barra de 200 a 3e-5 rad,
     en el borde de `ELLIPSE_SPAN`); en los empalmes, 79 de rehusados y 55 de erróneos a
     buenos y ninguno a peor. Queda, medido y sin tocar: 104 secciones de rehusadas a fuera
     por 5e-10 a 6,5e-9 a 1e4 y 1e5, que contra los números del sólido colocado (en
     doble-doble) son 6 exactas y las demás el corte de un plano movido 0,25 ulp de mediana y
     2,6 de máximo, el redondeo de sus coordenadas; un plano por el eje inclinado 1e-8 a 1e-7
     rad pasa a menos de 1e-6 de los vértices de las tapas y la booleana lo funde con ellos,
     cada mitad 0,707 de esa inclinación fuera, igual en main y de rehusada a fuera en 7
     colocaciones donde main rehusaba (AutoCAD funde así: una caja de 10 cortada a 3e-7 de dos
     aristas da 500,000015 donde el corte exacto es 500,00003, slice/s27, s28; a 1e-7 rad
     justo, en el filo, la sección se rehúsa donde main la daba); barras de 1e-3 con una
     elipse entera mil veces su caja (`ELLIPSE_SPAN`, hasta 8,7e-8; en main 1,6e-7); un
     PRESSPULL de una barra corta a ×0,01 que pasa de 0,3 a 8 s; los empalmes son un ajuste
     (un cuarto de la tolerancia por su área, 2e-7 de 280 en el origen) y el cilindro elíptico
     sigue sin empalme (112 de 112 rehusados, como en main).
     **Del recorte del dominio, ese día y sobre lo anterior: no entra todavía.** El marco
     híbrido del cono no basta: con las cajas recortadas, 13 secciones de un tronco por planos
     a 1e-6 y 1e-5 rad de una generatriz pasan de exactas a erróneas (1e-9 a 7e-8, giradas,
     reflejadas y a 1e4): las ramas degeneradas de la cónica ajustada siguen al marco, como
     en el cilindro. La cura, escrita y leída dos veces (su parche, con el recorte, en
     `research/proposals/7d-13-point2-cone-domain.patch`): el plano por un cono por sus propios
     parámetros (`planeCone`), desde el punto del eje más cercano a la caja, donde el radio
     del cono es r₀: la generatriz en θ corta el plano a la altura
     `−(ℓ + r₀ R cos(θ − ψ)) / (n·a + k R cos(θ − ψ))`, el corte del cilindro cuando la
     pendiente va a cero; el toque, como el del cilindro (el borde de la propia cara a no más
     de 1e-6 del plano); una elipse entera por su centro y dos semidiámetros conjugados; una
     rama de hipérbola que gira dentro de la caja, por los suyos (`cosh`, `sinh`), y por sus
     asíntotas donde dista de ellas menos que la tolerancia (A·B/√(A²+B²)); lo demás, tramos
     racionales desde los propios puntos y tangentes del corte, y su cuerda donde el tramo es
     recto al redondeo. Lo que da: curvas a 9e-15 de las dos superficies (la cónica ajustada,
     982 de 114.048 llamadas fuera de tolerancia, hasta 1,0), 7.534 booleanas, cortes y
     secciones de conos de rehusadas a exactas y 3.143 de erróneas a exactas, cuatro veces
     más rápido; con el recorte, la malla, las isolíneas y Hidden de un trozo de un sólido de
     1e4 como los del mismo trozo hecho corto (la malla de un trozo de barra, −77 % en main),
     y el arco redondeado 1,8 de f19, que la booleana rehusaba, con la cifra de AcBr
     (159,82262015). **Lo que falta, de su segunda lectura** (51.822 pares de 12 conos): (1)
     la cara de un cono elíptico a ×0,01 se mide según dónde empieza su `v`, el resto que el
     recorte ya traía, ahora con su ley: la mitad delantera de un cono 0,03 × 0,015 × 0,2
     cortado a 1,5705 rad del eje, con la rama de hipérbola girando a 4,97 del ápice, sale
     a·(v*² − v₀²) fuera, v₀ el inicio del dominio y v* la altura del giro (1,4e-5 del volumen
     con el dominio recortado a 2,65; exacta desde el ápice, donde el polo parte las piezas de
     la regla; exacta a ×1 y ×0,1 desde cualquier v₀): lo que se pierde es un du en el giro,
     sin causa hallada (16 de exactas a erróneas); (2) un plano por el eje a 1e-6 rad pasa a
     1e-7 del ápice y se toma por él, las dos mitades iguales, 2,1e-5 fuera a ×0,01 y a 1e5
     (26 de rehusadas a erróneas: la misma fusión a la tolerancia que la del vértice, que a
     esa escala pesa); (3) un cono de 5e4 de largo cortado junto a su pie, 58 de rehusadas a
     fuera por hasta 1,2e-7, y troncos casi cilíndricos, 48 por hasta 4,6e-9, sin mirar; (4)
     de exactas a rehusadas, 1.462: 1.066 son planos que solo quitan una punta de 2e-6 a 1e-3
     del ápice, que main dejaba entera (su volumen dentro del listón, la punta sin cortar) y
     la booleana no sabe cortar; 277 casi tangentes a ×1000; 56 de un cono de radio 1e-3
     junto a su ápice; (5) el recorte cambia cajas, y con ellas qué rehúsa la booleana: el
     arco de f19 con otros radios, 6 de rehusados a exactos y 4 de exactos a rehusados; el
     borde de un agujero en una bola desde ×200 pedía 2.069 puntos de ajuste con el tope en
     2.048 (subido a 4.096 en el parche); PRESSPULL de barras de 1e-3, 29 de exactos a
     rehusados. El cono elíptico a ×0,01 de la lista anterior es (1), y las isolíneas más
     lentas, las de PRESSPULL a 1e4 y 1e5, que ya tardan 3 a 13 s sin el recorte.
   - **7e — empalmes y chaflanes sobre caras cualesquiera**: la bola que rueda (una superficie de
     barrido de 7b a lo largo de la curva de contacto), FILLETEDGE y CHAMFEREDGE junto a caras
     curvas y generales, los dos radios que se encuentran (f01) y la cara estrecha (f05).
     **En parte** (12/12/2026), contrastado con la consola (filletedge/f08–f11, chamferedge/
     c08–c11): una arista recta entre planos y cilindros a lo largo de ella, un cilindro o un
     plano; un círculo entre caras que giran sobre su eje (plano, cilindro, cono, esfera, toro), un
     toro o un cono; cualquier otra arista cerrada, la NurbSurface que deja la bola (o reglada, el
     chaflán), con la costura de ACIS (`cad/geometry/rollingBall.ts`); la distancia de un chaflán
     junto a una cara curva es la cuerda desde la arista. La bola no es la superficie de barrido
     de la 7b, como decía este plan: Green integra columnas a lo largo de `v`, que en un barrido es
     el raíl entero, desde cada punto de las curvas de contacto, y MASSPROP de f08 se quedó sin
     memoria; como NURBS con `v` a través, cada columna es un tramo (1,4 s f08; 0,4 s los demás).
     El mismo día, f01 y f05: un empalme o un chaflán recto que acaba sobre una cara curva acaba
     donde la corta (la curva de los dos cilindros de f01, 989.52340635 como la integral de su
     sección; AutoCAD 989.5235, su ajuste), y un empalme más ancho que una cara plana junto a una
     arista recta convexa pasa sobre su arista lejana (f05: 187.6814, exacto).
     **El 13/12/2026**, contrastado con la consola (filletedge/f12–f16, chamferedge/c12–c14), las
     tres piezas que quedaban: el extremo de un empalme o un chaflán de un círculo sobre una cara
     que no pasa por su eje (una muesca, una ranura, un corte plano: la sección girada sobre el eje
     hasta la cara, la NurbCurve de ACIS); la bola sobre una cara estrecha junto a un círculo (un
     toro por el otro canto) y en un rincón (la bola por fuera, por el canto superior del escalón o
     del saliente), que antes daban cifras erróneas sin aviso; y la arista abierta sin forma
     cerrada (la barra inclinada sobre una caja, apoyada o hundida), la red rodada más allá de sus
     extremos y cortada donde cruza las caras de enfrente, que en una arista cóncava crecen sobre
     su extremo. Con ello, la duda de MASSPROP: el volcado trae, junto al de MASSPROP, el volumen
     de `Brep.GetVolume()` de AcBr, y ese es el nuestro a 5e-8 en todos (f01, f08, c10, f12–f16,
     c12–c14); MASSPROP da la medida de ACIS, que se aparta hasta 1e-2 (f12), anotado como
     desviación. Lo que falta, en la entrada de FILLETEDGE de `modify.md`: la bola sobre una cara
     estrecha junto a un arco (no un círculo entero) o cuyo canto lejano no corre junto a la
     arista, la esquina de tres chaflanes y la cara base de ACIS en una arista suelta junto a una
     curva.
     **La esquina de tres chaflanes, hecha** (14/12/2026, chamferedge/c15–c20): una sola ejecución
     no puede tomar las tres aristas (c15: `Edges must belong to one face.`); la tercera se
     achaflana en otra, y su plano acaba cortado por los dos chaflanes de la esquina, los tres
     planos encontrándose en un punto de la arista entre ellos, exacto contra Brep.GetVolume y
     GetSurfaceArea en las cinco sondas (iguales, desiguales en cada orden, 3 × 0,5 sobre dos de 1,
     1 sobre dos de 2), en el extremo de esa arista (c23) y en el ápice de una pirámide (c21, c22);
     un tercer chaflán tan ancho que los encuentra más allá (c24), que ACIS hace con otra
     topología, rehusado y anotado. Quedan de la 7e la bola sobre una cara estrecha junto a un arco o cuyo
     canto lejano no corre junto a la arista, y la cara base de una arista suelta junto a una curva.
     **Lo que quedaba, hecho** (15/12/2026, filletedge/f17–f20, chamferedge/c25–c29, contra
     Brep.GetVolume y el área de cada cara del MPDUMP): junto a un arco, la bola es el toro del
     círculo entero (f13) cortado por las caras de los extremos del arco (el medio disco, la mitad
     exacta del disco; un cuarto y tres cuartos en proporción; de 2,1 a 4 sobre 2; una cuerda fuera
     del eje, sus extremos la NurbCurve3d de f12; el pie de un saliente, por fuera); el canto
     lejano tiene que girar lo mismo que la arista. Donde el canto lejano no corre junto a la
     arista (una placa de fondo inclinado o abovedado, f19, f20), ACIS deja el empalme normal si la
     bola cabe en alguno de los extremos (en los dos sentidos, 168.0506610), y si no, el de f05 por
     el canto lejano de los extremos (154.6258978), cortado por las caras de más allá donde se le
     meten: aquí se resta al sólido la esquina que quita, entre los planos de los extremos. Queda
     rehusado el canto lejano oblicuo en los dos extremos, por el que ACIS hace rodar la bola (una
     NurbSurface tangente a la otra cara y que pasa por la recta), y el arco de f19 con 1,8, cuya
     línea de tangencia sale de la cara al cilindro de debajo, que la booleana rehúsa. La cara base
     de CHAMFEREDGE es historia, no geometría: ni la vista (c25, el mismo cuello visto del otro
     lado), ni el sentido de la arista, ni la convexidad, ni el tipo de las caras; en una arista
     hecha por una unión, una resta o un corte, la del primer sólido o la del cortado (c26–c28: el
     cuello, el hombro, la T, la cresta y el escalón en los dos órdenes, el labio, el corte
     oblicuo), y en la de una primitiva, la suya (c06, c29). `brepBoolean` pone ahora delante las
     caras del segundo sólido, sin tocar aristas ni vértices (renumerarlos movía 6e-7 los empalmes
     ajustados de f16 y c13), y la regla de siempre, la cara posterior, da la de ACIS. Lo que no
     está medido: las aristas de una extrusión, una revolución o un empalme anterior.

## 5. Riesgos

- **Booleanas robustas**: caras coincidentes, aristas tangentes, casi-contactos. Se contienen con la
  tolerancia única, predicados geométricos cuidados y tests de propiedades (Euler, sólido estanco,
  vol(A∪B) = vol(A) + vol(B) − vol(A∩B)).
- **Intersección superficie-superficie general** (fase 7): el problema más duro de un núcleo así. Por
  eso va al final, con todo lo anterior ya en pie.
- **Empalmes de aristas** sobre superficies cualesquiera: solo los analíticos en la fase 6.
- **Tamaño**: es comparable a todo el motor construido hasta hoy. Meses, no semanas.

## 6. Fuera, por ahora

Leer y escribir el SAT de ACIS en DXF / DWG (sólidos de otros ficheros), el modelado de mallas
(MESH, SMOOTH), las superficies como objetos propios (PLANESURF, NETWORK), la perspectiva y los
estilos Realistic y materiales: texturas, brillo especular y sombreado suave piden un presentador
WebGL, no el canvas. Los demás estilos visuales (Wireframe, Shaded, Shaded with edges…) y el menú
de estilo de los controles de la ventana gráfica los quiere el dueño (8/11/2026): una entrega
propia tras la fase 6, anotada en `docs/coverage/roadmap.md`.
