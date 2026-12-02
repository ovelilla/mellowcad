---
title: "Lệnh DIMALIGNED (kích thước xiên) trong AutoCAD"
metaTitle: "Lệnh DIMALIGNED (DAL) ghi kích thước xiên"
description: "Cách lệnh DIMALIGNED (DAL) ghi kích thước cạnh xiên, từng dòng nhắc: hai gốc hoặc một đối tượng, rồi đường kích thước song song. Dùng thử miễn phí."
figure: "Cạnh xiên của một tam giác được ghi kích thước theo chiều dài: hai đầu của cạnh, rồi vị trí đường kích thước."
sourceHash: "243f7657ed7d"
---

Lệnh DIMALIGNED (ghi kích thước xiên) đo khoảng cách thực giữa hai điểm: đường kích thước chạy song song với đường đi qua chúng, ở bất kỳ góc nào, còn <Command id="DIMLINEAR" /> chỉ đo theo X hoặc Y. Các dòng nhắc giống của <Command id="DIMLINEAR" />: gốc đường gióng thứ nhất và thứ hai, hoặc Enter rồi chọn một đoạn thẳng, cung tròn hay phân đoạn đa tuyến để lấy hai đầu của nó, sau đó vị trí đường kích thước, ở phía nào cũng được. Chọn một đường tròn thì được đường kính đi qua điểm đã chọn. Dòng lệnh báo giá trị đo, và lệnh kết thúc.

## Options

### Text

Hỏi chữ sẽ ghi thay cho giá trị đo, giá trị này được đề xuất làm mặc định: Enter giữ giá trị đo. Trong chữ bạn gõ, `<>` thay cho giá trị đo.

### Angle

Hỏi góc của chữ, chữ khi đó được vẽ theo góc này thay vì dọc theo đường kích thước. 0 đưa chữ về lại dọc theo đường.

## Missing

Mtext: chữ kích thước chỉ có một dòng, đặt bằng <Keyword id="Text" /> tại dòng lệnh, không bao giờ trong trình soạn thảo văn bản. Với góc đặt bằng <Keyword id="Angle" />, AutoCAD đặt chữ vào giữa đường kích thước; ở đây chữ vẫn nằm phía trên, như khi không có góc. Kích thước không liên kết: nó không đi theo đối tượng mà nó đo.

## Questions

### Lệnh tắt của DIMALIGNED trong CAD là gì?

`DAL`, hoặc `DIMALI`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMALIGNED` trong AutoCAD ở mọi ngôn ngữ.

### DIMLINEAR và DIMALIGNED khác nhau thế nào?

Trên một cạnh xiên, <Command id="DIMLINEAR" /> cho chiều rộng hoặc chiều cao của cạnh, vì đường kích thước của nó nằm ngang hoặc thẳng đứng; DIMALIGNED cho chiều dài của cạnh, với đường kích thước song song với cạnh. Trên một cạnh dọc theo X hoặc Y, cả hai cho cùng một số.

### Cách ghi kích thước đường xiên trong CAD?

Dùng DIMALIGNED: nhấn Enter tại dòng nhắc đầu tiên, chọn đường đó và đặt kích thước ở phía bạn muốn. Hoặc chọn hai đầu của nó, với truy bắt Điểm cuối để các gốc chính xác.

### Cách sửa số kích thước (dim) thành chữ tùy ý?

Chọn <Keyword id="Text" /> trước khi đặt kích thước và gõ chữ: `<>` thay cho giá trị đo, nên `<> mm` ghi giá trị đo kèm đơn vị theo sau, và Enter khi chưa gõ gì chỉ giữ giá trị đo. Sau khi đặt, hàng “Văn bản thay thế” trong bảng Thuộc tính thay đổi nó.
