# El uso de Vercel bajo los límites de Hobby — brief

> **Estado:** vigilancia diaria, con el congelado del push (18/11/2026) levantado por el dueño el
> 22/11/2026: la primera sesión de cada día lee el uso de Vercel como dice §2 y anota la lectura en
> §3, y el push es uno al día como mucho, con la palabra del dueño (§4). El proxy de Cloudflare
> (§5) funciona desde el 18/11 a las 00:40. El 20/11 las lecturas de ISR pasaron del millón (§3).
> Desde el 21/11 a las 09:40 el sitio es un export estático en producción, que deja las lecturas
> de ISR de las páginas en cero: la lectura del 22/11 a las 00:45 lo confirmó (cero en 12 h, §3),
> y el 22/11 a las 09:30 el dueño dio su palabra: la zona de Cloudflare aplicada, que reabre el
> sitio a los rastreadores (§5), y el push hasta `43bb8b9b`. El siguiente, el 24/11 a las 08:40,
> hasta `48ce4a75`.

## 1. El problema

El 17/11/2026 el panel de uso (Hobby, ventana móvil de 30 días) estaba en **698.764 de 1.000.000
lecturas de ISR** y **5,34 de 10 GB de Fast Origin Transfer**, las dos subiendo (de ~2K lecturas
al día en octubre a 50–125K al día del 12 al 17/11). En Hobby, pasar un límite deja esa función
parada 30 días: aquí, servir las páginas.

Cada petición que el CDN no tiene en caché se lee del almacén de ISR: una página de la
documentación pesa ~123 KB sin comprimir, unas 15 unidades de lectura y 123 KB de Fast Origin
Transfer. Lo que las disparaba:

- **El prefetch de `Link`**: 17 a 86 peticiones por página de la documentación vista, la mitad
  fallos de caché. Quitado el 17/11 (`e2f71846`), y ESLint lo impide.
- **Los rastreadores de entrenamiento**: `meta-externalagent` (~5.600 peticiones al día) y
  `GPTBot` (~720). Fuera por `robots.txt` el 18/11 (`a500d37e`); tardan hasta 24 h en releerlo.
- **Los despliegues**: cada uno vacía la caché del CDN (10 y 11 pushes el 12 y el 13/11).
- **Cada idioma nuevo**: cambia las ~1.000 páginas de comandos (su fecha en el sitemap), y los
  buscadores las vuelven a leer todas.

## 2. La lectura diaria

Con el Chrome del perfil del dueño (`~/seo-data/scripts/README.md`), la página de uso del
proyecto en el panel de Vercel (equipo ovelillas-projects, proyecto mellowcad, Usage): el total de
**ISR Reads** y de **Fast Origin Transfer**, y la barra del último día completo de cada uno. Las
rutas que más leen, en Observability → ISR (últimas 12 h), y los robots, en Observability → AI
Traffic. La CLI no sirve: en Hobby sus métricas solo cubren 30 minutos.

## 3. Lecturas

