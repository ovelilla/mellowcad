---
title: "Lệnh CHAMFEREDGE (vát mép khối 3D) trong AutoCAD"
metaTitle: "Lệnh CHAMFEREDGE: vát mép cạnh khối 3D trong CAD"
description: "Lệnh CHAMFEREDGE trong AutoCAD vát cạnh của khối rắn 3D theo từng dòng nhắc: các cạnh của một mặt, Loop, Distance1 và Distance2. Dùng thử miễn phí."
figure: "Một hình hộp nhìn từ hướng đông nam: CHAMFEREDGE với cả hai khoảng cách bằng 6 vát hai cạnh trên ở góc trước, gặp nhau theo một đường."
sourceHash: "9663e7fa4d2d"
---

CHAMFEREDGE vát các cạnh của một khối rắn 3D. Lệnh cho biết hai khoảng cách hiện hành, rồi hỏi một cạnh và, sau cạnh đầu tiên, các cạnh khác trên cùng một mặt, cho đến khi nhấn Enter: một cú nhấp lấy cạnh dưới con trỏ, một điểm gõ vào lấy cạnh đi qua điểm đó. Một cạnh không chung mặt nào với các cạnh đầu báo <Message id="edgesOneFace" />, một cạnh của khối rắn khác báo <Message id="chamferMultipleBodies" />. Khi các cạnh được chọn, khối rắn được vẽ như kết quả sẽ có. Sau đó Enter yêu cầu bạn nhấn Enter lần nữa để chấp nhận, hoặc đổi khoảng cách cho lần vát này; lần Enter đó tạo đường vát.

Khoảng cách thứ nhất chạy dọc theo mặt mà các cạnh dùng chung; với một cạnh đơn lẻ, dọc theo mặt mà AutoCAD chọn: mặt trước, với cạnh trên phía trước của hình hộp, mặt trên, với vành của hình trụ, và, nơi cạnh do một phép cộng khối, trừ khối hoặc cắt khối tạo ra, mặt của khối rắn được cộng hoặc được cắt trước. Bên cạnh một mặt cong, mỗi khoảng cách được đo theo đường thẳng tính từ cạnh. Một cạnh thẳng giữa hai mặt phẳng, hoặc chạy dọc theo một mặt cong, trở thành một dải phẳng; cạnh tròn của một lỗ, một vành, một cổ trên quả cầu hoặc một vai trục trở thành một dải mặt nón; mọi cạnh khác, như nơi một vấu lồi gặp một hình trụ hoặc một thanh nghiêng nằm trên một hình hộp, trở thành một dải các đường thẳng nối giữa hai mặt. Các đường vát gặp nhau ở một góc được nối theo một đường, và cạnh thứ ba của một góc, được vát trong một lần chạy lệnh sau đó, bị hai đường vát kia cắt bớt, ba đường vát gặp nhau tại một điểm. Các khoảng cách được đề xuất lại ở lần sau. Khối rắn giữ lớp và thuộc tính nhưng mất những gì đã tạo nên nó: một hình hộp không còn là hình hộp. Cả lệnh là một bước hoàn tác. 3D của MellowCAD chỉ có khối rắn, và vẫn còn một phần.

## Options

### Loop

Lấy mọi cạnh quanh một mặt: chọn một cạnh, rồi <Keyword id="Accept" /> vòng cạnh đang hiện, hoặc <Keyword id="Next" /> để lấy vòng cạnh của mặt kia mà cạnh đó thuộc về. <Keyword id="Edge" /> trở lại chọn từng cạnh.

### Distance

Hỏi khoảng cách thứ nhất, rồi khoảng cách thứ hai, mỗi khoảng cách gõ vào hoặc là khoảng cách giữa hai điểm; 0 hoặc nhỏ hơn báo <Message id="distanceTooSmall" />. <Keyword id="Expression" /> nhận một khoảng cách dưới dạng công thức. Tại dòng nhắc chấp nhận, lệnh hỏi khoảng cách của mặt cơ sở và của mặt kia, chỉ cho lần vát này.

## Missing

Một đường vát bên cạnh một mặt cong, kết thúc ở nơi hai đường vát hoặc phần bo có từ trước gặp nhau, hoặc đường vát thứ ba của một góc rộng đến mức gặp hai đường vát kia ở bên kia đường nối giữa chúng: ở đây nó thất bại với lỗi dựng hình. Một cạnh đơn lẻ do phép đùn, phép tròn xoay hoặc một phần bo trước đó tạo ra, với hai khoảng cách khác nhau, có thể đặt khoảng cách thứ nhất dọc theo mặt khác với mặt mà AutoCAD chọn. Hai grip mũi tên mà AutoCAD hiện tại dòng nhắc chấp nhận, mỗi grip cho một khoảng cách. <Command id="CHAMFER" /> chọn cạnh của khối rắn, điều mà AutoCAD cũng cho phép. Đường vát vẽ dưới dạng mặt lưới trong khi chọn, và bề mặt.

## Questions

### Cách vát mép cạnh khối 3D trong CAD?

Chạy CHAMFEREDGE, chọn <Keyword id="Distance" /> và cho cả hai khoảng cách, chọn các cạnh của một mặt, rồi nhấn Enter hai lần: một lần để kết thúc việc chọn, một lần để chấp nhận. `6` và `6` của phiên minh họa vát hai cạnh trên của một hình hộp.

### Vì sao CHAMFEREDGE báo các cạnh phải thuộc một mặt?

Các cạnh của một lần vát dùng chung một mặt: khoảng cách thứ nhất chạy dọc theo mặt đó. Hãy vát các cạnh của mặt khác trong một lần chạy thứ hai.

### Vì sao lệnh CHAMFER không vát được khối 3D?

<Command id="CHAMFER" /> của AutoCAD cũng vát được cạnh của khối rắn, nhưng của MellowCAD thì chưa: hãy dùng CHAMFEREDGE, và <Command id="FILLETEDGE" /> để bo tròn một cạnh.

### Cách vát mép cạnh của một lỗ?

Chọn cạnh tròn của lỗ ở chỗ nó gặp mặt phẳng: đường vát là một dải mặt nón quanh lỗ.
