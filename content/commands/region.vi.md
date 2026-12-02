---
title: "Lệnh REGION (tạo miền) trong AutoCAD"
metaTitle: "Lệnh REGION (REG) tạo miền trong CAD"
description: "Cách dùng lệnh REGION (REG) biến hình kín thành miền trong AutoCAD: các vòng kín nó tìm, vì sao không tạo được miền, miền dùng để làm gì. Dùng thử miễn phí."
figure: "Bốn đoạn thẳng khép kín đầu với cuối và một đường tròn bên trong: REGION, với một cửa sổ bao cả hai, tạo hai miền và xóa các đối tượng."
sourceHash: "69a5423c3d5c"
---

Lệnh REGION biến các hình kín thành miền: các vùng phẳng không có chiều dày, mỗi vùng được bao bởi các vòng kín của nó. Chọn các đối tượng và nhấn Enter; mỗi vòng kín chúng tạo thành trở thành một miền. Một đối tượng kín tự là một vòng kín: đường tròn, elip, đa tuyến kín hoặc spline kín. Các đối tượng hở — đoạn thẳng, cung tròn, cung elip, đa tuyến và spline hở — được nối thành chuỗi đầu với cuối, không bao giờ tại chỗ chúng cắt nhau, và một chuỗi không khép kín bị bỏ qua. Sau đó dòng lệnh đếm các vòng kín tìm thấy, các vòng bị loại và lý do, và các miền đã tạo; Enter khi chưa chọn gì báo <Message id="regionNoneFound" />.

Các đối tượng đã tạo nên một miền bị xóa, các đối tượng khác được giữ, và các miền nhận lớp và thuộc tính hiện hành, không phải của các đối tượng. Một vòng kín nằm trong vòng kín khác tạo một miền riêng, không phải một lỗ trong miền kia: <Command id="SUBTRACT" /> lấy miền này trừ đi miền kia. Một miền được vẽ bằng các cạnh của nó và truy bắt điểm trên các cạnh đó; bảng Thuộc tính hiện diện tích và chu vi của nó, mà <Command id="AREA" />, <Command id="LIST" /> và <Command id="MASSPROP" /> cũng đo. <Command id="UNION" />, <Command id="SUBTRACT" /> và <Command id="INTERSECT" /> kết hợp các miền trong một mặt phẳng, <Command id="EXTRUDE" />, <Command id="REVOLVE" /> và <Command id="PRESSPULL" /> biến chúng thành khối rắn 3D, và <Command id="EXPLODE" /> trả lại các đoạn thẳng, cung tròn và đường tròn của chúng. Cả lệnh là một bước hoàn tác.

## Missing

`DELOBJ` của AutoCAD: ở đây các đối tượng đã tạo nên một miền luôn bị xóa. BOUNDARY, có thể tạo một miền từ vùng quanh một điểm, và một miền từ biên của mặt cắt. Sửa một miền bằng các grip của nó: grip hiện ra, nhưng kéo grip không thay đổi gì. Các cạnh của nó làm cạnh cắt hoặc cạnh biên cho <Command id="TRIM" /> và <Command id="EXTEND" /> ở chế độ Quick, và <Command id="HATCH" /> một miền có cạnh elip hoặc spline. Các miền kết hợp với bề mặt, thứ MellowCAD chưa có, và hàng Vật liệu trong bảng Thuộc tính.

## Questions

### Cách dùng lệnh REGION trong CAD?

Chạy REGION (hoặc `REG`), chọn các hình kín hoặc các đoạn thẳng khép kín đầu với cuối, rồi nhấn Enter. Trong phần minh họa, cửa sổ bao bốn đoạn thẳng và một đường tròn tạo hai miền, và dòng lệnh đếm hai vòng kín đã trích ra và hai miền đã tạo.

### Vì sao lệnh REGION không tạo được miền?

Hình không khép kín đầu với cuối. Các đoạn thẳng cắt nhau, hoặc dừng trước khi chạm nhau, không khép kín gì: REGION chỉ nối các đối tượng hở bằng hai đầu của chúng, và một khe hở rất nhỏ cũng đủ làm chuỗi bị bỏ qua. Một vòng kín tự cắt chính nó, như hình nơ, bị loại và được đếm vào mục tự cắt. Nối các đầu bằng <Command id="FILLET" /> với bán kính 0, hoặc <Command id="TRIM" /> phần thừa, rồi thử lại.

### Cách tạo miền có lỗ trong CAD?

Tạo một miền cho đường bao và một miền cho lỗ, rồi chạy <Command id="SUBTRACT" />: chọn đường bao, Enter, chọn lỗ, Enter. Kết quả là một miền, và <Command id="EXTRUDE" /> biến nó thành khối rắn có lỗ xuyên qua.

### Cách đo diện tích của một miền trong CAD?

Chọn miền và đọc Diện tích trong bảng Thuộc tính, hoặc chạy <Command id="AREA" />, chọn <Keyword command="AREA" id="Object" /> rồi chọn miền. <Command id="MASSPROP" /> cho thêm chu vi, trọng tâm và mômen quán tính.
