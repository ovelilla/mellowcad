---
title: "Lệnh ID trong AutoCAD"
metaTitle: "Lệnh ID trong CAD: xem tọa độ một điểm"
description: "Lệnh ID trong AutoCAD: chọn hoặc truy bắt một điểm, đọc X, Y, Z của nó theo UCS hiện hành trên dòng lệnh, cả khi đang trong lệnh khác. Dùng thử miễn phí."
figure: "ID với truy bắt điểm Tâm trên lỗ của một tấm: X, Y và Z của tâm."
sourceHash: "3f6bc32d12e5"
---

Lệnh ID ghi tọa độ của một điểm. Tại `Specify point:`, nhấp chọn điểm, truy bắt điểm hoặc nhập nó, và ID ghi X, Y và Z của điểm trên một dòng ở dòng lệnh, rồi kết thúc. Các giá trị tính theo UCS hiện hành, với độ chính xác của bản vẽ. Khi dùng truy bắt điểm, Z là cao độ của đối tượng tại điểm đó; nếu không, Z là cao độ của mặt phẳng cao độ. Enter kết thúc lệnh mà không ghi gì, và các đối tượng đã chọn trước khi chạy ID bị bỏ chọn khi lệnh bắt đầu. Nhập kèm dấu nháy đơn, `'ID`, lệnh chạy bên trong một lệnh khác, và lệnh đó tiếp tục sau khi ID xong.

## Questions

### Lệnh ID trong AutoCAD dùng để làm gì?

Nó cho biết một điểm nằm ở đâu: X, Y và Z, theo UCS hiện hành. Nó không vẽ và không thay đổi gì.

### Cách xem tọa độ một điểm trong CAD?

Nhập `ID`, rồi nhấp vào điểm với truy bắt điểm Điểm cuối hoặc Tâm, để điểm rơi đúng vào đó. Tọa độ được ghi ở dòng lệnh.

### Cách xem tọa độ Z của một điểm?

Truy bắt vào điểm đó bằng truy bắt điểm: ID ghi Z của đối tượng tại đó. Một cú nhấp thường cho Z của mặt phẳng cao độ, bằng 0 trừ khi ELEVATION hoặc UCS nâng nó lên.

### Vì sao lệnh ID hiện tọa độ không như mong đợi?

ID đọc theo UCS hiện hành. Nếu UCS đã bị dời hoặc xoay, các số được đo từ gốc của nó theo các trục của nó: dùng <Command id="UCS" /> World để đọc tọa độ thế giới.