| Fecha (hora de España) | ISR Reads (30 d) | Último día completo | Fast Origin Transfer (30 d) | Nota |
| --- | --- | --- | --- | --- |
| 17/11 23:20 | 698.764 | ~76K | 5,34 GB | antes de las medidas |
| 18/11 00:24 | 702.458 | ~125K | — | recién desplegadas las medidas |
| 19/11 00:40 | 779.111 | 18/11 aún incompleto | 5,97 GB | primer día con Cloudflare: abajo |
| 19/11 11:10 | 789.877 | 18/11: ~76K | 6,05 GB | ventana hasta las 03:00: +10,8K en 11 h |
| 20/11 10:40 | **1.005.030** | 19/11: ~50K | 7,9 GB | límite pasado; ventana hasta el 20/11 a las 02:00 |
| 21/11 09:00 | 1M (el proyecto, 864K) | — | **8,14 GB** (el proyecto, 6,63) | ventana hasta el 21/11 a las 00:00; el mismo día, el export estático a producción |
| 22/11 00:45 | el proyecto, 865K | — | el proyecto, 6,63 GB | ventana hasta el 21/11 a las 16:00; Observability, 12 h ya estáticas: **0 lecturas de ISR** |
| 23/11 00:30 | el proyecto, 864K | — | el proyecto, 6,62 GB | ventana hasta el 22/11 a las 16:00, tras el push de las 09:30; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 210K en 30 días |
| 24/11 00:00 | el proyecto, 862K | — | el proyecto, 6,61 GB | ventana hasta el 23/11 a las 16:00, sin push desde el del 22/11; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 213K en 30 días |
| 25/11 10:05 | el proyecto, 859K | — | el proyecto, 6,58 GB | ventana hasta el 25/11 a las 02:00, tras el push del 24/11 a las 08:40; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 222K en 30 días |
| 26/11 08:40 | el proyecto, 857K | — | el proyecto, 6,57 GB | ventana hasta el 26/11 a las 00:00, sin push desde el del 24/11; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 234K en 30 días |
| 27/11 08:35 | el proyecto, 856K | — | el proyecto, 6,56 GB | ventana hasta el 27/11 a las 00:00, tras el push del 26/11 a las 10:46; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 247K en 30 días |
| 28/11 08:45 | el proyecto, 853K | — | el proyecto, 6,54 GB | ventana hasta el 28/11 a las 00:00, tras los cuatro pushes del 27/11; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 259K en 30 días |
| 29/11 13:16 | el proyecto, 849K | — | el proyecto, 6,5 GB | ventana hasta el 29/11 a las 05:00, sin push desde el cuarto del 27/11; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 271K en 30 días |
| 30/11 08:07 | el proyecto, 842K | — | el proyecto, 6,45 GB | ventana hasta el 30/11 a las 00:00, antes del push del 30/11 a las 06:37; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 276K en 30 días |
| 1/12 08:20 | el proyecto, 830K | — | el proyecto, 6,36 GB | ventana hasta el 1/12 a las 00:00, tras el push del 30/11 a las 06:37; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 288K en 30 días |
| 2/12 00:10 | el proyecto, 826K | — | el proyecto, 6,32 GB | ventana hasta el 1/12 a las 16:00, antes del push del 1/12 a las 23:37; Observability, 12 h: **0 lecturas de ISR**; CDN Requests 297K en 30 días |
| 3/12 08:45 | el proyecto, 816K | — | el proyecto, 6,24 GB | ventana del 3/11 al 3/12 a las 00:00, tras el push del 1/12 a las 23:37; Observability: **0 lecturas de ISR**, sin datos; CDN Requests 321K en 30 días |
| 4/12 22:50 | el proyecto, 780K | — | el proyecto, 5,96 GB | ventana del 4/11 al 4/12 a las 14:00, tras el push del 3/12 a las 08:46; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 341K en 30 días |
| 10/12 23:03 | el proyecto, 647K | — | el proyecto, 4,95 GB | ventana del 10/11 al 10/12 a las 15:00, sin push desde el del 5/12 a las 01:12 y justo antes del del 10/12 a las 23:04; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 375K en 30 días |
| 11/12 23:33 | el proyecto, 598K | — | el proyecto, 4,57 GB | ventana del 11/11 al 11/12 a las 15:00, tras el push del 10/12 a las 23:04; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 386K en 30 días |
| 12/12 12:10 | el proyecto, 570K | — | el proyecto, 4,36 GB | ventana del 12/11 al 12/12 a las 04:00, tras el push del 11/12 a las 23:48; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 388K en 30 días |
| 13/12 11:32 | el proyecto, 523K | — | el proyecto, 4 GB | ventana del 13/11 al 13/12 a las 04:00, tras el push del 12/12 a las 13:43; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 398K en 30 días |
| 14/12 00:40 | el proyecto, 480K | — | el proyecto, 3,68 GB | ventana del 13/11 al 13/12 a las 16:00, tras el push del 13/12 a las 12:33; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 399K en 30 días; AI Traffic, 12 h: 725 rastreadores (GPTBot 568) y 1,4K asistentes (PerplexityBot 1,2K) |
| 15/12 09:20 | el proyecto, 396K | — | el proyecto, 3,04 GB | ventana del 15/11 al 15/12 a las 01:00, tras el push del 14/12 a las 00:47; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 402K en 30 días; AI Traffic, 12 h: 172 rastreadores (Amazonbot 143) y 178 asistentes (Claude-User 61, PerplexityBot 58) |
| 16/12 08:40 | el proyecto, 355K | — | el proyecto, 2,73 GB | ventana del 16/11 al 16/12 a las 00:00, sin push desde el del 15/12 a las 09:36; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 415K en 30 días; AI Traffic, 12 h: 1,6K rastreadores (meta-externalagent 1,4K, Amazonbot 167) y 151 asistentes (OAI-SearchBot 64, Claude-User 45) |
| 17/12 12:07 | el proyecto, 215K | — | el proyecto, 1,67 GB | ventana del 17/11 al 17/12 a las 04:00, tras el push del 16/12 a las 11:34; Observability, 12 h: **0 lecturas de ISR**, sin datos; CDN Requests 413K en 30 días; AI Traffic, 12 h: 216 rastreadores (Amazonbot 99, Applebot 97) y 186 asistentes (OAI-SearchBot 71, PerplexityBot 64, Claude-User 37) |

El 19/11 el panel de uso aún cerraba su ventana el 18/11 a las 16:00, así que el ritmo de después
se leyó en Observability (últimas 12 h, todas ya con Cloudflare): **28K unidades de lectura de ISR
y 1,7K peticiones al almacén** (antes 74K y unas 7,4K), y 2,7K peticiones al CDN de Vercel (antes
17K). Los robots de IA, 216 (antes 3,5K): `meta-externalagent` y `GPTBot` ya no aparecen. Cloudflare,
en sus primeras 25 h: 10,8K peticiones, el 22 % servido de su caché, del 2 % de la primera hora al
35–60 % de las últimas, porque aún se está llenando (792 rutas distintas de la documentación en
12 h, cada una con su primer fallo). A ~56K al día el millón llegaría hacia el 22–23/11: la lectura
del 20/11 dice si la caché, ya llena, lo baja de ~20K.

El 19/11 a las 11:10, Observability (últimas 12 h): **15K unidades de lectura**, la mitad que las
12 h anteriores (28K), y 1K peticiones al almacén, casi todas a rutas distintas (438 de 547 en la
documentación): primeros fallos de la cola larga, no repeticiones. Cloudflare sirve ya el 35 % de
lo que recibe (22 % el primer día). A ~30K al día el total aún sube, unos 25K al día netos con lo que
sale de la ventana: no se levanta el congelado. El húngaro (`cdd8d646`) esperó a que §4 se cumpliera: sus páginas y la fecha nueva de las de
comandos traerían otra oleada de rastreo (publicado el 21/11 con el export estático: abajo).

