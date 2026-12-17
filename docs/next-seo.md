# Visibilidad y tráfico orgánico — plan maestro

> **Estado:** la cola de visibilidad está agotada desde el 24/11/2026; de este brief sigue vivo lo
> que queda de §7. Después vinieron la interfaz de AutoCAD (`docs/next-autocad-ui.md`, sus fases 1 a
> 6 hechas y publicadas el 27/11) y la revisión 32 del roadmap (27/11). Lo hecho hasta
> agotarla: auditoría, plan y sesiones 01 y 02 hechos y publicados (5/11/2026), la 03 (la serie
> de comandos, completa) publicada el 6/11 y el 7/11, la 04 (la landing) publicada el 6/11, la 05
> (lanzamiento) preparada el 6/11, que publica el dueño según el calendario de L5, y la 06 (12
> ejercicios y 3 guías en los cuatro idiomas) y la 07 (DXF: su brief, `docs/next-dxf.md`, y abrir
> un DXF con OPEN y DXFIN) y la 05b (un sitio para reportar problemas, la condición del
> lanzamiento suave del 12/11) hechas y publicadas el 7/11, y la 07b (la página «abrir DXF
> online») hecha y publicada el 8/11, y la 08 (el francés, `live` en `/fr`) hecha y publicada el
> 9/11, y la 09 (el italiano, `live` en `/it`), guardar como DXF (la fase 2 de `docs/next-dxf.md`)
> y la 07c (la página «editar DXF online») hechas y publicadas el 12/11, como POINT, DIVIDE y
> MEASURE (la fase 4 de `docs/next-dxf.md`, con sus páginas de comando) y SOLID, y LEADER (con
> su página de comando) el 13/11, y el alemán (`live` en `/de`, L8), los tipos de línea del
> dibujo (el punto 4 de la fase 4 del DXF, la tabla LTYPE) y el ruso (`live` en `/ru`, L8)
> hechos y publicados el 13/11, y una cuña el 15/11, por encargo del dueño: el brief de un MCP
> (`docs/next-mcp.md`), con su prototipo y su banco, sin publicar nada y sin mover el calendario
> de L5, y el polaco (`live` en `/pl`, L8) hecho y publicado el 17/11, y el checo (`live` en
> `/cs`, L8) hecho y publicado el 17/11, y el húngaro (`live` en `/hu`, L8) hecho el 19/11, y el
> japonés (`live` en `/ja`, L8, `global`) y el coreano (`live` en `/ko`, L8, `global`) hechos el
> 20/11, los tres publicados el 21/11 con el export estático (el push de las 09:20, hasta
> `0f86c6ad`; después el push estuvo congelado otra vez: `docs/next-vercel-usage.md` §4),
> y el chino simplificado (`live` en `/zh-cn`, L8, `global`) hecho y publicado el 22/11 (el push
> de las 09:30, hasta `43bb8b9b`), y el chino tradicional (`live` en `/zh-tw`, L8, `global`) hecho el
> 22/11 y publicado el 24/11 (el push de las 08:40, hasta `48ce4a75`);
> por decisión del dueño la
> visibilidad va antes que cualquier funcionalidad; siguiente, por orden del dueño (12/11/2026), una
> sesión cada vez, nunca en paralelo: lo que quede de la fase 4 del DXF (`docs/next-dxf.md`: las
> referencias externas, hechas el 16/11 y publicadas el 17/11; el patrón de cada sombreado, los
> degradados y 3DFACE, del punto 7, hechos y publicados el 17/11; WIPEOUT, IMAGE, la tabla y
> MULTILEADER, hechos el 19/11, y XLINE y RAY, con sus páginas, hechos el 20/11, publicados el
> 21/11 con el export estático; MINSERT, con su página, hecho el 21/11, y los colores índice y
> las sustituciones DSTYLE, del punto 7, hechos el 22/11, publicados el 22/11, y la malla de
> VBA_Tower (una malla poligonal, con 3DMESH), hecha el 22/11, que cierra el punto 7,
> y de la fase 5 el informe de lo que se pierde al guardar (AutoCAD no informa; los SCP con nombre,
> que perdíamos, se guardan), hecho el 22/11, y R12, con las `$DIM*` de su cabecera
> y el sólido de caras curvas, hecho el 23/11, y la caja de un sólido con una arista
> de normal −Z, hecha el 24/11 (todo eso, desde la malla, publicado el 24/11 a las 08:40), y las vistas preliminares, descartadas el 24/11:
> nadie las lee; queda ACIS, que espera a `docs/next-solids.md`) y otro idioma (los once de AutoCAD con
> criterio de L8 están hechos, el chino tradicional el último: ampliar el criterio es decisión del
> dueño), alternando, además de lo que queda de §7. Esa cola se agotó el 24/11/2026.
> Esperan detrás
> `docs/next-solids.md`, `docs/next-integrations.md`, `docs/next-mcp.md` y la revisión 32 del roadmap. Se borra cuando §6
> se cumpla a seis meses y cada línea esté hecha o descartada.

## 1. Objetivo

Que mellowcad.com tenga visibilidad y tráfico orgánico: aparecer en las búsquedas de quien quiere
dibujar en CAD en el navegador, practicar AutoCAD o consultar un comando, y alcanzar y superar a
KulmanLab, el competidor más parecido, en Google y Bing.

**Prioridad (decisión del dueño, 5/11/2026):** no tiene sentido seguir añadiendo comandos si nadie
encuentra el producto. Las funcionalidades en curso esperan detrás de este trabajo. Nada de lo
existente es sagrado (la landing, su concepto, las reglas del sitio); lo fijo son las invariantes
del motor, la fidelidad a AutoCAD de `AGENTS.md` y la honestidad de lo que se afirma
(`.claude/rules/i18n.md`, «Claims and copy»).

## 2. Diagnóstico

### 2.1 Los datos (5/11/2026)

Extraídos con Playwright de la sesión del dueño, en solo lectura; los ficheros están en
`~/seo-data/raw-2026-11-05/` y los informes de la auditoría en `~/seo-data/audit-2026-11-05/`
(fuera del repo).

| Qué | Google (Search Console) | Bing (Webmaster Tools) |
| --- | --- | --- |
| Rendimiento, desde el principio | 8 clics, 82 impresiones, CTR 9,8 %, posición media 41,3 (30/9–3/11) | 0 clics, 14 impresiones (4/10–3/11) |
| Páginas con clics | `/ar` 5 (posición 5,9: Egipto, Yemen, Arabia Saudí), `/es` 2, `/` 1 | — (`/es` 10 impresiones, posición 6,3) |
| Consultas visibles | «cad gratis online» 10 imp., pos. 57,6; «2d cad online» 10, pos. 75,7; «autocad online gratis» 1, pos. 96 | «editor cad 2d online gratis» pos. 3; «cad en línea gratis» pos. 6; «cad en linea sin descargar» pos. 5 |
| Indexación | 6 URLs indexadas en el informe del 23/10 (`/`, `/es`, `/ar` y sus `/privacy`); la inspección del 5/11 da también `/pt-br`, `/docs/commands` y `/es/docs/commands`, rastreadas por primera vez el 4/11, tras reenviar el sitemap el 3/11 (43 URLs) | 5 URLs indexadas; `/docs/commands` y `/pt-br`, «descubiertas pero no rastreadas» |
| `site:mellowcad.com` (5/11) | unos 37 resultados; la búsqueda de marca ya muestra `/ar/docs/engine/drawings`, una copia inglesa bajo `/ar` | unos 50 resultados |
| Enlaces externos | 0 | 0 |
| Core Web Vitals | sin datos de campo | — |
| Rastreo | 1.970 peticiones (30/9–3/11), 100 ms de respuesta media | IndexNow sin configurar |
| Copilot | — | 10 citas (22/10 y 3/11) |

Volumen (Bing, mundial, 5/8–2/11/2026; Google suele ser un orden de magnitud mayor):
«autocad online» 23,4K · «free cad software» 9,5K · «autocad gratis» 7,5K · «autocad free» 6,7K ·
«dwg viewer online» 6,5K · «online cad» 2,3K · «dxf viewer online» 1,6K · «autocad online
gratis» 1,5K · «autocad commands» 1,3K · «kulmanlab» 992 · «autocad shortcuts» 792 · «autocad en
ligne» 746 · «visor dwg online» 670 · «free online cad» 640 · «comandos de autocad» 601 ·
«autocad exercises» 363 · «autocad practice» 192 (`bing-keyword-research-summary.csv`). Las
consultas por comando («autocad offset command») no llegan al umbral de Bing.

### 2.2 Las causas y su peso

| # | Causa | Peso | Evidencia | Línea |
| --- | --- | --- | --- | --- |
| 1 | **Autoridad, antigüedad y descubrimiento** | 40 % | 0 enlaces externos; dominio del 27/8/2026, ni una captura en la Wayback Machine; sin lanzamiento. KulmanLab tiene cinco meses más, Product Hunt (7 + 1 votos), foros, DEV y Medium (unos 12–15 dominios, casi todos suyos). En Google entran herramientas jóvenes con webs de 4 páginas (GeneralCAD, n.º 2 en Reino Unido para «2d cad online»): lo que falta no es volumen sino señales de fuera. En Bing, los dominios de 2026 ocupan 5,7 de cada 10 puestos genéricos (CADCraft, de 24 días, es n.º 3). | L5, L1 |
| 2 | **Intención de búsqueda y posicionamiento** | 20 % | El title, el H1 y los H2 no contienen lo que se busca: el H1 es «Type L. Press Enter. Draw.», con la categoría en una línea gris de 12 px; el title inglés no dice «free». KulmanLab es n.º 1 en Google España para «cad online gratis», «cad gratis online», «cad 2d online gratis» y «programa cad gratis online» con títulos y H1 exactos. Todo dice «2D», y Estado ponía los sólidos 3D bajo «Todavía no» (corregido en `4c6094db`). | L2, L4 |
| 3 | **Superficie indexable** | 15 % | 43 URLs, 60 de las 92 HTML del sitio son documentación para desarrolladores en inglés (con sus copias); los 140 comandos están en una sola página por idioma, unas 21 palabras cada uno, y en español sin el nombre inglés. Las dos familias que ninguna herramienta ocupa son nuestras: la referencia de comandos (Autodesk n.º 1–2, el resto webs pequeñas) y «practicar AutoCAD online» (cursos, un blogspot, YouTube). Las 2.442 páginas de comando de KulmanLab no posicionan en ninguna de las 7 consultas probadas: cuenta la calidad, no el número. | L3, L6 |
| 4 | **Producto** | 15 % | Sin DXF/DWG ni PDF. Las familias «dwg/dxf viewer», «abrir dxf online», «editor dxf online» son de herramientas (7,5 visores por top 10 de Google) y todos los parecidos (KulmanLab, CADCraft, Open CAD Studio, BenCAD, DXFDraw) ponen DXF en su H1. | L7 |
| 5 | **La landing como captación** | 5 % | 11,7 pantallas de escritorio y 19,3 de móvil; el H1 es un acertijo para quien no usa AutoCAD; ninguna prueba en la primera pantalla; el hero muestra un dibujo, no el producto; las respuestas que deciden (DWG, impresión) al 78–88 % del scroll. | L4 |
| 6 | **Técnica** | 5 % | Limpia: 43/43 URLs con 200 y canónica propia, hreflang recíproco, Lighthouse móvil 97–100, LCP 1,1–1,2 s. Fallos: 45 copias de la documentación inglesa bajo `/es`, `/ar` y `/pt-br` (33 % de los enlaces internos, 37 MB), `/docs/engine/api` de 9,1 MB (Google lee 2 MB), títulos de la documentación genéricos o repetidos, sin datos estructurados en la documentación, la landing sin un enlace a `/docs/commands`, sin IndexNow. | L1 |

### 2.3 Lo que se busca y quién lo tiene

De los estudios de palabras clave (`keywords-en.md`, `keywords-es-pt.md`, `languages.md`) y de
los 209 top 10 recogidos (`competitors.md`); MellowCAD no está en ninguno:

| Familia | Demanda | Quién la tiene | Para MellowCAD |
| --- | --- | --- | --- |
| **Un comando** («offset in autocad», «comando desfase autocad», «escala autocad», «hachura autocad») | La mayor: en EE. UU. block 4,4, text 4,3, scale 2,7, hatch 1,8 frente a «autocad online» 2,2 (Trends, «autocad» = 100); 1.700 consultas distintas en español, 1.500 en portugués, 3.226 en inglés | Autodesk Help n.º 1 (a menudo una versión vieja), después plantillas finas, PDFs, vídeos | **Ganable**: nadie junta las solicitudes de AutoCAD, sus opciones, una figura y probarlo (L3) |
| **La lista de comandos y los atajos** («comandos de autocad», «autocad commands», «atajos de autocad») | Bing, 3 meses: 1,3K, 601, 792 (shortcuts) | La guía de atajos de Autodesk n.º 1–2, una lista bilingüe, PDFs | Ganable del 3.º al 5.º puesto (L3) |
| **CAD online gratis** («cad online gratis», «cad online grátis», «free online cad», «2d cad online») | Brasil «cad online» 3,9; España 2,0; EE. UU. «free cad» 16,4, «online cad» 9,2 | Herramientas: KulmanLab n.º 1 en ES, MX, BR y EE. UU. («2d cad online»); 2–3 herramientas por top 10 | Ganable por la home con el texto justo y enlaces (L2, L4, L5) |
| **Practicar AutoCAD** («ejercicios autocad», «autocad practice drawings», «practicar autocad online») | Pequeña pero constante; mayor en la India; Bing «autocad exercises» 363 | PDFs, un blogspot, cursos, YouTube; ninguna herramienta | **Ganable y única** (L6) |
| **DXF y DWG** («dwg viewer online», «abrir dxf online», «dwg a pdf») | Grande: Bing «dwg viewer online» 6,5K; Trends «dwg a pdf» 2,2 ES, 4,9 BR | Visores y herramientas, también nuevas | Cerrada hasta que exista el DXF (L7) |
| **AutoCAD online / gratis** | La mayor en volumen (Bing «autocad online» 23,4K) | Autodesk (5 de cada 10 puestos), portales de descarga, YouTube | No: intención de marca o descarga |
| **Alternativas a AutoCAD, CAD gratis** | Media | Listados, Reddit, AlternativeTo (n.º 1–2 en Bing) | Solo entrando en los listados (L5) |
| **CAD 3D online** | Media | Tinkercad, Onshape, SketchUp, FreeCAD; ningún dominio joven en Google | Decir el 3D con exactitud, sin perseguir la consulta todavía |

Los **slugs**, en inglés (`/es/docs/commands/offset`): México, el resto de América Latina y Brasil
buscan el nombre inglés del comando, y España busca la palabra de uso diario («recortar»), que no es
ni RECORTA ni TRIM; las palabras locales van en el title y el H1. **Estacionalidad**: las búsquedas
de aprendizaje caen en verano y en diciembre y suben de enero a marzo: L3 y L6, indexadas antes de
mediados de enero.

Lo que **no** es causa: el rastreo (Google y Bing reciben lo mismo que un navegador), la velocidad,
el hreflang o las canónicas.

## 3. Hecho en la sesión de auditoría

- **`4c6094db`**: Estado dice lo que hace el 3D y que es parcial, y «Todavía no» lo que le falta,
  en los cuatro idiomas y en el `featureList` del JSON-LD. Las reglas que frenaban el sitio,
  reescritas: `.claude/rules/marketing.md` ya no limita el sitio a la landing, el 404, `/privacy`
  y la documentación ni pide datos de Search Console para una página que aún no existe;
  `.claude/rules/i18n.md` afirma el 3D parcial en vez de prohibirlo y deja localizar los slugs con
  datos de búsqueda; el README, al día (3D, cuatro idiomas, los tres paquetes en npm).
- **`7eede991`**: el plan, los prompts de cada sesión (`docs/plans/seo/`) y las pausas en los
  briefs. El brief de lanzamiento anterior (next-launch.md, en el historial de git) queda integrado
  en L5 y borrado: sus restricciones («una página nueva solo si Search Console muestra demanda»,
  «los ejercicios irán dentro del editor y no como páginas») decaen.
- **El commit siguiente**: el kit de lanzamiento (`docs/plans/seo/launch-kit.md`).

## 4. Líneas de trabajo

Por impacto y dependencias; la línea N es la sesión N. Cada sesión se abre con su prompt
(`docs/plans/seo/`) con el razonamiento al máximo, y se cierra con la skill `finish-feature`, un
commit por bloque y sin push.

### L1. Técnica y rastreo

Objetivo: cada URL indexable única, ligera y bien descrita, y lo nuevo descubierto en días.
IndexNow; las copias de la documentación inglesa fuera del rastreo; `/docs/engine/api` por debajo
de 1 MB; títulos y descripciones únicos; `BreadcrumbList` y `sameAs`; la landing enlazando la
referencia de comandos; `llms.txt` con los cuatro idiomas y el 3D; los fallos menores.
**Terminado:** ninguna URL del sitemap duplicada ni por encima de 1 MB, todas con título único;
la clave de IndexNow servida y el envío preparado para el dueño; JSON-LD válido en la landing y la
documentación; Lighthouse sin regresión.

### L2. Posicionamiento 2D → 2D y 3D, y metadatos

Objetivo: que cada idioma vivo diga lo que se busca y lo que el producto es: CAD online gratis,
con los comandos de AutoCAD de tu idioma, 2D y 3D (parcial), sin instalar ni registrarse. Títulos,
descripciones, el eyebrow del H1, el lead, la imagen OG, el manifest, el JSON-LD, `llms.txt`, el
README, npm y GitHub, con las palabras de §2.3. **Terminado:** las 21 ubicaciones de
`technical.md` §6.2 reescritas o conservadas con su motivo; title ≤ 60 caracteres y description
≤ 155 por idioma, con la consulta principal al principio; las traducciones revisadas;
`CONTENT_UPDATED`.

**Las consultas de la home por idioma** (sesión 02, con los datos de §2; los textos escritos con
ellas, en «Search texts» de `docs/i18n/<tag>.md`):

| Home | Principal | Secundarias | Title |
| --- | --- | --- | --- |
| `/` | free online cad | online cad, cad online free, 2d cad online, AutoCAD commands, no sign-up | «Free online CAD, 2D & 3D, with AutoCAD commands — MellowCAD» (59) |
| `/es` | cad online gratis | cad gratis online, cad 2d online gratis, programa cad gratis online, cad online, sin registro, comandos de AutoCAD en español | «CAD online gratis: 2D, 3D y comandos de AutoCAD — MellowCAD» (59) |
| `/pt-br` | cad online grátis | cad online, cad online gratuito, cad 2d online grátis, programa cad gratuito, sem cadastro, comandos do AutoCAD em português | «CAD online grátis: 2D, 3D e comandos do AutoCAD — MellowCAD» (59) |
| `/ar` | رسم هندسي اون لاين | اوتوكاد اون لاين، بديل اوتوكاد مجاني، برنامج رسم هندسي مجاني، رسم ثنائي الابعاد اون لاين، أوامر الأوتوكاد واختصاراتها | «رسم هندسي أون لاين مجانًا بأوامر أوتوكاد — MellowCAD» (52) |

