---
title: "Lệnh FILLETEDGE (bo cạnh khối 3D) trong AutoCAD"
metaTitle: "Lệnh FILLETEDGE: bo góc cạnh khối 3D trong CAD"
description: "Cách lệnh FILLETEDGE bo tròn các cạnh của khối rắn 3D, từng dòng nhắc: các cạnh, Chain, Loop, Radius và grip mũi tên. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình hộp nhìn từ hướng đông nam: FILLETEDGE với bán kính 8 bo tròn hai cạnh đứng bên phải."
sourceHash: "a2882b6bbd54"
---

Lệnh FILLETEDGE (bo cạnh) bo tròn các cạnh của một khối rắn 3D. Lệnh cho biết bán kính hiện hành, rồi hỏi các cạnh, cho đến Enter: một cú nhấp lấy cạnh dưới con trỏ, được tô sáng khi con trỏ đi qua, và một điểm được gõ lấy cạnh đi qua điểm đó. Khi các cạnh được lấy, khối rắn được vẽ như sau khi bo, các phần bo ở đúng chỗ. Enter đếm các cạnh và yêu cầu nhấn Enter lần nữa để chấp nhận, hoặc đổi bán kính; lần Enter đó tạo các phần bo. Chỉ các cạnh của một khối rắn: cạnh của khối khác báo <Message id="filletMultipleBodies" />, cạnh được lấy hai lần báo <Message id="edgeAlreadyPicked" />.

Một cạnh thẳng giữa hai mặt phẳng trở thành một phần tư hình trụ, một cạnh chạy dọc theo một mặt cong cũng vậy, như mép của một rãnh; cạnh tròn của một lỗ, một vành, một cổ trên quả cầu hoặc một vai trục trở thành một mảnh hình xuyến; và mọi cạnh khác, như nơi một vấu lồi gặp một hình trụ hoặc một thanh nghiêng nằm trên một hình hộp, trở thành dải mà một quả cầu lăn dọc theo nó để lại. Các phần bo gặp nhau tại một góc được nối lại, ba phần bo thì bằng một mảnh hình cầu; một phần bo kết thúc trên một mặt cong, như một phần bo trước đó có bán kính khác hoặc một vết khía cắt ngang một vành, thì dừng tại nơi hai bên cắt nhau, và một phần bo rộng hơn một mặt bên cạnh thì lăn qua cạnh phía bên kia của mặt đó, cả dọc theo một cung tròn, và bị các mặt phía sau cắt ở nơi chúng nhô lên chạm vào nó, như trong AutoCAD. Bán kính được lưu trong bản vẽ và đề xuất lại lần sau. Khối rắn giữ lớp và thuộc tính của nó nhưng mất thông tin tạo ra nó: hình hộp không còn là hình hộp. Toàn bộ lệnh là một bước hoàn tác. Phần 3D của MellowCAD chỉ có khối rắn, và vẫn chưa đầy đủ.

## Options

### Chain

Lấy cạnh bạn chọn và mọi cạnh tiếp tuyến với nó, nối tiếp nhau: tám cạnh quanh mặt trên của một khối hộp có các cạnh đứng đã được bo tròn. Khi không có cạnh tiếp tuyến nào, lệnh báo <Message id="noTangentChainEdges" /> và lấy cạnh đã chọn. <Keyword id="Edge" /> quay lại chọn từng cạnh.

### Loop

Lấy mọi cạnh quanh một mặt: chọn một cạnh, rồi <Keyword id="Accept" /> vòng cạnh đang hiển thị, hoặc <Keyword id="Next" /> để lấy vòng của mặt kia mà cạnh đó thuộc về.

### Radius

Hỏi bán kính, gõ vào hoặc là khoảng cách giữa hai điểm; 0 hoặc nhỏ hơn báo <Message id="radiusTooSmall" />. <Keyword id="Expression" /> nhận bán kính dưới dạng công thức. Tại dòng nhắc chấp nhận, lựa chọn này đổi bán kính của các phần bo đang hiển thị. Grip mũi tên ở giữa phần bo thứ nhất đặt bán kính bằng cách kéo: nhấp vào nó, di chuyển, nhấp; <Keyword id="eXit" /> hoặc Esc giữ nguyên như cũ.

## Missing

Phần bo rộng hơn một mặt có cạnh phía bên kia chạy xiên ra xa cạnh được bo, mà AutoCAD lăn dọc theo cạnh đó: ở đây nó thất bại với lỗi dựng hình. Một phần bo mà một mặt cong phía sau sẽ cắt, và một phần bo kết thúc ở nơi hai đường vát hoặc phần bo có từ trước gặp nhau cũng vậy. Một số góc nơi các phần bo gặp nhau trên các cạnh có độ dốc khác nhau. Grip mũi tên trên cạnh nào ngoài cạnh thứ nhất, và đường từ grip đến con trỏ. <Command id="FILLET" /> chọn cạnh của khối rắn, điều AutoCAD cũng cho phép. Phần bo vẽ dạng mặt lưới khi bạn chọn, và bề mặt. Phần bo dọc theo cạnh nơi một mặt phẳng nghiêng cắt một hình nón có thể có thể tích sai, tùy theo vị trí của khối rắn.

## Questions

### Cách bo góc cạnh khối rắn 3D trong CAD?

Chạy FILLETEDGE, chọn <Keyword id="Radius" /> và gõ bán kính, chọn các cạnh, rồi nhấn Enter hai lần: một lần để kết thúc chọn, một lần để chấp nhận. Giá trị `8` của phiên minh họa bo tròn hai cạnh của một hình hộp.

### Cách bo tất cả các cạnh của một mặt?

Chọn <Keyword id="Loop" /> và chọn một cạnh của mặt, rồi <Keyword id="Accept" />, hoặc <Keyword id="Next" /> nếu vòng đang hiển thị thuộc mặt kia. Với các cạnh đã nối trơn vào nhau, như mặt trên của một khối đã bo tròn, <Keyword id="Chain" /> lấy hết chúng.

### Vì sao lệnh FILLET không bo được khối 3D?

<Command id="FILLET" /> của AutoCAD cũng bo được cạnh của khối rắn, nhưng của MellowCAD thì chưa: hãy dùng FILLETEDGE, và <Command id="CHAMFEREDGE" /> để vát cạnh.

### Cách đổi bán kính bo góc?

Chọn <Keyword id="Radius" /> trước khi chọn cạnh hoặc tại dòng nhắc chấp nhận, hoặc kéo grip mũi tên ở giữa phần bo thứ nhất. Bán kính gần nhất được đề xuất lần sau.
