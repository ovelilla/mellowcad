---
title: "Lệnh LAYER (quản lý lớp) trong AutoCAD"
metaTitle: "Lệnh LAYER (LA) trong CAD: cách dùng layer"
description: "Lệnh LAYER (LA): các cột của Trình quản lý thuộc tính lớp, Mới, Xóa và Đặt hiện hành, và Bật, Khóa tác động lên đối tượng ra sao. Dùng thử miễn phí."
figure: "Ba lớp, mỗi lớp được đặt hiện hành trước khi vẽ lên nó: tường màu trắng, cửa màu vàng, trục màu đỏ với kiểu đường Center."
sourceHash: "e195245adf85"
---

Lệnh LAYER mở Trình quản lý thuộc tính lớp (Layer Properties Manager), nơi tạo, đặt tên và thiết lập các lớp (layer) của bản vẽ. Như trong AutoCAD, đây là một bảng, không phải hộp thoại: nó vẫn mở trong khi bạn vẽ, nổi trên bản vẽ hoặc gắn vào một bên, cho đến khi <Command id="LAYERCLOSE" /> đóng nó, và khi nhập kèm dấu nháy đơn ở đầu trong một lệnh khác, nó mở ra mà không kết thúc lệnh đó. Mọi đối tượng đều nằm trên một lớp, và màu, kiểu đường, độ dày nét của nó, khi là ByLayer, là của lớp. Đối tượng mới được đặt trên lớp hiện hành.

Mỗi lớp là một hàng, theo thứ tự cột của AutoCAD: Trạng thái, có dấu kiểm ở lớp hiện hành, rồi Tên, Bật, Khóa, Màu, Kiểu đường và Độ dày nét; các hàng được sắp xếp theo tên, và dòng trạng thái bên dưới đếm số lớp. Mới thêm một lớp có màu, kiểu đường và độ dày nét của lớp đang chọn, tên của nó mở sẵn để nhập, và giữ nguyên lớp hiện hành. Đặt hiện hành, hoặc nhấp đúp vào một hàng, làm cho lớp đó thành lớp hiện hành. Nhấp vào tên của lớp đang chọn, hoặc nhấn F2, để đổi tên; một tên đang được dùng hoặc có ký tự AutoCAD không cho phép bị từ chối, và lớp 0 cũng không đổi tên được. Xóa loại bỏ một lớp, nhưng không bao giờ xóa lớp 0, lớp hiện hành hoặc lớp có chứa đối tượng: hộp thoại Lớp - Không xóa được (Layer - Not Deleted) như của AutoCAD cho biết lớp nào. Mỗi thay đổi trong trình quản lý là một bước mà U hoàn tác, các thay đổi liên tiếp được gộp lại. Dùng bàn phím trong trình quản lý, Alt+N, Alt+D và Alt+C là Mới, Xóa và Đặt hiện hành, như chú giải công cụ của chúng ghi, và các phím mũi tên di chuyển qua các hàng và ô. Trên dòng lệnh, -LAYER làm việc tương tự mà không cần bảng, với các dòng nhắc của AutoCAD, cả trong script.

## Missing

LAYDEL và các công cụ khác của nhóm Lớp: Make Object's Layer Current, Match Layer, Layer Previous và các công cụ còn lại, cùng các biểu tượng Bật, Đóng băng và Khóa trong danh sách thả xuống của nhóm. Không thể đóng băng lớp, và trình quản lý không có các cột Đóng băng, In, Độ trong suốt, Kiểu in, Đóng băng VP mới hoặc Mô tả, không sắp xếp lại các cột hoặc sắp xếp theo cột khác, không có bộ lọc lớp, cây hay tìm kiếm, không có trạng thái lớp và không có hộp thoại thiết lập. Bản thân việc chạy LAYER không phải là một bước hoàn tác riêng. Lớp mới được sắp xếp ngay, trong khi AutoCAD hiển thị nó bên dưới lớp đang chọn cho đến khi đổi tên, và độ dày nét của lớp 0 là 0.25 mm, không phải Default. Không nhập được LAYLOCKFADECTL: đối tượng của lớp bị khóa luôn được làm mờ một nửa.

## Questions

### Lệnh tắt của LAYER trong CAD là gì?

`LA`, rồi Enter hoặc Space; `DDLMODES` cũng được, và `_LAYER` trong AutoCAD ở mọi ngôn ngữ. Lệnh mở Trình quản lý thuộc tính lớp, và <Command id="LAYERCLOSE" /> đóng nó.

### Cách chuyển đối tượng sang lớp khác trong CAD?

Chọn đối tượng, rồi chọn lớp trong danh sách thả xuống Lớp của thanh Ribbon (tab Trang chủ): đối tượng chuyển sang lớp đó trong một bước hoàn tác, và lớp hiện hành giữ nguyên. Hàng Lớp của bảng Thuộc tính cũng làm được như vậy. Khi không chọn gì, danh sách thả xuống đặt lớp được chọn làm lớp hiện hành.

### Cách xóa layer trong CAD?

Chọn lớp đó trong Trình quản lý thuộc tính lớp và nhấn Delete. Không xóa được lớp 0, lớp hiện hành và lớp có chứa đối tượng, kể cả trong một định nghĩa khối: trước tiên hãy xóa hoặc chuyển các đối tượng của nó và đặt một lớp khác làm lớp hiện hành.

### Tắt layer và khóa layer khác nhau thế nào?

Lớp bị tắt sẽ ẩn các đối tượng của nó: không chọn hay truy bắt điểm vào chúng được, và chúng bị bỏ khỏi tập chọn. Đối tượng của lớp bị khóa vẫn hiển thị, mờ đi, và có thể truy bắt điểm và chọn, nhưng không lệnh nào sửa được chúng: lệnh nhận chúng sẽ đếm và loại chúng ra. Tắt lớp hiện hành thì được hỏi trước, như trong AutoCAD.

### Cách tạo layer mới trong CAD?

Nhấn Mới trong Trình quản lý thuộc tính lớp và nhập tên: lớp mới lấy màu, kiểu đường và độ dày nét của lớp đang chọn, mà bạn có thể đổi trong hàng của nó. Đặt nó làm hiện hành để vẽ lên nó.