La home no persigue «autocad online gratis» ni «autocad web» (consultas de marca: Autodesk), «cad 3d
online» (Tinkercad, Onshape: el 3D se dice, no se persigue) ni DXF y DWG (L7). Las demás familias
son de otras páginas: la lista de comandos y cada comando (L3: «comandos de autocad», «autocad
commands», «comandos do autocad em português e inglês», «اوامر الاوتوكاد واختصاراتها»), la
práctica (L6: «practicar autocad online», «autocad practice», «exercícios autocad») y la
alternativa a AutoCAD (L6: «alternativa a autocad gratis», «alternativa ao autocad gratuito»).

### L3. La referencia de comandos: una página por comando

Objetivo: la familia más ganable de §2.3. Una página por comando y por idioma, generada del
catálogo del motor y de `docs/coverage/` (nombre localizado y global, alias, solicitudes, opciones,
lo que falta, una figura del motor, «pruébalo»), y el índice como «lista de comandos de AutoCAD»;
F1 lleva a la página. **Terminado:** todas en los cuatro idiomas, en el sitemap con hreflang, sin
páginas finas, indexadas antes de mediados de enero. Los comandos que se buscan y no existen
quedan anotados para el roadmap (abajo).

**Entrada para el roadmap: comandos que se buscan y no existen** (sin página hasta que existan;
sugerencias de autocompletado con el nombre y «autocad», 5/11/2026, en inglés / español /
portugués, de `keywords-en-autocomplete.csv` y `keywords-es-pt-universe.csv`):

| Comando | en | es | pt | Nota |
| --- | --: | --: | --: | --- |
| LAYOUT (presentaciones) | 56 | 15 | 29 | con PLOT, la base de imprimir; hoy sin presentaciones |
| PLOT | 39 | 9 | 27 | «trazar», «plotar»; nada de PDF ni impresión hoy (`i18n.md`) |
| ALIGN | 34 | 16 | 9 | «alinear», «alinhar» |
| TABLE | 32 | 3 | 5 | |
| BOUNDARY | 31 | 2 | 1 | |
| GROUP | 28 | 4 | 4 | |
| XREF | 28 | 5 | 14 | con XCLIP (3 / 2 / 4) |
| XLINE | 26 | 0 | 3 | Bing: help.autodesk.com n.º 1 en «autocad xline command» |
| OVERKILL | 20 | 0 | 23 | «command to delete overlapping lines» es la consulta «qué comando» más buscada |
| SWEEP, LOFT | 19, 17 | 0 | 2 | los que el 3D aún no tiene (Estado los nombra) |
| MLEADER | 8 | 1 | 1 | |
| LENGTHEN | 7 | 4 | 0 | |
| WBLOCK | 6 | 0 | 0 | |
| MLINE | 1 | 6 | 4 | «multilínea»: más en español y portugués |

### L4. Rediseño de la landing

Objetivo: que quien llega de Google entienda en cinco segundos qué es, que es gratis y sin
instalar, que trabaja como AutoCAD en su idioma y que hace 2D y 3D, y empiece a dibujar. Concepto
recomendado: «CAD online gratis, al estilo AutoCAD» (`landing.md` §5), con figuras 3D dibujadas por
el motor y 6–8 pantallas. **Terminado:** la landing nueva en los cuatro idiomas, con su plan y sus
decisiones, dentro de los presupuestos de `.claude/rules/i18n.md`.

### L5. Lanzamiento y autoridad

Objetivo: los primeros 20–30 dominios que enlazan y el tráfico de lanzamiento, la causa de más
peso. El kit (`docs/plans/seo/launch-kit.md`, al día con la landing publicada y con las reglas de
cada sitio leídas el 6/11) tiene los textos de Reddit, Product Hunt, AlternativeTo, SaaSHub y los
demás directorios, el guion de Show HN (Hacker News prohíbe ya en sus normas el texto generado o
editado con IA, también en los comentarios: lo escribe a mano el dueño) y el correo base; los
materiales (8 imágenes de galería, el vídeo de 46 s, el logotipo) y los 50 correos de outreach,
uno por artículo y en su idioma, están en `~/seo-data/launch/`, fuera del repo, que es público,
como la lista de los 73 artículos y sus contactos (`~/seo-data/audit-2026-11-05/authority-*.csv`).
Lo medido: ninguno de los 73 nombra a MellowCAD, 53 nombran alguna herramienta del navegador (casi
todas modeladores 3D) y 36 enlazan sin `nofollow`: los enlaces que cuentan salen del outreach, no de
las plataformas de lanzamiento. El outreach va en diciembre, antes de que los listados se reescriban
para 2027. **Ninguna publicación la hace una sesión.**
**Terminado:** el kit al día con la landing nueva y las publicaciones hechas por el dueño, con su
fecha aquí.

**Calendario** (preparado el 6/11/2026; las fechas son objetivos y cada paso espera a su condición;
el texto de cada uno, en la sección del kit indicada; anota la fecha real al hacerlo). **Retrasado
una semana el 13/11:** ninguna sesión puso al dueño delante sus pasos del 9 y el 12/11, que no se
hicieron; desde las cuentas, cada paso va siete días después, salvo el outreach, que no se mueve
(diciembre, antes de que las listas se reescriban para 2027). Una sesión que cierra le recuerda al
dueño el paso siguiente de esta tabla y su fecha:

