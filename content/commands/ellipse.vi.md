---
title: "Lệnh ELLIPSE (vẽ elip) trong AutoCAD"
metaTitle: "Lệnh ELLIPSE (EL) vẽ elip trong CAD: cách dùng"
description: "Cách lệnh ELLIPSE (EL) vẽ elip, từng dòng nhắc: một trục và nửa trục kia, theo tâm (Center), Rotation, cung elip (Arc). Dùng thử miễn phí trên trình duyệt."
figure: "Một elip theo hai đầu của một trục, một elip theo tâm, và nửa cung elip từ 0 đến 180 độ."
sourceHash: "2ee0d1b3a8a4"
---

Lệnh ELLIPSE (vẽ elip) vẽ một elip từ hai đầu của một trục, rồi khoảng cách từ trung điểm của trục đó đến đầu trục kia: nửa chiều dài trục kia. Trục nào cũng có thể là trục dài hơn. Đây là elip thật, như của AutoCAD, không phải đa tuyến, nên truy bắt Tâm, Điểm phần tư và Gần nhất bắt được vào nó, và các grip của nó dùng để di chuyển và đặt từng nửa trục. Khi bạn chỉ định đầu thứ hai, một đường nét đứt màu hổ phách chạy từ đầu thứ nhất; ở dòng nhắc khoảng cách, elip đi theo con trỏ. Elip được tạo trên lớp hiện hành, với các thuộc tính hiện hành lúc nó được xác định.

## Options

### Arc

Vẽ cung elip: các dòng nhắc như của elip, rồi góc bắt đầu và góc kết thúc, ngược chiều kim đồng hồ tính từ đầu trục thứ nhất bạn chỉ định.

### Center

Bắt đầu từ tâm: rồi đầu của một trục, rồi khoảng cách đến trục kia.

### Rotation

Thay cho khoảng cách: góc mà elip xoay quanh trục thứ nhất, như một đường tròn nhìn dưới góc đó. 0 vẽ đường tròn; góc cách 90 không quá 0.6 độ bị từ chối với <Message id="invalid" />.

### Parameter

Trong cung elip, thay cho góc bắt đầu hoặc góc kết thúc: góc trên đường tròn mà elip được dựng từ đó, tham số của AutoCAD. <Keyword id="Angle" /> quay lại dùng góc.

### Included angle

Trong cung elip, thay cho góc kết thúc: góc quét từ điểm bắt đầu. Enter nhận 180, nửa elip.

## Missing

Isocircle, mà AutoCAD chỉ đưa ra khi kiểu snap là isometric, chưa có ở đây. PELLIPSE 1, elip vẽ thành đa tuyến. Vẽ mặt cắt hoặc ghi kích thước cho elip, và các truy bắt Giao điểm, Tiếp tuyến và Vuông góc trên nó. Các grip mũi tên ở hai đầu cung elip, ở đây vẽ thành ô vuông, và gõ chiều dài hoặc góc khi một grip nóng. Điểm có Z tại dòng nhắc khoảng cách được đo trên hình chiếu bằng, còn AutoCAD đo trong không gian.

## Questions

### Lệnh tắt của ELLIPSE trong CAD là gì?

`EL`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_ELLIPSE` trong AutoCAD ở mọi ngôn ngữ.

### Cách vẽ nửa elip trong CAD?

Chọn <Keyword id="Arc" />, chỉ định trục và khoảng cách, rồi góc bắt đầu `0` và góc kết thúc `180`. Hoặc nhấn Enter tại <Keyword id="Included angle" />, mặc định quét 180.

### Cách vẽ elip từ tâm?

Chọn <Keyword id="Center" />, chỉ định tâm, rồi đầu của một trục, rồi khoảng cách từ tâm đến đầu trục kia: hai nửa trục của elip.

### Cách vẽ đường tròn trong hình chiếu trục đo (isometric)?

AutoCAD vẽ nó bằng Isocircle của ELLIPSE, khi kiểu snap là isometric. Cả hai đều chưa có trong MellowCAD.
