---
title: "Lệnh VIEW (góc nhìn) trong AutoCAD"
metaTitle: "Lệnh VIEW trong CAD: góc nhìn có tên, trục đo"
description: "Lệnh VIEW (V, -VIEW) lưu và khôi phục góc nhìn có tên, xoay về hình chiếu vuông góc và trục đo, với UCS mỗi góc nhìn đặt. Dùng thử miễn phí trên trình duyệt."
figure: "Một khối bậc thang vẽ ở hình chiếu bằng: -VIEW và SW Isometric, và khối được nhìn từ hướng tây nam và từ trên xuống, ở dạng hiển thị Ẩn nét khuất."
sourceHash: "6fdc0c0810f8"
---

Lệnh VIEW xoay vùng nhìn về một trong mười góc nhìn đặt sẵn của AutoCAD, sáu hình chiếu vuông góc, nhìn thẳng vào một mặt của mô hình, và bốn góc nhìn trục đo (isometric), nhìn xuống từ một góc, và giữ các góc nhìn của riêng bạn theo tên, để quay lại sau. Không có gì trong bản vẽ di chuyển. VIEW chạy <Command id="-VIEW" />, dạng dòng lệnh: dòng nhắc đầu tiên của nó liệt kê <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> và <Keyword id="Window" />, và nó cũng nhận ngay tên một góc nhìn đặt sẵn, như các menu của AutoCAD trả lời nó: <Command id="-VIEW" />, rồi <Keyword id="SWiso" />. Mỗi góc nhìn đặt sẵn bao trọn cả bản vẽ và báo <Message id="regeneratingModel" />.

Điều khiển góc nhìn ở góc trên bên trái vùng vẽ liệt kê cùng mười góc nhìn đó và chạy <Command id="-VIEW" />, và các mặt và góc của ViewCube cũng xoay về chúng, giữ nguyên UCS. Mỗi lần VIEW là một bước hoàn tác, nên <Command id="U" /> lấy lại góc nhìn, cùng với UCS mà nó đã đặt, và lấy lại một góc nhìn đã lưu hoặc đã xóa. Các góc nhìn có tên được lưu trong bản vẽ, và trong bảng view của file DXF. Khi nhập với dấu nháy đơn bên trong một lệnh khác, nó lưu và liệt kê, và khôi phục một góc nhìn nhìn cùng hướng; góc nhìn nào phải xoay vùng nhìn thì bị từ chối với <Message id="requiresRegen" />. Phần 3D của MellowCAD chỉ có khối rắn và vẫn chưa đầy đủ.

## Options

### ?

Liệt kê các góc nhìn đã lưu, theo tên: Enter liệt kê tất cả, hoặc gõ tên và ký tự đại diện (`*`, `?`), cách nhau bằng dấu phẩy. Mỗi góc nhìn đi kèm `M`, nghĩa là không gian mô hình, và khi không có góc nhìn nào khớp thì báo <Message id="noMatchingViews" />.

### Delete

Xóa các góc nhìn bạn nêu tên: tên và ký tự đại diện, cách nhau bằng dấu phẩy, không phân biệt chữ hoa chữ thường. Nó không báo gì, hoặc báo <Message id="noMatchingViewNames" /> khi không có góc nhìn nào khớp; Enter không xóa gì.

### Orthographic

Hỏi mặt cần nhìn, mặc định là <Keyword id="Top" />, nên Enter ở đó cho hình chiếu bằng: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> hoặc <Keyword id="Right" />. Mỗi hình chiếu đều đứng thẳng: Top hiện X sang phải và Y lên trên, Front hiện X sang phải và Z lên trên, còn Bottom, nhìn từ dưới lên, hiện X sang trái. Khi gõ ở dòng nhắc đầu tiên, mỗi mặt đều dùng được mà không cần chọn lựa chọn này.

Mỗi hình chiếu cũng xoay UCS quay mặt về phía bạn, tính từ các trục của hệ tọa độ thế giới dù UCS trước đó là gì, với gốc tại `0,0,0`, như lựa chọn hình chiếu vuông góc của <Command id="UCS" />: sau Front, mặt phẳng XY của nó là mặt trước, nên những gì bạn vẽ nằm phẳng trên màn hình, và UCS được đặt tên `*FRONT*`. Sau Top, nó có các trục của hệ tọa độ thế giới, tên là `*TOP*`.

### Restore

Khôi phục một góc nhìn đã lưu theo tên, không phân biệt chữ hoa chữ thường: hướng nhìn, góc xoắn, tâm, chiều cao và chiều rộng của nó, vừa khít với cửa sổ như hiện tại. Nó cũng khôi phục UCS đã lưu cùng góc nhìn, và dạng hiển thị của nó, trừ khi đó là một dạng 3D thì 2D Wireframe được giữ nguyên. Một tên chưa lưu bị từ chối và được hỏi lại, còn một ký tự đại diện thì báo <Message id="invalidViewName" />.