| Cuándo | Qué (lo hace el dueño) | Texto | Condición |
| --- | --- | --- | --- |
| sáb 14 – lun 16/11 (era el 9/11) | GitHub: la vista previa social (descripción y temas, puestos el 6/11; la imagen, puesta: `usesCustomOpenGraphImage`, 13/11); las cuentas, con el nombre de usuario `ovelilla`, nunca el nombre completo (Product Hunt necesita una semana antes de publicar); el vídeo en YouTube, oculto | kit §0, §4 | — |
| 6/11 (hecho) | Directorios: SaaSHub enviado y verificado, AlternativeTo enviado a la cola gratuita (sin la revisión de 15 $); G2, OpenAlternative y TheCADHub no admiten hoy (kit §6); el vídeo en YouTube, oculto, en el canal renombrado `ovelilla`; hello@mellowcad.com reenvía al dueño. **7/11, noche:** la descripción de SaaSHub dice ya que abre DXF (la sesión 05b, con la sesión del dueño). **9/11:** SaaSHub aprueba la ficha (su correo: en «Recently verified»); sus ofertas, no (la ficha destacada de pago, su insignia con enlace y SaaSHub Submit: kit §6); su descripción dice ya el francés (§7, punto 9) | kit §6 | — |
| 9/11 (hecho) | Appvizer y Quelle-Alternative, por la sesión a petición del dueño: en Appvizer, el alta gratuita de editor (su enlace francés da 404; el internacional, con hello@mellowcad.com), que valida la cuenta en 24 h y luego pide la ficha, con texto propio; Quelle-Alternative no tiene formulario, y la propuesta, en francés, salió por correo a contact@digitiz.fr desde la dirección del dueño. **10/11:** Digitiz contesta que toda alta es de pago (200 €, primera posición de por vida): descartado por el dueño, como las demás ofertas de pago | kit §6 | — |
| 16–18/11 (era 9–13/11) | Participar de verdad en r/AutoCAD y r/cad, sin enlazar nada | kit §3 | — |
| jue 19/11, 15:00 (hora de España; 9:00 en la costa este, la mañana de EE. UU. de entre semana, la costumbre de Reddit, sin medir en este subreddit), y las dos horas siguientes respondiendo (era el 12/11) | **r/SideProject** (https://www.reddit.com/r/SideProject/submit, enlazando https://mellowcad.com), pidiendo opiniones: es el lanzamiento suave (el dueño no tiene cinco usuarios de AutoCAD a mano) | kit §3 | el sitio para reportar problemas (sesión 05b): publicado y probado el 7/11 (§7, punto 8) |
| 6/11 (hecho) | AlternativeTo aprobado el mismo día, por la cola gratuita (`/software/mellowcad/`), con sus seis alternativas; se ven las seis capturas y el vídeo, y la categoría, Photos & Graphics, es la de AutoCAD, FreeCAD y Onshape. Acceso de desarrollador pedido por la sesión con hello@mellowcad.com y confirmado por el dueño el mismo día: espera la revisión de su equipo. El autor, de «Oscar Velilla» a «ovelilla» por decisión del dueño: enviado como sugerencia, espera la aprobación de un administrador. Su insignia, no: un enlace saliente en la landing que no da posicionamiento. **7/11, 00:30:** sale en la lista de AutoCAD gratis y online (17.ª de 24, tras «Show more»); el autor sigue siendo «Oscar Velilla» y la ficha no ofrece edición: ni el cambio de autor ni el acceso de desarrollador, aprobados aún. **7/11, 13:34:** acceso de desarrollador aprobado (los cambios se publican al momento) y la ficha dice ya «Developed by ovelilla». **7/11, noche:** su descripción decía que no lee DXF; la sesión 05b, a petición del dueño, la cambió por la frase del kit §6 («It opens DXF files but does not save them yet, and has no DWG or printing.»), visible con sesión al momento y en la página pública cuando caduque su caché | kit §6 | — |
| lun 16/11 y cada lunes | Seguimiento: ¿aparece MellowCAD en la lista de AutoCAD gratis y online de AlternativeTo (22 herramientas el 6/11)?, correo en hello@ | kit §6 | — |
| 20–24/11 | Arreglar lo que salga de r/SideProject (sesiones) | — | — |
| mié 25/11, 14:00–16:00 (hora de España; era el 18/11) | **Show HN**, escrito a mano; todo el día respondiendo | kit §2 | lo del lanzamiento suave, arreglado |
| jue 26/11 | Artículo técnico en dev.to sobre el motor, escrito a mano | kit §6 | — |
| lun 30/11 | r/AutoCAD | kit §3 | los fallos de Show HN, arreglados |
| mar 1/12 | En español: r/programacion (dentro de su 10 %), foros y grupos de estudiantes | kit §3 | — |
| mié 2/12 | r/cad | kit §3 | — |
| jue 3/12 | r/Arquitectura, con la etiqueta «Software» | kit §3 | — |
| sáb 5/12 | r/webdev, Showoff Saturday, escrito a mano | kit §3 | — |
| mar 1 – jue 3/12 | Outreach, tanda 1: los artículos A en inglés, MakeUseOf y Hackaday | `~/seo-data/launch/outreach/` | — |
| sáb 12/12, 00:01 PT (09:01 en España; era el 5/12) | **Product Hunt**, programado desde el día antes | kit §4 | cuenta con una semana; vídeo en YouTube |
| mar 8 – vie 11/12 | Outreach, tanda 2: los A en español, portugués, árabe, francés y alemán; recordatorio único de la tanda 1 (jue 10) | ídem | — |
| lun 14 – mié 16/12 | Outreach, tanda 3 (B y C); los creadores (`authority-creators.csv`) con los hilos de HN y PH como contexto; profesores (correo del kit §3) | ídem | — |
| vie 18/12 | Recordatorio único de la tanda 2 | ídem | — |
| lun 4/1/2027 | Recordatorio único de la tanda 3; volver a escribir a las listas que publiquen su edición de 2027 | ídem | — |
| enero | Medir (sesión 10, §6) | — | — |

**Qué mirar después de cada paso**: Vercel Analytics, los referentes (news.ycombinator.com,
reddit.com, producthunt.com, dev.to, alternativeto.net) y las visitas de `/draw` por visita a la
landing, por idioma; GitHub, Insights → Traffic (referentes), las estrellas y las issues que
lleguen por los formularios (sesión 05b); Search Console,
Enlaces (dominios que enlazan, tarda semanas) y Rendimiento; Bing, Backlinks. Un enlace nuevo de
una lista se comprueba con su página (que lleve `href` a mellowcad.com, con o sin `nofollow`) y
se anota aquí.

**Visto al preparar los materiales (6/11)**, para su sesión: ZOOM Extensión no encuadra un sólido
en una vista isométrica (anotado en `docs/next-solids.md`, fase 6c); no frena el lanzamiento, pero
quien pruebe el 3D lo verá.

### L6. Práctica y guías

Objetivo: «practicar AutoCAD online», «ejercicios de AutoCAD» y las guías por tarea («fazer planta
baixa», «dibujar planos online»), donde ninguna herramienta compite: ejercicios dibujados por el
motor que se abren en `/draw` con su dibujo, en los idiomas vivos. Más adelante, una página honesta
de «alternativa gratis a AutoCAD en el navegador», cuando haya enlaces. **Terminado:** al menos 12
ejercicios y 3 guías publicados e indexables.

### L7. Producto con impacto en la búsqueda: DXF, después PDF

Objetivo: abrir las familias de DXF (§2.3) con la fidelidad de siempre: OPEN de un .dxf, SAVEAS al
tipo DXF, DXFIN y DXFOUT como en AutoCAD 2027. La sesión investiga, escribe su brief
(`docs/next-dxf.md`) y hace la primera entrega; después, las páginas «abrir DXF online» por
idioma. PDF y PLOT, más tarde (no hay presentaciones). Es la excepción a la pausa de
funcionalidades: es producto, pero por la búsqueda.

### L8. Idiomas nuevos

Con el criterio del dueño (demanda y AutoCAD 2027 en ese idioma), cada uno con la skill
`add-language`: **francés** (AutoCAD localizado; Francia y el Magreb, que `/ar` no alcanza; hecho
el 9/11, sesión 08, `docs/plans/fr-language.md`) y
**italiano** (localizado; la mayor proporción de búsquedas de AutoCAD de los grandes mercados de la
UE; KulmanLab es n.º 1 allí para «cad online gratis»; hecho el 12/11, sesión 09,
`docs/plans/it-language.md`) y **alemán** (localizado; Alemania, Austria y Suiza; hecho el 13/11,
`docs/plans/de-language.md`) y **ruso** (localizado; Rusia, con Ucrania, Kazajistán y
Bielorrusia buscando en ruso; Yandex tiene el 72 % de sus búsquedas; hecho el 13/11,
`docs/plans/ru-language.md`) y **polaco** (localizado; Polonia, 40 en el índice de la auditoría;
hecho el 17/11, `docs/plans/pl-language.md`) y **checo** (localizado; Chequia; hecho el 17/11,
`docs/plans/cs-language.md`) y **húngaro** (localizado; Hungría, 8 en el índice de la auditoría;
hecho el 19/11, `docs/plans/hu-language.md`) y **japonés** (`global`: AutoCAD japonés conserva los
nombres, alias y letras de opción ingleses y traduce solo las solicitudes, que `/ja/draw` muestra en
inglés hasta copiarlas; hecho el 20/11, `docs/plans/ja-language.md`) y **coreano** (`global`, como
el japonés, comprobado en el paquete coreano; Corea, 61 en el índice de la auditoría, con Naver
como mitad de sus búsquedas; hecho el 20/11, `docs/plans/ko-language.md`) y **chino simplificado**
(`global`, como el japonés, comprobado en el paquete chino; `zh-CN` en `/zh-cn`: China continental,
con Baidu y Bing, y Singapur y Malasia con Google; hecho el 22/11, `docs/plans/zh-CN-language.md`).
Y **chino tradicional** (`global`, comprobado en el paquete taiwanés: `zh-TW` en `/zh-tw`, Taiwán
y Hong Kong con Google, con las palabras del AutoCAD taiwanés y nunca las del simplificado
convertidas; hecho el 22/11, `docs/plans/zh-TW-language.md`), el último idioma de AutoCAD. Fuera
del criterio pero con más demanda que varios de esos:
persa (el mayor término de AutoCAD en una escritura no latina; antes, comprobar el acceso desde Irán
y las sanciones), vietnamita e indonesio, sin AutoCAD en su idioma (`languages.md` §B.6). El
dueño amplió el criterio el 2/12/2026 («el idioma que tú consideres mejor»): **vietnamita**
(`global`, como el árabe: Vietnam, 273 en el índice de la auditoría, «lệnh autocad» 100, el SERP de
los comandos flojo; el persa sigue esperando lo de Irán), en curso, `docs/plans/vi-language.md`.
Cada idioma nuevo, después de L3 y L4, para nacer con ellas.

### L9. Medición

§6, cada mes: la sesión 10 extrae los datos con el mismo método, los compara con los umbrales y
actualiza §2.1 y §8.

## 5. Orden y dependencias

| Sesión | Prompt | Depende de | En paralelo con |
| --- | --- | --- | --- |
| 01 Técnica y rastreo | `docs/plans/seo/01-tecnica.md` | — | 07 |
| 02 Posicionamiento y metadatos | `docs/plans/seo/02-posicionamiento.md` | 01 (`llms.txt`, JSON-LD) | 07 |
| 03 Una página por comando | `docs/plans/seo/03-comandos.md` | 01, 02 | 04, 07 |
| 04 Rediseño de la landing | `docs/plans/seo/04-landing.md` | 02 | 03, 07 |
| 05 Lanzamiento | `docs/plans/seo/05-lanzamiento.md` | 02, 03, 04 publicados | — |
| 05b Reportar problemas | `docs/plans/seo/05b-reportes.md` | — | 07b, 08 |
| 06 Práctica y guías | `docs/plans/seo/06-practica.md` | 03 | 07 |
| 07 DXF | `docs/plans/seo/07-dxf.md` | — (motor) | 01–06 |
| 07b Abrir DXF online | `docs/plans/seo/07b-dxf-paginas.md` | 07 | 08 |
| 08 Francés | `docs/plans/seo/08-frances.md` | 03, 04 | 07 |
| 09 Italiano | `docs/plans/seo/09-italiano.md` | 08 | 07 |
| 10 Medición | `docs/plans/seo/10-medicion.md` | cada mes desde el push de 01–02 | — |

Dos sesiones en paralelo comparten el árbol: cada una añade solo lo suyo y respeta los ficheros
del otro (`AGENTS.md`). Tras 01 y 02, el dueño hace el push: lo antes que se rastree lo nuevo,
antes empieza a contar el tiempo.

## 6. Medición

Plazos realistas para un dominio de dos meses y medio sin enlaces: Google tarda semanas en indexar
y meses en confiar; Bing es más rápido.

| Cuándo | Qué mirar | Umbral de «funciona» |
| --- | --- | --- |
| Cada semana, el primer mes tras el push de 01–02 | Search Console → Páginas (indexadas), Sitemaps; Bing → Site Explorer, inspección de URLs | ≥ 35 URLs del sitemap indexadas en Google y ≥ 20 en Bing a las 4 semanas |
| A las 4–6 semanas | Rendimiento (28 días), por familia de consultas (filtro por regex: comando/command/atajo/shortcut; gratis/free/grátis; practicar/practice/ejercicios) | ≥ 500 impresiones / 28 días; consultas de comando apareciendo |
| A los 3 meses (con 03, 04 y el lanzamiento) | Rendimiento, Enlaces, Vercel Analytics (visitas de `/draw` entre visitas de la landing, por idioma; referentes) | ≥ 5.000 impresiones y ≥ 150 clics / 28 días; ≥ 10 dominios enlazando; top 20 en «cad online gratis» y «cad 2d online gratis» (es) |
| A los 6 meses | Lo mismo, y las posiciones frente a KulmanLab en el conjunto fijo de consultas de `competitors-serps.json` | ≥ 1.500 clics / 28 días; top 10 en «cad online gratis», «cad 2d online gratis», «lista de comandos de autocad» y «practicar autocad online»; por delante de KulmanLab en al menos la mitad del conjunto |

Si a las 6 semanas las páginas están indexadas pero sin impresiones, el problema es de intención
(L2, L3); si no se indexan, de autoridad y descubrimiento (L5, IndexNow).

## 7. Lo que hace el dueño a mano

Ninguna sesión publica, envía ni cambia nada fuera del repo sin un encargo del dueño: esto es
suyo. Los encargos permanentes están anotados en su punto (la cola de indexación del punto 2, que
el dueño dio a las sesiones el 6/11).

1. **El push** de los commits de cada sesión (despliega en Vercel). Cuanto antes se publiquen 01 y
   02, antes empieza a contar el tiempo de Google.
2. **Search Console**, tras cada push con páginas nuevas o cambiadas: Inspección de URLs →
   «Solicitar indexación» de las URLs clave (`/`, `/es`, `/pt-br`, `/ar`, `/docs/commands` y sus
   versiones; tras la sesión 03, el índice y una decena de páginas de comando por idioma). El sitemap
   ya está enviado (3/11) y se relee solo. A las 1–2 semanas, Páginas: que crezcan las indexadas.
   Tras el push de 01: la prueba de resultados enriquecidos (search.google.com/test/rich-results,
   pide sesión) de `/` y de `/docs/engine/api`, que debe detectar las migas (`BreadcrumbList`); el
   validador de schema.org ya dio 0 errores y 0 advertencias en las dos. Las 45 copias de la
   documentación inglesa bajo `/es`, `/ar` y `/pt-br` redirigen ya (308): Páginas las irá mostrando
   como «Página con redirección», sin hacer nada.
   **Tras la sesión 03 (6/11, hecho a petición del dueño):** el sitemap reenviado (Google lo leyó al
   momento: 195 páginas) y «Solicitar indexación» de los cuatro índices `/docs/commands` y de
   OFFSET y TRIM en casi todos los idiomas, 11 URLs, hasta la cuota diaria de Google. Quedan 33 de
   la lista (diez comandos por idioma), y tras publicar la 04 las cuatro portadas delante (37), una
   docena al día:
   `node gsc-request.mjs gsc-request-pending.txt` en ~/seo-data/scripts (con el Chrome del README
   de esa carpeta abierto), que salta las ya pedidas. **La cola la llevan las sesiones**, no el
   dueño: el hook de inicio (`.claude/hooks/session-start.mjs`) avisa cuando quedan URLs y ha
   pasado un día desde que la cuota cortó la última tanda, y la sesión la envía al empezar. Las URLs
   de una tanda nueva, ya publicada, se añaden a esa lista. **6/11:** las 40 de la segunda tanda de
   comandos (ERASE a BREAK en los cuatro idiomas), añadidas al final antes de su push: el script
   salta, sin gastar cuota, una URL que aún no responde 200 (`not live`), y la vuelve a intentar en
   la tanda siguiente. **6/11:** las 40 de la tercera tanda (SPLINE a ZOOM), añadidas igual antes de su
   push. **6/11:** las 32 de la cuarta (CYLINDER a MASSPROP), igual, y las 28 de la quinta (UCS a
   SOLIDEDIT). **6/11:** las 40 de la sexta (ATTDEF a COLOR), igual, y las 40 de la séptima (UNDO a
   COPYCLIP), y las 12 de la octava (VIEW, PLAN y UCSICON): 269 en la cola. **7/11:** la tanda
   del día, 11 pedidas (las cuatro portadas, TRIM en árabe, HATCH en los cuatro idiomas y SCALE en
   inglés y español) hasta la cuota, a las 23:09 UTC del 6/11; y las 4 de la novena (-OSNAP),
   añadidas al final antes de su push: 262 en la cola. **7/11:** las 64 de la sesión 06 (el índice
   de ejercicios, las tres guías y los doce ejercicios, en los cuatro idiomas), añadidas igual: 326.
   **7/11, 23:10 UTC (sesión 07b):** la tanda del día, 11 pedidas (SCALE en portugués y árabe,
   FILLET y BLOCK en los cuatro idiomas, TEXT en inglés) hasta la cuota, a las 23:14 UTC: 315 en
   la cola. **8/11:** las 4 de la sesión 07b (`/docs/open-dxf` en los cuatro idiomas), añadidas al
   final antes de su push: 319. **8/11:** la 07b publicada a petición del dueño (`c481a0a7`), con
   IndexNow (499 URLs del sitemap, 200).
   **9/11 (decisión del dueño): la cola se ordena por prioridad y sale del sitemap.** A la cola le
   faltaban 147 de las 499 URLs publicadas (LINE, CIRCLE, MOVE, COPY y otros 25 comandos de la
   primera tanda, `/docs`, las guías y la documentación del motor), porque se iba llenando a mano y
   por orden de publicación. Ahora `node gsc-prioritize.mjs` (en ~/seo-data/scripts) la rehace antes
   de cada tanda a partir del sitemap publicado, quitando lo ya pedido: primero los índices y las
   guías (`/docs/floor-plan` delante, «floor plan» es el término más buscado tras «autocad»), luego
   los comandos por su índice de Google Trends de la auditoría y los ejercicios, cada idioma pesado
   por su mercado. `/privacy` queda fuera. Ya no se añade nada a mano: 451 en la cola, unos 41 días
   a 11 al día. El sitemap no hay que tocarlo: `app/sitemap.ts` lo genera en cada despliegue, con
   `lastmod` del último commit de cada página, y Google lo relee solo.
   **9/11 (sesión 08):** el francés, publicado. Sus URLs (`/fr`, sus páginas «Use», las 97 de
   comando y los 12 ejercicios) no se añaden a mano: `gsc-prioritize.mjs`, que pesa `/fr` (0,5,
   entre el 0,6 de pt-BR y el 0,35 del árabe), rehízo la cola desde el sitemap publicado tras el
   push: 571, 120 de ellas francesas (`/fr/docs/commands`, la décima).
   **10/11:** la tanda del día, 11 pedidas (las guías del plano y de abrir un DXF en tres idiomas,
   `/docs` y `/es/docs`, `/fr`, `/docs/exercises` y `/fr/docs/commands`) hasta la cuota, a las
   10:48 UTC: 560 en la cola. Desde hoy la tanda se reclama con un cerrojo (`flock` sobre
   `.batch.lock` en ~/seo-data/scripts), y el hook calla mientras otra sesión la envía.
   **11/11:** la tanda del día, 11 pedidas (las portadas de `/docs` en francés, los ejercicios en
   pt-BR y francés, la guía de abrir un DXF en árabe…) y un error (`/ar/docs/floor-plan`), hasta la
   cuota a las 21:12 UTC: 549 en la cola, de 620 en el sitemap.
   **12/11 (sesión 09):** el italiano, publicado. Sus 121 URLs entran por `gsc-prioritize.mjs`, que
   pesa `/it` a 0,4 (Italia, 113 en el índice de la auditoría, sola), entre el francés y el árabe:
   669 en la cola, `/it` y sus centros delante. IndexNow, las 741 del sitemap (200); Bing,
   «Request indexing» de `/it` y sus nueve páginas «Use» y centros (cuota 90 restante).
   **12/11 (sesión 07c):** `/docs/edit-dxf` en los seis idiomas, publicada; `gsc-prioritize.mjs`
   la pesa ya como centro (25, bajo `/docs/open-dxf`, 70: Trends da «dxf editor» 12 contra «dxf
   viewer» 80), y no como documentación (0,03), que la dejaba en los puestos 440 a 666: 675 en la
   cola, las seis entre los puestos 6 y 29. IndexNow, las 747 del sitemap (200).
   **12/11, 21:51 UTC (sesión de SOLID):** la tanda del día, 11 pedidas (`/it`, sus comandos, su
   guía del plano y su página de abrir un DXF, `/ar/docs/floor-plan`, `/docs/edit-dxf`…) hasta la
   cuota: 682 en la cola, de 765 en el sitemap.
   **13/11 (sesión del alemán):** el alemán, publicado. Sus 126 URLs entran por
   `gsc-prioritize.mjs`, que pesa `/de` a 0,25 (Alemania, 57 en el índice de la auditoría, con
   Austria y Suiza casi a 0 en Trends para las mismas consultas: el 0,4 del italiano × 57/113) y
   que ya reconoce su prefijo: 813 en la cola, `/de` y sus centros delante. IndexNow, las 897 del
   sitemap (200). La tanda del día no salió: la sesión acabó antes de las 21:51 UTC.
   **13/11 (sesión del ruso):** el ruso, publicado. Sus 125 URLs (126 en el sitemap, sin
   `/privacy`) entran por `gsc-prioritize.mjs`, que pesa `/ru` a 0,26 (Rusia, 73 en el índice de
   la auditoría, que ya cuenta solo Google: el 72 % de Yandex nunca llega a esta cola; Ucrania y
   Kazajistán lo buscan poco en ruso: el 0,4 del italiano × 73/113) y que ya reconoce su prefijo:
   938 en la cola, `/ru` la primera. IndexNow, las 1.023 del sitemap (200).
   **16/11, 19:51 UTC (sesión de las referencias externas del DXF):** la tanda del día, 12 pedidas
   (`/ru/docs` y `/de/docs`, los ejercicios en árabe, ruso y alemán, `/pt-br/docs/edit-dxf`,
   `/fr/docs/edit-dxf`, `/ar/docs/getting-started`…) y dos errores (`/de/docs/open-dxf`,
   `/es/docs/2d-to-3d`, que la tanda siguiente vuelve a intentar), hasta la cuota: 915 en la cola,
   de 1.023 en el sitemap.
   **17/11 (sesión del polaco):** el polaco, publicado (`395f2f04`, con las referencias externas
   del DXF y la entrega 2 del MCP, que esperaban en `main`). Sus 126 URLs entran por
   `gsc-prioritize.mjs`, que ahora reconoce su prefijo y pesa `/pl` a 0,14 (Polonia, 40 en el
   índice de la auditoría: el 0,4 del italiano × 40/113; sin el prefijo las tomaba por inglesas):
   1.041 en la cola, `/pl` la tercera. IndexNow, las 1.149 del sitemap (200).
   **18/11, 22:53 UTC (sesión del húngaro):** `gsc-prioritize.mjs` reconoce `/cs` y `/hu` y los
   pesa a 0,05 y 0,03 (Chequia 14 y Hungría 8 en el índice de la auditoría: el 0,4 del italiano ×
   14/113 y × 8/113); sin ello tomaba las 126 URLs checas por inglesas. La tanda del día, 11
   pedidas (`/pl`, `/pl/docs/commands`, `/de/docs/open-dxf`, `/docs/coordinates`…) hasta la cuota:
   1.155 en la cola, de 1.275 en el sitemap.
   **19/11, 23:40 UTC del 18/11:** la cola, rehecha con el checo publicado: 1.155 de 1.275 en el
   sitemap; la tanda no pidió ninguna, la cuota de Google cortó en la primera.
   **20/11, 11:07 UTC (sesión del japonés):** la tanda del día, 11 pedidas (`/it/docs/edit-dxf`,
   `/pl/docs/open-dxf`, `/ar/docs/edit-dxf`, `/pl/docs`, `/es/docs/coordinates`, guías en italiano,
   ruso, alemán y árabe…) hasta la cuota, en la duodécima: 1.144 en la cola, de 1.275 en el
   sitemap. El japonés, sin publicar, entra cuando el sitemap publicado lo traiga:
   `gsc-prioritize.mjs` ya reconoce `/ja` y lo pesa a 0,24 (Japón, 68 en el índice de la
   auditoría: el 0,4 del italiano × 68/113).
   **20/11 (sesión del coreano):** sin tanda (la cuota se renueva el 21/11 a las 11:13 UTC). El
   coreano, sin publicar, entra igual que el japonés: `gsc-prioritize.mjs` reconoce `/ko` y lo pesa
   a 0,22 (Corea, 61 en el índice de la auditoría, solo Google: 0,4 × 61/113).
   **21/11, 21:07 UTC (sesión de MINSERT):** el sitemap publicado ya trae `/ja` y `/ko` (1.679
   URLs); la tanda del día, 11 pedidas (`/ja`, `/ko`, sus `/docs/commands`, `/docs/floor-plan`,
   `/docs/open-dxf`, `/docs` y `/ja/docs/exercises`) hasta la cuota, en la duodécima: 1.534 en la
   cola, unos 140 días a 11 al día.
   **22/11 (sesión del chino):** sin tanda (la cuota se renueva el 22/11 a las 21:11 UTC). El
   chino, sin publicar, entra cuando el sitemap publicado lo traiga: `gsc-prioritize.mjs` reconoce
   `/zh-cn` y lo pesa a 0,14 (China, 40 en el índice de la auditoría, solo Google: 0,4 × 40/113;
   Baidu y Bing, que se reparten casi todo, no entran en esta cola).
   **22/11, 21:14 UTC (sesión del chino tradicional):** la tanda del día, 11 pedidas (`/zh-cn`, sus
   `/docs/commands`, `/docs`, `/docs/floor-plan`, `/docs/open-dxf` y `/docs/exercises`, y guías en
   japonés y coreano) hasta la cuota, en la duodécima: 1.675 en la cola, el chino simplificado ya
   dentro. El chino tradicional, sin publicar, entra **al final de la cola** cuando el sitemap
   publicado lo traiga, por decisión del dueño (22/11): `gsc-prioritize.mjs` reconoce `/zh-tw`, lo
   pesa a 0,14 (Taiwán, unos 38 en el índice de la auditoría, y Hong Kong encima: 0,4 × 38/113) y
   pone sus URLs detrás de todas las demás (`LAST`), en ese orden entre ellas.
   **23/11, 22:36 UTC (sesión de la caja del sólido):** la tanda del día, 11 pedidas (`edit-dxf`
   en alemán, japonés y coreano, `/cs`, las guías de 2D a 3D, de coordenadas y de inicio en varios
   idiomas) hasta la cuota, en la duodécima: 1.664 en la cola.
   **24/11, 22:53 UTC (sesión de la barra de título):** la tanda del día, 11 pedidas (los
   comandos y la portada de la documentación en checo, guías de atajos, de coordenadas, de 2D a
   3D y de la planta, `edit-dxf` en polaco y chino) hasta la cuota, en la duodécima (`/hu`):
   1.781 en la cola, rehecha del sitemap.
   **26/11, 07:44 UTC (sesión del 3c, Properties):** la tanda del día, 11 pedidas (`/hu` y sus
   comandos, la planta y `open-dxf`; de 2D a 3D en polaco y chino; las coordenadas en ruso,
   alemán, japonés y coreano; los ejercicios en checo) hasta la cuota, en la duodécima
   (`/cs/docs/getting-started`): 1.770 en la cola, rehecha del sitemap.
   **27/11, 09:15 UTC (sesión del Hatch Editor):** la tanda del día, 11 pedidas (las guías de
   inicio, de atajos y `edit-dxf` en checo y en húngaro, de 2D a 3D en checo, `/hu/docs` y sus
   ejercicios, las coordenadas en polaco y en chino) hasta la cuota, en la duodécima
   (`/hu/docs/2d-to-3d`): 1.759 en la cola, rehecha del sitemap.
   **28/11, 10:17 UTC (sesión de la 7b):** la tanda del día, 11 pedidas (de 2D a 3D en húngaro, las
   coordenadas en checo y en húngaro, BLOCK en francés, italiano, ruso y alemán, TEXT en francés e
   italiano, MTEXT en inglés y en español) hasta la cuota, en la duodécima
   (`/ja/docs/commands/block`): 1.748 en la cola, rehecha del sitemap.
   **29/11, 12:14 UTC (sesión de la 7d):** la tanda del día, 11 pedidas (BLOCK en japonés y en
   coreano, SCALE y HATCH en francés y en italiano, PLINE en inglés y en español, LAYER en francés,
   LINE en inglés, MTEXT en portugués) hasta la cuota, en la duodécima (`/ru/docs/commands/text`):
   1.726 en la cola, rehecha del sitemap.
   **30/11, 12:27 UTC (sesión de la 7d-5):** la tanda del día, 10 pedidas (TEXT en ruso, alemán,
   japonés y coreano, LAYER en italiano, CIRCLE en inglés, LINE en español, MTEXT y DIMLINEAR en
   francés, BLOCK en polaco) hasta la cuota, en la undécima (`/zh-cn/docs/commands/block`): 1.716
   en la cola, rehecha del sitemap.
   **1/12, 12:44 UTC (sesión de la 7d-9):** la tanda del día, 11 pedidas (BLOCK en chino
   simplificado, PLINE y LINE en portugués, CIRCLE en español, MTEXT y DIMLINEAR en italiano, COPY y
   MOVE en inglés, SCALE y HATCH en ruso, SCALE en alemán) hasta la cuota, en la duodécima
   (`/de/docs/commands/hatch`): 1.705 en la cola, rehecha del sitemap.
   **2/12, 18:26 UTC (sesión de la 7d-11):** la tanda del día, 11 pedidas (HATCH y LAYER en alemán,
   PLINE y LINE en francés, MTEXT en árabe, SCALE y HATCH en japonés, LAYER en ruso, SCALE en
   coreano, ROTATE y RECTANG en inglés) hasta la cuota, en la duodécima (`/ja/docs/commands/layer`):
   1.694 en la cola, rehecha del sitemap.
   **4/12, 21:47 UTC (sesión del estado de las sesiones):** la tanda del día, 11 pedidas (LAYER en
   japonés y coreano, HATCH en coreano, COPY, MOVE y ROTATE en español, CIRCLE en portugués, ARRAY
   en inglés, TEXT en polaco y chino simplificado, PLINE en italiano) hasta la cuota, en la
   duodécima (`/ru/docs/commands/mtext`): 1.941 en la cola, rehecha del sitemap, que con el
   vietnamita y el indonesio tiene ya 2.208 URL.
   **5/12, 22:23 UTC (sesión de la 7d-13):** la tanda del día, 11 pedidas (MTEXT en ruso y alemán,
   ARC e INSERT en inglés y siete ejercicios en inglés: bearing-block, flange, gasket,
   isometric-block, l-bracket, link y mounting-plate) hasta la cuota, en la duodécima
   (`/docs/exercises/plot-of-land`): 1.941 en la cola, rehecha del sitemap.
   **7/12, 07:36 UTC (sesión de la 7d-13):** la tanda del día, 10 pedidas (cinco ejercicios en
   inglés: plot-of-land, pulley, round-table, shaft y stairs; RECTANG en español, CIRCLE en
   francés, LINE en italiano, DIMLINEAR en ruso y PLINE en árabe) hasta la cuota, en la undécima
   (`/ja/docs/commands/mtext`): 1.930 en la cola, rehecha del sitemap.
   **8/12, 08:26 UTC (sesión de la 7d-13):** la tanda del día, 10 pedidas (MTEXT en japonés y
   coreano, ARRAY en español, DIMLINEAR en alemán y japonés, LEADER y EXPLODE en inglés, COPY y MOVE
   en portugués, LINE en árabe) hasta la cuota, en la undécima (`/docs/commands/join`): 1.910 en la
   cola, rehecha del sitemap.
   **9/12, 08:55 UTC (sesión de la 7d-13):** la tanda del día, 10 pedidas (JOIN en inglés,
   DIMLINEAR en coreano, ROTATE en portugués, ARC e INSERT en español y cinco ejercicios en español:
   bearing-block, flange, gasket, isometric-block y l-bracket) hasta la cuota, en la undécima
   (`/es/docs/exercises/link`): 1.900 en la cola, rehecha del sitemap.
   **10/12, 22:04 UTC (sesión del push del 10/12):** la tanda del día, 11 pedidas (siete ejercicios
   en español: link, mounting-plate, plot-of-land, pulley, round-table, shaft y stairs; CIRCLE en
   italiano, SCALE en polaco y chino simplificado, HATCH en polaco) hasta la cuota, en la duodécima
   (`/zh-cn/docs/commands/hatch`): 1.889 en la cola, rehecha del sitemap de antes del push, aún sin
   el turco ni el tailandés.
   **11/12, 22:30 UTC (sesión de la lectura del 11/12):** la tanda del día, 10 pedidas (HATCH en
   chino simplificado, STRETCH, UNION, DIMSTYLE, POLYGON y MIRROR en inglés, COPY y MOVE en francés,
   RECTANG en portugués, LEADER en español) hasta la cuota, en la undécima
   (`/ru/docs/commands/pline`): 2.137 en la cola, rehecha del sitemap, que con el turco y el
   tailandés tiene ya 2.466 URL.
   **13/12, 09:41 UTC (sesión del rumano):** la tanda del día, 11 pedidas (PLINE en ruso, alemán y
   japonés, LAYER en polaco y chino simplificado, EXPLODE y JOIN en español, ARRAY en portugués,
   CIRCLE en árabe, ROTATE en francés, LINE en ruso) hasta la cuota, en la duodécima
   (`/cs/docs/commands/block`): 2.126 en la cola, del mismo sitemap de 2.466 URL.
   **14/12, 19:30 UTC (sesión del emparejamiento de LOFT):** la tanda del día, 11 pedidas (BLOCK en
   checo, LINE en alemán, RECTANG y OFFSET en francés, STRETCH, UNION y DIMSTYLE en español, PLINE en
   coreano, ARRAYPOLAR, ARRAYRECT y ELLIPSE en inglés) hasta la cuota, en la duodécima
   (`/es/docs/commands/polygon`): 2.502 en la cola, rehecha del sitemap, que con el rumano tiene ya
   2.853 URL.
   **15/12, 19:49 UTC (sesión de la 7d-13):** la tanda del día, 11 pedidas (POLYGON en español, COPY
   y MOVE en italiano, LINE en japonés, ARC e INSERT en portugués y cinco ejercicios en portugués:
   bearing-block, flange, gasket, isometric-block y l-bracket) hasta la cuota, en la duodécima
   (`/pt-br/docs/exercises/link`): 2.491 en la cola, del mismo sitemap de 2.853 URL.
   **16/12, 19:54 UTC (sesión de la 7d-13):** la tanda del día, 11 pedidas (`/pt-br/docs/exercises/link`
   y otros seis ejercicios en portugués: mounting-plate, plot-of-land, pulley, round-table, shaft y
   stairs; MIRROR en español, ARRAY y TRIM en francés, MTEXT en polaco) hasta la cuota, en la
   duodécima (`/zh-cn/docs/commands/mtext`): 2.480 en la cola, del mismo sitemap de 2.853 URL.
3. **Bing Webmaster Tools**: la clave responde ya en producción
   (`https://mellowcad.com/1eb5d0fec5dc99d5695b010f04667a07.txt`, 5/11); enviar el sitemap a IndexNow:
   `npm run indexnow` lista lo que enviaría y `npm run indexnow -- --send` lo envía (se niega si la
   clave no está desplegada); repetirlo en cada push con páginas nuevas o cambiadas. Inspección de
   URLs → «Request indexing» de `/docs/commands` y `/pt-br`, hoy «descubiertas pero no rastreadas»;
   un Site Scan para que el informe de SEO tenga datos. **6/11:** IndexNow enviado con las 195 URLs
   (202) y «Request indexing» de las 44 URLs de la lista de Google (los índices y diez comandos por
   idioma; cuota de 100 al día); quedaban `/pt-br`, pedida después con las portadas (§8, la 04), y
   el Site Scan. **9/11 (por la sesión, a petición del dueño):** el Site Scan del sitemap (650
   páginas como máximo; Bing avisa por correo al acabar) y «Request indexing» de las 20 primeras
   URLs francesas de la cola de Google, todas «descubiertas pero no rastreadas» (cuota 100 → 81).
   El 6/11, tras el push de la segunda tanda, IndexNow con las 235 URLs del sitemap (200).
   **Baidu (bloqueado, 22/11):** el chino simplificado (`/zh-cn`, L8) busca sobre todo en Baidu,
   que no lee IndexNow ni la cola de Google. Su 搜索资源平台 (`ziyuan.baidu.com`) pide una cuenta
   de Baidu, y Baidu no entra con Google: usuario y contraseña, SMS, el QR de su app, WeChat, QQ o
   Weibo. El 22/11 la sesión lo intentó con el móvil español del dueño, en su Chrome de
   ~/seo-data: el acceso por SMS y los dos formularios de registro (el del 搜索资源平台 y el general)
   lo rechazan, como `0034…` y como `+34…` («手机号码格式不正确»), sin selector de país; según
   guías de 2022–2025, solo alguna app de Baidu registra móviles extranjeros, y no los de la UE. Sin
   un móvil chino, o una cuenta de WeChat o QQ del dueño, no hay alta. Si llega a haberla: verificar
   `mellowcad.com` por fichero en `public/` (llega con el push), enviar el sitemap y, tras cada
   push con páginas chinas nuevas, su envío por API (普通收录); antes, comprobar desde China que el
   sitio carga (Cloudflare no tiene red allí: `docs/i18n/zh-CN.md`, «Reaching the site from
   China»). Mientras, Baidu solo descubre el sitio por sus enlaces; Bing, que también sirve a China
   (cn.bing.com), ya lo rastrea y recibe IndexNow.
4. **GitHub y npm**: la descripción y los temas del repositorio, puestos el 6/11 (el `gh repo edit`
   de `docs/plans/seo/launch-kit.md` §0); la vista previa social (Settings → Social preview,
   `og-card-en.png`), que GitHub no deja poner por API, puesta el 9/11 por la sesión con la sesión
   de GitHub del dueño: la página del repositorio la sirve. **9/11, npm (a petición del dueño):**
   `f38e1dfe` sube las versiones y el workflow Release publica el motor 0.3.0, con procedencia y su
   descripción nueva; react 0.1.1 y el editor 0.2.0, después: sus trusted publishers habían caducado
   sin usarse (`.claude/rules/engine-package.md`), el dueño los rehízo con su llave y un segundo
   Release los publicó, con procedencia y sus etiquetas. Los tres, la última versión en npm.
5. **Directorios** con cuenta propia (AlternativeTo, SaaSHub, G2, TheCADHub y los demás del kit,
   §6): ya, la semana del 9/11 (calendario de L5). Tras el push de la sesión 08, las fichas de
   AlternativeTo y SaaSHub dicen el francés con el texto del kit (§6, «In English, Spanish,
   Brazilian Portuguese and French…»): punto 9.
6. **Show HN, Reddit, Product Hunt y dev.to**, con los textos del kit y en las fechas del
   calendario de L5 (02–04 ya están publicados).
7. **Outreach** a los autores de los artículos de la lista: los 50 correos de
   `~/seo-data/launch/outreach/`, en tres tandas de diciembre (calendario de L5).
8. **Lo de la sesión 05b, hecho por una sesión a petición del dueño (7/11):** el push, el reporte
   privado de vulnerabilidades activado (Settings → Advanced Security; la API responde
   `{"enabled":true}`) y los enlaces abiertos de verdad, con la sesión de GitHub del dueño: desde
   Enviar comentarios en `/es/draw`, el selector muestra los dos formularios y Report a security
   vulnerability, y los dos traen la versión (`0.2.0+de8d801`), el navegador y el idioma. Visto de
   paso: GitHub solo enseña el selector a quien ha iniciado sesión, descarta un enlace `mailto:`
   (también el de Mbed TLS) y, con el reporte privado activo, pone él mismo el de la política de
   seguridad; `config.yml` se queda sin enlaces y quien no tiene cuenta tiene el correo junto a
   Report a problem en el pie. Las fichas de AlternativeTo y SaaSHub dicen ya que abre DXF (la de
   AlternativeTo, en su página pública cuando caduque la caché; calendario de L5). **12/11 (sesión
   07c):** las dos dicen ya que lo abre y lo guarda («It opens and saves DXF files, but has no DWG
   or printing yet.», el texto del kit) y el italiano; en AlternativeTo, también en «Supported
   Languages». SaaSHub, con lo que el Chrome de ~/seo-data guardaba de la cuenta del dueño, por su
   «Manage», sin revisión: la página pública lo sirve ya.
9. **Lo de la sesión 08, hecho por la sesión a petición del dueño (9/11):** el push
   (`c481a0a7..e122261e`, y después los arreglos del francés), verificado en producción (`/fr`,
   `/fr/draw` con sus nombres, el sitemap con 620 URLs, `hreflang` en las cinco portadas); IndexNow
   con las 620 URLs (200); la cola de Google rehecha (punto 2); y la ficha de AlternativeTo, con la
   sesión de Google del dueño en el Chrome de ~/seo-data: el francés en la descripción y en
   «Supported Languages»; y la de SaaSHub, en su descripción, cuando el dueño volvió a entrar
   (su sesión, un enlace por correo a `hello@mellowcad.com`, había caducado), el día en que
   SaaSHub la aprobó.
10. **Lo de la sesión del alemán, hecho por la sesión a petición del dueño (13/11):** el push
    (`a9bfffc0..1fa1997c`), verificado en producción (las páginas de `/de` responden 200, el
    sitemap tiene 897 URLs, `/de/draw` pregunta «LINIE Ersten Punkt angeben:» y «VERSETZ Abstand
    angeben oder [Durch punkt/lÖschen/Layer] <Durch punkt>:»); IndexNow con las 897 URLs (200); la
    cola de Google rehecha (punto 2); la ficha de AlternativeTo, con la sesión del dueño en el
    Chrome de ~/seo-data: el alemán en la descripción y en «Supported Languages»; los cuatro
    correos alemanes de `~/seo-data/launch/outreach/` dicen ya que habla alemán con los nombres del
    AutoCAD alemán, y los franceses nombran el italiano y el alemán. Y la ficha de SaaSHub, en su
    descripción («Details» de su «Manage»), cuando el dueño volvió a entrar: su sesión había
    caducado, y entrar pide pasar la verificación de Cloudflare y un enlace por correo a
    `hello@mellowcad.com`, abierto en el mismo Chrome de ~/seo-data. La página pública lo sirve ya.
11. **Lo de la sesión del ruso, hecho por la sesión a petición del dueño (13/11):** el push
    (`f0a53789..4085ea00`, y después el arreglo de las fuentes cirílicas), verificado en producción
    (las páginas de `/ru` responden 200, el sitemap tiene 1.023 URLs, 126 rusas, `hreflang="ru"`
    en las portadas; `/ru/draw` pregunta «ОТРЕЗОК Первая точка:», «ОТРЕЗОК Следующая точка или
    [оТменить]:» y, al tercer punto, «[Замкнуть/Отменить]:», y el alias «ОТ» abre ОТРЕЗОК, todo
    tecleado sobre el dibujo); IndexNow con las 1.023 URLs (200); la cola de Google rehecha (punto
    2); la ficha de AlternativeTo, con la sesión del dueño en el Chrome de ~/seo-data: el ruso en
    la descripción y en «Supported Languages»; y la de SaaSHub, en su descripción (la sesión
    seguía abierta): la página pública lo sirve ya.

## 8. Estado

Una línea por sesión, que cada una actualiza al cerrar su parte.

- Auditoría: hecha el 5/11/2026 (`4c6094db`, `7eede991` y el kit de lanzamiento).
- 01 Técnica y rastreo: hecha y publicada el 5/11/2026 (`bd30cf81` a `506c3d5b`). Medido en builds
  de producción de antes y después: de 111 URLs rastreables (92 HTML, 45 copias, 7.064 enlaces
  internos, 58,3 MB de HTML) a 78 (47 HTML, 0 copias, 3.741 enlaces, 8,9 MB); las 43 indexables son
  las del sitemap, con título y descripción únicos y `lastmod`; `/docs/engine/api` de 9,1 MB a
  0,6 MB y ninguna página por encima de 1 MB; JSON-LD con 0 errores en el validador de schema.org;
  Lighthouse igual (100 en `/`, `/es` y `/docs/commands`) y `/docs/commands` de 777 a 320 KB en
  escritorio. Quedan del dueño (§7): IndexNow y la prueba de resultados enriquecidos.
  `/pt-BR` sigue en 404 (una redirección pide rutas sensibles a mayúsculas, sin verificar en Vercel).
- 02 Posicionamiento y metadatos: hecha y publicada el 5/11/2026 (`353027e8`, `146fffea`). La tabla
  de consultas de cada home, en L2; las 21 ubicaciones de `technical.md` §6.2, reescritas (16) o
  conservadas por estar ya bien (5: el `featureList`, «Todavía no» y «A continuación», el README y
  los recuentos de idiomas), cada una con su motivo en los commits. Titles de 52 a 59 caracteres y
  descriptions de 145 a 155, con la consulta principal delante, sostenidos por
  `i18n/messages.test.ts`; el FAQ pregunta por el 3D; las tarjetas OG, vistas en los cuatro
  idiomas. Quedan del dueño (§7): la vista previa social de GitHub y la próxima publicación en npm.
- 03 Una página por comando: la mecánica y la primera tanda hechas el 5/11/2026 y publicadas el
  6/11 (`4f005c37` a `1ca32508`), con IndexNow, el sitemap reenviado y la indexación pedida en
  Google y Bing (§7). **38 comandos con página** en los cuatro
  idiomas (152 URLs más en el sitemap, con hreflang): BLOCK, INSERT, TEXT, MTEXT, SCALE, LAYER,
  HATCH (con la galería de patrones del motor), las siete cotas y DIMSTYLE, PLINE, FILLET, OFFSET,
  TRIM y EXTEND, ARRAY y sus tres tipos; el 3D (EXTRUDE, REVOLVE, PRESSPULL, BOX, UNION, SUBTRACT,
  INTERSECT, SLICE); y LINE, CIRCLE, MOVE, COPY, ROTATE, MIRROR. Cada una se genera de sus notas
  (`content/commands/`) y del motor, y `docs:check` la tiene al día con su entrada de cobertura; F1
  abre la página del comando. El índice, «AutoCAD commands list» / «Lista de comandos de AutoCAD
  en español e inglés» / «Comandos do AutoCAD em português e inglês» / «قائمة أوامر الأوتوكاد
  واختصاراتها», con los dos nombres y un enlace a cada página. **Segunda tanda, hecha y
  publicada el 6/11** (`26626a1d`): ERASE, ARC, RECTANG, POLYGON, ELLIPSE, CHAMFER, STRETCH, EXPLODE,
  JOIN y BREAK (40 URLs, en la cola de indexación de §7). En portugués, el título lleva delante la
  palabra que se busca también en retângulo, polígono, elipse, arco, apagar y explodir (la skill lo
  dice). **Tercera tanda, hecha y publicada el 6/11** (`dd93d98b`): SPLINE, PEDIT, MATCHPROP, PROPERTIES,
  LINETYPE, LWEIGHT, UNITS, AREA, DIST y ZOOM (40 URLs más, ya al final de la cola de §7), con lo que
  la segunda ola está completa: 58 comandos con página. LINETYPE y LWEIGHT cuentan la forma de
  guion que ejecutan (no hay Administrador ni cuadro de grosores); la figura de UNITS y la de
  PROPERTIES muestran lo que dibuja el motor (el cuadro y la paleta son del editor), y las de
  LWEIGHT, PROPERTIES y ZOOM son el último fotograma del editor (`live`), porque una imagen fija no
  dibuja grosores, pinzamientos ni la vista. **Cuarta tanda, hecha el 6/11 y publicada el 7/11:** la
  primera mitad del resto del 3D, las primitivas y la consulta: CYLINDER, SPHERE, CONE, WEDGE,
  TORUS, PYRAMID, REGION y MASSPROP (32 URLs más, al final de la cola de §7): 66 comandos con
  página. Las primitivas, como BOX, en vivo desde el sureste; la esfera y el toroide con el estilo
  Conceptual, porque Oculto solo dibuja su contorno; REGION, cuatro líneas y un círculo con su
  recuento, y MASSPROP, el informe de un prisma. **Quinta tanda, hecha el 6/11 y publicada el 7/11:** el
  resto del 3D, UCS, 3DORBIT, VSCURRENT, SECTION, FILLETEDGE, CHAMFEREDGE y SOLIDEDIT (28 URLs más,
  al final de la cola de §7), con lo que el 3D está entero: 73 comandos con página. Todas en vivo
  (las de vista porque una imagen fija enmarca la planta): UCS lleva el origen a la cara superior de
  un prisma y dibuja un círculo en ella; 3DORBIT arrastra desde la planta; VSCURRENT, un bloque
  taladrado en Conceptual; SECTION, el perfil de ese bloque por el plano ZX, sacado delante con
  MOVE. UCS y SOLIDEDIT, con una `###` por palabra clave que se elige y las subrespuestas dentro.
  Los términos árabes sin glosario, en la tabla de `docs/i18n/ar.md` («Command pages»), para la
  revisión nativa. **Sexta tanda, hecha el 6/11 y publicada el 7/11:** los atributos, ATTDEF, ATTEDIT,
  EATTEDIT y ATTDISP, y STYLE, DIMSPACE, TEXTEDIT, PURGE, LTSCALE y COLOR (40 URLs más, al final de
  la cola de §7): 83 comandos con página. Todas fijas, ninguna trata de una ayuda; DIMSPACE (tres
  cotas en cadena, escalonadas, alineadas con 0) y LTSCALE (una placa de 4 m a escala 1 y a 20)
  con un antes encima de la sesión: el `before` de las notas, `<slug>Before` en las sesiones. STYLE
  y COLOR cuentan lo que hacen la paleta de estilos y la forma de guion; la figura de STYLE, el `?`
  de TEXT, lo que guarda un estilo. Arreglado de paso en el motor: una imagen fija (las figuras, las
  miniaturas) no seguía ATTDISP ni FILL. **Séptima tanda, hecha el 6/11 y publicada el 7/11:** UNDO,
  REDO, LIST, ID, PAN, SNAP, 3DPOLY, SPLINEDIT, CHPROP y COPYCLIP (40 URLs más, al final de la cola
  de §7): 93 comandos con página. U y MREDO los cuentan UNDO y REDO; CUTCLIP, COPYBASE y PASTECLIP,
  COPYCLIP; -PAN, PAN. Fijas salvo PAN y SNAP, en vivo (la vista y la rejilla), y 3DPOLY, en vivo
  desde el sureste como BOX; UNDO con un antes encima (`undoBefore`). Arreglado de paso en el
  motor: el historial de una sesión escribía `PAN:` o `3DORBIT:` al Intro que lo acaba y perdía la
  línea con que empieza PAN (la de 3DORBIT, publicada, también cambia). **Octava tanda, hecha el
  6/11 y publicada el 7/11:** VIEW, PLAN y UCSICON (12 URLs más, al final de la cola de §7): 96 comandos
  con página. Las tres en vivo, sobre un bloque escalonado: VIEW, Isométrica SO respondida en la
  primera solicitud, como la escriben los menús de AutoCAD; PLAN, la planta de un SCP girado 30°
  desde esa isométrica; UCSICON, Sin origen y luego Origen con el SCP en el escalón. VIEW cuenta
  las vistas ortogonales con el SCP que alinean y las isométricas, y el ViewCube y el control de
  vista como otros caminos. De los seis candidatos que «Lo que queda» no nombraba, UCSICON llena una
  página y REGEN, FILL, NAVVCUBE, FROM y CLEANSCREENON se quedan en el índice, cada uno con su motivo
  en `docs/plans/seo/03-comandos.md`. En el motor, de paso: una demo puede mostrar el icono SCP
  (`demo({ ucsIcon: true })`, `18fab8f6`). Publicadas las tres primeras tandas el 6/11, 58
  comandos, y de la cuarta a la novena el 7/11. **Novena tanda, hecha y publicada el
  7/11:** -OSNAP (4 URLs más, al final de la cola de §7): 97 comandos con página, la primera
  de un comando de guion (`/docs/commands/-osnap`; F1 y el índice ya tomaban el slug). Es la página
  de las referencias a objetos, porque no hay OSNAP ni su cuadro: los modos de -OSNAP, una `###`
  por modo con lo que encuentra y su marcador, F3 y el menú de la barra de estado, las de un solo
  uso (sus mayúsculas o Mayús + clic derecho) y FROM; sus preguntas, las del autocompletado («osnap
  command», «osnap not working», «osnap shortcut key», «osnap settings»; en español «comando osnap
  en español», en Brasil «para que serve» y «não funciona»). En vivo: -OSNAP `_MID,_CEN` sin
  referencias activas y una línea del punto medio de un borde al centro de un círculo, con el
  marcador de Punto medio en otro borde. En el motor, de paso: `-REF` arranca -REFENT, como dice
  el acad.pgp español de 2027 (`a5e046c4`; los historiales de las 105 sesiones, iguales en los
  cuatro idiomas), y la sonda names/p30 confirma la `D` de Desativado (OFF) en pt-BR. **Quedan 43
  comandos sin página, y ninguno la llena**: la
  serie está completa (la lista y sus motivos, en `docs/plans/seo/03-comandos.md`, «Lo que
  queda»). Para la sesión 04: el tablero de comandos de la landing puede enlazar cada
  comando con página (`commandPageIds`).
- 04 Rediseño de la landing: hecha y publicada el 6/11/2026 (`82c1eaf2` a `719f3b03`). Tras el push,
  «Request indexing» de `/`, `/es`, `/pt-br` y `/ar` en Bing (aceptadas, cuota 97 de 100) e IndexNow
  con las 195 URLs del sitemap (200); en Google, las cuatro portadas encabezan la cola de «Solicitar
  indexación» (37 URLs, §7), que no admite más hasta pasadas las 23:03 UTC del 6/11. El plan, lo cambiado al construir, lo medido y el test de cinco
  segundos antes y después, en `docs/plans/seo/04-landing-plan.md`. Concepto A con el hero del B y
  el «para quién» del C: el H1 es la categoría («CAD online gratis con comandos de AutoCAD»), la
  píldora gratis / sin registro / nada que instalar encima, el lead con los alias del motor en el
  idioma de la página, el hero con forma de editor (la brida trazada en planta y, al responder
  -VIEW, el mismo dibujo con su sólido en Isométrica SO, Oculto; la etiqueta de vista y el
  ViewCube dibujados desde el `EngineState` de la grabación; la última línea de comando es la caja
  real), las cifras en la primera pantalla; secciones con los términos de búsqueda en sus H2
  (comandos, dibujo 2D, sólidos 3D, gratis y privado, para quién, estado y el FAQ con la pregunta
  de clase), el tablero enlazando las 38 páginas de comando; fuera la sección del motor, las listas
  repetidas y la tarjeta del OFFSET. De 11,7 a 7,4–7,9 pantallas de escritorio (móvil, de 19,3 a
  15,1); primera carga 247,4–248,9 KB en Brotli (árabe 271,7; antes 241–243 y 265), dentro de 250
  y 275; Lighthouse igual antes y después. El motor: Conceptual corta las celdas de una cara plana
  en sus aristas (sin escalones) y `recordDemo` devuelve el último estado. La tarjeta OG dibuja la
  brida y su sólido.
- 05 Lanzamiento: preparado el 6/11/2026; lo publica el dueño según el calendario de L5. El kit,
  al día con la landing publicada y con las reglas de cada sitio leídas ese día (Hacker News
  prohíbe ya el texto generado o editado con IA; Product Hunt pide una semana de cuenta;
  AlternativeTo, una descripción sin URLs, y su cola gratuita puede no llegar nunca; r/brdev,
  r/arquitetura y otros prohíben promocionar productos; no hay subreddit de AutoCAD en español).
  Los materiales en `~/seo-data/launch/`, dibujados por MellowCAD desde un build de producción
  local: 8 imágenes de galería a 1270×760 (2×), el vídeo de 46 s a 1920×1080 (inglés, español y
  3D), el logotipo de 240 a 1024 px; 50 correos de outreach, uno por artículo y en su idioma, 5
  fichas de directorio en su lugar y 3 competidores descartados. Publicado: nada todavía.
- 05b Reportar problemas: hecha y publicada el 7/11/2026 (`e5b445ff` a `07457557`; el push, el
  reporte privado de vulnerabilidades y la prueba de los enlaces, hechos por la sesión a petición
  del dueño: §7, punto 8), con lo que la condición del lanzamiento suave del 12/11 está cumplida. Dos
  formularios de issues de GitHub (`.github/ISSUE_TEMPLATE/`), en inglés, diciendo que se puede
  escribir en español, portugués o árabe y que una issue es pública: algo que no funciona (qué
  hiciste, qué pasó, qué hace AutoCAD) y un comando u opción que falta o no hace lo de AutoCAD 2027;
  `config.yml` quita la issue en blanco, y la política de seguridad, `SECURITY.md`, la enlaza GitHub
  en el selector: el reporte privado, nunca una issue. El correo para quien no tiene cuenta no cabe en
  GitHub (descarta el `mailto:` y pide sesión para ver el selector): está junto al enlace del pie.
  Los dos enlaces abren el selector (`/issues/new/choose`), que según la documentación de GitHub
  pasa los campos al formulario elegido, con la versión (la del motor y el commit que construyó
  Vercel) y el idioma, y el navegador desde el editor; nada pasa por un servidor nuestro y
  `/privacy` no cambia.
  En el editor, Send Feedback / Enviar comentarios / Enviar feedback, los nombres de AutoCAD 2027
  (su menú Ayuda, acad.cuix `ID_SendFeedback`, y el botón del panel Connect de la pestaña Inicio,
  visto en el escritorio), al final del menú de la aplicación con su WHY hasta que la barra de
  título tenga su lista Ayuda ▾ (`docs/plans/autocad-ui.md`, F7: no habrá pestaña Inicio); en árabe, إرسال ملاحظات †. La URL se la pasa la app
  (`feedback`, nuevo en `@mellowcad/editor`, con su changeset). En el pie, Report a problem /
  Reportar un problema / Relatar um problema / الإبلاغ عن مشكلة, junto al correo. `lib/report.test.ts`
  comprueba que cada campo que rellena la URL es un `id` de cada formulario. Verificado en Chrome
  en los cuatro idiomas: el menú, el pie, el árabe y el ancho de móvil. **Medido de paso**, en builds
  de producción locales (Brotli q11): la primera carga de la landing ya estaba en el límite antes de
  esta sesión, por lo añadido en 06 y 07: pt-BR lo pasaba (250,5 KB contra 250) y es lo tocaba
  (250,0); en, 248,8, y ar, 273,3 (contra 275); la 04 midió de 247,4 a 271,7. Por eso el pie no pone
  el navegador, que pediría una isla; su enlace suma 0,1–0,2 KB de HTML (es 250,2). Queda para quien
  toque la landing después: volver bajo 250. De paso, el README y el kit de lanzamiento decían que
  no abre DXF, y el texto de r/SideProject dice dónde reportar un fallo.
- 06 Práctica y guías: hecha y publicada el 7/11/2026 (`7c988f39` a `08a26c98`). La biblioteca
  `/docs/exercises` («AutoCAD practice exercises», «Ejercicios de AutoCAD para practicar», «Exercícios
  de AutoCAD para praticar», «تمارين أوتوكاد»), con 12 ejercicios por nivel —junta, escuadra en L,
  escalera y placa de montaje; brida, mesa redonda, parcela, eje, bloque isométrico y polea; biela y
  soporte de cojinete—, de mecánica, arquitectura y obra civil, en 2D, isométrico y 3D. Cada uno es
  una página generada de sus notas y del motor: el enunciado, los comandos que practica (enlazados),
  el dibujo acotado (el perfil y el sólido en los 3D), la solución paso a paso con la figura y el
  historial de cada paso, la versión imprimible (negro sobre blanco, «Imprimir o guardar como PDF»)
  y «Abrir en el editor»: `/draw?drawing=<slug>` carga el dibujo acotado a la izquierda del origen,
  con sus capas en el idioma de la página y en un almacén propio, sin leer ni escribir el
  autoguardado de quien ya dibuja (verificado en Chrome: abrir, dibujar, recargar, NUEVO y volver,
  y el árabe). Tres guías, elegidas con los datos de la auditoría: el plano de una casa («planta
  baixa», «plano de casa»), las coordenadas y del 2D al 3D. Enlazado desde la navegación de la
  documentación, primeros pasos, la landing («para quién», la pregunta de clase del FAQ y el pie) y
  las 27 páginas de comando que practica («Practícalo»). Slugs en inglés (`i18n.md`). Traducido por
  un agente por idioma; el árabe de la capa Contorno es «الخطوط الظاهرة» («المحيط» es también la
  circunferencia). En el motor, de paso: `recordDemo` deja su dibujo en un almacén (`7c988f39`), el
  historial de una referencia tecleada (`b6742207`) y TRIM en una tangente calculada, que borraba
  entero el saliente grande de la biela (`1bfe25ac`). Lo decidido, los datos y lo que queda (más
  ejercicios, «aprender AutoCAD desde cero», la página de alternativa), en
  `docs/plans/seo/06-practica-plan.md`; las 64 URLs, al final de la cola de §7.
- 07 DXF: hecha y publicada el 7/11/2026 (`827fb5ef` a `4c31ea2c`). Investigado en la consola y el
  escritorio de AutoCAD 2027 (sondas `scripts/research/probes/dxf/`): OPEN y DXFIN (CARGADXF,
  IMPDXF) abren un DXF con el _Select File_ de siempre, SAVEAS y DXFOUT lo escriben desde _Save
  Drawing As_ o con FILEDIA 0 (versiones R12 a 2018, precisión, binario), y el lector de AutoCAD
  descarta el dibujo entero por cualquier imperfección. Tres competidores probados con nuestro DXF
  (KulmanLab, dxfviewer.app, CADCraft): ninguno sube el fichero y todos fallan en el texto. El brief,
  `docs/next-dxf.md`, decide abrir primero (OPEN ya es el selector de ficheros; guardar necesita el
  cuadro _Save Drawing As_, que no existe) y ordena cinco fases. **Primera entrega, abrir un DXF:**
  OPEN de un .dxf y DXFIN, ASCII y binario, R12 a 2018, el texto en su página de códigos; las
  entidades que el modelo tiene, con sus capas, estilos y bloques; lo que no tiene, contado en la
  línea de comandos (`7 objects not opened: 1 POINT, …`); los mensajes de AutoCAD para lo que no es
  DXF. Probado con ficheros escritos por AutoCAD 2027 (dos dibujos de referencia en las siete
  versiones y en binario) y en el editor real (Chrome). Un DXF de 50.000 objetos se lee en 0,2 s; de
  paso, el autoguardado sin sangrías, la mitad de grande (`f6a4d2c0`). El sitio lo dice en los cuatro
  idiomas: Estado, la FAQ de DWG/DXF, la sección de archivos, «para quién no es todavía» y la
  pregunta de la práctica. Las páginas «abrir DXF online», hechas en la 07b; queda guardar como DXF
  (fase 2) y lo que más falta en los DXF reales (fase 4, medida en la 07b: SOLID, LEADER, POINT, los
  tipos de línea del dibujo, las referencias externas y el patrón propio de cada sombreado).
- 07b Abrir DXF online: hecha y publicada el 8/11/2026 (`242d031f` a `bbeefd64`; el push, verificado
  en producción, y IndexNow, por la sesión a petición del dueño). Antes de
  escribir, el lector abrió los 154 dibujos de muestra de AutoCAD 2027 (guardados como DXF 2018 por
  la consola) y 577 DXF de otros programas (LibreCAD, ezdxf, dxf-parser, OpenSCAD, Inkscape): abren
  todos, y lo que más falta ordena la fase 4 de `docs/next-dxf.md` (`245efe69`); de paso, dos
  arreglos del lector (`242d031f`): lo que sigue a EOF, que AutoCAD abre, y el código de estilo
  tras el nombre de un patrón (`ANSI31,_O`). La página, `/docs/open-dxf`, una «Use» de la
  documentación tras los atajos («Open a DXF file online», «Abrir un archivo DXF online», «Abrir
  arquivo DXF online», «فتح ملف DXF أون لاين»), con el título de búsqueda de lo que busca cada
  idioma: «Free DXF viewer online: open DXF in your browser» ("dxf viewer online", 1,6K en Bing en
  tres meses), «Abrir DXF online gratis: visor DXF sin instalar», «Abrir arquivo DXF online:
  visualizador grátis» y, del autocompletado de Google en Egipto y Arabia Saudí, «فتح ملف DXF أون
  لاين: عارض ملفات DXF مجاني»; lo que abre y lo que no, como la entrada de DXFIN, OPEN y DXFIN en
  el editor y cinco preguntas (`FAQPage`). Arriba, elegir o soltar un DXF lo abre en `/draw` sin
  subirlo (IndexedDB y el `openFile` del motor, `761a6083`); un DWG se contesta en la página.
  Enlazada desde la sección de archivos y la respuesta de DWG y DXF de la landing, primeros pasos,
  la navegación y `llms.txt`; `/privacy` dice qué más guarda el navegador. Sin página de comando
  para OPEN ni DXFIN: lo que su entrada da es esta página. El H2 y la descripción de la landing,
  sin DXF: su familia es otra, y la página la cubre. El kit de lanzamiento ya decía lo que la
  página afirma. Verificado en Chrome sobre un build de producción: una muestra de AutoCAD elegida
  en `/docs/open-dxf` y la demo de three-dxf soltada en `/es/docs/open-dxf`, cada una con su
  informe en la línea de comandos. La primera carga de la landing, bajo el presupuesto otra vez
  (`18161b41`, la lista de comandos del hero llega al usar su línea): de 248,9, 250,2, 250,4 y
  273,3 KiB a 247,7, 248,9, 249,1 y 272,0 (en, es, pt-BR, ar), los dos enlaces nuevos incluidos.
  Visto de paso, sin arreglar: la transición de vista al entrar en el editor desde el sitio
  termina a veces a los 4–5 s, no a los 0,4 (Chrome, sin mover el ratón; también en `HEAD`), y
  mientras dura el lienzo tapa el historial de la línea de comandos y los clics van a `<html>`; la
  de la página de DXF se salta por eso.
- 08 Francés: hecha y publicada el 9/11/2026 (`2294f28f` a `9336ef8d`, y `10d28c9e` y
  `f11b8428` el mismo día; las fases, lo medido y lo que queda, en `docs/plans/fr-language.md`;
  el push, IndexNow y las fichas de AlternativeTo y SaaSHub, por la sesión a petición del dueño:
  §7, punto 9).
  El francés, `live` en `/fr` con el sistema entero:
  el sitio, el editor, las seis páginas «Use», las 97 de comando y los 12 ejercicios, y el lenguaje
  de comandos de AutoCAD 2027 en francés, sacado de su consola (el paquete de idioma instalado en
  el AutoCAD del dueño, y la 2027.1 aplicada otra vez): 426 sondas corridas en fr-FR y emparejadas
  con las inglesas, los nombres por `getcname` (LIGNE, DECALER, AJUSTER; del `acad.pgp`, E es
  ETIRER y EF borra), la interfaz por id del paquete instalado (`propose-interface.mjs`, nuevo) y
  `frenchPrompts.test.ts` con lo que imprimió la consola. Los títulos, de lo que se busca en
  francés (autocompletado, Trends y resultados): «CAO en ligne gratuite avec les commandes AutoCAD
  — MellowCAD», «logiciel de CAO gratuit» en la descripción (CAO y no DAO ni CAD: Trends da 40 a
  «logiciel cao» contra 2), «Commandes AutoCAD en français et en anglais» para la lista y
  «Exercices AutoCAD gratuits, avec corrigés». La tipografía francesa, con el espacio de no
  separación (U+00A0) ante `:` `;` `!` `?` y dentro de « », nunca el estrecho, que las fuentes de
  la tarjeta no tienen. La primera carga de la landing, medida en builds de producción antes y
  después: 247,8, 249,0, 249,3, 272,2 y 249,8 KiB (en, es, pt-BR, ar y fr), con nueve textos
  franceses acortados antes de pasar a `live` (el francés llegaba a 250,0, a 19 bytes del límite).
  AZERTY, verificado en Chrome: Ctrl+&, Ctrl+ç y Ctrl+Z, y las teclas muertas en la línea de
  comandos y la entrada dinámica. Lo que no encajó, corregido en el sistema: los dos puntos de una
  etiqueta por idioma en el generador (`LABEL_END`), `console-pair.mjs` conservando el U+00A0 de
  Autodesk, el banner francés de `runacc.sh`, y, para todos los idiomas, la composición de una
  tecla muerta sobre el dibujo, que la emulación pierde (skill `browser-verify`). Lo que nombraba
  los idiomas a mano (el README, los paquetes y sus páginas, los formularios de issues, el kit de
  lanzamiento) dice ya el francés; el brief del sistema de idiomas, publicado, se borra: lo que
  seguía vigente estaba ya en las reglas, las skills, `docs/i18n/README.md` y esta L8. Después de
  publicar, el mismo día: lo que el francés redacta por comando y el inglés no (`10d28c9e`: cinco
  ids de prompt, tres etiquetas por prompt, doce respuestas pegadas a los dos puntos y las líneas
  de LIST de una polilínea ajustada, que reproduce ya la consola línea a línea) y los conmutadores,
  vistos en el AutoCAD francés de escritorio (`f11b8428`: `<Ortho actif>`, `<Accrochage actif>`
  en F9; la tabla y lo supuesto decían `activé`). Sin revisión de un nativo, por decisión del
  dueño (no conoce a ninguno): lo escrito a mano lo releyó un modelo el mismo día, contra el
  inglés, las tablas y los menús de Autodesk (10 textos del sitio, 3 del editor, 5 páginas «Use»,
  4 ejercicios y 41 páginas de comando; `docs/i18n/fr.md`, «Review»).
- 09 Italiano: hecha y publicada el 12/11/2026 (`docs/plans/it-language.md`, `docs/i18n/it.md`):
  el paquete de idioma instalado en el AutoCAD del dueño y la 2027.1 otra vez, el lenguaje de
  comandos de la consola italiana (420 sondas), el sitio con lo que se busca en italiano («CAD
  online gratis», «comandi autocad inglese italiano», «file dxf»), los conmutadores y el ViewCube
  vistos en el escritorio (cinco de siete líneas supuestas estaban mal), y sin nativo, la relectura
  de un modelo. La primera carga de cada portada sigue bajo 250 KiB (`/fr`, la más justa, 73 bytes
  por debajo). **Siguiente idioma propuesto: el alemán**, el siguiente de L8 con el criterio del
  dueño (AutoCAD localizado), aunque la auditoría lo ve flojo («autocad befehle» casi 0, SERP
  llena). Search Console (28 días al 12/11) da los clics a España y a los países árabes (Egipto,
  Yemen, Siria, Arabia Saudí, Irak, Palestina, posiciones 1–5): un idioma `global` también rinde,
  así que si el dueño amplía el criterio, el vietnamita y el indonesio (auditoría, 3.º y 5.º) van
  antes que el alemán.
- Guardar como DXF (L7, la fase 2 de `docs/next-dxf.md`): hecho y publicado el 12/11/2026
  (`6e75779c`; el push, la comprobación en producción e IndexNow, 741 URLs con respuesta 200, por la
  sesión a petición del dueño). SAVEAS, SAVE y DXFOUT (SALVADXF, EXPDXF, SAUVEDXF) con el cuadro
  Guardar dibujo como de AutoCAD 2027, visto en su escritorio, y sus Opciones DXF; el DXF de 2000 a
  2018, ASCII o binario, que la consola de AutoCAD abre sin un error de AUDIT (36 ficheros). R12
  queda como fase propia. El sitio lo dice en los seis idiomas: Estado, el FAQ, la sección de
  archivos, la página «abrir DXF online» y su FAQ, la de diferencias, el README y el kit de
  lanzamiento (también los 51 correos de `~/seo-data/launch/outreach/`, que decían «sin DWG/DXF»).
  **La primera carga de cada portada**, Brotli q11, del build de `main` a este: `/` 253.822 →
  252.867, `/es` 255.094 → 254.232, `/pt-br` 255.211 → 254.361, `/ar` 278.702 → 277.786, `/fr`
  255.864 → 255.080, `/it` 255.124 → 254.184 bytes. La tecla de DXFOUT en el tablero de comandos
  dejaba `/fr` 58 bytes por encima de los 250 KiB; quitar del tablero la segunda copia, oculta, de
  cada descripción (el lector de pantalla lee ahora la burbuja) bajó todas las portadas por debajo
  de `main`. Las páginas cambiadas, ya rastreables, no entran en la cola de §7: no son nuevas.
- 07c Editar DXF online: hecha y publicada el 12/11/2026 (`d10f5dd3`; el push, la comprobación en
  producción, IndexNow, la cola de §7 y las fichas de AlternativeTo y SaaSHub, por la sesión a
  petición del dueño: §7, puntos 2 y 8). La demanda, medida (autocompletado en once países, Trends,
  Bing Keyword Research y los top 10): editar es de 1/6 a 1/7 de ver («dxf editor» 12 contra «dxf
  viewer» 80 en Trends; «dxf editor online» unas 20 contra «dxf viewer online» 1,7K en Bing), pero
  Google las responde con top 10 casi disjuntos, editores contra visores, y quien manda en las dos
  (Aspose, GroupDocs) tiene una URL por intención. Así que las dos cosas: **`/docs/edit-dxf`**,
  nueva, con el título de lo que busca cada idioma («Free online DXF editor: edit and save DXF
  files», «Editor DXF online gratis: editar y guardar DXF»…), la isla que abre el fichero, editarlo,
  Guardar dibujo como y sus Opciones DXF, lo que guarda y lo que no vuelve, empezar uno de cero y
  seis preguntas; y `/docs/open-dxf` conserva su título de visor (la familia grande) y enlaza la
  nueva. Enlazada desde primeros pasos, la respuesta de DWG y DXF de la portada (las palabras que
  ya decían que guarda) y `llms.txt`. Los datos y la decisión, en `docs/plans/seo/07c-dxf-editar.md`.
  **La primera carga de cada portada**, Brotli q11, del build de `main` a este: `/` 252.909 →
  252.895, `/es` 254.173 → 254.178, `/pt-br` 254.400 → 254.432, `/ar` 277.762 → 277.816, `/fr`
  255.108 → 255.084 (916 bytes bajo 250 KiB), `/it` 254.293 → 254.264. **Ctrl+O en `/draw`**,
  probado con teclas del sistema (XTEST, y SendKeys desde Windows por el RDP de WSLg) en Chrome
  sobre X11, la plataforma del Chrome del dueño: abre el selector de archivos y escribe `_open`;
  no es un fallo nuestro (`07c-dxf-editar.md` §4).
- DXF fase 4, POINT: hecha y publicada el 12/11/2026 (`3fc5500f`; L7, la excepción: el tercer
  objeto que más falta en los DXF reales y la base de dos comandos de la tabla de L3). En
  producción, las 30 páginas (las tres nuevas y abrir y editar un DXF, en los seis idiomas) con su
  título, las 18 nuevas en el sitemap, el FAQ y el tablero de la portada, y DIVIDE, PDMODE y el
  cuadro de PTYPE en `/draw`; IndexNow recibió las 765 URLs y la cola de §7 pasó de 675 a 693. La entidad POINT, PDMODE y PDSIZE,
  POINT, PTYPE y su cuadro Estilo de punto, DIVIDE, MEASURE y la referencia Nodo, en los seis
  idiomas; el DXF en los dos sentidos (`docs/next-dxf.md`, fase 4). DIVIDE y MEASURE salen de la
  tabla de L3. **Páginas de comando nuevas**, con lo que se busca en cada idioma: `divide`
  («Dividir en partes iguales en AutoCAD: comando DIVIDE», «Dividir em partes iguais no AutoCAD»,
  DIVISER, DIVIDI), `measure` («Graduar en AutoCAD: comando GRADUA», MEDIDA, MESURER, MISURA) y
  `ptype` (su entrada llena una: las veinte figuras, el tamaño relativo y absoluto); `-osnap`
  nombra Nodo. Abrir y editar un DXF dicen que los puntos abren y se guardan, y el FAQ de la
  portada los quita de lo que se queda fuera. `gsc-prioritize.mjs`: la auditoría no tiene cifra
  de Trends para DIVIDE ni MEASURE, así que no entran en `COMMANDS` y cuentan con la de por
  defecto. **La primera carga de cada portada**, Brotli q11, del build de `main` a este: `/`
  252.638 → 252.922, `/es` 253.921 → 254.174, `/pt-br` 254.175 → 254.388, `/ar` 277.519 →
  277.735, `/fr` 254.890 → 255.116 (884 bytes bajo 250 KiB), `/it` 254.050 → 254.325: las cuatro
  teclas nuevas del tablero de comandos y la respuesta del FAQ.
- DXF fase 4, SOLID: hecha y publicada el 12/11/2026 (`612220bc`; L7, la excepción, por orden del
  dueño: el objeto que más falta en los DXF reales). El push salió con los dos commits que
  esperaban en `main` (el cuadro de confirmación del push, `ae0ccbdc`, y el orden del roadmap,
  `d7333f4e`). En producción: abrir y editar un DXF dicen en los seis idiomas que los sólidos 2D
  abren y se guardan, el índice de comandos lista SOLID (SOLIDO, SÓLIDO, SOLIDE, POLIG) y `/draw`
  trae sus solicitudes en cada idioma; IndexNow recibió las 765 URLs del sitemap (200), sin páginas
  nuevas que poner en la cola de §7. El sólido 2D y SOLID (`docs/next-dxf.md`, fase 4, y
  `docs/coverage/draw.md`); con él abren enteras 107 de las 154 muestras (antes, 64). **Sin página
  de comando**: «autocad solid fill», «fillmode autocad», «autocad 2d solid» y sus equivalentes en
  España, México, Brasil, Francia e Italia valen 0 en Google Trends frente a «autocad hatch» 71–79
  (y «autocad offset» 12–17); el autocompletado da «solid fill», «relleno sólido» o «rellenar»,
  que son el sombreado SOLID de HATCH, y nada para «sólido 2d autocad» ni «comando solido
  autocad» (`~/seo-data/raw-2026-11-12/solid/`). **La primera carga de cada portada**, Brotli q11,
  del build de `main` a este: `/` 253.042 → 253.253, `/es` 254.460 → 254.520, `/pt-br` 254.586 →
  254.753, `/ar` 278.020 → 278.039, `/fr` 255.258 → 255.405 (595 bytes bajo 250 KiB), `/it`
  254.489 → 254.625. De paso: §7 sin los párrafos repetidos de la 07c, y la tanda del día a Google
  (11, hasta la cuota de las 21:51 UTC; 682 en la cola).
- DXF fase 4, LEADER: hecha y publicada el 13/11/2026 (`f17f119e`; L7, la excepción, por orden del
  dueño: el objeto que más falta ahora en los DXF reales). En producción: abrir y editar un DXF y
  el FAQ de la portada dicen en los seis idiomas que las directrices abren y se guardan, el índice
  de comandos enlaza `/docs/commands/leader`, cuyas seis páginas responden, y `/draw` pregunta la
  primera solicitud de LEADER, DIRECTRIZ, LINHACHAM, LREPERE y DIRETTRICE en cada idioma; IndexNow
  recibió las 771 URLs del sitemap (200), y la cola de §7 pasa de 682 a 688 con las seis páginas
  nuevas. La directriz y LEADER (`docs/next-dxf.md`, fase 4, y `docs/coverage/dimensions.md`);
  con ella abren enteras 121 de las 154 muestras (antes, 107). **Página de comando nueva**, en los
  seis idiomas: «LEADER in AutoCAD», «Directriz en AutoCAD: comando DIRECTRIZ (LEADER)», «Linha de
  chamada no AutoCAD: comando LINHACHAM (LEADER)», «Commande LREPERE (LEADER) dans AutoCAD»,
  «Comando DIRETTRICE (LEADER) in AutoCAD» y «أمر ⁨LEADER⁩ في الأوتوكاد: خط الإشارة»: «autocad
  leader» vale 13 en Trends en el mundo y 18 en EE. UU., como «autocad offset» (12–17), y el
  autocompletado de cada idioma pide su nombre inglés («comando directriz en ingles autocad»,
  «direttrice autocad inglese»); MLEADER, QLEADER y los términos localizados valen 0
  (`~/seo-data/raw-2026-11-13/leader/`). Lo que se queda fuera al abrir un DXF son ahora las
  directrices múltiples. `gsc-prioritize.mjs`: `leader` 0,184 (0,241 de offset × 13/17; la
  inglesa, la 83.ª de la cola). **La primera carga de cada portada**, Brotli q11, del build de
  `main` a este: `/` 253.214 → 253.204, `/es` 254.528 → 254.630, `/pt-br` 254.756 → 254.772,
  `/ar` 278.062 → 278.074, `/fr` 255.375 → 255.492 (508 bytes bajo 250 KiB), `/it` 254.615 →
  254.655. De paso: la propiedad de las líneas ocultas de dos sólidos
  (`cad/geometry/hiddenLines.test.ts`) dio una vez un contraejemplo, ajeno a esta entrega y
  reproducible con su semilla (un cilindro visto a lo largo de su eje con una caja delante):
  guardado en `research/flaky/hiddenLines-2026-11-13.txt` para la sesión que lo arregle.
- Alemán (L8): hecho y publicado el 13/11/2026 (`c3c2d6d9` a `1fa1997c`; `docs/plans/de-language.md`,
  `docs/i18n/de.md`; el push, la comprobación en producción, IndexNow, la cola de §7 y las fichas de
  AlternativeTo y SaaSHub, por la sesión a petición del dueño: §7, punto 10). El paquete de idioma instalado
  en el AutoCAD del dueño y la 2027.1 otra vez, el lenguaje de comandos de la consola alemana (425
  sondas: LINIE, VERSETZ, STUTZEN; `U` es `Z`, MATCHPROP `EIGANPASS`, -OFANG sin `OFF`), los
  conmutadores, la lectura polar y el ViewCube vistos en el escritorio (Ctrl+W dice «Wechselnde
  Auswahl ein» y «Auswahl wechseln aus»), y el sitio con lo que se busca en alemán («Kostenloses
  CAD-Programm mit AutoCAD-Befehlen»: Bing da 1K a «cad programm kostenlos» en Alemania;
  «AutoCAD-Befehle auf Deutsch und Englisch»; «Befehl STUTZEN (TRIM) in AutoCAD»). Lo que no
  encajó, corregido en el sistema: el verbo alemán tras la lista de opciones («Höhe oder [2Punkt]
  angeben <5.0000>:», `commands.promptTails`, y el valor por defecto antes de él donde AutoCAD lo
  pone), ids propios para las solicitudes de los sólidos sin valor por defecto, la página de atajos
  con «Strg», y AltGr, que Windows envía como Ctrl+Alt y se perdía sobre el dibujo en todos los
  idiomas (la `@` de `@10,0` en los teclados alemán, francés y español). Sin nativo, la relectura de
  un modelo. **La primera carga de cada portada**, Brotli q11, antes, con el alemán en borrador y
  `live`: `/` 253.200 → 253.232 → 253.258, `/es` 254.495 → 254.506 → 254.579, `/pt-br` 254.697 →
  254.707 → 254.907, `/ar` 278.052 → 278.110 → 278.190, `/fr` 255.406 → 255.372 → 255.528 (472
  bytes bajo 250 KiB), `/it` 254.566 → 254.615 → 254.558, `/de` 254.957 → 254.953.
  **Siguiente idioma propuesto: el ruso**, el siguiente de L8 con el criterio del dueño (AutoCAD
  localizado): «автокад» es el término mayor fuera del inglés en la auditoría (1.011 contra
  «autocad gratuit» 100) y Rusia vale 73 en el índice contando solo Google, por delante de Polonia
  (40), con Ucrania y Kazajistán buscando en ruso; cuesta más (cirílico en las palabras clave, y
  Yandex con el 72 % de sus búsquedas). Search Console (28 días al 13/11) sigue dando los clics a
  España y a los países árabes (Egipto 4, Arabia Saudí 2, Yemen 2, Siria, Irak, Palestina) y uno a
  Turquía (posición 2): un idioma `global` también rinde, así que si el dueño amplía el criterio,
  el turco, el vietnamita y el indonesio van antes que el ruso.
- DXF fase 4, los tipos de línea del dibujo: hecha y publicada el 13/11/2026 (`4240632d`; L7, la
  excepción, por orden del dueño). La tabla LTYPE por dibujo, el texto de los complejos, Cargar en
  -LINETYPE, tLíneas en PURGE, Escalatl en CHPROP, la escala de cada objeto y CELTSCALE
  (`docs/next-dxf.md`, fase 4, punto 4). En producción, un DXF de AutoCAD con ACAD_ISO02W100 y
  HIDDEN2 abierto en `/draw` dibuja sus guiones; IndexNow recibió las 897 URLs del sitemap (200);
  ninguna página nueva, así que la cola de §7 no cambia. Cambian, en los siete idiomas, las
  páginas de comando de LINETYPE (con Load y una pregunta nueva, «How do I load a linetype in
  AutoCAD?»), PURGE, CHPROP, LTSCALE y PROPERTIES, las de abrir y editar un DXF y la diferencia
  «Six linetypes in every drawing». Los títulos no cambian: la sesión no añade términos de
  búsqueda nuevos (LINETYPE ya tenía página por «linetype», y Load es su opción). El FAQ de la
  portada no cambia (no decía nada de los tipos de línea que haya dejado de ser cierto), así que
  no se midió la primera carga de las portadas.
- Ruso (L8): hecho y publicado el 13/11/2026 (`adf9dba1` a `4085ea00`, y `25436ced`;
  `docs/plans/ru-language.md`, `docs/i18n/ru.md`; el push, la comprobación en producción, IndexNow,
  la cola de §7 y las fichas de AlternativeTo y SaaSHub, por la sesión a petición del dueño: §7,
  punto 11). El paquete de idioma instalado en el AutoCAD del dueño y la 2027.1 otra vez; la
  consola lee su entrada como Windows-1252, así que una sonda rusa corre como guion UTF-8
  (`runacc.sh`); el lenguaje de comandos de la consola rusa (426 sondas: ОТРЕЗОК, ПОДОБИЕ, ОБРЕЗАТЬ;
  FROM es `ОТ` aparte), y el sitio con «Команда ОБРЕЗАТЬ (TRIM) в AutoCAD». Lo que no encajó,
  corregido en el sistema: una palabra clave que falta en `promptKeywords` se escribe con la tabla
  de palabras clave del idioma, nunca en inglés; el `nXП` de ZOOM con П cirílica; el presupuesto de
  un catálogo en una escritura de dos bytes por letra (1,6 veces el inglés). Sin nativo, la
  relectura de un modelo. **La primera carga de cada portada**, Brotli q11, antes y con el ruso en
  borrador: `/` 253.278 → 253.333, `/es` 254.660 → 254.664, `/pt-br` 254.807 → 254.912, `/ar`
  278.236 → 278.173, `/fr` 255.550 → 255.457 (543 bytes bajo 250 KiB), `/it` 254.671 → 254.705,
  `/de` 254.981 → 254.957; `/ru` 288.456, bajo el presupuesto nuevo de 285 KiB para una escritura
  con dos fuentes (Inter y Geist Mono en cirílico). Ya `live`, «Русский» y ПОДОБИЕ en las demás
  portadas les hacían bajar los subconjuntos cirílicos (31,6 KB más cada una, por encima de su
  presupuesto): `25436ced` les da la fuente del sistema, como al nombre árabe. Con él, `live`: `/` 253.399,
  `/es` 254.712, `/pt-br` 254.887, `/ar` 278.284, `/fr` 255.633 (367 bytes bajo 250 KiB), `/it`
  254.757, `/de` 255.093, `/ru` 288.538 (3.302 bajo 285 KiB); solo `/ru` baja las caras
  cirílicas. **Siguiente**, por
  orden del dueño: lo que quede de la fase 4 del DXF (`docs/next-dxf.md`), y después otro idioma.
- Cuña (un MCP): investigación, prototipo y brief hechos el 15/11/2026, sin publicar
  (`docs/next-mcp.md`, `scripts/mcp/server.ts`). No es contenido ni funcionalidad del sitio: nada
  cambia en producción ni en la cola de §7. Lo que toca a la visibilidad: el directorio de
  conectores de Claude da un enlace seguido a la web y pide un servidor remoto; CADCraft (por las
  fechas, el de Bing en §2.2) tiene ya un MCP de comandos de AutoCAD. Un lanzamiento del MCP iría detrás del
  calendario de L5, que no se mueve. **Siguiente**, sin cambios: lo que quede de la fase 4 del
  DXF (`docs/next-dxf.md`), y después otro idioma.
- Polaco (L8): hecho y publicado el 17/11/2026 (`71cf4bfb`, `04deda37` y el commit que lo pasa a
  `live`; `docs/plans/pl-language.md`, `docs/i18n/pl.md`). El paquete de idioma instalado en el
  AutoCAD del dueño y la 2027.1 otra vez; el lenguaje de comandos de la consola polaca (434
  sondas: LINIA, ODSUŃ, UTNIJ; `U` es `C`, `O` es OKRĄG y `U` es ŁUK; FROM es `OD`, el alias de
  ODSUŃ, como el `ОТ` ruso; -OBIEKT toma `KOŃ` aunque su propio listado escribe `Kon`), los
  conmutadores, la lectura polar y el ViewCube vistos en el escritorio («<Skok włącz>»,
  «Biegunowy: 3.5966 < +Z», GÓRA, Pn), y el sitio con lo que se busca en polaco («Darmowy program
  CAD online z poleceniami AutoCAD», «Polecenia AutoCAD po polsku i angielsku», «Polecenie ODSUŃ
  (OFFSET) w AutoCADzie», «ćwiczenia», «w AutoCADzie»). Lo que no encajó, corregido en el
  sistema: las letras polacas son Latin Extended-A, que `next/font` sirve en un fichero de 85 KB
  de Inter y otro de 14,7 KB de Geist Mono; una cara de solo las 16 letras (8,9 KB) va delante
  de Inter en las páginas polacas, y Google nunca se descarga (`SCRIPT` gana `latin-ext`); el
  test de abreviaturas de los catálogos leía la etiqueta de una palabra clave como su id; la
  consola desmintió cuatro alias del `acad.pgp` (`WT`, `ODLUW`, `D`, `DDUNITS`). Sin nativo, la
  relectura de un modelo (unas 575 correcciones). **La primera carga de cada portada**, Brotli
  q11, con el polaco en borrador y `live`: `/` 253.712 → 253.649, `/es` 254.981 → 255.044,
  `/pt-br` 255.135 → 255.316, `/ar` 278.414 → 278.668, `/fr` 255.821 → 255.901 (99 bytes bajo
  250 KiB: el siguiente cambio de la portada francesa tiene que medirse), `/it` 254.957 →
  254.940, `/de` 255.228 → 255.499, `/ru` 288.763 → 288.889, `/pl` 265.037 → 265.093 (bajo los 275
  KiB de una escritura con su fuente). Publicado el 17/11 con el permiso del dueño: el push,
  IndexNow y la cola de §7 rehecha con `/pl` (§7, 17/11); quedan las fichas de AlternativeTo y
  SaaSHub, del dueño. La tanda de indexación del 17/11 no tocaba al empezar la sesión (cuota
  hasta las 19:51 UTC). **Siguiente idioma propuesto: el checo** (localizado, `cs-CZ`; su paquete
  está en la misma lista que el polaco, y su latin-ext se suma a la cara de las letras), alternando
  con lo que quede de la fase 4 del DXF.
- Checo (L8): hecho y publicado el 17/11/2026 (`cf27f512`, `a6e1a4d6` y el commit que lo pasa
  a `live`; `docs/plans/cs-language.md`, `docs/i18n/cs.md`). El paquete de idioma instalado en el
  AutoCAD del dueño, con su permiso, y la 2027.1 otra vez; el lenguaje de comandos de la consola
  checa (433 sondas: ÚSEČKA, EKVID, OŘEŽ; `U` es ÚSEČKA y `Z` deshace; FROM es `ODBODU`, que en
  `Příkaz:` no choca con nada; RECTANG es `OBD`, con `OBDÉLNÍK`, el título de la ayuda), los
  conmutadores, la lectura polar y el ViewCube vistos en el escritorio («<Uchop ano>», «Polárně:
  2.2178 < +Z», SHORA, S, V, J, Z), y el sitio con lo que se busca en checo («CAD online zdarma s
  příkazy AutoCADu», «Příkazy AutoCADu česky a anglicky», «Příkaz EKVID (OFFSET) v AutoCADu»,
  «cvičení», «v AutoCADu»). Lo que no encajó, corregido en el sistema: la cara de las letras gana
  las 18 checas (Inter 7.680 bytes, Geist Mono 5.136) y se llama `*-letters-*`; el menú de
  SPLINEDIT de una spline cerrada declara otras palabras que el de una abierta
  (`promptKeywords.splineditOptionClosed` en todos los idiomas, y `locales.test.ts` lo lee por su
  id); el polaco imprimía dos veces el relleno de LIST en `listBulge`. Sin nativo, la relectura de
  un modelo (unas 440 correcciones). **La primera carga de cada portada**, Brotli q11, con el
  checo en borrador y `live`: `/` 253.853 → 253.753, `/es` 255.131 → 255.151, `/pt-br` 255.342 →
  255.393, `/ar` 278.700 → 278.725, `/fr` 256.046 → 255.937, `/it` 255.122 → 255.206, `/de`
  255.475 → 255.522, `/ru` 288.915 → 289.132, `/pl` 269.009 → 269.034, `/cs` 268.978 → 268.870
  (bajo los 275 KiB de una escritura con su fuente). `/fr` pasaba 46 bytes de 250 KiB ya con el
  checo en borrador, con esta medida (cada respuesta hasta la red en reposo, Brotli q11), y 67 en
  `live`: el rango de la cara de las letras en uno (`U+0104-017E`) y «Čeština» en la regla del
  ruso lo dejan 63 bytes por debajo; el siguiente cambio de la portada francesa tiene que medirse.
  Publicado el 17/11 por el dueño (el push de las 18:37, hasta `315c66cd`, con la fase 4 del DXF
  de ese día); la cola de §7, rehecha con `/cs` el 18/11 (§7); IndexNow y las fichas de
  AlternativeTo y SaaSHub, del dueño. La
  tanda de indexación del 17/11 no tocaba al empezar la sesión (cuota hasta las 19:51 UTC), ni la
  activación del cierre de conversaciones terminadas (hecha el 19/11). **Siguiente**, por orden del dueño:
  lo que quede de la fase 4 del DXF (`docs/next-dxf.md`: los degradados y el punto 7), y después
  otro idioma (el húngaro: `hu-HU` está en la misma lista de paquetes, y su ő ű, también de Latin
  Extended-A, entran en la cara de las letras).
- DXF, fase 4 (sesión del 17/11/2026, publicada ese día; `docs/next-dxf.md`, puntos 6b y 7): los
  degradados de los sombreados (los 144 de 6 muestras: dibujados como los traza AutoCAD, medidos
  píxel a píxel en sus trazados, guardados por DXFOUT desde 2004 y en 2000 como el suyo), de paso
  los objetos invisibles de un DXF (60 1, los estados ocultos de los bloques dinámicos, 13.793 en
  43 muestras) sin abrir, y 3DFACE con la cara 3D (las 30 de 8 muestras y 1 de otro programa).
  Muestras sin nada fuera, de 135 a 148 de 154; ficheros de otros, de 572 a 573 de 577. Las
  páginas «abrir DXF online», en los diez idiomas, ya no cuentan los degradados ni las caras 3D
  entre lo que queda fuera. La portada no cambia (ni sus mensajes ni lo que carga). Publicado el
  17/11 por el dueño, con el checo (el push de las 18:37, hasta `315c66cd`); la tanda de indexación del 17/11
  no tocaba en toda la sesión (cuota hasta las 19:51 UTC), ni la activación del cierre de
  conversaciones terminadas (desde el 18/11; hecha el 19/11). **Siguiente**, por orden del dueño:
  el húngaro (L8, hecho el 19/11), y después lo que queda del punto 7 (WIPEOUT, IMAGE, TABLE,
  MULTILEADER…).
- Húngaro (L8): hecho el 19/11/2026, publicado el 21/11 (`580b4d03`, `209f1f08` y el commit que lo pasa
  a `live`; `docs/plans/hu-language.md`, `docs/i18n/hu.md`). El paquete de idioma instalado en el
  AutoCAD del dueño, con su permiso, y la 2027.1 otra vez; el lenguaje de comandos de la consola
  húngara (454 sondas: VONAL, PÁRH, METSZ; `P` es PÁRH, `T` deshace aunque el `acad.pgp` se la dé
  a TOL; FROM es `PONTTÓL`; RECTANG es `TÉGL`, con `TÉGLALAP`; las palabras de -OSNAP leídas bit a
  bit de OSMODE: VÉG, FEL, KÖZ…), los conmutadores, la lectura polar y el ViewCube vistos en el
  escritorio («<Raszter Be>», «Poláris: 6.3230 < +Z», FELÜL, É, K, D, NY), y el sitio con lo que
  se busca en húngaro («Ingyenes online CAD program AutoCAD parancsokkal», «AutoCAD parancsok
  listája magyarul és angolul», «AutoCAD PÁRH (OFFSET) parancs», «gyakorló feladat»,
  «AutoCAD-ben»). Lo que no encajó, corregido en el sistema: la cara de las letras gana ő ű Ő Ű;
  `/fr` ya pasaba 28 bytes de 250 KiB con el húngaro en borrador y 262 en `live` (cada idioma
  `live` suma unos 230 bytes a cada portada): fuera `og:locale:alternate` (nombra los idiomas de
  *esta* URL; aquí cada idioma tiene la suya, que da `hreflang`) y `direction="ltr"` de cada SVG,
  ahora una regla de `marketing.css` para las páginas de derecha a izquierda; el botón de la
  cabecera, «Rajzolás». Sin nativo, la relectura de un modelo. **La primera carga de cada
  portada**, Brotli q11, con el húngaro en borrador y `live`: `/` 253.842 → 253.802, `/es` 255.023
  → 255.026, `/pt-br` 255.506 → 255.379, `/ar` 278.776 → 278.707, `/fr` 256.028 → 255.879 (121
  bytes bajo 250 KiB), `/it` 255.243 → 255.145, `/de` 255.602 → 255.491, `/ru` 289.084 → 288.971,
  `/pl` 270.020 → 269.877, `/cs` 269.750 → 269.680, `/hu` 270.398 → 270.357. **Publicado** el
  21/11 con el export estático (el push de las 09:20, hasta `0f86c6ad`); después IndexNow, y las fichas de AlternativeTo y SaaSHub, del dueño; la cola de §7 ya pesa
  `/hu` (0,03), y el sitemap publicado la trae. **Siguiente**, por orden del dueño:
  lo que queda del punto 7 de la fase 4 del DXF (WIPEOUT, IMAGE, TABLE, MULTILEADER…), y después
  otro idioma (el japonés, `global`).
- DXF, punto 7 de la fase 4 (WIPEOUT): hecho el 19/11/2026, publicado el 21/11 (`docs/next-dxf.md`).
  Las páginas «abrir DXF online» y «editar DXF online», en los once idiomas, cuentan las coberturas
  entre lo que se abre y ya no entre lo que queda fuera; el índice de comandos tiene WIPEOUT en
  cada idioma; la portada no cambia. **Siguiente**, por orden del dueño: lo que queda del punto 7
  (IMAGE, TABLE, MULTILEADER…) y otro idioma (el japonés, `global`), alternando.
- DXF, punto 7 de la fase 4 (IMAGE): hecho el 19/11/2026, publicado el 21/11 (`docs/next-dxf.md`). Las
  páginas «abrir DXF online» y «editar DXF online», en los once idiomas, ya no cuentan las imágenes
  entre lo que queda fuera: se abren como AutoCAD abre una cuyo fichero no encuentra (su marco y
  su ruta) y se vuelven a guardar; la portada no cambia. **Siguiente**, por orden del dueño: lo que
  queda del punto 7 (TABLE, MULTILEADER…) y otro idioma (el japonés, `global`), alternando.
- DXF, punto 7 de la fase 4 (la tabla, ACAD_TABLE): hecha el 19/11/2026, publicada el 21/11
  (`docs/next-dxf.md`). Las páginas «abrir DXF online» y «editar DXF online», en los once
  idiomas, ya no cuentan las tablas entre lo que queda fuera: se abren con sus celdas y su
  estilo, se dibujan como AutoCAD las dibuja y se vuelven a guardar; la portada no cambia.
  **Siguiente**, por orden del dueño: lo que queda del punto 7 (MULTILEADER, XLINE…) y otro idioma
  (el japonés, `global`), alternando.
- DXF, punto 7 de la fase 4 (MULTILEADER): hecho el 19/11/2026, publicado el 21/11 (`docs/next-dxf.md`).
  Las páginas «abrir DXF online» y «editar DXF online», en los once idiomas, ya no cuentan las
  directrices múltiples entre lo que queda fuera: se abren con sus directrices, su texto o
  bloque y su estilo, se dibujan como AutoCAD las dibuja y se vuelven a guardar; la nota de
  LEADER dice que se abren y guardan, sin el comando MLEADER; la portada no cambia.
  **Siguiente**, por orden del dueño: otro idioma (el japonés, `global`), y después lo que queda
  del punto 7 (XLINE, RAY…), alternando.
- Japonés (L8): hecho el 20/11/2026, publicado el 21/11 (`docs/plans/ja-language.md`, `docs/i18n/ja.md`).
  `global`, como pidió el dueño, comprobado antes en los archivos de Autodesk (el paquete abierto,
  sin instalar): AutoCAD japonés conserva los nombres de comando, los alias y las letras de opción
  ingleses y escribe sus solicitudes en japonés (`[元に戻す(U)]`), que `/ja/draw` muestra en inglés:
  la página de diferencias lo dice en los doce idiomas. La interfaz con las palabras del AutoCAD
  japonés por id; el sitio, las páginas «Use», las 101 notas y los 12 ejercicios escritos desde lo
  que se busca en Japón («cad 無料 ブラウザ», «autocad コマンド 一覧», «dxf ビューア»); la fuente del
  sistema (ninguna web), la tarjeta con Noto Sans JP recortada y el IME arreglado para todos los
  idiomas. Una segunda lectura por un modelo; la de un hablante nativo, pendiente. De paso, el FAQ
  ya no cuenta las directrices múltiples y las tablas entre lo que un DXF deja fuera.
  **Siguiente**, por orden del dueño: lo que queda del punto 7 del DXF (XLINE, RAY…), y después
  otro idioma (el coreano o el chino, `global`), alternando.
- DXF, punto 7 de la fase 4 (XLINE y RAY): hechos el 20/11/2026, publicados el 21/11
  (`docs/next-dxf.md`), las dos entidades y sus comandos, con su página `/docs/commands/xline` y
  `/ray` en los doce idiomas (dos URL nuevas por idioma: 24, a la cola de indexación de §7 cuando
  el dueño publique). Las páginas «abrir DXF online», en los doce idiomas, ya no cuentan las líneas
  auxiliares y los rayos entre lo que queda fuera; «editar DXF online» y la portada no cambian.
  **Siguiente**, por orden del dueño: otro idioma (el coreano o el chino, `global`), y después lo
  que queda del punto 7 (MINSERT…), alternando.
- Coreano (L8): hecho el 20/11/2026, publicado el 21/11 (`docs/plans/ko-language.md`, `docs/i18n/ko.md`).
  `global`, como pidió el dueño, comprobado antes en los archivos de Autodesk (el paquete abierto,
  sin instalar): AutoCAD coreano conserva los nombres de comando, los alias y las letras de opción
  ingleses y escribe sus solicitudes en coreano (`[명령 취소(U)]`), que `/ko/draw` muestra en inglés:
  la página de diferencias lo dice en los trece idiomas. La interfaz con las palabras del AutoCAD
  coreano por id; el sitio, las páginas «Use», las 103 notas y los 12 ejercicios escritos desde lo
  que se busca en Corea en Google y Naver («무료 캐드», «캐드 웹», «오토캐드 명령어», «캐드 연습도면»,
  «dxf 뷰어»; cada comando por su palabra de la cinta y por su nombre inglés en hangul: «캐드
  오프셋», «오토캐드 간격띄우기»); las fuentes del sistema (ninguna web), la tarjeta con Noto Sans KR
  recortada y `keep-all`. Una segunda lectura por un modelo, con cada palabra de opción cotejada
  con las tablas; la de un hablante nativo, pendiente. Medido: ninguna portada pasa de su
  presupuesto y `/fr` queda a unos 270 bytes, así que el chino necesitará el siguiente recorte.
  Unas 130 URL nuevas (`/ko` y sus páginas) entran en la cola de §7 cuando el dueño publique, a
  0,22. **Siguiente**, por orden del dueño: lo que queda del punto 7 del DXF (MINSERT…), y después
  el chino (`global`), alternando.
- DXF, punto 7 de la fase 4 (MINSERT): hecho el 21/11/2026, sin publicar (`docs/next-dxf.md`): el
  comando y su objeto, con su página `/docs/commands/minsert` en los trece idiomas (trece URL
  nuevas, a la cola de §7 cuando el dueño publique), para «comando minsert autocad» y «how to
  explode minsert block» (la auditoría: su respuesta, que no se puede, ni en AutoCAD). Las páginas
  «abrir DXF online» y «editar DXF online» no cambian: nunca contaron MINSERT entre lo que queda
  fuera. **Siguiente**, por orden del dueño: el chino (`global`), y después lo que queda del punto
  7 (los colores índice, las sustituciones DSTYLE, la malla), alternando.
- Chino simplificado (L8): hecho el 22/11/2026, sin publicar (`docs/plans/zh-CN-language.md`,
  `docs/i18n/zh-CN.md`). `zh-CN` en `/zh-cn`, decidido en la investigación como pedía el dueño:
  China continental, el mayor mercado de AutoCAD, con Baidu y Bing (que ya nos indexa), y Singapur
  y Malasia con Google; el tradicional (`zh-TW`, Taiwán y Hong Kong) queda como idioma aparte.
  `global`, comprobado antes en los archivos de Autodesk (el paquete abierto, sin instalar): AutoCAD
  chino conserva los nombres de comando, los alias y las letras de opción ingleses y escribe sus
  solicitudes en chino (`[放弃(U)]`), que `/zh-cn/draw` muestra en inglés: la página de diferencias
  lo dice en los catorce idiomas. La interfaz con las palabras del AutoCAD chino por id; el sitio,
  las páginas «Use», las 104 notas y los 12 ejercicios escritos desde lo que se busca en China en
  Baidu y Google («在线cad», «cad网页版», «cad快捷键命令大全», «cad偏移命令快捷键», «cad练习图»,
  «dxf在线查看»); cada comando con la palabra de su cinta («AutoCAD OFFSET（偏移）命令», y las tres
  palabras que AutoCAD chino da a dos comandos: 拉伸, 缩放, 旋转). Las fuentes chinas del sistema y
  ninguna japonesa, la tarjeta con Noto Sans SC recortada. Una segunda lectura por un modelo, con
  sus correcciones en todos los ficheros y cada palabra de opción cotejada con las tablas; la de un
  hablante nativo, pendiente. **El recorte que hacía falta**: con el chino en borrador `/fr` ya
  pasaba 9 bytes de 250 KiB; los SVG de las figuras van ahora con comillas simples
  (`inlineSvg`), y Brotli encuentra la copia del payload del router en la del HTML: unos 1,7 KB
  menos en cada portada, `/fr` en 254.200 (1.800 bajo su presupuesto) con el chino `live`. Sin
  comprobar: el acceso desde China continental (Cloudflare sin red en China), y las herramientas
  para webmasters de Baidu, que necesitan una cuenta del dueño. Unas 129 URL nuevas (`/zh-cn` y sus
  páginas) entran en la cola de §7 cuando el dueño publique, a 0,14. **Siguiente**, por orden del
  dueño: lo que queda del punto 7 del DXF (los colores índice, las sustituciones DSTYLE, la malla),
  y después otro idioma (el chino tradicional, o ampliar el criterio de L8: decisión del dueño),
  alternando.
- Chino tradicional (L8): hecho el 22/11/2026, sin publicar (`docs/plans/zh-TW-language.md`,
  `docs/i18n/zh-TW.md`). `zh-TW` en `/zh-tw`: Taiwán y Hong Kong, con Google. `global`, comprobado
  antes en el paquete taiwanés de AutoCAD 2027 (abierto con 7zz, sin ejecutar nada): conserva los
  nombres de comando, los alias y las letras de opción ingleses y escribe sus solicitudes en el
  chino de Taiwán (`[退回(U)]`), que `/zh-tw/draw` muestra en inglés: la página de diferencias lo
  dice en los quince idiomas. La interfaz con las palabras del propio paquete por id (ax26res,
  acappres, acad.cuix, los diálogos de tareas), nunca las del simplificado convertidas: 物件, 性質,
  掣點, 鏡射, 填充線, 聚合線, 指令; y Taiwán separa lo que el continente junta (STRETCH 拉伸 y EXTRUDE
  擠出, SCALE 比例 y ZOOM 縮放, ROTATE 旋轉 y REVOLVE 迴轉). El sitio, las páginas «Use», las 104
  notas y los 12 ejercicios escritos desde lo que se busca en Taiwán y Hong Kong («線上cad», «cad
  指令大全», «cad 偏移指令», «cad 練習圖», «dxf 線上 檢視»). Las fuentes del sistema en chino
  tradicional, la tarjeta con Noto Sans TC recortada. Una segunda lectura por un modelo, con sus
  correcciones; la de un hablante nativo, pendiente. Sin recorte: `/fr` queda en 254.407 bytes,
  1.593 bajo sus 250 KiB. Unas 129 URL nuevas entran al final de la cola de §7 cuando el dueño
  publique. **Siguiente**, por orden del dueño: la fase 5 del DXF, y otro idioma solo si el dueño
  amplía el criterio de L8 (persa, vietnamita, indonesio), alternando.
- L8, vietnamita: el dueño amplió el criterio el 2/12/2026 y dejó el idioma a elección; el
  vietnamita, tercero de la auditoría y el primero `global` que se puede tomar ya (el persa espera
  el acceso desde Irán y las sanciones). Investigado y planeado el 2/12 (`docs/plans/vi-language.md`):
  sin AutoCAD ni ayuda de Autodesk en vietnamita, la interfaz con las palabras de los cursos
  vietnamitas de AutoCAD, marcadas como las del árabe; una fuente de sus letras sola (las de Inter
  están en `latin-ext`, que costaría 85 KB a cada página); las búsquedas, «vẽ cad online», «lệnh
  offset trong cad», «các lệnh cơ bản trong cad», «bài tập autocad 2d», «mở file dxf online».
  Borrador en `/vi` el 2/12 (fases 1 a 5): los tres catálogos, las páginas «Use», las 104 notas y
  los 12 ejercicios, por nueve agentes con un brief y una pasada de coherencia; falta la fase 6
  (medir, la segunda lectura, `live`).
- L8, indonesio: el dueño pidió otro idioma en la misma sesión (2/12/2026); el indonesio, quinto de
  la auditoría y el siguiente que se puede tomar ya (el persa sigue esperando lo de Irán, el turco
  necesita letras de `latin-ext`). Investigado y planeado el 3/12 (`docs/plans/id-language.md`):
  sin AutoCAD en indonesio, la interfaz con las palabras de los módulos y cursos indonesios, que
  dejan en inglés más órdenes que los vietnamitas (Offset, Trim, Fillet, Array); alfabeto latino
  básico, sin fuente propia; las búsquedas, «perintah dasar autocad», «cara trim di autocad»,
  «latihan autocad 2d», «denah rumah autocad», «membuka file dxf online». Pasa a `live` con el
  vietnamita.
  Borrador en `/id` el 3/12 (fases 1 a 5), como el vietnamita: nueve agentes y una pasada de
  coherencia (Join «Sambungkan» aparte de Union «Gabungkan», la cota Aligned «Miring» aparte del
  snap Parallel «Sejajar»).
- L8, vietnamita e indonesio `live` el 3/12/2026, juntos (fase 6: una segunda lectura por un modelo
  y sus correcciones, el navegador, la medida): ningún recorte; `/fr` queda en 254.969 bytes, 1.031
  bajo sus 250 KiB, así que el siguiente idioma `live` necesitará uno. Sus URL entran al final de
  la cola de §7 cuando el dueño publique; sin revisión nativa todavía (`docs/i18n/vi.md`,
  `docs/i18n/id.md`).
- L8, turco: por encargo del dueño (9/12/2026). Investigado y planeado el 9/12
  (`docs/plans/tr-language.md`): sin AutoCAD ni ayuda de Autodesk en turco, `global`; la interfaz
  con las palabras de los módulos MEGEP y los cursos turcos; sus cinco letras de Latin Extended-A
  (Ğ ğ İ Ş ş) entran en la cara de letras del polaco, el checo y el húngaro (9.244 y 6.448 bytes,
  medidos; una cara propia añadiría `@font-face` al CSS de todas las landings); la I con punto
  que teclea el Bloq Mayús turco (`LİNE`) se lee como I, aunque la consola de AutoCAD 2027 la
  rechaza, por petición del dueño; las búsquedas, «autocad offset komutu ne işe yarar», «autocad
  komutları ve anlamları», «autocad çizim örnekleri», «dxf dosyası açma online», «online cad çizim».
  Borrador en `/tr` el 9/12 (fases 1 a 5): los tres catálogos, las páginas «Use», las 104 notas y
  los 12 ejercicios, por diez agentes con un brief y un glosario de los cursos (Ankara, MEGEP,
  İTÜ) y tres de coherencia; `/tr` y `/tr/draw` bajan las dos caras latinas y las de letras, nunca
  el Latin Extended de Google. `live` el 10/12 (fase 6): una segunda lectura por un modelo, con sus
  38 correcciones (la cara de un sólido, «yüz», no «yüzey»), el navegador y la medida, sin
  recorte: `/fr` queda en 255.479 bytes, 521 bajo sus 250 KiB, así que el siguiente idioma `live`
  necesitará uno; `/tr` 270.626. Sus URL entran al final de la cola de §7 cuando el dueño publique;
  sin revisión nativa todavía (`docs/i18n/tr.md`).
- L8, tailandés: el dueño pidió el 9/12/2026 el idioma de más demanda entre el tailandés, el
  ucraniano y el neerlandés (el persa espera su decisión sobre Irán; el turco, otra sesión a la
  vez). Medido el 9/12 con el método de la auditoría (`docs/plans/th-language.md`): el tailandés,
  208 sugerencias en tailandés para todas las intenciones, las órdenes sobre todo («คำสั่ง autocad
  ทั้งหมด», «คำสั่ง offset autocad»), Tailandia 133 en el índice; el ucraniano, 32, y Ucrania busca
  en ruso, que ya sirve `/ru` (sus 1.733 impresiones en Search Console son consultas rusas); el
  neerlandés busca las órdenes en inglés. `global`, como el vietnamita: sin AutoCAD ni ayuda en
  tailandés. Una cara propia, Anuphan (18,9 KB, la única que cabe en los 275 KiB; Noto Sans Thai,
  26,9 KB, no); el corte de palabras lo hacen los navegadores y, en la tarjeta, `Intl.Segmenter`;
  la tarjeta necesita sus marcas de tono altas aparte, porque Satori no apila marcas.
  Borrador en `/th` el 10/12 (fases 1 a 5): los tres catálogos, las páginas «Use», las 104 notas y
  los 12 ejercicios, por nueve agentes con un glosario de los cursos tailandeses (el libro de
  AutoCAD de la Universidad Suranaree) y una pasada de coherencia; la cara Anuphan y la de la
  tarjeta, con sus marcas colocadas. Falta la fase 6 (medir con el turco ya `live`, el recorte que
  pida `/fr`, la segunda lectura, `live`). `live` el 10/12 (fase 6): una segunda lectura por un
  modelo, con sus correcciones (el ángulo de relleno del array polar, «rellenar» por «abarcar»), el
  navegador y la medida; `/fr` quedaba a 392 bytes de sus 250 KiB y dos recortes del tablero de
  órdenes (una clase por orden, ahora una utilidad o una regla de la lista) lo dejan a 726; `/th`
  274.378, 7.222 bajo sus 275 KiB. Sus URL entran al final de la cola de §7 cuando el dueño
  publique; sin revisión nativa todavía (`docs/i18n/th.md`).
- L8, hebreo: el dueño pidió el 12/12/2026 el siguiente idioma por demanda, midiendo al menos el
  rumano, el griego, el hebreo, el hindi, el malayo y el sueco y cualquiera con señales en Search
  Console (fuera, el persa, que espera su decisión sobre Irán, y el ucraniano y el neerlandés,
  medidos el 9/12). Medido el 12/12 con el método de la auditoría (`docs/plans/he-language.md`; los
  datos en `~/seo-data/raw-2026-12-12/`), doce idiomas y 309 semillas: el hebreo, 177 sugerencias
  en hebreo (6,1 por semilla; el tailandés, 5,3) para todas las intenciones, y una sexta parte de
  las búsquedas de AutoCAD de Israel se teclea en hebreo («אוטוקאד», 11 frente a 64 de «autocad»),
  donde los modificadores propios de Grecia, Rumanía, Suecia y Malasia no pasan de 0,2; y es el
  único con una consulta en su idioma en Search Console, «רשימת פקודות אוטוקאד» (27 impresiones,
  posición 74). El griego, segundo (140); el rumano, el que más sugerencias de órdenes tiene (14),
  sin nada en Trends; el sueco, el malayo y el búlgaro, dibujo genérico; el hindi, el bengalí, el
  urdu y el filipino buscan en inglés o en letra latina. `global`, como el árabe y el tailandés:
  sin AutoCAD ni ayuda en hebreo; de derecha a izquierda, como el árabe; una cara propia, Noto Sans
  Hebrew (12,3 KB), y `/he` quedaría hacia 268 KB, dentro de sus 275 KiB.
  Borrador en `/he` el 12/12 (fases 1 a 5): los tres catálogos, las páginas «Use», las 104 notas y
  los 12 ejercicios, por diez agentes con un brief y un glosario de los cursos israelíes
  (Architectov, un cuaderno de ingeniería civil, la Academia de la Lengua Hebrea, el estilo de
  Microsoft) y una pasada de coherencia; la tarjeta, con cada palabra hebrea en orden visual, pues
  Satori solo invierte el árabe. El recorte de `/fr`, que ya pasaba 400 bytes de sus 250 KiB desde
  next 16.5.1 (11/12): las caras latinas de Inter y Geist Mono, nuestras, con el eje de peso
  recortado a 400–700 (−20,7 KB en cada portada; `/fr` 235.600), tras ver que quitar clases del
  tablero de órdenes daba unos 140 bytes, el ruido de una compilación. `live` el 12/12 (fase 6):
  una segunda lectura por un modelo, con sus correcciones (TRIM y EXTEND «hasta los extremos» de
  otros por «hasta donde los encuentran»; Revolve «הסבה», «conversión», por «סיבוב»), el navegador y
  la medida: `/fr` 235.543 (20.457 bajo sus 250 KiB), `/he` 247.233. Sus URL entran al final de la
  cola de §7 cuando el dueño publique; sin revisión nativa todavía (`docs/i18n/he.md`).
- L8, griego: el dueño pidió el 12/12/2026 el siguiente idioma por demanda, el griego, segundo en
  la medida de ese día (no se miden otra vez los doce). Las semillas de sus títulos, como las del
  hebreo: 73 más para Grecia y Chipre (`seeds-el-2.json`, `autocomplete-el-2.jsonl`,
  `in-language-el-2.json` en `~/seo-data/raw-2026-12-12/lang-demand/`); con las 29 de la primera
  tanda, 351 sugerencias en griego en Grecia, 27 de órdenes («εντολή offset autocad», «βασικές
  εντολές autocad»), 44 de DXF («πώς ανοίγω αρχείο dxf»), 17 de ejercicios («ασκήσεις autocad
  2d»), las coordenadas («πολικές συντεταγμένες autocad») y la planta («σχεδίαση κάτοψης online»);
  ninguna consulta griega en Search Console (Grecia 346 impresiones, Chipre 59). `global`, como el
  árabe y el hebreo: ni `el-GR` entre las 14 culturas de AutoCAD 2027 ni carpeta `GRE` en su ayuda
  (404 en 2025, 2026 y 2027). Inter tiene griego y Geist Mono no: la cara, el subconjunto griego de
  Inter recortado a 400–700 como las latinas (12.468 bytes, donde el de Google pesa 18.908), delante
  de Inter y Geist Mono solo en las páginas griegas; `/el` quedaría hacia 250 KB, dentro de sus 275
  KiB (`docs/plans/el-language.md`).
  Borrador en `/el` el 12/12 (fases 1 a 5): los tres catálogos, las páginas «Use», las 104 notas y
  los 12 ejercicios, por once agentes con un brief y un glosario de los cursos griegos (los apuntes
  de ΑΠΘ, ΕΜΠ, ΠΑΔΑ y la Universidad de Tesalia, un manual de AutoCAD de un TEI, los libros de
  dibujo de la ΕΠΑΛ, el estilo de Microsoft) y cuatro pasadas de coherencia contra los catálogos;
  la cara griega y la de la tarjeta, cuyo antetítulo pasa a mayúsculas sin tilde. `live` el 12/12
  (fase 6): una segunda lectura por un modelo, con sus correcciones (los sólidos 3D «ακόμη μερικά»,
  «unos cuantos más», por «con soporte aún parcial» en una veintena de páginas; el Fence de TRIM y
  EXTEND; la justificación del texto), el navegador (la portada a 360 px, las pestañas de la cinta a
  1280, las paletas, la tecla muerta del acento en la línea de comandos) y la medida antes y
  después: `/el` 249.353, 32.247 bajo sus 275 KiB; `/fr` 235.717, 20.283 bajo sus 250 KiB; ninguna
  otra portada baja la cara griega. Sus URL entran al final de la cola de §7 cuando el dueño
  publique; sin revisión nativa todavía (`docs/i18n/el.md`).
- L8, rumano: el dueño pidió el 13/12/2026 el siguiente idioma por demanda, el sueco o el rumano,
  terceros tras el hebreo y el griego en la medida del 12/12 (no se miden otra vez los doce), el que
  más buscase órdenes, DXF y tutoriales en su idioma con las semillas de sus títulos completas, como
  las del griego: 73 más para el sueco (Suecia y Finlandia) y 68 para el rumano (Rumanía y Moldavia)
  (`seeds-sv-2.json`, `seeds-ro-2.json`, `autocomplete-sv-2.jsonl`, `autocomplete-ro-2.jsonl` en
  `~/seo-data/raw-2026-12-12/lang-demand/`), leídas con las del 12/12 por `sv-ro-strict.py`, más
  estricto que `classify.py` («comanda» es también un pedido de mensajería; «rita online», el
  registro de Tanzania). En Rumanía, 225 sugerencias en rumano, 36 de órdenes («comanda offset
  autocad», «comenzi de baza autocad», «comenzi autocad explicate»), 35 de DXF («ce este un fisier
  dxf», «deschide dxf online») y 32 de tutoriales («curs autocad incepatori», «invata autocad pas cu
  pas»): 103; en Suecia, 220, 11 de órdenes (solo la lista, «autocad kommandon»; ninguna por
  nombre), 23 de DXF y otros 32 de tutoriales: 66. Gana el rumano; Rumanía 30 en el índice de la
  auditoría, Suecia 8; ninguna consulta en rumano ni en sueco en Search Console (Rumanía 318
  impresiones y 14 clics, Suecia 510 y 7). `global`, como el griego: ni `ro-RO` entre las 14
  culturas de AutoCAD 2027 ni carpeta `ROM`, `ROU` o `RUM` en su ayuda (404 en 2025, 2026 y 2027,
  como `SVE` y `SWE`). Ă ă Ș ș Ț ț (la coma debajo, nunca la cedilla) faltan en las caras latinas
  recortadas y en la de letras: entran en la de letras, como las del turco; `/ro` quedaría hacia
  253 KB, dentro de sus 275 KiB (`docs/plans/ro-language.md`).
  Borrador en `/ro` el 13/12 (fases 1 a 5): los tres catálogos, las páginas «Use», las 104 notas y
  los 12 ejercicios, por doce agentes con un brief y un glosario de los cursos rumanos (la
  Politécnica de Timișoara, la Universidad Técnica de Iași y su «AutoCAD pentru arhitectură», la de
  Cluj, los currículos moldavos, los libros de desen tehnic, el estilo y la terminología de
  Microsoft) y dos pasadas de coherencia contra los catálogos; las seis letras rumanas en la cara de
  letras (+52 y +72 bytes) y en las de la tarjeta, y un test que prohíbe la cedilla (ş ţ) en todo
  fichero rumano. `live` el 13/12 (fase 6): una segunda lectura por un modelo, con sus correcciones
  (FILLET «no hace falta que dos líneas se encuentren», que decía «no deben encontrarse»; «Sin
  subidas», que decía «nada cargado»; «Enviar a mi ordenador», que pedía enviarlo al del que
  escribe; «încă parțiale» sin concordancia en una veintena de sitios), el navegador (la cinta a
  1280 px, las paletas, la portada a 360 px, donde el botón de la cabecera se partía en dos líneas y
  pasa a «Desenați»; ș, ț y ă por AltGr en la línea de comandos) y la medida antes y después: `/ro`
  251.107, 30.493 bajo sus 275 KiB; `/fr` 235.724, 20.276 bajo sus 250 KiB; las demás portadas, de
  −109 a +192 bytes. Sus URL entran al final de la cola de §7 cuando el dueño publique; sin revisión
  nativa todavía (`docs/i18n/ro.md`).
- 10 Medición: la primera, un mes después del push de 01–02.
