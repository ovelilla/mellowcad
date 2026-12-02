# Vietnamese (`vi`) — plan

The fourteenth language after English and the first one Autodesk does not ship since Arabic: `vi`
from nothing to `live` at `/vi`, through skill `add-language`, as a session of the visibility plan
(`docs/next-seo.md`, L8). The owner widened L8's criterion on 2/12/2026 («the language you
consider best»): the visibility audit ranks Vietnamese third of every candidate, behind Persian
(whose access from Iran and sanctions are still unsettled) and French (live); it is the first of
the `global` ones it can take now. Arabic is the case it follows (docs/i18n/ar.md): no AutoCAD
in the language, the interface ours. Once docs/i18n/vi.md exists it holds the language's words,
sources and review, and this plan shrinks to a summary.

## The type: `global`, as Arabic

- **Autodesk ships no AutoCAD in Vietnamese**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `vi-VN`, and its help has no Vietnamese folder
  (`~/seo-data/audit-2026-11-05/languages-autodesk-help-2027.csv`). Whoever drafts in Vietnam works
  in English AutoCAD: the courses and blogs name every command by its English name and alias
  («lệnh OFFSET (O) trong CAD», «lệnh tắt cad»), and its searches do too (below).
- So the command language is the global one: the engine's Vietnamese catalog holds only
  `interface`, as Arabic's, and `/vi/draw` types and prints what `/draw` does. No phase 4, no console, nothing to
  install on the owner's AutoCAD.
- **No Autodesk source for the interface's words.** Each term is chosen as Arabic's were and
  marked so: **(C)** the word Vietnamese AutoCAD courses and books use (`truy bắt điểm` for object
  snap, `bo góc` for fillet, `vát mép` for chamfer, `độ dày nét` for lineweight, `tọa độ tương
  đối` for relative coordinates); **(M)** the standard technical term, Vietnamese Windows' and
  Office's word for a generic one (`Hoàn tác`, `Làm lại`, `Thuộc tính`); **(L)** worded from the
  English for want of any precedent; **†** where the courses leave the English word itself
  (`layer`, `block`, `hatch`, `dim`, the ribbon's `Home`, `Draw`, `Modify`): a native review settles
  whether the label keeps it. The default is the Vietnamese word with the English one beside it
  where the courses teach both (`Lớp (Layer)` only where a label has room; never in a prompt).

## The research, item by item

1. **AutoCAD and its pack**: none, above. No help either: the command pages name each command by
   its global name, and Vietnamese's word for what it does.
2. **`acad.pgp`**: English's, unchanged: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`.
4. **Fonts**: Inter and Geist Mono draw Vietnamese, in Google's `vietnamese` subset (U+0102–0103,
   U+0110–0111, U+0128–0129, U+0168–0169, U+01A0–01A1, U+01AF–01B0, the combining marks, U+1EA0–1EF9,
   ₫). But ă, đ, ĩ and ũ lie in Latin Extended-A too, whose `latin-ext` face is declared after
   `vietnamese` and so is checked first: a Vietnamese page would fetch Inter's 85,068-byte Latin
   Extended file for four letters, the trap Polish's letters face avoids. So **a script of its
   own, `vietnamese`**: a face of Vietnamese's letters alone before Inter and Geist Mono, as
   `lettersFontStack` does for Polish, from Fontsource's `vietnamese` files of the same versions
   (`@fontsource-variable/inter@5.2.8` `inter-vietnamese-wght-normal.woff2`, 10,252 bytes;
   `@fontsource-variable/geist-mono@5.3.0` `geist-mono-vietnamese-wght-normal.woff2`, 7,696 bytes),
   cut further with `subset-font` if the precomposed letters alone come out smaller. Never folded
   into Polish's, Czech's and Hungarian's letters face: each page would then fetch the other's
   letters. The card: the same letters at Inter 600 and Geist Mono 400, as WOFF.
5. **Plurals**: `Intl.PluralRules("vi")` has only `other` (ordinals `one` and `other`; the site
   prints none). No count English prints bare needs a plural.
6. **Length**: Vietnamese is written in syllables separated by spaces, and runs some 20–40 %
   longer than English («Object snap tracking» → «Theo dõi truy bắt điểm»): the ribbon's panels
   and tooltips at 1280, the status bar, the palettes' labels and the landing at 360 px are
   measured in the browser. A browser breaks between syllables, which Vietnamese accepts. The
   stacked diacritics (ế, ẫ, Ỗ, ặ) need line height above and below: every place with
   `leading-none`, a fixed height or `overflow: hidden` (the ribbon's labels, the chips, the
   status bar) is looked at, upper case included.
7. **Input**: Vietnamese is typed with Telex or VNI through Unikey or EVKey on Windows (they send
   backspaces and Unicode letters, no composition), the system's input on macOS (composition, which
   `isImeKey` already ignores), and the input built into Cốc Cốc, a Vietnamese browser. Telex rewrites a
   command as it is typed (an `F`, `S`, `R`, `X` or `J` after a vowel is a tone mark): in AutoCAD too, and the
   courses tell their readers to switch Unikey to English before typing a command (searched:
   «gõ tiếng việt trong cad không được»). So `/vi/draw` takes what arrives, as AutoCAD does, and a
   Ctrl shortcut needs nothing (the layout is latin). Checked with composition events in the
   browser; Unikey and Cốc Cốc, which no headless browser runs, stay **unverified**.
