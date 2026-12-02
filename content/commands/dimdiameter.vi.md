---
title: "Lệnh DIMDIAMETER (kích thước đường kính) trong AutoCAD"
metaTitle: "Lệnh DIMDIAMETER (DDI) ghi đường kính trong CAD"
description: "Cách lệnh DIMDIAMETER (DDI) ghi đường kính đường tròn hoặc cung tròn, từng dòng nhắc: chọn nó, rồi đặt kích thước trong hoặc ngoài. Dùng thử miễn phí."
figure: "Một đường tròn lớn ghi kích thước bên trong và một đường tròn nhỏ bên ngoài: chọn từng đường tròn, rồi đặt chữ."
sourceHash: "76537f5f9854"
---

Lệnh DIMDIAMETER (ghi kích thước đường kính) ghi đường kính của một đường tròn, cung tròn hoặc phân đoạn cung của đa tuyến, với các dòng nhắc của <Command id="DIMRADIUS" />: chọn đường cong, và dòng lệnh báo ngay giá trị đo; sau đó đặt kích thước, và lệnh kết thúc. Chữ của nó là đường kính sau ký hiệu đường kính. Đặt bên trong đường tròn, một đường chạy từ chữ đến một mũi tên trên chu vi; đặt bên ngoài, đường này cắt ngang đường tròn từ chu vi bên này sang chu vi bên kia, mũi tên phía xa chĩa ngược vào trong từ một đoạn ngắn, như ISO-25 vẽ.

## Options

### Text

Hỏi chữ sẽ ghi thay cho giá trị đo, giá trị này được đề xuất làm mặc định: Enter giữ giá trị đo. Trong chữ bạn gõ, `<>` thay cho giá trị đo kèm ký hiệu, nên `<> THRU` ghi đường kính kèm THRU theo sau.

### Angle

Hỏi góc của chữ, chữ khi đó được vẽ theo góc này, điểm giữa của chữ nằm trên đường, và đường dừng lại tại chữ. 0 đưa chữ về lại dọc theo đường.

## Missing

Mtext: chữ kích thước chỉ có một dòng, đặt bằng <Keyword id="Text" /> tại dòng lệnh, không bao giờ trong trình soạn thảo văn bản. Ký hiệu được vẽ là Ø, còn AutoCAD ghi ∅: phông chữ bản vẽ không có ∅. Trên một cung tròn, các mũi tên nằm giữa hai đầu cung, còn AutoCAD vẽ đường gióng cung. Như với <Command id="DIMRADIUS" />, không chọn được đường cong nằm trong tham chiếu khối, đường tâm của kiểu không được vẽ và các thiết lập của kiểu cho chữ nằm ngoài đường cong không có. Kích thước không liên kết: nó không đi theo đường cong mà nó đo.

## Questions

### Lệnh tắt của DIMDIAMETER trong CAD là gì?

`DDI`, hoặc `DIMDIA`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMDIAMETER` trong AutoCAD ở mọi ngôn ngữ.

### Cách ghi kích thước một lỗ nhỏ?

Đặt chữ ra ngoài đường tròn: đường kích thước khi đó cắt ngang lỗ với một mũi tên mỗi bên, và chữ nằm tách khỏi lỗ. Bên trong, chữ cần đủ chỗ trong đường tròn.

### DIMDIAMETER có ghi kích thước cung tròn được không?

Có: một cung tròn hoặc phân đoạn cung của đa tuyến, như một đường tròn, và lệnh báo đường kính của đường tròn chứa cung. Đối tượng khác thì lệnh báo <Message id="notCircleOrArc" /> và hỏi lại.

### Cách thêm THRU hoặc ghi chú vào kích thước đường kính?

Chọn <Keyword id="Text" /> trước khi đặt kích thước và gõ `<> THRU`: `<>` là giá trị đo kèm ký hiệu. Sau khi đặt, hàng “Văn bản thay thế” trong bảng Thuộc tính thay đổi nó.