El 20/11 a las 09:18 Vercel avisó del **100 % de las lecturas de ISR** (1.005.030 de 1.000.000 a las
10:40), y el 19/11 a las 18:31 del 75 % de Fast Origin Transfer (7,9 de 10 GB el 20/11). Las barras
diarias bajan (17/11 ~140K, 18/11 ~80K, 19/11 ~50K lecturas; Fast Origin Transfer, ~1 GB, ~0,6 y
~0,4 GB), y Observability, en las últimas 12 h, 19K unidades de lectura y 1,2K peticiones al
almacén (751 a la documentación, 566 rutas distintas): unas 38K al día, aún por encima de §4. Los
días que salen de la ventana hasta el 30/10 suman 2–5K cada uno, así que el total no vuelve bajo
el millón antes de mediados de diciembre, haga lo que haga la caché; Fast Origin Transfer, a
~0,4 GB al día, llega a los 10 GB hacia el 25/11. A esa hora el sitio sigue sirviendo (Cloudflare y
Vercel dan HIT).

Cloudflare, en las mismas 12 h: 1.478 aciertos y 1.337 fallos (el 52 % de lo cacheable), y los
fallos son la cola larga de rastreadores que leen cada página una vez: SemrushBot 173, Applebot
155, Reflectionbot 109, Amazonbot 108, Googlebot ~130, FontScanBot 22, ExaSearchBot 19, YandexBot
19, Kaupr 13, KeenableBot 13, MJ12bot 12. `mellowcad.vercel.app` responde 200 sin pasar por
Cloudflare, pero no es la fuga: los fallos de Cloudflare cuadran con lo que ve Vercel. Ese día no
se mandó el lote de indexación de Google (§7 de `docs/next-seo.md`): cada URL pedida es otro
rastreo que falla la caché.

El 22/11 a las 00:45 el panel de uso aún cerraba su ventana el 21/11 a las 16:00, seis horas
después del export, y sus totales del proyecto eran los de la víspera (865K lecturas, 6,63 GB).
Observability, en las últimas 12 h (del 21/11 a las 12:45 en adelante, todas con el sitio
estático): ISR **sin datos, cero unidades de lectura y de escritura**, y 5,3K peticiones al CDN de
Vercel (unas 10,6K al día: la ingesta de Web Analytics 740, `/en/404` 331, servido de caché al 99 %,
la de Speed Insights 281, `/api/mcp` 51, y el resto ficheros de `_next/static` servidos de caché
al 77–87 %). La función de `/mcp` da un 65 % de «Timeout» en 4,4 s de CPU y 0 % de errores: sin
mirar; quizá sus GET de streaming, que esperan hasta vencer. §4 se cumple por su tercera condición.

Pro (20 $/mes, con 20 $ de crédito de uso al mes) no tiene límite de lecturas de ISR, sino precio:
0,40–0,64 $ por millón de unidades, y Fast Origin Transfer a 0,06–0,43 $ el GB; el uso de este mes
cabría en el crédito. Pasarse a Pro es decisión del dueño (gasto), pendiente el 20/11.

## 4. Cuándo se levanta el congelado

Hasta principios de diciembre salen de la ventana los días de finales de octubre, que sumaron unas
40K lecturas: para no llegar al millón, el consumo tiene que quedar **por debajo de ~20–25K
lecturas al día**. Se levanta cuando dos días completos seguidos queden por debajo y el total
de 30 días baje, o cuando el proxy de §5 esté funcionando y lo confirme la lectura del día
siguiente, o cuando el export estático (en producción desde el 21/11/2026 a las 09:40) deje las
lecturas de ISR en cero y lo confirme la lectura del día siguiente. Entonces un push al día como mucho (skill `finish-feature`), y cada idioma nuevo solo con margen.

