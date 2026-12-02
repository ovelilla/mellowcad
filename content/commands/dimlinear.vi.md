---
title: "Ghi kích thước trong AutoCAD: lệnh DIMLINEAR"
metaTitle: "Lệnh ghi kích thước trong CAD: DIMLINEAR (DLI)"
description: "Cách lệnh DIMLINEAR (DLI) ghi kích thước, từng dòng nhắc: hai gốc hoặc một đối tượng, rồi đường kích thước nằm ngang hoặc thẳng đứng. Dùng thử miễn phí."
figure: "Một hình chữ nhật được ghi kích thước hai lần: cạnh trên theo hai góc của nó, cạnh phải bằng Enter rồi chọn cạnh đó."
sourceHash: "711a0bfcb4de"
---

Lệnh DIMLINEAR (ghi kích thước thẳng) đo khoảng cách giữa hai điểm theo X hoặc theo Y và vẽ nó thành một kích thước: hai đường gióng, một đường kích thước có mũi tên, và giá trị đo phía trên. Bạn chỉ định gốc đường gióng thứ nhất và thứ hai, rồi vị trí đường kích thước, và vị trí đặt quyết định hướng, như trong AutoCAD: đặt phía trên hoặc phía dưới hai điểm thì lệnh đo theo phương ngang, đặt bên cạnh thì đo theo phương đứng. Hoặc nhấn Enter tại dòng nhắc đầu tiên và chọn một đoạn thẳng, cung tròn, phân đoạn đa tuyến hoặc đường tròn: hai đầu của nó, hoặc đường kính của đường tròn, là các gốc. Dòng lệnh khi đó báo giá trị đo, và lệnh kết thúc.

Kích thước được vẽ theo kiểu kích thước hiện hành, ISO-25 trong bản vẽ mới: dấu phẩy thập phân và không có số 0 thừa ở cuối, như bản vẽ hệ mét của AutoCAD ghi. <Command id="DIMHORIZONTAL" />, <Command id="DIMVERTICAL" /> và <Command id="DIMROTATED" />, chỉ chạy bằng cách gõ, là DIMLINEAR cố định theo một hướng.

## Options

### Text

Hỏi chữ sẽ ghi thay cho giá trị đo, giá trị này được đề xuất làm mặc định: Enter giữ giá trị đo. Trong chữ bạn gõ, `<>` thay cho giá trị đo, nên `<> mm` ghi giá trị đo kèm đơn vị theo sau.

### Angle

Hỏi góc của chữ, chữ khi đó được vẽ theo góc này thay vì dọc theo đường kích thước. 0 đưa chữ về lại dọc theo đường.

### Horizontal

Đo theo X dù bạn đặt đường kích thước ở đâu, đường này luôn nằm ngang; dòng nhắc khi đó chỉ còn <Keyword id="Text" /> và <Keyword id="Angle" />.

### Vertical

Đo theo Y dù bạn đặt đường kích thước ở đâu, đường này luôn thẳng đứng.

### Rotated

Hỏi góc của đường kích thước, mặc định `0`, và đo khoảng cách giữa các gốc theo hướng đó. Trên một cạnh xiên, chính góc của cạnh cho chiều dài của nó, như <Command id="DIMALIGNED" />.

## Missing

Mtext: chữ kích thước chỉ có một dòng, đặt bằng <Keyword id="Text" /> tại dòng lệnh, không bao giờ trong trình soạn thảo văn bản. Với góc đặt bằng <Keyword id="Angle" />, AutoCAD đặt chữ vào giữa đường kích thước; ở đây chữ vẫn nằm phía trên, như khi không có góc. Kích thước không liên kết: nó không đi theo đối tượng mà nó đo.

## Questions

### Lệnh tắt của DIMLINEAR trong CAD là gì?

`DLI`, hoặc `DIMLIN`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMLINEAR` trong AutoCAD ở mọi ngôn ngữ.

### Các lệnh ghi kích thước (dim) trong CAD gồm những lệnh nào?

<Command id="DIMLINEAR" /> cho khoảng cách ngang và đứng, <Command id="DIMALIGNED" /> cho khoảng cách dọc theo cạnh xiên, <Command id="DIMRADIUS" /> và <Command id="DIMDIAMETER" /> cho cung tròn và đường tròn, <Command id="DIMANGULAR" /> cho góc, <Command id="DIMCONTINUE" /> và <Command id="DIMBASELINE" /> cho chuỗi kích thước, <Command id="DIMSPACE" /> để giãn đều khoảng cách giữa chúng và <Command id="DIMSTYLE" /> cho hình thức của chúng. Lệnh DIM của AutoCAD, tạo mọi loại kích thước từ một dòng nhắc, và QDIM, ghi kích thước nhiều đối tượng cùng lúc, chưa có trong MellowCAD.

### Vì sao kích thước không thay đổi theo đối tượng khi sửa?

Kích thước của MellowCAD chưa liên kết, như <Message id="nonAssociativeDimension" /> cho biết: kích thước giữ các điểm đã được chỉ định. Hãy kéo giãn cả hai cùng lúc: bao cả đầu mút bạn di chuyển và gốc kích thước ở đó trong cùng một cửa sổ cắt của <Command id="STRETCH" />, và giá trị đo được tính lại; hoặc kéo grip của gốc đến vị trí mới.

### Cách chỉnh cỡ chữ và mũi tên kích thước trong CAD?

Trong kiểu kích thước, như trong AutoCAD: <Command id="DIMSTYLE" /> (`D`) mở Trình quản lý kiểu kích thước. Chiều cao chữ, cỡ mũi tên, tỷ lệ tổng thể và số chữ số thập phân của kiểu hiện hành được đặt ở đó, và mọi kích thước thuộc kiểu đó đều theo.
