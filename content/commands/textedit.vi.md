---
title: "Lệnh TEXTEDIT (sửa chữ) trong AutoCAD"
metaTitle: "Lệnh sửa text trong CAD: TEXTEDIT (ED)"
description: "Lệnh TEXTEDIT (ED, DDEDIT) sửa văn bản, văn bản nhiều dòng và định nghĩa thuộc tính lần lượt, với Undo và Mode. Dùng thử miễn phí trên trình duyệt."
figure: "Chữ PALTE viết sai trên một bảng tên được chọn bằng TEXTEDIT và gõ lại thành PLATE, rồi Esc để kết thúc lệnh."
sourceHash: "2d0ed6fe5acc"
---

Lệnh TEXTEDIT (sửa chữ) sửa các đối tượng chú thích: nó báo chế độ sửa hiện hành, ban đầu là Multiple, và yêu cầu bạn chọn một đối tượng. Văn bản một dòng mở ra để gõ lại ngay tại chỗ, văn bản nhiều dòng mở trong trình soạn thảo của <Command id="MTEXT" />, định nghĩa thuộc tính mở ra với tag, prompt và giá trị mặc định của nó. Ở chế độ Multiple, sau đó lệnh hỏi đối tượng tiếp theo, cho đến khi Esc hoặc Enter kết thúc lệnh, và cả lần chạy là một bước mà <Command id="U" /> hoàn tác. Nhấp đúp vào một văn bản hoặc một định nghĩa thuộc tính sẽ chạy TEXTEDIT, và vào một văn bản nhiều dòng thì mở trình soạn thảo cho riêng đối tượng đó.

Esc trong trình soạn thảo của văn bản một dòng bỏ lần sửa đó và hỏi đối tượng tiếp theo; Esc lần thứ hai kết thúc lệnh. Đối tượng nằm trên lớp bị khóa thì lệnh báo <Message id="objectOnLockedLayer" /> và hỏi lại, còn chọn vào thứ khác thì lệnh hỏi lại mà không báo gì. Một văn bản được chọn trước khi chạy lệnh sẽ mở ra ngay.

## Options

### Undo

Hoàn tác lần sửa cuối cùng của lần chạy này và hỏi lại; khi không còn gì, lệnh báo đã hoàn tác toàn bộ.

### Mode

Hỏi chế độ sửa: <Keyword id="Single" /> kết thúc lệnh sau một đối tượng, <Keyword id="Multiple" /> hỏi thêm đối tượng khác. Chế độ được giữ cho lần TEXTEDIT sau, trong mọi bản vẽ.

## Missing

Chữ của kích thước: TEXTEDIT không sửa chữ của kích thước, mà lựa chọn Text của <Command id="DIMLINEAR" /> đặt khi kích thước được đặt. Sửa nội dung văn bản trong bảng Thuộc tính. MTEDIT khi gõ, và -MTEDIT. Trong lúc trình soạn thảo đang mở, dòng lệnh hiện `TEXTEDIT:`, trong khi AutoCAD sửa tại chỗ và không hỏi gì.

## Questions

### Lệnh tắt của TEXTEDIT trong CAD là gì?

`ED`, rồi Enter hoặc Space; `DDEDIT` và `TEDIT` cũng được, là các tên cũ của AutoCAD. `_TEXTEDIT` dùng được trong AutoCAD ở mọi ngôn ngữ.

### Lệnh sửa text trong CAD là gì, dùng thế nào?

Nhấp đúp vào văn bản, hoặc gõ `ED` rồi chọn nó; gõ lại và nhấn Enter. Sau đó TEXTEDIT hỏi văn bản tiếp theo cần sửa, cho đến khi nhấn Esc. Chiều cao và góc xoay của nó là các hàng của bảng Thuộc tính, và kiểu chữ là hàng Kiểu.

### Cách sửa nhiều text liên tiếp?

Để TEXTEDIT ở chế độ <Keyword id="Multiple" />, mặc định của nó: sau mỗi văn bản, lệnh hỏi văn bản tiếp theo. <Keyword id="Mode" /> rồi <Keyword id="Single" /> khiến lệnh kết thúc sau một đối tượng, như khi nhấp đúp.

### Vì sao nhấp đúp không sửa được text?

Văn bản có thể nằm trên một lớp bị khóa: mở khóa lớp trong Trình quản lý thuộc tính lớp. Chữ của kích thước chưa sửa được bằng TEXTEDIT, và giá trị thuộc tính của khối thì mở <Command id="EATTEDIT" />.
