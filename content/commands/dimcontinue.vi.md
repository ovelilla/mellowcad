---
title: "Lệnh DIMCONTINUE (kích thước nối tiếp) trong AutoCAD"
metaTitle: "Lệnh DIMCONTINUE (DCO): kích thước nối tiếp"
description: "Cách lệnh DIMCONTINUE (DCO) ghi chuỗi kích thước nối tiếp từ kích thước cuối, từng dòng nhắc: gốc tiếp theo, Select và Undo. Dùng thử miễn phí trên trình duyệt."
figure: "Một biên dạng bậc được ghi kích thước 30, rồi nối tiếp 40 và 30 trên cùng đường: hai gốc, rồi Enter hai lần."
sourceHash: "11fa474694fd"
---

Lệnh DIMCONTINUE (ghi kích thước nối tiếp) vẽ một chuỗi kích thước nối tiếp nhau: mỗi kích thước bắt đầu tại đường gióng thứ hai của kích thước trước và đo đến điểm tiếp theo bạn chỉ định, trên cùng một đường kích thước. Lệnh nối tiếp kích thước thẳng hoặc xiên được tạo gần nhất kể từ khi mở bản vẽ, nên thường dùng sau <Command id="DIMLINEAR" /> hoặc <Command id="DIMALIGNED" />; nếu không có, lệnh hỏi nối tiếp kích thước nào. Dòng lệnh báo từng giá trị đo khi kích thước được tạo. Enter tại dòng nhắc gốc chọn <Keyword id="Select" />, và Enter tại đó kết thúc lệnh, như Esc.

Như trong AutoCAD, mỗi kích thước mới đo theo hướng của kích thước gốc, và lấy kiểu kích thước và lớp của kích thước gốc, với màu, kiểu đường và độ dày nét hiện hành.

## Options

### Select

Hỏi kích thước để nối tiếp: chọn một kích thước thẳng hoặc xiên, gần đường gióng sẽ nối tiếp từ đó. Gõ một điểm tại đó cũng là chọn. Kích thước bán kính hoặc đường kính bị từ chối với <Message id="associativeDimensionRequired" />, và câu hỏi được lặp lại.

### Undo

Hoàn tác kích thước cuối của chuỗi và tiếp tục từ kích thước trước đó, bao nhiêu lần tùy số kích thước đã tạo. Khi không còn kích thước nào, lệnh trả lời <Message id="commandCompletelyUndone" /> và dòng nhắc vẫn giữ nguyên.

## Missing

Kích thước không liên kết: chuỗi kích thước không đi theo đối tượng mà nó đo. Không nối tiếp được kích thước góc: AutoCAD nối tiếp kích thước góc vừa tạo hoặc được chọn; ở đây, nếu nó là kích thước vừa tạo, lệnh hỏi một kích thước, còn nếu được chọn thì nó bị từ chối như kích thước bán kính. Kích thước tọa độ (ordinate) chưa có.

## Questions

### Lệnh tắt của DIMCONTINUE trong CAD là gì?

`DCO`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMCONTINUE` trong AutoCAD ở mọi ngôn ngữ.

### DIMCONTINUE và DIMBASELINE khác nhau thế nào?

DIMCONTINUE đặt các kích thước nối tiếp nhau trên một đường, mỗi kích thước bắt đầu từ chỗ kích thước trước kết thúc. <Command id="DIMBASELINE" /> đo tất cả từ cùng một đường gióng, mỗi kích thước trên một đường xa hơn.

### Cách nối tiếp từ một kích thước không phải kích thước cuối?

Nhấn Enter tại dòng nhắc đầu tiên, hoặc chọn <Keyword id="Select" />, rồi chọn kích thước gần đường gióng sẽ nối tiếp từ đó: chuỗi kích thước kéo dài từ đó.

### Vì sao DIMCONTINUE yêu cầu chọn kích thước?

Lệnh không có kích thước nào để nối tiếp: chưa có kích thước thẳng hoặc xiên nào được tạo kể từ khi mở bản vẽ, như AutoCAD sau khi mở một bản vẽ, hoặc kích thước tạo gần nhất là kích thước góc. Hãy chọn kích thước để nối tiếp.