8. **Normalization**: Vietnamese can be written precomposed (NFC, Unikey's default «Unicode dựng
   sẵn») or decomposed, and in two tone-mark styles (`hòa` and `hoà`). Every catalog string is
   NFC and the new style (`hòa`, `thủy`, `tọa độ`, as the searches write it), checked by a test
   over every language's catalogs (NFC) in phase 2. Whether the docs' search finds `lệnh` from
   `lenh`, typed without marks as many do, is checked on the draft.

## Search texts

Google's suggestions (`hl=vi`, `gl=vn`), 92 seeds (2/12/2026), and the visibility audit
(`~/seo-data/audit-2026-11-05/languages.md`, B.2–B.6: Vietnam 273 on its index, Spain = 100;
«lệnh autocad» 100, «học autocad» 58, «autocad miễn phí» 22; the SERP for commands weak: retail and
tech blogs, gitiho, hocthatnhanh, quantrimang).

- **The generic terms** are «vẽ cad» and «phần mềm cad»: «vẽ cad online» (free, 2d, 3d, «web vẽ
  cad online»), «phần mềm cad miễn phí», «phần mềm vẽ cad online», «phần mềm thay thế autocad
  miễn phí» (an alternative to AutoCAD), «autocad online», «cad online free 2d». «autocad web» is
  Autodesk's web app: never a claim. «không cần cài đặt» is how a no-install tool is said; «trên
  macbook» and «trên điện thoại» are searched too (AutoCAD on a Mac, a drawing on a phone). Home
  title from «vẽ CAD online miễn phí» and «lệnh AutoCAD».
- **A command** is searched by its English name with «lệnh … trong cad»: «lệnh offset trong
  cad», «lệnh trim», «lệnh fillet», «lệnh array», «lệnh hatch», «lệnh pline», «lệnh rectang»,
  «lệnh stretch», «lệnh explode», «lệnh join», «lệnh extrude», and by what it does: «lệnh bo
  góc» (fillet), «lệnh xoay» (rotate), «lệnh di chuyển» (move), «lệnh cắt» (trim), «lệnh vẽ đường
  tròn», «lệnh vẽ hình chữ nhật», «lệnh đo diện tích» and «lệnh đo chiều dài». The questions
  around it: «cách dùng lệnh … trong cad», «… là gì», «… bị lỗi», «lệnh tắt …». Titles: «Lệnh
  OFFSET trong CAD: …», the word for what it does in the description.
- **The command list**: «các lệnh cơ bản trong cad» (2d, 3d), «lệnh tắt cad», «phím tắt cad»
  (autocad, bảng, pdf): the shortcuts and the commands' index.
- **Practice**: «bài tập autocad» (2d cơ bản, kiến trúc, cơ khí, 3d nâng cao, pdf): «bài tập
  autocad 2d».
- **DXF**: «mở file dxf online», «đọc file dxf online», «xem file dxf online», «file dxf mở bằng
  gì», «file dxf khác gì dwg», «dxf online editor».
- **The guides**: «vẽ mặt bằng nhà autocad» (đơn giản, online): the floor plan; «tọa độ tương đối
  trong cad», «cách nhập tọa độ tương đối», «tọa độ cực tương đối»: coordinates; «vẽ 3d trong cad»
  (cơ bản): 2D to 3D; «phím tắt autocad»: shortcuts; «autocad lt khác gì autocad» and «phần mềm
  thay thế autocad»: the differences page.
- **Competition**: Autodesk's own web app, the viewers (DWG FastView, ShareCAD), the
  AutoCAD-compatible programs sold in Vietnam (GstarCAD, ZWCAD), and a dense course culture
  (gitiho, hocthatnhanh, Unica, YouTube). No browser CAD with AutoCAD's commands in Vietnamese
  in the results read.

## Register

Plain and direct, addressing the reader as «bạn» as Vietnamese software and courses do; labels as
nouns or bare verbs, no pronoun. Sentence case: only the first letter and proper names capitalized
(«Truy bắt điểm đối tượng»). Western punctuation with no space before «:», «?» or «!»; quotes
“…”. Commands by their global name in capitals, «lệnh OFFSET», with what it does in Vietnamese at a
first mention («lệnh FILLET (bo góc)»); keys as `Enter`, `Esc`, `Ctrl+Z`. Numbers in the prose
keep the period for decimals only where they are drawing values (the README's «never translated»);
`kỹ thuật` with y, as the searches.

## Phases and commits

1. **Plan** (`docs: Vietnamese plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Vietnamese as a draft at /vi`): phases 1–3 and 5 — registration
   (`global`, `vi_VN`, «Tiếng Việt», script `vietnamese`, `/vi`); the engine's `interface` and the
   site's and editor's catalogs, the "Use" pages, the command notes and the exercises (a few agents
   on one brief: register, the glossary above, (C)/(M)/(L)/†, NFC); the letters face, both layouts'
   `unicode-range`, the card's faces; the differences page's entry in every language (no AutoCAD
   in Vietnamese: English's commands); the NFC test.
3. **Live** (`feat(i18n): Vietnamese goes live`): measured (each live language adds some 100
   bytes to every landing; `/fr` had some 1,600 to spare on 22/11), the browser pass (length,
   diacritics' height, composition), a model's second reading by an agent without this plan's
   conclusions, `live`, `docs/i18n/README.md`'s row and the brief.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/vi.md), the choice between a
Vietnamese label and the English word the courses keep (†), typing through Unikey and Cốc Cốc, and
the whole site copy until a native reader reviews it.
