# Spanish (`es`)

> **Command language:** `localized`, Spanish AutoCAD's. **Status:** `live` since 27/09/2026.
> **Review:** every word is Autodesk's own, so no native reader is pending; reviewed on 31/10/2026
> against AutoCAD 2027.1 (26.0.118, its `es-ES` resources 26.0.116: console, tables, interface DLLs,
> `acad.cuix` and desktop). What no source settled yet is marked **no** or **unverified** below.

The Spanish words are Autodesk's own Spanish localization of AutoCAD, never a translation of ours:
someone who works in Spanish AutoCAD must find the words they already know.

## Sources

Autodesk's Spanish help uses the same GUIDs as the English one. `C` below is
`https://help.autodesk.com/cloudhelp/2026/ESP/AutoCAD-Core/files/GUID-<id>.htm` (2027's answers the
same); `GS`, `DYK`, `CU` and `MAC` are the same URL with `AutoCAD-GettingStarted`,
`AutoCAD-DidYouKnow`, `AutoCAD-Customization` or `AutoCAD-MAC-Core` in place of `AutoCAD-Core`.

The installed product's own interface outranks the help, as in `pt-BR.md`: `P <dll> <id>` is a
string table of the installed `es-ES/` resource DLL (`strtable.mjs`), `D <dll> <dialog>` a
dialog's control, `X <uid>` an element of `UserDataCache/es-es/Support/acad.cuix`, each paired by
id with its `en-US` twin.

For the command line the best source is the product's own string table: Autodesk's public AutoCAD
2027 Spanish language pack (`Autodesk_AutoCAD_2027_Spanish_Language_Pack.exe`, linked from the
forum thread "2027 Product download links") holds `es-ES/acadres.dll`, which 7-Zip extracts without
running anything. It is also the language installed with the owner's AutoCAD, so its console,
desktop and tables answer in Spanish (skill `autocad-research`); `console-pair.mjs --lang es` pairs
the 5,124 probes run in `es-ES` with their English twins (`research/console/es.md`).

## Interface terms

