---
title: "Lệnh PLINE (đa tuyến) trong AutoCAD"
metaTitle: "Lệnh PLINE (PL) vẽ đa tuyến trong CAD"
description: "Cách dùng lệnh PLINE (PL) trong AutoCAD theo từng dòng nhắc: đoạn thẳng và cung trong một đa tuyến, Width, Halfwidth, Length, Close, Undo. Dùng thử miễn phí."
figure: "Một đoạn thẳng, một cung tiếp tuyến và một đoạn thẳng quay lại, rồi một đầu mũi tên rộng 10 thu nhỏ về 0: một đa tuyến."
sourceHash: "216b83656483"
---

Lệnh PLINE vẽ một đa tuyến: một đối tượng gồm các phân đoạn thẳng và cung nối tiếp nhau đầu với cuối, mỗi phân đoạn có một bề rộng. Sau điểm đầu, lệnh báo bề rộng hiện hành; rồi mỗi điểm thêm một phân đoạn, cho đến khi Enter hoặc <Keyword id="Close" /> kết thúc lệnh. Như trong AutoCAD, lệnh bắt đầu bằng đoạn thẳng: <Keyword id="Arc" /> chuyển sang cung, mỗi cung tiếp tuyến với phân đoạn trước nó, và <Keyword id="Line" /> chuyển trở lại. Enter tại điểm đầu vẽ tiếp từ điểm cuối của đoạn thẳng, cung hoặc đa tuyến vẽ sau cùng.

## Options

### Arc

Chế độ cung: mỗi điểm cuối vẽ một cung tiếp tuyến với phân đoạn trước đó, hoặc, nếu là phân đoạn đầu tiên, đi theo hướng kết thúc của đoạn thẳng, cung hoặc đa tuyến vẽ sau cùng. Giữ Ctrl để đổi hướng cung. Các lựa chọn bên dưới định hình cung kế tiếp.

### Close

Có trong danh sách khi đã có một phân đoạn: khép đa tuyến về điểm đầu và kết thúc lệnh; trong chế độ cung, khép bằng một cung tiếp tuyến.

### Halfwidth

Như <Keyword id="Width" />, nhưng mỗi bề rộng đo từ tâm phân đoạn đến mép.

### Length

Một đoạn thẳng có chiều dài bạn nhập, theo hướng đa tuyến đang đi: dọc theo phân đoạn sau cùng, hoặc tiếp tuyến với cung sau cùng. Chiều dài âm đi ngược lại.

### Undo

Hủy phân đoạn sau cùng và vẽ tiếp theo chế độ của phân đoạn trước đó. Khi không còn phân đoạn nào, lệnh báo <Message id="allSegmentsUndone" />

### Width

Bề rộng đầu, rồi bề rộng cuối, mỗi giá trị gõ vào hoặc chọn từ đỉnh sau cùng: 10 về 0 thu nhỏ thành một điểm, như đầu mũi tên. Bề rộng cuối được giữ cho các phân đoạn kế tiếp và, qua PLINEWID, cho lệnh PLINE kế tiếp.

### Angle

Chế độ cung: góc ở tâm của cung, rồi điểm cuối, tâm hoặc bán kính của cung.

### Center

Chế độ cung: tâm của cung, rồi điểm cuối, góc ở tâm hoặc chiều dài dây cung.

### Direction

Chế độ cung: hướng cung rời khỏi đỉnh sau cùng, thay cho hướng tiếp tuyến, rồi điểm cuối của cung.

### Line

Chế độ cung: trở lại các phân đoạn thẳng.

### Radius

Chế độ cung: bán kính của cung, rồi điểm cuối hoặc góc ở tâm. Bán kính âm vẽ cung lớn.

### Second pt

Chế độ cung: một điểm cung đi qua, rồi điểm cuối: cung qua ba điểm.

## Missing

PLINEGEN: một đa tuyến mới đặt kiểu đường theo từng phân đoạn, như với PLINEGEN 0 (lựa chọn Ltype gen của PEDIT bật nó cho một đa tuyến). Kiểu đường nét đứt trên một phân đoạn có bề rộng được vẽ liền. Bản xem trước của phân đoạn có bề rộng không được vẽ bằng màu nhạt hơn, và dòng nhắc của chế độ cung nằm trên một dòng, còn AutoCAD ngắt thành hai.

## Questions

### Lệnh tắt của PLINE trong CAD là gì?

`PL`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_PLINE` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách vẽ đa tuyến cong trong CAD?

Chọn <Keyword id="Arc" />: mỗi điểm khi đó kết thúc một cung tiếp tuyến với phân đoạn trước nó, cho đến khi chọn <Keyword id="Line" />. Để làm trơn một đa tuyến đã vẽ đi qua các đỉnh của nó, dùng <Command id="PEDIT" /> với <Keyword command="PEDIT" id="Fit" /> hoặc <Keyword command="PEDIT" id="Spline" />.

### Vì sao đa tuyến bị vẽ dày?

Bề rộng đã nhập trong một lệnh PLINE trước được giữ lại, và đa tuyến kế tiếp bắt đầu với bề rộng đó, như dòng sau điểm đầu cho biết. Chọn <Keyword id="Width" /> và nhập 0 hai lần để vẽ mảnh trở lại. Khi <Command id="FILL" /> tắt, các đa tuyến có bề rộng hiện ra dưới dạng đường viền.

### Cách nối các đoạn thẳng thành đa tuyến trong CAD?

Chạy <Command id="JOIN" /> và chọn các đoạn thẳng, cung và đa tuyến gặp nhau đầu với cuối: mỗi chuỗi trở thành một đa tuyến. Hoặc chạy <Command id="PEDIT" /> trên một đoạn thẳng, trả lời <Keyword command="PEDIT" id="Yes" /> để biến nó thành đa tuyến, rồi thêm phần còn lại bằng <Keyword command="PEDIT" id="Join" />.

### Cách đo diện tích hoặc chiều dài đa tuyến trong CAD?

Chạy <Command id="AREA" />, nhấn Enter để chọn <Keyword command="AREA" id="Object" /> và chọn đa tuyến: đa tuyến kín báo diện tích và chu vi, đa tuyến hở báo chiều dài.
