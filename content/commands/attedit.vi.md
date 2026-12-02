---
title: "Lệnh ATTEDIT (sửa thuộc tính khối) trong AutoCAD"
metaTitle: "Lệnh ATTEDIT (ATE) sửa thuộc tính khối trong CAD"
description: "Lệnh ATTEDIT (ATE) trong AutoCAD đổi giá trị thuộc tính của một tham chiếu khối, mỗi ô một câu nhắc, trong một bước hoàn tác. Dùng thử miễn phí."
figure: "Ba ký hiệu cửa, tham chiếu đến một khối có thuộc tính NUM: ATTEDIT chọn cái cuối, được chèn với số 2, và hộp của lệnh đổi nó thành 3."
sourceHash: "4a8ee28ecc53"
---

ATTEDIT đổi giá trị thuộc tính của một tham chiếu khối. Lệnh yêu cầu bạn chọn tham chiếu, rồi mở một hộp có một ô cho mỗi thuộc tính của nó, ghi theo câu nhắc của thuộc tính và điền sẵn giá trị, như hộp thoại Edit Attributes của AutoCAD. Gõ lại các giá trị, Tab chuyển từ ô này sang ô tiếp theo, và Enter, nút OK của AutoCAD, áp dụng chúng trong một bước mà <Command id="U" /> hoàn tác; Escape, nút Cancel của nó, không thay đổi gì.

Lần chọn lấy đối tượng nằm dưới ô chọn. Bất cứ thứ gì không phải tham chiếu khối đều bị từ chối, một tham chiếu mà khối của nó không có thuộc tính cũng vậy, và câu hỏi được lặp lại; chọn vào chỗ trống thì lệnh hỏi lại mà không báo gì. Định nghĩa khối không bị thay đổi, các tham chiếu khác cũng không: mỗi tham chiếu giữ giá trị riêng. <Command id="EATTEDIT" /> sửa cùng các giá trị đó trong một hộp ghi theo nhãn, và nhấp đúp vào một tham chiếu có thuộc tính sẽ chạy lệnh này.

## Missing

`-ATTEDIT`, dạng dòng lệnh sửa thuộc tính từng cái một hoặc hàng loạt, và các lệnh tắt `-ATE` và `ATTE` của nó. Các nút Previous và Next của Edit Attributes, cho khối có nhiều thuộc tính hơn sức chứa một trang, và dòng Block name. ATTIPEDIT, sửa một thuộc tính tại chỗ, và Ctrl+nhấp đúp của nó. Grip riêng của một thuộc tính không khóa trên tham chiếu, và các hàng thuộc tính khối trong bảng Thuộc tính.

## Questions

### Lệnh tắt của ATTEDIT trong CAD là gì?

`ATE`, rồi Enter hoặc Space; `DDATTE` cũng được. `_ATTEDIT` dùng được trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách sửa thuộc tính khối trong CAD?

Gõ `ATE` và chọn tham chiếu, hoặc nhấp đúp vào nó, thao tác này chạy <Command id="EATTEDIT" />. Đổi các giá trị trong hộp và nhấn Enter. Để đổi chính các thuộc tính, nhãn, câu nhắc hay vị trí của chúng, hãy sửa các định nghĩa và định nghĩa lại khối bằng <Command id="BLOCK" />.

### Vì sao ATTEDIT báo khối không có thuộc tính để sửa?

Vì khối của tham chiếu bạn chọn không có thuộc tính nào: ATTEDIT sửa giá trị của tham chiếu đến một khối có thuộc tính. Một định nghĩa chưa được đưa vào khối thì sửa bằng <Command id="TEXTEDIT" />, bằng cách nhấp đúp vào nó.

### ATTEDIT và EATTEDIT khác nhau thế nào?

Cả hai đều sửa giá trị của một tham chiếu. Hộp của ATTEDIT ghi mỗi ô theo câu nhắc của thuộc tính, như hộp thoại Edit Attributes của AutoCAD; hộp của <Command id="EATTEDIT" />, Enhanced Attribute Editor, ghi theo nhãn. Trong AutoCAD, EATTEDIT còn có các tab cho tùy chọn chữ và thuộc tính của từng thuộc tính khối.
