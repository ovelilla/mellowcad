# French (`fr`)

> **Command language:** `localized`, French AutoCAD's. **Status:** `live` since 9/11/2026, at
> `/fr` (a `draft` earlier that day): the site, the editor, the six "Use" pages, the 97 command
> pages and the 12 exercises, the engine's interface and its command language, complete ("Command
> language", below), checked against AutoCAD 2027.1 (26.0.116 for `fr-FR/`, `acad.exe` 26.0.118).
> **Review:** none by a native speaker, by the owner's decision: none is available; a model
> reread the hand-written French ("Review", below). What no console probe or resource settled is
> **no**, **partial** or **unverified** below. The plan and its commits:
> `docs/plans/fr-language.md`.

The words are Autodesk's own French localization of AutoCAD, never a translation of ours, as
Spanish's and pt-BR's are. One French for every French-speaking reader — France, Belgium,
Switzerland, Canada, the Maghreb, West Africa — as AutoCAD has one (`fr-FR`).

## Sources

- **Language pack.** Autodesk ships AutoCAD 2027 in French (culture `fr-FR`, the only French one
  of the 14 in `CULTURES`): `Autodesk_AutoCAD_2027_French_Language_Pack.exe`, 245,841,120 bytes,
  2/3/2026, at `https://up1.autodesk.com/prd/2027/ACD/CFDAD754-9F18-3486-9722-8CCEE6EE11B4/`
  (the forum thread "2027 Product download links" refuses automated reads; ceethreedee.com's
  "Civil 3D 2027 Download all the extensions" lists the same links), signed by Autodesk, Inc.
