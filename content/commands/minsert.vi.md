---
title: "Lệnh MINSERT trong AutoCAD"
metaTitle: "Lệnh MINSERT: chèn khối theo hàng và cột"
description: "Lệnh MINSERT chèn một khối theo hàng và cột thành một đối tượng, các dòng nhắc của nó, và vì sao EXPLODE từ chối nó. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một chiếc ghế được tạo thành khối, rồi MINSERT xếp thành ba hàng năm chiếc: một đối tượng."
sourceHash: "d43a50bbc8fe"
---

Lệnh MINSERT chèn một khối đã định nghĩa trong bản vẽ nhiều lần, theo hàng và cột, thành một đối tượng. Lệnh hỏi những gì <Command id="-INSERT" /> hỏi — tên khối (Enter nhận tên được đề xuất, khối chèn gần nhất), điểm chèn, hệ số tỷ lệ X và Y và góc xoay — rồi số hàng và số cột (Enter là 1), rồi khoảng cách giữa các hàng và khoảng cách giữa các cột. Chỉ những khoảng cách mà số lượng cần mới được hỏi, và một hàng một cột là một tham chiếu khối thông thường. Khối có thuộc tính khối hỏi giá trị của chúng sau cùng, một lần, và mọi bản sao đều hiển thị chúng.

Các hàng chạy theo trục Y của khối và các cột theo trục X của nó, cả hai được xoay theo góc xoay; khoảng cách tính bằng đơn vị bản vẽ, bất kể tỷ lệ, và một khoảng cách âm xếp các bản sao xuống dưới hoặc sang trái. Ở khoảng cách giữa các hàng, hai điểm chọn một ô đơn vị thay thế: chiều rộng của ô là khoảng cách giữa các cột và chiều cao là khoảng cách giữa các hàng. Kết quả là khối MInsert của AutoCAD: nó di chuyển, sao chép, xoay, đổi tỷ lệ và lấy đối xứng như một đối tượng, <Command id="LIST" /> thêm số hàng và số cột của nó, và bảng Thuộc tính hiển thị chúng là Số cột, Khoảng cách cột, Số hàng và Khoảng cách hàng, đều nhập được. <Command id="EXPLODE" /> đếm nó là đã được minsert và giữ nguyên nó, như AutoCAD. File DXF mở và lưu nó như của chính AutoCAD.

## Options

### ?

Tại dòng nhắc tên khối: liệt kê các khối trong bản vẽ, như <Command id="BLOCK" />, rồi kết thúc.

### Scale

Tại dòng nhắc điểm chèn: hỏi một hệ số cho cả hai trục, rồi hỏi lại điểm chèn. Sau điểm chèn, hệ số X và Y không được hỏi nữa.

### Rotate

Tại dòng nhắc điểm chèn: hỏi góc, góc này xoay từng bản sao và cả lưới, rồi hỏi lại điểm chèn. Sau điểm chèn, góc xoay không được hỏi nữa.

## Missing

Tại dòng nhắc điểm chèn, Basepoint, X, Y và Z, và tại dòng nhắc tỷ lệ X, Corner và XYZ, vì -INSERT cũng thiếu chúng; dấu `~` mở một file bản vẽ; khối chú thích theo tỷ lệ (annotative), vốn chưa có ở đây. Một kích thước thẳng chọn cả MINSERT, không phải một đối tượng bên trong một bản sao của nó. Annotative, Block Unit và Unit factor của bảng Thuộc tính.

## Questions

### Lệnh MINSERT trong CAD là gì?

Chèn nhiều lần (multiple insert): lệnh đặt một khối theo một lưới chữ nhật gồm các hàng và cột, thành một đối tượng. Sau đó có thể đổi số lượng hoặc khoảng cách trong bảng Thuộc tính.

### Cách phá khối MINSERT?

Không phá được: <Command id="EXPLODE" /> báo nó đã được minsert và để nguyên, trong AutoCAD cũng như ở đây, kể cả khi số hàng và số cột đã đặt về 1. Hãy chèn lại khối bằng <Command id="-INSERT" />, hoặc xếp các bản sao bằng <Command id="ARRAYRECT" />, mà dãy của nó phá ra thành các phần tử.

### Lệnh MINSERT có lệnh tắt không?

Không: AutoCAD không cho MINSERT lệnh tắt nào và cũng không có nút trên thanh Ribbon, nên hãy nhập đầy đủ `MINSERT`. `_MINSERT` dùng được trong AutoCAD ở mọi ngôn ngữ.

### MINSERT và ARRAY khác nhau thế nào?

MINSERT lặp một khối thành một tham chiếu duy nhất không phá được. <Command id="ARRAYRECT" /> lặp bất kỳ đối tượng nào thành một dãy liên kết, có grip để đổi số lượng và khoảng cách, và <Command id="EXPLODE" /> phá được nó.