### Save

Lưu góc nhìn trên màn hình dưới một tên, cùng với UCS và dạng hiển thị, và báo <Message id="viewUcsSaved" />. Một tên đã lưu sẽ hỏi có thay thế không, mặc định là không. Một tên có ký tự đại diện, `<`, `>` hoặc dấu nháy thì báo <Message id="invalidViewName" /> và hỏi lại; Enter không lưu gì.

### sEttings

Được liệt kê như trong AutoCAD, nhưng chưa có ở đây: nó báo <Message id="invalidOptionKeyword" />.

### Window

Lưu một cửa sổ của góc nhìn dưới một tên, mà không hiển thị nó: nhập tên, rồi hai góc đối diện. Một góc nhìn Window không giữ UCS, và thay thế góc nhìn cùng tên mà không hỏi. Enter hoặc một câu trả lời sai ở một góc thì báo <Message id="invalidWindowSpecification" /> và bắt đầu lại cửa sổ.

### SWiso

Trục đo tây nam: nhìn xuống từ góc phía trước bên trái, thấy mặt trước, mặt trái và mặt trên. UCS giữ nguyên. Đây là góc nhìn trong phần minh họa.

### SEiso

Trục đo đông nam: nhìn xuống từ góc phía trước bên phải, thấy mặt trước, mặt phải và mặt trên. UCS giữ nguyên.

### NEiso

Trục đo đông bắc: nhìn xuống từ góc phía sau bên phải, thấy mặt sau, mặt phải và mặt trên. UCS giữ nguyên.

### NWiso

Trục đo tây bắc: nhìn xuống từ góc phía sau bên trái, thấy mặt sau, mặt trái và mặt trên. UCS giữ nguyên.

## Missing

<Keyword id="sEttings" />: nền của góc nhìn, ảnh chụp trạng thái lớp, danh mục, mặt cắt trực tiếp (live section), dạng hiển thị đặt riêng, và việc góc nhìn có giữ UCS hay không (ở đây luôn giữ). View Manager, mà VIEW mở trong AutoCAD. Góc nhìn phối cảnh. Khi chưa vẽ gì, góc nhìn đặt sẵn giữ nguyên mức thu phóng, trong khi AutoCAD bao trọn giới hạn bản vẽ. UCSORTHO và UCSBASE dưới dạng biến: một hình chiếu vuông góc luôn căn UCS, tính từ các trục của hệ tọa độ thế giới. UCS đã căn trong danh sách <Keyword command="UCS" id="Previous" /> của <Command id="UCS" />.

## Questions

### Cách lưu góc nhìn (view) trong CAD?

Gõ <Command id="-VIEW" />, rồi <Keyword id="Save" /> và một tên: góc nhìn trên màn hình được giữ lại, cùng với UCS của nó. <Command id="-VIEW" />, <Keyword id="Restore" /> và tên đó đưa nó trở lại. <Keyword id="Window" /> thì lưu một cửa sổ của góc nhìn, chọn bằng hai góc.

### Cách xem 3D trục đo (isometric) trong CAD?

Gõ <Command id="-VIEW" />, rồi <Keyword id="SWiso" /> cho trục đo tây nam; <Keyword id="SEiso" />, <Keyword id="NEiso" /> và <Keyword id="NWiso" /> cho ba góc còn lại. Hoặc chọn SW Isometric trong điều khiển góc nhìn ở góc trên bên trái, hoặc nhấp vào một góc trên của ViewCube. <Command id="VSCURRENT" /> với <Keyword command="VSCURRENT" id="Hidden" /> ẩn các cạnh phía sau.

### Lệnh nhìn từ trên xuống (Top) trong CAD là gì?

<Command id="-VIEW" />, rồi <Keyword id="Top" />, lựa chọn này cũng đặt UCS theo các trục của hệ tọa độ thế giới. <Command id="PLAN" /> thì nhìn xuống UCS hiện hành, và giữ nguyên nó.

### Vì sao UCS bị thay đổi sau khi xem mặt trước (Front)?

Một hình chiếu vuông góc xoay UCS quay mặt về phía bạn, để những gì bạn vẽ nằm trên màn hình; một góc nhìn đã lưu đưa trở lại UCS đã lưu cùng nó. <Command id="UCS" /> rồi Enter trở về World; <Command id="U" /> lấy lại góc nhìn cùng với UCS của nó.

### View Manager ở đâu?

VIEW chạy <Command id="-VIEW" /> ở dòng lệnh: không có View Manager, nhưng các góc nhìn có tên thì có: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> và <Keyword id="?" /> để liệt kê chúng.
