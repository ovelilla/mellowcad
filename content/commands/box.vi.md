---
title: "Lệnh BOX (vẽ hình hộp 3D) trong AutoCAD"
metaTitle: "Lệnh BOX vẽ hình hộp 3D trong CAD: lựa chọn"
description: "Lệnh BOX trong AutoCAD vẽ khối rắn hình hộp 3D theo từng dòng nhắc: hai góc và chiều cao, Center, Cube, Length và 2Point. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình hộp 60 x 40 x 25, từ hai góc và một chiều cao, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "f272a5f0c236"
---

BOX vẽ một khối rắn hình hộp 3D có các cạnh theo các trục của UCS: chọn góc thứ nhất, góc còn lại, rồi chiều cao. Chiều cao đi lên theo trục Z của UCS, chiều cao âm đi xuống, và một điểm cho chiều cao bằng khoảng cách từ nó đến góc; một góc cho ở Z khác góc thứ nhất sẽ đặt chiều cao mà không cần hỏi. Chiều cao vừa dùng, và chiều dài, chiều rộng vừa dùng của Cube hoặc Length, được đề xuất làm mặc định mà Enter chấp nhận, dùng chung với các khối cơ bản khác và <Command id="EXTRUDE" />. Hình hộp nằm trên lớp hiện hành, và Hoàn tác lấy lại nó trong một bước.

Hình hộp giữ các kích thước của nó: <Command id="LIST" /> hiện vị trí, chiều dài, chiều rộng, chiều cao và góc xoay của nó, và bảng Thuộc tính cho phép gõ bốn giá trị đầu. Các grip của nó di chuyển nó, kéo giãn nó và, khi không nhìn từ mặt bằng, đặt chiều cao. Nó là một khối rắn 3D cho <Command id="UNION" />, <Command id="SUBTRACT" /> và phần còn lại của 3D trong MellowCAD, vốn chỉ có khối rắn và vẫn còn một phần.

## Options

### Center

Tại dòng nhắc đầu tiên: hỏi tâm, rồi một góc, <Keyword id="Cube" /> hoặc <Keyword id="Length" />. Hình hộp được căn giữa tại điểm đó, cả theo chiều cao.

### Cube

Tại góc còn lại: hỏi một chiều dài, gõ vào hoặc chỉ bằng chuột, và tạo một hình lập phương có mọi cạnh dài bằng đó. Chiều dài gõ vào hướng về phía con trỏ, chiều dài âm hướng ngược lại.

### Length

Tại góc còn lại: hỏi chiều dài, rồi chiều rộng. Chiều dài hướng về phía con trỏ, nên hình hộp có thể nằm nghiêng một góc; chiều rộng đi về phía con trỏ đang ở.

### 2Point

Tại chiều cao: hỏi hai điểm, và chiều cao là khoảng cách giữa chúng.

## Missing

Move, Rotate, Scale và Mirror từ một grip nóng, mà AutoCAD chuyển vòng bằng Enter. Các lệnh 3D riêng — 3DSCALE, MIRROR3D, ROTATE3D, ALIGN, 3DALIGN — với gizmo của chúng: <Command id="3DMOVE" /> và <Command id="3DROTATE" /> di chuyển và xoay nó bằng gizmo của mình. Các kích thước nét chấm mà AutoCAD vẽ trong khi bạn cho góc, chiều dài và chiều rộng. <Command id="FILLET" /> và <Command id="CHAMFER" /> các cạnh của nó, việc mà <Command id="FILLETEDGE" /> và <Command id="CHAMFEREDGE" /> làm. Record History và Show History của Solid History, và hàng Vật liệu. Các dạng hiển thị mà <Command id="VSCURRENT" /> còn thiếu ngoài Khung dây 2D, Ẩn nét khuất và Khái niệm.

## Questions

### Cách vẽ hình hộp 3D trong CAD?

Chạy BOX, cho một góc, rồi góc đối diện, rồi chiều cao: `0,0`, `60,40` và `25` vẽ hình hộp của phiên minh họa. <Keyword id="Length" /> và một chiều rộng, thay cho góc đối diện, xoay hình hộp theo góc bất kỳ.

### Vì sao hình hộp trông như hình chữ nhật?

Bạn đang nhìn nó từ trên xuống, ở mặt bằng. Xoay góc nhìn: một góc của ViewCube, <Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />, hoặc <Command id="3DORBIT" />. <Command id="VSCURRENT" /> với <Keyword command="VSCURRENT" id="Hidden" /> ẩn các cạnh khuất phía sau.

### Cách vẽ hình lập phương trong CAD?

Cho góc thứ nhất, rồi chọn <Keyword id="Cube" /> và gõ chiều dài một cạnh.

### Cách vẽ hình hộp từ tâm?

Chọn <Keyword id="Center" /> và cho điểm tâm, rồi một góc, <Keyword id="Cube" /> hoặc <Keyword id="Length" />: hình hộp được căn giữa tại điểm đó, cả theo chiều cao.
