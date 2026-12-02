---
title: "Lệnh MATCHPROP (sao chép thuộc tính) trong AutoCAD"
metaTitle: "Lệnh MATCHPROP (MA) sao chép thuộc tính CAD"
description: "Lệnh MATCHPROP (MA): chọn đối tượng gốc, rồi các đối tượng nhận lớp, màu, kiểu đường, độ dày nét và kiểu của nó. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một tấm và lỗ của nó, một trục đứng màu đỏ với kiểu đường Center trên lớp của nó, và một đoạn thẳng ngang trên lớp 0 được MATCHPROP biến thành trục giống vậy."
sourceHash: "603d5ab849b1"
---

Lệnh MATCHPROP sao chép thuộc tính của một đối tượng sang các đối tượng khác, như cọ Match Properties của AutoCAD. Chọn đối tượng gốc, hoặc chọn một đối tượng trước khi chạy lệnh; lệnh nhận cả đối tượng trên lớp bị khóa. Sau đó lệnh cho biết những thuộc tính nó sao chép, `Current active settings:` và danh sách, rồi hỏi các đối tượng đích: mỗi lần chọn hoặc quét cửa sổ áp thuộc tính lên chúng ngay, cho đến khi Enter kết thúc. Đối tượng đích trên lớp bị khóa được giữ nguyên, với <Message id="matchpropLockedDestination" />. Con trỏ mang hình cọ sơn của AutoCAD, và cả lần chạy là một bước mà <Command id="U" /> hoàn tác. Khi nhập kèm dấu nháy đơn, `'MATCHPROP`, lệnh chạy bên trong một lệnh khác.

Những gì lệnh sao chép là mặc định của Property Settings: lớp, màu và độ dày nét; kiểu đường, trừ sang mặt cắt, văn bản nhiều dòng và định nghĩa thuộc tính khối; chiều dày (thickness); giữa các văn bản là kiểu chữ, chiều cao và góc xoay, và từ văn bản một dòng sang văn bản một dòng khác thì cả căn lề; giữa các kích thước là kiểu kích thước; giữa các mặt cắt là mẫu, tỷ lệ và góc, nhưng không sao chép gốc.

## Missing

Lựa chọn Settings và hộp thoại Property Settings của nó: mọi thuộc tính mà lệnh biết luôn được sao chép, và dòng nhắc đầu tiên không liệt kê `[Settings]`. Tỷ lệ kiểu đường, độ trong suốt và kiểu in, những thứ đối tượng ở đây không có; bề rộng của đa tuyến, hệ số chiều rộng và góc nghiêng của văn bản, và các thuộc tính chú thích theo tỷ lệ (annotative). Bản xem trước thay đổi dưới con trỏ của AutoCAD.

## Questions

### Lệnh tắt của MATCHPROP trong CAD là gì?

`MA`, rồi Enter hoặc Space; `PAINTER` cũng là một lệnh tắt. Tên đầy đủ cũng dùng được, và `_MATCHPROP` trong AutoCAD ở mọi ngôn ngữ.

### Cách sao chép thuộc tính từ đường này sang đường khác trong CAD?

Chạy MATCHPROP, chọn đường có thuộc tính bạn muốn, rồi chọn các đường cần nhận thuộc tính và nhấn Enter. Chúng chuyển sang lớp của nó, với màu, kiểu đường và độ dày nét của nó.

### Vì sao lệnh MATCHPROP không sao chép được thuộc tính?

Đối tượng đích trên lớp bị khóa không bị thay đổi: hãy mở khóa lớp trước. Một thuộc tính chỉ được sao chép giữa các đối tượng có thuộc tính đó: kiểu kích thước chỉ sang kích thước, kiểu chữ chỉ sang văn bản, mẫu chỉ sang mặt cắt. Và kiểu đường không được sao chép sang mặt cắt hay văn bản nhiều dòng, như trong AutoCAD.

### Cách sao chép thuộc tính của kích thước hoặc mặt cắt?

Chọn một kích thước làm đối tượng gốc và các kích thước khác làm đích: chúng nhận kiểu kích thước của nó, cùng lớp và màu. Một mặt cắt truyền mẫu, tỷ lệ và góc của nó sang các mặt cắt khác, và mỗi mặt cắt giữ gốc riêng của mình.
