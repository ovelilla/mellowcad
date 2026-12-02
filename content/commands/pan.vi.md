---
title: "Lệnh PAN (di chuyển vùng nhìn) trong AutoCAD"
metaTitle: "Lệnh PAN (P) di chuyển vùng nhìn trong CAD"
description: "Lệnh PAN (P): kéo vùng nhìn bằng con trỏ bàn tay hoặc nút cuộn chuột, -PAN theo hai điểm, và PAN bên trong lệnh khác. Dùng thử miễn phí ngay trên trình duyệt."
figure: "PAN kéo sang phải và xuống dưới, rồi Enter: tấm trượt trong vùng nhìn, tọa độ của nó không đổi."
sourceHash: "0ca3050831f3"
---

Lệnh PAN trượt vùng nhìn; không có gì trong bản vẽ di chuyển. Lệnh bắt đầu với <Message id="panExit" /> và không hỏi gì thêm: con trỏ thành hình bàn tay, và kéo bằng nút trái sẽ dời vùng nhìn theo, bao nhiêu lần tùy ý, cho đến khi Enter hoặc Esc kết thúc lệnh. Không cần PAN, kéo bằng nút cuộn chuột cũng di chuyển vùng nhìn bất cứ lúc nào, kể cả giữa chừng một lệnh. Mỗi lần PAN là một bước hoàn tác, gộp với các lần ZOOM và PAN liền kề, nên <Command id="U" /> đưa vùng nhìn trở lại. Khi nhập kèm dấu nháy đơn, `'PAN` hoặc `'P`, lệnh chạy bên trong một lệnh khác, và lệnh đó tiếp tục sau đó.

<Command id="-PAN" /> di chuyển vùng nhìn theo hai điểm: một điểm cơ sở và một điểm thứ hai, vùng nhìn dời theo khoảng cách giữa chúng; hoặc một độ dời nhập ở dòng nhắc đầu tiên, như `50,0`, và Enter ở dòng nhắc thứ hai. Lệnh này cũng là lệnh trong suốt, và là một bước hoàn tác riêng.

## Missing

Menu ngữ cảnh AutoCAD hiển thị khi nhấp phải trong lúc PAN, với Exit, Pan, Zoom, 3D Orbit, Zoom Window, Zoom Original và Zoom Extents.

## Questions

### Lệnh tắt của PAN trong CAD là gì?

`P`, rồi Enter hoặc Space. Hoặc không cần lệnh nào: giữ nút cuộn chuột và kéo. Tên đầy đủ cũng dùng được, và `_PAN` trong AutoCAD ở mọi ngôn ngữ.

### Cách di chuyển màn hình bằng chuột trong CAD?

Giữ nút cuộn chuột và kéo: vùng nhìn đi theo con trỏ. Lăn nút cuộn để phóng to, thu nhỏ quanh con trỏ. Trên bàn di chuột (trackpad), chạy PAN và kéo bằng nút trái.

### Cách di chuyển vùng nhìn khi đang vẽ?

Kéo bằng nút cuộn chuột, hoặc nhập `'P` ở dòng nhắc của lệnh: lệnh chờ trong khi bạn di chuyển vùng nhìn, rồi hỏi lại đúng chỗ đang dừng.

### Cách di chuyển vùng nhìn một khoảng chính xác?

Dùng <Command id="-PAN" />: nhập độ dời, như `100,0`, và nhấn Enter ở điểm thứ hai. Vùng nhìn dời 100 đơn vị theo X.
