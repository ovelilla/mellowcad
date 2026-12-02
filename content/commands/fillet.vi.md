---
title: "Lệnh FILLET (bo góc) trong AutoCAD"
metaTitle: "Lệnh FILLET (F) bo góc trong CAD: cách dùng"
description: "Cách lệnh FILLET (F) bo góc, từng dòng nhắc: bán kính, hai đoạn thẳng, các góc của đa tuyến, bán kính 0 và Multiple. Dùng thử miễn phí trên trình duyệt."
figure: "Bốn đoạn thẳng, rồi Radius 15 và Multiple: hai góc được bo tròn, hai góc để nhọn."
sourceHash: "f97d737f74a9"
---

Lệnh FILLET (bo góc) bo tròn góc giữa hai đối tượng bằng một cung có bán kính bạn chỉ định, cắt xén hoặc kéo dài từng đối tượng đến cung đó. Dòng đầu tiên cho biết chế độ và bán kính hiện hành; sau đó bạn chọn đối tượng thứ nhất rồi đối tượng thứ hai, mỗi đối tượng ở phía cần giữ, và lệnh kết thúc. Lệnh nhận đoạn thẳng, cung tròn, đường tròn, elip, spline và các phân đoạn của đa tuyến 2D. Hai đoạn thẳng không cần gặp nhau: chúng được kéo dài đến cung, như trong AutoCAD. Với bán kính 0, hoặc khi giữ Shift lúc chọn đối tượng thứ hai, lệnh tạo góc nhọn thay vì cung.

## Options

### Undo

Hoàn tác lần bo góc, <Keyword id="Polyline" /> hoặc bán kính được chỉ định gần nhất trong lần chạy FILLET này, từng cái một. Khi không còn gì để hoàn tác, lệnh báo <Message id="commandCompletelyUndone" />

### Polyline

Hỏi một đa tuyến 2D và bo tròn mọi góc nơi hai phân đoạn của nó gặp nhau, trong một bước, rồi báo đã bo bao nhiêu góc và bỏ qua bao nhiêu góc, do song song hoặc quá ngắn so với bán kính. Hình chữ nhật vẽ bằng <Command id="RECTANG" /> là một đa tuyến như vậy.

### Radius

Hỏi bán kính, cũng có ở dòng nhắc thứ hai. Bán kính thuộc về bản vẽ (FILLETRAD): lần FILLET sau bắt đầu với nó, và nó được lưu cùng bản vẽ. 0 tạo góc nhọn; bán kính âm bị từ chối.

### Multiple

Hỏi lại đối tượng thứ nhất sau mỗi lần bo, để bạn bo hết góc này đến góc khác mà không phải chạy lại lệnh, cho đến Enter.

## Missing

Trim: các đối tượng luôn được cắt xén hoặc kéo dài đến cung, như TRIMMODE 1, mặc định của AutoCAD; No trim không có. Cung không lấy tỷ lệ kiểu đường của đối tượng thứ hai, vì ở đây không đối tượng nào có tỷ lệ riêng. Trước khi nhấp, chú giải công cụ hiện dòng nhắc thay vì lý do một cặp đối tượng không bo được, và không có biểu tượng ổ khóa đánh dấu đối tượng trên lớp bị khóa. Một vài cặp elip hoặc spline hiếm gặp cho kết quả khác: spline kín với đoạn thẳng ở bán kính 0, cung chỉ tiếp xúc với đường offset của elip, và một cặp như vậy trong mặt phẳng nghiêng.

## Questions

### Lệnh tắt của lệnh bo góc (FILLET) trong CAD là gì?

`F`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_FILLET` trong AutoCAD ở mọi ngôn ngữ.

### Cách bo góc hai đường thẳng trong CAD?

Chọn <Keyword id="Radius" />, gõ bán kính, rồi chọn từng đoạn thẳng ở phía bạn muốn giữ. Các đoạn thẳng không gặp nhau được kéo dài đến cung, và các đoạn cắt nhau được cắt xén lùi về cung. Hai đoạn thẳng song song được nối bằng nửa đường tròn, dù bán kính là bao nhiêu. Một đoạn thẳng và một phân đoạn đa tuyến được nối thành một đa tuyến.

### Bo góc với bán kính 0 để làm gì?

Để tạo góc nhọn: mỗi đoạn thẳng được cắt xén hoặc kéo dài đến khi chúng gặp nhau, và không vẽ cung nào. Để tạo một góc nhọn mà không đổi bán kính, giữ Shift khi chọn đối tượng thứ hai.

### Vì sao lệnh FILLET không bo góc được?

Lệnh báo lý do tại dòng lệnh. <Message id="filletRadiusTooLarge" /> nghĩa là cung không vừa giữa hai đường; <Message id="segmentsNotConsecutive" /> nghĩa là hai phân đoạn của một đa tuyến cách nhau quá xa; văn bản, khối, kích thước và mặt cắt bị từ chối, đối tượng ở các cao độ khác nhau được báo là không đồng phẳng, và đối tượng trên lớp bị khóa không được nhận.

### Cách bo góc các cạnh của khối rắn 3D?

Chạy <Command id="FILLETEDGE" />: chọn <Keyword command="FILLETEDGE" id="Radius" /> nếu bán kính không phải giá trị lệnh báo, chọn các cạnh của khối rắn, rồi nhấn Enter, và Enter lần nữa để chấp nhận phần bo. Lệnh hoạt động trên khối rắn 3D, phần vẫn chưa đầy đủ ở đây.
