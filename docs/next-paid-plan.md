# Cuenta, suscripción, nube y asistente — pinceladas

> **Estado:** ideas sin acordar ni fecha, anotadas el 26/11/2026 y ampliadas el 1/12/2026 (§5 a §8)
> de dos conversaciones con el dueño: nada de esto es una decisión ni un plan, y nada se empieza sin su palabra. Llegado el momento, se
> investiga y se escribe el brief de verdad sobre estas notas; se borra cuando ese brief exista o
> la idea se descarte.

## 1. La idea del dueño

Añadir una cuenta **opcional** y una suscripción que desbloquee dos cosas: guardar los dibujos en
la nube y un asistente de IA dentro del editor. El editor gratis y sin registro sigue como está.

Lo único que el dueño dejó dicho como criterio (26/11/2026): **no paga el uso de IA de otros**.
Cada uno se paga el suyo con su suscripción; no hay asistente gratis a su costa.

Todo lo demás de este fichero son observaciones de la sesión, para discutir cuando toque.

## 2. Lo que ya hay y encaja

- **La nube** sería un adaptador más: guardar pasa ya por un puerto con dos adaptadores
  (`cad/adapters/localStorageDrawingStore.ts` y el de memoria). El motor no se toca.
- **El asistente** es lo que ya hace el MCP (`CadDriver.keyIn`), medido en `docs/next-mcp.md` §4:
  por dibujo difícil, 0,003–0,005 $ con Haiku 5.5 y 0,02–0,05 $ con Sonnet 5.5. Dentro del editor,
  con varios turnos y el dibujo como contexto, costará más por petición: sin medir.
- **Quien ya paga Claude** puede dibujar hoy con su propia suscripción por el conector MCP, sin
  coste para el dueño.

## 3. Lo que choca o habría que resolver

- **Los textos del sitio**: la landing, las preguntas frecuentes y la página de privacidad dicen
  «sin cuenta» y «lo que dibujas nunca llega a un servidor» (`messages/en.json` y cada idioma), y
  el SEO se apoya en «gratis, sin registro» (`docs/next-seo.md`). Con la cuenta opcional sigue
  siendo verdad para el editor gratis, pero hay que reescribirlo en todos los idiomas.
- **La decisión del 29/10/2026** (`docs/next-integrations.md` §3): «sin tier de pago (se
  reconsidera solo si hay adopción)». Sigue en pie mientras esto no se acuerde.
- **Vercel Hobby** no permite uso comercial (sin verificar en sus condiciones actuales): cobrar
  pediría Pro, 20 $/mes, o salir a Cloudflare (`docs/next-vercel-usage.md` §6).
- **Las obligaciones** que llegan con las cuentas y el cobro: IVA por país, RGPD con datos de
  otros, borrado de cuentas, copias, soporte.
- **Lo que un usuario diario de AutoCAD pagaría**: hoy no puede entregar trabajo aquí (no hay DWG
  ni trazado a PDF). La nube sola vende poco, porque ya se guarda en fichero y en DXF; vale como
  sincronización entre dispositivos, enlace para compartir e historial.
- **El `/mcp` remoto** excluye hoy sesiones, cuentas y OAuth a propósito (`docs/next-mcp.md` §8):
  el asistente del editor sería otra ruta, no un cambio de esa.

## 4. Pinceladas de diseño

- **Cupo mensual, no tarifa plana**: sin límite, el dueño vuelve a pagar el uso de otros, el del
  suscriptor que más gasta. Créditos incluidos y, al agotarse, parar hasta el mes siguiente o
  hasta que compre más.
- **El cupo, fijado por coste**: que lo máximo que un suscriptor pueda gastar en tokens quede en
  una fracción de lo que paga (se habló de un 40 % y de una cuota de 8–10 €, como orden de
  magnitud, no como precio). Las cuentas del 1/12, en §6.
- **El contador, en el servidor**: la clave de la API nunca llega al navegador, y cada petición se
  descuenta de la cuenta antes de llamar al modelo.
- **El cobro, con un comerciante registrado** (Paddle, o Stripe Managed Payments: sin verificar
  cuál sirve desde España), que se encarga del IVA de cada país.
- **Medir la demanda sin gastar**: el botón del asistente a la vista de todos, que sin
  suscripción abre una página «próximamente» con lista de espera; los clics dicen si interesa.
  Las visitas a esa página se cuentan en Vercel Web Analytics como páginas vistas, sin Pro (los
  eventos propios sí lo piden). Lo que se pregunta allí, en §7.
- **Traer cada uno su clave de API**: descartable de entrada, porque quien usa AutoCAD a diario no
  tiene una.