El push del export estático (21/11 a las 09:20, de `a500d37e` a `0f86c6ad`) llevó, con él, todo lo
que esperaba en `main`: el húngaro, el japonés y el coreano (las 381 URL de `/hu`, `/ja` y `/ko`
están en el sitemap de producción), WIPEOUT, IMAGE, la tabla, MULTILEADER, XLINE y RAY, la
búsqueda de la documentación y la función del MCP. Desde entonces el congelado sigue: esperan
`2348a4df` y `217fe33e` (MINSERT y su página) y el chino, hasta que la lectura del 22/11 confirme
las lecturas de ISR en cero y el dueño dé su palabra. La lectura del 22/11 (00:45) las confirmó en
cero, y el dueño la dio ese día: el push de las 09:30, de `0f86c6ad` a `43bb8b9b`, llevó MINSERT y
su página, la reapertura a los rastreadores, el chino simplificado y los colores índice con las
sustituciones DSTYLE. El congelado queda levantado; las lecturas de los días siguientes dicen si
vuelve. El push del 24/11 a las 08:40, de `43bb8b9b` a `48ce4a75`, con la palabra del dueño y tras
la lectura del 24/11 (§3), llevó el chino tradicional, 3DMESH y la malla poligonal, los SCP con
nombre en el DXF y R12 con la caja del punto 2.6 de §5 de `docs/next-dxf.md`; el CI y el
despliegue, en verde, y la caché de Cloudflare purgada a las 08:55. El push del 26/11 a las 10:46,
de `48ce4a75` a `9f9b5236`, con la palabra del dueño y tras la lectura del 26/11 (§3), llevó las
fases 1 a 3 de `docs/next-autocad-ui.md` (el ribbon, la barra de título, las paletas y los
diálogos de estilos); el CI y el despliegue, en verde, y la caché de Cloudflare purgada a las
10:59. El push del 27/11 a las 11:04, de `9f9b5236` a `b65df121`, con la palabra del dueño y tras
la lectura del 27/11 (§3), llevó las fases 4 a 6 de `docs/next-autocad-ui.md` (la fila inferior,
la línea de comandos flotante, el ViewCube y los grips; los tooltips, el menú contextual del
ribbon y Customize; las pestañas contextuales, -HATCHEDIT con ellas) y la revisión de
dependencias del 27/11; el CI y el despliegue, en verde, la caché de Cloudflare purgada a las
11:19 e IndexNow con las 1.950 URL del sitemap (200). Un segundo push ese día, a las 12:20, de
`b65df121` a `36e99f1c`, por petición expresa del dueño (excepción al uno al día), llevó el botón
de una herramienta que cancela el comando en marcha como `^C^C`, la pestaña 3D Tools y los paneles
de View visibles de entrada por decisión del dueño y el plegado de Draw por debajo de 800; el CI y
el despliegue, en verde, y la caché de Cloudflare purgada a las 12:33. Un tercer push ese día, a las
15:15, de `36e99f1c` a `68c97678`, con la palabra expresa del dueño, llevó la pasada por el
escritorio de lo que la interfaz de AutoCAD dejó sin verificar (el cursor congelado al salir del
dibujo, TEXTEDIT y los tooltips de Text Editor, Hatch Editor, el ribbon en gris con el editor de
texto abierto, ARRAYPATH bajo Divide, U tras el Close del ribbon y la barra de navegación
atenuada); el CI y el despliegue, en verde, y la caché de Cloudflare purgada a las 15:29. Un cuarto push ese día, a las
23:40, de `68c97678` a `798ff460`, con la palabra expresa del dueño, llevó las notas del tercero,
la revisión de LIST y CHPROP, el cierre de la revisión 32, la entrega 6c de `docs/next-solids.md`,
los arreglos de Hidden y de ZOOM Extensión y la investigación y el plan de la fase 7; el despliegue
y la purga de Cloudflare, en verde; el CI falló una vez en una propiedad de
`cad/geometry/massProperties.test.ts` que no se reproduce en local con su semilla ni con su
contraejemplo (ajena al push: `research/flaky/massProperties-2026-11-27.txt`) y pasó al
relanzarlo. El push del 30/11 a las 06:37, de `798ff460` a `ccf34b30`, con la palabra del dueño y
tras la lectura del 29/11 (§3), llevó la lectura del 28/11 y las entregas 7a a 7d-2 de
`docs/next-solids.md` (SWEEP, LOFT, la intersección general de superficies y lo que la sigue); el
despliegue, en verde a las 06:51, y la purga de Cloudflare, en verde; el CI se canceló a los 15
minutos de su límite, con todas las pruebas que alcanzó en verde (el paso de pruebas, más de 13
minutos en el runner con la fase 7): el límite pasa a 25 en el commit siguiente, pendiente de push. El push del 1/12 a las 23:37, de `ccf34b30` a
`5a5424a5`, con la palabra del dueño y tras la lectura del 1/12 (§3), llevó el límite de 25 minutos
del CI, las lecturas del 29/11 al 1/12, el lote de Google del 1/12 y las entregas 7d-3 a 7d-10 de
`docs/next-solids.md`; el CI, en verde (23:53, dentro de sus 25 minutos), y el despliegue y la
purga de Cloudflare, en verde a las 23:49. El push del 3/12 a las 08:46, de `5a5424a5` a `203d1d98`,
con la palabra expresa del dueño y tras la lectura del 3/12 (§3), llevó la ampliación de L8 de
`docs/next-seo.md`: el vietnamita y el indonesio, `live` en `/vi` y `/id`; el CI, en verde a las
09:05, la purga de Cloudflare, en verde a las 09:03, y en producción `/vi`, `/id`, sus `/draw` y
sus páginas de comandos responden 200, con el hreflang de los dos en la portada; IndexNow, a petición del dueño, con las 2.208 URL del sitemap
(200, 273 de ellas en vietnamita e indonesio). El push del 4/12 a las 23:00, de `203d1d98` a
`fe6bf116`, con la palabra del dueño y tras la lectura del 4/12 (§3), llevó la entrega 7d-11 de
`docs/next-solids.md` en parte, la lectura y el lote de Google del 4/12; el despliegue y la purga
de Cloudflare, en verde a las 23:17, y producción sirve `fe6bf116`. El CI falló por tiempo, no por
un resultado: tres pruebas de `cad/geometry/pathSweeps.test.ts` pasadas de sus 90 s (137 s la que
barría cuatro casos en una) y una de `cad/geometry/railSweeps.test.ts` al borde de sus 30 s, con
la suite que creció con la 7d-11; repartidas por caso y con su tiempo en `9c198d0e`, pendiente de
push con la revisión de dependencias del 4/12. Ese push, de `fe6bf116` a `03d20955`, salió el 5/12 a
las 01:12, con el CI, el despliegue y la purga en verde. El push del 10/12 a las 23:04, de
`03d20955` a `188dbbfc`, con la palabra del dueño y tras la lectura del 10/12 (§3), llevó las
entregas 7d-11 a 7d-13 de `docs/next-solids.md` y el turco y el tailandés, `live` en `/tr` y
`/th`; el CI, en verde a las 23:27, y el despliegue y la purga de Cloudflare, a las 23:38: en
producción `/tr`, `/th`, sus `/draw` y sus páginas de comandos responden 200, y el sitemap pasa de
2.208 a 2.466 URL. **El build de Vercel tardó 33 min 35 s** (5.245 páginas, generadas con un solo
worker), el doble que los tres anteriores (13 a 17 min). Lo que lo dobló, medido el 11/12/2026:

