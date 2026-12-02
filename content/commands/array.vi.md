---
title: "Lệnh ARRAY (sao chép dãy) trong AutoCAD"
metaTitle: "Lệnh ARRAY (AR) sao chép dãy trong CAD"
description: "Lệnh ARRAY (AR) trong AutoCAD theo từng dòng nhắc: dãy chữ nhật, dãy tròn và dãy theo đường dẫn, hiệu chỉnh trực tiếp trước khi tạo. Dùng thử miễn phí."
figure: "Một hình vuông và đường tròn của nó được sao chép dãy theo mặc định: Enter cho dãy chữ nhật, 4 cột và 3 hàng."
sourceHash: "5e0a412c9f13"
---

ARRAY sao chép một nhóm đối tượng đã chọn theo một mẫu: theo cột và hàng, quanh một tâm, hoặc dọc một đường dẫn. Lệnh hỏi các đối tượng, rồi loại dãy, Enter chọn dãy chữ nhật, và chuyển nhóm đã chọn cho <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> hoặc <Command id="ARRAYPATH" />, các lệnh này tiếp tục mà không hỏi lại đối tượng. Mỗi lệnh hiện dãy ngay lập tức và hiệu chỉnh nó trực tiếp, qua các lựa chọn và grip của nó, cho đến khi Enter tạo dãy: một đối tượng dãy, hoặc các bản sao rời nếu bạn chọn không liên kết. Cả lần chạy là một bước hoàn tác, và Enter tại dòng lệnh lặp lại ARRAY.

## Options

### Rectangular

Cột và hàng, và các tầng xếp chồng theo Z nếu bạn muốn: <Command id="ARRAYRECT" />. Lệnh bắt đầu với 4 cột và 3 hàng, cách nhau một lần rưỡi kích thước của nhóm đã chọn.

### PAth

Dọc theo một đoạn thẳng, cung tròn, đường tròn hoặc đa tuyến: <Command id="ARRAYPATH" />. Lệnh hỏi đường dẫn, rồi đặt các phần tử dọc theo nó, mỗi phần tử xoay theo hướng của đường dẫn.

### POlar

Quanh một điểm tâm: <Command id="ARRAYPOLAR" />. Lệnh hỏi tâm và bắt đầu với 6 phần tử trên một vòng đầy đủ.

## Missing

Loại được đề xuất luôn là Rectangular: ARRAYTYPE, biến đặt mặc định của AutoCAD, không được đọc.

## Questions

### Lệnh tắt sao chép dãy trong CAD là gì?

`AR`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_ARRAY` trong AutoCAD ở bất kỳ ngôn ngữ nào. <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> và <Command id="ARRAYPATH" /> không có lệnh tắt, và khi gõ đầy đủ chúng bỏ qua câu hỏi về loại dãy.

### Cách sao chép dãy tròn trong CAD?

Chọn <Keyword id="POlar" />, hoặc chạy <Command id="ARRAYPOLAR" />, và chọn điểm tâm: nhóm đã chọn được sao chép quanh tâm, ban đầu 6 phần tử. Đổi số lượng bằng <Keyword command="ARRAYPOLAR" id="Items" />, và đặt góc chúng trải ra bằng <Keyword command="ARRAYPOLAR" id="Fill angle" />.

### Cách phá vỡ một dãy trong CAD?

Chọn dãy và chạy <Command id="EXPLODE" />: dãy trở thành các đối tượng của các phần tử, mỗi đối tượng trên lớp riêng của nó. Để có bản sao rời ngay từ đầu, trả lời <Keyword command="ARRAYRECT" id="No" /> cho <Keyword command="ARRAYRECT" id="ASsociative" /> trước khi nhấn Enter.

### Làm sao sửa một dãy sau khi đã tạo?

Chọn dãy. Các grip của nó thay đổi nó: hình vuông ở điểm cơ sở di chuyển dãy, các mũi tên đặt số lượng và khoảng cách, và một số gõ vào khi một mũi tên số lượng đang được kích hoạt là số lượng. Bảng Thuộc tính liệt kê số cột, số hàng và khoảng cách, hoặc số phần tử và các góc, để gõ lại. ARRAYEDIT chưa có.
