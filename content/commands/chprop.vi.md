---
title: "Lệnh CHPROP (đổi thuộc tính) trong AutoCAD"
metaTitle: "Lệnh CHPROP: đổi thuộc tính đối tượng trong CAD"
description: "Lệnh CHPROP trong AutoCAD: chọn đối tượng, rồi đổi màu, lớp, kiểu đường và tỷ lệ của nó, độ dày nét hoặc độ dày tại dòng lệnh. Dùng thử miễn phí."
figure: "CHPROP trên một đoạn thẳng cắt ngang lỗ của một tấm: màu 1 và kiểu đường CENTER, một đường trục, vẫn trên lớp cũ."
sourceHash: "1cba888e4b31"
---

CHPROP đổi thuộc tính của các đối tượng bạn chọn, tại dòng lệnh: các hàng của nhóm Chung trong bảng Thuộc tính, được hỏi dưới dạng dòng nhắc. Chọn các đối tượng, hoặc chọn chúng trước khi chạy lệnh, rồi chọn một thuộc tính để đổi; lệnh hỏi lại một thuộc tính sau mỗi lần đổi, cho đến khi Enter kết thúc. Dòng nhắc của mỗi thuộc tính đề xuất giá trị của nhóm làm mặc định, <Message id="varies" /> khi các đối tượng khác nhau, và Enter tại đó để mỗi đối tượng giữ giá trị riêng. Những gì bạn đặt được áp dụng khi lệnh kết thúc, nên Escape để mọi đối tượng như cũ. Các đối tượng trên lớp bị khóa được đếm và bỏ ra, mỗi đối tượng báo <Message id="objectOnLockedLayer" />. Cả lần chạy là một bước mà <Command id="U" /> hoàn tác.

## Options

### Color

Một số màu từ 1 đến 255, một tên như `red`, `BYLAYER`, hoặc <Keyword id="Truecolor" /> và `Red,Green,Blue` của nó, như <Command id="COLOR" /> nhận; những gì COLOR từ chối thì ở đây cũng bị từ chối và hỏi lại.

### LAyer

Tên một lớp, chữ hoa hay thường đều được. Một tên không thể là tên lớp báo <Message id="invalidLayerName" />, một tên không có trong bản vẽ báo không tìm thấy; cả hai đều hỏi lại. CHPROP không tạo lớp.

### LType

Tên một kiểu đường, chữ hoa hay thường đều được, hoặc `ByLayer`. Một kiểu đường bản vẽ chưa tải được tải từ acad.lin, file tính theo inch của AutoCAD, như AutoCAD làm kể cả trong bản vẽ hệ mét; một tên mà file đó cũng không có sẽ báo không tìm thấy và quay lại dòng nhắc thuộc tính.

### ltScale

Tỷ lệ kiểu đường riêng của các đối tượng, nhân với tỷ lệ của <Command id="LTSCALE" /> chỉ cho chúng: một khoảng cách, gõ vào hoặc đo bằng hai điểm; số âm được lấy theo trị tuyệt đối, và 0 báo <Message id="valueMustBeNonzero" /> và hỏi lại.

### LWeight

Một độ dày nét tính bằng milimét, làm tròn đến độ dày chuẩn gần nhất như <Command id="LWEIGHT" /> làm tròn, hoặc `ByLayer`; `?` liệt kê các độ dày nét.

### Thickness

Một khoảng cách, gõ vào hoặc đo bằng hai điểm, kể cả số âm và số không. Độ dày được đặt cho các đoạn thẳng, đường tròn, cung tròn và đa tuyến trong nhóm, theo pháp tuyến riêng của từng đối tượng; với mỗi loại khác, khi kết thúc lệnh báo không thể đổi độ dày của nó.

## Missing

TRansparency, Material và Annotative, mà các đối tượng ở đây không có, nên dòng nhắc không liệt kê chúng. ByBlock tại Color, LType và LWeight, và Default của LWeight. Color Books. Độ dày của văn bản và định nghĩa thuộc tính khối, được để nguyên. CHANGE, mà Properties của nó hỏi cùng dòng nhắc kèm Elev.

## Questions

### CHPROP có lệnh tắt trong CAD không?

Lệnh không có lệnh tắt: gõ `CHPROP`, hoặc `_CHPROP` trong AutoCAD ở bất kỳ ngôn ngữ nào. Enter tại dòng lệnh lặp lại nó.

### CHPROP và PROPERTIES khác nhau thế nào?

Chúng đổi cùng các thuộc tính. <Command id="PROPERTIES" /> hiện chúng trong một bảng, kèm cả hình học của từng đối tượng; CHPROP hỏi chúng tại dòng lệnh, để tay bạn không rời bàn phím.

### Cách đổi màu đối tượng bằng dòng lệnh trong CAD?

Gõ `CHPROP`, chọn các đối tượng, nhấn Enter, chọn <Keyword id="Color" /> và gõ màu, như `1` cho màu đỏ. Nhấn Enter lần nữa để kết thúc.

### Cách chuyển nhiều đối tượng sang lớp khác trong CAD?

Chạy CHPROP, chọn chúng, chọn <Keyword id="LAyer" /> và gõ tên lớp. Lớp phải có sẵn: hãy tạo nó trong <Command id="LAYER" /> trước.