## 5. El uso, leído el 1/12/2026

La pregunta del dueño: si los números ya dan para la cuenta y el plan de pago. Leído en los
paneles (Vercel, Search Console, Bing, Cloudflare), últimos 30 días salvo donde se dice:

- **Vercel Web Analytics**: 3.783 visitantes y 10.208 páginas vistas, rebote del 72 %; de ~50 al
  día a mediados de noviembre a 250–300 del 22 al 30/11. Al editor (`/draw` y sus idiomas), unos
  1.000–1.200 visitantes. Referentes: Google casi todo (952), Bing 129, Yahoo Japón 23.
- **Search Console**: 487 clics y 45 mil impresiones la semana del 23/11 (64 y 4,9 mil la del
  9/11); el umbral de tres meses de `docs/next-seo.md` §6 ya pasado. 1.770 páginas indexadas y 642
  rastreadas o descubiertas sin indexar.
- **Lo que no se sabe**: si vuelven. Hobby no da eventos propios ni visitantes recurrentes, y es
  el dato que importa para cobrar; la cuenta, la primera pieza de §9, lo daría.
- Las últimas 24 h del 1/12 traían un 42 % de China, Singapur y Hong Kong, con rebote del 84 % y
  pocas con referente: quizá automático, no se contó como crecimiento.

La lectura de la sesión: la adopción empieza (la condición de la decisión del 29/10, §3), pero
es poca para que la suscripción dé beneficio (§6); lo barato es medir antes la demanda (§4, §9).

## 6. Las cuentas de la cuota

Supuestos, todos sin verificar: IVA del 21 % (de 17 a 27 % según el país, lo gestiona el
comerciante registrado), comisión del cobro ~5 % + 0,50 $, y la mayoría usando de media un 30 %
de su cupo.

- **Lo que llega de cada cuota**, quitados IVA y comisión: 5 € → 3,42; 8 € → 5,75; 10 € → 7,30;
  12 € → 8,86; 15 € → 11,19. La comisión fija castiga los precios bajos: por debajo de 8 € al mes
  se come el margen, y el pago anual la paga una vez.
- **El margen se pone sobre el tope, no sobre el gasto medio**: así ni el suscriptor que más
  gasta da pérdidas. «Coste de la API y un poco más» (un 10–20 %) no alcanza; hace falta cerca de
  un **100 % sobre el tope**: un cupo de 4 € pide unos 10,90 €, uno de 3 €, 8,32 €, uno de 2,50 €,
  unos 7,20 €.
- **Los costes fijos son los que mandan**: Vercel Pro (o Cloudflare) y servicios, ~30 €/mes; el
  alta de autónomo si el dueño no lo es ya ni tiene sociedad, ~80 €/mes con la tarifa plana del
  primer año y bastante más después (cifras de memoria: para un gestor). Con 10 € y 4 € de cupo
  cada suscriptor deja ~6 €: cubren los fijos 5 sin cuota de autónomo, 18 con tarifa plana, ~43 con
  la cuota normal. Con tarifa plana, 50 suscriptores dejan ~200 €/mes y 100, ~500 €, antes del IRPF.
- **Lo que se espera hoy**: con ~1.000 visitantes al mes en el editor y una conversión típica de
  freemium del 1–3 %, 10–30 suscriptores: cubrir gastos, no ganar. Sale a cuenta con 5–10 veces el
  tráfico, o con algo que haga la herramienta imprescindible (trazado a PDF, la nube).
- **Lo que compra el cupo**, estimado sin medir (el coste del banco del MCP por 2–3, por el
  contexto y los turnos dentro del editor): ~0,01 € por petición con Haiku 5.5 y 0,06–0,09 € con
  Sonnet 5.5. Haiku por defecto y Sonnet para lo difícil: 2,50 € son cientos de peticiones al mes.

## 7. El precio que se acepta

No hay un número universal; sí efectos conocidos:

- **Se compara con un precio de referencia, no con el coste**: las plataformas de contenido
  (Netflix, Spotify, 10–13 €) para una cuota mensual, ChatGPT o Claude (~20 $) para la IA.
- **Una subida duele más que el precio**: la experiencia del dueño con Spotify (9 € sin pensarlo,
  hoy no). Empezar con el precio bueno, no bajo para subir; si se premia a los primeros, un precio
  de fundador fijo para siempre.
- **La barrera del dígito**: 9,99 se lee «nueve y pico» y 10, «diez».
- **Las suscripciones se acumulan y se revisan**, y la prescindible cae primero. Esto es un hobby
  o un capricho, no una necesidad: su zona cómoda está por debajo de las de contenido, 5–8 €/mes.
