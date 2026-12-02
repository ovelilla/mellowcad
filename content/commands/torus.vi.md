---
title: "Lệnh TORUS (hình xuyến) trong AutoCAD"
metaTitle: "Lệnh TORUS (TOR) vẽ hình xuyến 3D trong CAD"
description: "Lệnh TORUS (TOR) vẽ hình xuyến 3D theo từng dòng nhắc: tâm, bán kính vòng, bán kính ống, Diameter, 3P, 2P và Ttr. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình xuyến bán kính 30 với ống bán kính 8, nhìn từ hướng đông nam ở dạng hiển thị Khái niệm."
sourceHash: "a19600f3e357"
---

Lệnh TORUS (hình xuyến) vẽ một khối rắn 3D hình vòng, như chiếc bánh vòng: cho tâm, rồi bán kính của vòng, từ tâm đến giữa ống, rồi bán kính của ống. Vòng nằm trên mặt phẳng XY của UCS, ở cao độ Z của tâm. Một điểm cho ở dòng nhắc của ống được đo từ điểm trên vòng, điểm mà bán kính đã được cho ở đó. Bán kính vòng là mặc định dùng chung của các khối cơ bản, còn bán kính ống có mặc định riêng, mà Enter chấp nhận. Hình xuyến nằm trên lớp hiện hành, và Hoàn tác lấy lại nó trong một bước.

Bán kính vòng âm với ống rộng hơn tạo ra một khối như quả bóng bầu dục, hai đầu nhọn; vòng hẹp hơn ống tạo ra hình quả táo. Ở Khung dây 2D và Ẩn nét khuất, nó được vẽ bằng các đường quanh ống và quanh vòng, với số đường theo `ISOLINES`. <Command id="LIST" /> hiện vị trí, pháp tuyến, bán kính xuyến và bán kính ống của nó, và bảng Thuộc tính cho phép nhập cả hai bán kính. Grip của nó dùng để di chuyển nó, đặt bán kính vòng và đặt bán kính ống. Nó là một khối rắn 3D cho <Command id="UNION" />, <Command id="SUBTRACT" /> và phần còn lại của 3D trong MellowCAD, vốn chỉ có khối rắn và vẫn chưa đầy đủ.

## Options

### 3P

Ở dòng nhắc tâm: hỏi ba điểm, và vòng là đường tròn đi qua chúng, trong mặt phẳng của chúng.

### 2P

Ở dòng nhắc tâm: hỏi hai đầu mút của đường kính vòng.

### Ttr

Ở dòng nhắc tâm: chọn hai đoạn thẳng, đường tròn hoặc cung tròn, với truy bắt Tangent, và cho một bán kính: vòng tiếp xúc với cả hai, ở cao độ của chúng.

### Diameter

Ở dòng nhắc bán kính vòng: hỏi đường kính của hình xuyến thay vào đó. Ở dòng nhắc của ống: hỏi đường kính của ống. Mỗi dòng nhắc đề xuất gấp đôi mặc định của nó.

### 2Point

Ở dòng nhắc bán kính ống: hỏi hai điểm, và bán kính ống là khoảng cách giữa chúng.

## Missing

<Command id="EXPLODE" /> một hình xuyến, mà AutoCAD biến thành một bề mặt: MellowCAD không có bề mặt, nên lệnh báo không phá vỡ được. Move, Rotate, Scale và Mirror từ một grip nóng, và đường viền bao mà `DISPSILH` của AutoCAD vẽ.

## Questions

### Lệnh tắt của TORUS trong CAD là gì?

`TOR`. Gõ nó rồi nhấn Enter hoặc Space, sau đó cho tâm, bán kính vòng và bán kính ống: `0,0,0`, `30` và `8` vẽ hình xuyến trong phần minh họa.

### Bán kính và bán kính ống khác nhau thế nào?

Bán kính chạy từ tâm hình xuyến đến giữa ống; bán kính ống là bán kính của chính ống. Một hình xuyến có đường kính ngoài 76 với ống dày 16 có bán kính 30 và bán kính ống 8.

### Cách vẽ hình xuyến như quả bóng bầu dục?

Cho một bán kính âm, rồi một bán kính ống lớn hơn độ lớn của nó: `-5` và `8` tạo một hình kín nhọn ở hai đầu. Bán kính ống không lớn hơn thì bị từ chối và được hỏi lại.

### Vì sao hình xuyến trông như hai đường tròn?

Bạn đang nhìn nó từ trên xuống, ở hình chiếu bằng. Hãy xoay góc nhìn: một góc của ViewCube, <Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />, hoặc <Command id="3DORBIT" />. <Command id="VSCURRENT" /> với <Keyword command="VSCURRENT" id="Conceptual" /> tô bóng nó.
