---
title: "Lệnh DIMBASELINE (kích thước song song) trong AutoCAD"
metaTitle: "Lệnh DIMBASELINE (DBA): kích thước song song"
description: "Cách lệnh DIMBASELINE (DBA) xếp kích thước song song từ một đường gióng gốc, từng dòng nhắc: gốc tiếp theo, Select và Undo. Dùng thử miễn phí trên trình duyệt."
figure: "Một biên dạng bậc được ghi kích thước 30 từ cạnh trái, rồi 70 và 100 từ cùng cạnh đó, mỗi kích thước xa ra thêm một bậc."
sourceHash: "619fc0d438e9"
---

Lệnh DIMBASELINE (ghi kích thước song song) vẽ các kích thước cùng đo từ một đường gióng, đường gốc: mỗi kích thước đi từ đường gióng thứ nhất của kích thước trước đó đến điểm tiếp theo bạn chỉ định, đường kích thước của nó xa ra thêm một bậc. Lệnh bắt đầu từ kích thước thẳng hoặc xiên được tạo gần nhất kể từ khi mở bản vẽ, nên thường dùng sau <Command id="DIMLINEAR" /> hoặc <Command id="DIMALIGNED" />; nếu không có, lệnh hỏi bắt đầu từ kích thước nào. Dòng lệnh báo từng giá trị đo khi kích thước được tạo. Enter tại dòng nhắc gốc chọn <Keyword id="Select" />, và Enter tại đó kết thúc lệnh, như Esc.

Mỗi bậc bằng khoảng cách song song của kiểu kích thước hiện hành, 3.75 trong ISO-25, nhân với tỷ lệ tổng thể của kích thước gốc. Như trong AutoCAD, mỗi kích thước mới đo theo hướng của kích thước gốc, và lấy kiểu kích thước và lớp của kích thước gốc, với màu, kiểu đường và độ dày nét hiện hành.

## Options

### Select

Hỏi kích thước gốc: chọn một kích thước thẳng hoặc xiên, gần đường gióng sẽ đo từ đó. Gõ một điểm tại đó cũng là chọn. Kích thước bán kính hoặc đường kính bị từ chối với <Message id="associativeDimensionRequired" />, và câu hỏi được lặp lại.

### Undo

Hoàn tác kích thước vừa tạo và tiếp tục từ kích thước trước đó, bao nhiêu lần tùy số kích thước đã tạo. Khi không còn kích thước nào, lệnh trả lời <Message id="commandCompletelyUndone" /> và dòng nhắc vẫn giữ nguyên.

## Missing

Kích thước không liên kết: các kích thước không đi theo đối tượng mà chúng đo. Kích thước góc không thể làm kích thước gốc: AutoCAD nhận kích thước góc vừa tạo hoặc được chọn; ở đây, nếu nó là kích thước vừa tạo, lệnh hỏi một kích thước, còn nếu được chọn thì nó bị từ chối như kích thước bán kính. Kích thước tọa độ (ordinate) chưa có.

## Questions

### Lệnh tắt của DIMBASELINE trong CAD là gì?

`DBA`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMBASELINE` trong AutoCAD ở mọi ngôn ngữ.

### Cách chỉnh khoảng cách giữa các kích thước song song?

Đó là khoảng cách song song của kiểu kích thước: <Command id="DIMSTYLE" /> (`D`) mở Trình quản lý kiểu kích thước, nơi giá trị này nằm ở tab “Đường”, như trong AutoCAD. Các kích thước đã vẽ giữ nguyên vị trí; <Command id="DIMSPACE" /> giãn cách lại chúng cho đều.

### Cách bắt đầu từ một kích thước khác?

Nhấn Enter tại dòng nhắc đầu tiên, hoặc chọn <Keyword id="Select" />, rồi chọn kích thước gần đường gióng sẽ đo từ đó: mọi kích thước mới đều bắt đầu từ đó.

### DIMBASELINE và DIMCONTINUE khác nhau thế nào?

DIMBASELINE đo mọi kích thước từ cùng một đường gióng, mỗi kích thước trên một đường xa hơn. <Command id="DIMCONTINUE" /> đặt chúng nối tiếp nhau trên một đường, mỗi kích thước bắt đầu từ chỗ kích thước trước kết thúc.
