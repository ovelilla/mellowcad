---
title: "Bài tập AutoCAD 2D: mặt bằng cầu thang"
metaTitle: "Bài tập AutoCAD kiến trúc: mặt bằng cầu thang"
description: "Vẽ mặt bằng một vế cầu thang thẳng trong AutoCAD: mười bậc từ một đoạn thẳng và một dãy chữ nhật, mũi tên hướng lên và kích thước. Miễn phí, từng bước."
figure: "Mặt bằng một vế cầu thang thẳng, 280 × 100 centimet, mũi tên chỉ hướng đi lên."
sourceHash: "ff6e60262cd9"
---

Vẽ mặt bằng một vế cầu thang thẳng, theo centimet: dài 280 và rộng 100, mười bậc rộng 28, và mũi tên chỉ hướng đi lên. Tỷ lệ kích thước của bản vẽ được đặt cho một mặt bằng theo centimet, nên các kích thước đọc được ở cỡ này. Vẽ mép của một bậc; một dãy chữ nhật đặt các bậc còn lại.

## Steps

### Vẽ đường bao [#outline]

Trên lớp “Nét cơ bản”, lệnh <Command id="RECTANG" /> từ `0,0` đến `280,100`: đường bao của vế thang.

### Vẽ bậc đầu tiên [#tread]

Mép của bậc đầu tiên, một đoạn thẳng bằng <Command id="LINE" /> từ `28,0`, `0,100` hướng lên, và Enter.

### Tạo dãy bậc [#array]

Lệnh <Command id="ARRAYRECT" /> (sao chép dãy chữ nhật) sao chép nó dọc theo vế thang: chọn đoạn thẳng và nhấn Enter, rồi chọn <Keyword command="ARRAYRECT" id="COUnt" />, `9` cột và `1` hàng, và <Keyword command="ARRAYRECT" id="Spacing" />, `28` giữa các cột và `1` giữa các hàng, giá trị này không có tác dụng khi chỉ có một hàng. <Keyword command="ARRAYRECT" id="eXit" /> giữ nó là một dãy liên kết, mà sau này các grip của nó chỉnh sửa được.

### Vẽ mũi tên [#arrow]

Lệnh <Command id="PLINE" /> từ `14,50`, dọc theo vế thang tới `226,0` tính tiếp từ đó; rồi <Keyword command="PLINE" id="Width" />, `10` ở đầu và `0` ở cuối, và một phân đoạn cuối `24,0`: đầu mũi tên. Enter kết thúc lệnh.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMLINEAR" /> ba lần: chiều dài ở dưới, chiều rộng ở bên phải và một bậc, 28, ở trên.
