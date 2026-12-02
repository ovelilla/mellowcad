---
title: "Lệnh PURGE (dọn rác) trong AutoCAD"
metaTitle: "Lệnh PU (PURGE) dọn rác trong CAD"
description: "Cách dùng lệnh PURGE (PU) xóa khối và kiểu đường không dùng trong AutoCAD, theo tên hoặc tất cả, có xác nhận hay không, kể cả khối lồng. Dùng thử miễn phí."
figure: "Hai khối, TAG đặt trên một bức tường và BOX có tham chiếu duy nhất đã bị xóa: PURGE, mọi tên, không xác nhận, chỉ xóa BOX."
sourceHash: "7a22ff19d409"
---

Lệnh PURGE xóa những gì bản vẽ định nghĩa nhưng không dùng; ở đây là các khối và kiểu đường. PURGE của AutoCAD mở hộp thoại Purge; MellowCAD không có hộp thoại đó, nên PURGE hỏi ở dòng lệnh những gì <Command id="-PURGE" /> hỏi, như bản console của AutoCAD. Lệnh báo các thiết lập Nested items và Orphaned data, cả hai đều tắt, rồi hỏi loại đối tượng không dùng nào cần dọn, đưa ra <Keyword id="Blocks" /> và <Keyword id="LTypes" />; Enter ở đó kết thúc lệnh.

Một khối đang được dùng khi có một tham chiếu trong bản vẽ đặt nó, hoặc định nghĩa của một khối đang dùng chứa nó, dù sâu đến đâu. Xóa tham chiếu cuối cùng của một khối vẫn để lại định nghĩa trong bản vẽ, nơi <Command id="INSERT" /> có thể đặt lại nó: PURGE mới là lệnh xóa nó. Một khối nằm trong một khối được giữ không bao giờ bị lấy đi, và một chuỗi khối chỉ chứa lẫn nhau bị xóa trong một lần chạy. Khi không có gì để xóa, lệnh báo <Message id="noUnreferencedBlocks" />. Mỗi lần chạy là một bước mà <Command id="U" /> lấy lại.

## Options

### Blocks

Hỏi các tên cần dọn, mặc định `*` cho mọi khối không dùng, hoặc các tên có ký tự đại diện, cách nhau bằng dấu phẩy. Sau đó hỏi có xác nhận từng tên không: <Keyword id="Yes" />, mặc định, hỏi về từng khối trước khi xóa, <Keyword id="No" /> xóa tất cả và báo từng tên và số lượng.

### LTypes

Hỏi các tên và có xác nhận từng tên không, như <Keyword id="Blocks" />, rồi xóa các kiểu đường không dùng. Continuous, kiểu đường hiện hành và kiểu đường mà một lớp hoặc một đối tượng dùng, kể cả bên trong khối, luôn được giữ; khi không có gì để xóa, lệnh báo <Message id="noUnreferencedLinetypes" />. Lựa chọn Load của <Command id="LINETYPE" /> nạp lại một kiểu đường.

## Missing

Hộp thoại Purge, và mọi loại khác: lớp, kiểu chữ và kiểu kích thước, nhóm, vật liệu, kiểu đa đường dẫn chú thích, kiểu bảng và dạng hiển thị, ứng dụng đã đăng ký, hình học có chiều dài bằng không, đối tượng văn bản rỗng, dữ liệu mồ côi, và All. Không đổi được các thiết lập Nested items và Orphaned data.

## Questions

### Lệnh tắt của PURGE trong CAD là gì?

`PU`, rồi Enter hoặc Space. `-PU` là <Command id="-PURGE" />, dạng dòng lệnh, mà ở đây PURGE cũng chạy. `_PURGE` dùng được trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách xóa block không dùng trong CAD?

Gõ `PU`, chọn <Keyword id="Blocks" />, nhấn Enter cho mọi tên và trả lời <Keyword id="No" /> để xóa tất cả mà không hỏi từng cái.

### Vì sao không purge được block?

Vì khối đang được dùng: một tham chiếu trong bản vẽ đặt nó, hoặc một khối đang dùng chứa nó, có thể lồng nhiều cấp. Xóa các tham chiếu của nó, hoặc phá vỡ các khối chứa nó, rồi PURGE có thể xóa nó.

### Cách xóa layer không dùng trong CAD?

Trong AutoCAD, bằng loại Layers của PURGE. Ở đây chưa có, PURGE chỉ dọn khối và kiểu đường; thay vào đó hãy xóa lớp trống trong Trình quản lý thuộc tính lớp.