- **Installed on the owner's AutoCAD on 9/11/2026**: the pack with `-q`, elevated, then
  `AutoCAD_2027.1_Update.exe` again (`pt-BR.md`'s, still the current update), so
  `fr-FR/acadres.dll` is 26.0.116 (2027.1), as `es-ES/` and `pt-BR/`, and `acad.exe` 26.0.118.
  The tables come from the install (`extract-strings.mjs --lang fr`: `all_fr.tsv`, 11,093 ids,
  Spanish's and pt-BR's; `acad_fr.pgp`).
- **Help.** `https://help.autodesk.com/cloudhelp/2027/FRA/AutoCAD-Core/files/GUID-<id>.htm`
  answers with the English GUIDs (`GUID-0546E8D5-…` is «ARETERACCORD (commande)»,
  `GUID-D54C266B-…` «EDITSOLIDE (commande)»). Search in English (the help MCP), read in `FRA`.
- **Console:** `runacc.sh … fr-FR` and `probe.sh --lang fr` (the banner's last line, «Utilitaires
  de menu AutoCAD chargés.», is in no table). **Desktop:** `acad.exe /language fr-FR`.

## Interface terms

From the installed pack by id against `en-US/` (`propose-interface.mjs --lang fr --like pt-BR`,
9/11/2026): `P <dll> <id>` a string table, `D <dll> <dialog>:<control>` a dialog's label, `N
<assembly> <key>` a .NET resource, `X <uid>` an element of `UserDataCache/fr-fr/Support/acad.CUIX`.
The engine's `interface`: 232 of 468 settled by one wording or as pt-BR's ids, 152 by the row's
place (a palette row takes `ax26res`'s word, a tool the ribbon's), the rest ours, below. The
editor's catalog: 94 of 267 by id, 77 by place, 96 ours.

| Area | English | French | Source | Verified |
| --- | --- | --- | --- | --- |
| Ribbon's Home tab | Home; Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard; Pin | Début; Dessin, Modification, Annotation, Calques, Bloc, Propriétés, Utilitaires, Presse-papiers; Épingler † | X ID_TabHome, ID_PanelDraw … RBN_00011049 and every button's and list member's uid (`ribbon.mjs --lang fr`, 2026-11-24); Pin † ours: AutoCAD's pin has no name, the word undoes acadres 49183 `Unpin` | no |
| Ribbon's other tabs | Insert, Annotate, 3D Tools, View; Retain Attribute Display, Display All Attributes, Hide All Attributes; More Colors...; Select Color...; 2D Wireframe, Hidden, Conceptual | Insertion, Annoter, Outils 3D, Vue; Conserver l'affichage des attributs, Afficher tous les attributs, Masquer tous les attributs; Plus de couleurs...; Sélectionner une couleur...; Filaire 2D, Masqué, Conceptuel | X ID_TabInsert, ID_TabAnnotate, ID_TAB_3D_TOOLS, ID_TabView, each panel's and button's uid (acad.CUIX by uid, 2026-11-24); AcWindows.resources.dll's BAML (`AcAttmode1/2/0`, `mMoreColorsLabel`); AcDimRes 318; tables 41794, 41445, 8027 | no |
| Ribbon's style lists | Manage Text Styles..., Manage Dimension Styles... | Gérer les styles de texte..., Gérer les styles de cote... | X AcWindows.resources.dll's BAML (the menu item before `Commands[^^C^^C_STYLE]` and `[^^C^^C_DIMSTYLE]`), 2026-11-26 | no |
| Command window | Type a command, Close, Recent Commands | Entrez une commande, Fermer, Commandes récentes | X AcWindows.resources.dll's BAML (features/commandline/commandlinecontrol.baml: TextBlock_14, Button_1's and Button_3's ToolTip), 2026-11-26 | no |
| Ribbon tooltips | Line's: Creates straight line segments; LINE; Press F1 for more help — and so each button's description (147), a control's own title (18) and the extended paragraph (120) | Crée des lignes droites; LIGNE; Appuyez sur F1 pour obtenir de l'aide | X acad.CUIX's MenuGroup.cui (each button's macro: HelpString, CLICommand), AcWindows.resources.dll's BAML (`TT_` controls), AcCommandToolTips.resources.dll's BAML (extended), AdWindows.resources.dll's BAML (`mHelpInfo`): scripts/research/ribbon-tips.mjs, 2026-11-26 | no |
| Ribbon's right-click menu | Show Tabs, Show Panels, Show Panel Titles, Close; The Ribbon does not have any tabs or panels currently loaded. | Afficher onglets, Afficher groupes de fonctions, Afficher les titres de groupes de fonctions, Fermer; Aucun groupe de fonctions ni onglet n'est actuellement chargé dans le ruban. | X AdWindows.resources.dll's BAML (`system:String_99` to `_101`, `_81`), AcWindows.resources.dll's RibbonMenuClose, 2026-11-26 | no |
| Quick Access Toolbar's Customize | Customize Quick Access Toolbar; New, Open, Save, Save As..., Undo, Redo, Match Properties, Properties (its list) | Personnaliser la barre d'outils d'accès rapide; Nouveau, Ouvrir, Enregistrer, Enregistrer sous..., Annuler, Rétablir, Copier les propriétés, Propriétés | X AdWindows.resources.dll's BAML (`system:String_102`), AcWindows.resources.dll's BAML (the `AcQAT…` items' Text), 2026-11-26 | no |
| Ribbon's Array Creation tab | Array Creation; Type, Columns, Items, Rows, Levels, Properties, Close; Rectangular, Polar, Path; Columns: Between: Increment: Total: (Fill:); Associative, Rotate Items, Direction, Method, Divide, Measure, Align Items, Close Array; Column Count: Specifies the number of columns. — and so each field's and toggle's tooltip (20) | Création de réseau; Type, Colonnes, Eléments, Rangées, Niveaux, Propriétés, Fermer; Rectangulaire, Polaire, Trajectoire; Colonnes: Entre: Incrément: Total: Entre: Remplissage:; Associatif, Faire pivoter les éléments, Direction, Méthode, Diviser, Mesurer, Aligner les éléments, Fermer le réseau; Nombre de colonnes: Indique le nombre de colonnes. | X RBN_01740514, RBN_01740500, RBN_01740507, their panels' and buttons' uids (`ribbon.mjs --source`); AcWindows.resources.dll's BAML (the fields' TextBlocks, the types' TextBoxes, the toggles' and methods' texts, `TT_AcRectArrayColumnCount` to `TT_AcArrayCreationClose`), 2026-11-26 | no |
| Ribbon's Array tab, the selection's | Array; Total: (Columns' and Rows'); Total Column Distance: Specifies the total distance between the first and last columns.; Total Row Distance: Specifies the total distance between the first and last rows. | Réseau; Total:; Distance totale des colonnes: Indique la distance totale entre la première et la dernière colonne.; Distance totale des lignes: Indique la distance totale entre la première et la dernière ligne. | X RBN_01740317, RBN_01740329, RBN_01740323 (the tab); AcWindows.resources.dll's BAML (the Totals' TextBlocks, the same word as Levels'; `TT_AcRectArrayColumnSpan`, `TT_AcArrayRowSpan`), 2026-11-27 | no |
| Ribbon's Hatch Editor tab | Hatch Editor; Close; Close Hatch Editor: Exits the Hatch Editor and closes the contextual tab | Editeur de hachures; Fermer; Fermer l'éditeur de hachures: Quitte l'éditeur de hachures et ferme l'onglet contextuel | X RBN_01738281 (the tab), MM_1932's Text with its break (`&#xD;`) and HelpString, 2026-11-27 | no |
| Ribbon's Hatch Creation tab | Hatch Creation; Boundaries, Pattern, Properties, Close; Pick Points, Select, Solid, Pattern, Angle, Close Hatch Creation; Hatch Pattern Scale: Expands or contracts a predefined or custom hatch pattern — and so each control's tooltip (8) | Création de hachures; Contours, Motif, Propriétés, Fermer; Choisir des points, Sélection, Solide, Motif, Angle, Fermer Création de hachures; Echelle du motif de hachures: Développe ou réduit un motif de hachures prédéfini ou personnalisé | X RBN_01738148, its panels' and buttons' uids (`ribbon.mjs --source`), Close Hatch Creation's break (`&#xD;`); AcWindows.resources.dll's `TT_AcHatchPickPointsButton` to `TT_AcHatchScaleSpinner` (Solid's, Pattern's and Scale's names their titles), MM_1928's HelpString, 2026-11-26 | no |
| Ribbon's Text Editor tab | Text Editor; Style, Paragraph, Close; Justification, Close Text Editor; Text Style; Text Height: Sets the character height in drawing units for new or selected text; Top Left TL to Bottom Right BR (Justification's list, 9); Multiline Text - Text Style Change: This change will affect all text objects using this style, not just the selection. Do you want to change the text style?; Yes, No | Editeur de texte; Style, Paragraphe, Fermer; Justification, Fermer l'éditeur de texte; Style de texte; Hauteur du texte: Définit la hauteur des caractères (en unités de dessin) du nouveau texte ou du texte sélectionné.; En haut à gauche HG, En haut au centre HC, En haut à droite HD, Au milieu à gauche MG, Au milieu au centre MC, Au milieu à droite MD, En bas à gauche BG, En bas au centre BC, En bas à droite BD; Texte multiligne – Modifier le style de texte: Cette modification aura une incidence sur tous les objets texte qui utilisent ce style et pas seulement sur la sélection. Voulez-vous modifier le style de texte?; Oui, Non | X ID_MText_Tab, ID_PanelIPE_Style, ID_PanelIPE_Paragraph, ID_PanelIPE_Close, AcIPEJustificationMenu, AcIPECloseButton, AcIPEFontStyleGallery (`ribbon.mjs --source`), Close Text Editor's break (`&#xD;`), Text Style's joined; AcWindows.resources.dll's `TT_AcIPEFontSizeCombo` (Text Height's name its title); P acmtedRes 1024–1032 (as is, the tab and the two letters); T AcTaskDialogs TaskDialog_7 (Yes, No the Unsaved Changes dialog's), 2026-11-26 | no |
| Viewport controls | Visual Style Controls (the style label's name); (Fast), after a style's name | Contrôles du style visuel; (Rapide) | P acadres 62833; P acadres 18992 (the viewport controls' label off 2D Wireframe, desktop solid-inquiry/d03, d11), 2026-11-26 | no |
| Ribbon's minimize button | Show Full Ribbon; Minimize to Tabs, Minimize to Panel Titles, Minimize to Panel Buttons, Cycle through All | Afficher le ruban complet; Réduire en onglets, Réduire en titres de groupe de fonctions, Réduire en boutons de groupe de fonctions, Tout parcourir | X AdWindows.resources.dll's BAML (`ID_MinimizeToTabs`, `ID_MinimizeToPanelTitles`, `ID_MinimizeToPanelButtons`, `ID_CycleThroughAll`, `system:String_83`), 2026-11-24 | no |
| Quick Access Toolbar's lists | Undo 1 command, Undo 3 commands; Redo 1 command, Redo 3 commands; Group of commands; - Mark - | Annuler la commande 1; Annuler les commandes 3; Rétablir la commande 1; Rétablir les commandes 3; Groupe de commandes; - Marque - | P acadres 4853–4856 (two forms, 1 and the rest, as AutoCAD's), 4860, 4861; desktop 2026-11-25 (es) | yes |
| Application menu | Drawing Utilities; Units; Drawing; Other Formats; Open Documents; each page's heading and descriptions | Utilitaires de dessin; Unités; Dessin; Autres formats; Documents ouverts; … | X AcWindows.resources.dll's BAML (`AcNew` to `AcDrawingUtilities_Units`: name and description; New ▸ Drawing's without the template and Save As' two without DWG, DWT and DWS: this program chooses none and writes neither), AdWindows.resources.dll's `system:String_95` | yes |
| Title bar's title | A new drawing's name (Drawing1.dwg) | Dessin1.dwg | P acadres 4125 (`Drawing.dwg`, numbered as the session numbers new drawings; desktop 2026-11-25, es) | yes |
| Title bar's Help ▾ | Help; Send Feedback | Aide; Envoyer vos commentaires | X ACAD_379 (`ID_Help`, the Help menu's first item), XLS_7254 (`ID_SendFeedback`) | yes |
| Object snaps | Endpoint, Midpoint, Center, Quadrant, Intersection, Apparent intersection, Nearest | Extrémité, Milieu, Centre, Quadrant, Intersection, Intersection projetée, Le plus proche | P acadres 70–79, 32997 | yes |
| Status bar | Object snap, Polar tracking, Object snap tracking, Selection cycling, Clean screen, Dynamic input | Accrochage aux objets, Repérage polaire, Repérage d'accrochage aux objets, Cycle de sélection, Nettoyer écran, Saisie dynamique | P dwgaidsRes 5, 2; P acadres 25573, 20051; X XLS_6102 | yes |
|  | MODEL, Model space, Grid, Grid Snap, Snap X spacing | OBJET, Espace objet, Grille, Accrochage à la grille, Espacement X de l'accrochage | P acadres 4122, 20008; D dwgaidsRes | yes |
|  | Snap mode, Snap settings, Polar snap, Snap X (our status bar's own) | Mode Résolution, Paramètres de résolution, Résolution polaire, Résolution X | ours, from SNAP's name RESOL and the toggles' «Mode ortho» | — |
| Ribbon | Home; Draw, Modify, Annotation, Block, Utilities | Début; Dessin, Modification, Annotation, Bloc, Utilitaires | X ID_TabHome, ID_PanelDraw, ID_PanelModify, ID_PanelBasicAnnotation, ID_PanelHome_Blocks, ID_PanelStandard_Clipboard | yes |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Elliptical arc, Rectangle, Polygon, Hatch, Spline | Ligne, Polyligne, Cercle, Arc, Ellipse, Arc elliptique, Rectangle, Polygone, Hachures, Spline | P ax26res 298…; X ID_RBN_0138 | yes |
|  | Center, Diameter · 2-Point · 3-Point · Start, Center, End · Center, Start, End | Centre, diamètre · 2 points · 3 points · Départ, centre, fin · Centre, départ, fin | X ID_RBN_0128, 0130, 0094, 0113, 0122 | yes |
|  | Diameter circle, 2-Point circle, Start, Center, End arc, Center ellipse (tool names) | Cercle par diamètre, Cercle par 2 points, Arc départ, centre, fin, Ellipse par centre | ours, worded from the ribbon's options | — |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale, Offset, Trim, Extend, Fillet, Chamfer | Déplacer, Copier, Etirer, Rotation, Miroir, Echelle, Décaler, Ajuster, Prolonger, Raccord, Chanfrein | X the ribbon's buttons (ID_RBN_CMDBTN_OFFSET…), P acadres | yes |
|  | Match properties; Rectangular, Polar, Path array; Break at point | Copier les propriétés; Réseau rectangulaire, polaire, le long d'une trajectoire; Couper au niveau du point | X ACAD_335, XLS_00021866, 00021843, 00021840, ACAD_2419 | yes |
| 3D | Box, Wedge, Cylinder, Sphere, Torus; Extrude, Revolve, Presspull, Slice, Section; Fillet Edge, Solid Editing | Boîte, Biseau, Cylindre, Sphère, Tore; Extrusion, Révolution, Appuyer/tirer, Section, Coupe; Arête de raccord, Edition de solides | P acadres 22278…, X XLS_6387, ID_RBN_0173, ACAD_1946 | yes |
| Annotate | Text, Multiline text; Linear, Aligned, Rotated, Continue, Adjust space | Texte, Texte multiligne; Linéaire, Alignée, Pivotée, Continuer, Ajuster l'espacement | X ACAD_284, ID_RBN_CMDBTN_DIMSPACE; P ax26res 1169; Pivotée from XLS_0033 «Cote pivotée» | yes |
| View | SW Isometric…, Custom View; ViewCube faces; Home; WCS; Zoom Extents | Isométrique orientée S-O…, Vue personnalisée; HAUT, BAS, AVANT…; Début; SCG; Zoom vers l'étendue | P AcVMToolsRes 4236, 631, 47021, 47009, 4214; acadres 40867 | yes |
| Properties | ByLayer, *VARIES*, No selection, Object type, Rotated Dimension | DuCalque, \*VARIE\*, Aucune sélection, Type d'objet, Cote pivotée | P acadres 4221, 9214; X XLS_0033 | yes |
|  | Contents, Measurement, Fit tolerance, Ext line ext (the palette's rows) | Index, Dimensions, Tolérance, Extrémité de la ligne d'attache | P ax26res 57, 154, 99, 217: the palette's own words, unlike its menus' (Contenu…); the desktop not seen | partial |
|  | Normal X, Major axis vector X, Text alignment X, First X, Definition points (our own rows) | Normale X, Vecteur X du grand axe, Alignement du texte X, Premier X, Points de définition | ours, worded from the palette's | — |
| Shortcut menu | Osnap Overrides, Point Filters, Dimension Style, Copy with Base Point | Remplacer accrobj, Filtres de coordonnées, Style de dimension, Copier avec point de base | X ACAD_2602, ACAD_1863, ACAD_2000, ACAD_1974 | yes |
| Layers | Layers, Locked, Unlocked; Invalid characters in layer name (the toolbar: Layer Properties Manager, below) | Calques, Verrouillé, Déverrouillé; Caractères incorrects dans le nom de calque | P acadres 9221; N AcLayer | yes |
|  | The layer dialogs (Not Deleted, Current Layer Off, Name Already Exists, Rename) | Calque - Non supprimé, Calque - Calque courant désactivé… | ours, in Autodesk's style: AcTaskDialogs is BAML, not read | no |
| Text Style dialog | Text Style; Current text style:; Styles:, All styles, Styles in use; Font, Font Name:; Size, Height; Set Current, New..., Delete, Apply, Cancel, Close; New Text Style, Style Name:, OK | Style de texte; Style de texte courant:; Styles:, Tous les styles, Styles en cours d'utilisation; Police, Nom de police:; Taille, Hauteur; Définir courant, Nouveau..., Effacer, Appliquer, Annuler, Fermer; Nouveau style de texte, Nom de style:, OK | D acadres 515 (title, 33884, 967, 2098, 920, 2097, 33886, 1258, 1257, 1259, 915, 917), 306 (2105, 1); P acadres 9038, 9039, 9033, 5835 (Close, what Cancel becomes after Apply) | yes |
| Dimension styles | Dimension Style Manager; Current dimension style:; Styles:, List:, All styles, Styles in use; Set Current, New..., Modify..., Close; Set current, Rename, Delete (the manager, its list's menu) | Gestionnaire des styles de cote; Style de cote courant:; Styles:, Liste:, Tous les styles, Styles en cours d'utilisation; Définir courant, Nouveau..., Modifier..., Fermer; Définir courant, Renommer, Supprimer | D AcDimRes 701 (title, 3018, 3010, 3033, 3027, 3028, 1); P AcDimRes 5601, 5610, 5611; the Styles list's shortcut menu, AcDimRes MENU 706 (0xA5A4, 0xA5A1, 0xA5A2) | yes |
|  | Create New Dimension Style; New Style Name:, Start With:, Continue, Cancel; New Dimension Style:, Modify Dimension Style:, OK; Lines, Symbols and Arrows, Text, Fit, Primary Units (Create New, New and Modify, their tabs) | Nouveau style de cote; Nouveau style:, Commencer par:, Continuer, Annuler; Nouveau style de cote:, Modifier le style de cote:, OK; Lignes, Symboles et flèches, Texte, Ajuster, Unités principales | D AcDimRes 702 (title, 3003, 3005, 3045, 2), 304:1; P AcDimRes 5609, 5608, 6000–6003, 6013 | yes |
|  | Dimension lines, Baseline spacing:, Extension lines, Extend beyond dim lines:, Offset from origin:; Arrowheads, Arrow size:, Center marks, None, Mark; Text appearance, Text height:, Text placement, Offset from dim line:; Scale for dimension features, Use overall scale of:, Fine tuning, Draw dim line between ext lines; Linear dimensions, Precision, Decimal separator:, Zero suppression, Trailing, Angular dimensions, Precision: (the tabs' groups and labels) | Lignes de cote, Espacement des lignes de base:, Lignes d'attache, Etendre au-delà des lignes de cote:, Décalage de l'origine:; Pointes de flèche, Taille de la flèche:, Marques de centre, Aucune, Marque; Apparence du texte, Hauteur du texte:, Position du texte, Décalage de la ligne de cote:; Echelle des objets de cote, Utiliser l'échelle générale de:, Ajustement, Tracer ligne de cote entre lignes d'attache; Cotes linéaires, Précision, Séparateur décimal:, Suppression des zéros, De fin, Cotes angulaires, Précision: | D AcDimRes 302 (2563, 2567, 2569, 2574, 2575), 301 (2570, 2579, 2571, 2702, 2703), 303 (2619, 2622, 2628, 2626), 305 (2590, 2682, 2591, 2687), 307 (2592, 2713, 2596, 2602, 2653, 2603, 2606) | yes |
|  | ',' (Comma), '.' (Period), ' ' (Space) (the Decimal separator list) | ',' (Virgule), '.' (Point), ' ' (Espace) | P acdb26res 6151, 6150, 6152 | yes |
| Palettes' frame | Layer Properties Manager (its title bar); Close, Properties (the title bar's buttons); Move, Size, Close, Allow Docking (its properties menu); the three Ctrl hints while it is dragged | Gestionnaire des propriétés des calques; Fermer, Propriétés; Déplacer, Taille, Fermer, Autoriser ancrage; Appuyez sur la touche Ctrl pour empêcher l'ancrage. Appuyez sur la touche Ctrl pour autoriser l'ancrage. Relâchez la touche Ctrl pour empêcher l'ancrage. | X WorkspaceRoot XLS_00014402 (acad.CUIX); adui26res.dll 61536, 15, MENU 134 (PaletteOptionsMenu: 32775, 32776, 32774, 32778), 17, 19, 20 | no |
| Palettes' anchoring | Anchor Left, Anchor Right, Auto-hide (the properties menu); Auto-hide (the title bar's button) | Ancrage à gauche, Ancrage à droite, Masquer automatiquement; Masquer automatiquement | adui26res.dll MENU 134 (PaletteOptionsMenu: 32793, 32791, 32777; the trailing < and > drawn apart, a physical side's sign), 14 | no |
| Layer Properties Manager | New Layer (Alt+N), Delete Layer (Alt+D), Set Current (Alt+C) (its toolbar); Current layer: {0}; {0}: {2} layers displayed of {1} total layers, {0}: {2} of {1} total (the status line, the shorter where the longer does not fit); All (the filter it names) | Nouveau calque (Alt+N), Supprimer calque (Alt+S), Définir courant (Alt+C); Calque courant: {0}; {0}: {2} calque(s) affiché(s) sur un total de {1} calque(s), {0}: {2} de {1} au total; Tous | AcLayer.resources.dll's tbbtnNewLayer_, tbbtnDeleteLayer_, tbbtnCurrentLayer_ (`.ToolTipText`, the Alt key this language's), CurrentLayerStatusText, OverallStatusText, OverallStatusText_Shortening; acdb26res.dll 9050 | no |
| Blocks palette | Current Drawing (its tab); Current Drawing Blocks; Filter... (the filter's hint); Extra Large Icon, Large Icon, Medium Icon, Small Icon, List (the view); Options; Insertion Point, Scale, Uniform Scale, Rotation, Angle | Dessin courant; Blocs du dessin actif; Filtre; Très grande icône, Grande icône, Icône moyenne, Petite icône, Liste; Options; Point d'insertion, Echelle, Echelle uniforme, Rotation, Angle | AcWindows.resources.dll's BP_Tab_CurrentDrawing, BP_CurrentDrawingTitle; its BAMLs blockstream/palettetabshareddictionary (the hint, TextBlock_39), viewmodeswitcher, insertionoptionsusercontrol (X:, Y:, Z: as English's) | no |
| Properties palette | Style (a text's row, in its Text category) | Style | P ax26res 39 | no |
| Descriptions | The tools' descriptions | «Rétablit la dernière action annulée»… | ours, in the style of acadres 16161 «Annule la dernière action» | — |

The Loft Settings dialog (LOFT's Settings, 13/12/2026), «Paramètres de lissage»: every label acadres
33662's, the `&` of its access key dropped; Normal to's list acadres 33771–33774; its two messages
9018 and 9020.

## Register

- **Landing:** «vous», short sentences, the imperative («Tapez L. Appuyez sur Entrée.
  Dessinez.»), Autodesk's «Entrée» for the key.
- **Editor:** Autodesk's register, its labels as French AutoCAD words them.
- **Typography:** a no-break space (U+00A0) before `: ; ! ?` and inside « », in the site's and the
  editor's own words; never the narrow one (U+202F), which the share card's Inter and Geist Mono
  lack (Script and font). Autodesk's help writes a plain space («Remarque : »); its prompts none
  (`Commande:`), and what is copied from AutoCAD keeps its own.

## Search texts

Google's suggestions in French (`hl=fr`, `gl=fr`, and `dz`, `ma`, `be`, `ca`: the same lists), the
visibility audit's (5/11) and session 08's (9/11); Bing's keyword research (three months,
worldwide, 9/11); Google Trends (France, 12 months, 9/11). The data is in
`~/seo-data/raw-2026-11-09/fr-keywords/`, outside the repository.

- **The generic term is CAO, not DAO or CAD.** Trends: «logiciel cao» 40 against «cao en ligne»
  2, «logiciel dao» 2, «dao en ligne» 0, «dessin technique en ligne» 0; «autocad gratuit» 60,
  «autocad en ligne» 5, «logiciel cao gratuit» 4, «cao en ligne» 1. Bing: «autocad gratuit» 3.2K
  (download intent, Autodesk's), «autocad en ligne» 707 (France 276), «autocad gratuit en ligne»
  218, «autocad en ligne gratuit» 112, «logiciel cao gratuit» 42; the rest below its threshold.
  Suggested: «cao en ligne gratuit», «logiciel cao en ligne gratuit», «cao 2d en ligne gratuit»,
  «dessin cao en ligne gratuit», «logiciel dao gratuit en ligne», «alternative autocad gratuit en
  ligne». Who ranks: MiniCAD («Dessin technique 2D & CAO en ligne, gratuit et sans installation»)
  for «cao en ligne gratuit», CADCraft («DAO en ligne gratuit, sans installation») for «logiciel
  dao gratuit en ligne», KulmanLab #7 (the audit), Onshape and Autodesk. The Maghreb searches the
  same French words (Algeria «autocad gratuit» 8, «cao en ligne» 2).
- **The home:** the main query is «CAO en ligne gratuite» (la CAO: the title agrees, and Google
  matches «gratuit»), then «logiciel de CAO gratuit», «sans installation», «sans inscription»
  and «les commandes AutoCAD en français». «AutoCAD en ligne gratuit» is never written, as it
  would read as AutoCAD itself.
- **The command list:** «commandes autocad francais anglais», «commandes autocad en francais»,
  «liste commande autocad anglais français (pdf)», «raccourcis clavier autocad (français)»:
  **raccourcis** is the word people use for aliases. Autodesk's shortcut guide is #1, CAD Forum's
  EN-FR dictionary the bilingual result.
- **A command:** «commande decaler autocad», «commande ajuster autocad anglais»: the French name
  and the English one, both in the title.
- **Practice:** «exercices autocad (pdf)», «exercices autocad 2d», «exercice autocad débutant»,
  «exercice autocad plan maison».
- **DXF:** «fichier dxf» is large in Trends (25 against «autocad en ligne» 6); «ouvrir fichier dxf
  en ligne», «visionneuse dxf en ligne», «lire fichier dxf en ligne», «ouvrir dxf en ligne
  gratuit». Who ranks: elysiatools, innerscene, dxfviewer.app. To edit one (autocomplete in France,
  Belgium and Morocco, 12/11/2026): «éditeur dxf en ligne», «éditeur dxf gratuit», «modifier
  (fichier) dxf en ligne», «créer un fichier dxf en ligne»; Aspose's «Éditeur en ligne gratuit
  pour les fichiers DXF» is first. The edit page's search title: «Éditeur DXF en ligne gratuit :
  modifier un DXF».
- **The guides:** «dessiner plan maison en ligne gratuit», «plan de maison 2d»; «autocad
  coordonnées relatives / polaires / absolues»; «autocad 3d en 2d».

## Command language

### `acad.pgp`

`research/strings/acad_fr.pgp` (560 lines, UTF-8 with BOM, CRLF, tabs, as pt-BR's). Letters that
run another command than in English, among the ones an English hand types without thinking:

| Alias | English    | French                                                |
| ----- | ---------- | ----------------------------------------------------- |
| `E`   | ERASE      | ETIRER (STRETCH); EFFACER is `EF`, and `DELETE` stays |
| `S`   | STRETCH    | STYLE                                                 |
| `CO`  | COPY       | COLLAGSPEC (PASTESPEC); COPIER is `CP`                |
| `RO`  | ROTATE     | RENOMMER (RENAME); ROTATION is `RI`                   |
| `SC`  | SCALE      | GESTSCU (UCSMAN); ECHELLE is `EH`                     |
| `EX`  | EXTEND     | EXPORTER (EXPORT); PROLONGER is `PR`                  |
| `PR`  | PROPERTIES | PROLONGER (EXTEND); PROPRIETES is `PROP`, `PROPS`     |
| `PL`  | PLINE      | CALQUE (LAYER); POLYLIGNE is `PO`                     |
| `RE`  | REGEN      | RESEAU (ARRAY); REGEN is `RG`                         |
| `T`   | MTEXT      | TEXTE (TEXT); TEXTMULT is `TT`, `TX`                  |
| `LI`  | LIST       | COTLIN (DIMLINEAR); LISTE is `LS`, `LST`              |
| `MO`  | PROPERTIES | MODIFTEXTE (TEXTEDIT)                                 |
| `ST`  | STYLE      | STYLETABLEAU (TABLESTYLE); STYLE is `S`               |
| `AP`  | APPLOAD    | APERCU (PREVIEW)                                      |
| `DO`  | DONUT      | DROITE (XLINE)                                        |
| `PA`  | PASTESPEC  | PARAMDESS (DSETTINGS)                                 |

And none at all for `O`, `M`, `TR`, `F`, `CHA`, `POL`, `X`, `LA`, `BR`, `CH`, `D`, `DT`, `MT`,
`LT`, `LW`, `PU`, `MA`, `AR`, `AA`, `EXT`, `SL`, `V`: in French AutoCAD they are unknown commands,
as they will be here. DECALER is `DC`, DEPLACER `DP`, AJUSTER `AJ`, RACCORD `RD`, CHANFREIN `CF`,
DECOMPOSER `DE`, COUPURE `CU`, HACHURES `H`. Two names to keep apart: SLICE is SECTION (`SE`), and
SECTION is COUPE (`COU`). `LAYER` is an alias of CALQUE, as `DELETE` of EFFACER.

### The keywords' format

- **«ou»** before the list, deduced by `orWords` from the tables (` (ou)$`), with no list per
  language.
- **`initget`** like Spanish's and pt-BR's: the capital inside a word marks the letter (`Arc
  Clore Demi-larg LOngueur LIgne annUler LArgeur _Arc Close Halfwidth Length LIne Undo Width`,
  21298); the console lists `[annUler]` at LINE's next point.
- **No space before a prompt's colon**, as English: `Commande:` (22843), `Spécifiez le premier
  point:`, `… [Par/Effacer/Calque] <Par>: ` (22470).
- **Two words for one English keyword** at different prompts, as Spanish and pt-BR have: OFFSET's
  Through is `Par` at its main prompt (22470) and `Via` at 21215; SNAP declares `ACtif INactif
  Résol … Aspect` (25920). The console decides which a command uses.
- U is `H` in 21134 and `U` in 45049 and 52855: the console settles it.
- `propose-commands.mjs --lang fr` (9/11/2026): 1,383 proposed, 217 `several`, 138 `partial`, 39
  `plural`, 8 `select`, 476 `no-source`; `names` 126. The catalog has 2,392 command keys, against
  991 proposals when pt-BR was written.

### How `commands` was written (9/11/2026)

`cad/locales/fr.json`, every key, in this order of authority:

- **The console.** The 439 probes `console-pair.mjs --lang fr --select` picked, run in fr-FR by
  `probe.sh --lang fr --lang-only` (420 transcripts: 19 probes are English-only), paired with their
  en-US transcripts: 503 keys match the tables' proposal, 328 differ (the console wins), 140 are
  worded more than one way, 57 unpaired, 284 unseen. **What `console-pair.mjs` prints is the
  console's line, values filled in and a plural as `{#}`**: a message with arguments was rebuilt
  as ICU by hand from it, English's arguments kept, the tables' proposal where it had them.
- **Names.** `(getcname "_LINE")` for every command of the catalog (123 of 148); the FRA help's
  titles for those the console does not load (`TEXTMULT`, `PURGER`, `PROPRIETES`, `UNITES`, `VUE`,
  `CORRESPROP`, `DEPUIS`, `PALETTEBLOCS`, `FERMERCALQUE`, `FERMERPROPRIETES`, `RESEAURECT`,
  `RESEAUPOLAIRE`, `TRAJECTOIRERESEAU`, `COUPUREAUPOINT`, `EATTEDIT`). RECTANG is `RECTANGLE` in
  2027, `RECTANG` an alias: `acad.pgp`'s «Commands changed in 2025 release», and `(getcname
  "_RECTANG")` answers `RECTANGLE` once loaded (as `DECOMPOSER`, `POLYLIGNE`). Our own commands take
  the base name and the initials of the ribbon's words, as Spanish and pt-BR: `CERCLED`,
  `CERCLE2P`, `CERCLE3P`, `ARCDCF` (Départ, centre, fin), `ARCCDF`, `ELLIPSEC`, `ELLIPSEARC`.
  Aliases from `acad.pgp`; one that is another command's name is dropped (the name wins).
- **Probes of our own** (`scripts/research/probes/names/`, `.fr.txt`): -ACCROBJ's words and listing
  (p07, p09, p10: `EXT` and `EXTR` are Endpoint, `EXTE` Extension, `PRO` Nearest, `PROJ`
  Apparent, `AUC` None, `M` and `C` alone refused with `Point incorrect.`), DEPUIS (p03: `Point de
  base:`, `<Décalage>:`), a typed snap's echo (p31: `de` after EXT, `à` after PER and TAN), and
  -DIMSTYLE's status and -STYLE's listing (p06, p32). MASSPROP's report from solid/m09 and
  solid-inquiry/p112; the hatch patterns' descriptions from the pack's `acadiso.pat`.
- **The tables**, `propose-commands.mjs`, where no probe shows a key.

### Per command

What English words alike and French words per command or per state has a prompt id, a prompt's
label or an answer form of its own (`cad-catalogs.md`; 9/11/2026, after going live), each held
with the console's lines by `frenchPrompts.test.ts`, `promptForms.test.ts` or `list.test.ts`:

- **Prompts**: COTALI's `alignedSecondExtensionOrigin` («Indiquez un second point d'origine de
  la ligne d'attache», COTLIN's «le second point», dimensions/p143), POLYGONE's
  `polygonFirstEndpointOfEdge` and `polygonSecondEndpointOfEdge` («… du côté», «deuxième»;
  PYRAMIDE's «de l'arête», «seconde», polygon/p122, primitives/p321), SPLINE's third CV point
  (`enterThirdCvPointOr`, below) and PEDIT Multiple's option (`peditMultipleOption`). SCU Move's
  origin had its id already: «Spécifiez une nouvelle origine ou [profondeurZ]» (ucs/p210).
  RESEAURECT's COLumns and Rows ask their spacing «entre colonnes» and «entre rangées», Spacing
  «entre les colonnes» and «entre les lignes» (arrays/p419, p256, p432).
- **Labels** (`promptKeywordLabels`): SPLINE's `Tangence fin` at the third Fit point, `fin
  Tangente` from the fourth (corners/p319); EDITSPLINE's `Par Défaut` at the end tangent, `Par
  défaut` at the start's; PEDIT Multiple's `Typeligne gén`, a single polyline's `TYpeligne gén`
  (pedit/p12, p07). ARRAYEDIT's `Angle intermédiaire` is ARRAYEDIT's, not built here: ARRAYPOLAR
  and ARRAY list `ANgle entre`.
- **An answer against the colon** (`answerForms`): French ends without English's space the arrays'
  counts (columns, rows, levels) and spacings (COLumns', Rows', Levels', the rows' elevation), the
  array type, ARRAYPATH's method and alignment, COTANG's first prompt and SPLINE's third CV point
  (`[annUler]:`), so the history writes `<4>:5` there (arrays/p100, p256, p257, p304, p334,
  p419; dimensions/p349; inquiry/p429).
- **-VUE's named views**, as French prints them (view/p317, p370, p374): `Impossible de trouver
  le vue "FOO".` (26294 given «vue»), `VUESCU = 1  SCU sera enregistré avec la vue` and `o` for
  model space in the `?` listing (26535).
- **LIST's polyline lines**: a fitted polyline (PEDIT's Fit or Spline, a POLYLINE) and its VERTEX
  entries are written a column short of an LWPOLYLINE's, in words of their own (`Largeur de
  départ`, the header's `Largeur de fin` and a VERTEX's `largeur de fin`, `courbure`, `angle de
  départ`, `angle final`), and an LWPOLYLINE's radius a column past a circle's: seven keys of
  their own (`listPolylineStartingWidth`, `listPolylineEndingWidth`, `listVertexEndingWidth`,
  `listVertexBulge`, `listVertexStartAngle`, `listVertexEndAngle`, `listLwRadius`). LIST
  reproduces inquiry/p430 and p438 line for line, handles aside.

### The desktop

The drafting toggles are composed by AutoCAD and in no table, so the French desktop settled them
(names/d01, 9/11/2026, `/language fr-FR`): `<Accrochage actif>` (F9; not `Résolution`), `<Accrobj
actif>`, `<Ortho actif>`, `<Polaire actif>`, `<Repérage d'accrochage aux objets actif>` and
`<Grille actif>`, the grid's in the masculine as pt-BR's `Grade`, each with `inactif`; only
Selection Cycling's says `<Cycle de sélection activé>` and `désactivé` (16646). The F6 echo,
` <SCU dynamique activé>` / ` <SCU dynamique désactivé>`, is composed from table 33750's
`SCU dynamique` and the other aids' echoes; **unverified** (the desktop pass, ucs/d11, was in
English; no table holds it). Table 33112's
`Accrobj activé` is not the line F3 writes. Held by `frenchPrompts.test.ts`.

Polar along Z writes `Polaire: 27.6186 < +Z` and `Polaire: 25.8968 < -Z` (names/d02, LIGNE from
0,0,0 in isoSO), `feedback.polarZ`'s words and form. MESURERGEOM, which is not built (d03): Rapide
shows bare values (`100`, `60`), a click in an area `Aire = 6000.0000, Périmètre = 320.0000`,
AREA's own message, and Distance `Distance = 116.6190` beside bare values and `31°`. None shows
the words of the unused `feedback.measure*` readout (`Dist`, `Aire`, `Périm`), ours, as in pt-BR.

### Deviations

- **EDITSPLINE's Weight is `EPaisseur`**, as the prompt lists it and table 22405 declares it: the
  console's `initget` declares `Elever` and `Epaisseur`, one abbreviation for two keywords, which
  `locales.test.ts` refuses (pt-BR's SNAP `ASpecto` was the same case).
- **-ACCROBJ's Endpoint is `EXTrémité` and Extension `EXTEnsion`**: the console reads `EXT` and
  `EXTR` as Endpoint and `EXTE` as Extension, its `initget` declaring `Extrémité` (E) before
  `EXTension`; the three capitals keep each word's letters apart at a point prompt.

### Unverified

What no probe showed, worded from the tables or in Autodesk's style: the dynamic input's field
labels (`Centre`, `Premier point`…: AutoCAD shows none), the unused `feedback.measure*` readout
(`Dist`, `Aire`, `Périm`: no French view shows it, "The desktop"), our own messages (files,
clipboard, FROM's, `messages.erased`), the keys `research/console/fr.md` lists `unseen` or
`unpaired` that the tables worded.
- **POINT, PTYPE, DIVIDE, MEASURE and Node:** the names by `getcname` in the 2027 console
  (`POINT`, `DIVISER`, `MESURER`; PTYPE `TYPEPT` from its dialog's string table and the `acad.pgp`),
  the aliases from the `acad.pgp` (`PT`, `DIV`, `ME`); the prompts and messages the console's
  (point/p01–p12, divide/p01–p15) and tables 20430–20443 and 32824, `L'objet ne peut pas être
  mesuré.` the console's (p15); the Point Style dialog `acddptyperes.dll`'s dialog 101 (`Style des
  points`), the ribbon's `Plusieurs points`, `Diviser`, `Mesurer` acad.cuix's (fr-fr); Node's
  -OSNAP word `NODal` and its name `Noeud` tables 27408 and 73, its short name `Nod` 33203. The
  Points drop-down (`Points`) and the dialog's accessible name of its images are ours †.
- **SOLID:** the name by the console (`SOLIDE`, solid2d/p09) and the alias from the `acad.pgp`
  (`SO`); the prompts tables 20607–20610's, the console's: `Spécifiez un premier point` (not
  LINE's `le premier point`), `Spécifiez le second point`, `Spécifiez un troisième point`,
  `Spécifiez un quatrième point ou <Quitter>`, `Point 2D incorrect.`; the object `Solide`, the
  Properties palette's (desktop solid2d/d03), the tool `Solide 2D`, acad.cuix's ID_Solid; LIST's
  lines the console's (`SOLIDE`, `de point`, `et point`, `à point`, p21).
- **LEADER:** the name by the help page that shares the English GUID and the console (`LREPERE`,
  leader/p17; no alias: the `acad.pgp`'s `LE` is QLEADER's `LREPERERAP`, and `LEAD` is unknown
  there); the prompts AcDimRes 5507–5529's, the console's (leader/p17 and the others run in it); the palette's labels `ax26res.dll`'s by id (297, 115, 1069, 191–192, 174, 186, 169): `Indiquez le point de départ de la ligne de repère`, `Indiquez le
  point suivant ou [Annotation/Format/annUler] <Annotation>`, `Entrez une option de format pour la
  ligne de repère [SPline/Droite/Flèche/Aucun(e)] <Quitter>`, `Entrez une option d'annotation
  [Copier/Aucun(e)/textMult] <textMult>`; the object `Ligne de repère`, Arrow `Fermé plein`, `Position
  verticale du texte` `Au-dessus` / `Centré`; LIST's lines the console's (`Direction horizontale`,
  `Sommet`, `Attache de ligne de repère: Inactif`, `Type de chemin: Droit`, p20).

## Script and font

`latin`. Inter and Geist Mono have every French letter the copy needs (é è ê ë à â î ï ô û ù ü ÿ ç
œ æ and their capitals, « » ’ – — …, U+00A0), also in the share card's subsets
(`assets/fonts/inter-latin-600-normal.woff`, `geist-mono-latin-400-normal.woff`, read with
opentype.js): nothing to add, no budget spent. Missing there: U+202F and Ÿ (Register).

## Plurals

CLDR `fr`: `one`, `many`, `other`, and **`one` takes 0 and 1.5** (`i = 0,1`), as pt-BR's — here it
is the grammar: French writes «0 objet» and «1,5 mètre» in the singular, so a count of 0 needs no
`=0` but where English has one. `many` is for compact millions (`1 million d'objets`), which no
message prints. `Intl.NumberFormat("fr")` groups thousands with U+202F (`1 234`): no count the site
formats reaches 1,000 today.

## Length

On the same table ids, French runs a little longer than Spanish and pt-BR: labels of up to 20
characters +30% in total (median +20%, 90th percentile +80%; Spanish +30%, +20%, +80%; pt-BR +27%,
+20%, +75%), prompts +29% (Spanish +22%, pt-BR +25%).

## Input

French is typed on AZERTY (France, Belgium, the Maghreb), Swiss French on QWERTZ and Canadian
French on its own QWERTY: all latin. AZERTY's digits need Shift, so Ctrl+1, Ctrl+9 and Ctrl+0
arrive as Ctrl+&, Ctrl+ç and Ctrl+à: `shortcutKey` (`cad/adapters/CadEngine.ts`) reads a Ctrl
combination whose key is no latin letter or digit by its physical key, as for Arabic, so they
work. Letters arrive as typed. Command names and aliases are ASCII, and the letters a keyword
types hold `É` at most (`GÉnéral`, `MASQUÉ3D`), a key of its own on AZERTY.

Checked in Chrome before going live (9/11/2026, skill `browser-verify`): Ctrl+& opens Properties,
Ctrl+ç hides and shows the command line, and Ctrl+Z (the key labelled Z, at W's place) undoes.
The dead keys `^` and `¨` the Windows way (a `keydown` of `Dead`, then the composed letter) reach
the command line from the drawing, its field and the dynamic input: `ê`, `ï`, `ô`, `û`, `ë` arrive
whole, `é`, `ç` and `à` straight from their keys, and TEXTE keeps «Être à côté de Noël». The
Linux and macOS way, a composition, composes in the command line's field and the dynamic input
(TEXTE keeps «Île â ïna»); on the drawing, where the canvas has the focus and no field, the
emulated composition has nothing to compose into and drops the letter, in pt-BR alike: what a real
Linux or macOS browser sends there is unverified, and no French name, alias or keyword needs it.
No IME handling was added.

## Review

`fr` went `live` **without a native speaker's review**, by the owner's decision: none is available
(9/11/2026). The same day a model, not a native reader, read again what Autodesk did not write,
against the English, Autodesk's tables and the French menus (three agents, their changes held by
`docs:check` and the catalogs' tests, and read again before the commit): 10 strings of the site,
3 of the editor, five "Use" pages, four exercises and 41 command pages changed. Mostly calques of
the English («DECALER à 10», «Entrée prend l'angle», «qu'Annuler reprend»), a missing verb or
subject («DXF : l'ouvre»), «au format propre et versionné», which read "clean", and Autodesk's
words where ours were coined: `Entrer`, `Depuis` and `Contrôles de la vue` in the editor, «Zoom
original», «Nodal», «Résolution polaire» and «Isométrique orientée S-O» in the pages; RESOL's page
still quoted F9's line as `<Résolution activée>`. The command language and most of the interface
are Autodesk's, so a native reader, if one is ever found, starts with what Autodesk did not
write, in this order:

1. **The landing's copy** (`messages/fr.json`), written from the search texts, not translated: the
   title and description, «Votre planche à dessin est à une touche», the FAQ.
2. **The 97 command pages' notes and the 12 exercises** (`content/commands/*.fr.md`,
   `content/exercises/*.fr.md`) and the six "Use" pages written by hand
   (`content/docs/*.fr.mdx`), written by four agents from one brief on 9/11/2026, each held by
   `docs:check` to its English's options, questions and elements: their register, and the words
   they coined with no Autodesk source — «info-bulle», «poignée en flèche», «poignée active»,
   «barre supérieure», «zone de saisie dynamique», «palette Calques», «palette Styles», «table
   des textes», «Paramètres des propriétés» (MATCHPROP's dialog), «Paramètres d'épaisseur de
   ligne», the palette rows «Echelle du type de ligne», «Unité du bloc», «Facteur d'unité», «Lien
   hypertexte», «masque d'arrière-plan», «cadre de texte», «maintien» (an object's handle); LAYDEL
   is left in English. A decimal in prose takes a comma («0,6 degré»), a typed one its point.
3. **Our own words**, marked — in "Interface terms": the tool names worded from the ribbon, the
   palette's own rows, the descriptions, the layer dialogs, the status bar's resolution words.
4. **What no source settled**: the palette rows whose own word differs from the menus' («Index»
   for Contents), the dynamic input's labels, the `several` of "Command language".
5. **What the model's reread doubted and left**: the landing's «infobulle» against Autodesk's
   «info-bulle»; «construire avec» for "build with" (`Docs`); «pour débutants et plus» (the
   exercises' description); «coupes et sections» (French AutoCAD's SLICE is SECTION, and its
   SECTION is COUPE); «cercle d'axe» in the hero figure's description; a transitive «cliquer»
   («cliquez le point»); the notes' «Essayez-le» beside the page's «Essayez-la».
