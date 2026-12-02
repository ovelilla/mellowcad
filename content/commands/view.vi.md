---
title: "Lệnh VIEW (góc nhìn) trong AutoCAD"
metaTitle: "Lệnh VIEW trong CAD: góc nhìn 3D, trục đo"
description: "Lệnh VIEW (V, -VIEW) xoay vùng nhìn về sáu hình chiếu vuông góc và bốn góc nhìn trục đo, và UCS mỗi hình chiếu đặt. Dùng thử miễn phí trên trình duyệt."
figure: "Một khối bậc thang vẽ ở hình chiếu bằng: -VIEW và SW Isometric, và khối được nhìn từ hướng tây nam và từ trên xuống, ở dạng hiển thị Ẩn nét khuất."
sourceHash: "261c8657f5f7"
---

Lệnh VIEW xoay vùng nhìn về một trong mười góc nhìn đặt sẵn của AutoCAD: sáu hình chiếu vuông góc, nhìn thẳng vào một mặt của mô hình, và bốn góc nhìn trục đo (isometric), nhìn xuống từ một góc. Không có gì trong bản vẽ di chuyển. VIEW chạy <Command id="-VIEW" />, dạng dòng lệnh: dòng nhắc đầu tiên của nó liệt kê <Keyword id="Orthographic" />, sau đó hỏi mặt cần nhìn, và nó cũng nhận ngay tên một góc nhìn, như các menu của AutoCAD trả lời nó: <Command id="-VIEW" />, rồi <Keyword id="SWiso" />. Mỗi góc nhìn bao trọn cả bản vẽ và báo <Message id="regeneratingModel" />.

Điều khiển góc nhìn ở góc trên bên trái vùng vẽ liệt kê cùng mười góc nhìn đó và chạy <Command id="-VIEW" />, và các mặt và góc của ViewCube cũng xoay về chúng, giữ nguyên UCS. Mỗi lần VIEW là một bước hoàn tác, nên <Command id="U" /> lấy lại góc nhìn, cùng với UCS mà nó đã đặt. Khi nhập với dấu nháy đơn bên trong một lệnh khác, nó từ chối với <Message id="requiresRegen" />. Phần 3D của MellowCAD chỉ có khối rắn và vẫn chưa đầy đủ.

## Options

### Orthographic

Hỏi mặt cần nhìn, mặc định là <Keyword id="Top" />, nên Enter ở đó cho hình chiếu bằng: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> hoặc <Keyword id="Right" />. Mỗi hình chiếu đều đứng thẳng: Top hiện X sang phải và Y lên trên, Front hiện X sang phải và Z lên trên, còn Bottom, nhìn từ dưới lên, hiện X sang trái. Khi gõ ở dòng nhắc đầu tiên, mỗi mặt đều dùng được mà không cần chọn lựa chọn này.

Mỗi hình chiếu cũng xoay UCS quay mặt về phía bạn, tính từ các trục của hệ tọa độ thế giới dù UCS trước đó là gì, với gốc tại `0,0,0`, như lựa chọn hình chiếu vuông góc của <Command id="UCS" />: sau Front, mặt phẳng XY của nó là mặt trước, nên những gì bạn vẽ nằm phẳng trên màn hình, và UCS được đặt tên `*FRONT*`. Sau Top, nó có các trục của hệ tọa độ thế giới, tên là `*TOP*`.

### SWiso

Trục đo tây nam: nhìn xuống từ góc phía trước bên trái, thấy mặt trước, mặt trái và mặt trên. UCS giữ nguyên. Đây là góc nhìn trong phần minh họa.

### SEiso

Trục đo đông nam: nhìn xuống từ góc phía trước bên phải, thấy mặt trước, mặt phải và mặt trên. UCS giữ nguyên.

### NEiso

Trục đo đông bắc: nhìn xuống từ góc phía sau bên phải, thấy mặt sau, mặt phải và mặt trên. UCS giữ nguyên.

### NWiso

Trục đo tây bắc: nhìn xuống từ góc phía sau bên trái, thấy mặt sau, mặt trái và mặt trên. UCS giữ nguyên.

## Missing

Các góc nhìn có tên: <Keyword id="Orthographic" /> là lựa chọn duy nhất dòng nhắc đầu tiên liệt kê, trong khi AutoCAD còn liệt kê `?`, Delete, Restore, Save, sEttings và Window, và một tên gõ ở đó bị từ chối. View Manager, mà VIEW mở trong AutoCAD. Khi chưa vẽ gì, góc nhìn giữ nguyên mức thu phóng, trong khi AutoCAD bao trọn giới hạn bản vẽ. UCSORTHO và UCSBASE dưới dạng biến: một hình chiếu vuông góc luôn căn UCS, tính từ các trục của hệ tọa độ thế giới. UCS đã căn trong danh sách <Keyword command="UCS" id="Previous" /> của <Command id="UCS" />.

## Questions

### Cách xem 3D trục đo (isometric) trong CAD?

Gõ <Command id="-VIEW" />, rồi <Keyword id="SWiso" /> cho trục đo tây nam; <Keyword id="SEiso" />, <Keyword id="NEiso" /> và <Keyword id="NWiso" /> cho ba góc còn lại. Hoặc chọn SW Isometric trong điều khiển góc nhìn ở góc trên bên trái, hoặc nhấp vào một góc trên của ViewCube. <Command id="VSCURRENT" /> với <Keyword command="VSCURRENT" id="Hidden" /> ẩn các cạnh phía sau.

### Lệnh nhìn từ trên xuống (Top) trong CAD là gì?

<Command id="-VIEW" />, rồi <Keyword id="Top" />, lựa chọn này cũng đặt UCS theo các trục của hệ tọa độ thế giới. <Command id="PLAN" /> thì nhìn xuống UCS hiện hành, và giữ nguyên nó.

### Vì sao UCS bị thay đổi sau khi xem mặt trước (Front)?

Một hình chiếu vuông góc xoay UCS quay mặt về phía bạn, để những gì bạn vẽ nằm trên màn hình. <Command id="UCS" /> rồi Enter trở về World; <Command id="U" /> lấy lại góc nhìn cùng với UCS của nó.

### Góc nhìn trục đo có giống bản vẽ trục đo không?

Không. Góc nhìn trục đo nhìn một mô hình 3D từ một góc. Bản vẽ trục đo là 2D, vẽ trên các mặt phẳng trục đo bằng kiểu isometric của SNAP, mà MellowCAD chưa có.

### View Manager ở đâu?

VIEW chạy <Command id="-VIEW" /> ở dòng lệnh: không có View Manager, và các góc nhìn có tên (Save, Restore) chưa có ở đây.
