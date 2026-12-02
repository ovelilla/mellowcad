---
title: "Lệnh PTYPE (kiểu điểm) trong AutoCAD"
metaTitle: "Lệnh PTYPE (DDPTYPE) chỉnh kiểu điểm trong CAD"
description: "Cách dùng lệnh PTYPE (DDPTYPE) trong AutoCAD: hộp thoại kiểu điểm, hai mươi hình, kích thước điểm, PDMODE, PDSIZE, và vì sao điểm không hiện. Dùng thử miễn phí."
figure: "PTYPE mở hộp thoại kiểu điểm; nút OK ghi PDMODE và PDSIZE, ở đây gõ là 35 và 8, rồi ba điểm được vẽ trong một tấm."
sourceHash: "02cea384a2a9"
---

Lệnh PTYPE mở hộp thoại kiểu điểm (Point Style), nơi đặt cách vẽ mọi đối tượng điểm của bản vẽ: các điểm <Command id="POINT" /> vẽ, và các điểm <Command id="DIVIDE" /> và <Command id="MEASURE" /> để lại. `DDPTYPE` là lệnh tắt của nó, như trong AutoCAD. Kiểu điểm thuộc về bản vẽ, không thuộc về một điểm: đổi nó thì mọi điểm đổi cùng lúc, và nó được lưu cùng bản vẽ. Nút của lệnh nằm cạnh Tọa độ điểm trong nhóm Tiện ích; gõ kèm dấu nháy đơn, `'PTYPE`, hộp thoại mở ngay trong một lệnh đang chạy.

Hộp thoại hiện hai mươi hình trong bốn hàng năm hình, hình hiện hành được chọn: một chấm, không gì cả, dấu cộng, dấu nhân và một vạch ngắn, rồi từng hình đó trong một đường tròn, trong một hình vuông, và trong cả hai. Bên dưới là kích thước điểm, và cách đọc nó: tương đối theo màn hình, tính bằng phần trăm chiều cao khung nhìn, hoặc theo đơn vị tuyệt đối, tính bằng đơn vị bản vẽ. Mặc định là 5 % tương đối theo màn hình. OK ghi lựa chọn thành một bước mà <Command id="U" /> lấy lại; Hủy hoặc Esc không đổi gì. Kích thước không phải là số, hoặc nhỏ hơn 0, bị từ chối (Dữ liệu nhập không hợp lệ.) và hộp thoại vẫn mở.

Thứ hộp thoại ghi là hai biến, cũng gõ được ở dòng lệnh: PDMODE, hình dạng (0 đến 4, cộng 32 cho đường tròn, 64 cho hình vuông, 96 cho cả hai: 35 là dấu nhân trong đường tròn), và PDSIZE, kích thước (số dương là đơn vị bản vẽ, số âm là phần trăm màn hình, 0 là 5 %).

## Missing

Nút Trợ giúp của hộp thoại. Một điểm có kích thước tương đối theo màn hình giữ kích thước đó trên màn hình khi bạn thu phóng, còn AutoCAD chỉ giữ cho đến lần tái hiện bản vẽ kế tiếp.

## Questions

### Lệnh DDPTYPE trong CAD là gì?

Lệnh tắt của PTYPE: cả hai mở hộp thoại kiểu điểm, trong AutoCAD ở mọi ngôn ngữ.

### Vì sao điểm trong CAD không hiện?

Kiểu điểm mặc định là một chấm rộng một điểm ảnh, một đường vẽ qua nó sẽ che mất, và PDMODE 1 không vẽ gì cả. Mở PTYPE và chọn dấu nhân hoặc một hình có đường tròn, hoặc gõ PDMODE và `3`. Với kích thước tương đối theo màn hình, điểm luôn hiện ở mọi mức thu phóng.

### Cách đổi kích thước điểm trong CAD?

Trong PTYPE, gõ kích thước điểm: phần trăm màn hình với tùy chọn tương đối theo màn hình, để điểm giữ kích thước khi bạn thu phóng, hoặc đơn vị bản vẽ với tùy chọn đơn vị tuyệt đối, để điểm to lên và nhỏ đi cùng bản vẽ. Hoặc gõ PDSIZE: giá trị âm là phần trăm.

### Có thể đặt kiểu riêng cho một điểm không?

Không: trong AutoCAD cũng như ở đây, kiểu điểm là của bản vẽ, và mọi đối tượng điểm theo nó. Để đánh dấu các vị trí khác nhau, hãy chèn một khối vào đó; <Command id="DIVIDE" /> và <Command id="MEASURE" /> có thể đặt một khối thay cho điểm.
