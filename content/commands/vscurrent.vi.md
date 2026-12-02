---
title: "Lệnh VSCURRENT (dạng hiển thị) trong AutoCAD"
metaTitle: "Lệnh VSCURRENT (VS): chế độ hiển thị 3D CAD"
description: "Lệnh VSCURRENT (VS) đặt dạng hiển thị: Khung dây 2D, Ẩn nét khuất và Khái niệm, mỗi dạng vẽ gì và cách trở về khung dây. Dùng thử miễn phí trên trình duyệt."
figure: "Một khối có lỗ xuyên qua, nhìn từ hướng đông nam: VSCURRENT Conceptual tô bóng các mặt và vẽ các cạnh đè lên chúng."
sourceHash: "d06873f62261"
---

Lệnh VSCURRENT đặt dạng hiển thị (visual style): cách vùng nhìn vẽ các khối rắn 3D. Lệnh hỏi một dạng, đề xuất dạng hiện hành làm mặc định, và Enter giữ nguyên nó. <Keyword id="2dwireframe" /> vẽ mọi cạnh, kể cả các cạnh phía sau; <Keyword id="Hidden" /> ẩn những gì bị các mặt che khuất; <Keyword id="Conceptual" /> tô màu các mặt, có đổ bóng. Dạng hiển thị thuộc về vùng nhìn và được lưu cùng bản vẽ, và mỗi lần chạy là một bước hoàn tác. Lệnh không dùng được bên trong một lệnh khác.

Những gì không phải khối rắn, như đoạn thẳng, đường tròn, miền, văn bản, đều được vẽ như ở Khung dây 2D dù ở dạng nào, với màu riêng của chúng. Ở Ẩn nét khuất và Khái niệm, một cú nhấp chọn khối rắn có mặt gần bạn nhất dưới con trỏ, không bao giờ chọn xuyên qua một mặt đang che nó, và truy bắt điểm vẫn tìm thấy mọi cạnh. Khối rắn nằm trên lớp bị khóa được vẽ các cạnh mờ hơn. Phần 3D của MellowCAD chỉ có khối rắn và vẫn chưa đầy đủ.

## Options

### 2dwireframe

Mọi cạnh của mọi khối rắn, kể cả các cạnh phía sau, cùng các đường thể hiện mặt cong của nó; mặc định trong bản vẽ mới. Khi trở lại dạng này từ một dạng khác, VSCURRENT báo <Message id="regeneratingModel" />.

### Hidden

Các cạnh của mỗi khối rắn, và đường bao của các mặt cong, ở những chỗ không bị mặt nào của bất kỳ khối rắn nào che khuất, theo màu của đối tượng: một khối rắn nằm sau khối khác bị khối đó che. Các đường thể hiện mặt cong ở Khung dây 2D không được vẽ.

### Conceptual

Các mặt hướng về phía bạn được tô theo màu của đối tượng, chuyển sang xanh lạnh ở phía khuất ánh sáng, nguồn sáng đi theo điểm nhìn của bạn, và các cạnh của Ẩn nét khuất được vẽ đè lên bằng một màu duy nhất, bất kể màu của đối tượng. Ở dạng này và ở Ẩn nét khuất, hình trụ hoặc hình nón nhìn ở hình chiếu bằng chỉ hiện đường tròn của nó, như trong AutoCAD.

## Missing

Các dạng hiển thị khác của AutoCAD, Wireframe, Realistic, Shaded, Shaded with edges, Shades of Gray, Sketchy và X-ray, và việc đặt tên một dạng hoặc liệt kê chúng bằng `?`: dòng nhắc chỉ liệt kê ba dạng đã có, và từ chối mọi câu trả lời khác.

## Questions

### Cách đổi chế độ hiển thị (visual style) trong CAD?

Chạy VSCURRENT (hoặc `VS`) và chọn dạng: <Keyword id="Hidden" /> để ẩn các cạnh phía sau, <Keyword id="Conceptual" /> để tô bóng các mặt. Lệnh chỉ thay đổi vùng nhìn, không thay đổi đối tượng. Không cần gõ lệnh, có thể chọn ở nhãn ghi tên dạng hiện hành ở góc trên bên trái vùng vẽ.

### Cách trở về Khung dây 2D?

Chạy VSCURRENT và chọn <Keyword id="2dwireframe" />, chữ cái của nó là `2`.

### Ẩn nét khuất và Khái niệm khác nhau thế nào?

Cả hai đều ẩn những gì bị các mặt che khuất. Ẩn nét khuất chỉ vẽ cạnh, trên nền, như một bản vẽ nét; Khái niệm còn tô các mặt, đổ bóng theo ánh sáng, với cùng các cạnh đè lên.

### Vì sao vẫn thấy các đường xuyên qua khối rắn?

Chúng không thuộc về khối rắn. Đoạn thẳng, đường tròn và miền được vẽ như ở Khung dây 2D trong mọi dạng, nên một đoạn thẳng nằm sau hình hộp vẫn hiện ra. Ở <Keyword id="2dwireframe" />, chính các cạnh phía sau của khối rắn cũng hiện: hãy chọn <Keyword id="Hidden" />.
