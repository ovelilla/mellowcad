---
title: "Lệnh UNION (cộng khối) trong AutoCAD"
metaTitle: "Lệnh UNION (UNI) cộng khối 3D trong CAD"
description: "Lệnh UNION (UNI) cộng khối rắn 3D, hoặc miền cùng mặt phẳng, thành một: những gì bị bỏ qua và vì sao cần hai đối tượng. Dùng thử miễn phí trên trình duyệt."
figure: "Hai hình hộp chồng lên nhau, được UNION cộng thành một khối rắn: nhìn từ hướng đông nam, đã ẩn các đường khuất."
sourceHash: "58396e93e405"
---

Lệnh UNION (cộng khối) hợp hai hay nhiều khối rắn 3D thành một khối rắn, hoặc hai hay nhiều miền nằm trong cùng một mặt phẳng thành một miền: phần chồng lên nhau chỉ tính một lần, và các cạnh bên trong biến mất. Lệnh hỏi các đối tượng, bao nhiêu tùy ý, và Enter kết hợp chúng. Như trong AutoCAD 2027, tập chọn có trước khi chạy lệnh bị bỏ và được hỏi lại, và những gì không phải khối rắn hay miền đều bị bỏ qua. Khối rắn và miền được kết hợp riêng: tất cả khối rắn thành một, các miền theo từng mặt phẳng.

Đối tượng được chọn đầu tiên trở thành kết quả, với lớp và màu của nó, và các đối tượng khác bị xóa; khi chọn bằng cửa sổ, Crossing hoặc ALL thì đó là đối tượng mới nhất trong số chúng. Kết quả là một khối rắn phức hợp: không còn là hình hộp hay hình trụ, không có lịch sử (<Command id="LIST" /> hiện History = None), và khi được chọn, nó hiện một grip, dùng để di chuyển nó nguyên khối. Các khối rắn không chạm nhau trở thành một đối tượng gồm hai phần. Cả lệnh là một bước hoàn tác. Phần 3D của MellowCAD vẫn còn chưa đầy đủ: đã có khối rắn, chưa có bề mặt và mặt lưới.

## Missing

Bề mặt, chưa có ở đây. Những chỗ tiếp giáp MellowCAD chưa tính được, trong khi AutoCAD vẫn kết hợp được các khối rắn: hai mặt cong chạy sát nhau rồi tách ra, trừ khi cả hai là mặt bên của spline được đùn, và hai mặt bên như vậy áp sát nhau trên đoạn chúng có chung. Chúng bị từ chối, và các khối rắn được giữ nguyên; một lát rất mỏng giữa vết cắt và một cạnh cũng vậy. Một hình trụ nằm dọc theo một mặt của hình hộp được cộng thành đúng thể tích, nhưng ít hơn AutoCAD một cạnh và một mặt. Không giữ lịch sử khối rắn (SOLIDHIST, SHOWHISTORY).

## Questions

### Lệnh tắt của UNION trong CAD là gì?

`UNI`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_UNION` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao lệnh UNION bị lỗi, không cộng được?

Lệnh cần hai khối rắn, hoặc hai miền trong cùng một mặt phẳng: ít hơn thì lệnh báo <Message id="booleanNeedsTwo" /> và không thay đổi gì. Đoạn thẳng, cung tròn và đa tuyến không phải là miền, kể cả khi khép kín: hãy biến chúng thành miền trước bằng <Command id="REGION" />. Đối tượng được chọn trước khi chạy UNION bị bỏ, như trong AutoCAD 2027: hãy chọn chúng ở dòng nhắc của lệnh. Khi lệnh báo một phép toán boolean thất bại, các khối rắn tiếp giáp theo cách MellowCAD chưa tính được, và được giữ nguyên.

### Cách hoàn tác lệnh UNION?

<Command id="U" />, hoặc Ctrl+Z, ngay sau lệnh: cả lệnh được hoàn tác trong một bước, các đối tượng trở lại như cũ. Về sau thì không còn gì để tách ra, vì khối rắn đã kết hợp không lưu lại các thành phần của nó. Phép toán ngược lại là <Command id="SUBTRACT" />, trừ khối rắn thay vì cộng.

### Cách cộng các miền bằng UNION?

Biến mỗi hình khép kín thành một miền bằng <Command id="REGION" />, rồi dùng UNION cộng chúng: các miền của mỗi mặt phẳng trở thành một miền, các cạnh chung được hợp nhất. Các hình khép quanh một khoảng trống để lại một lỗ, và các miền rời nhau trở thành một miền gồm các phần tách biệt. Một miền nằm một mình trong mặt phẳng của nó được giữ nguyên.
