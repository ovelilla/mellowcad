---
title: "Lệnh 3DORBIT (quay quanh 3D) trong AutoCAD"
metaTitle: "Lệnh 3DORBIT (3DO) xoay góc nhìn 3D trong CAD"
description: "Lệnh 3DORBIT (3DO, ORBIT) trong AutoCAD xoay góc nhìn khi bạn kéo chuột: cách thoát, quay quanh bằng Shift và nút cuộn, trở về mặt bằng. Dùng thử miễn phí."
figure: "Một hình hộp nhìn từ mặt bằng: 3DORBIT, kéo ngang và xuống, rồi Enter, và hình hộp được nhìn từ phía trên góc trước của nó."
sourceHash: "66fc1859c8fd"
---

3DORBIT xoay góc nhìn quanh bản vẽ khi bạn kéo chuột; không có gì trong bản vẽ di chuyển hay thay đổi. Kéo ngang quay camera quanh trục Z của hệ tọa độ thế giới, kéo lên xuống nâng hoặc hạ camera, quanh phần giữa của bản vẽ nằm dưới tâm màn hình, theo phép chiếu song song. Lệnh bắt đầu bằng việc cho biết cách thoát: trong khi lệnh chạy bạn chỉ có thể quay quanh, và Enter hoặc Escape kết thúc lệnh, dù đã kéo hay chưa.

Giữ Shift và nút cuộn chuột sẽ quay quanh từ bất kỳ đâu, kể cả bên trong một lệnh khác, và nút Quay quanh 3D trên thanh điều hướng cũng chạy lệnh này. Gõ kèm dấu nháy đơn, `'3DORBIT`, lệnh chạy được bên trong một lệnh khác, và lệnh đó tiếp tục sau nó. Mỗi lần kéo là một bước cho <Keyword command="ZOOM" id="Previous" /> của <Command id="ZOOM" />, và cả lần chạy là một bước hoàn tác, nên <Command id="U" /> đưa góc nhìn trở lại. Để thấy các khối rắn là khối rắn, không phải khung dây, hãy dùng <Command id="VSCURRENT" />; 3D của MellowCAD chỉ có khối rắn, và vẫn còn một phần.

## Missing

Menu chuột phải, với các phép chiếu, dạng hiển thị và các chế độ điều hướng khác. Quay quanh chỉ các đối tượng đã chọn. Phối cảnh. 3DFORBIT, 3DCORBIT và phần còn lại của điều hướng 3D trong AutoCAD.

## Questions

### Lệnh tắt xoay 3D trong CAD là gì?

`3DO` hoặc `ORBIT`, rồi Enter hoặc Space. Không cần gõ gì: giữ Shift và nút cuộn chuột rồi kéo.

### Làm sao xoay góc nhìn 3D bằng chuột?

Giữ Shift, nhấn nút cuộn chuột và kéo: kéo ngang để xoay mô hình, kéo lên xuống để nhìn nó từ cao hơn hoặc thấp hơn. Thả ra là bạn trở lại lệnh đang dùng.

### Làm sao thoát lệnh 3DORBIT?

Nhấn Enter hoặc Escape. Góc nhìn giữ nguyên ở chỗ bạn để lại.

### Làm sao trở về góc nhìn mặt bằng sau khi xoay 3D?

Chạy <Command id="PLAN" /> và nhấn Enter, hoặc <Command id="-VIEW" /> và <Keyword command="VIEW" id="Top" />, hoặc nhấp vào mặt trên của ViewCube. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> lùi lại từng lần kéo một.
