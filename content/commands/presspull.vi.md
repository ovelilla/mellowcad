---
title: "Lệnh PRESSPULL (nhấn kéo) trong AutoCAD"
metaTitle: "Lệnh PRESSPULL trong CAD: cách dùng"
description: "Cách dùng lệnh PRESSPULL trong AutoCAD: nhấn hoặc kéo một đối tượng kín, một vùng bên trong các đối tượng, một mặt của khối rắn. Dùng thử miễn phí."
figure: "Vùng giữa một hình chữ nhật và một đường tròn được nhấn xuống 8: một tấm có lỗ, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "1f06a970bb0e"
---

Lệnh PRESSPULL đùn thứ bạn nhấp vào: một đối tượng kín, một vùng mà các đối tượng bao quanh điểm nhấp, hoặc một mặt phẳng của khối rắn 3D. Nhấp, rồi gõ chiều cao hoặc di chuyển con trỏ và nhấp: chiều cao dương thì kéo ra, chiều cao âm thì nhấn vào. Một đối tượng kín hoặc một vùng trở thành một khối rắn mới, đúng khối mà <Command id="EXTRUDE" /> sẽ tạo, và các đối tượng vẫn được giữ; các đảo của một vùng là các lỗ trong khối, như trong phần minh họa. Một mặt thêm lăng trụ của nó vào khối rắn hoặc lấy đi khỏi khối: kéo mặt trên của một hình hộp làm nó cao lên. Dòng nhắc trở lại cho lần nhấp kế tiếp cho đến khi Enter, và cả lượt chạy là một bước mà Hoàn tác lấy lại.

Giữ Ctrl thì mặt mà lần nhấp sẽ lấy sáng lên; Ctrl+nhấp thay vào đó dời mặt đó song song, các mặt kề bên kéo theo để gặp nó, nên một mặt bên nghiêng vẫn giữ độ nghiêng. Như trong AutoCAD, PRESSPULL làm việc bằng các lần nhấp: một số hoặc một điểm gõ ở dòng nhắc đầu tiên được trả lời bằng <Message id="presspullClick" />, và dòng nhắc được hỏi lại.

## Options

### Multiple

Ở dòng nhắc chiều cao, hoặc dòng nhắc khoảng cách dời: tiếp tục nhấp để thêm — các đối tượng kín và vùng, hoặc các mặt của một khối rắn — rồi nhấn Enter, và một chiều cao dùng cho tất cả. Một mặt nhấp sau một đối tượng hoặc một vùng bị lọc bỏ.

## Missing

Mặt bên phẳng của một khối quét (SWEEP), bị từ chối. Một mặt cong, mà AutoCAD cũng dời được: ở đây lần nhấp không tìm thấy mặt nào. Một lần dời có các mặt kề bên là mặt nón, mặt cầu hoặc mặt xuyến, hoặc cả mặt phẳng lẫn mặt cong, hoặc sẽ đẩy một mặt xuyên qua mặt đối diện: khối rắn được giữ nguyên. Các vùng mà IMPRINT và IMPLIEDFACE tạo trên một mặt, và Ctrl+Shift+E. Một đối tượng hở, mà AutoCAD đùn thành bề mặt: chưa có bề mặt. Trong lúc bạn kéo, bản xem trước hiện lăng trụ của mặt hoặc khối rắn mới, không phải khối rắn như khi hoàn tất, và một mặt chỉ sáng lên khi giữ Ctrl. Một vùng có biên nằm ngoài mặt phẳng của UCS chưa được kiểm thử.

## Questions

### Lệnh PRESSPULL và EXTRUDE khác nhau thế nào?

<Command id="EXTRUDE" /> nhận các đối tượng kín bạn chọn, xóa chúng theo DELOBJ, và có các lựa chọn hướng, độ côn và biểu thức. PRESSPULL nhận các lần nhấp — một đối tượng kín, vùng bên trong nhiều đối tượng, hoặc một mặt của khối rắn, mà nó thêm vào hoặc cắt khỏi khối đó — và giữ các đối tượng. Từ một đối tượng, cả hai tạo cùng một khối rắn.

### Cách đùn một mặt của khối rắn trong CAD?

Chạy PRESSPULL, nhấp vào mặt và cho khoảng cách: khoảng cách dương kéo mặt ra và khối lớn thêm, khoảng cách âm nhấn mặt vào. Giữ Ctrl khi nhấp để dời mặt đó song song thay vào. Hiện chỉ với mặt phẳng.

### Vì sao lệnh PRESSPULL không dùng được?

Lệnh cần một lần nhấp vào thứ gì đó kín. PRESSPULL trả lời một số hoặc một điểm gõ ở dòng nhắc đầu tiên, một lần nhấp vào đối tượng hở hoặc vào mặt cong bằng <Message id="presspullClick" />, rồi hỏi lại. Hãy nhấp vào một đối tượng kín, vào bên trong một vùng mà các đối tượng khép kín trên mặt bằng, hoặc vào một mặt phẳng của khối rắn.

### Lệnh PRESSPULL có lệnh tắt không?

Lệnh không có lệnh tắt: gõ PRESSPULL, hoặc `_PRESSPULL` trong AutoCAD ở bất kỳ ngôn ngữ nào. Ctrl+Shift+E, phím của AutoCAD cho lệnh này, chưa được xây dựng.
