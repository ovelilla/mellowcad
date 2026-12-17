# Italian (`it`)

> **Command language:** `localized`, Italian AutoCAD's. **Status:** `live` since 12/11/2026, at
> `/it`. **Review:** none by a native speaker (the owner knows none); a model's reread of what
> Autodesk did not write ("Review"). The plan and its commits: `docs/plans/it-language.md`.

The words are Autodesk's own Italian localization of AutoCAD, never a translation of ours, as
Spanish's, pt-BR's and French's are. One Italian for every Italian reader — Italy, Switzerland,
San Marino — as AutoCAD has one (`it-IT`).

## Sources

- **Language pack.** Autodesk ships AutoCAD 2027 in Italian (culture `it-IT`, the only Italian one
  of the 14 in `CULTURES`): `Autodesk_AutoCAD_2027_Italian_Language_Pack.exe`, 245,713,912 bytes,
  2/3/2026, at `https://up1.autodesk.com/prd/2027/ACD/8ACE0847-5C30-3CEE-918A-DA8B974D1E4B/`
  (ceethreedee.com's "Civil 3D 2027 Download all the extensions", under `/cad-news/`), signed by
  Autodesk, Inc.
- **Installed on the owner's AutoCAD on 11/11/2026**: the pack with `-q`, elevated, then
  `AutoCAD_2027.1_Update.exe` again, so `it-IT/acadres.dll` is 26.0.116 (2027.1), as `es-ES/`,
  `pt-BR/` and `fr-FR/`, and `acad.exe` 26.0.118. The tables come from the install
  (`extract-strings.mjs --lang it`: `all_it.tsv`, 11,093 ids, as every language's; `acad_it.pgp`).
- **Help.** `https://help.autodesk.com/cloudhelp/2027/ITA/AutoCAD-Core/files/GUID-<id>.htm`
  answers with the English GUIDs (`GUID-0546E8D5-…` is «RACCORDASPIGOLO (comando)»). Search in
  English (the help MCP), read in `ITA`.
- **Console:** `runacc.sh … it-IT` and `probe.sh --lang it` (the banner's last line, «Caricamento
  delle utilità dei menu di AutoCAD avvenuto.», is in no table). **Desktop:** `acad.exe /language
  it-IT`.

## Register

- **Landing:** the informal imperative, as Italian software sites address their readers, short
  sentences («Digita L. Premi Invio. Disegna.»), Autodesk's «Invio» for the key.
- **Editor:** Autodesk's register, its labels as Italian AutoCAD words them.
- **Typography:** « » with no inner space, the Italian practice, and no space before `: ; ! ?`;
  what is copied from AutoCAD keeps its own spacing (`Comando:`).

## Search texts

Google's suggestions in Italian (`hl=it`, `gl=it`), the visibility audit's (5/11) and session
09's (11/11); Bing's keyword research (three months, worldwide, 11/11); Google Trends (Italy, 12
months, 11/11). The data is in `~/seo-data/raw-2026-11-11/it-keywords/`, outside the repository.

- **The generic term is CAD**, as in English and Spanish. Trends, one comparison: «autocad gratis»
  36, «cad online» 32, «autocad online» 23, «comandi autocad» 12, «programma cad gratis» 0; «cad
  online gratis», «software cad gratis», «autocad online gratis», «disegno cad online» about 1.
  Bing: «autocad online» 23.4K and «autocad gratis» 7.5K, worldwide and shared with Spanish; every
  Italian-only query below its threshold. Suggested: «cad online gratis italiano», «disegno cad
  online gratis», «software cad online gratis», «programma cad gratis italiano», «disegno tecnico
  online gratis (senza download)», «alternativa autocad gratis». KulmanLab is #1 for «cad online
  gratis» (the audit).
- **The home:** the main query is «CAD online gratis», then «programma CAD gratis», «senza
  installazione», «disegno tecnico online» and «i comandi di AutoCAD in italiano». «AutoCAD online
  gratis» is never written, as it would read as AutoCAD itself.
- **The command list:** «comandi autocad» (and «… pdf», «… in italiano», «… tastiera»),
  «comandi autocad inglese italiano (pdf)», «traduzione comandi autocad inglese italiano»: the
  bilingual list is the search.
- **A command:** «comando offset autocad», «comando taglia autocad (inglese)»: the Italian name
  and the English one, both in the title.
- **Practice:** «esercizi autocad», with «2d», «per principianti», «pdf», «meccanica», «pezzi
  meccanici» (Trends 0 against «comandi autocad» 24).
- **DXF:** «file dxf» is the largest in Trends (53 against «autocad online» 48); «aprire file dxf
  (online, gratis, senza autocad)», «visualizzatore dxf online gratis», «file dxf catasto» (the
  land registry's DXF files). To edit one (autocomplete, 12/11/2026): «editor dxf online gratis»,
  «modificare (file) dxf online», «creare file dxf online»; the edit page's search title «Editor
  DXF online gratis: modificare file DXF».
- **The guides:** «disegnare pianta casa online»; «coordinate polari autocad».

## Command language

### `acad.pgp`

`research/strings/acad_it.pgp` (579 lines). Letters that run another command than in English,
among the ones an English hand types without thinking:

| Alias | English    | Italian                                                       |
| ----- | ---------- | ------------------------------------------------------------- |
| `U`   | UNDO       | UNISCI (JOIN); undo is the keyword `A` (Annulla) in a command |
| `E`   | ERASE      | ESPLODI (EXPLODE); CANCELLA is `CA`, and `DELETE` stays       |
| `S`   | STRETCH    | SPOSTA (MOVE); STIRA is `STI`                                 |
| `CO`  | COPY       | COLORE (COLOR); COPIA is `CP`                                 |
| `SC`  | SCALE      | SPAZIOC (PSPACE); SCALA is `SS`                               |
| `RE`  | REGEN      | TRATTEGGIO (HATCH); RIGEN is `RG`                             |
| `AR`  | ARRAY      | ARCO (ARC); SERIE is `SR`                                     |
| `MT`  | MTEXT      | MODTESTO (TEXTEDIT); TESTOM is `TSM`, `TSTM`, `MTEXT`         |
| `T`   | MTEXT      | TESTO (TEXT)                                                  |
| `SL`  | SLICE      | IMPOSTADIS (DSETTINGS); TRANCIA is `TC`                       |

And none at all for `A`, `RO`, `EX`, `O`, `M`, `TR`, `F`, `CHA`, `POL`, `X`, `BR`, `DT`, `LT`,
`LW`, `PU`, `MA`, `EXT`, `H`, `REC`, `I`, `W`, `J`, `G`, `AP`, `DO`, `PA`, `MO`: in Italian
AutoCAD they are unknown commands, as they will be here. OFFSET keeps its English name (`OF`);
RUOTA is `RU`, TAGLIA `TA`, ESTENDI `ES`, RACCORDO `RA`, CIMA `CM`, SPECCHIO `SP`, SPEZZA `SZ`,
RETTANGOLO `RT`, INSER `IN`, ESTRUDI `EU`. Two names to keep apart: SLICE is TRANCIA, SECTION is
SEZIONE (`SEZ`). `LAYER` and `PROPRIETA` keep `LA` and `PR`, as English.

### The keywords' format

- **«o»** before the list (`Specificare punto successivo o [Annulla]:`, the console), deduced by
  `orWords` from the tables, with no list per language.
- **`initget`** like the other languages': the capital inside a word marks the letter (`Arco
  CHiudi Mezza-larghezza LUnghezza LInea ANnulla LArghezza _Arc Close …`, 21298); LINE's next
  point lists `[Annulla]` (`A`) in the console.
- **No space before a prompt's colon**, as English: `Comando:` (22843), `Specificare primo
  punto:`, `… o [Punto/Cancella/Layer] <Punto>: ` (22470).
- **Two words for one English keyword**, as the others: OFFSET's Through is `Punto` at both 22470
  and 21215; SNAP declares `ON OFf SNap Maggiore aDattiva …` (25920). U is `SOP` in 21134, `U` in
  45049 and `A` in 52855: the console settles which.
- `propose-commands.mjs --lang it` (11/11/2026): 1,393 proposed, 213 `several`, 139 `partial`, 39
  `plural`, 8 `select`, 497 `no-source`; `names` 126 (French's: 1,383, 217, 138, 39, 8, 476).
- **POINT, PTYPE, DIVIDE, MEASURE and Node:** the names by `getcname` in the 2027 console
  (`PUNTO`, `DIVIDI`, `MISURA`; PTYPE `TIPOP` from its dialog's string table and the `acad.pgp`),
  the aliases from the `acad.pgp` (`PO`, `DD`, `MIS`); the prompts and messages the console's
  (point/p01–p12, divide/p01–p15) and tables 20430–20443 and 32824 (`Modalità del punto corrente`),
  `Impossibile dividere questo oggetto.` the console's (20432 with 20433, not 20470); the Point
  Style dialog `acddptyperes.dll`'s dialog 101 (`Stile punto`), the ribbon's `Più punti`,
  `Dividi`, `Misura` acad.cuix's (it-it); Node's -OSNAP word `NODo` and its name `Nodo` tables
  27408, 33203 and 73. The Points drop-down (`Punti`) and the dialog's accessible name of its
  images are ours †.
- **SOLID:** the name by the console (`POLIG`, solid2d/p09) and the alias from the `acad.pgp`
  (`PLG`); the prompts tables 20607–20610's, the console's (`Specificare primo punto` …
  `Specificare quarto punto o <Esci>`, `Punto 2D errato.`); the object `Solido`, the Properties
  palette's (desktop solid2d/d03), the tool `Solido 2D`, acad.cuix's ID_Solid; LIST's lines the
  console's (`SOLIDO`, `da punto`, `e punto`, `a punto`, p21).
- **LEADER:** the name by the help page that shares the English GUID and the console
  (`DIRETTRICE`, leader/p17; no alias: `LEAD` is unknown there, `DRAP` is QLEADER's); the prompts AcDimRes 5507–5529's, the console's (leader/p17 and the others run in it); the palette's labels `ax26res.dll`'s by id (297, 115, 1069, 191–192, 174, 186, 169):
  `Specificare il punto iniziale della direttrice`, `Specificare il punto successivo o
  [Nota/Formato/Annulla] <Nota>`, `Digitare la prima riga del testo di annotazione o <OPzioni>` (its
  capitals as printed), `Digitare un'opzione di annotazione [Copia/Nessuna/testoM] <testoM>`; the
  object `Direttrice`, Arrow `Chiusa piena`, `Posizione testo verticale` `Sopra` / `Centrato`; LIST's
  lines the console's (`Direzione orizzontale`, `Vertice`, `Linea di aggancio: Off`, `Annotativa:
  No`, p20).

## Interface terms

From the installed pack by id against `en-US/` (`propose-interface.mjs --lang it --like fr`,
11/11/2026): `P <dll> <id>` a string table, `D <dll> <dialog>:<control>` a dialog's label, `N
<assembly> <key>` a .NET resource, `X <uid>` an element of `UserDataCache/it-it/Support/acad.CUIX`.
The engine's `interface` (456 words, `linetype` and `hatchPattern` being drawing data): 230 settled
by one wording or as French's ids, 136 by the row's place (a palette row takes `ax26res`'s word, a
tool the ribbon's: `Interrompi` and `Raccorda` on the ribbon, as it says them), the rest ours,
below. The editor's catalog (phase 2): 100 of 267 by id, 68 by place, 96 ours. Italian AutoCAD
leaves the Layer Properties Manager's On and Off in English (`N AcLayer On`), and so does this.

| Area | English | Italian | Source | Verified |
| --- | --- | --- | --- | --- |
| Ribbon's Home tab | Home; Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard; Pin | Inizio; Disegna, Edita, Annotazione, Layer, Blocco, Proprietà, Utilità, Appunti; Fissa † | X ID_TabHome, ID_PanelDraw … RBN_00011049 and every button's and list member's uid (`ribbon.mjs --lang it`, 2026-11-24); Pin † ours: AutoCAD's pin has no name, the word undoes acadres 49183 `Unpin` | no |
| Ribbon's other tabs | Insert, Annotate, 3D Tools, View; Retain Attribute Display, Display All Attributes, Hide All Attributes; More Colors...; Select Color...; 2D Wireframe, Hidden, Conceptual | Inserisci, Annota, Strumenti 3D, Vista; Mantieni visualizzazione attributo, Visualizza tutti gli attributi, Nascondi tutti gli attributi; Altri colori...; Seleziona colore...; Wireframe 2D, Nascosto, Concettuale | X ID_TabInsert, ID_TabAnnotate, ID_TAB_3D_TOOLS, ID_TabView, each panel's and button's uid (acad.CUIX by uid, 2026-11-24); AcWindows.resources.dll's BAML (`AcAttmode1/2/0`, `mMoreColorsLabel`); AcDimRes 318; tables 41794, 41445, 8027 | no |
| Ribbon's style lists | Manage Text Styles..., Manage Dimension Styles... | Gestisci stili di testo..., Gestisci stili di quota... | X AcWindows.resources.dll's BAML (the menu item before `Commands[^^C^^C_STYLE]` and `[^^C^^C_DIMSTYLE]`), 2026-11-26 | no |
| Command window | Type a command, Close, Recent Commands | Digitare un comando, Chiudi, Comandi recenti | X AcWindows.resources.dll's BAML (features/commandline/commandlinecontrol.baml: TextBlock_14, Button_1's and Button_3's ToolTip), 2026-11-26 | no |
| Ribbon tooltips | Line's: Creates straight line segments; LINE; Press F1 for more help — and so each button's description (147), a control's own title (18) and the extended paragraph (120) | Crea segmenti di linee rette; LINEA; Premere F1 per ulteriori informazioni | X acad.CUIX's MenuGroup.cui (each button's macro: HelpString, CLICommand), AcWindows.resources.dll's BAML (`TT_` controls), AcCommandToolTips.resources.dll's BAML (extended), AdWindows.resources.dll's BAML (`mHelpInfo`): scripts/research/ribbon-tips.mjs, 2026-11-26 | no |
| Ribbon's right-click menu | Show Tabs, Show Panels, Show Panel Titles, Close; The Ribbon does not have any tabs or panels currently loaded. | Mostra schede, Mostra gruppi, Mostra titoli pannelli, Chiudi; Nessuna scheda o gruppo attualmente caricato nella barra multifunzione. | X AdWindows.resources.dll's BAML (`system:String_99` to `_101`, `_81`), AcWindows.resources.dll's RibbonMenuClose, 2026-11-26 | no |
| Quick Access Toolbar's Customize | Customize Quick Access Toolbar; New, Open, Save, Save As..., Undo, Redo, Match Properties, Properties (its list) | Personalizza barra degli strumenti Accesso rapido; Nuovo, Apri, Salva, Salva con nome..., Annulla, Ripeti, Corrispondenza con proprietà, Proprietà | X AdWindows.resources.dll's BAML (`system:String_102`), AcWindows.resources.dll's BAML (the `AcQAT…` items' Text), 2026-11-26 | no |
| Ribbon's Array Creation tab | Array Creation; Type, Columns, Items, Rows, Levels, Properties, Close; Rectangular, Polar, Path; Columns: Between: Increment: Total: (Fill:); Associative, Rotate Items, Direction, Method, Divide, Measure, Align Items, Close Array; Column Count: Specifies the number of columns. — and so each field's and toggle's tooltip (20) | Creazione serie; Tipo, Colonne, Elementi, Righe, Livelli, Proprietà, Chiudi; Rettangolare, Polare, Traiettoria; Colonne: Tra: Incremento: Totale: Tra: Riempimento:; Associativo, Ruota elementi, Direzione, Metodo, Dividi, Misura, Allinea elementi, Chiudi serie; Conteggio colonne: Specifica il numero di colonne. | X RBN_01740514, RBN_01740500, RBN_01740507, their panels' and buttons' uids (`ribbon.mjs --source`); AcWindows.resources.dll's BAML (the fields' TextBlocks, the types' TextBoxes, the toggles' and methods' texts, `TT_AcRectArrayColumnCount` to `TT_AcArrayCreationClose`), 2026-11-26 | no |
| Ribbon's Array tab, the selection's | Array; Total: (Columns' and Rows'); Total Column Distance: Specifies the total distance between the first and last columns.; Total Row Distance: Specifies the total distance between the first and last rows. | Serie; Totale:; Distanza totale colonne: Specifica la distanza totale tra la prima e l'ultima colonna.; Distanza totale righe: Specifica la distanza totale tra la prima e l'ultima riga. | X RBN_01740317, RBN_01740329, RBN_01740323 (the tab); AcWindows.resources.dll's BAML (the Totals' TextBlocks, the same word as Levels'; `TT_AcRectArrayColumnSpan`, `TT_AcArrayRowSpan`), 2026-11-27 | no |
| Ribbon's Hatch Editor tab | Hatch Editor; Close; Close Hatch Editor: Exits the Hatch Editor and closes the contextual tab | Editor tratteggio; Chiudi; Chiudi Editor tratteggio: Chiude l'editor di tratteggio e la scheda contestuale corrispondente | X RBN_01738281 (the tab), MM_1932's Text with its break (`&#xD;`) and HelpString, 2026-11-27 | no |
| Ribbon's Hatch Creation tab | Hatch Creation; Boundaries, Pattern, Properties, Close; Pick Points, Select, Solid, Pattern, Angle, Close Hatch Creation; Hatch Pattern Scale: Expands or contracts a predefined or custom hatch pattern — and so each control's tooltip (8) | Creazione tratteggio; Contorni, Modello, Proprietà, Chiudi; Seleziona punti, Seleziona, Solido, Modello, Angolo, Chiudi Creazione tratteggio; Scala del modello di tratteggio: Espande o comprime un modello di tratteggio predefinito o personalizzato | X RBN_01738148, its panels' and buttons' uids (`ribbon.mjs --source`), Close Hatch Creation's break (`&#xD;`); AcWindows.resources.dll's `TT_AcHatchPickPointsButton` to `TT_AcHatchScaleSpinner` (Solid's, Pattern's and Scale's names their titles), MM_1928's HelpString, 2026-11-26 | no |
| Ribbon's Text Editor tab | Text Editor; Style, Paragraph, Close; Justification, Close Text Editor; Text Style; Text Height: Sets the character height in drawing units for new or selected text; Top Left TL to Bottom Right BR (Justification's list, 9); Multiline Text - Text Style Change: This change will affect all text objects using this style, not just the selection. Do you want to change the text style?; Yes, No | Editor di testo; Stile, Paragrafo, Chiudi; Giustificazione, Chiudi editor di testo; Stile testo; Altezza testo: Imposta l'altezza del carattere nelle unità del disegno per il testo nuovo o selezionato; Alto sinistra AS, Alto Centro AC, Alto Destra AD, Mezzo Sinistra MS, Mezzo Centro MC, Mezzo Destra MD, Basso Sinistra BS, Basso Centro BC, Basso Destra BD; Testo multilinea - Modifica stile di testo: La modifica verrà applicata a tutti gli oggetti di testo che utilizzano questo stile, non solo agli oggetti selezionati. Modificare lo stile di testo?; Sì, No | X ID_MText_Tab, ID_PanelIPE_Style, ID_PanelIPE_Paragraph, ID_PanelIPE_Close, AcIPEJustificationMenu, AcIPECloseButton, AcIPEFontStyleGallery (`ribbon.mjs --source`), Close Text Editor's break (`&#xD;`), Text Style's joined; AcWindows.resources.dll's `TT_AcIPEFontSizeCombo` (Text Height's name its title); P acmtedRes 1024–1032 (as is, the tab and the two letters); T AcTaskDialogs TaskDialog_7 (Yes, No the Unsaved Changes dialog's), 2026-11-26 | no |
| Viewport controls | Visual Style Controls (the style label's name); (Fast), after a style's name | Controlli stile visualizzazione; (Veloce) | P acadres 62833; P acadres 18992 (the viewport controls' label off 2D Wireframe, desktop solid-inquiry/d03, d11), 2026-11-26 | no |
| Ribbon's minimize button | Show Full Ribbon; Minimize to Tabs, Minimize to Panel Titles, Minimize to Panel Buttons, Cycle through All | Mostra barra multifunzione completa; Riduci a schede, Riduci a titoli gruppi, Riduci a pulsanti gruppo, Scorri tutti | X AdWindows.resources.dll's BAML (`ID_MinimizeToTabs`, `ID_MinimizeToPanelTitles`, `ID_MinimizeToPanelButtons`, `ID_CycleThroughAll`, `system:String_83`), 2026-11-24 | no |
| Quick Access Toolbar's lists | Undo 1 command, Undo 3 commands; Redo 1 command, Redo 3 commands; Group of commands; - Mark - | Annulla 1 comando; Annulla 3 comandi; Ripeti 1 comando; Ripeti 3 comandi; Gruppo di comandi; - Segno - | P acadres 4853–4856 (two forms, 1 and the rest, as AutoCAD's), 4860, 4861; desktop 2026-11-25 (es) | yes |
| Application menu | Drawing Utilities; Units; Drawing; Other Formats; Open Documents; each page's heading and descriptions | Utilità disegno; Unità; Disegno; Altri formati; Documenti aperti; … | X AcWindows.resources.dll's BAML (`AcNew` to `AcDrawingUtilities_Units`: name and description; New ▸ Drawing's without the template and Save As' two without DWG, DWT and DWS: this program chooses none and writes neither), AdWindows.resources.dll's `system:String_95` | yes |
| Title bar's title | A new drawing's name (Drawing1.dwg) | Disegno1.dwg | P acadres 4125 (`Drawing.dwg`, numbered as the session numbers new drawings; desktop 2026-11-25, es) | yes |
| Title bar's Help ▾ | Help; Send Feedback | Guida in linea; Invia commenti | X ACAD_379 (`ID_Help`, the Help menu's first item), XLS_7254 (`ID_SendFeedback`) | yes |
| Text Style dialog | Text Style; Current text style:; Styles:, All styles, Styles in use; Font, Font Name:; Size, Height; Set Current, New..., Delete, Apply, Cancel, Close; New Text Style, Style Name:, OK | Stile di testo; Stile di testo corrente:; Stili:, Tutti gli stili, Stili in uso; Font, Nome del font:; Dimensione, Altezza; Imposta corrente, Nuovo..., Elimina, Applica, Annulla, Chiudi; Nuovo stile di testo, Nome dello stile:, OK | D acadres 515 (title, 33884, 967, 2098, 920, 2097, 33886, 1258, 1257, 1259, 915, 917), 306 (2105, 1); P acadres 9038, 9039, 9033, 5835 (Close, what Cancel becomes after Apply) | yes |
| Dimension styles | Dimension Style Manager; Current dimension style:; Styles:, List:, All styles, Styles in use; Set Current, New..., Modify..., Close; Set current, Rename, Delete (the manager, its list's menu) | Gestione stili di quota; Stile di quota corrente:; Stili:, Elenco:, Tutti gli stili, Stili in uso; Imposta corrente, Nuovo..., Modifica..., Chiudi; Imposta corrente, Rinomina, Elimina | D AcDimRes 701 (title, 3018, 3010, 3033, 3027, 3028, 1); P AcDimRes 5601, 5610, 5611; the Styles list's shortcut menu, AcDimRes MENU 706 (0xA5A4, 0xA5A1, 0xA5A2) | yes |
|  | Create New Dimension Style; New Style Name:, Start With:, Continue, Cancel; New Dimension Style:, Modify Dimension Style:, OK; Lines, Symbols and Arrows, Text, Fit, Primary Units (Create New, New and Modify, their tabs) | Crea nuovo stile di quota; Nuovo nome di stile:, Inizia con:, Continua, Annulla; Nuovo stile di quota:, Modifica stile di quota:, OK; Linee, Simboli e frecce, Testo, Adatta, Unità primarie | D AcDimRes 702 (title, 3003, 3005, 3045, 2), 304:1; P AcDimRes 5609, 5608, 6000–6003, 6013 | yes |
|  | Dimension lines, Baseline spacing:, Extension lines, Extend beyond dim lines:, Offset from origin:; Arrowheads, Arrow size:, Center marks, None, Mark; Text appearance, Text height:, Text placement, Offset from dim line:; Scale for dimension features, Use overall scale of:, Fine tuning, Draw dim line between ext lines; Linear dimensions, Precision, Decimal separator:, Zero suppression, Trailing, Angular dimensions, Precision: (the tabs' groups and labels) | Linee di quota, Spaziatura linea base:, Linee di estensione, Estendi oltre linee di quota:, Offset dall'origine:; Punte della freccia, Dimensione freccia:, Centri, Nessuno, Segno; Aspetto del testo, Altezza del testo:, Posizionamento del testo, Offset dalla linea di quota:; Scala per le lavorazioni di quota, Utilizza scala generale di:, Regolazione, Disegna linee di quota tra linee di est.; Quote lineari, Precisione, Separatore decimale:, Soppressione dello zero, Finale, Quote angolari, Precisione: | D AcDimRes 302 (2563, 2567, 2569, 2574, 2575), 301 (2570, 2579, 2571, 2702, 2703), 303 (2619, 2622, 2628, 2626), 305 (2590, 2682, 2591, 2687), 307 (2592, 2713, 2596, 2602, 2653, 2603, 2606) | yes |
|  | ',' (Comma), '.' (Period), ' ' (Space) (the Decimal separator list) | ',' (Virgola), '.' (Punto), ' ' (Spazio) | P acdb26res 6151, 6150, 6152 | yes |
| Palettes' frame | Layer Properties Manager (its title bar); Close, Properties (the title bar's buttons); Move, Size, Close, Allow Docking (its properties menu); the three Ctrl hints while it is dragged | Gestore proprietà layer; Chiudi, Proprietà; Sposta, Dimensioni, Chiudi, Consenti ancoraggio; Premere il tasto Ctrl per impedire l'ancoraggio. Premere il tasto Ctrl per consentire l'ancoraggio. Rilasciare il tasto Ctrl per impedire l'ancoraggio. | X WorkspaceRoot XLS_00014402 (acad.CUIX); adui26res.dll 61536, 15, MENU 134 (PaletteOptionsMenu: 32775, 32776, 32774, 32778), 17, 19, 20 | no |
| Palettes' anchoring | Anchor Left, Anchor Right, Auto-hide (the properties menu); Auto-hide (the title bar's button) | Ancora a sinistra, Ancora a destra, Nascondi automaticamente; Nascondi automaticamente | adui26res.dll MENU 134 (PaletteOptionsMenu: 32793, 32791, 32777; the trailing < and > drawn apart, a physical side's sign), 14 | no |
| Layer Properties Manager | New Layer (Alt+N), Delete Layer (Alt+D), Set Current (Alt+C) (its toolbar); Current layer: {0}; {0}: {2} layers displayed of {1} total layers, {0}: {2} of {1} total (the status line, the shorter where the longer does not fit); All (the filter it names) | Nuovo layer (Alt+N), Elimina layer (Alt+E), Imposta corrente (Alt+C); Layer corrente: {0}; {0}: {2} layer visualizzato/i su un totale di {1} layer, {0}: {2} di {1} in totale; Tutti | AcLayer.resources.dll's tbbtnNewLayer_, tbbtnDeleteLayer_, tbbtnCurrentLayer_ (`.ToolTipText`, the Alt key this language's), CurrentLayerStatusText, OverallStatusText, OverallStatusText_Shortening; acdb26res.dll 9050 | no |
| Blocks palette | Current Drawing (its tab); Current Drawing Blocks; Filter... (the filter's hint); Extra Large Icon, Large Icon, Medium Icon, Small Icon, List (the view); Options; Insertion Point, Scale, Uniform Scale, Rotation, Angle | Disegno corrente; Blocchi del disegno corrente; Filtra...; Icona molto grande, Icona grande, Icona media, Icona piccola, Elenco; Opzioni; Punto di inserimento, Scala, Scala uniforme, Rotazione, Angolo | AcWindows.resources.dll's BP_Tab_CurrentDrawing, BP_CurrentDrawingTitle; its BAMLs blockstream/palettetabshareddictionary (the hint, TextBlock_39), viewmodeswitcher, insertionoptionsusercontrol (X:, Y:, Z: as English's) | no |
| Properties palette | Style (a text's row, in its Text category) | Stile | P ax26res 39 | no |
| Tools | Diameter circle, 2-Point circle, 3-Point circle; Start, Center, End arc; Center ellipse | Cerchio centro, diametro; Cerchio 2 punti; Cerchio 3 punti; Arco inizio, centro, fine; Ellisse centro | ours, worded from the ribbon's options (`ID_RBN_0128`, `0130`, `0094`, `0113`, `ELLIPSECE`) | — |
|  | Attribute display, Change properties, Pan by points, Multiple redo | Visibilità attributi, Modifica proprietà, Pan per punti, Ripeti multiplo | ours, from the neighbouring tables' words | — |
| Descriptions | The tools' descriptions | «Ripristina l'ultima operazione annullata»… | ours, in the style of the cuix tooltips (ACAD_1559, 1561, 1604) | — |
| Palette | Normal X, Major axis vector X, Text alignment X, First X, Definition points (our own rows) | Normale X, Vettore asse maggiore X, Allineamento testo X, Primo X, Punti di definizione | ours, worded from the palette's | — |
| Objects | Plural entity names | Linea/Linee, Ellisse/Ellissi, Riferimento di blocco/Riferimenti di blocco… | the tables' singulars, plurals ours | — |
| ViewCube | The cube's faces | ALTO, BASSO, FRONTE, RETRO, SINISTRA, DESTRA | the desktop (names/d01); not AcVMToolsRes 632's `Indietro` | yes |
| Editor | The layer dialogs, the ViewCube's rotate arrows, the status bar's snap and polar settings, the command line's placeholder | «Layer - Non eliminato», «Ruota in senso orario», «Snap polare», «Digitare un comando (LINEA, TA, CP…)» | ours, in Autodesk's impersonal style (AcTaskDialogs is BAML, not read) | — |

The Loft Settings dialog (LOFT's Settings, 13/12/2026), «Impostazioni loft»: every label acadres
33662's, the `&` of its access key dropped; Normal to's list acadres 33771–33774; its two messages
9018 and 9020.

## The command language, how it was set

- **The console**, 420 of the 440 probes `console-pair.mjs --lang it --select` picked (the other
  20 are English-only probes), run in it-IT on 11/11/2026: 518 keys match the tables, 289 differ
  and take the console's wording, 175 are worded more than one way (below), 58 unpaired, 284
  unseen. What the console prints is a line with its values filled in: the messages were rebuilt
  as ICU with English's arguments.
- **Names** by `getcname` (names/p01: `U` is `A`, `RECTANG` nil, `MATCHPROP` nil), the tables
  (`PIANA`, 52752), `acad.pgp`'s targets (`CORRISPROP`, `PROPRIETA`, `UNITA`) and the ITA help's
  titles (`TAVOLOZZABLOCCHI`). An alias that is another command's name is dropped:
  `DIMORIZZONTALE`, `DIMRUOTATO` and `DIMVERTICALE` are `acad.pgp` aliases of DIMLINEARE and the
  names of their own commands; `DXFIN` one of APRI. Our own commands take the base name and the
  ribbon's initials, as French's: `CERCHIOD`, `CERCHIO2P`, `CERCHIO3P`, `ARCICF` (Inizio, centro,
  fine), `ARCCIF`, `ELLISSEC`, `ELLISSEARCO`.
- **Probes of our own** (`scripts/research/probes/names/`, `.it.txt`): -OSNAP's words (p07, p33:
  `FIN` Endpoint and not `FINE`, `MED`, `CEN`, `QUA`, `INT`, `INS`, `PER`, `TAN`, `VIC` Nearest,
  `APP` Apparent, `EST` Extension, `PAR`, `NOD`, `NES` and `OFF` none; listed as `Fine,Cen,…`; `?`
  refused), single letters refused at a point prompt with `Punto non valido.` (p09), DA (p03:
  `Punto base:`, `<Offset>:`), a typed snap's echo (p31: `di` after FIN and MED, `a` after PER and
  TAN; not found: «Nessun(o/a) Finale trovato(a) per punto specificato.»), -DIMSTYLE's status and
  -STYLE's listing (p06, p32).
- **The -OSNAP words** follow Spanish's form (`FINal`, `MEDio`): `FINe`, `MEDio`, `CENtro`,
  `QUAdrante`, `INTersezione`, `ESTensione`, `INSerimento`, `PERpendicolare`, `TANgente`,
  `VICino`, `APParente`, `PARallelo`, `NESsuno`, `OFF`: the console lists the modes by their short
  forms only.
- **The tables**, `propose-commands.mjs`, where no probe shows a key.

### Per command

What English words alike and Italian words per command or per state needs a prompt id of its own
(`cad-catalogs.md`); until then one command's wording stands:

- **SPLINEDIT** declares its keywords per prompt and state: Exit is `eSci` at the main prompt and
  `ESci` at the fit data and vertex prompts, Delete `CAncella` beside Close and `Cancella` beside
  Open. The fit data prompt words its own (`promptKeywords.enterFitDataOption`: `AGgiungi`,
  `APri`, `CAncella`, `TAngenti`, a pair that never shares a letter in either state); Exit is
  `ESci` everywhere, its hidden `X` still `S`, as the vertex prompt is PEDIT's too
  (`enterVertexEditingOption`, whose `X` is `E`).
- **ARRAYRECT and ARRAYPOLAR** share `selectGripToEditArrayOr`, which Italian ends `Esci]<Esci>:`
  for one and `ESci] <ESci>:` for the other: ARRAYRECT's stands.
- `enterAnOption` is `Immettere un'opzione` at UCS and `Digitare un'opzione` at -LINETYPE, PLAN
  and UNDO: `Digitare` stands.
- **Copied as Italian prints them**: `noUnusedBlocks` («nessun blocchi»), `regionObjectsRejected`
  («non non valido»), `specifyIncrementingElevationBetweenRows` («trarighe»), the untranslated
  «Error Code Number is» of `modelingErrorCode`, and -VISTA's `?` listing with one space before
  `Spazio` and `m` for model space (26532, 26535; view/p370).

### The desktop

The drafting toggles are composed by AutoCAD and in no table, so the Italian desktop settled them
(names/d01, 12/11/2026, `/language it-IT`): `<Snap on>` (F9), `<Osnap on>` (F3), `<Orto on>`,
`<Polare on>`, `<Puntamento snap ad oggetto on>` (F11) and `<Griglia on>`, each with `off`, as
English; only Selection Cycling's says `<Selezione ciclica attivata>` and `disattivata`. The F6 echo,
` <UCS dinamico attivato>` / ` <UCS dinamico disattivato>`, is composed from table 33750's
`UCS dinamico` and the other aids' echoes; **unverified** (the desktop pass, ucs/d11, was in
English; no table holds it). Five of the
seven, worded from the tables before, were wrong (`attivato`, `disattivato`). Held by
`italianPrompts.test.ts`. Polar along Z writes `Polare: 17.8609 < +Z` and `Polare: 18.5899 < -Z`
(LINEA from 0,0,0 in SO assonometrico), `feedback.polarZ`'s form. The ViewCube's faces, each seen
in the WCS (`-VPOINT 0,0,-1` for the bottom: an orthographic `-VIEW` turns the UCS, and the cube with
it): ALTO, BASSO, FRONTE, RETRO, SINISTRA, DESTRA, the compass N, E, S, O, the UCS menu `WCS` and
`Anonimo`. RETRO, not the table's `Indietro` (AcVMToolsRes 632, a navigation word).

### Unverified

No probe shows these; each is worded from its neighbours and stays so until one does:

- **The unused readout** `feedback.measure*` (`Dist`, `Area`…), as in French and pt-BR: no view
  of AutoCAD's shows its words.
- **Ours in every language**: the file, DXF and clipboard messages, the history's steps for what
  the chrome does (`menuStep`, `viewCubeStep`…), DA's own messages (`fromNeedsPoint`), our own
  commands' names and their Center keyword (`ARCSCE`).
- **Not probed**: `format.cartesian`, `format.polar`, `format.optionValue`; the prompts
  `definitionTag`, `definitionPrompt`, `styleName`, `firstDistance`, `secondDistance`,
  `selectBlockReference`, `selectABlock`; six answer forms; PURGE's `Blocchi`, FILLETEDGE's
  `eSci`, HATCH's `Solido`, MTEXT's `Almeno`; LIST's lines for cones, rotated dimensions and
  arrays.

The list by key is the session's, outside git (research/proposals), and
`italianPrompts.test.ts` holds what the console printed.

## The site's words

`messages/it.json`, the "Use" pages, the 97 command notes and the 12 exercises (11/11/2026, six
agents on one brief, each file then read by `docs:check` against its English's options, questions
and elements): the landing's title is «CAD online gratis con i comandi di AutoCAD», its
description carries «programma CAD gratis», «senza installazione», «disegno tecnico online» and «i
comandi di AutoCAD in italiano»; the command list is «Comandi AutoCAD in italiano e inglese», a
command's page «Comando TAGLIA (TRIM) in AutoCAD», an exercise's «Esercizio AutoCAD …». The site
calls its docs «Documentazione», as Spanish and French do (`Guide` would be the how-to guides').
The landing's strings run shorter than French's (14,327 characters against 15,161).

Dialog titles from the pack's dialog resources (`dialogs.mjs`, `:title`): «Gestione stili di
quota» (AcDimRes 701), «Gestione tipo di linea» (acadres 244), «Impostazioni spessore linea»
(acadres 2500), «Stile di testo» (acadres 515), «Unità disegno» (unitsRes 500), «Editor attributi
avanzato» (AcEAtteditRes 101); «Gestore proprietà layer» and «Definizione blocco» from
`acad.CUIX`. Mechanical terms in the exercises are ours: «mozzo» (boss), «cava per chiavetta»,
«circonferenza di foratura», «biella», «pedata».

## Script and font

`latin`. Italian needs à è é ì ò ù and their capitals, « » ’ – …, all in Inter's and Geist Mono's
subsets, the share card's included (`fr.md`, "Script and font"): nothing to add, no budget spent.

## Plurals

CLDR `it`: `one`, `many`, `other`; unlike French, **0 and 1.5 are `other`** (`i = 1 and v = 0` is
`one`), as English. `many` is for compact millions only, which no message prints.
`Intl.NumberFormat("it")` groups with a period from five digits (`1234`, `12.345`).

## Length

On the same table ids, measured the same way for each: labels of up to 20 characters +26% in
total (median +18%, 90th percentile +71%), prompts +26%; French +30%, +21%, +80%, +26%; Spanish
+29%, +20%, +78%, +17%. Italian runs a little shorter than French.

## Input

Italian QWERTY (Italy; Swiss Italian on QWERTZ): letters and digits in place, so the Ctrl
shortcuts need nothing; à è é ì ò ù are keys of their own, with no dead keys. To check in the
command line and the dynamic input before going live.

## Going live

On 12/11/2026, from a production build (1,582 pages, all `○` or `●` but `/api/search`):

- **The landing's first load**, Brotli q11, in bytes, before (Italian a draft) and live: `/`
  253,810 → 253,820, `/es` 255,010 → 255,147, `/pt-br` 255,203 → 255,315, `/ar` 278,555 → 278,660,
  `/fr` 255,933 → 255,927 (73 under 250 KiB), `/it` 255,134 → 255,150. Naming Italian costs each
  landing up to 140 bytes; Italian's strings run shorter than French's.
- **The engine's Italian catalog** reaches `/it/draw` only (no static chunk and no other
  language's `draw.html` holds its words); `cad/size.test.ts` holds its weight against English's.
- **What did not fit** (the landing at 360 px, the editor at 1280×720): the hero's pill wrapped,
  «Senza registrazione»: «Senza iscrizione», as the description says. Nothing in the editor.
- The landing's commands section does not name Italian beside DESFASE, DESLOCAMENTO and DECALER:
  Italian AutoCAD's OFFSET is the English word, so the sentence would show nothing new for bytes
  the landing does not have.

## Review

No native reader: the owner knows none (session 09's brief). What Autodesk did not write was read
again by a model on 12/11/2026, four agents against the English, Autodesk's tables, the Italian
`acad.CUIX` and the console, each change read again before its commit:

- **The site**, 17 strings, none longer: calques of «take» («che prende» → «che seleziona»),
  «Il polare vincola l'elastico all'incremento», the shortcuts' Enter and Escape, «Codice
  sorgente su GitHub», DXF's «Salva il file come DXF».
- **The "Use" pages and exercises**: «prompt» → «richiesta», as the command pages and Autodesk
  say; the coordinates' calques; «snap ad oggetto»; «con interasse 76».
- **The command pages**: «dice» (says) → «mostra», «indica», «segnala»; «Invio prende» → «Invio
  accetta»; «riferimento di blocco», Autodesk's; SPLINEDIT's Deviazione, Tolleranza and Edita
  vertice, SPLINE's Adatta and VC, SNAP's «intervallo», the fence and crossing as Intercetta and
  Interseca; «Impostazioni disegno», the dialog's own title (dwgaidsRes 129), and «Rigenerazione
  modello in corso.» (25668).
- **Left, for a native reader if one is found**: «dai il raggio» and «più in là» (calques, but
  clear), «A mano libera» for the Sketchy style, «Ruota» for REVOLVE in prose.
