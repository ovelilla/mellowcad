---
title: "Lệnh INTERSECT (giao khối) trong AutoCAD"
metaTitle: "Lệnh INTERSECT (IN) giao khối trong CAD"
description: "Lệnh INTERSECT (IN) giữ lại phần chung của hai hay nhiều khối rắn 3D, hoặc các miền trên một mặt phẳng, và xóa phần còn lại. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình hộp và một hình cầu chồng lên nó, được giao khối: phần chung là một quả cầu có sáu mặt phẳng, nhìn từ hướng đông nam."
sourceHash: "3f260b313ef9"
---

Lệnh INTERSECT chỉ giữ lại phần chung của hai hay nhiều khối rắn 3D, hoặc của hai hay nhiều miền trên một mặt phẳng, và xóa phần còn lại: một hình hộp và một hình cầu chồng lên nó để lại một quả cầu có các mặt phẳng. Lệnh hỏi đối tượng cho đến khi nhấn Enter, như <Command id="UNION" />, và bỏ qua những gì không phải khối rắn hay miền. Như trong AutoCAD 2027, tập đối tượng đã chọn trước lệnh bị bỏ và được hỏi lại. Khối rắn và miền được tính riêng, các miền tính theo từng mặt phẳng.

Đối tượng được chọn đầu tiên trở thành kết quả, giữ lớp và màu của nó, còn các đối tượng khác bị xóa; khi chọn bằng cửa sổ, cửa sổ cắt hoặc ALL, đó là đối tượng mới nhất trong số chúng. Kết quả là một khối rắn phức hợp, không còn là hình hộp hay hình cầu, và không có lịch sử. Khi các đối tượng không có phần chung, lệnh báo <Message id="nullSolid" /> hoặc <Message id="nullRegion" /> và xóa tất cả, như AutoCAD. Cả lệnh là một bước hoàn tác. Phần 3D của MellowCAD vẫn chưa đầy đủ: đã có khối rắn, chưa có bề mặt và mặt lưới.

## Missing

Bề mặt, vì chưa có ở đây. Những chỗ giao nhau MellowCAD chưa tính được, trong khi AutoCAD kết hợp được các khối rắn: hai mặt cong chạy sát vào nhau rồi tách ra, trừ khi cả hai là mặt bên của spline được đùn hoặc được xoay quanh cùng một trục. Chúng bị từ chối kèm thông báo rằng một phép toán Boolean đã thất bại, và các khối rắn giữ nguyên; một lát rất mỏng giữa vết cắt và một cạnh cũng vậy. Một hình trụ nằm dọc theo mặt của hình hộp được cộng thành đúng thể tích, nhưng ít hơn của AutoCAD một cạnh và một mặt. Không lưu lịch sử khối rắn (SOLIDHIST, SHOWHISTORY), và đối tượng nào được giữ khi chọn bằng Fence hoặc Previous thì chưa được kiểm chứng.

## Questions

### Lệnh tắt của INTERSECT trong CAD là gì?

`IN`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_INTERSECT` trong AutoCAD ở mọi ngôn ngữ.

### UNION, SUBTRACT và INTERSECT khác nhau thế nào?

Cả ba đều tạo một đối tượng từ các khối rắn 3D, hoặc từ các miền trên một mặt phẳng. <Command id="UNION" /> giữ mọi phần mà bất kỳ đối tượng nào chiếm, <Command id="SUBTRACT" /> giữ tập thứ nhất trừ đi tập thứ hai, còn INTERSECT chỉ giữ phần chung của tất cả. Mỗi lệnh là một bước hoàn tác, và mỗi lệnh xóa các đối tượng nó đã dùng.

### Cách tìm giao điểm của các đường thẳng trong CAD?

Không dùng INTERSECT, lệnh này làm việc với khối rắn và miền và bỏ qua đoạn thẳng. Để tìm chỗ hai đường cắt nhau, dùng truy bắt điểm Giao điểm; để cho chúng gặp nhau, dùng <Command id="FILLET" /> với bán kính 0, <Command id="TRIM" /> hoặc <Command id="EXTEND" />.

### Vì sao lệnh INTERSECT xóa mất đối tượng?

Vì chúng không có phần chung: khi không có phần nào chung, lệnh báo <Message id="nullSolid" />, hoặc <Message id="nullRegion" /> với miền, và xóa chúng, như AutoCAD. <Command id="U" /> đưa chúng trở lại. Một khối rắn và một miền, hoặc hai miền trên hai mặt phẳng khác nhau, hoàn toàn không được giao: lệnh báo <Message id="booleanNeedsTwo" /> và không thay đổi gì.