**El límite** es de 45 minutos en Hobby, comprobado en la documentación de Vercel
(vercel.com/docs/limits: «The maximum duration of the Build Step is 45 minutes. When the limit is
reached, the Build Step will be interrupted and the Deployment will fail»); Pro tiene el mismo.
Hobby construye siempre en la máquina Basic, 2 vCPU y 8 GB, sin elegir otra
(vercel.com/docs/builds/managing-builds).

**Las fases en Vercel** (segundos, del log de cada despliegue, leído con la API de eventos):

| Despliegue | Región, caché     | Instalar | Compilar | TypeScript | Páginas                      | Total |
| ---------- | ----------------- | -------: | -------: | ---------: | ---------------------------- | ----: |
| `203d1d98` | iad1, restaurada  |        3 |      183 |         21 | 724 (4.697; 154 ms/página)   |   984 |
| `fe6bf116` | iad1, restaurada  |        3 |       27 |         48 | 890 (4.697; 190 ms/página)   | 1.027 |
| `03d20955` | iad1, restaurada  |        7 |       45 |         46 | 626 (4.697; 133 ms/página)   |   775 |
| `188dbbfc` | las1, **ninguna** |       68 |      298 |         98 | 1.470 (5.245; 280 ms/página) | 2.016 |
| `fbaa6199` | iad1, **ninguna** |       18 |      115 |         49 | 502 (5.245; 96 ms/página)    |   717 |
| `1b0463cf` | las1, restaurada  |       49 |      200 |         88 | 647 (5.245; 123 ms/página)   | 1.020 |
| `7bf5fc3c` | iad1, restaurada  |        4 |      138 |         58 | 694 (5.793; 120 ms/página)   |   934 |
| `597d7605` | iad1, restaurada  |        3 |      107 |         43 | 528 (6.067; 87 ms/página)    |   709 |
| `b69b4ffe` | iad1, restaurada  |        3 |       93 |         47 | 684 (6.067; 113 ms/página)   |   855 |
| `b47806e8` | las1, restaurada  |       13 |      190 |         76 | 990 (6.067; 163 ms/página)   | 1.306 |

De los 1.241 s de más frente a `03d20955`, 844 son las páginas y unos 370 la caché que no estaba
(«Previous build caches not available»: instalar, compilar y TypeScript en frío).

**El código no lo explica.** Con 2 núcleos y 1 worker, como la máquina de Vercel, y los dos commits
alternados sobre su propia compilación, la generación de páginas costó lo mismo: 410 s de CPU de
media en `03d20955` y 411 en `188dbbfc`, 87 frente a 78 ms por página. Por grupos de rutas, las
páginas de la documentación, sus `.md`, los dibujos y las tarjetas mantienen su parte, y las
figuras que dibuja el motor, la mitad de ese trabajo (sus 194 sesiones, ~5,7 s por idioma y se
dibujan dos veces, en la página y en su `.md`), cuestan lo mismo en los dos commits. Lo que
cambió es **la máquina**: el mismo trabajo, 133 ms por página en iad1 y 280 en las1, el doble, y
TypeScript también (46 s frente a 98, aunque ahí cuenta la caché). Entre builds en iad1 con las
mismas páginas ya variaba un 40 % (133 a 190 ms). Por qué este fue a las1 y sin caché no lo dice
la documentación (la clave de la caché es el equipo, el proyecto, la rama, Node, el gestor de
paquetes, el framework y la carpeta raíz, y ninguno cambió): sin comprobar, y fuera del repo.

**El arreglo en el repo**: Next arranca un worker menos que núcleos, y con 2 vCPU dejaba uno
parado (1,1 núcleos ocupados de 2). `experimental.cpus` en `next.config.ts` pide al menos dos. En
local, con 2 núcleos, la fase de páginas baja un 34–38 % (6,1 → 3,8 min; en cuatro ejecuciones
alternadas con la máquina cargada, 7,1 → 4,7 y 9,2 → 5,8); un tercero no gana nada más y gasta
0,7 GB más. La memoria de esa fase pasa de ~3,5 a ~4,5 GB, bajo el pico de 5,7 GB de la
compilación, que no cambia, y bajo los 8 GB. En Vercel, comprobado con el push del 11/12
(`fbaa6199`, abajo): su log dice «Collecting page data using 2 workers» y «Generating static pages
using 2 workers».

**Con next 16.5.1** (revisión de dependencias del 11/12/2026): `cpus` sigue decidiendo los
workers (`getNumberOfWorkers` no cambia; su pool nuevo los arranca a demanda, y las páginas van en
dos lotes a la vez, así que arrancan los dos). Con 2 núcleos y `.next` vacío, alternando con
16.4.6 en las mismas condiciones, la memoria baja: el pico de la compilación, de 5,8 a 4,6 GB, y el
de la fase de páginas, de 4,7 a 3,7 GB; la fase tarda lo mismo (3,5 min, 5.245 páginas). Los dos
workers trabajan a la vez unos tres minutos y el último minuto y medio uno solo: los lotes son
mitades fijas y la segunda pesa más, igual en 16.4.6.