- **El anual baja la barrera**: una compra («menos de 6 € al mes») en vez de un goteo.
- **En contra**: los estudiantes tienen AutoCAD gratis con la licencia educativa de Autodesk, y el
  aficionado se compara con lo gratuito (FreeCAD, LibreCAD, el propio editor). Lo que pagarían es
  el asistente (un tutor de AutoCAD), no el CAD.

La propuesta de la sesión: **7,99 €/mes o 69 €/año** donde el poder adquisitivo es alto (EE. UU.,
Europa occidental, Japón, Corea) y ~**3,99 €/mes o 35 €/año** donde es bajo (India,
Latinoamérica, Europa del Este, Sudeste Asiático), como Spotify, Netflix o Steam; con un cupo
de ~2,50 € (§6), menor en proporción donde la cuota es menor. Para no adivinarlo, en la
página «próximamente» las cuatro preguntas de Van Westendorp a quien se apunte (a qué precio
sería sospechosamente barato, una ganga, caro, demasiado caro): con unas decenas de respuestas
sale el rango del público real, por país.

## 8. Los países donde no se puede

- **Rusia**: desde 2022 Visa y Mastercard no operan allí, las tarjetas rusas no pagan fuera, y
  ni Stripe ni Paddle dan servicio. Quien paga servicios extranjeros lo hace con una tarjeta de un
  país vecino, intermediarios o cripto: nada de eso le sirve al dueño. Además, los paquetes de
  sanciones de la UE prohíben dar software de diseño industrial (CAD/CAM) al Gobierno y a las
  empresas rusas (sin verificar el alcance para particulares).
- **China**: se paga con Alipay y WeChat Pay, que Stripe admite; el cobro recurrente con ellos,
  sin verificar (el anual es un solo cobro).
- **Claude no está en las regiones admitidas de Anthropic** en ninguno de los dos: si sus
  condiciones impiden dar acceso a usuarios de esas regiones a través de una app (sin
  verificar), el asistente no se les puede vender aunque paguen.
- **Otro modelo según el país** es posible técnicamente (el servidor elige por país), pero OpenAI y
  Google tampoco sirven allí; quedan los de pesos abiertos (Qwen, DeepSeek, Llama) o las API
  chinas. Trae lo suyo: el registro que China pide a quien ofrece IA generativa a su público
  (normativa de 2023), el RGPD al mandar dibujos a China, y medir y mantener cada modelo con su
  banco. Y no arregla el cobro.

La idea de la sesión: lanzar solo donde se cobra y Claude está; China, más tarde y si los números
lo piden (anual por Alipay, un modelo de pesos abiertos, el registro revisado); Rusia, fuera
mientras duren las sanciones. El editor gratis sigue igual para todos, y ese tráfico vale para el
SEO.

## 9. Un orden posible

0. Medir la demanda (§4, §7): el botón y la página «próximamente» con lista de espera y las
   preguntas de precio, 4–6 semanas. Un umbral posible para seguir: ≥ 300 sesiones al día en el
   editor y ≥ 2–3 % de ellas abriendo la página, o ~100 en la lista. Si no, funciones primero (el
   trazado a PDF, el que más acerca a pagar).
1. La cuenta opcional (sin ella no hay a quién contarle el uso).
2. La suscripción.
3. El asistente, de pago desde el primer día.
4. La nube, como segundo beneficio de la misma suscripción.

Las cuatro piezas no caben en semanas si siguen a la vez la interfaz de AutoCAD
(`docs/next-autocad-ui.md`) y los sólidos (`docs/next-solids.md`): algo tendría que esperar. La
salida a Cloudflare, ya prevista para el MCP (`docs/next-mcp.md` §7), quita de paso el bloqueo de
Hobby al uso comercial.

## 10. Por investigar cuando toque

- Las condiciones de Vercel y la alternativa en Cloudflare, con sus costes fijos.
- El proveedor de cuentas y la base de datos, y dónde quedan los datos (RGPD).
- El comerciante registrado y sus comisiones, y si permite precios por país.
- El coste real por petición del asistente dentro del editor, con un banco como el del MCP.
- Qué cobran por algo parecido las herramientas de dibujo en el navegador, y por qué.
- Si DWG o el trazado a PDF pesan más que la nube para quien pagaría.
- Con un gestor: el alta de autónomo, su cuota y el IRPF de unos ingresos así.
- Las regiones admitidas de Anthropic y lo que dicen sus condiciones de los usuarios finales.
- Las suscripciones con Alipay y WeChat Pay en Stripe y en Paddle.
- El alcance de las sanciones de la UE al software de diseño para particulares rusos.
