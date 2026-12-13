# Brazilian Portuguese (`pt-BR`)

> **Command language:** `localized`, Brazilian Portuguese AutoCAD's. **Status:** `live` since
> 31/10/2026, at `/pt-br` (a `draft` earlier that day): the site, the editor, the four "Use" pages,
> the engine's interface and its command language, complete ("Command language", below), checked
> before going live against AutoCAD 2027.1 (26.0.116), and reviewed again on 31/10/2026 (skill
> `language-review`) against the installed 26.0.118, whose `pt-BR` resources are still 26.0.116's.
> **Review:** none by a native speaker; what no console or desktop probe settled is **no** or
> **unverified** below.

The words are Autodesk's own Brazilian Portuguese localization of AutoCAD, never a translation of
ours, as Spanish's are (`es.md`). The language is Brazil's, and `LANGUAGE_NAMES` says so
(«Português (Brasil)»), so a reader from Portugal sees it before choosing it.

## Sources

- **Language pack.** Autodesk ships AutoCAD 2027 in Brazilian Portuguese (culture `pt-BR`, one of
  the 14 in `CULTURES`): `Autodesk_AutoCAD_2027_Brazilian_Portuguese_Language_Pack.exe`, 246 MB,
  build 26.0.60.0, at
  `https://up1.autodesk.com/prd/2027/ACD/BBB8442F-0522-3CED-B0A2-D1852FF65B2B/` (linked from the
  forum thread "2027 Product download links").
- **The tables come from the update, not the pack.** The pack is the release build; 2027.1
  (`AutoCAD_2027.1_Update.exe`, build 26.0.116.0, at
  `https://up1.autodesk.com/prd/2027/ACD/DB48EE8C-BA9A-332A-9F6F-3F6296E95477/`) carries every
  culture's resource DLLs whole and rewords 101 of pt-BR's strings (86 in `acadres`, 15 in
  `AcDimRes`: `extremidade` → `ponto final`, the Endpoint wording). Its Spanish DLLs are the
  installed AutoCAD's byte for byte, so the update is the installed product.
  `scripts/research/open-pack.sh --lang pt-BR <update.exe> <pack.exe>` extracts both; the tables
  in `research/strings/` (`all_pt-BR.tsv`, `acad_pt-BR.pgp`…) are 2027.1's.
- **Help.** `https://help.autodesk.com/cloudhelp/2027/PTB/AutoCAD-Core/files/GUID-<id>.htm`
  answers with the English GUIDs (`GUID-50383F73-…` is «Guia Snap ao objeto (caixa de diálogo
  Configurações do desenho)»). The help MCP with `pt_BR` answers in English: search in English,
  read in `PTB`.
- **The pack's interface.** The palettes, dialogs, menus and ribbon are not in the tables: they
  come from the pack's own DLLs (`x64/pt-BR/acadlp/acadlp.adix` and `acadsharedlp.adix`, zips
  inside the `.exe`) and its `acad.cuix` (`x64/pt-BR/acadps/PF/Root/UserDataCache/Support/`),
  each paired by id with the installed English one (`en-US/`, `UserDataCache/en-us/`; skill
  `autocad-research`). Below, `P <dll> <id>` is a string table (`strtable.mjs`), `D <dll>` a
  dialog's label, `N <dll> <key>` a .NET resource, `X <uid>` an element of `acad.cuix`, `C <guid>`
  the PTB help page. They are the release build's: 2027.1 rewords prompts in `acadres` and
  `AcDimRes`, not these. Since the pack is installed, the review of 31/10/2026 read them from the
  install instead (`pt-BR/` beside `en-US/`, `UserDataCache/pt-br/`), dialogs by control id
  (`D <dll> <dialog>`).