**El push del 11/12** a las 23:48, de `188dbbfc` a `fbaa6199`, con la palabra del dueño y tras la
lectura del 11/12 (§3), llevó los dos workers, la revisión de dependencias del 11/12 (next 16.5.1),
dos arreglos de LINE con las referencias a objetos y la lectura y el lote de Google del 11/12; el
despliegue y la purga de Cloudflare, en verde a las 00:00 del 12/12, y en producción `/`, `/tr`,
`/th/draw` y las páginas de comandos responden 200; el CI, en verde a las 00:11, en 23 min 28 s de
sus 25. Su build (la fila `fbaa6199` de la tabla, leído con la API de eventos): iad1, de nuevo sin
caché («Previous build caches not available», aunque el de `188dbbfc` subió la suya,
580 MB, al acabar), `cpus: 2` en la configuración y 2 workers. 11 min 57 s frente a 33 min 35 s:
instalar, 18 s frente a 68; compilar, 115 frente a 298; TypeScript, 49 frente a 98; las páginas,
502 frente a 1.470, **96 ms por página frente a 280**. De esa diferencia, parte es la máquina (los
dos sin caché, compilar en frío costó 115 s en iad1 y 298 en las1); lo que dan los workers se ve
mejor frente a `03d20955`, en iad1 con 1 worker: 133 ms por página → 96, un 28 % menos (34–38 % en
local), con next 16.5.1 en medio. Es el más rápido de los cinco builds de la tabla, aun sin caché.
**Por qué falta la caché** (12/12/2026): **la región**, con todo lo que se puede leer sin desplegar.
Cada despliegue trae en la API (`/v13/deployments/<id>`) un `buildCacheSummary`: los cinco de la
tabla guardaron la suya (`saved: true`, de 0,5 a 1,5 GB de los 5 GB del límite), los tres primeros
restauraron la de la rama (`hit`, `source: branch`, la del despliegue anterior, que el log nombra)
y los dos últimos dan `miss`, aunque `188dbbfc` guardó la suya el día antes. Nada de la clave
cambió: Node, 26.x por el `engines` de `package.json`, en los cinco; npm, la rama, el preset y la
carpeta raíz, iguales; `vercel.json` solo cambió las rutas del 404 con `tr` y `th`. La versión de la
CLI del builder (68.6 a 68.9) tampoco: la caché se restaura antes de que arranque. Lo que encaja con
los cinco: la caché vive en la región del build que la guardó, y se busca solo la última de la rama.
`188dbbfc`, en las1, no vio la de `03d20955` (iad1); `fbaa6199`, de vuelta en iad1, buscó la de
`188dbbfc` (las1), y no la de `03d20955`, aún dentro de su mes. Un build fuera de iad1 cuesta así
dos en frío. La documentación no habla de regiones (ni troubleshoot-a-build, ni limits, ni los
changelogs de la caché), y Hobby no elige la región del build: nada que hacer en el repo, y con 2
workers el build en frío cabe de sobra (12 min). Se confirma o se cae con el próximo build: si
corre en iad1, su log debe decir «Restored build cache from previous deployment
(dpl_7P7WkDFxoGGMaJ7j5XvSsMe27Mg5)» y su `buildCacheSummary`, `hit`.

**El push del 12/12** a las 13:43, de `fbaa6199` a `1b0463cf`, con la palabra del dueño y tras la
lectura del 12/12 (§3), llevó esa lectura, la nota de la región y la entrega 7c-2 de
`docs/next-solids.md` en parte (POint de LOFT); el CI, en verde a las 14:00 (17 min 28 s), y el
despliegue y la purga de Cloudflare, a las 14:00: en producción `/`, `/tr`, `/th/draw` y `/es/draw`
responden 200, y el MCP hace un loft a un punto (641.41, la cifra del núcleo). Su build (la fila
`1b0463cf` de la tabla, leído con la API de eventos y `/v13/deployments`): **las1, no iad1**, así
que la predicción no se pudo comprobar tal cual, pero lo que pasó la afina. Su log dice «Restored
build cache from previous deployment (GRpindRigCRUm4LdotdM7FgTqHaU)», el despliegue de `188dbbfc`,
el último construido en las1, y su `buildCacheSummary`, `hit` con `source: branch`: se saltó el de
`fbaa6199`, el último de la rama, construido en iad1. **La caché vive en la región que la guardó y
se busca la última de la rama en la región del build.** Con eso no cuadra aún `fbaa6199`: en iad1,
debió encontrar la de `03d20955` (iad1, del 5/12) y dio `miss`; lo que la quitó (un plazo, el
cambio de Next entre los dos, que el de hoy cruzó también sin perderla) queda sin saber. El build:
las páginas a 123 ms cada una con 2 workers (96 en iad1 el 11/12, 280 en las1 con 1), compilar
200 s con la caché, 17 min en total: las1 sigue siendo la máquina lenta, y el build cabe con 28
minutos de margen.

