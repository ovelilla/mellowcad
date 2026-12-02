---
title: "Lệnh ERASE (xóa) trong AutoCAD"
metaTitle: "Lệnh ERASE (E) xóa đối tượng trong CAD"
description: "Cách dùng lệnh ERASE (E): chọn đối tượng, Enter, đã xóa; phím Delete, ALL, và cách lấy lại đối tượng đã xóa. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình chữ nhật và hai đường chéo: chọn một đường chéo, rồi Enter, và nó bị xóa."
sourceHash: "2de33971060a"
---

Lệnh ERASE (xóa) loại bỏ các đối tượng bạn chọn khỏi bản vẽ. Chọn chúng tại `Select objects:`, bằng cách nhấp vào hoặc dùng bất kỳ chế độ chọn nào của AutoCAD, trong đó có chọn cửa sổ và chọn cắt, rồi nhấn Enter hoặc Space: chúng biến mất, và lệnh không báo gì thêm. Esc kết thúc lệnh mà không xóa gì. Như trong AutoCAD, đối tượng được chọn trước lệnh bị xóa ngay, và phím Delete khi đang có đối tượng được chọn sẽ chạy ERASE với chúng. Trong khi chọn, đối tượng dưới con trỏ và các đối tượng đã chọn được vẽ mờ đi, như AutoCAD xem trước những gì sẽ bị xóa. Toàn bộ lần xóa là một bước hoàn tác.

## Missing

OOPS, lệnh của AutoCAD khôi phục tập đối tượng mà ERASE xóa gần nhất, kể cả sau các lệnh khác. Ở đây <Command id="U" /> hoặc Ctrl+Z hoàn tác lần xóa, cùng mọi thao tác làm sau nó.

## Questions

### Lệnh tắt của lệnh xóa (ERASE) trong CAD là gì?

`E`, rồi Enter hoặc Space; `DELETE` cũng là một lệnh tắt. Hoặc chọn đối tượng tại `Command:` và nhấn phím Delete. Gõ tên đầy đủ cũng được, và `_ERASE` trong AutoCAD ở mọi ngôn ngữ.

### Cách xóa toàn bộ bản vẽ trong CAD?

Chạy ERASE và gõ `ALL` tại `Select objects:`, rồi Enter. Đối tượng trên lớp bị khóa được bỏ qua, và phần chọn báo có bao nhiêu đối tượng như vậy.

### Cách lấy lại đối tượng đã xóa trong CAD?

Gõ <Command id="U" /> hoặc nhấn Ctrl+Z ngay: lần xóa là một bước hoàn tác. OOPS, lệnh khôi phục tập đối tượng xóa gần nhất kể cả sau các lệnh khác, chưa có.

### ERASE và TRIM khác nhau thế nào?

ERASE xóa toàn bộ đối tượng. <Command id="TRIM" /> (cắt xén) chỉ xóa phần đối tượng vượt qua các cạnh nó gặp, và giữ phần còn lại.
