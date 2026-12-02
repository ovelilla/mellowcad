# Vietnamese (`vi`)

> **Command language:** `global`, English AutoCAD's. **Status:** `draft` since 02/12/2026.
> **Review:** none by a native speaker yet.

`/vi/draw` is English AutoCAD with its interface in Vietnamese: palettes, menus, tooltips, the
status bar and the language menu speak Vietnamese; the command line, the dynamic input, what is
drawn on the canvas and every technical value are English AutoCAD's. The plan and its research:
`docs/plans/vi-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Vietnamese AutoCAD and no Vietnamese help. Each term carries
how it was chosen, as Arabic's: **(C)** the word Vietnamese AutoCAD courses, books and blogs use
(gitiho, hocthatnhanh, Unica, university lecture notes: `truy bắt điểm`, `bo góc`, `vát mép`, `độ
dày nét`); **(M)** the standard technical or mathematical term, or Vietnamese Windows' and
Office's word for a generic one (`Hoàn tác`, `Làm lại`, `Thuộc tính`); **(L)** worded from the
English for want of any precedent. **†** marks a choice a native review should settle first: where
the courses keep the English word itself (`layer`, `block`, `hatch`, the ribbon's tab and panel
names), the label is the Vietnamese word, with the English one only where the courses teach both
and the label has room.

## Deviations

- **Forced by what does not exist:** there is no Vietnamese AutoCAD — Autodesk ships 14
  languages and Vietnamese is not one — and whoever drafts in Vietnam works in the English one; the
  courses and the searches name every command by its English name and alias («lệnh OFFSET (O)»,
  «lệnh offset trong cad»). So Vietnamese's command language is the global one: the same names,
  aliases, prompts, keywords and canvas labels as `/draw` (the engine's Vietnamese catalog holds
  only `interface`; `WHY` in `i18n/engine.ts`).
- **Typing a command:** Vietnamese is typed with Telex or VNI, through Unikey or EVKey on Windows,
  the system's input on macOS, or the input built into the Cốc Cốc browser. With it on, an `S`,
  `F`, `R`, `X` or `J` after a vowel becomes a tone mark, in AutoCAD too, and the courses tell
  their readers to switch it to English first («gõ tiếng việt trong cad không được» is searched).
  `/vi/draw` takes what arrives, as AutoCAD does; a key the system's input is composing with is the
  input's (`isImeKey`). Unikey and Cốc Cốc's input are **unverified**: no headless browser runs
  them.

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. Courses:
the lecture notes of Nông Lâm and Tôn Đức Thắng universities (AutoCAD 2D and 3D), gitiho,
hocthatnhanh, unica, cellphones and quantrimang (2/12/2026).

| Area | English | Vietnamese |
| --- | --- | --- |
| Ribbon's tabs | Home, Insert, Annotate, View, 3D Tools | Trang chủ, Chèn, Chú thích, Xem (M); Công cụ 3D (L) † — the courses keep the English names («tab Home») |
| Ribbon's panels | Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard | Vẽ, Hiệu chỉnh, Chú thích, Lớp, Khối, Thuộc tính (C); Tiện ích (L); Bảng tạm (M) † — the courses say «nhóm Draw» |
| The ribbon itself | Ribbon | thanh Ribbon (C) †, not Windows' «dải băng» |
| Object snaps | Endpoint, Midpoint, Center, Intersection, Perpendicular, Tangent, Insertion, Extension, Parallel, Quadrant, Nearest | Điểm cuối, Trung điểm, Tâm, Giao điểm, Vuông góc, Tiếp tuyến, Điểm chèn, Kéo dài, Song song, Điểm phần tư, Gần nhất (C) |
|  | Apparent intersection, Node, None, From | Giao điểm biểu kiến, Nút (L); the blogs' «giao điểm vuông góc» is wrong |
| Status bar | Object snap; Object snap tracking; Polar tracking | Truy bắt điểm (C); Theo dõi truy bắt điểm, Theo dõi góc (L) |
|  | Ortho mode; Grid; Snap mode; Dynamic input | Chế độ trực giao (L; the courses' «chế độ vẽ thẳng»); Lưới (C); Chế độ bước nhảy (L) †; Nhập liệu động (L) |
|  | Show lineweight; Selection cycling; Model space, MODEL | Hiển thị độ dày nét (C); Chọn xoay vòng (L); Không gian mô hình, MODEL as AutoCAD's label |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Rectangle, Polygon, Hatch, Spline | Đoạn thẳng, Đa tuyến, Đường tròn, Cung tròn, Elip, Hình chữ nhật, Đa giác, Mặt cắt, Đường cong spline (C) |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale | Di chuyển, Sao chép, Kéo giãn, Xoay, Đối xứng, Tỷ lệ (C) |
|  | Offset, Trim, Extend, Fillet, Chamfer, Explode, Join, Break | Sao chép song song, Cắt xén, Kéo dài, Bo góc, Vát mép, Phá vỡ, Nối, Ngắt (C) |
|  | Array (Rectangular, Polar, Path) | Dãy chữ nhật, Dãy tròn, Dãy theo đường dẫn (C) |
| 3D | Box, Cylinder, Cone, Sphere, Torus, Wedge, Pyramid | Hình hộp, Hình trụ, Hình nón, Hình cầu, Hình xuyến, Hình nêm, Hình chóp (C) |
|  | Extrude, Revolve, Sweep, Union, Subtract, Intersect | Đùn, Tròn xoay, Quét, Cộng khối, Trừ khối, Giao khối (C); Loft and Presspull keep their names (L) † |
|  | Section; Taper faces; Offset faces | Tiết diện (L: «mặt cắt» is Hatch's); Làm côn mặt, Dời mặt song song (L) |
| Properties | Color, Layer, Linetype, Lineweight, ByLayer, ByBlock | Màu, Lớp (C †: the courses say «layer»), Kiểu đường, Độ dày nét, Theo lớp, Theo khối (C) |
|  | Thickness | Chiều dày (M), apart from Lineweight's «độ dày nét» |
| Annotation | Dimension; Linear, Aligned, Angular, Radius, Diameter, Baseline, Continue | Kích thước; Thẳng, Xiên, Góc, Bán kính, Đường kính, Song song, Nối tiếp (C) |
|  | Dimension style, Text style, Leader; extension line | Kiểu kích thước, Kiểu chữ, Đường dẫn chú thích (C); đường gióng (M) |
| General | object; base point; Construction Line; Wipeout | đối tượng (C); điểm cơ sở (C, with «điểm chuẩn» competing †); Đường dựng hình (L); Che phủ, vùng che phủ (L) |
|  | Undo, Redo, Properties, Open, Save, Help, Cancel, Close | Hoàn tác, Làm lại, Thuộc tính, Mở, Lưu, Trợ giúp, Hủy, Đóng (M) |
|  | the editor (the drawing page) | trình vẽ (L): Windows' «trình chỉnh sửa» does not fit the landing's diagram |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | Nét cơ bản, Đường tâm, Nét khuất, Kích thước (M: the technical-drawing line names) |

AutoCAD's own dialogs that MellowCAD does not have keep their English names in prose (Linetype
Manager, Drafting Settings, Enhanced Attribute Editor), as the courses write them: whoever reads
them has the English AutoCAD.

## Register

Plain and direct, addressing the reader as «bạn», as Vietnamese software and courses do; labels as
nouns or bare verbs, without a pronoun. Sentence case: only the first letter and proper names are
capitalized («Truy bắt điểm đối tượng»). Western punctuation with no space before «:», «?» or «!»,
quotes “…”. Commands by their global name in capitals, «lệnh OFFSET», with what it does in
Vietnamese at a first mention («lệnh FILLET (bo góc)»); keys as `Enter`, `Esc`, `Ctrl+Z`.
Technical values keep the period for decimals (the README's «never translated»).

**Spelling.** Every string is precomposed (Unicode NFC, Unikey's default «Unicode dựng sẵn»), never
decomposed, and the tone mark sits where today's school spelling and the searches put it: `hòa`,
`thủy`, `tọa độ`, never `hoà`, `thuỷ`, `toạ độ`; `kỹ thuật` with y.

## Search texts

Google's suggestions (`hl=vi`, `gl=vn`), 92 seeds (2/12/2026), and the visibility audit (Vietnam
273 on its index, Spain = 100; «lệnh autocad» 100, «học autocad» 58, «autocad miễn phí» 22).

- **The generic terms**: «vẽ cad online» (free, 2d, 3d, «web vẽ cad online»), «phần mềm cad miễn
  phí», «phần mềm vẽ cad online», «phần mềm thay thế autocad miễn phí», «autocad online». «autocad
  web» is Autodesk's web app: never a claim. «không cần cài đặt» says no install.
- **A command**: «lệnh offset trong cad», «lệnh trim», «lệnh fillet», «lệnh hatch», «lệnh pline»,
  and by what it does: «lệnh bo góc» (fillet), «lệnh xoay» (rotate), «lệnh di chuyển» (move),
  «lệnh cắt» (trim), «lệnh vẽ đường tròn», «lệnh đo diện tích»; around it «cách dùng lệnh … trong
  cad», «… là gì», «lệnh tắt …».
- **The command list**: «các lệnh cơ bản trong cad», «lệnh tắt cad», «phím tắt cad».
- **Practice**: «bài tập autocad 2d» (cơ bản, kiến trúc, cơ khí).
- **DXF**: «mở file dxf online», «đọc file dxf online», «xem file dxf online», «file dxf mở bằng
  gì».
- **The guides**: «vẽ mặt bằng nhà autocad», «tọa độ tương đối trong cad», «vẽ 3d trong cad»,
  «phím tắt autocad», «autocad lt khác gì autocad».

## Script and font

Inter and Geist Mono draw Vietnamese, in Google's `vietnamese` subset, but ă, đ, ĩ and ũ lie in
Latin Extended-A too, and next/font declares Inter's `latin-ext` face after its `vietnamese` one,
so it is checked first: a Vietnamese page would fetch Inter's 85,068-byte Latin Extended file for
four letters. So Vietnamese has a face of its own before Inter and Geist Mono (`SCRIPT`'s
`vietnamese`, `lettersFontStack`), Fontsource's Vietnamese subset files of the same versions with
their own `unicode-range`: 10,252 bytes for Inter, 7,696 for Geist Mono (`assets/fonts/README.md`).
Never folded into Polish's, Czech's and Hungarian's letters face, or each page would fetch the
other's letters. The card takes the same subsets, static, at Inter 600 and Geist Mono 400.

## Plurals

`Intl.PluralRules("vi")` has only `other`: a count changes no word.

## Review

Nobody who reads Vietnamese has reviewed it. A native reviewer should look first at the † terms,
the ribbon's labels against the English ones the courses keep, and the landing's register.