- **Console:** the pack is installed on the owner's AutoCAD since 31/10/2026, with 2027.1 applied
  again after it (`pt-BR/acadres.dll` 26.0.116, as Spanish's); its tables are the ones
  `open-pack.sh` extracted, byte for byte. `runacc.sh … pt-BR` and `probe.sh --lang pt-BR` run its
  console. **Desktop:** `acad.exe /language pt-BR` ("The desktop, and an answer against the colon",
  below).

## Deviations

- **The URL is `/pt-br`**, the tag `pt-BR` everywhere else (catalogs, `lang`, `hreflang`;
  `og:locale` `pt_BR`): `localePrefix.prefixes` in `i18n/routing.ts`, the `[locale]` segment
  carrying the prefix and `segmentLocale` mapping it back to the tag. `/pt-BR/…` is not served:
  nothing links to it, and Next matches routes without case, so a redirect from it would loop.
- **The editor's catalog exports `ptBR`** (`@mellowcad/editor/locales/pt-BR`), since a tag with a
  hyphen is no identifier (`catalogExport`, `scripts/locales/compile.ts`).

## Interface terms

| Area | English | Brazilian Portuguese | Source | Verified |
| --- | --- | --- | --- | --- |
| Ribbon's Home tab | Home; Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard; Pin | Padrão; Desenhar, Modificar, Anotação, Camadas, Bloco, Propriedades, Utilitários, Área de transferência; Fixar † | X ID_TabHome, ID_PanelDraw … RBN_00011049 and every button's and list member's uid (`ribbon.mjs --lang pt-BR`, 2026-11-24); Pin † ours: AutoCAD's pin has no name, the word undoes acadres 49183 `Unpin` | no |
| Ribbon's other tabs | Insert, Annotate, 3D Tools, View; Retain Attribute Display, Display All Attributes, Hide All Attributes; More Colors...; Select Color...; 2D Wireframe, Hidden, Conceptual | Inserir, Anotação, Ferramentas 3D, Vista; Reter a exibição de atributo, Exibir todos os atributos, Ocultar todos os atributos; Mais cores...; Selecionar cor...; Estrutura de arame 2D, Oculto, Conceitual | X ID_TabInsert, ID_TabAnnotate, ID_TAB_3D_TOOLS, ID_TabView, each panel's and button's uid (acad.CUIX by uid, 2026-11-24); AcWindows.resources.dll's BAML (`AcAttmode1/2/0`, `mMoreColorsLabel`); AcDimRes 318; tables 41794, 41445, 8027 | no |
| Ribbon's style lists | Manage Text Styles..., Manage Dimension Styles... | Gerenciar estilos de texto..., Gerenciar estilos de cota... | X AcWindows.resources.dll's BAML (the menu item before `Commands[^^C^^C_STYLE]` and `[^^C^^C_DIMSTYLE]`), 2026-11-26 | no |
| Command window | Type a command, Close, Recent Commands | Digite um comando, Fechar, Comandos recentes | X AcWindows.resources.dll's BAML (features/commandline/commandlinecontrol.baml: TextBlock_14, Button_1's and Button_3's ToolTip), 2026-11-26 | no |
| Ribbon tooltips | Line's: Creates straight line segments; LINE; Press F1 for more help — and so each button's description (147), a control's own title (18) and the extended paragraph (120) | Cria segmentos de linha reta; LINHA; Pressione F1 para obter mais ajuda | X acad.CUIX's MenuGroup.cui (each button's macro: HelpString, CLICommand), AcWindows.resources.dll's BAML (`TT_` controls), AcCommandToolTips.resources.dll's BAML (extended), AdWindows.resources.dll's BAML (`mHelpInfo`): scripts/research/ribbon-tips.mjs, 2026-11-26 | no |
| Ribbon's right-click menu | Show Tabs, Show Panels, Show Panel Titles, Close; The Ribbon does not have any tabs or panels currently loaded. | Mostrar guias, Mostrar painéis, Mostrar títulos dos painéis, Fechar; A faixa de opções não tem nenhuma guia ou painel no momento carregada. | X AdWindows.resources.dll's BAML (`system:String_99` to `_101`, `_81`), AcWindows.resources.dll's RibbonMenuClose, 2026-11-26 | no |
| Quick Access Toolbar's Customize | Customize Quick Access Toolbar; New, Open, Save, Save As..., Undo, Redo, Match Properties, Properties (its list) | Personalizar a barra de ferramentas Acesso rápido; Novo, Abrir, Salvar, Salvar como..., Desfazer, Refazer, Corresponder propriedades, Propriedades | X AdWindows.resources.dll's BAML (`system:String_102`), AcWindows.resources.dll's BAML (the `AcQAT…` items' Text), 2026-11-26 | no |
| Ribbon's Array Creation tab | Array Creation; Type, Columns, Items, Rows, Levels, Properties, Close; Rectangular, Polar, Path; Columns: Between: Increment: Total: (Fill:); Associative, Rotate Items, Direction, Method, Divide, Measure, Align Items, Close Array; Column Count: Specifies the number of columns. — and so each field's and toggle's tooltip (20) | Criação de Matriz; Tipo, Colunas, Itens, Linhas, Níveis, Propriedades, Fechar; Retangular, Polar, Caminho; Colunas: Entre: Incremento: Total: Entre: Preencher:; Associativa, Rotacionar itens, Direção, Método, Dividir, Medir, Alinhar itens, Fechar matriz; Contagem de colunas: Especifica o número de colunas. | X RBN_01740514, RBN_01740500, RBN_01740507, their panels' and buttons' uids (`ribbon.mjs --source`); AcWindows.resources.dll's BAML (the fields' TextBlocks, the types' TextBoxes, the toggles' and methods' texts, `TT_AcRectArrayColumnCount` to `TT_AcArrayCreationClose`), 2026-11-26 | no |
| Ribbon's Array tab, the selection's | Array; Total: (Columns' and Rows'); Total Column Distance: Specifies the total distance between the first and last columns.; Total Row Distance: Specifies the total distance between the first and last rows. | Matriz; Total:; Distância total das colunas: Especifica a distância total entre a primeira coluna e a última coluna.; Distância total das linhas: Especifica a distância total entre a primeira linha e a última linha. | X RBN_01740317, RBN_01740329, RBN_01740323 (the tab); AcWindows.resources.dll's BAML (the Totals' TextBlocks, the same word as Levels'; `TT_AcRectArrayColumnSpan`, `TT_AcArrayRowSpan`), 2026-11-27 | no |
| Ribbon's Hatch Editor tab | Hatch Editor; Close; Close Hatch Editor: Exits the Hatch Editor and closes the contextual tab | Editor de hachura; Fechar; Fechar o Editor de hachura: Sai do Editor de hachura e fecha a guia contextual | X RBN_01738281 (the tab), MM_1932's Text with its break (`&#xD;`) and HelpString, 2026-11-27 | no |
| Ribbon's Hatch Creation tab | Hatch Creation; Boundaries, Pattern, Properties, Close; Pick Points, Select, Solid, Pattern, Angle, Close Hatch Creation; Hatch Pattern Scale: Expands or contracts a predefined or custom hatch pattern — and so each control's tooltip (8) | Criação de hachura; Limites, Padrão, Propriedades, Fechar; Selecionar pontos, Selecionar, Sólido, Padrão, Ângulo, Fechar Criação de hachura; Escala do padrão de hachura: Expande ou retrai um padrão de hachura predefinido ou personalizado | X RBN_01738148, its panels' and buttons' uids (`ribbon.mjs --source`), Close Hatch Creation's break (`&#xD;`); AcWindows.resources.dll's `TT_AcHatchPickPointsButton` to `TT_AcHatchScaleSpinner` (Solid's, Pattern's and Scale's names their titles), MM_1928's HelpString, 2026-11-26 | no |
| Ribbon's Text Editor tab | Text Editor; Style, Paragraph, Close; Justification, Close Text Editor; Text Style; Text Height: Sets the character height in drawing units for new or selected text; Top Left TL to Bottom Right BR (Justification's list, 9); Multiline Text - Text Style Change: This change will affect all text objects using this style, not just the selection. Do you want to change the text style?; Yes, No | Editor de texto; Estilo, Parágrafo, Fechar; Justificação, Fechar Editor de texto; Estilo do texto; Altura do texto: Define a altura do caractere em unidades de desenho para texto novo ou selecionado; Superior esquerdo SE, Superior central SC, Superior direito SD, Meio esquerdo ME, Meio central MC, Meio direito MD, Inferior esquerdo IE, Inferior central IC, Inferior direito ID; Texto multilinha -Alterar o estilo de texto: Esta alteração irá afetar todos os objetos de texto que usam este estilo, não apenas a seleção. Deseja alterar o estilo de texto?; Sim, Não | X ID_MText_Tab, ID_PanelIPE_Style, ID_PanelIPE_Paragraph, ID_PanelIPE_Close, AcIPEJustificationMenu, AcIPECloseButton, AcIPEFontStyleGallery (`ribbon.mjs --source`), Close Text Editor's break (`&#xD;`), Text Style's joined; AcWindows.resources.dll's `TT_AcIPEFontSizeCombo` (Text Height's name its title); P acmtedRes 1024–1032 (as is, the tab and the two letters); T AcTaskDialogs TaskDialog_7 (the title's `-Alterar` with no space is AutoCAD's own; Yes, No the Unsaved Changes dialog's), 2026-11-26 | no |
| Viewport controls | Visual Style Controls (the style label's name); (Fast), after a style's name | Controles de estilos visuais; (Rápido) | P acadres 62833; P acadres 18992 (the viewport controls' label off 2D Wireframe, desktop solid-inquiry/d03, d11), 2026-11-26 | no |
| Ribbon's minimize button | Show Full Ribbon; Minimize to Tabs, Minimize to Panel Titles, Minimize to Panel Buttons, Cycle through All | Mostrar a faixa de opções completa; Minimizar para as guias, Minimizar os títulos dos painéis, Minimizar para os botões do painel, Navegar através de todos | X AdWindows.resources.dll's BAML (`ID_MinimizeToTabs`, `ID_MinimizeToPanelTitles`, `ID_MinimizeToPanelButtons`, `ID_CycleThroughAll`, `system:String_83`), 2026-11-24 | no |
| Quick Access Toolbar's lists | Undo 1 command, Undo 3 commands; Redo 1 command, Redo 3 commands; Group of commands; - Mark - | Desfazer 1 comando; Desfazer 3 comandos; Refazer 1 comando; Refazer 3 comandos; Grupo de comandos; - Marca - | P acadres 4853–4856 (two forms, 1 and the rest, as AutoCAD's), 4860, 4861; desktop 2026-11-25 (es) | yes |
| Application menu | Drawing Utilities; Units; Drawing; Other Formats; Open Documents; each page's heading and descriptions | Utilitários de desenho; Unidades; Desenho; Outros formatos; Documentos abertos; … | X AcWindows.resources.dll's BAML (`AcNew` to `AcDrawingUtilities_Units`: name and description; New ▸ Drawing's without the template and Save As' two without DWG, DWT and DWS: this program chooses none and writes neither), AdWindows.resources.dll's `system:String_95` | yes |
| Title bar's title | A new drawing's name (Drawing1.dwg) | Desenho1.dwg | P acadres 4125 (`Drawing.dwg`, numbered as the session numbers new drawings; desktop 2026-11-25, es) | yes |
| Title bar's Help ▾ | Help; Send Feedback | Ajuda; Enviar feedback | X ACAD_379 (`ID_Help`, the Help menu's first item), XLS_7254 (`ID_SendFeedback`) | yes |
| Object snaps | Endpoint, Midpoint, Center, Intersection, Apparent intersection | Ponto final, Meio, Centro, Intersecção, Intersecção aparente | P acadres 70–80 (2027.1's: «Extremidade» became «Ponto final»), C 50383F73-4F23-4F70-B4FC-52D5748D80AF | yes |
|  | Perpendicular, Tangent, Insertion, Extension, Parallel, Quadrant, Nearest | Perpendicular, Tangente, Inserção, Extensão, Paralela, Quadrante, Mais próximo | P acadres 77–79, 7544, 32998, 20670; X PM_0001 | yes |
|  | From, Point Filters, None (the snap menu) | De, Filtros de ponto, Nenhum | X PM_0001, ACAD_1863 | yes |
| Status bar | Object snap, Object snap tracking, Polar tracking | Snap ao objeto, Rastreamento de snap ao objeto, Rastreamento polar | P acadres 20022, 20026, 20029 | yes |
|  | Ortho mode, Grid, Snap mode | Modo Orto, Grade, Modo snap | C E3B34B0A-EA98-45E9-937A-BF5FEF4152DB («modo Orto» in its shortcut pages; the tooltip says «Modo Ortogonal», P acadres 20023), P acadres 20020 | yes |
|  | Snap X spacing, Polar distance, Grid snap, Polar snap, Increment angle | Espaçamento X do snap, Distância polar, Snap à grade, Snap polar, Ângulo de incremento | D dwgaidsRes (Drafting Settings) | yes |
|  | Object snap settings, Snap settings | Configurações de snap ao objeto, Configurações de snap | X ACAD_15, T:XLSR_0955 («Configurações de osnap…» in the menu) | partial |
|  | Selection cycling; Display selection list box; its Selection, None | Ciclo de seleção; Exibir a caixa de listagem de navegação na seleção; Seleção, Nenhum | P dwgaidsRes 1317, D dwgaidsRes | yes (Seleção, Nenhum partial) |
|  | Show lineweight, Dynamic input, Coordinates, Clean screen, Units, Customization | Mostrar espessura de linha, Entrada dinâmica, Coordenadas, Limpar tela, Unidades, Personalização | P acadres 20049, 20051, 20019, 20059; C E3B34B0A-EA98-45E9-937A-BF5FEF4152DB | yes |
|  | Model space, MODEL | Espaço do modelo, MODELO | P acadres 20008, N AcWindows SPACE_MODEL_CUST_NAME | yes |
| Drawing units | Drawing Units; Length, Type, Precision, Decimal; Insertion scale; Units to scale inserted content; Sample output | Unidades do desenho; Comprimento, Tipo, Precisão, Decimal; Escala de inserção; Unidades para redimensionar conteúdo inserido; Exemplo | D unitsRes, C 75419F91-18B8-47EE-9272-3196ACC95977 | yes |
|  | Millimeters, Centimeters, Meters; OK, Cancel | Milímetros, Centímetros, Metros; OK, Cancelar | C A58A87BB-482B-4042-A00A-EEF55A2B4FD8, D unitsRes | yes |
| Ribbon | Home; Draw, Modify, Annotation, Block, Utilities panels; the ribbon | Padrão; Desenhar, Modificar, Anotação, Bloco, Utilitários; a faixa de opções | X T:ID_TabHome, T:ID_PanelDraw, T:ID_PanelModify, T:ID_PanelBasicAnnotation, T:ID_PanelHome_Blocks, T:ID_PanelStandard_Clipboard; N AcWindows MigrateRibbon_Balloon_Title | yes |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Elliptical arc, Rectangle, Polygon, Hatch, Spline | Linha, Polilinha, Círculo, Arco, Elipse, Arco elíptico, Retângulo, Polígono, Hachura, Spline | P ax26res 298, 296, 285, 282, 293, 1170, 295, 312; X T:ID_RBN_0138, ACAD_244 | yes |
|  | Center, Radius · Center, Diameter · 2-Point · 3-Point · Start, Center, End · Center, Start, End | Centro, Raio · Centro, Diâmetro · 2 pontos · 3 pontos · Início, Centro, Fim · Centro, Início, Fim | X T:ID_RBN_0127, 0128, 0130, 0094, 0113, 0122 | yes |
|  | Spline Fit, Spline CV, Edit Spline, Edit Polyline | Ajustar a spline, VC da spline, Editar spline, Editar polilinha | X T:ID_RBN_8219, 8218, T:ID_RBN_CMDBTN_SPLINEDIT, T:ID_RBN_CMDBTN_PEDIT | yes |
|  | Diameter circle, 2-Point circle, Start, Center, End arc, Center ellipse (the tool names) | Círculo por diâmetro, Círculo por 2 pontos, Arco início, centro, fim, Elipse por centro | ours, worded from the ribbon's options (AutoCAD names no such tool) | — |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale, Offset | Mover, Copiar, Esticar, Rotacionar, Espelhar, Escala, Deslocamento | X ACAD_358, 354, 361, 359, 355; P ax26res 108, 785 | yes |
|  | Trim, Extend, Fillet, Chamfer, Explode, Join, Break, Break at point, Erase | Aparar, Estender, Concordância (the ribbon's «Concord»), Chanfro, Explodir, Unir, Quebrar, Quebrar em um ponto, Apagar | X ACAD_363, 367, 377, 2639, 365, 2419, 353; P ax26res 812, 806, AcOpmExtRes 391 | yes |
|  | Region; Union, Subtract, Intersect; Solid Editing | Região; União, Subtrair, Intersecção; Editar sólidos | X ID_Region, ID_Union, ID_Subtract, ID_Intersect, ID_PanelSolidEdit | yes |
|  | Null solid created - deleted; boolean operation(s) failed | Foi criado um sólido nulo - excluído; Falha de … operação(ções) booleana(s) | acadres 22207, 22133; the console (union/s02, s08) | yes |
|  | Box; 3D Solid; Solid type, Box; History, None, Show History; Solid History | Caixa; Sólido 3D; Tipo de sólido, Caixa; Histórico, Nenhum, Mostrar histórico; Histórico do sólido | X ID_Box; LIST's lines (solid/p01); 3D Solid and Solid History, ours | partly |
|  | Wedge, Pyramid; Modeling; Solid type Wedge, Pyramid; Base radius, Top radius, Sides, Type, Inscribed, Circumscribed | Cunha, Pirâmide; Modelagem; Tipo de sólido Cunha, Pirâmide; Raio da base, Raio superior, Lados, Tipo, Inscrito, Circunscrito | X ID_Wedge, ID_Pyramid, ID_Panel3D_Modeling; LIST's lines and the keywords (solid/w01, y01, y02); the palette's rows not seen in Portuguese | partly |
|  | Cylinder, Cone; Elliptical, Major radius, Minor radius, Base/Top major and minor radius | Cilindro, Cone; Elíptico, Raio maior, Raio menor, Raio da base maior/menor, Raio superior maior/menor | X ID_Cylinder, ID_Cone; LIST's lines and the keywords (solid/c01, c04, k01, k03); `Raio superior menor` and the palette's rows, ours | partly |
|  | Extrude; Extrusion, Extrusion height, Taper angle | Extrusão; Extrusão, Altura de extrusão, Ângulo de conicidade | the console (extrude/x01–x11, pt-BR): prompts, keywords, messages and LIST's lines; the tool's label `Extrusão`, ours | partly |
|  | Revolve; Start angle, Angle of revolution, Direction vector | Revolução; Ângulo inicial, Ângulo de revolução, Vetor de direção | the console (revolve/r01–r09, pt-BR): prompts, keywords, messages and LIST's lines; `Revolução` the tool's label, ours | partly |
|  | Presspull; Select object or bounded area | Pressionar/Puxar; Selecione o objeto ou área delimitada | the 2027 tables (31244, 53916, 292); `Pressionar/Puxar` on the ribbon and `Múltiplos` as declared, **unverified** (no console run can click) | partly |
|  | Presspull on a face: Specify offset distance; extrusion(s) created, face(s) offset | Especifique a distância de deslocamento; extrusões criadas, faces deslocadas | the 2027 tables (67, 55300, 11379), as the English desktop's lines show them | partly |
|  | Slice, Section; slicing plane, keep Both sides, planar Object | Fatiar, Corte; plano de fatiamento, manter Ambos os lados, Objeto plano | X `ID_Slice`, `ID_Section`; the console (slice/s01–s13, section/c01–c09, pt-BR): prompts, keywords, messages, the start point's prompt with no colon | yes |
|  | Fillet Edge, Chamfer Edge; FILLETEDGE's and CHAMFEREDGE's prompts, keywords and messages | Aresta de concordância, Chanfrar aresta; ARESTACONCORD, CHANFRARARESTA | X `ID_FILLET_EDGE`, `ID_CHAMFER_EDGE`; the help's titles with the English GUIDs (0546E8D5, 9CE971E3); the console (filletedge/f01–f07, chamferedge/c01–c07, pt-BR; solid-edits/p203, p207, p215–p218, p222, p231, the accept's distances 50252 with 22196, 22197 and the refusals 22180, 22191, 22203, 29677 among them): Loop's `[arEsta/Cadeia/Raio]` listed against its declared `Aresta`, ACIS's `Erro de operação de modelagem:` (c04); the grip's `Especifique o raio ou [saIr]` from the table (56015), **unverified** in the desktop's Portuguese | partly |
|  | Extrude, Move, Rotate, Offset, Taper, Delete, Copy faces; SOLIDEDIT's prompts, keywords and messages | Extrusão nas faces, Mover, Rotacionar, Deslocar, Afilar, Excluir, Copiar faces; EDITARSOLIDO | X `ID_FaceExtru`…`ID_FaceCopy`; the help's title (D54C266B); the 2027 tables 22319–22464 and the console (solidedit/e01–e12, pt-BR), the face pick's, Undo's and the zero values' messages among them (solid-edits/p300, p304, p305, p321, p324–p336), the offset's bound (22361, p344) and SOLIDCHECK's value (p335): `COpiar` and `Cor` on CO and C | yes |
|  | Sphere, Torus; Torus radius, Tube radius | Esfera, Toroide; Raio do toroide, Raio do tubo | X ID_Sphere, ID_Torus; LIST's lines (solid/h01, r01); the palette's rows, ours | partly |
|  | Match properties; Array; Rectangular, Polar, Path array | Corresponder propriedades; Matriz; Matriz retangular, Matriz polar, Matriz de caminho | X ACAD_335, XLS_00021866, 00021843, 00021840 | yes |
| Annotate | Text, Multiline text, Edit text | Texto, Texto multilinha, Editar texto | X T:ID_RBN_0020; P ax26res 32 | yes |
|  | Linear, Aligned, Angular, Radius, Diameter, Baseline, Continue, Adjust space; Rotated | Linear, Alinhada, Angular, Raio, Diâmetro, Linha de base, Continuar, Ajustar espaço; Rotacionada | X T:ID_RBN_CMDBTN_DIMLINEAR … DIMSPACE, T:ID_RBN_0126; P AcDimRes 5853 | yes |
| Block | Create block, Insert block, Purge, Define attributes, Edit attributes | Criar bloco, Inserir bloco, Eliminar, Definir atributos, Editar atributos | X T:ID_RBN_SPLITBTN_CREATEBLOCK, ACAD_3036, T:ID_RBN_CMDBTN_PURGE, T:ID_RBN_CMDBTN_ATTDEF, T:ID_RBN_SPLITBTN_ATTRIBUTE | yes |
|  | Attribute display | Exibir atributo | X ACAD_147 | yes |
| View | Zoom Extents, Zoom Window, Zoom Previous, Zoom In, Zoom Out, Pan | Zoom estendido, Janela de zoom, Zoom anterior, Aproximar o zoom, Diminuir o zoom, Pan | P AcVMToolsRes 47098–47105, 47090 | yes |
|  | Top, Bottom, Front, Back, Left, Right; SW / SE / NE / NW Isometric; Custom View | Superior, Inferior, Frontal, Posterior, Esquerda, Direita; Isométrico SO / SE / NE / NO; Vista personalizada | X XLS_1673–1682, P acadres 40867 | yes |
|  | ViewCube; Home; Parallel; Set Current View as Home; WCS; New UCS; Unnamed | ViewCube; Início; Paralela; Definir a vista atual como início; WCS; Novo UCS; Não nomeado | P AcVMToolsRes 47154, 47021, 47022, 47026, 47009, 47042, 47010 | yes |
|  | TOP … RIGHT on the cube; N, E, S, W | SUPERIOR … DIREITA; N, L, S, O | the view names in capitals; Portuguese's compass points. AcVMToolsRes 629–634 say `Esquerdo`, `Direito`, but their Spanish twins proved not to be the cube's (names/e01): only the pt-BR desktop settles it | no |
|  | Rotate clockwise / counterclockwise; View the face above… | Girar no sentido horário / anti-horário; Ver a face de cima… | C (UNITS: «sentido horário ou sentido anti-horário») | no |
|  | 3D Orbit, Plan view, Viewpoint, Preset views, UCS icon, Elevation | Órbita 3D, Vista em planta, Ponto de vista, Vistas predefinidas, Ícone UCS, Elevação | X ACAD_126, T:RBN_200_8A67D, ID_TbViewpoi; P acrenderRes 2085 (the menu's ACAD_112 says «Vista da planta»), AcSceneRes 5143, ax26res 59 | yes |
|  | Visual Styles (the tool); 2D Wireframe, Hidden, Conceptual; VSCURRENT's keywords and defaults | Estilos visuais; Estrutura de arame 2D, Oculto, Conceitual; `[estruturadearame2d/ocUlto/Conceitual]`, `<ocUlto>` (23337, as the console writes it) | acadres 41794, 41445, 8027, 23314, 23337; the console (visualstyle/v02, v05); the tool's name, ours beside 62833's `Controles de estilos visuais` | partly |
| Inquiry | Measure, Distance, Area, ID Point | Medir, Distância, Área, Ponto de identificação | X T:ID_RBN_0140, T:ID_RBN_CMDBTN_DIST, T:ID_RBN_CMDBTN_AREA, ACAD_189 | yes |
|  | Region/Mass Properties; MASSPROP's report (Mass, Volume, Bounding box, Centroid…) | Região/Propriedades de massa; Massa, Volume, Caixa delimitadora, Centroide… (the region's `l:` for `I:` kept, as the table and console write it) | X ID_Massprop (ACAD_187); the 2027 tables 22082–22165 and console (solid/m01–m09) | yes |
|  | List | Lista | X ACAD_188 | yes |
|  | Change properties | Alterar propriedades | ours, worded from the command's name, ALTPROP: no menu or ribbon item runs CHPROP | — |
| Edit | Undo, Redo, New, Open, Save, Save As | Desfazer, Refazer, Novo, Abrir, Salvar, Salvar como | X PM_0006; N AcAeNet, AcDxWizard | yes |
| Clipboard | Clipboard; Cut, Copy, Paste, Copy with Base Point | Área de transferência; Recortar, Copiar, Colar, Copiar com ponto base | X PM_0114 («Cortar» in that menu, «Recortar» ACAD_55 the command's) | yes |
| Shortcut menu | Shortcut menu; Repeat ‹command›, Enter, Cancel | Menu de atalho; Repetir ‹comando›, Enter, Cancelar | X PM_0006, PM_0009; N AcCustomize NAME_ShortcutMenu | yes |
|  | Copy Selection, Deselect All, Properties; Osnap Overrides; Dimension Style | Copiar seleção, Desmarcar tudo, Propriedades; Sobreposições de snap; Estilo da cota | X PM_0007, ACAD_2602, ACAD_2000 | yes |
| Command line | Command line; Command history | Linha de comando; Histórico de comandos | X ACAD_2669, C 06F6A6E9-C355-43F5-8706-49F0E5E552BF | yes |
| Application | Application menu; Navigation bar | Menu Aplicativo; Barra de navegação | N AcWindows SearchGroupAppMenu, X T:RBN_200_F8969 | yes |
| Properties | General, Geometry, Misc; Color, Layer, Linetype, Lineweight, Style (Text's), Dim style | Geral, Geometria, Diversos; Cor, Camada, Tipo de linha, Espessura de linha, Estilo, Estilo de cota | P ax26res 19, 25, 112, 196, 203; N AcCustomize PROP_CAT_General; ax26res 39 (Style) | yes |
|  | ByLayer; \*VARIES\*; No selection; Custom color | PorCamada; \*VARIA\*; Nenhuma seleção; Cor personalizada | P acadres 4221, 63546, acopmRes 177, gridres 81 | yes |
|  | Start X, End X, Center X, Vertex X, Current Vertex, Closed, Global width | X inicial, X final, Centro X, Vértice X, Vértice atual, Fechado, Largura global | P ax26res 7–18, 1, 251, 318 | yes |
|  | Radius, Diameter, Circumference, Area, Start / End / Total angle, Arc length, Major / Minor radius, Radius ratio, axis vectors | Raio, Diâmetro, Circunferência, Área, Ângulo inicial / final / total, Comprimento do arco, Raio maior / menor, Proporção do raio, Vetor X do eixo maior… | P ax26res 252, 262, 263, 253, 87–90, 103–105, 46, 47 | yes |
|  | Contents, Justify, Height, Rotation, line spacing, Defined width; the nine justifications | Conteúdo, Justificar, Altura, Rotação, Fator / Distância / Estilo de espaçamento de linha, Largura definida; Superior esquerda … Inferior direita | P ax26res 57, 54, 128, 254, 120, 330, 121, 732, 116, 126 | yes |
|  | Rotated, Aligned, Angular, Radial, Diametric Dimension; Lines & Arrows, Fit, Primary Units; their rows | Cota rotacionada, alinhada, angular, radial, de diâmetro; Linhas e setas, Ajustar, Unidades primárias; Tamanho da seta, Extensão da linha de extensão, Escala de cota global, Suprimir zeros à direita… | P ax26res 287–292, 141–143, 174–235 | yes |
|  | Measurement, Text override, Text position X | Medição, Sobrepor texto, Texto posição X | P ax26res 154, 211, 223 | yes |
|  | Pattern, Pattern name, Annotative, Associative, Origin X, Island detection style, Outer, Cumulative Area, Predefined, User-defined, Custom | Padrão, Nome do padrão, Anotativo, Associativa, Origem X, Estilo de detecção de ilha, Externa, Área cumulativa, Predefinido, Definido pelo usuário, Personalizado | P ax26res 48, 85, 925, 111, 358, 113, 114, 928, 84 | yes |
|  | Tag, Prompt, Value; Invisible, Constant, Verify, Preset, Lock position | Identificador, Prompt, Valor; Invisível, Constante, Verificar, Predefinir, Bloquear posição | P ax26res 33–35, 257–260, 359 | yes |
|  | A spline's Data Points, Method, Degree, fit and control points, Weight, CV frame, Periodic, tangent vectors; Chord, SqrtChord, Uniform | Pontos de dados, Método, Grau, Ponto de ajuste / de controle…, Peso, Quadro do VC, Periódico, Vetor X da tangente inicial…; Banzo, RaizQuadBanzo, Uniforme | P ax26res 69–76, 99, 101, 278, 792, 910–915, 1255; acappres 2027–2034 | yes |
|  | An array's rows (Columns, Rows, Items, spacing, Fill angle…) and titles | Colunas, Linhas, Itens, Espaçamento entre…, Ângulo de preenchimento…; Matriz (Retangular / Polar / Caminho) | P ax26res 266–269, 1191–1220 | yes |
|  | Endpoints, Definition points, First X, Second X (our own groups and rows) | Pontos finais, Pontos de definição, Primeiro X, Segundo X | ours, worded from the palette's | — |
| Colours | Red, Yellow, Green, Cyan, Blue, Magenta, White | Vermelho, Amarelo, Verde, Ciano, Azul, Magenta, Branco | P AcOpmExtRes 160–167 | yes |
| Layers | Layers; Current layer; Status, Name, On, Lock, Color, Linetype, Lineweight (the toolbar: Layer Properties Manager, below) | Camadas; Camada atual; Status, Nome, Ativado, Bloquear, Cor, Tipo de linha, Espessura de linha | N AcLayer ID_MENUITEM_LISTCTX_*, ID_LISTHEADERCTX_*, CurrentLayerStatusText | yes |
|  | On / Off, Unlocked / Locked (a layer's state) | Ativada / Desativada, Desbloqueada / Bloqueada | N AcLayer (masculine there, «Ativado»; feminine for «camada») | partial |
|  | Layer - Not Deleted, Current Layer Off, Name Already Exists, Rename; invalid characters | Camada – Não excluída, Camada - Camada atual desativada, Camada - O nome já existe, Camada - Renomear; Caractere inválido no nome da camada | N AcTaskDialogs (TaskDialog 83, 87, 88; `%ObjectName% - O nome já existe`), N AcLayer LayerErrorInvalidChars, IDS_NOM_BAD_CHARSET_ESN_LAYER | yes; partial (`Camada` for `%ObjectName%`) |
| Text Style dialog | Text Style; Current text style:; Styles:, All styles, Styles in use; Font, Font Name:; Size, Height; Set Current, New..., Delete, Apply, Cancel, Close; New Text Style, Style Name:, OK | Estilo de texto; Estilo de texto atual:; Estilos:, Todos os estilos, Estilos em uso; Fonte, Nome da fonte:; Tamanho, Altura; Definir atual, Novo..., Excluir, Aplicar, Cancelar, Fechar; Novo estilo de texto, Nome do estilo:, OK | D acadres 515 (title, 33884, 967, 2098, 920, 2097, 33886, 1258, 1257, 1259, 915, 917), 306 (2105, 1); P acadres 9038, 9039, 9033, 5835 (Close, what Cancel becomes after Apply) | yes |
| Dimension styles | Dimension Style Manager; Current dimension style:; Styles:, List:, All styles, Styles in use; Set Current, New..., Modify..., Close; Set current, Rename, Delete (the manager, its list's menu) | Gerenciador de estilo de cota; Estilo de cota atual:; Estilos:, Relacionar:, Todos os estilos, Estilos em uso; Definir atual, Novo..., Modificar..., Fechar; Definir atual, Renomear, Excluir | D AcDimRes 701 (title, 3018, 3010, 3033, 3027, 3028, 1); P AcDimRes 5601, 5610, 5611; the Styles list's shortcut menu, AcDimRes MENU 706 (0xA5A4, 0xA5A1, 0xA5A2) | yes |
|  | Create New Dimension Style; New Style Name:, Start With:, Continue, Cancel; New Dimension Style:, Modify Dimension Style:, OK; Lines, Symbols and Arrows, Text, Fit, Primary Units (Create New, New and Modify, their tabs) | Criar novo estilo de cota; Nome do novo estilo:, Começar com:, Continuar, Cancelar; Novo estilo de cota:, Modificar estilo de cota:, OK; Linhas, Símbolos e setas, Texto, Ajustar, Unidades primárias | D AcDimRes 702 (title, 3003, 3005, 3045, 2), 304:1; P AcDimRes 5609, 5608, 6000–6003, 6013 | yes |
|  | Dimension lines, Baseline spacing:, Extension lines, Extend beyond dim lines:, Offset from origin:; Arrowheads, Arrow size:, Center marks, None, Mark; Text appearance, Text height:, Text placement, Offset from dim line:; Scale for dimension features, Use overall scale of:, Fine tuning, Draw dim line between ext lines; Linear dimensions, Precision, Decimal separator:, Zero suppression, Trailing, Angular dimensions, Precision: (the tabs' groups and labels) | Linhas de cota, Espaçamento da linha de base:, Linhas de extensão, Estender além das linhas de cota:, Deslocar da origem:; Pontas de seta, Tamanho da seta:, Marcas de centro, Nenhum, Marca; Aparência do texto, Altura do texto:, Posicionamento do texto, Deslocar a partir da linha de cota:; Escala para recursos de cota, Usar escala global de:, Ajustes adicionais, Desenhar linha de cota entre linhas ext.; Cotas lineares, Precisão:, Separador decimal:, Supressão de zero, À direita, Cotas angulares, Precisão: | D AcDimRes 302 (2563, 2567, 2569, 2574, 2575), 301 (2570, 2579, 2571, 2702, 2703), 303 (2619, 2622, 2628, 2626), 305 (2590, 2682, 2591, 2687), 307 (2592, 2713, 2596, 2602, 2653, 2603, 2606) | yes |
|  | ',' (Comma), '.' (Period), ' ' (Space) (the Decimal separator list) | ',' (Vírgula), '.' (Ponto), ' ' (Espaço) | P acdb26res 6151, 6150, 6152 | yes |
| Palettes' frame | Layer Properties Manager (its title bar); Close, Properties (the title bar's buttons); Move, Size, Close, Allow Docking (its properties menu); the three Ctrl hints while it is dragged | Gerenciador de propriedades de camada; Fechar, Propriedades; Mover, Tamanho, Fechar, Permitir encaixe; Pressione a tecla 'Ctrl' para evitar o encaixe. Pressione a tecla Ctrl para permitir o encaixe. Solte a tecla Ctrl para evitar o encaixe. | X WorkspaceRoot XLS_00014402 (acad.CUIX); adui26res.dll 61536, 15, MENU 134 (PaletteOptionsMenu: 32775, 32776, 32774, 32778), 17, 19, 20 | no |
| Palettes' anchoring | Anchor Left, Anchor Right, Auto-hide (the properties menu); Auto-hide (the title bar's button) | Ancorar esquerda, Ancorar direita, Autoocultar; Autoocultar | adui26res.dll MENU 134 (PaletteOptionsMenu: 32793, 32791, 32777; the trailing < and > drawn apart, a physical side's sign), 14 | no |
| Layer Properties Manager | New Layer (Alt+N), Delete Layer (Alt+D), Set Current (Alt+C) (its toolbar); Current layer: {0}; {0}: {2} layers displayed of {1} total layers, {0}: {2} of {1} total (the status line, the shorter where the longer does not fit); All (the filter it names) | Nova camada (Alt+N), Excluir camada (Alt+D), Configurar atual (Alt+C); Camada atual: {0}; {0}: {2} camadas exibidas de {1} camadas totais, {0}: {2} de {1} total; Todos | AcLayer.resources.dll's tbbtnNewLayer_, tbbtnDeleteLayer_, tbbtnCurrentLayer_ (`.ToolTipText`, the Alt key this language's), CurrentLayerStatusText, OverallStatusText, OverallStatusText_Shortening; acdb26res.dll 9050 | no |
| Blocks palette | Current Drawing (its tab); Current Drawing Blocks; Filter... (the filter's hint); Extra Large Icon, Large Icon, Medium Icon, Small Icon, List (the view); Options; Insertion Point, Scale, Uniform Scale, Rotation, Angle | Desenho atual; Blocos de desenho atual; Filtro...; Ícone extragrande, Ícone grande, Ícone médio, Ícone pequeno, Lista; Opções; Ponto de inserção, Escala, Escala uniforme, Rotação, Ângulo | AcWindows.resources.dll's BP_Tab_CurrentDrawing, BP_CurrentDrawingTitle; its BAMLs blockstream/palettetabshareddictionary (the hint, TextBlock_39), viewmodeswitcher, insertionoptionsusercontrol (X:, Y:, Z: as English's) | no |
| Blocks | Filter | Filtro | C E3413A03-8EEF-44D5-B5C7-8B345A9257FE | yes |
| Dialogs | Properties - Locked objects; Multiline Text - Unsaved Changes | Propriedades – Objetos bloqueados; Texto multilinha - Alterações não salvas | N AcTaskDialogs (TaskDialog 181; «Texto multilinha» and «Alterações não salvas» from 104 and 215) | yes; partial |
| Keys | Enter, Esc, Shift, Tab, Spacebar | Enter, Esc, Shift, Tab, barra de espaço | GS 6B8B7254-94CD-42DB-8F27-1339CAECE9ED («pressionar Enter ou a barra de espaço») | yes |
| Open source, Docs | Open source; Docs; Build with MellowCAD | Código aberto; Documentação; Construir com o MellowCAD | the site's own words, no AutoCAD term | — |
| Search | Free online CAD, 2D and 3D, no sign-up, AutoCAD commands, aliases | CAD online grátis, 2D e 3D, sem cadastro, comandos do AutoCAD em português, atalhos (the description) / aliases (Autodesk's word, the body) | Search texts, below | yes |

The Loft Settings dialog (LOFT's Settings, 13/12/2026), «Configurações de Elevar»: every label
acadres 33662's, the `&` of its access key dropped; Normal to's list acadres 33771–33774; its two
messages 9018 and 9020.

## Register

- **Landing:** «você», short sentences, the imperative («Digite L. Pressione Enter. Desenhe.»);
  «computador» for the desktop, «dispositivo» for where data lives, «mouse», «baixar», «salvar».
- **Editor:** Autodesk's register — labels as infinitives and nouns («Salvar como», «Definir
  atual»), sentences as its dialogs word them («O que deseja fazer?»).
- **Autodesk's words, not the dictionary's:** «prompt» (not «solicitação»), «aliases de comando»,
  «snap ao objeto», «faixa de opções», «Intersecção» with its c, «Deslocamento» for OFFSET.
  «atalhos» only where people search it (the description), as aliases are «atalhos» to them.
- «» in prose; the em dash spaced, as Brazilian style writes it.

## Search texts

Google's suggestions in Brazil (`hl=pt-BR`, `gl=br`), 31/10/2026: «autocad online gratuito», «cad
2d online grátis», «desenho técnico online (gratuito)», «programa (de) desenho técnico gratuito»,
«programa cad gratuito», «desenhar planta baixa online grátis», «alternativa ao autocad gratuito»,
and — the one MellowCAD answers best — «comandos autocad português e inglês», «atalhos autocad em
português»: **atalhos** is the word for aliases, and the two command languages side by side are
what people look for. The visibility audit (05/11/2026, Trends, «autocad» = 100,
`~/seo-data/audit-2026-11-05/keywords-es-pt.md`): «cad online» 3.9, the largest relative head of
any market, «programa cad» 1.0; KulmanLab is n.º 1 for «cad online grátis» and n.º 2 for «cad
online». So the main query is «cad online grátis», with «cad online gratuito», «cad 2d online
grátis», «programa cad gratuito» and «sem cadastro». «grátis» and «gratuito» are both searched:
the title says one, the description the other. Title: «CAD online grátis: 2D, 3D e comandos do
AutoCAD — MellowCAD» (59); description: «Programa CAD gratuito no navegador, com os comandos e
atalhos do AutoCAD em português: desenho 2D e sólidos 3D, ainda parciais. Sem instalar, sem
cadastro.» (155); the H1, the share card's eyebrow and the footer: «CAD online grátis com os
comandos do AutoCAD». «AutoCAD online grátis» is never written, as it would read as AutoCAD itself.

**The DXF page** (`/pt-br/docs/open-dxf`; Google's and Bing's suggestions in the audit,
05/11/2026): «abrir arquivo dxf online», «visualizador dxf online», «abrir dxf online grátis»,
«visualizador dxf online gratis» and «editor dxf online gratis». Title «Abrir arquivo DXF online»;
search title «Abrir arquivo DXF online: visualizador grátis» (57 with the brand); description
«Abra um arquivo DXF grátis no navegador, sem enviá-lo: …» (151). «editor» belongs to the edit page.

**The DXF edit page** (`/pt-br/docs/edit-dxf`; Google's autocomplete in Brazil, 12/11/2026):
«editor dxf online gratis», «editar dxf online gratis», «editar arquivo dxf online», «criar
arquivo dxf online»; Trends gives «editor dxf» 2 against «abrir dxf» 7. Title «Editar arquivo DXF
online»; search title «Editor DXF online grátis: editar e salvar DXF» (57 with the brand).

## Command language

### `acad.pgp`

`research/strings/acad_pt-BR.pgp` (641 lines, UTF-8 with BOM, CRLF, tabs between fields:
`propose-commands.mjs` reads it as is). Letters that run another command than in English, among
the ones an English hand types without thinking:

| Alias | English    | pt-BR                                                     |
| ----- | ---------- | --------------------------------------------------------- |
| `C`   | CIRCLE     | COR (COLOR); CIRCULO is `CI`                              |
| `E`   | ERASE      | ESTICAR (STRETCH); APAGAR is `APG`, and `DELETE` stays    |
| `O`   | OFFSET     | OCULTAR (HIDE); DESLOCAMENTO has no alias                 |
| `H`   | HATCH      | HACHLIM; HACHURA is `HC`, `-HACHURA` is `-H`              |
| `U`   | U          | UNIAO (UNION); U is `D` (names/p02)                        |
| `MA`  | MATCHPROP  | MATRIZ (ARRAY)                                            |
| `AP`  | APPLOAD    | APARAR (TRIM)                                             |
| `EX`  | EXTEND     | EXTRUSAO; ESTENDER is `EST`                               |
| `REC` | RECTANG    | RECUPERARDESENHO; RETANGULO is `RET`                      |
| `PR`  | PROPERTIES | OPCOES; PROPRIEDADES is `ALT` and `PROPS`                 |
| `RE`  | REGEN      | REFERENCIASEXTERNAS; REGEN is `RG`                        |

And none at all for `F`, `TR`, `S`, `SC`, `MI`, `J`, `B`, `LA`, `BR`, `PE`, `CH`, `MO`, `D`, `DT`,
`MT`, `LT`, `LW`, `PU`: in pt-BR AutoCAD they are unknown commands, as they will be here. `LAYER`
is an alias of CAMADA, and `COTAD` of the English `DIMSTYLE` (the file's own oddity, copied).

### The keywords' format

- **«ou»** before the list, deduced by `orWords` from the tables (` (ou)$`), with no list per
  language.
- **`initget`** like Spanish's: the capital inside a word marks the letter (`Arco Fechar
  Meialargura Comprimento LInha Desfazer LArgura _Arc Close Halfwidth Length LIne Undo Width`,
  21298); the label in the prompt is the same word (`[Arco/Fechar/…]`).
- **Two imperatives.** Prompts mix `Especificar` (561 strings) and `Especifique` (120),
  `Selecionar` (150) and `Selecione` (114) — the same English prompt worded both ways by different
  ids. The catalog takes the one the command's own id uses; where several ids disagree (`several`
  in the proposal) the console decides.
- `Comando:` (22843), so `probe.sh --lang pt-BR` ends its probes where it should.
- `propose-commands.mjs --lang pt-BR`: 991 proposed, 158 `several`, 95 `partial`, 22 `plural`, 6
  `select`, 254 `no-source` (Spanish: 966, 185, 95, 22, 6, 252). `names` 99 of 122, `keywords` 65
  of 71, `promptKeywords` 5 of 17, `keywordLabels` 21 of 31. One to doubt already: `-OSNAP`'s `OFF`
  proposed as `Desativado`, where Spanish's is `DES` from the console.

### How `commands` was written (31/10/2026)

`cad/locales/pt-BR.json`, every key, in this order of authority:

- **The console.** 430 of the reviews' probes run in pt-BR (`console-pair.mjs --select`,
  `probe.sh --lang pt-BR --lang-only`) and paired with their en-US transcripts by
  `console-pair.mjs`: each prompt, keyword, label and message English's console printed is
  reworded from what pt-BR's printed in its place (`research/console/pt-BR.md`). It overruled the
  tables wherever they disagreed (SPLINE's third point `Inserir próximo ponto ou`, the next ones
  `Insira o próximo ponto ou`; MTEXT's justifications `SE/SC/SD/ME/MC/MD/IE/IC/ID`, not TEXT's
  `MES`; `Selecionar objetos`, `Especificar primeiro ponto`).
- **Names.** `(getcname "_LINE")` for every AutoCAD command (names/p01); the PTB help pages for those
  it does not answer (`PROPIG`, `ELIMINAR`, `PALETABLOCOS`, `EDITARATRIBA`, `MATRIZRETANG`,
  `QUEBRAREMPONTO`, `FECHARCAMADA`, `FECHARPROP`, `PROPRIEDADES`, `UNIDADES`, `VISTA`, `RETANGULO`,
  `TEXTOM`, `LISTA`, `CUBONAV`, `ORBITA3D`), or the console's U (`REGEN`, `REGENTUDO`,
  primitives/p502); aliases from `acad.pgp`. U is `D` and FROM is `DE`, with
  `Ponto base:` and `<Deslocamento>:` (names/p02, p03). Our own commands take the base name and the
  initials of the ribbon's words, as Spanish: `CIRCULOD`, `CIRCULO2P`, `CIRCULO3P`, `ARCOICF`
  (Início, Centro, Fim), `ARCOCIF`, `ELIPSEC`, `ELIPSEARCO`.
- **The tables**, where no probe shows a key: the proposal, and the DLLs the tables do not merge
  (`acmatchRes`, `atteditRes`, `AcEAtteditRes`, read with `strtable.mjs`); the hatch patterns'
  descriptions from the pack's `acadiso.pat`; -DIMSTYLE's from its status listing (names/p06).
- A snap typed at a point prompt echoes `de` or `para` (`_END` → `de`, `_PER` → `para`, line/p214).

### Per command and per prompt (31/10/2026, second session)

What English words alike and pt-BR words per command has an id of its own, each with its table id
and probe at the tool (`cad/application/brazilianPrompts.test.ts`): PLINE's next point
(`plineNextPointOr`, `Especificar o próximo ponto ou`), DIST's and AREA's once they offer Total
(`specifyNextPointOrTotal`, `addModeNextPointOrTotal`, `subtractModeNextPointOrTotal`,
`Especifique o próximo ponto ou`), TEXT's and ATTDEF's justification, UCSICON's and NAVVCUBE's
option (`Insira uma opção`), AREA's first corner, PLINE's arc center (`Especificar o centro do
arco`), COPY's base point (`Especificar um ponto base ou`) and its `<usar primeiro ponto como
deslocamento>` (MOVE's `<utilizar …>`), and TRIM's and EXTEND's edges once cuTting edges or
Boundary edges ask them (`selectEdgesOr`, `Selecione objetos ou`, 42047). `undoYes` needed none:
UNDO's `OK? <S>` is pt-BR's too (line/p109). Keywords per prompt (`promptKeywords`): UCS's and
-VIEW's Top, BAck and Left at Orthographic, UCS New's `EIxoz`, PEDIT's eXit at Straighten's prompt
(`SAir`), SPLINEDIT's eXit and X at Weight's and Move's (`Sair`, `S`). Labels pt-BR declares
otherwise (English's entry beside): ATTDISP's `ATivado`, DIST's arc `DIreção` and `LInha`,
SPLINEDIT's `Depois`, COPY's `Descolamento` (Autodesk's spelling, with `<Deslocamento>` kept as the
default, a phrase), UCSICON's `Sem origem`. SPLINEDIT lists `REverter` at its open prompt and
`Reverter` at its closed one (`promptKeywordLabels.splineditOptionClosed`; splinedit/p102, p108).

**-OSNAP's words take their three capitals** (`MEIo`, `CENtro`, `QUAdrante`, `INTersecção`,
`EXTensão`, `INSerção`, `PERpendicular`, `TANgente`, `MAIspróximo`, `APArente`, `PARalela`,
`NENhum`): the console takes `MEI` and `MEIO` and refuses `M` and `C` at a point prompt
(`Ponto inválido.`), and `A` at PLINE is Arco (names/p07, p09). With one capital, `Meio`,
`Centro`, `Aparente`… took every `M`, `C`, `A` typed at a point prompt as a snap, before the
keywords. The listing prints the short names of 33200–33213 in OSMODE's order (names/p10), which
English's `Qua`, `Per`, `Nea`, `App` did not either (`Quad`, `Perp`, `Near`, `App Int`).

### A default's form and a label per prompt (31/10/2026, third session)

**Where a default touches what precedes it is each language's** (`commands.promptForms`, by prompt
id; the tools no longer say it): pt-BR spaces UCS Move's `[profundidadeZ] <0,0,0>:`, its
`profundidadeZ <0>:` and UCS's and -VIEW's Orthographic `[Superior/…/Direito] <Superior>:`, which
English and Spanish write touching (25630, 25632, 25634, 26548; ucs/p153, p210, p211, view/p268).
The console showed the arrays' main prompt the other way round: `…/saIr]<saIr>:` in pt-BR and
`…/eXit]<eXit>:` in English, as AcArrayRes 5632, 5644 and 5651 write them, spaced only in Spanish
(arrays/p01, p100); English's was spaced here until then. A label one prompt lists otherwise is
`commands.promptKeywordLabels`: UCS New lists `[EIxo z/…]` for the `EIxoz` it declares (25626,
25627; ucs/p225). Both are held in the three languages by `cad/application/promptForms.test.ts`
and `brazilianPrompts.test.ts`.

**What no review's probe printed**, probed in both languages (names/p11–p23): REDO's `A última
operação DESFAZER já foi refeita.`, UNDO's `Início de grupo encontrado.` and its Auto prompt,
FILLET's non-coplanar refusals (each ends the command) and FILLET's and CHAMFER's 3D polyline
ones (each asks again), -DIMSTYLE's and -LINETYPE's `Não foram encontrados …`, PEDIT's `2 segmentos
adicionados a 2 polilinhas`, and MATCHPROP's prompts, settings line and locked destination, which
the console runs once `acmatch.crx` is loaded (skill `autocad-research`). They matched but two:
MATCHPROP's source is `Selecionar o objeto de origem` (acmatchRes had `Selecione objeto de
origem`), and CHAMFER fills 20635's `Objetos %s 3D não podem ser %s.` with `chanfrado`, singular,
which is copied (FILLET's `com concordância` was right). The report still counts most of these
`unseen`: they span two lines or are filled with values.

### The desktop, and an answer against the colon (31/10/2026, fourth session)

The desktop in pt-BR (`acad.exe /language pt-BR`, its profile left as found), against English's
own desktop reviews (line/d10, d27, workspace/d01, draw's d05); the evidence is
`research/probes/names/d01`–`d05`:

- **The toggles' lines** (d01): `<Snap ativado>`, `<Osnap ativado>`, `<Polar ativado>`,
  `<Rastreamento de snap ao objeto ativado>`, `<Ciclo de seleção ativado>` as worded; two
  corrected: Ortho is `<Ortogonal ativado>` (not `Orto`) and Grid `<Grade ativado>`, masculine
  like Spanish's `<Rejilla activado>` (not `ativada`). The F6 echo, ` <UCS dinâmico ativado>` /
  ` <UCS dinâmico desativado>`, is composed from table 33750's `UCS dinâmico` and the other
  aids' echoes; **unverified** (the desktop pass, ucs/d11, was in English; no table holds it).
- **Polar's tooltip** (d02): `Polar: 75.7945 < 0°`, English's words and form.
- **ATTEDIT's dialog prompt** (d04): `EDITARATRIB Selecionar referência de bloco:`, as worded
  (atteditRes 1).
- **MEASUREGEOM** (d03), which is not built: Quick shows bare values (`100`, `50`) and an area
  `Área = 5000.0000, Perímetro = 300.0000`, AREA's own message; Distance draws a bare rubber
  band. None shows the readout chip `feedback.measure*` words (`Dist`, `Âng`, `Área`, `Perím`),
  unused since the inquiry review (IQD), so they stay unverified in every language.
- **The dynamic input's field labels** (`Centro`, `Raio`, `Primeiro ponto`…) are ours: AutoCAD's
  fields are unlabelled (draw's d05), as Spanish's page says of its own; they stay unverified,
  the nouns of each prompt.

**An answer written against the colon is the language's** (`commands.answerForms`, by prompt id):
where a prompt's string ends without a space after its colon, the history writes the answer
against it, which the desktop shows too (d05, `Digitar número de ações ou [Tudo/úLtimo]:L`). Read
from every traced `Message` of the three languages' probes and the tables id by id: DIMSPACE's two
questions and -DIMSTYLE's redefine in every language (AcDimRes 5994, 5995, 5303; dimensions/p06,
p260); in pt-BR also PEDIT's first prompt (21229, pedit/p18), MREDO's (26256, names/p11),
ARRAYPATH's main prompt (AcArrayRes 5644, arrays/p332; ARRAYRECT's and ARRAYPOLAR's keep the
space) and ARRAYRECT's rows at Spacing (5718, arrays/p116); in Spanish the unit cell (5717,
arrays/p157). The tables alone mislead: TRIM's and EXTEND's Mode strings (13161, 64161) end with
no space, and their consoles print one. ARRAYPATH's main prompt and ARRAYRECT's rows at Spacing took
ids of their own (`selectGripToEditPathArrayOr`, `specifyDistanceBetweenRowsOfCell`); Rows' path is
`Especificar a distância entre linhas`, as its console words it beside Spacing's `Especifique`. Held
in the three languages by `cad/application/promptForms.test.ts`.

### Deviations

- **Aliases left out.** `acad.pgp` makes `COTAHORIZONTAL`, `COTAVERTICAL` and `COTAROTACIONADA`
  aliases of COTALINEAR, but each is a command's name, and the name wins (names/p02); `COTAD` points
  at the English `DIMSTYLE`, which pt-BR reads as the system variable (names/p04). `TOR` points at
  `TORO`, which the console runs as TORUS while it refuses `TOR` (solid/n03): `TORO` is an alias
  of TOROIDE here, `TOR` unknown. `SEC` points at `SECAO`, itself an alias of CORTE (SECTION):
  the console runs `SECAO` and refuses `SEC` (section/c10), as here `SO` points at `SOLIDO`, which the console
  refuses as it refuses `SO` (it runs `SÓLIDO`, solid2d/p09): no alias here.
- **SNAP's Aspect is `ASpecto`**, as the prompt lists it and table 25920 declares it: the console's
  `initget` declares `Ativado` and `Aspecto`, one abbreviation for two keywords, which
  `locales.test.ts` refuses.
- **-OSNAP's Endpoint is `pONto`** (27408): pt-BR's console takes `PON` and `PONTO` as Node
  (`Ponto`), which is not built here, refuses `EXTR` and `ON`, and no typed word reaches Endpoint
  but `_END` (names/p07–p09).
- **SPLINEDIT's Add lists `[Depois/Antes]`** at an open spline's first fit point, English's order:
  the console lists `[Antes/Depois]`, declaring `DEpois` first (splinedit/p113), and the catalog
  holds no language's own order of a prompt's keywords. The words answer as AutoCAD's.
- **CONE and PYRAMID refuse Enter at a height with no default**, as English, Spanish and pt-BR's
  CYLINDER do: pt-BR's console ends them there with nothing made (CONE solid/k04, primitives/p215,
  p239: the distance comes back as an empty keyword; PYRAMID solid/y03, primitives/p352), a defect
  of this translation alone (PRIM-D20, PRIM-D40). The desktop is unchecked.

### Unverified

What no probe showed, worded from the tables or in Autodesk's style: the keys
`research/console/pt-BR.md` reports `unseen` or `unpaired` that no transcript shows, above all the
dynamic-input labels (`Centro`, `Raio`, `Primeiro ponto`…: AutoCAD shows none), the unused
`feedback.measure*` readout (`Dist`, `Âng`, `Área`, `Perím`: no AutoCAD view shows it), Polar's 3D
readout (`< +Z`, ours in every language), our own messages (files, clipboard, FROM) and the keywords and labels no probe's trace showed, taken from the tables.
The report's `unseen` also counts keys printed but not matched (a message over several lines, or
filled with values): these were compared by hand against the transcripts on 31/10/2026, which
corrected SPLINE's `Método=Ajustar Nós=`, the -STYLE listing's `Ângulo de inclinação`, LIST's
`Direção de extrusão em relação ao UCS:` and `sobreposições de estilo de cota:`, ARRAYPATH's
`Especifique o número de itens ou` and AREA's ADD and SUBTRACT prompts. The report's `several`
groups keys by English's words, so it lists the ids above with every wording of their English:
each one's own is fixed by its test.
- **DXFIN and a DXF opened:** `IMPDXF` is DXFIN's name, table 52635 (DXFOUT's `EXPDXF`, 52636,
  not built yet), which the catalog had as OPEN's alias from the 2027 `acad.pgp`'s `IMPDXF,
  *ABRIR`: the command beats the alias, as `EXPDXF` runs DXFOUT (dxf/x007.pt). AutoCAD's lines for a
  file it discards are 2027's console's (dxf/t-no-eof.pt-BR, t-bad-number.pt-BR, x010.pt-BR) and
  tables 20539 and 20542, Autodesk's `online` for "on line" kept: `Erro no cabeçalho do desenho
  online 1.`, `Erro de leitura DXF online 23.`, `… não é um arquivo DXF válido`, `Entrada DXF
  inválida ou incompleta - desenho descartado.` (one hyphen). The count of what a DXF leaves out is
  ours, AutoCAD having nothing to say (`objetos não abertos`, `de um layout`, AutoCAD's word, `Não
  foi possível ler`).
- **POINT, PTYPE, DIVIDE, MEASURE and Node:** the names by `getcname` in the 2027 console
  (`PONTO`, `DIVIDIR`, `MEDIDA`; PTYPE `TIPOP` from its dialog's string table and the `acad.pgp`,
  `TIP`, `DDPTYPE` and `TIPOPD` its aliases), the aliases from the `acad.pgp` (`PO`, `DIV`, `ME`);
  the prompts and messages the console's (point/p01–p12, divide/p01–p15) and tables 20430–20443 and
  32824, DIVIDE's block-name refusal `Nome bloco inválido.` apart from -INSERT's; the Point Style
  dialog `acddptyperes.dll`'s dialog 101, the ribbon's `Múltiplos pontos`, `Dividir`, `Medir`
  acad.cuix's (pt-br); Node's -OSNAP word `PONto` (the console takes `PON` and `PONTO` as Node,
  names/p07) and its name `Ponto` tables 27408, 33203 and 73. The Points drop-down (`Pontos`) and
  the dialog's accessible name of its images are ours †.
- **SOLID:** the name by the console, `SÓLIDO` (solid2d/p09; the help's `SOLIDO` and the
  `acad.pgp`'s `SO, *SOLIDO` are refused there, so no alias: Deviations); the prompts tables
  20607–20610's, the console's (`Especificar primeiro ponto` … `Especificar quarto ponto ou
  <sair>`, `Ponto 2D inválido.`); the object `Sólido`, the Properties palette's (desktop
  solid2d/d03), the tool `Sólido 2D`, acad.cuix's ID_Solid; LIST's lines the console's (`SÓLIDO`,
  `de ponto`, `e ponto`, `para ponto`, p21). LIST's `Espessura =` was written three spaces wide of
  the console's (inquiry/p401, p402), now as it.
- **LEADER:** the name by the help page that shares the English GUID and the console (`LINHACHAM`,
  leader/p17), the aliases from the `acad.pgp` (`LCHAM`, `LEAD`, both run there); the prompts AcDimRes 5507–5529's, the console's (leader/p17 and the others run in it); the palette's labels `ax26res.dll`'s by id (297, 115, 1069, 191–192, 174, 186, 169):
  `Especificar ponto inicial da linha de chamada`, `Especificar próximo ponto ou
  [Anotação/Formato/Desfazer] <Anotação>`, `Insira a opção de formato da linha de chamada
  [SPline/Reta/SEta/Nenhum] <Sair>`, `Selecione um objeto a ser copiado`; the object `Linha de
  chamada`, Arrow `Preenchido fechado`, `Posição vertical do texto` `Acima` / `Centralizado`; LIST's
  lines the console's (`Direção horizontal:   `, `Vértice:       `, `Linha no gancho: Desativado`,
  `Tipo de caminho: Direto`, p20).

## Script and font

`latin`. Inter (`inter-latin-600-normal.woff`, the share card's) and Geist Mono have every
Portuguese letter (ã õ â ê ô à ç and capitals, ª º « » – —): nothing to add, no budget spent.

## Plurals

CLDR `pt-BR`: `one`, `many`, `other` — and **`one` takes 0 and 1.5** (`i = 0..1`), unlike English,
Spanish and `pt-PT`: `{count, plural, one {# objeto} other {# objetos}}` prints «0 objeto». `many`
is for compact millions (`1 milhão de objetos`), which no message prints. A count that can be 0
gets its `=0` where the English has one, and AutoCAD's own counts are its `encontrado(s)` style,
copied from the table as Spanish copies its own. **Not in a landing island's plural**
(`pluralMessage`): it samples each category once, 0 for `one`, so an `=0` there would become the
form of 1 too. The hero's count is never shown at 0, and has none.

## Length

On the same table ids, pt-BR runs like Spanish: labels of up to 20 characters +24% in total
(median +15%, 90th percentile +71%; Spanish +25%, +15%, +75%), prompts +25% (Spanish +22%). The
catalogs as a whole run as Spanish's: the editor's 4,387 characters (Spanish 4,516), the engine's
interface 5,826 (5,928), the site 16,180 (16,017).

Seen before going live (31/10/2026; the landing at 360 px, the editor at 1280×720, every
drop-down, the shortcut and snap menus): what did not fit was the layout's, fixed there for every
language — the palette toggle «Camadas», the palette panel's four tabs, the snap's name in a live
figure, the try-it box's example at 360 px, the local-first diagram's «salvamento automático» and
a list that broke `-DEFATRIB` after its hyphen. A palette row's label wraps where it runs long
(«Espessura de linha», four rows of the dimension style), as English's «Draw dim line between ext
lines» does: Autodesk's words stay whole.

## Input

ABNT2 is latin with dead keys (´ ` ~ ^ ¨) and its own `ç`. Command names and keywords are ASCII
(`CIRCULO`, `RETANGULO`; the keyword's letter of `âNgulo` is `N`). Checked in Chrome before going
live (31/10/2026), both ways a dead key reaches a page — Windows' `keydown` of `Dead` and then the
composed letter, Linux's and macOS's composition — on the drawing, in the command line's field and
in the dynamic input: `é`, `ã`, `â` and `ç` arrive whole, and TEXT keeps «Ângulo de ação» and «Élan
e pé» typed from a dead key first, the box already focused. On the drawing, the Windows way only:
there no field has the focus, and an emulated composition drops the letter (rechecked 9/11/2026,
`fr.md`, "Input"). No IME handling was added.

## Review

No native reader yet. Every word of the command language and most of the interface are Autodesk's,
so a reader's time goes first to what Autodesk did not write, in this order:

1. **The landing's copy**, written, not copied: «Precisão que se sente sob o cursor», «Sua prancheta
   está a uma tecla de distância», the search title and description (Search texts).
2. **The two "Use" pages written by hand** (`content/docs/getting-started.pt-BR.mdx`,
   `differences.pt-BR.mdx`).
3. **Our own words**, marked — above: the tool names worded from the ribbon («Círculo por
   diâmetro», «Arco início, centro, fim»), the palette's own groups and rows («Pontos finais»,
   «Primeiro X»), «Alterar propriedades».
4. **What no source settled**, marked **no** or **partial**: the cube's faces and compass, its
   tooltips, a layer's state in the feminine («Ativada», «Bloqueada»), the layer dialogs' title.
5. **The plurals that can say 0**, `one` in pt-BR (Plurals).

Changed since it went live: the review of 31/10/2026 read the installed pack by id and corrected
«Exibir atributo» (was «Exibição de atributos»), «Lista» (was «Listar») and «Deslocar a partir da
linha de cota» (was «Deslocar da linha de cota»).
