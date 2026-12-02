---
title: "Lệnh DIST (đo khoảng cách) trong AutoCAD"
metaTitle: "Lệnh DI (DIST) đo khoảng cách trong CAD"
description: "Cách dùng lệnh DIST (DI): khoảng cách giữa hai điểm kèm các góc và số gia X, Y, Z, hoặc chiều dài một chuỗi điểm. Dùng thử miễn phí trên trình duyệt."
figure: "DIST theo đường chéo của tấm 100 x 60: khoảng cách, góc trong mặt phẳng XY và các số gia."
sourceHash: "43624d8b3d78"
---

Lệnh DIST (đo khoảng cách) đo khoảng cách giữa hai điểm. Chọn, truy bắt hoặc gõ điểm thứ nhất và điểm thứ hai, và lệnh ghi tại dòng lệnh khoảng cách, góc trong mặt phẳng XY và góc so với mặt phẳng đó, cùng các số gia theo X, Y và Z, rồi kết thúc. Mỗi điểm được đo đúng vị trí của nó, kể cả Z, nên khoảng cách là khoảng cách thực trong không gian. Enter tại điểm thứ nhất bắt đầu từ điểm được chỉ định gần nhất, và tại điểm thứ hai thì đo ngược về điểm thứ nhất. Các số theo độ chính xác của bản vẽ, còn các góc theo AUPREC.

## Options

### Multiple

<Keyword id="Multiple" /> điểm, tại dòng nhắc thứ hai: một chuỗi điểm thay vì một khoảng, tổng khoảng cách đến lúc đó được ghi trước mỗi điểm tiếp theo và hiển thị phía trên con trỏ, cho đến Enter hoặc <Keyword id="Total" />.

### Arc

Đo dọc theo các cung tròn thay vào đó, với các lựa chọn cung của PLINE: <Keyword id="Angle" />, <Keyword id="Center" />, <Keyword id="Close" />, <Keyword id="Direction" />, <Keyword id="Line" />, <Keyword id="Radius" />, <Keyword id="Second pt" />, <Keyword id="Undo" />. Chiều dài mỗi cung được cộng vào chuỗi.

### Close

Quay về điểm thứ nhất, cộng khoảng cuối cùng đó, ghi tổng và kết thúc.

### Length

Thêm một khoảng có chiều dài bạn gõ, theo hướng của khoảng trước.

### Undo

Hoàn tác điểm cuối cùng của chuỗi.

### Total

Ghi tổng của chuỗi và kết thúc; Enter cũng vậy.

## Missing

MEASUREGEOM, các công cụ đo trên thanh Ribbon, hỏi các dòng nhắc của DIST trong một vòng lặp cùng Radius, Angle, Area, Volume và Quick: ở đây nút “Khoảng cách” trên thanh Ribbon chạy DIST. Tại <Keyword id="Center" /> của lựa chọn Arc, góc ở tâm được đọc bằng độ, còn AutoCAD 2027 đọc một số tại đó là khoảng cách theo hướng con trỏ.

## Questions

### Lệnh tắt của DIST trong CAD là gì?

`DI`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIST` trong AutoCAD ở mọi ngôn ngữ.

### Cách đo khoảng cách trong CAD?

Gõ `DI`, rồi chọn hai điểm, dùng truy bắt điểm để bắt đúng điểm cuối hoặc tâm của đối tượng. Khoảng cách được ghi tại dòng lệnh cùng góc và các số gia.

### Cách đo tổng chiều dài nhiều đoạn?

Tại điểm thứ hai, chọn <Keyword id="Multiple" /> điểm và tiếp tục chọn: tổng khoảng cách đến lúc đó hiện tại mỗi điểm, và Enter ghi tổng.

### Cách đo khoảng cách trong 3D?

Chỉ định các điểm kèm Z, hoặc truy bắt vào đối tượng ở cao độ của chúng: DIST đo khoảng cách thực trong không gian và ghi góc so với mặt phẳng XY và số gia theo Z.

### Vì sao DIST hiển thị ít số thập phân?

Lệnh ghi chiều dài theo độ chính xác của bản vẽ, ở đây là hai chữ số trong bản vẽ mới. Đặt nhiều hơn trong <Command id="UNITS" />, tối đa tám.
