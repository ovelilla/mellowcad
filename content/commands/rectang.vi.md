---
title: "Lệnh RECTANG (vẽ hình chữ nhật) trong AutoCAD"
metaTitle: "Lệnh REC (RECTANG) vẽ hình chữ nhật trong CAD"
description: "Cách dùng lệnh RECTANG (REC) vẽ hình chữ nhật trong AutoCAD: hai góc, Dimensions, Area, Rotation, bo tròn với Fillet hoặc vát với Chamfer. Dùng thử miễn phí."
figure: "Hai hình chữ nhật vẽ từ hai góc, góc thứ hai gõ tương đối theo góc thứ nhất: một hình với Fillet 8, hình kế tiếp với Chamfer 8."
sourceHash: "a5d4e90c06aa"
---

Lệnh RECTANG vẽ một hình chữ nhật từ hai góc đối diện, chọn hoặc gõ vào: `0,0` rồi `100,50`, tương đối theo góc thứ nhất khi bật nhập liệu động, tạo một hình 100 x 50. Đó là một đa tuyến kín có bốn đỉnh, tạo trên lớp hiện hành. Các lựa chọn của dòng nhắc đầu tiên đặt cách vẽ các hình chữ nhật kế tiếp, và mỗi lựa chọn giữ giá trị trong suốt phiên làm việc: lệnh RECTANG kế tiếp cho biết các giá trị đang áp dụng ở dòng đầu tiên. Lựa chọn bề rộng cho mọi cạnh một bề rộng đa tuyến. Trong lúc bạn đặt góc còn lại, hình chữ nhật đi theo con trỏ; khi bật nhập liệu động, bạn có thể gõ chiều dài, Tab, rồi chiều rộng.

## Options

### Chamfer

Hỏi khoảng cách vát thứ nhất và thứ hai, rồi vát mỗi góc theo các khoảng cách đó: tám đỉnh. Khoảng cách 0 tắt nó. Lựa chọn này thay cho Fillet.

### Elevation

Hỏi cao độ mà hình chữ nhật được vẽ tại đó, tọa độ Z của nó.

### Fillet

Hỏi bán kính và bo tròn mỗi góc theo bán kính đó. Bán kính 0 tắt nó. Lựa chọn này thay cho Chamfer.

### Thickness

Hỏi chiều dày: hình chữ nhật đứng cao chừng đó, như một bức tường, trong góc nhìn 3D.

### Area

Ở dòng nhắc góc còn lại: hỏi diện tích, rồi hỏi cho <Keyword id="Length" /> hay <Keyword id="Width" />, rồi cạnh đó. Cạnh còn lại được tính ra, kể cả các góc, và hình chữ nhật được tạo ngay.

### Dimensions

Ở dòng nhắc góc còn lại: hỏi chiều dài và chiều rộng, rồi một điểm định hướng hình chữ nhật nằm về phía nào so với góc thứ nhất.

### Rotation

Ở dòng nhắc góc còn lại: hỏi góc xoay của hình chữ nhật, gõ vào hoặc cho bằng một điểm tính từ góc thứ nhất, hoặc hai điểm với <Keyword id="Pick" />. Góc được giữ trong suốt phiên làm việc.

## Missing

Chiều dài hoặc chiều rộng bằng 0 với <Keyword id="Area" />, ở đây không vẽ gì còn AutoCAD vẽ một đa tuyến lỗi. Sau một câu trả lời bị từ chối ở dòng nhắc của Rotation, MellowCAD hỏi lại toàn bộ dòng nhắc, còn AutoCAD không ghi gì thêm.

## Questions

### Lệnh tắt vẽ hình chữ nhật trong CAD là gì?

`REC`, rồi Enter hoặc Space; `RECTANGLE` cũng dùng được. Tên đầy đủ cũng được, và `_RECTANG` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách vẽ hình chữ nhật đúng kích thước trong CAD?

Cho góc thứ nhất, rồi gõ góc còn lại tương đối theo nó: `100,50` khi bật nhập liệu động, như lúc bắt đầu, hoặc `@100,50` khi tắt, tạo hình dài 100 rộng 50. Hoặc chọn <Keyword id="Dimensions" /> và gõ hai cạnh.

### Cách vẽ hình chữ nhật bo góc trong CAD?

Chọn <Keyword id="Fillet" /> ở dòng nhắc đầu tiên và gõ bán kính, rồi cho hai góc.

### Vì sao hình chữ nhật bị bo tròn hoặc vát góc?

RECTANG giữ Fillet và Chamfer trong suốt phiên làm việc, nên hình chữ nhật vẽ sau đó cũng mang theo: dòng đầu tiên của lệnh cho biết điều đó. Chọn <Keyword id="Fillet" /> và gõ `0` để vẽ lại góc vuông thường.

### Hình chữ nhật trong AutoCAD có phải là đa tuyến không?

Có: một đa tuyến kín. <Command id="EXPLODE" /> tách nó thành bốn đoạn thẳng, và <Command id="OFFSET" /> sao chép song song cả hình.
