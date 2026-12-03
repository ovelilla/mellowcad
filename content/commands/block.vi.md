---
title: "Lệnh BLOCK (tạo khối) trong AutoCAD"
metaTitle: "Lệnh BLOCK (B): cách tạo block trong CAD"
description: "Lệnh BLOCK (B) trong AutoCAD tạo khối theo từng dòng nhắc: tên, điểm cơ sở và các đối tượng; định nghĩa lại khối, thuộc tính. Dùng thử miễn phí."
figure: "Một chiếc ghế gồm một hình chữ nhật và một đoạn thẳng, được tạo thành khối B1: tên của nó, điểm cơ sở ở giữa cạnh trước, chọn cả hai đối tượng."
sourceHash: "ca24f209008c"
---

BLOCK lưu một nhóm đối tượng trong bản vẽ dưới một cái tên, để <Command id="INSERT" /> có thể đặt nó lại bao nhiêu lần tùy ý, mỗi bản là một tham chiếu đến cùng một định nghĩa. Lệnh hỏi tên, rồi điểm cơ sở chèn — điểm mà mọi tham chiếu được đặt theo — rồi các đối tượng. Enter kết thúc việc chọn và định nghĩa khối, và các đối tượng bạn đã chọn trở thành một tham chiếu đến khối đó, tại chỗ cũ. Cả lệnh là một bước mà Hoàn tác lấy lại.

BLOCK của AutoCAD mở hộp thoại Block Definition, mà MellowCAD không có: ở đây BLOCK hỏi tại dòng lệnh những gì <Command id="-BLOCK" /> hỏi, như bản console của AutoCAD. Tên có thể chứa khoảng trắng và tối đa 255 ký tự, nhưng không chứa ký tự nào trong `< > / \ " : ; ? * | , =` hay dấu nháy ngược: chỉ nhấn Enter hoặc một tên như vậy sẽ báo <Message id="invalidNewBlockName" /> và hỏi lại. Một tên mà bản vẽ đã có, bất kể chữ hoa hay thường, sẽ hỏi có định nghĩa lại khối đó không, <Keyword id="Yes" /> hoặc <Keyword id="No" /> (mặc định, kết thúc lệnh).

## Options

### ?

Liệt kê các khối trong bản vẽ: lệnh hỏi cần liệt kê khối nào, mặc định `*` cho tất cả hoặc một tên có ký tự đại diện, ghi các tên khớp và số lượng mỗi loại, rồi kết thúc. Khối vô danh, như khối của một dãy, được đếm, không bao giờ được ghi tên.

## Missing

Hộp thoại Block Definition của AutoCAD: BLOCK hỏi tại dòng lệnh. Tại điểm cơ sở, các lựa chọn Annotative và Mode (Retain, Delete): các đối tượng luôn được chuyển thành tham chiếu. ATTREQ 0, bỏ qua hộp nhập giá trị thuộc tính, và ATTSYNC, ATTREDEF, BATTMAN và BATTORDER: một khối được định nghĩa lại để nguyên thuộc tính của các tham chiếu, như AutoCAD. ByBlock: một đối tượng bên trong khối không thể lấy màu, kiểu đường hay độ dày nét của chính tham chiếu, như một đối tượng vẽ ByBlock trong AutoCAD. Trong một UCS bị xoay, AutoCAD 2027 di chuyển các đối tượng nó chuyển đổi; ở đây chúng nằm yên tại chỗ cũ, có chủ ý.

## Questions

### Lệnh tắt tạo block trong CAD là gì?

`B`, rồi Enter hoặc Space. Trong AutoCAD nó mở hộp thoại Block Definition; ở đây nó hỏi tại dòng lệnh, như `-B` (<Command id="-BLOCK" />). `_BLOCK` dùng được trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách tạo block trong CAD?

Gõ `B`, một tên, rồi chọn điểm cơ sở — một góc, hoặc trung điểm của cạnh mà khối sẽ đặt lên — và chọn các đối tượng. Enter định nghĩa khối và biến các đối tượng thành một tham chiếu đến nó. Nhóm đối tượng đã chọn trước khi chạy lệnh cũng được lấy, sau điểm cơ sở.

### Cách định nghĩa lại một block?

Chạy BLOCK với tên của khối và trả lời <Keyword id="Yes" />, rồi cho điểm cơ sở và chọn các đối tượng mới: mọi tham chiếu đến khối hiện định nghĩa mới. Các đối tượng không được chứa một tham chiếu đến chính khối đó; nhóm như vậy bị từ chối và lệnh kết thúc.

### Cách tạo block có thuộc tính?

Định nghĩa các thuộc tính trước bằng <Command id="ATTDEF" />, rồi chọn chúng cùng các đối tượng khác: chúng được đưa vào khối theo thứ tự bạn chọn. Tham chiếu thay thế chúng mở một hộp có một ô cho mỗi thuộc tính, ghi theo câu nhắc và điền sẵn giá trị mặc định: Enter áp dụng các giá trị, Escape giữ giá trị mặc định.

### Cách phá block trong CAD?

<Command id="EXPLODE" /> biến một tham chiếu trở lại thành các đối tượng nó hiển thị, mỗi lần một cấp lồng nhau, mỗi đối tượng trên lớp riêng và với màu riêng của nó. Thuộc tính trở lại thành định nghĩa của chúng; các giá trị bị bỏ.
