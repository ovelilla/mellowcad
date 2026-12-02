---
title: "Lệnh FILLETEDGE (bo cạnh khối 3D) trong AutoCAD"
metaTitle: "Lệnh FILLETEDGE: bo góc cạnh khối 3D trong CAD"
description: "Cách lệnh FILLETEDGE bo tròn các cạnh của khối rắn 3D, từng dòng nhắc: các cạnh, Chain, Loop, Radius và grip mũi tên. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình hộp nhìn từ hướng đông nam: FILLETEDGE với bán kính 8 bo tròn hai cạnh đứng bên phải."
sourceHash: "403a055efb24"
---

Lệnh FILLETEDGE (bo cạnh) bo tròn các cạnh của một khối rắn 3D. Lệnh cho biết bán kính hiện hành, rồi hỏi các cạnh, cho đến Enter: một cú nhấp lấy cạnh dưới con trỏ, được tô sáng khi con trỏ đi qua, và một điểm được gõ lấy cạnh đi qua điểm đó. Khi các cạnh được lấy, khối rắn được vẽ như sau khi bo, các phần bo ở đúng chỗ. Enter đếm các cạnh và yêu cầu nhấn Enter lần nữa để chấp nhận, hoặc đổi bán kính; lần Enter đó tạo các phần bo. Chỉ các cạnh của một khối rắn: cạnh của khối khác báo <Message id="filletMultipleBodies" />, cạnh được lấy hai lần báo <Message id="edgeAlreadyPicked" />.

Một cạnh thẳng giữa hai mặt phẳng trở thành một phần tư hình trụ, và cạnh tròn của một lỗ hoặc một vành trở thành một phần tư hình xuyến; các phần bo gặp nhau tại một góc được nối lại, ba phần bo thì bằng một mảnh hình cầu. Bán kính được lưu trong bản vẽ và đề xuất lại lần sau. Khối rắn giữ lớp và thuộc tính của nó nhưng mất thông tin tạo ra nó: hình hộp không còn là hình hộp. Toàn bộ lệnh là một bước hoàn tác. Phần 3D của MellowCAD chỉ có khối rắn, và vẫn chưa đầy đủ.

## Options

### Chain

Lấy cạnh bạn chọn và mọi cạnh tiếp tuyến với nó, nối tiếp nhau: tám cạnh quanh mặt trên của một khối hộp có các cạnh đứng đã được bo tròn. Khi không có cạnh tiếp tuyến nào, lệnh báo <Message id="noTangentChainEdges" /> và lấy cạnh đã chọn. <Keyword id="Edge" /> quay lại chọn từng cạnh.

### Loop

Lấy mọi cạnh quanh một mặt: chọn một cạnh, rồi <Keyword id="Accept" /> vòng cạnh đang hiển thị, hoặc <Keyword id="Next" /> để lấy vòng của mặt kia mà cạnh đó thuộc về.

### Radius

Hỏi bán kính, gõ vào hoặc là khoảng cách giữa hai điểm; 0 hoặc nhỏ hơn báo <Message id="radiusTooSmall" />. <Keyword id="Expression" /> nhận bán kính dưới dạng công thức. Tại dòng nhắc chấp nhận, lựa chọn này đổi bán kính của các phần bo đang hiển thị. Grip mũi tên ở giữa phần bo thứ nhất đặt bán kính bằng cách kéo: nhấp vào nó, di chuyển, nhấp; <Keyword id="eXit" /> hoặc Esc giữ nguyên như cũ.

## Missing

Các phần bo có hai bán kính gặp nhau, và phần bo kết thúc trên một mặt cong. Phần bo rộng hơn một mặt bên cạnh, mà AutoCAD lăn qua cạnh tiếp theo: ở đây nó thất bại với lỗi dựng hình. Cạnh thẳng cạnh một mặt cong, cạnh tròn lệch khỏi trục hình trụ của nó, và mọi cạnh của hình cầu, hình xuyến, khối đùn hoặc khối tròn xoay, cũng thất bại như vậy. Một số góc nơi các phần bo gặp nhau trên các cạnh có độ dốc khác nhau. Grip mũi tên trên cạnh nào ngoài cạnh thứ nhất, và đường từ grip đến con trỏ. <Command id="FILLET" /> chọn cạnh của khối rắn, điều AutoCAD cũng cho phép. Phần bo vẽ dạng mặt lưới khi bạn chọn, và bề mặt.

## Questions

### Cách bo góc cạnh khối rắn 3D trong CAD?

Chạy FILLETEDGE, chọn <Keyword id="Radius" /> và gõ bán kính, chọn các cạnh, rồi nhấn Enter hai lần: một lần để kết thúc chọn, một lần để chấp nhận. Giá trị `8` của phiên minh họa bo tròn hai cạnh của một hình hộp.

### Cách bo tất cả các cạnh của một mặt?

Chọn <Keyword id="Loop" /> và chọn một cạnh của mặt, rồi <Keyword id="Accept" />, hoặc <Keyword id="Next" /> nếu vòng đang hiển thị thuộc mặt kia. Với các cạnh đã nối trơn vào nhau, như mặt trên của một khối đã bo tròn, <Keyword id="Chain" /> lấy hết chúng.

### Vì sao lệnh FILLET không bo được khối 3D?

<Command id="FILLET" /> của AutoCAD cũng bo được cạnh của khối rắn, nhưng của MellowCAD thì chưa: hãy dùng FILLETEDGE, và <Command id="CHAMFEREDGE" /> để vát cạnh.

### Cách đổi bán kính bo góc?

Chọn <Keyword id="Radius" /> trước khi chọn cạnh hoặc tại dòng nhắc chấp nhận, hoặc kéo grip mũi tên ở giữa phần bo thứ nhất. Bán kính gần nhất được đề xuất lần sau.
