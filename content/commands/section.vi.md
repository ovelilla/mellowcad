---
title: "Lệnh SECTION (tiết diện khối 3D) trong AutoCAD"
metaTitle: "Lệnh SECTION (SEC): tiết diện khối 3D trong CAD"
description: "Cách dùng lệnh SECTION (SEC) tạo miền nơi mặt phẳng cắt khối rắn 3D trong AutoCAD theo từng dòng nhắc: 3points, Object, Zaxis, View, XY, YZ, ZX. Dùng thử."
figure: "Một khối có lỗ xuyên qua, bị cắt bởi mặt phẳng ZX qua tâm lỗ: SECTION tạo tiết diện, dời ra phía trước, hai hình chữ nhật với khe của lỗ ở giữa."
sourceHash: "145e1e254bd2"
---

Lệnh SECTION tạo tiết diện của khối rắn 3D: một miền tại chỗ mặt phẳng cắt mỗi khối, và các khối rắn vẫn giữ nguyên. Lệnh hỏi các khối rắn, cho đến khi Enter: như trong AutoCAD 2027, một nhóm đã chọn trước lệnh bị bỏ và được hỏi lại, những gì không phải khối rắn bị bỏ qua, và một nhóm không có khối rắn nào báo <Message id="noSolidsSelected" />. Sau đó là mặt phẳng: mặc định bạn cho ba điểm trên đó, và các lựa chọn cho mặt phẳng theo cách khác, như ở <Command id="SLICE" />.

Mỗi khối rắn mà mặt phẳng cắt qua nhận miền của nó, nằm trong mặt phẳng: một khối có lỗ xuyên qua cho đường bao với khe của lỗ, một hình trụ cắt dọc theo trục cho một hình chữ nhật. Mặt phẳng nằm trên một mặt của khối rắn cho chính mặt đó. Khối mà mặt phẳng không cắt qua báo <Message id="sectionMissedOne" />. Các miền nhận lớp và thuộc tính hiện hành, không phải của khối rắn; <Command id="MOVE" /> dời một miền ra để xem, <Command id="AREA" /> và <Command id="MASSPROP" /> đo nó, và <Command id="EXTRUDE" /> biến nó thành khối rắn. Cả lệnh là một bước hoàn tác. 3D của MellowCAD chỉ có khối rắn, và vẫn mới một phần.

## Options

### Object

Lấy mặt phẳng của một đối tượng bạn chọn: đường tròn, elip, cung tròn, spline 2D hoặc đa tuyến 2D.

### Zaxis

Hỏi một điểm trên mặt phẳng, rồi một điểm trên trục Z của nó, đường vuông góc với mặt phẳng.

### View

Mặt phẳng song song với màn hình, qua một điểm bạn cho.

### XY

Mặt phẳng XY của UCS, qua một điểm bạn cho: một điểm ở một cao độ tạo tiết diện nằm ngang tại đó. Enter lấy gốc tọa độ của UCS.

### YZ

Mặt phẳng YZ của UCS, qua một điểm bạn cho; Enter lấy gốc tọa độ của UCS.

### ZX

Mặt phẳng ZX của UCS, qua một điểm bạn cho; Enter lấy gốc tọa độ của UCS. Tiết diện trong phần minh họa là mặt phẳng này qua tâm lỗ.

### 3points

Ba điểm trên mặt phẳng, khi đó mặt phẳng có thể nghiêng theo bất kỳ hướng nào. Đây là mặc định của dòng nhắc đầu tiên, nên một điểm ở đó là điểm đầu trong ba điểm.

## Missing

Bề mặt và mặt lưới, mà MellowCAD chưa có. Một đa tuyến 3D phẳng làm đối tượng của mặt phẳng, mà AutoCAD nhận. Các nhát cắt mà <Command id="SLICE" /> chưa tính được, báo rằng một phép toán boolean thất bại. SECTIONPLANE và cắt trực tiếp, mà thanh Ribbon của AutoCAD đưa ra ở chỗ của SECTION: ở đây SECTION được gõ vào.

## Questions

### Cách tạo tiết diện khối 3D trong CAD?

Chạy SECTION, chọn khối rắn và nhấn Enter, rồi cho mặt phẳng: <Keyword id="ZX" /> và một điểm ở giữa cắt khối từ trước ra sau, <Keyword id="XY" /> và một điểm ở một cao độ cắt khối nằm ngang. Miền nằm bên trong khối rắn: dùng <Command id="MOVE" /> dời nó ra để xem.

### Lệnh SECTION và SLICE khác nhau thế nào?

<Command id="SLICE" /> cắt khối rắn làm hai và giữ một phần hoặc cả hai. SECTION để khối rắn nguyên vẹn và vẽ một miền tại chỗ mặt phẳng cắt nó.

### Lệnh tắt của SECTION trong CAD là gì?

`SEC`, rồi Enter hoặc Space.

### Vì sao SECTION báo mặt phẳng không cắt khối rắn?

Mặt phẳng không đi qua khối: hãy kiểm tra cách bạn đã cho nó. <Keyword id="XY" />, <Keyword id="YZ" /> và <Keyword id="ZX" /> là các mặt phẳng của UCS, nên một điểm sai cao độ hoặc sai phía đặt mặt phẳng ra ngoài khối rắn.
