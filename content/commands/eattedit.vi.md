---
title: "Lệnh EATTEDIT (sửa thuộc tính khối) trong AutoCAD"
metaTitle: "Lệnh EATTEDIT: sửa thuộc tính block trong CAD"
description: "Cách lệnh EATTEDIT sửa giá trị thuộc tính khối trong Trình sửa thuộc tính khối nâng cao, và vì sao nhấp đúp vào khối chạy lệnh này. Dùng thử miễn phí."
figure: "Hai bàn làm việc, tham chiếu của một khối có thuộc tính NUM và PART: EATTEDIT chọn bàn thứ hai và trường PART của nó thành B-200."
sourceHash: "3517c89fd5da"
---

Lệnh EATTEDIT (sửa thuộc tính khối) mở Trình sửa thuộc tính khối nâng cao (Enhanced Attribute Editor) của AutoCAD cho một tham chiếu khối: lệnh yêu cầu chọn một khối, rồi hiện một trường cho mỗi thuộc tính khối của nó, gắn nhãn bằng tag và điền sẵn giá trị, như tab “Thuộc tính khối” của trình sửa liệt kê. Gõ lại các giá trị, Tab chuyển từ trường này sang trường khác, và Enter áp dụng chúng trong một bước mà <Command id="U" /> hoàn tác được; Esc không thay đổi gì.

Nhấp đúp vào một tham chiếu có thuộc tính khối sẽ chạy EATTEDIT, như trong AutoCAD: dòng lệnh ghi lệnh này với điểm bạn nhấp đúp làm câu trả lời, và hộp thoại mở ngay. Lần chọn lấy đối tượng nằm dưới ô chọn: mọi thứ không phải tham chiếu khối đều bị từ chối, khối không có thuộc tính khối cũng vậy, và câu hỏi được lặp lại. Chỉ tham chiếu được chọn thay đổi; định nghĩa khối và các tham chiếu khác của nó giữ giá trị của chúng.

## Missing

Tab “Tùy chọn chữ” của trình sửa (kiểu, căn lề, chiều cao, góc xoay, hệ số chiều rộng và các thiết lập chữ khác của mỗi thuộc tính khối) và tab “Thuộc tính” (lớp, kiểu đường, màu, độ dày nét), cùng nút “Chọn khối”. ATTIPEDIT, lệnh sửa một thuộc tính khối tại chỗ, và thao tác Ctrl+nhấp đúp của nó. Grip riêng của một thuộc tính khối không khóa trên tham chiếu, và các hàng thuộc tính khối của bảng Thuộc tính. `-ATTEDIT`.

## Questions

### Cách mở Trình sửa thuộc tính khối nâng cao trong CAD?

Nhấp đúp vào một tham chiếu khối có thuộc tính khối, hoặc gõ `EATTEDIT` và chọn nó. `_EATTEDIT` dùng được trong AutoCAD ở mọi ngôn ngữ.

### Cách sửa giá trị thuộc tính block trong CAD?

Nhấp đúp vào khối, gõ giá trị mới vào trường của thuộc tính và nhấn Enter. Mỗi tham chiếu giữ giá trị riêng của nó: sửa một tham chiếu không làm thay đổi các tham chiếu khác.

### Vì sao nhấp đúp không sửa được thuộc tính của block?

EATTEDIT mở cho tham chiếu có khối chứa thuộc tính khối, và khối được tạo mà không có thuộc tính thì không có: hãy định nghĩa chúng bằng <Command id="ATTDEF" /> và chọn chúng cùng các đối tượng khác khi tạo khối. Nếu giá trị của một thuộc tính không hiện, hãy kiểm tra <Command id="ATTDISP" />, lệnh có thể ẩn các thuộc tính khối vô hình hoặc tất cả.

### EATTEDIT và ATTEDIT khác nhau thế nào?

Chúng sửa cùng các giá trị. EATTEDIT gắn nhãn mỗi trường bằng tag của thuộc tính, như tab “Thuộc tính khối” của Trình sửa thuộc tính khối nâng cao; <Command id="ATTEDIT" /> bằng dòng nhắc của thuộc tính, như hộp thoại Edit Attributes. Trong AutoCAD, EATTEDIT còn sửa các tùy chọn chữ và thuộc tính của mỗi thuộc tính khối.