**El push del 13/12** a las 12:33, de `1b0463cf` a `7bf5fc3c`, con la palabra del dueño y tras la
lectura del 13/12 (§3), llevó el hebreo y el griego, `live` en `/he` y `/el`, lo que quedaba de la
entrega 7e de `docs/next-solids.md` y esa lectura; antes, el tiempo del último build (`1b0463cf`,
17 min) contra el presupuesto de `.claude/rules/i18n.md`: las ~550 páginas de los dos idiomas,
unos dos minutos más. El despliegue, a las 12:48, y la purga de Cloudflare, a las 12:49, en verde;
el CI, a las 12:53 (20 min 5 s de sus 25). En producción `/he`, `/el`, sus `/draw` y las páginas de
FILLETEDGE responden 200, el sitemap pasa de 2.466 a 2.724 URL y el MCP redondea el disco de f13 a
122.68, la cifra de AutoCAD. **Su build confirma la región** (la fila `7bf5fc3c` de la tabla): en
iad1, su log dice «Restored build cache from previous deployment
(7P7WkDFxoGGMaJ7j5XvSsMe27Mg5)», el de `fbaa6199`, el último construido en iad1, saltándose el de
`1b0463cf` (las1), el último de la rama; su `buildCacheSummary`, `hit` con `source: branch`, y
guardó la suya (524 MB). La caché vive en la región que la guardó y se busca la última de la rama
en esa región. Lo que dejó sin caché a `fbaa6199` en iad1, que debió encontrar la de `03d20955`,
sigue sin saberse: no se ha repetido. El build, 15 min 34 s: 5.793 páginas en 11,6 min con 2
workers, 120 ms por página, el ritmo de iad1 con la caché; compilar, 138 s.

**El push del 14/12** a las 00:47, de `7bf5fc3c` a `597d7605`, con la palabra del dueño y tras la
lectura del 14/12 (§3), llevó el rumano, `live` en `/ro`, la nota del build del 13/12, las entregas
de LOFT por un recorrido, con una guía y el cuadro Loft Settings (`c9587e8e`, `6591f779`,
`9725df86`) y esa lectura; antes, el tiempo del último build (`7bf5fc3c`, 15 min 34 s en iad1)
contra el presupuesto de `.claude/rules/i18n.md`: las ~276 páginas de un idioma, de medio minuto a
poco más de uno. El despliegue, a las 00:59, y la purga de Cloudflare, a las 00:59, en verde; el
CI, a las 01:06 (19 min 4 s de sus 25). En producción `/`, `/ro`, `/ro/draw`, `/es/draw` y `/el`
responden 200 y el sitemap pasa de 2.724 a 2.853 URL. **Su build, otra vez en iad1, confirma la
región** (la fila `597d7605` de la tabla): su log dice «Restored build cache from previous
deployment (CLMsjtfPEMeasGL9k9tWEAmmgwbQ)», el de `7bf5fc3c`, el último construido en iad1 y esta
vez también el último de la rama; su `buildCacheSummary`, `hit` con `source: branch`, y guardó la
suya (602 MB). El build, 11 min 49 s: 6.067 páginas en 8,7 min con 2 workers, 87 ms por página, el
ritmo más rápido de la tabla; compilar, 107 s.

**El push del 15/12** a las 09:36, de `597d7605` a `b69b4ffe`, con la palabra del dueño y tras la
lectura del 15/12 (§3), llevó LOFT con el cuadro Loft Settings en un punto (`d1815b98`), la nota
del push del 14/12 (`da5cc151`), el emparejamiento de LOFT medido otra vez (`fbac8b49`), el
tercer chaflán de una esquina (`71fc135b`), la bola de FILLETEDGE junto a un arco y la cara base de
CHAMFEREDGE (`eeff9177`) y esa lectura. El despliegue, a las 09:50, y la purga de Cloudflare, a las
09:51, en verde; en producción `/`, `/ro`, `/es/draw`, `/el/draw` y la página de FILLETEDGE
responden 200 y el sitemap sigue en 2.853 URL. **El CI se canceló dos veces a sus 25 minutos**
(el segundo, relanzado a las 10:07), sin una prueba en rojo: con todo lo demás en verde a los 18 y
22 minutos, quedaban `content/figures.test.ts` (357 s en el CI de `597d7605`, el último en acabar
entonces también) y, la segunda vez, dos ficheros de sólidos. No era el código: en local las
figuras tardan lo mismo (3 min 16 s, ninguna por encima de 0,34 s), y en el runner todos los
ficheros fueron más lentos que en `597d7605`, también los que no tocan sólidos (`drawing`,
`generate`): ×1,24 y ×1,58 de media geométrica. A ×1 la suite ya iba en 19 de sus 25 minutos: el
límite pasa a 35 en el commit siguiente, pendiente de push. **Su build, en iad1, confirma la
región otra vez** (la fila `b69b4ffe` de la tabla): su log dice «Restored build cache from
previous deployment (pcJcmaMQzLwu4XMMAHmxt33t39AN)», el de `597d7605`, el último construido en iad1
y el último de la rama; su `buildCacheSummary`, `hit` con `source: branch`, y guardó la suya
(521 MB). El build, 14 min 15 s: 6.067 páginas en 11,4 min con 2 workers, 113 ms por página;
compilar, 93 s.

