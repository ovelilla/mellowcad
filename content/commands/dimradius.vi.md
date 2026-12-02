---
title: "Lệnh DIMRADIUS (kích thước bán kính) trong AutoCAD"
metaTitle: "Lệnh DIMRADIUS (DRA) ghi bán kính trong CAD"
description: "Cách lệnh DIMRADIUS (DRA) ghi kích thước đường tròn, cung tròn hoặc góc bo: chọn đường cong, rồi đặt chữ R trong hoặc ngoài. Dùng thử miễn phí trên trình duyệt."
figure: "Góc bo của một tấm được ghi kích thước bên ngoài và lỗ của nó bên trong: chọn từng đường cong, rồi đặt chữ."
sourceHash: "6b1cdea584be"
---

Lệnh DIMRADIUS (ghi kích thước bán kính) ghi bán kính của một đường tròn, cung tròn hoặc phân đoạn cung của đa tuyến. Chọn đường cong, và dòng lệnh báo ngay giá trị đo; sau đó đặt kích thước, và lệnh kết thúc. Như trong AutoCAD, chữ của nó là bán kính sau chữ R, trên một đường theo phương bán kính kết thúc bằng một mũi tên trên đường cong, bên trong hoặc bên ngoài đường cong tùy chỗ bạn đặt. Bên ngoài, đường này kéo tiếp qua đường cong đến tâm, như ISO-25 vẽ.

## Options

### Text

Hỏi chữ sẽ ghi thay cho giá trị đo, giá trị này được đề xuất làm mặc định: Enter giữ giá trị đo. Trong chữ bạn gõ, `<>` thay cho giá trị đo kèm chữ R, nên `<> TYP` ghi `R10 TYP` cho bán kính 10.

### Angle

Hỏi góc của chữ, chữ khi đó được vẽ theo góc này, điểm giữa của chữ nằm trên đường, và đường dừng lại tại chữ. 0 đưa chữ về lại dọc theo đường.

## Missing

Mtext: chữ kích thước chỉ có một dòng, đặt bằng <Keyword id="Text" /> tại dòng lệnh, không bao giờ trong trình soạn thảo văn bản. Trên một cung tròn, mũi tên nằm giữa hai đầu cung, còn AutoCAD vẽ đường gióng cung đến kích thước đặt ra ngoài hai đầu đó. Không chọn được đường cong nằm trong tham chiếu khối. Đường tâm của kiểu (kích thước dấu tâm âm) không được vẽ, và các thiết lập của kiểu cho chữ nằm ngoài đường cong không có: chữ luôn chạy dọc theo đường, không có đoạn ngang, như ISO-25 vẽ. Kích thước không liên kết: nó không đi theo đường cong mà nó đo.

## Questions

### Lệnh tắt của DIMRADIUS trong CAD là gì?

`DRA`, hoặc `DIMRAD`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMRADIUS` trong AutoCAD ở mọi ngôn ngữ.

### Cách ghi kích thước góc bo tròn?

Chọn đường bo: một góc bo là một cung tròn, hoặc một phân đoạn cung của đa tuyến, như các góc mà <Command id="RECTANG" /> bo bằng lựa chọn <Keyword command="RECTANG" id="Fillet" />, và DIMRADIUS nhận cả hai.

### Vì sao không chọn được đối tượng để ghi kích thước?

DIMRADIUS nhận đường tròn, cung tròn hoặc phân đoạn cung của đa tuyến, kể cả trên lớp bị khóa. Đối tượng khác, kể cả elip, thì lệnh báo <Message id="notCircleOrArc" /> và hỏi lại; đường cong nằm trong tham chiếu khối chưa chọn được.

### Cách thêm TYP vào kích thước bán kính?

Chọn <Keyword id="Text" /> trước khi đặt kích thước và gõ `<> TYP`: `<>` là giá trị đo kèm chữ R, nên kích thước ghi `R10 TYP`. Sau khi đặt, hàng “Văn bản thay thế” trong bảng Thuộc tính thay đổi nó.
