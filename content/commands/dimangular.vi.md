---
title: "Lệnh DIMANGULAR (kích thước góc) trong AutoCAD"
metaTitle: "Lệnh DIMANGULAR (DAN) ghi kích thước góc"
description: "Cách lệnh DIMANGULAR (DAN) đo góc: hai đoạn thẳng, một cung tròn, một đường tròn hoặc ba điểm, rồi vị trí cung kích thước. Dùng thử miễn phí trên trình duyệt."
figure: "Hai đoạn thẳng gặp nhau ở góc 30 độ: chọn từng đoạn, rồi đặt cung kích thước giữa chúng."
sourceHash: "840b14037eda"
---

Lệnh DIMANGULAR (ghi kích thước góc) ghi kích thước một góc với một cung làm đường kích thước. Thứ bạn chọn đầu tiên quyết định phần còn lại, như trong AutoCAD: một đoạn thẳng thì lệnh hỏi đoạn thẳng thứ hai, kể cả hai phân đoạn của cùng một đa tuyến; một cung tròn được đo từ đầu này đến đầu kia quanh tâm của nó; một đường tròn, từ điểm bạn chọn trên nó đến điểm thứ hai bạn chỉ định; còn Enter thì hỏi đỉnh góc, rồi hai điểm cuối của góc. Sau đó đặt cung: vị trí bạn đặt quyết định góc được đo. Giữa hai đoạn thẳng, đó là góc nào trong bốn góc chúng tạo ra chứa vị trí ấy; trường hợp khác, đó là góc đã cho hoặc, khi đặt ra ngoài hai cạnh, góc lớn hơn 180° phía bên kia. Dòng lệnh báo giá trị đo bằng độ, và lệnh kết thúc.

## Options

### Text

Hỏi chữ sẽ ghi thay cho giá trị đo, giá trị này được đề xuất làm mặc định: Enter giữ giá trị đo. Trong chữ bạn gõ, `<>` thay cho giá trị đo.

### Angle

Hỏi góc của chữ, chữ khi đó được vẽ theo góc này thay vì dọc theo cung kích thước. 0 đưa chữ về lại dọc theo cung.

## Missing

Mtext: chữ kích thước chỉ có một dòng, đặt bằng <Keyword id="Text" /> tại dòng lệnh. Quadrant, lựa chọn khóa kích thước vào một góc để chữ có thể nằm ngoài góc đó. Đơn vị góc khác độ thập phân (DIMAUNIT). Kích thước góc không thể nối tiếp hay giãn cách: <Command id="DIMCONTINUE" />, <Command id="DIMBASELINE" /> và <Command id="DIMSPACE" /> chỉ nhận kích thước thẳng và xiên. Không chọn được đoạn thẳng hay cung tròn nằm trong một tham chiếu khối. Giữa hai đoạn thẳng, kích thước giữ các điểm nơi cung của nó gặp chúng, không giữ các đoạn thẳng: khi bị di chuyển về sau, cung của nó giữ các đường gióng từ các điểm đó, còn AutoCAD đo lại theo các đoạn thẳng. Kích thước không liên kết: nó không đi theo các đối tượng mà nó đo.

## Questions

### Lệnh tắt của DIMANGULAR trong CAD là gì?

`DAN`, hoặc `DIMANG`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIMANGULAR` trong AutoCAD ở mọi ngôn ngữ.

### Cách ghi kích thước góc lớn hơn 180 độ?

Nhấn Enter tại dòng nhắc đầu tiên, chỉ định đỉnh và hai điểm cuối, rồi đặt cung ra ngoài góc giữa chúng: lệnh đo góc lớn hơn 180°, tức 360° trừ góc kia. Cung tròn hay đường tròn cũng vậy. Giữa hai đoạn thẳng, góc luôn nhỏ hơn 180°.

### Cách ghi kích thước góc của một cung tròn?

Chọn cung tại dòng nhắc đầu tiên: tâm của nó là đỉnh và hai đầu là gốc các đường gióng, nên câu hỏi tiếp theo đã là vị trí đặt kích thước.

### Vì sao DIMANGULAR báo hai đường song song?

Hai đoạn thẳng song song, hoặc cùng một đoạn được chọn hai lần, không tạo thành góc: <Message id="dimLinesParallel" />, và lệnh kết thúc.

### Cách chỉnh số chữ số thập phân của kích thước góc?

Trong kiểu kích thước: <Command id="DIMSTYLE" /> (`D`) mở Trình quản lý kiểu kích thước, nơi độ chính xác góc ở tab “Đơn vị chính” đặt số chữ số này, 0 trong ISO-25. Mọi kích thước góc thuộc kiểu đó đều theo.