**El push del 16/12** a las 11:34, de `b69b4ffe` a `b47806e8`, con la palabra del dueño y tras la
lectura del 16/12 (§3), llevó el límite de 35 minutos del CI (`6577e9c4`), lo de la entrega 7d-13
de `docs/next-solids.md` del 15/12 (`315c8d3e`, `52898732`, `9bf36f37`, `8024006e`, `9b627f3d`,
`0779a2c3`, `ad02130d`, `f92d4587`, `9fa9fa26`), esa lectura y lo medido de la 7d-13 el 16/12. **El
CI acabó dentro de sus 35 minutos**: en verde a las 12:00, en 25 min 52 s. El despliegue esperó en
cola 6 min 30 s y quedó listo a las 12:03; la purga de Cloudflare, en verde a las 12:03, y en
producción `/`, `/ro`, `/es/draw`, `/el/draw` y la página de UNION responden 200. **Su build, en
las1, confirma la región otra vez** (la fila `b47806e8` de la tabla): su log dice «Restored build
cache from previous deployment (ACiRktN1qj4cjuU6y8PTz5Bjq4AN)», el de `1b0463cf`, el último
construido en las1, saltándose el de `b69b4ffe` (iad1, dpl_4jAknMZHUX5K3TB4AK4yhUfpcnhu), el
último de la rama; su `buildCacheSummary`, `hit` con `source: branch`, y guardó la suya (512 MB).
El build, 21 min 46 s, el más largo desde `188dbbfc`: 6.067 páginas en 16,5 min con 2 workers, 163
ms por página (123 en las1 el 12/12 con 5.245), compilar 190 s; las1 sigue siendo la máquina lenta,
y quedan 23 minutos de margen bajo los 45.

**Cuántos idiomas caben**, al peor ritmo visto (280 ms por página con 1 worker, ~185 estimado con
2) y contando solo las páginas: un idioma son ~276 (las de comando, sus `.md`, los ejercicios, los
dibujos), unos 77 s con 1 worker y ~51 con 2. Con 1 worker caben unos 8 más; con 2, unos 17
dejando 5 minutos de margen. **Las páginas de comando cuentan igual**: cada una son 38 páginas (19
idiomas, HTML y `.md`), ~11 s con 1 worker y ~7 con 2, así que cien comandos más con página
equivalen a unos 13 idiomas. El presupuesto vive en `.claude/rules/i18n.md` (Budgets); quien añada
un idioma o un lote de páginas mira antes el tiempo del último build en el panel.

**Si no basta** (fuera del repo, decisión del dueño): construir en GitHub Actions (repositorio
público: 4 vCPU y 16 GB gratis) y desplegar lo construido con `vercel deploy --prebuilt`, que quita
el límite de Vercel del medio, es lo que recomiendo antes que Pro (20 $ al mes por puesto, máquinas
mayores pagadas por minuto, pero el mismo límite de 45 minutos). Dentro del repo queda otra palanca,
sin hacer: el `.md` de una página vuelve a dibujar sus figuras solo para escribir su historial, unos
110 s de CPU de los ~400 de la generación en local.

## 5. La caché de Cloudflare delante de Vercel

Hecho el 18/11/2026: mellowcad.com y www pasan por Cloudflare, que guarda las páginas una semana y
las purga en cada despliegue a producción; el firewall de `/mcp` pasó también a Cloudflare, porque
detrás del proxy Vercel ya no ve la IP del cliente. Cómo está montado, el token y qué no se guarda:
la regla `.claude/rules/cloudflare.md`; la zona como código, `scripts/cloudflare/zone.ts`.

Desde el 20/11 a las 10:50, una regla del cortafuegos devuelve 403 a los rastreadores que no traen
visitas (herramientas de SEO, rastreadores de entrenamiento, scrapers: `UNWANTED_CRAWLERS` en
`scripts/cloudflare/zone.ts`), que eran cerca de un tercio de los fallos de caché (§3).

El 21/11, con el sitio ya estático, el dueño decidió reabrirlo: la regla queda en el código como
interruptor apagado (como los de `/mcp`), y `robots.txt` ya no excluye a GPTBot ni a
meta-externalagent. Un fallo de caché es ahora un fichero, una petición de las del millón al mes de
Hobby, nunca una lectura de ISR: aunque volvieran todos (unas 6–7 mil peticiones al día, el peor
caso sin un acierto), quedarían bajo las 400 mil al mes con las ~5.400 diarias de ahora; y que los
modelos conozcan MellowCAD es publicidad gratis. La zona se aplicó (`npm run cloudflare -- --apply`)
el 22/11 a las 09:30, tras la lectura que confirmó las lecturas de ISR en cero (AhrefsBot recibe
un 200 desde entonces), y `robots.txt` con el push de esa mañana. Si un rastreador se desmadra (Bytespider no lee `robots.txt`), se vuelve a encender.

Qué mirar en la lectura diaria, además de §2: que las lecturas de ISR caen, y en Cloudflare
(mellowcad.com → Caching) qué parte sirve la caché. En enero, que Vercel renovó sus certificados a
través del proxy (vencen el 27/01/2027).

## 6. A medio plazo

- Adelgazar el HTML de la documentación: de sus ~123 KB, ~68 KB son el payload del router que Next
  incrusta para hidratar.
- Servir el sitio como ficheros estáticos: en producción desde el 21/11/2026, en el mismo
  proyecto de Vercel (`.claude/rules/i18n.md`). Lo que no arregla es el millón de CDN Requests al
  mes de Hobby, que Cloudflare mantiene lejos (unas 5.400 al día con él, 34.000 sin él). Si Hobby
  se queda corto, la salida es Cloudflare Workers Static Assets: gratis hasta 20.000 ficheros por
  versión (el export tiene unos 12.200; 4.900 sin los segmentos de prefetch, que nadie pide) y
  25 MiB por fichero, peticiones a ficheros ilimitadas, y `not_found_handling: "404-page"` da el
  404 de cada idioma. El MCP no cabe en su plan gratis (10 ms de CPU, `node:vm`); ya es una
  función aparte (`api/mcp.js`), lista para irse a Workers de pago (`docs/next-mcp.md` §7).