| Area | English | Spanish | Source | Verified |
| --- | --- | --- | --- | --- |
| Ribbon's Home tab | Home; Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard; Pin | Inicio; Dibujo, Modificar, Anotación, Capas, Bloque, Propiedades, Utilidades, Portapapeles; Fijar † | X ID_TabHome, ID_PanelDraw … RBN_00011049 and every button's and list member's uid (`ribbon.mjs --lang es`, 2026-11-24); Pin † ours: AutoCAD's pin has no name, the word undoes acadres 49183 `Unpin` | no |
| Ribbon's other tabs | Insert, Annotate, 3D Tools, View; Retain Attribute Display, Display All Attributes, Hide All Attributes; More Colors...; Select Color...; 2D Wireframe, Hidden, Conceptual | Inserción, Anotar, Herramientas 3D, Vista; Conservar visualización de atributos, Mostrar todos los atributos, Ocultar todos los atributos; Más colores...; Seleccionar color...; Estructura alámbrica 2D, Oculto, Conceptual | X ID_TabInsert, ID_TabAnnotate, ID_TAB_3D_TOOLS, ID_TabView, each panel's and button's uid (acad.CUIX by uid, 2026-11-24); AcWindows.resources.dll's BAML (`AcAttmode1/2/0`, `mMoreColorsLabel`); AcDimRes 318; tables 41794, 41445, 8027 | no |
| Ribbon's style lists | Manage Text Styles..., Manage Dimension Styles... | Administrar estilos de texto..., Administrar estilos de cota... | X AcWindows.resources.dll's BAML (the menu item before `Commands[^^C^^C_STYLE]` and `[^^C^^C_DIMSTYLE]`), 2026-11-26 | no |
| Command window | Type a command, Close, Recent Commands | Escriba un comando, Cerrar, Comandos recientes | X AcWindows.resources.dll's BAML (features/commandline/commandlinecontrol.baml: TextBlock_14, Button_1's and Button_3's ToolTip), 2026-11-26 | no |
| Ribbon tooltips | Line's: Creates straight line segments; LINE; Press F1 for more help — and so each button's description (147), a control's own title (18) and the extended paragraph (120) | Crea segmentos de línea recta; LINEA; Pulse F1 para obtener más ayuda | X acad.CUIX's MenuGroup.cui (each button's macro: HelpString, CLICommand), AcWindows.resources.dll's BAML (`TT_` controls), AcCommandToolTips.resources.dll's BAML (extended), AdWindows.resources.dll's BAML (`mHelpInfo`): scripts/research/ribbon-tips.mjs, 2026-11-26 | no |
| Ribbon's right-click menu | Show Tabs, Show Panels, Show Panel Titles, Close; The Ribbon does not have any tabs or panels currently loaded. | Mostrar fichas, Mostrar grupos, Mostrar títulos de grupo, Cerrar; La cinta de opciones no tiene ni etiquetas ni grupos cargados actualmente. | X AdWindows.resources.dll's BAML (`system:String_99` to `_101`, `_81`), AcWindows.resources.dll's RibbonMenuClose, 2026-11-26 | no |
| Quick Access Toolbar's Customize | Customize Quick Access Toolbar; New, Open, Save, Save As..., Undo, Redo, Match Properties, Properties (its list) | Personalizar Barra de herramientas de acceso rápido; Nuevo, Abrir, Guardar, Guardar como..., Deshacer, Rehacer, Igualar propiedades, Propiedades | X AdWindows.resources.dll's BAML (`system:String_102`), AcWindows.resources.dll's BAML (the `AcQAT…` items' Text), 2026-11-26 | no |
| Ribbon's Array Creation tab | Array Creation; Type, Columns, Items, Rows, Levels, Properties, Close; Rectangular, Polar, Path; Columns: Between: Increment: Total: (Fill:); Associative, Rotate Items, Direction, Method, Divide, Measure, Align Items, Close Array; Column Count: Specifies the number of columns. — and so each field's and toggle's tooltip (20) | Creación de matriz; Tipo, Columnas, Elementos, Filas, Niveles, Propiedades, Cerrar; Rectangular, Polar, Ruta; Columnas: Entre: Incremento: Total: Entre: Relleno:; Asociativa, Girar objetos, Dirección, Método, Dividir, Medir, Alinear elementos, Cerrar matriz; Conteo de columnas: Especifica el número de columnas. | X RBN_01740514, RBN_01740500, RBN_01740507, their panels' and buttons' uids (`ribbon.mjs --source`); AcWindows.resources.dll's BAML (the fields' TextBlocks, the types' TextBoxes, the toggles' and methods' texts, `TT_AcRectArrayColumnCount` to `TT_AcArrayCreationClose`), 2026-11-26; the desktop draws no `Columnas:` before Columns' box (es1920-array, 2026-11-26), the BAML's word kept here | no |
| Ribbon's Array tab, the selection's | Array; Total: (Columns' and Rows'); Total Column Distance: Specifies the total distance between the first and last columns.; Total Row Distance: Specifies the total distance between the first and last rows. | Matriz; Total:; Distancia total de columna: Especifica la distancia total entre la primera y la última columna.; Distancia total entre las filas: Especifica la distancia total entre la primera y la última fila. | X RBN_01740317, RBN_01740329, RBN_01740323 (the tab); AcWindows.resources.dll's BAML (the Totals' TextBlocks, the same word as Levels'; `TT_AcRectArrayColumnSpan`, `TT_AcArrayRowSpan`), 2026-11-27 | no |
| Ribbon's Hatch Editor tab | Hatch Editor; Close; Close Hatch Editor: Exits the Hatch Editor and closes the contextual tab | Editor de sombreado; Cerrar; Cerrar Editor de sombreado: Sale del editor de sombreado y cierra la ficha contextual | X RBN_01738281 (the tab), MM_1932's Text with its break (`&#xD;`) and HelpString, 2026-11-27 | no |
| Ribbon's Hatch Creation tab | Hatch Creation; Boundaries, Pattern, Properties, Close; Pick Points, Select, Solid, Pattern, Angle, Close Hatch Creation; Hatch Pattern Scale: Expands or contracts a predefined or custom hatch pattern — and so each control's tooltip (8) | Creación de sombreado; Contornos, Patrón, Propiedades, Cerrar; Designar puntos, Seleccionar, Sólido, Patrón, Ángulo, Cerrar Creación de sombreado; Escala de patrón de sombreado: Amplía o reduce un patrón de sombreado predefinido o personalizado | X RBN_01738148, its panels' and buttons' uids (`ribbon.mjs --source`), Close Hatch Creation's break (`&#xD;`); AcWindows.resources.dll's `TT_AcHatchPickPointsButton` to `TT_AcHatchScaleSpinner` (Solid's, Pattern's and Scale's names their titles), MM_1928's HelpString, 2026-11-26 | no |
| Ribbon's Text Editor tab | Text Editor; Style, Paragraph, Close; Justification, Close Text Editor; Text Style; Text Height: Sets the character height in drawing units for new or selected text; Top Left TL to Bottom Right BR (Justification's list, 9); Multiline Text - Text Style Change: This change will affect all text objects using this style, not just the selection. Do you want to change the text style?; Yes, No | Editor de texto; Estilo, Párrafo, Cerrar; Justificación, Cerrar editor de texto; Estilo de texto; Altura de texto: Establece la altura de los caracteres en unidades de dibujo para el texto nuevo o seleccionado.; Sup. Izquierda SI, Sup. Centro SC, Sup. Derecha SD, Medio Izquierda MI, Medio Centro MC, Medio Derecha MD, Inf. Izquierda II, Inf. Centro IC, Inf. Derecha ID; Texto de líneas múltiples - Cambio de estilo de texto: Este cambio afectará a todos los objetos de texto que utilicen este estilo, no sólo a la selección. ¿Desea cambiar el estilo de texto?; Sí, No | X ID_MText_Tab, ID_PanelIPE_Style, ID_PanelIPE_Paragraph, ID_PanelIPE_Close, AcIPEJustificationMenu, AcIPECloseButton, AcIPEFontStyleGallery (`ribbon.mjs --source`), Close Text Editor's break (`&#xD;`), Text Style's joined; AcWindows.resources.dll's `TT_AcIPEFontSizeCombo` (Text Height's name its title); P acmtedRes 1024–1032 (as is, the tab and the two letters); T AcTaskDialogs TaskDialog_7 (Yes, No the Unsaved Changes dialog's), 2026-11-26 | no |
| Viewport controls | Visual Style Controls (the style label's name); (Fast), after a style's name | Controles de estilo visual; (Rápido) | P acadres 62833; P acadres 18992 (the viewport controls' label off 2D Wireframe, desktop solid-inquiry/d03, d11), 2026-11-26 | no |
| Ribbon's minimize button | Show Full Ribbon; Minimize to Tabs, Minimize to Panel Titles, Minimize to Panel Buttons, Cycle through All | Mostrar cinta de opciones completa; Minimizar a fichas, Minimizar a títulos de grupo, Minimizar a botones de grupo, Recorrer todo cíclicamente | X AdWindows.resources.dll's BAML (`ID_MinimizeToTabs`, `ID_MinimizeToPanelTitles`, `ID_MinimizeToPanelButtons`, `ID_CycleThroughAll`, `system:String_83`), 2026-11-24 | no |
| Quick Access Toolbar's lists | Undo 1 command, Undo 3 commands; Redo 1 command, Redo 3 commands; Group of commands; - Mark - | Deshacer 1 comando; Deshacer 3 comandos; Repetir 1 comando; Repetir 3 comandos; Grupo de comandos; - Marca - | P acadres 4853–4856 (two forms, 1 and the rest, as AutoCAD's), 4860, 4861; desktop 2026-11-25 (es) | yes |
| Application menu | Drawing Utilities; Units; Drawing; Other Formats; Open Documents; each page's heading and descriptions | Ayudas al dibujo; Unidades; Dibujo; Otros formatos; Documentos abiertos; … | X AcWindows.resources.dll's BAML (`AcNew` to `AcDrawingUtilities_Units`: name and description; New ▸ Drawing's without the template and Save As' two without DWG, DWT and DWS: this program chooses none and writes neither), AdWindows.resources.dll's `system:String_95` | yes |
| Title bar's title | A new drawing's name (Drawing1.dwg) | Dibujo1.dwg | P acadres 4125 (`Drawing.dwg`, numbered as the session numbers new drawings; desktop 2026-11-25, es) | yes |
| Title bar's Help ▾ | Help; Send Feedback | Ayuda; Enviar comentarios | X ACAD_379 (`ID_Help`, the Help menu's first item), XLS_7254 (`ID_SendFeedback`) | yes |
| Object snaps | Endpoint, Midpoint, Center, Intersection, Apparent intersection | Punto final, Punto medio, Centro, Intersección, Intersección ficticia | C 50383F73-4F23-4F70-B4FC-52D5748D80AF | yes |
|  | Perpendicular, Tangent, Insertion, Extension, Parallel, Quadrant, Nearest | Perpendicular, Tangente, Inserción, Extensión, Paralelo, Cuadrante, Cercano | same | yes |
|  | None | Ninguno | X ACAD_14 (the snap menu) | yes |
|  | From (snap menu) | Desde | C A2F8FFFB-EEC4-40A5-AFA5-A44C41E281E5 | yes |
|  | Point Filters (snap menu) | Filtros para puntos | es-es acad.cuix, `ACAD_1863`; desktop filters/d03 | yes |
| Status bar | Object snap | Referencia a objetos | C ACAA0279-047D-458E-889F-60BBFDD40489 | yes |
|  | Object snap tracking, Polar tracking | Rastreo de referencia a objetos, Rastreo polar | C E3B34B0A-EA98-45E9-937A-BF5FEF4152DB | yes |
|  | Ortho mode, Grid | Modo Orto, Rejilla | same | yes |
|  | Snap mode | Modo Forzcursor | C 8AA3D979-2636-4C9D-BEFF-528E572B8FF4 | yes |
|  | Show lineweight | Mostrar grosor de línea | C DB74CB64-2083-4285-92B9-653DEBAFEDDE | yes |
|  | Snap X spacing, Snap Y spacing | Distancia resolución X, Distancia resolución Y | D dwgaidsRes 130 (Parámetros de dibujo) | yes |
|  | Selection cycling; its list box, its None | Ciclo de selección; cuadro de lista Selección, su Ninguna (desktop erase/d12) | C 6BD7F1F7-477E-43C4-B6AE-680F5FE6CB0D, C BD08721C-A2BB-472E-B706-B3E6DC8FCEC7 | yes |
|  | Dynamic input | Entrada dinámica | C C5381B8D-FAE1-437D-BC08-6D279073A61C | yes |
|  | Coordinates; Model space, its label MODEL; Customization | Coordenadas; Espacio modelo, MODELO; Personalización | C E3B34B0A-EA98-45E9-937A-BF5FEF4152DB, C 5FD72B72-1FFF-44BF-97B3-938552FD6C51 | yes |
|  | Units; Clean screen | Unidades; Limpiar pantalla | C F780BFA4-F711-43CB-A9B9-9D08683FA2CF, C 8FBF7BAA-4A34-4171-A7B5-A6E28B8EC4CE | yes |
| Drawing units | Drawing Units; Length, Type, Precision, Decimal; Insertion scale; Sample output | Unidades de dibujo; Longitud, Tipo, Precisión, Decimales; Escala de inserción; Muestra de salida | C 75419F91-18B8-47EE-9272-3196ACC95977 | yes |
|  | Millimeters, Centimeters, Meters | Milímetros, Centímetros, Metros | C A58A87BB-482B-4042-A00A-EEF55A2B4FD8 | yes |
|  | Units to scale inserted content | Unidades de escala del contenido insertado | D unitsRes 500 | yes |
|  | OK, Cancel | Aceptar, Cancelar | D AcDimRes 102 (and every dialog's buttons) | yes |
| Ribbon | Home; Draw, Modify, Annotation panels; the ribbon | Inicio; Dibujo, Modificar, Anotación; la cinta de opciones | GS 6B8B7254-94CD-42DB-8F27-1339CAECE9ED | yes |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Elliptical arc | Línea, Polilínea, Círculo, Arco, Elipse, Arco elíptico | C 57CDDB6C-B12B-46CE-B9C5-22EFC17258FF, C A3E54913-3813-407D-9283-19EC6610D4F3 | yes |
|  | Center, Radius · Center, Diameter · 2-Point · 3-Point | Centro, Radio · Centro, Diámetro · 2 puntos · 3 puntos | GS 6B8B7254-94CD-42DB-8F27-1339CAECE9ED | yes |
|  | Start, Center, End · Center, Start, End | Inicio, Centro, Fin · Centro, Inicio, Fin | C C78378FD-4704-4D0A-9D86-82FCBB118097 | yes |
|  | Rectangle, Polygon, Hatch | Rectángulo, Polígono, Sombreado | C 377C261F-EEF1-4438-A80D-6760CAE37B81 | yes |
|  | Spline, Spline Fit, Spline CV | Spline, Ajuste de spline, VC de spline | the ribbon's tooltips, acad.cuix (Home > Draw) | yes |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale | Desplazar, Copiar, Estirar, Girar, Simetría, Escala | GS 29B2169B-01D9-429B-9DCD-5D3552E5E68E | yes |
|  | Offset, Trim, Extend, Fillet, Chamfer | Desfase, Recortar, Alargar, Empalme, Chaflán | same, C 696681C1-4B8B-4995-8903-CCE6686179EA | yes |
|  | Explode, Join, Break, Break at point | Descomponer, Juntar, Partir, Partir en un punto | C 4DC59885-3B10-4CEE-854B-4B5ADCD1A4EF; X ID_RBN_CMDBTN_BREAKSELE, TBB_0075 | yes |
|  | Region; Union, Subtract, Intersect; Solid Editing | Región; Unión, Diferencia, Intersección; Editar sólidos | es-es acad.cuix, `ID_Region`, `ID_Union`, `ID_Subtract`, `ID_Intersect`, `ID_PanelSolidEdit` | yes |
|  | Null solid created - deleted; boolean operation(s) failed | Sólido nulo creado - eliminado; Fallaron … operaciones booleanas | acadres 22207, 22133; the console (union/s02, s08) | yes |
|  | Box; 3D Solid; Solid type, Box; History, None, Show History; Solid History | Prisma rectangular; Sólido 3D; Tipo de sólido, Prisma; Historial, Ninguno, Mostrar historial; Historial de sólido | es-es acad.cuix `ID_Box`'s menu item (ACAD_297, `Pri&sma rectangular`) and help (ACAD_1412); the ribbon and toolbars say `De textura cuadrada` (`ID_RBN_CMDBTN_BOX`, TBB_0179), the material mapping's string (XLS_1817) reused by Autodesk's mistake, not copied; LIST's lines (solid/p01); 3D Solid and Solid History, ours | partly |
|  | Wedge, Pyramid; Modeling; Solid type Wedge, Pyramid; Base radius, Top radius, Sides, Type, Inscribed, Circumscribed | Cuña, Pirámide; Modelado; Tipo de sólido Cuña, Pirámide; Radio de base, Radio superior, Lados, Tipo, Inscrito, Circunscrito | es-es acad.cuix `ID_Wedge`, `ID_Pyramid`, `ID_Panel3D_Modeling`; LIST's lines and the keywords (solid/w01, y01, y02); the palette's rows not seen in Spanish | partly |
|  | Cylinder, Cone; Elliptical, Major radius, Minor radius, Base/Top major and minor radius | Cilindro, Cono; Elíptico, Radio mayor, Radio menor, Radio mayor/menor de base, Radio mayor/menor superior | es-es acad.cuix `ID_Cylinder`, `ID_Cone`; LIST's lines and the keywords (solid/c01, c04, k01, k03); `Radio menor superior` and the palette's rows, ours | partly |
|  | Extrude; Extrusion, Extrusion height, Taper angle | Extruir; Extrusión, Altura de extrusión, Ángulo Inclinación | the console (extrude/x01–x11, es-ES): prompts, keywords, messages and LIST's lines; `Extruir` and the palette's value, ours | partly |
|  | Revolve; Start angle, Angle of revolution, Direction vector | Revolución; Ángulo inicial, Ángulo de revolución, Vector de dirección | the console (revolve/r01–r09, es-ES): prompts, keywords, messages and LIST's lines; `Revolución` the tool's label, ours | partly |
|  | Presspull; Select object or bounded area | Presionar/Tirar; Seleccione un objeto o un área delimitada | the 2027 tables (31244, 53916, 292); `Presionar/Tirar` on the ribbon and `Múltiple` as declared, **unverified** (no console run can click) | partly |
|  | Presspull on a face: Specify offset distance; extrusion(s) created, face(s) offset | Especifique la distancia de desfase; extrusión/extrusiones creada(s), cara(s) desfasada(s) | the 2027 tables (67, 55300, 11379), as the English desktop's lines show them | partly |
|  | Slice, Section; slicing plane, keep Both sides, planar Object | Corte, Sección; plano cortante, mantener Ambos lados, Objeto plano | es-es acad.cuix `ID_Slice`, `ID_Section`; the console (slice/s01–s13, section/c01–c09, es-ES): prompts, keywords, messages | yes |
|  | Fillet Edge, Chamfer Edge; FILLETEDGE's and CHAMFEREDGE's prompts, keywords and messages | Empalmar aristas, Achaflanar aristas; ARISTAEMPALME, ACHAFLANAARISTA | es-es acad.cuix `ID_FILLET_EDGE`, `ID_CHAMFER_EDGE`; the help's titles with the English GUIDs (0546E8D5, 9CE971E3); the console (filletedge/f01–f07, chamferedge/c01–c07, solid-edits/p202–p239, es-ES), the accept's distances (50252 with 22196, 22197; p222) and the refusals (22180, 22191, 22203, 29677; p215–p218, p231) among them; ACIS's `Error en operación de modelado:` (c04), FILLETEDGE's failure lines from the tables (22186, 22187), never seen together; the grip's `>>Precise radio o [Salir]:` from the table (56015), as the desktop's Spanish writes it (solid-edits/d04-c) | partly |
|  | Extrude, Move, Rotate, Offset, Taper, Delete, Copy faces; SOLIDEDIT's prompts, keywords and messages | Extruir, Desplazar, Girar, Desfasar, Inclinar, Suprimir, Copiar caras; EDITSOLIDO | es-es acad.cuix `ID_FaceExtru`…`ID_FaceCopy`; the help's title (D54C266B); the 2027 tables 22319–22464 and the console (solidedit/e01–e12, es-ES), the face pick's, Undo's and the zero values' messages among them (solid-edits/p300, p304, p305, p321, p324–p336), the offset's bound (22361, p344) and SOLIDCHECK's value (p335) | yes |
|  | Sphere, Torus; Torus radius, Tube radius | Esfera, Toroide; Radio de toroide, Radio de sección | es-es acad.cuix `ID_Sphere`, `ID_Torus`; LIST's lines (solid/h01, r01); the palette's rows, ours | partly |
|  | Match properties | Igualar propiedades | C F1EB0CCC-49E4-4798-A12E-709795CAD1C2 | yes |
|  | Array; Rectangular, Polar, Path array | Matriz; Matriz rectangular, Matriz polar, Matriz de camino | C 181BF535-D6F4-4B90-B04D-EB99C5488DAB; P ax26res 1186, X XLS_00021865 | yes |
| Annotate | Single line text, Edit | Texto en una línea, Editar | C 8739509C-15A7-4582-BF7C-3D83ED2A23B5 | yes |
|  | Linear, Aligned, Angular, Radius, Diameter, Baseline, Continue, Adjust space | Lineal, Alineada, Angular, Radio, Diámetro, Línea base, Continuar, Ajustar espacio | C DEB94C8F-064F-4E44-AB7A-D157DA166581, C 7CE4EF2B-93C6-423A-9401-664F3FE0829A; X TBB_0002 | yes |
| Block | Create block, Insert, Purge | Crear bloque, Insertar, Limpiar | C 7625417C-BFA4-4BEB-8A19-109778AA1E30, C D68BA47B-A79D-4F58-9715-0569CC24BCEF | yes |
|  | Define attributes, Edit attributes | Definir atributos, Editar atributos | C 19B6B720-B40B-42B6-A521-888C1A383F34, C AB03D5EE-6B27-492A-8147-671D0F536CB5 | yes |
|  | Attribute display; Attribute definition | Visualizar atributos; Definición de atributo | X ACAD_147 (the menu); X XLS_0011 (Quick Properties) | yes |
| View | Zoom, Pan; Window, Previous, Extents | Zoom, Encuadre; Ventana, Previo, Extensión | C 66E7DB72-B2A7-4166-9970-9E19CC06F739 | yes |
| Inquiry | Measure, Area | Medir, Área | C 4C31CB59-338C-4812-991D-29414329611E | yes |
|  | Region/Mass Properties; MASSPROP's report (Mass, Volume, Bounding box, Centroid…) | Propiedades físicas y de región; Masa, Volumen, Cuadro delimitador, Centro de gravedad… | es-es acad.cuix `ID_Massprop` (ACAD_187); the 2027 tables 22082–22165 and console (solid/m01–m09) | yes |
| Edit | Undo, Redo, Erase | Deshacer, Rehacer, Borrar | C BC96A2AA-2AEE-47C0-B1F2-85F8B60663D6 | yes |
| Clipboard | Copy, Cut, Paste, Copy with base point | Copiar, Cortar, Pegar, Copiar con punto base | C 345B759D-D758-488A-9E85-542A30A901C4, CU B6A9C126-230D-47F5-8973-464BC80E3736 | yes |
| Selection | Window, Crossing | Ventana, Captura | P acadres 63424 (the lasso's tooltip, filled with the keywords of `Designar objetos`, the console's) | yes |
| Properties | General, Geometry | General, Geometría | DYK 94C065AB-FF9E-4752-B778-23D2FBB87E18 | yes |
|  | Color, Layer, Linetype, Lineweight, Dim style | Color, Capa, Tipo de línea, Grosor de línea, Estilo de cota | C 99AFB412-CEE2-4C12-B7AD-E11E9389BBF9 | yes |
|  | ByLayer, ByBlock | PorCapa, PorBloque | same | yes |
|  | Object color; No selection | Color de objeto; No hay selección | P gridres 109, X XLS_00021912; P acopmRes 177 | yes |
|  | \*VARIES\* | \*VARIOS\* | DYK 94C065AB-FF9E-4752-B778-23D2FBB87E18 | yes |
|  | Start X, End X, Closed, Vertex X, Current Vertex | Inicio X, Fin X, Cerrado, Vértice X, Vértice actual | P ax26res 7, 10, 251, 1, 18 | yes |
|  | Center X | Centro X | P ax26res 14 | yes |
|  | Height, Rotation, Scale, Pattern | Altura, Rotación, Escala, Patrón | C AAD65B06-E480-49EA-B97D-57DDEA36783C | yes |
|  | Justify; Middle center | Justificar; Medio centro | P ax26res 54, 116 | yes |
|  | Line space factor, Line space distance, Line space style (At least, Exactly), Defined width (an MTEXT's) | Factor de espacio de línea, Distancia de espacio de línea, Estilo de espacio de línea (Mínimo, Exactamente), Anchura definida | P ax26res 120, 330, 121, 122, 732 | yes |
|  | Measurement, Text override | Medidas, Modificar texto | P ax26res 154, 211 | yes |
|  | Rotated, Aligned, Radial, Diametric, Angular Dimension; Lines & Arrows, Fit, Primary Units; Arrow size, Center mark size, Ext line ext, Ext line offset, Text offset, Text position X, Text rotation, Dim scale overall, Decimal separator, Suppress trailing zeros, Precision (a dimension's) | Cota girada, Cota alineada, Cota radial, Cota diamétrica, Cota angular; Líneas y flechas, Ajustar, Unidades principales; Tamaño de flecha, Tamaño de marca de centro, Ext de línea de extensión, Desfase de línea de extensión, Desfase de texto, Posición de texto X, Rotación de texto, Escala de cota general, Separador decimal, Suprimir ceros a la derecha, Precisión | P ax26res 287–292, 141–143, 174, 176, 217, 182, 186, 223, 210, 169, 149, 235, 156 | yes |
|  | Invisible, Constant, Verify, Preset, Lock position | Invisible, Constante, Verificar, Prestablecer, Bloquear posición (the palette); Verificable, Predefinido (ATRDEF's modes) | P ax26res 257–260, 359; C 5C99524B-B5BB-4067-AE18-BD3575F29DBF and the console (blocks/p03) | yes |
|  | Attributes; Tag, Prompt, Value; Misc | Atributos; Identificador, Solicitud, Valor; Varios | P ax26res 1500, 34, 33, 35, 25 | yes |
|  | Delta X, Length, Angle (a line's Geometry) | Incremento X, Longitud, Ángulo | desktop line/d16 | yes |
|  | Radius, Diameter, Circumference, Area, Start/End angle, Major/Minor radius, Contents | Radio, Diámetro, Circunferencia, Área, Ángulo inicial/final, Radio mayor/menor, Contenido | P ax26res 252, 262, 263, 253, 87, 88, 103, 104, 57 | yes |
|  | Radius ratio, Major axis vector X, Minor axis vector X (an ellipse's Geometry) | Relación del radio, Vector de radio mayor X, Vector de eje menor X | P ax26res 105, 47, 46; desktop ellipse/d08 | yes |
|  | Data Points; Number of fit points, Current Fit point, Fit point X; Number of control points, Current Control point, Control point X, Weight; CV frame; Show, Hide (a spline's) | Puntos auxiliares; Número de puntos de ajuste, Punto de ajuste actual, Punto de ajuste X; Número de puntos de apoyo, Punto de apoyo actual, Punto de apoyo X, Peso; Marco de vértices de control; Mostrar, Ocultar | P ax26res 74, 69, 101, 72, 71, 73, 70, 912, 913 (the CV frame 912, not 1248's `Mostrar marco…`: desktop spline/d10 cuts it at `Marco de vértices d…`) | yes |
|  | Method, Degree, Periodic, Planar, Start / End tangent vector X, Fit tolerance; Fit, Control Vertices; Chord, SqrtChord, Uniform, Custom (a spline's Misc and values) | Método, Grado, Periódica, Plana, Inicio vector de tangente X / Vector de tangente final X, Ajustar tolerancia; Ajustar, Vértices de control; Cuerda, RaízcuadradaCuerda, Uniforme, Personalizado | P ax26res 914, 278, 916, 96, 75, 76, 99, 915, 911, 84; desktop spline/d10, spline-knots/d02 | yes |
|  | Total angle, Arc length (an arc's Geometry) | Ángulo total, Longitud de arco | P ax26res 89, 90 | yes |
|  | Type, Predefined, User-defined, Custom, Pattern name, Annotative, Origin X, Associative, Island detection style, Outer; Cumulative Area (a hatch's) | Tipo, Predefinido, Definido por el usuario, Personalizado, Nombre de patrón, Anotativo, Origen X, Asociativo, Estilo de detección de islas, Exterior; Área acumulada | P ax26res 83, 84, 85, 925, 358, 113, 114, 928; AcOpmExtRes 105 | yes |
| Colours | Red, Yellow, Green, Cyan, Blue, Magenta, White | Rojo, Amarillo, Verde, Cián, Azul, Magenta, Blanco | C 14BC039D-238D-4D9E-921B-F4015F96CB54 | yes |
| Layers | Layer Properties Manager; Current layer (the toolbar: Layer Properties Manager, below) | Administrador de propiedades de capas; Capa actual | C B297EBD9-D68C-47E1-87CE-1B3798496599 | yes |
|  | Layer - Not Deleted, Layer - Current Layer Off, Layer - Name Already Exists, Layer - Rename (the manager's task dialogs) | Capa - Sin suprimir, Capa - Capa actual desactivada, Capa - El nombre ya existe, Capa - Cambiar nombre | `AcTaskDialogs.resources.dll`, `AcLayer.resources.dll` (2027, en-US and es-ES) | yes; partial (`Capa` for `%ObjectName%`) |
| Text Style dialog | Text Style; Current text style:; Styles:, All styles, Styles in use; Font, Font Name:; Size, Height; Set Current, New..., Delete, Apply, Cancel, Close; New Text Style, Style Name:, OK | Estilo de texto; Estilo de texto actual:; Estilos:, Todos los estilos, Estilos en uso; Tipo de letra, Nombre del tipo de letra:; Tamaño, Altura; Definir actual, Nuevo..., Suprimir, Aplicar, Cancelar, Cerrar; Nuevo estilo de texto, Nombre de estilo:, Aceptar | D acadres 515 (title, 33884, 967, 2098, 920, 2097, 33886, 1258, 1257, 1259, 915, 917), 306 (2105, 1); P acadres 9038, 9039, 9033, 5835 (Close, what Cancel becomes after Apply) | yes |
| Dimension styles | Dimension Style Manager; Current dimension style:; Styles:, List:, All styles, Styles in use; Set Current, New..., Modify..., Close; Set current, Rename, Delete (the manager, its list's menu) | Administrador de estilos de cota; Estilo de cota actual:; Estilos:, Lista:, Todos los estilos, Estilos en uso; Definir actual, Nuevo..., Modificar..., Cerrar; Definir actual, Cambiar nombre, Suprimir | D AcDimRes 701 (title, 3018, 3010, 3033, 3027, 3028, 1); P AcDimRes 5601, 5610, 5611; the Styles list's shortcut menu, AcDimRes MENU 706 (0xA5A4, 0xA5A1, 0xA5A2) | yes |
|  | Create New Dimension Style; New Style Name:, Start With:, Continue, Cancel; New Dimension Style:, Modify Dimension Style:, OK; Lines, Symbols and Arrows, Text, Fit, Primary Units (Create New, New and Modify, their tabs) | Crear estilo de cota; Nombre de nuevo estilo:, Comenzar por:, Continuar, Cancelar; Crear estilo de cota:, Modificar estilo de cota:, Aceptar; Líneas, Símbolos y flechas, Texto, Ajustar, Unidades principales | D AcDimRes 702 (title, 3003, 3005, 3045, 2), 304:1; P AcDimRes 5609, 5608, 6000–6003, 6013 | yes |
|  | Dimension lines, Baseline spacing:, Extension lines, Extend beyond dim lines:, Offset from origin:; Arrowheads, Arrow size:, Center marks, None, Mark; Text appearance, Text height:, Text placement, Offset from dim line:; Scale for dimension features, Use overall scale of:, Fine tuning, Draw dim line between ext lines; Linear dimensions, Precision, Decimal separator:, Zero suppression, Trailing, Angular dimensions, Precision: (the tabs' groups and labels) | Líneas de cota, Intervalo de línea base:, Líneas de referencia, Ampliar líneas de cota:, Desfase desde origen:; Extremos de cota, Tamaño de flecha:, Marcas de centro, Ninguna, Marca; Aspecto del texto, Altura de texto:, Ubicación del texto, Desfase de línea cota:; Escala para funciones de cota, Usar escala general:, Ajuste preciso, Dibujar línea de cota entre líneas de referencia; Acotaciones lineales, Precisión:, Separador decimal:, Supresión de ceros, A la derecha, Acotaciones angulares, Precisión: | D AcDimRes 302 (2563, 2567, 2569, 2574, 2575), 301 (2570, 2579, 2571, 2702, 2703), 303 (2619, 2622, 2628, 2626), 305 (2590, 2682, 2591, 2687), 307 (2592, 2713, 2596, 2602, 2653, 2603, 2606) | yes |
|  | ',' (Comma), '.' (Period), ' ' (Space) (the Decimal separator list) | ',' (Coma), '.' (Periodo), ' ' (Espacio) | P acdb26res 6151, 6150, 6152 | yes |
| Palettes' frame | Layer Properties Manager (its title bar); Close, Properties (the title bar's buttons); Move, Size, Close, Allow Docking (its properties menu); the three Ctrl hints while it is dragged | Administrador de propiedades de capas; Cerrar, Propiedades; Desplazar, Tamaño, Cerrar, Permitir anclaje; Pulse la tecla Ctrl para evitar el anclaje. Pulse la tecla Ctrl para permitir el anclaje. Suelte la tecla Ctrl para evitar el anclaje. | X WorkspaceRoot XLS_00014402 (acad.CUIX); adui26res.dll 61536, 15, MENU 134 (PaletteOptionsMenu: 32775, 32776, 32774, 32778), 17, 19, 20 | no |
| Palettes' anchoring | Anchor Left, Anchor Right, Auto-hide (the properties menu); Auto-hide (the title bar's button) | Anclaje a la izquierda, Anclaje a la derecha, Ocultar automáticamente; Ocultar automáticamente | adui26res.dll MENU 134 (PaletteOptionsMenu: 32793, 32791, 32777; the trailing < and > drawn apart, a physical side's sign), 14 | no |
| Layer Properties Manager | New Layer (Alt+N), Delete Layer (Alt+D), Set Current (Alt+C) (its toolbar); Current layer: {0}; {0}: {2} layers displayed of {1} total layers, {0}: {2} of {1} total (the status line, the shorter where the longer does not fit); All (the filter it names) | Nueva capa (Alt+N), Suprimir capa (Alt+U), Definir actual (Alt+C); Capa actual: {0}; {0}: {2} capas mostradas de {1} capas totales, {0}: {2} de un total de {1}; Todas | AcLayer.resources.dll's tbbtnNewLayer_, tbbtnDeleteLayer_, tbbtnCurrentLayer_ (`.ToolTipText`, the Alt key this language's), CurrentLayerStatusText, OverallStatusText, OverallStatusText_Shortening; acdb26res.dll 9050 | no |
| Blocks palette | Current Drawing (its tab); Current Drawing Blocks; Filter... (the filter's hint); Extra Large Icon, Large Icon, Medium Icon, Small Icon, List (the view); Options; Insertion Point, Scale, Uniform Scale, Rotation, Angle | Dibujo actual; Bloques del dibujo actual; Filtrar...; Icono muy grande, Icono grande, Icono mediano, Icono pequeño, Lista; Opciones; Punto de inserción, Escala, Escala uniforme, Rotación, Ángulo | AcWindows.resources.dll's BP_Tab_CurrentDrawing, BP_CurrentDrawingTitle; its BAMLs blockstream/palettetabshareddictionary (the hint, TextBlock_39), viewmodeswitcher, insertionoptionsusercontrol (X:, Y:, Z: as English's) | no |
| Properties palette | Style (a text's row, in its Text category) | Estilo | P ax26res 39 | no |
| Drawing aids | Linetype scale (global scale factor), Drawing units, Precision | Factor de escala global, Unidades de dibujo, Precisión | C 47B3793A-37BF-45FC-94CB-670433ADD366, C 75419F91-18B8-47EE-9272-3196ACC95977 | yes |
| Keys | Enter, Esc, Del, Ctrl, Shift, Tab, Spacebar | Intro, Esc, Supr, Ctrl, Mayús, Tab, barra espaciadora | GS 29B2169B-01D9-429B-9DCD-5D3552E5E68E, CU B6A9C126-230D-47F5-8973-464BC80E3736 | yes |
| Command line | Command line; Command history | Línea de comando; Historial de comandos | X ACAD_2669, P dwgaidsRes 1204; P dwgaidsRes 1328, 1330 | yes |
| Shortcut menu | Shortcut menu; Repeat ‹command›, Enter, Cancel | Menú contextual; Repetir ‹comando›, Intro, Cancelar | C D4A2C069-3AAD-492D-84C2-4134C7031B2F; X ACAD_1897, ACAD_1758, ACAD_1923 | yes |
|  | Clipboard; Osnap Overrides; Properties | Portapapeles; Modificaciones de REFENT; Propiedades | C D4A2C069-3AAD-492D-84C2-4134C7031B2F, DYK 18389CD1-2F81-4185-A459-F59AE311D637; Osnap Overrides acad.cuix's CMCOMMAND (ACAD_2602); Modificaciones de REFENT the 2027 desktop's Command menu (probe line/d07: the help's "submenú Modificaciones de referencias", C 8F5E5431-9EFB-414E-BC6D-2C65EFB2DAC3, is not what it shows) | yes |
|  | Dimension Style (the Edit menu over dimensions) | Estilo de cota | X ACAD_2000 | yes |
|  | Copy Selection, Deselect All; Copy with Base Point (Clipboard ▸) | Copiar selección, Anular selección; Copiar con punto base | acad.cuix's CMEDIT (PM_0007) and Clipboard ▸ (PM_0114), en-US and es-ES | yes |
| View | Top, Bottom, Front, Back, Left, Right (view menu, -VIEW) | Superior, Inferior, Frontal, Posterior, Izquierda, Derecha | desktop view/e01-3; X TBB_0301–0305 | yes |
|  | SW / SE / NE / NW Isometric | Isométrica SO / SE / NE / NO | desktop view/e01-3 | yes |
|  | Custom View | Vista personalizada | P acadres 40867 | yes |
|  | Orbit; 3D Orbit | Órbita; Órbita 3D | P AcVMToolsRes 47091; C 85CE824C-0AF4-4890-8487-ADBC92BF08F1 | yes |
|  | Visual Styles (the tool); 2D Wireframe, Hidden, Conceptual; VSCURRENT's keywords and defaults | Estilos visuales; Estructura alámbrica 2D, Oculto, Conceptual; `[estructuraalámbrica2d/ocUlto/Conceptual]`, `<Oculto>` | acadres 41794, 41445, 8027, 23314, 23337; the console (visualstyle/v02, v05); the tool's name, ours beside 62833's `Controles de estilo visual` | partly |
|  | Plan view, View point, Preset views, UCS icon, Elevation (tool names) | Vista en planta, Punto de vista, Vistas predefinidas, Icono SCP, Elevación | X ACAD_112, P acrenderRes 2085; X ID_TbViewpoi; P AcSceneRes 5143; P AcVMToolsRes 4115; P ax26res 59 | yes |
| ViewCube | ViewCube; Home; Parallel; Set Current View as Home | ViewCube; Inicio; Paralelo; Definir vista actual como inicio | C E6D3896C-AF39-4F5C-A57C-CACE2A1117F9, C 3CE31F02-64A5-4BB8-9461-4C4F659C63B7 | yes |
|  | TOP, FRONT, LEFT; BOTTOM, BACK, RIGHT (faces); N, E, S, W | SUPERIOR, FRONTAL, IZQUIERDA; INFERIOR, POSTERIOR, DERECHA; N, E, S, O | desktop view/e01-1 and names/e01 (each face in the WCS; AcVMToolsRes 629–634, `Atrás` for Back, are not the cube's); the help's captures | yes |
|  | Rotate clockwise / counterclockwise; View the face above… | Girar en sentido horario / antihorario; Ver la cara de arriba… | C A90F5F1C-B338-4BDE-9D05-F26BFFE3B3A5 (prose: «en el sentido de las agujas del reloj o en el sentido inverso»); no table holds the tooltips, and reading them on the desktop needs the mouse | no |
| UCS menu | WCS; New UCS; Unnamed | SCU; Nuevo SCP; S-nombre | C 00815EB6-B218-410D-AF53-A5241BB53AA0; S-nombre the 2027 desktop's menu (probe ucs/e01-8) | yes |
| Open source | Open source; the code; MIT licence | Código abierto; el código; licencia MIT | the landing's own words, no AutoCAD term (`.claude/rules/i18n.md`, «Claims and copy») | — |
| Docs | Docs; Documentation; Build with MellowCAD; API reference; Not published yet | Documentación; Construir con MellowCAD; Referencia de la API; Aún no publicado | the site's own words, no AutoCAD term; «Build» is written in English only (`.claude/rules/docs.md`) | — |
| Search | Free online CAD, 2D and 3D, no sign-up, AutoCAD commands, aliases | CAD online gratis, 2D y 3D, sin descargas ni registro, comandos de AutoCAD en español, alias | Spanish Google autocomplete and ranking titles, 27/09/2026; the visibility audit, 05/11/2026 (see Search texts, below) | yes |

The Loft Settings dialog (LOFT's Settings, 13/12/2026), «Parámetros de solevación»: every label
acadres 33662's, the `&` of its access key dropped; Normal to's list acadres 33771–33774; its two
messages 9018 and 9020.

## Register

- **Landing:** tú, short sentences, the English tone («Escribe L. Pulsa Intro. Dibuja.»).
- **Editor:** Autodesk's register — labels as infinitives and nouns («Guardar dibujo», «Definir
  actual»), sentences in usted («Escriba un comando»).
- **Neutral Spanish:** no vosotros or voseo; «equipo» or «dispositivo», «archivo», «ratón» (as
  Autodesk's help writes it); «» in prose, em dashes attached to the aside.

## Search texts

- **Spanish** (Google's suggestions in Spain, Mexico, Argentina, Colombia and Chile and the titles
  ranking there, 27/09/2026; Trends, autocomplete and results pages of the visibility audit,
  05/11/2026, `~/seo-data/audit-2026-11-05/keywords-es-pt.md`): the home's main query is «cad online
  gratis», with «cad gratis online», «cad 2d online gratis» and «programa cad gratis online» —
  KulmanLab is n.º 1 for all four in Spain and Mexico with exact titles — and «cad online» (2.0 in
  Spain, «autocad» = 100). The modifiers people add: «sin registro», «2d», «en español» and, in
  Mexico, «en línea»; «CAD online» is still said so, as «en línea» alone finds file viewers. Never
  «AutoCAD online gratis»: it is Autodesk's brand query and would read as if this were AutoCAD.
  Title: «CAD online gratis: 2D, 3D y comandos de AutoCAD — MellowCAD» (59); description: «Programa
  CAD gratis en tu navegador, con los comandos y alias de AutoCAD en español: dibujo 2D y sólidos
  3D, aún parciales. Sin descargas ni registro.» (150); the H1, the share card's eyebrow and the
  footer: «CAD online gratis con comandos de AutoCAD». The lead carries the terms the H1 lacks
  (navegador, en español, 2D, 3D).
- **The DXF page** (`/es/docs/open-dxf`; the audit's autocomplete, 05/11/2026,
  `keywords-es-pt-universe.csv`): «abrir dxf online gratis» is the most widespread (suggested in
  the six Spanish-speaking markets and in Brazil), then «visor dxf online gratis», «abrir dxf
  online», «visor dxf online», «abrir dxf en linea» and «visor dxf sin instalar». Title «Abrir un
  archivo DXF online»; search title «Abrir DXF online gratis: visor DXF sin instalar» (59 with the
  brand); description «Abre un archivo DXF gratis en tu navegador, sin subirlo: …» (151). «editor
  dxf online» belongs to the edit page.
- **The DXF edit page** (`/es/docs/edit-dxf`; Google's autocomplete in Spain, Mexico, Argentina
  and Colombia, 12/11/2026): «editor dxf online gratis» in all four, «editar dxf online (gratis)»,
  «editar archivo dxf online», «editar dxf en linea» (Mexico, Colombia), «crear archivo dxf».
  Title «Editar un archivo DXF online»; search title «Editor DXF online gratis: editar y guardar
  DXF» (58 with the brand).

## Command language

`/es/draw` speaks Spanish AutoCAD 2027's command language, as its language pack does: Spanish
command
names and aliases, prompts and keywords, with `_` plus the global name or keyword in every language
(`_LINE`, `_C`). Each command's entry carries its Spanish name after `· es`. Sources and the
state of each piece (`cad/locales/es.json`; each GUID resolves as "Sources",
above, explains):

- **Names:** every one from the title of Autodesk's 2026 Spanish help page with the English page's
  GUID — verified. `DIMANGULAR` is ACOANGULAR, ACOANG its alias: AutoCAD 2027's console answers
  ACOANGULO, which older transcripts gave, as an unknown command (dimensions/p334, p363). Our own
  commands take the Spanish base name and the initials of their Spanish construction: `CIRCULOD`,
  `CIRCULO2P`, `CIRCULO3P`, `ARCOICF` (Inicio, Centro, Fin), `ARCOCIF`, `ELIPSEC`, `ELIPSEARCO`.
  Rows without their own line: `UNDO` `DESHACER`, `U` → `H` (a command of its own in Spanish, "equivale a
  deshacer 1"), `REDO` `REHACER`, `SNAP` `FORZCURSOR` / `FC`, `FROM` `DESDE`,
  `BLOCKSPALETTE` `PALETABLOQUES`. `REGEN` / `RG` and `REGENT` / `RGT` (REGENALL) from the 2027
  `acad.pgp` and the console's U (primitives/p502).
- **Workspace:** `UNIDADES`, `ESCALATL`, `LIMPIAPANTACT` and `LIMPIAPANTDES` from the Spanish pages
  with the English GUIDs (1DAE2080, 47B3793A, 1D51E778, 7C9CDCC6); the dialog's
  `Unidades de dibujo`, `Longitud`, `Tipo`, `Precisión`, `Decimales`, `Escala de inserción`,
  `Muestra de salida` and INSUNITS' `Milímetros`, `Centímetros`, `Metros` from 75419F91 and
  A58A87BB, the status bar's `Limpiar pantalla`, `Personalización`, `Espacio modelo` and
  `MODELO` from E3B34B0A and 5FD72B72.
  `UNS`, `DDUNITS` and `EC` are the 2027 `acad.pgp`'s; ESCALATL's prompt is the console's
  (blocks/p218, corners/p156).
- **Palettes:** `CAPA` / `CA`, `CERRARCAPA`, `PROPIEDADES` / `PR` and `CERPROP` from the Spanish
  pages with the English GUIDs (9123091A, 9D0D75C7, DC3674C5, 6F265AEA) and the 2026 Spanish
  getting-started pages (`CAPA o CA`, `escriba PR`); the manager's `Estado`, `Nombre`, `Act`,
  `Bloquear`, `Color`, `Tipo de línea`, `Grosor de línea` and `Definir actual` from its reference
  page
  (B297EBD9), the drop-down's `Todo` from the predefined filter of the same name. `CH` and `MO`
  stay English: the Spanish file gives `CH` to CHAFLAN.
- **Attributes:** `ATRDEF`, `-ATRDEF`, `ATREDIT`, `EDITATR` and `ATRVIS` from the Spanish pages with
  the English GUIDs, as are the keywords Invisible, Constante, Verificable, Predefinido and Bloquear
  posición. The aliases `AT`, `-AT`, `ATR` and `DDATTE` are the 2027 `acad.pgp`'s (`-ATR` is
  -ATREDIT's, not built). -ATRDEF's prompts, the modes line with `S`/`N` and its two spaces,
  INSERT's `Indique valores de atributo` and ATRVIS's `[Normal/ACT/DES] <Normal>` are 2027's console's
  (blocks/p03, p311, p335); ATREDIT's and EDITATR's question and refusals are atteditRes.dll's and
  AcEAtteditRes.dll's (es-ES). **Unverified:** the Edit Attribute Definition labels.
- **3DPOLY:** `3DPOL` and `3P` from the 2027 `acad.pgp`; its prompts, `[Cerrar/desHacer]`, `Ya se
  han deshecho todos los segmentos.` and the other commands' words of a 3D polyline (`polilínea
  3D`) from 2027's console (3dpoly/p01–p29.es) and tables 20170, 20288, 20635 and 25596; the
  palette's `Polilínea 3D`, `Vértice Z`, `Ajustar/Suavizar` and `Ninguna` from the Spanish desktop
  (3dpoly/d03); TRIM's, EXTEND's and JOIN's words of one from 2027's console (3dpoly/p30–p78.es)
  and tables 1127, 46864 and 20624, `segmentos unidos en2 polilíneas 3D` as table 295 and the
  console print it, its space missing; CHAMFER's refusal as the console words it (names/p17).
- **SPLINE:** the name from the Spanish page with the English GUID (`SPLINE`; SPLINEDIT is
  `EDITSPLINE`); `SPL`, the keywords `Método`, `Nudos`, `Grado`, `Ajustar`, `VC`,
  `iniciar Tangencia`,
  `finalizar Tangencia`, `Cerrar`, `desHacer` and the prompts `Precise tangente inicial`,
  `Precise tangente final` and `Indique grado de spline` from aCADemia's 2011 captures of the
  Spanish
  product; every prompt, keyword capital (`[Cuerda/raíz cuaDrada/Uniforme]`), refusal and the
  settings line are 2027's console's (spline/p01.es, p02.es, p108, p111.es, p113.es, p125.es,
  p155.es), which asks no `Precise tangente` at the closure (p124.es); Object's `Objeto`, `Designe
  polilínea de ajuste de spline` and `No se ha encontrado ninguno.` (spline/p114.es, pedit/p178.es),
  not EXPLODE's `No hallada.`. The ribbon's
  `Ajuste de spline` and `VC de spline` are the ribbon's tooltips (acad.cuix), the palette's
  `Parametrización de nudos` ax26res 910.
- **SPLINEDIT:** `EDITSPLINE` (table 52827) and `SPE` from the 2027 Spanish `acad.pgp`; every
  prompt, keyword and message from 2027's console (spline-knots/k57–k146.es), whose `initget`
  spells some words per prompt (`añaDIr` and `dEsplazar` at Fit data, `Añadir` and `Desplazar` at
  Edit vertex, `Polilínea` at a closed spline's first prompt, eXit's hidden `SA` or `S`).
  The ribbon's `Editar spline` is the ribbon's (X ID_RBN_CMDBTN_SPLINEDIT).
- **PEDIT:** `EDITPOL` and `PE` from the 2027 Spanish `acad.pgp`; every prompt, keyword and
  message from 2027's console (pedit/p01–p146.es), whose `initget` spells Join `Juntar` at a 2D
  polyline's prompt and `Unir` at a 3D one's, eXit `Salir` at Edit vertex and the hidden `SAlir`
  beside `SA` at the first prompt, and the default of Next `<U>`; Fit `curVar`, Decurve
  `anularcuRVatura` and its hidden twin `ELiminarcurva`, a 3D polyline's `Spline` listed `curva
  Spline` (p51.es, p55.es, p198.es). **Deviation:** Multiple's prompts list Spline `SPline` and a 3D
  polyline's `curvaB`, and declare `Eliminarcurva` (p196.es, p197.es): here as the single prompts
  spell them, a keyword's label being one per command. The ribbon's `Editar polilínea` is the
  ribbon's (X ID_RBN_CMDBTN_PEDIT). **Unverified:** Jointype's default `<Ambos>`, worded as the
  console words `<Alargar>` and `<Añadir>` (pedit/p105–p108); no probe left it at Both.
- **UCS:** `SCP` and `SIMBSCP` from the Spanish pages with the English GUIDs, as is `PLANTA`;
  the keywords `gUArdado`, `oBjeto`, `PRev`, `Vista`, `Univ`, `X`, `Y`, `Z`, `ejEZ`, `Objeto`,
  `Rest`,
  `Guardar`, `Supr`, the
  prompts `Indique origen de SCP`, `Precise punto en eje X o <Aceptar>`, `Precise punto en plano XY
o <Aceptar>`, the Named ones and `Nombre de scp actual: *UNIVERSAL*` from aCADemia's 2014 captures
  of the Spanish product, as are ejEZ's `Precise nuevo punto de origen` and `Precise punto en parte
positiva del eje Z` and Y's `Precise ángulo de rotación sobre eje Y`; `ACT/DES/Sin
origen/Origen` from the 2026 help and the same captures;
  PLANTA's `[scp Actual/SCP/Universal]` and `Indique nombre de SCP o [?]` from aCADemia's 2014
  capture ("Entorno de trabajo en 3D", 1.ª parte), whose Universal differs from SCP's Univ.
  AutoCAD 2027's Spanish console settles `Precise ángulo de rotación sobre eje X` and `…eje Z`
  (ucs/p124, p125), `*SIN NOMBRE*` in the prompt line, the `?` listing and Restore's
  `No se puede encontrar SCP "NOMBRE".`, PLANTA's words (ucs/p231, p234, p243, p253). Neither
  language's `acad.pgp` has an alias for UCS.
- **Views:** `PTOVISTA`, `-PTOVISTA`, `VISTA`, `-VISTA` and `3DORBITA` from the Spanish pages with
  the English GUIDs. From aCADemia's 2014 captures of the Spanish product ("Entorno de trabajo en
  3D", 1.ª parte; "Coordenadas", 9.ª parte), which beat the help where they differ: -PTOVISTA's
  `Dirección de vista actual:  VIEWDIR=…`, `Precise un punto de vista o [Rotación]` (the help says
  Girar), `Ángulo a partir del eje X en el plano XY`, `Ángulo a partir del plano XY`. AutoCAD
  2027's Spanish console settles the rest (view/p230, p236, p253, p300, p329): the orthographic
  list `[sUperior/Inferior/Frontal/Posterior/IZquierda/Derecha]<sUperior>`, the isometric keywords
  the first prompt declares unlisted, `SOIso` / `SEIso` / `NEIso` / `NOIso`,
  `Regenerando modelo.`, `*** Cambiando al SCU ***` / `*** Volviendo al SCP ***` (the table's other
  string says `Conmutando a SCU`), PLANTA's `No se puede encontrar SCP "NOMBRE".` (the table's
  `Imposible encontrar el SCP` is what neither PLANTA nor SCP's Restore writes, ucs/p234) and 3DORBITA's
  `Pulse ESC o INTRO para salir…`, in capitals where ENCUADRE's says `Esc o Intro`. Its installed
  `acad.pgp` and console give the aliases `-PV`, `PV` and `DDVPOINT` (PTOVISTA, p201, p260), `-VI`
  and `VI` (-VISTA and VISTA, p335), `3DO` and `ORBIT` (3DORBITA), `CUBE` (NAVVCUBE, p265), `E`
  and `-E` (ENCUADRE and -ENCUADRE, p201, p269). **Unverified:** the edge-on message. `NAVVCUBE`
  keeps its English name, with `[ACT/DES] <ACT>` (the console lists
  `Indique una opción [ACT/DES/Parámetros] <ACT>:`, p265; Parámetros is not built). From the
  Spanish help's captures: the view menu (Superior, Inferior, Izquierda, Derecha, Frontal, Posterior, Isométrica
  SO / SE / NE / NO), the cube's SUPERIOR, FRONTAL and IZQUIERDA and its compass's `O`; the menus
  (Inicio, Paralelo, Definir vista actual como inicio, SCU, Nuevo SCP, Sin nombre) from its pages.
  The cube's faces and compass and the preset views are the engine's words (`interface.viewCube`,
  `interface.view`), the menus' the editor's (`ViewCube`). The cube's INFERIOR, POSTERIOR and
  DERECHA are the 2027 desktop's (names/e01, each view set in the WCS: the cube turns with the
  UCS, which -VISTA's orthographic views change), Vista personalizada table 40867.
  **Unverified:** the roll and triangle tooltips (no table holds them).
- **Aliases:** every one is the installed 2027 `acad.pgp`'s (`research/strings/acad_es.pgp`), which
  the console loads: `L`, `C`, `A`, `REC`, `CP`, `DI`, `AA`, `Z`, `B`, `H`, `MP`, `CH` (corners/p103),
  `P` (pieces/p140), `DP` (pieces/p243), `BQ` and `-BQ` (blocks/p151), `IN` and `-IN` (blocks/p200),
  `MODBLQ`, `BMAKE`, `BMOD` and `ACADBLOCKDIALOG` for BLOQUE, `LINEWEIGHT` for GROSORLIN (names/p24),
  and those once marked † from transcriptions of older files: `ACOLIN`, `DIMLIN`, `ACOALI`,
  `ACOLINE`, `ACOCONT`, `ACORAD`, `ACODIA`, `ACOANG`, `PL`, `EL`, `U`, `FC` and `EC` (the language
  review of 31/10/2026). The 2026 Spanish "Hitchhiker's Guide" uses some
  English letters instead (M, O, TR, EX, MI, S, F, X); not followed, since the file maps them to
  other commands (`EX` is EXPORTAR). In Spanish `U` is UNIR and `H` undoes. `TEXTOM`'s aliases are
  `acad.pgp`'s `TXM` and `MTEXT` (`-TXM` for -TEXTOM): the Spanish shortcut guide gives it `T` and
  `MT`, but that page is a translation of the English one (it also lists `DT` for TEXTO), and the
  file keeps `T` on TEXTO, as the 2027 console does (`MT` is no command there), with `TEXTODIN`
  (text/p149, p150, p259, p260).
- **Prompts and keywords:** where a default touches the list, and where the answer is written
  against the colon, are the language's (`promptForms`, `answerForms`): Spanish spaces the arrays'
  main prompt, and writes the unit cell's answer against its colon (`…celda de unidad:0,0`,
  AcArrayRes 5717, arrays/p157), as DIMSPACE's in every language (`Designar cota base:50,-40`). From
  Spanish product captures (2012–2020) and the 2011–2026 Spanish
  help;
  where the help and the product disagree on capitals, the product wins (`punto a Atravesar`,
  `RAdio`, `jUstificar`, `ángUlo`, `EScala`). TEXTOM's corner prompts,
  `[Altura/Justificar/Interlineado/Rotación/Estilo/aNchura]`, `[Al menos/Exactamente]` (declared
  `Almenos`) and `textoM:` are the 2027 console's (text/p200, p202, p215), EDITARTEXTO's `[Simple/Múltiple]` too
  (table 21789, text/p249). The 2027 console settles what was once worded in Autodesk's style:
  CIRCULO's `Diámetro` and its prompt (circle/p105), ELLIPSE's `Incluido` and its centre and arc
  prompts (ellipse/p06), OFFSET's keywords and settings line (offset/p01, p119), SNAP's `ACT`/`DES`,
  HATCH's pattern name, scale and angle prompts (blocks/p220), the reference prompts of ROTATE and
  SCALE (transforms/p105, p172), the clipboard's base point (clipboard/p106) and SCP's replace
  question (ucs/p231); the palette rows of TEXTOM and SPLINE are `ax26res`'s (Interface terms).
  **Unverified** (no source found; worded in Autodesk's style): POLYGON's `Tipo` switch (ours), the
  title and question of TEXTOM's Unsaved Changes dialog (`Texto de líneas múltiples - Cambios sin
  guardar`; the tables hold only 25268, `TEXTOM – Cambios sin guardar`), the prompts of POL,
  CIRCULO and ARCO their coverage rows mark, and every dynamic-input label (Spanish AutoCAD's box
  shows the prompt and unlabelled fields; the labels are the nouns of its prompts).
- **Messages:** verified `Comando:`, `*Cancelar*` at `Comando:` and `*Cancelado*` inside a
  command (the 2027 desktop, probe line/d08, d19),
  `Comando "X" desconocido. Pulse F1 para obtener ayuda.` (the 2027 console),
  the snap tooltips, the hatch
  density message (partial) and `Las líneas no son coplanares.` (Autodesk's Spanish support article
  on it); FILLET's, CHAMFER's, TRIM's, POLYGON's, ELLIPSE's and SPLINE's prompts and reports,
  `*No válido*`, from the string table of Autodesk's AutoCAD 2027 Spanish language pack
  (`es-ES/acadres.dll`, read without installing it), paired with AutoCAD 2023's English by id;
  EXPLODE's `1 no se ha podido descomponer.` and `No hallada.` (the 2027 console, erase/p216,
  p328, p329); JOIN's prompts, `Convert to circle?` and its counts (the 2027 console,
  pieces/p300–p387, p396–p440). ERASE says no count, and an empty set nothing (erase/p00, p304).
  PURGE's prompts and reports (the 2027 console, blocks/p04, p141, erase/p326).
  `El círculo no existe.` (circle/p317), `Nombre de patrón desconocido.` (hatch/p03), `Radio de
  empalme es demasiado grande` (corners/p166), `Distancia de chaflán es demasiado grande`
  (corners/p182) and `Todos los efectos del comando han sido deshechos.` (3dpoly/p40) are the 2027
  console's, `Copia de {name}` the tables' (AcDimRes 155, acdb26res 10211). POLYGON's refusals are
  the 2027 console's (polygon/p02, p08). **Unverified:** the file errors, the clipboard and FROM
  notes (ours), block and dimension style not found (`blockUndefined`, `noMatchingDimStyles`: no
  transcript pairs them) and `Capa{n}` (partial). The F6 echo, ` <SCP dinámico activado>` /
  ` <SCP dinámico desactivado>`, is composed from table 33750's `SCP dinámico` and the other
  aids' echoes; **unverified** (the desktop pass, ucs/d11, was in English; no table holds it).
- **Sources beyond the help pages:** the Spanish alias guides
  ([2022 Product
  Insights](https://help.autodesk.com/cloudhelp/2022/ESP/AutoCAD-Product-Insights/files/GUID-DB0E87C4-2223-49ED-84F9-FBB3B6BA65A9.htm),
  [Did You
  Know](https://help.autodesk.com/cloudhelp/2022/ESP/AutoCAD-DidYouKnow/files/GUID-D2B4BF16-B1F7-4EF2-89AF-88ACE85FAD73.htm)),
  `initget` for local and global keywords and capitals anywhere
  ([2025](https://help.autodesk.com/view/ACD/2025/ENU/?guid=GUID-9ED8841B-5C1D-4B3F-9F3B-84A4408A6BBF)),
  the `_` and `.` prefixes ([CADforum](https://www.cadforum.cz/en/qaID.asp?tip=2425),
  [Autodesk's blog](https://blog.autodesk.io/working-with-non-english-version-of-autocad/)) and
  the University of Granada's transcript of the Spanish product
  ([PDF](https://www.ugr.es/~ega3/Unidad%20didactica%2001%20Sintaxis%20vectorial%202D.pdf),
  «Precise punto siguiente o [Cerrar/desHacer]»), all read before the Spanish product was
  installed; its console, tables and desktop now outrank them.
- **Z readouts:** `Altura de objeto` (the palette's General row, acopmRes 175), ID's
  `Precise punto` and the ribbon's `Coordenadas punto` from the 2026 Spanish help; DIST's and ID's
  reports the 2027 console's (inquiry/p104); the palette's `Inicio Z`, `Fin Z`, `Incremento Z` and
  `Elevación` ax26res 9, 12, 52 and 59.
- **DXFIN and a DXF opened:** `CARGADXF`, table 52635 (DXFOUT is `SALVADXF`, 52636, not built
  yet), which the 2027 `acad.pgp`'s `CARGADXF, *ABRE` loses to, as `SALVADXF` runs DXFOUT
  (dxf/x007.es). AutoCAD's lines for a file it discards are 2027's console's (dxf/x010.es,
  t-no-eof.es, t-bad-number.es) and tables 20539 and 20542: `Error en el encabezamiento del dibujo
  en línea 1.`, `… no es un archivo DXF válido`, `Error de lectura en DXF en línea 23.`, `Entrada
  DXF no válida o incompleta -- dibujo descartado.` The count of what a DXF leaves out is ours,
  AutoCAD having nothing to say (`objetos no abiertos`, `de una presentación`, AutoCAD's word for a
  layout, `No se ha podido leer`).
- **POINT, PTYPE, DIVIDE, MEASURE and Node:** the names by `getcname` in the 2027 console
  (`PUNTO`, `DIVIDE`, `GRADUA`; PTYPE is no console command, `TIPOPUNTO` from its dialog's string
  table and the `acad.pgp`'s `DDPTYPE, *TIPOPUNTO`), the aliases from the `acad.pgp` (`PU`, `DIV`,
  `GD`); the prompts and messages the console's (point/p01–p12, divide/p01–p15) and tables 20430–20443
  and 32824 (`Modos de punto actuales`), DIVIDE's block-name refusal `Nombre bloque no válido.`
  apart from -INSERT's `Nombre de bloque no válido.`; the Point Style dialog's labels
  `acddptyperes.dll`'s dialog 101 (`Estilo de punto`, `Tamaño de punto:`…), and the ribbon's
  `Varios puntos`, `Dividir`, `Medir` acad.cuix's (es-es); Node's -OSNAP word `PUNto` and its name
  `Nodo` tables 27408, 33203 and 73. The tool palette's Points drop-down (`Puntos`) and the
  dialog's accessible name of its images are ours †.
- **SOLID:** the name by the console (`SOLIDO`, solid2d/p09) and the alias from the `acad.pgp`
  (`SO`); the prompts tables 20607–20610's, the console's (`Precise primer punto`, `Precise segundo
  punto`, `Precise tercer punto`, `Precise cuarto punto o <salir>`, `Punto 2D no válido.`); the
  object `Sólido`, as the Properties palette names it (desktop solid2d/d03), and the tool `Sólido 2D`,
  acad.cuix's ID_Solid; LIST's lines the console's (`SOLIDO`, `de punto`, `y punto`, `hasta punto`,
  p21).
- **LEADER:** the name by the help page that shares the English GUID and the console (`DIRECTRIZ`,
  leader/p17), the alias from the `acad.pgp` (`DIREC`); the prompts AcDimRes 5507–5529's, the console's (leader/p17 and the others run in it); the palette's labels `ax26res.dll`'s by id (297, 115, 1069, 191–192, 174, 186, 169): `Precise punto inicial
  de directriz`, `Precise siguiente punto o [Anotación/Formato/desHacer] <Anotación>`, `Indique la
  primera línea de texto de anotación u <opciones>` (its `u` before a vowel), `Indique opción de
  formato de directriz [sPline/Recta/Flecha/Ninguna] <Salir>`, `Designe un objeto a copiar`; the
  object `Directriz`, its Type `Línea con flecha` and the others, Arrow `Cerrado relleno`, `Pos. texto
  vert.` `Encima` / `Centrado`; LIST's lines the console's (`Dirección horizontal`, `Vértice`, `Línea
  de conexión: DES`, `Flecha:     ACT`, `Tipo de trayectoria: Recta`, `Anotativo: no`, p20).
