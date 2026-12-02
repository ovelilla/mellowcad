---
title: "Lệnh SLICE (cắt khối 3D) trong AutoCAD"
metaTitle: "Lệnh SLICE (SL) cắt khối rắn 3D trong CAD"
description: "Cách dùng lệnh SLICE (SL) trong AutoCAD theo từng dòng nhắc: khối rắn, mặt phẳng qua hai điểm, 3points, một đối tượng hoặc UCS, rồi phía cần giữ. Dùng thử."
figure: "Một hình trụ được cắt qua trục bằng hai điểm, giữ nửa ở phía đã chọn: nhìn từ hướng đông nam."
sourceHash: "17eb9edb0355"
---

Lệnh SLICE cắt khối rắn 3D bằng một mặt phẳng và giữ phần ở một phía của mặt phẳng, hoặc giữ cả hai phần thành hai khối rắn. Lệnh hỏi các khối rắn cần cắt, cho đến khi Enter: như trong AutoCAD 2027, một nhóm đã chọn trước lệnh bị bỏ và được hỏi lại, và những gì không phải khối rắn bị bỏ qua. Sau đó là mặt phẳng: mặc định bạn cho hai điểm, và mặt phẳng đứng thẳng qua chúng, vuông góc với mặt phẳng XY của UCS; các lựa chọn cho mặt phẳng theo cách khác. Cuối cùng, một điểm ở phía cần giữ, hoặc Enter để giữ cả hai.

Mọi khối rắn trong nhóm bị cắt bởi cùng một mặt phẳng. Khối mà mặt phẳng không cắt qua, hoặc chỉ chạm vào một mặt, dọc một cạnh hoặc tại một góc, được giữ nguyên, và SLICE báo điều đó. Một khối rắn đã cắt không còn là hình hộp hay hình trụ, và không có lịch sử. Cả lệnh là một bước hoàn tác. 3D của MellowCAD vẫn mới một phần: có khối rắn, chưa có bề mặt và mặt lưới.

## Options

### Object

Lấy mặt phẳng của một đối tượng bạn chọn: đường tròn, elip, cung tròn, đa tuyến 2D hoặc spline phẳng, cả đường tròn nghiêng. Một đoạn thẳng, hoặc chính khối rắn, không có mặt phẳng riêng: lệnh báo <Message id="unableToExtractPlane" /> và hỏi lại. Enter kết thúc lệnh.

### Surface

Hỏi một bề mặt để cắt theo. MellowCAD chưa có bề mặt, nên một lần chọn báo <Message id="noSurfacesSelected" />, và Enter kết thúc lệnh.

### Zaxis

Hỏi một điểm trên mặt phẳng, rồi một điểm trên trục Z của nó, đường vuông góc với mặt phẳng. Hai điểm không được trùng nhau.

### View

Mặt phẳng song song với màn hình, qua một điểm bạn cho; Enter lấy 0,0,0.

### XY

Mặt phẳng XY của UCS, qua một điểm bạn cho: một điểm ở một cao độ tạo nhát cắt nằm ngang tại đó. Enter lấy gốc tọa độ của UCS.

### YZ

Mặt phẳng YZ của UCS, qua một điểm bạn cho; Enter lấy gốc tọa độ của UCS.

### ZX

Mặt phẳng ZX của UCS, qua một điểm bạn cho; Enter lấy gốc tọa độ của UCS.

### 3points

Ba điểm trên mặt phẳng, khi đó mặt phẳng có thể nghiêng theo bất kỳ hướng nào. Đây là mặc định của dòng nhắc đầu tiên, nên Enter ở đó chọn nó. Điểm thứ hai phải khác điểm thứ nhất, và điểm thứ ba không được nằm trên đường thẳng qua hai điểm đó.

### Both

Ở dòng nhắc phía cần giữ, và là mặc định của nó, nên Enter chọn nó: giữ cả hai phần. Khối rắn giữ một phần, và phần kia trở thành một khối rắn mới có cùng lớp, màu, kiểu đường và độ dày nét, không phải các thuộc tính hiện hành. Một điểm thay vào đó giữ phía mà điểm nằm và bỏ phía kia; một điểm nằm trên mặt phẳng bị từ chối.

## Missing

Bề mặt, làm mặt phẳng cắt và làm đối tượng cần cắt, và mặt lưới. Một đa tuyến 3D phẳng làm đối tượng của mặt phẳng, mà AutoCAD nhận. Các nhát cắt mà <Command id="UNION" /> cũng chưa tính được, báo rằng một phép toán boolean thất bại.

## Questions

### Lệnh tắt của SLICE trong CAD là gì?

`SL`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_SLICE` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách dùng lệnh SLICE trong CAD 3D?

Chọn khối rắn và nhấn Enter. Chọn hai điểm mà nhát cắt đi qua: mặt phẳng đứng thẳng qua chúng. Rồi chọn một điểm ở phía cần giữ, hoặc nhấn Enter để giữ cả hai nửa và dời một nửa ra bằng <Command id="MOVE" />. Để cắt xiên, chọn <Keyword id="3points" /> và cho ba điểm trên mặt phẳng cắt.

### Lệnh SLICE có cắt được đường thẳng hay đối tượng 2D không?

Không: SLICE cắt khối rắn 3D, và bỏ qua đoạn thẳng, miền và khối (block); một nhóm chỉ có các đối tượng đó sẽ kết thúc lệnh. Để cắt đối tượng 2D, dùng <Command id="TRIM" /> hoặc <Command id="BREAK" />. Trong AutoCAD, SLICE còn cắt bề mặt và mặt lưới, thứ MellowCAD chưa có.

### Vì sao SLICE báo mặt phẳng cắt không cắt qua khối rắn?

Vì mặt phẳng không đi qua khối, hoặc chỉ chạm vào một mặt, dọc một cạnh hoặc tại một góc: khối rắn đó được giữ nguyên. Hãy kiểm tra cách đã cho mặt phẳng. Với hai điểm, mặt phẳng đứng thẳng, nên hai điểm trên mặt trên của khối rắn cắt nó theo phương đứng, không nằm ngang; để cắt nằm ngang, chọn <Keyword id="XY" /> và cho một điểm ở cao độ của nhát cắt.
