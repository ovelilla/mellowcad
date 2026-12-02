---
title: "Lệnh ARRAYRECT (dãy chữ nhật) trong AutoCAD"
metaTitle: "Lệnh ARRAYRECT: sao chép dãy chữ nhật trong CAD"
description: "Lệnh ARRAYRECT trong AutoCAD theo từng dòng nhắc: cột, hàng và tầng, khoảng cách giữa chúng, có liên kết hay không. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một hình vuông và đường tròn của nó thành 5 cột và 3 hàng, cách nhau 16 và 14: số lượng trước, rồi khoảng cách."
sourceHash: "27ed7142411e"
---

ARRAYRECT sao chép một nhóm đối tượng đã chọn theo cột và hàng, và theo tầng nếu bạn muốn, thành một đối tượng dãy. Lệnh hỏi các đối tượng, cho biết loại dãy và dãy có liên kết hay không, và hiện dãy ngay lập tức: 4 cột theo trục X của UCS và 3 hàng theo trục Y, cách nhau một lần rưỡi kích thước của nhóm đã chọn. Sau đó một dòng nhắc hiệu chỉnh dãy trực tiếp cho đến khi Enter tạo dãy, qua các lựa chọn hoặc grip của bản xem trước, như trong AutoCAD: nhấp vào một mũi tên của dãy, rồi nhấp vào chỗ nó cần đến hoặc gõ một số, để đặt số lượng hoặc khoảng cách. Escape tại đó cũng tạo dãy. Các đối tượng đã chọn trở thành phần tử đầu tiên.

## Options

### ASsociative

<Keyword id="Yes" />, mặc định, tạo một đối tượng dãy: grip và bảng Thuộc tính có thể thay đổi nó sau này, và <Command id="EXPLODE" /> phá nó thành các phần tử. <Keyword id="No" /> tạo các bản sao riêng bên cạnh các đối tượng đã chọn. Câu trả lời được giữ trong suốt phiên làm việc, cả cho ARRAYPOLAR và ARRAYPATH.

### COUnt

Số cột, rồi số hàng, mỗi số từ 1 đến 32767.

### Spacing

Khoảng cách giữa các cột, rồi giữa các hàng, số âm về bên trái hoặc xuống dưới. Hoặc <Keyword id="Unit cell" />: hai góc của một hình chữ nhật mà hai cạnh là hai khoảng cách đó.

### COLumns

Số cột và khoảng cách giữa chúng.

### Rows

Số hàng, khoảng cách giữa chúng, và cao độ mà mỗi hàng nâng lên so với hàng trước.

### Levels

Các bản sao xếp chồng theo trục Z của UCS: số tầng, rồi khoảng cách giữa chúng, hoặc với <Keyword id="Total" /> khoảng cách từ tầng đầu đến tầng cuối.

### eXit

Tạo dãy và kết thúc lệnh, như Enter.

## Missing

Base point; Total tại khoảng cách giữa các cột và giữa các hàng (Levels có lựa chọn này); Expression, gắn một giá trị với các tham số của bản vẽ. ARRAYEDIT và ARRAYCLOSE, hiệu chỉnh đối tượng nguồn của dãy hoặc thay thế các phần tử. Vì vậy tab Dãy mà một dãy được chọn mở ra không có Base Point, Options hay Close Array. Menu của các grip của dãy (Column Count, Total Column Spacing, Axis Angle…) và Ctrl để chuyển vòng qua chúng, nên không thể đặt tổng khoảng cách hay góc trục từ một grip; grip cũng không ghi các dòng của nó tại dòng lệnh. Cơ sở X và Cơ sở Y trong bảng Thuộc tính không gõ lại được.

## Questions

### Cách bắt đầu sao chép dãy chữ nhật trong CAD?

Gõ `ARRAYRECT`, lệnh này không có lệnh tắt, hoặc `AR` cho <Command id="ARRAY" /> và Enter tại câu hỏi của nó, vì dãy chữ nhật là mặc định. Chọn các đối tượng và nhấn Enter: dãy được vẽ ngay, sẵn sàng để hiệu chỉnh.

### Làm sao đặt khoảng cách giữa các hàng và cột?

Chọn <Keyword id="Spacing" /> và gõ khoảng cách giữa các cột, rồi giữa các hàng; số âm đi sang trái hoặc xuống dưới. Với <Keyword id="Unit cell" />, hai góc cho cả hai khoảng cách cùng lúc. Hoặc kéo các mũi tên ở cột và hàng thứ hai.

### Làm sao để các bản sao là đối tượng riêng?

Chọn <Keyword id="ASsociative" /> và trả lời <Keyword id="No" /> trước khi nhấn Enter: mỗi bản sao là một đối tượng riêng. Một dãy có liên kết có thể được phá thành các phần tử sau này bằng <Command id="EXPLODE" />.

### Cách sao chép dãy 3D trong CAD?

Chọn <Keyword id="Levels" />: các hàng và cột được sao chép lên theo trục Z của UCS, với số tầng bạn nhập, cách nhau khoảng bạn cho. <Keyword id="Rows" /> cũng hỏi một cao độ, nâng mỗi hàng lên so với hàng trước.
