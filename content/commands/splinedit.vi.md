---
title: "Lệnh SPLINEDIT (sửa spline) trong AutoCAD"
metaTitle: "Lệnh SPLINEDIT (SPE) sửa spline trong CAD"
description: "Lệnh SPLINEDIT (SPE) sửa spline theo từng dòng nhắc: Close, Join, Fit data, Edit vertex, chuyển thành polyline và Reverse. Dùng thử miễn phí trên trình duyệt."
figure: "Một spline đi qua năm điểm khớp, được SPLINEDIT đóng lại: một vòng trơn đi qua tất cả các điểm."
sourceHash: "bedcaab2fac3"
---

Lệnh SPLINEDIT sửa một spline. Chọn spline ở `Select spline:`, hoặc chọn nó trước khi chạy lệnh; nhấp đúp vào một spline cũng chạy SPLINEDIT cho nó. Đối tượng khác thì lệnh báo <Message id="objectNotSpline" /> và hỏi lại; một đa tuyến đã được làm khớp bằng lựa chọn Spline của PEDIT được biến thành một spline có cùng đường cong, không báo gì. Sau đó lệnh hỏi lựa chọn hết lần này đến lần khác, mỗi lựa chọn được áp dụng ngay, cho đến khi chọn <Keyword id="eXit" /> hoặc nhấn Enter. Spline hiện grip ở các điểm khớp, và trong lúc bạn sửa đỉnh, hiện các đỉnh điều khiển và khung của chúng. Cả lần sửa là một bước mà <Command id="U" /> hoàn tác. Nhập `'ZOOM` dùng được ở mọi dòng nhắc của lệnh.

## Options

### Close

Đóng spline một cách trơn: spline điểm khớp qua các điểm khớp của nó, spline CV trên các đỉnh của nó. Với spline đã đóng, lựa chọn này là <Keyword id="Open" />, và Join không được đưa ra.

### Join

Nối các đường cong hở gặp hai đầu của spline, theo quy tắc của JOIN cho spline, và báo đã nối bao nhiêu đối tượng.

### Fit data

Sửa các điểm mà spline đi qua. Một spline CV, vốn không có điểm khớp, trước hết được gán điểm khớp trên đường cong của nó. Các lựa chọn: <Keyword id="Add" /> chọn một điểm khớp rồi thêm điểm mới sau nó, lặp lại nhiều lần (ở điểm đầu của spline hở thì chọn <Keyword id="After" /> hoặc <Keyword id="Before" />); <Keyword id="Delete" /> xóa điểm khớp, còn tối thiểu hai điểm, ba điểm với spline đóng (<Message id="cannotDeleteBeyond" />); <Keyword id="Move" /> đi qua các điểm khớp bằng <Keyword id="Next" /> và <Keyword id="Previous" />, hoặc <Keyword id="Select point" />, và dời điểm hiện tại đến điểm bạn cho; <Keyword id="Purge" /> bỏ dữ liệu khớp, còn lại một spline CV; <Keyword id="Tangents" /> đặt hướng ở đầu và cuối, hoặc <Keyword id="System default" />; <Keyword id="Close" /> và <Keyword id="eXit" /> như ở dòng nhắc đầu tiên. Chọn vào chỗ không phải điểm khớp thì lệnh báo <Message id="notAFitPoint" />.

### Edit vertex

Sửa các đỉnh điều khiển; spline điểm khớp mất dữ liệu khớp ở lần sửa đầu tiên. <Keyword id="Add" /> đặt một đỉnh tại điểm bạn chọn trên spline; <Keyword id="Delete" /> xóa một đỉnh, còn tối thiểu hai, ba với spline đóng; <Keyword id="Elevate order" /> nâng cấp của spline, tối đa 26, không bao giờ hạ; <Keyword id="Move" /> dời các đỉnh, đi qua từng đỉnh như Move của Fit data; <Keyword id="Weight" /> đặt trọng số của một đỉnh, sau khi báo <Message id="splineMadeRational" />, để đường cong bị kéo lại gần hoặc ra xa đỉnh đó. Chọn vào chỗ không phải đỉnh thì lệnh báo <Message id="notAControlVertex" />.

### convert to Polyline

Hỏi độ chính xác từ 0 đến 99, mặc định là 10, rồi thay spline bằng một đa tuyến gồm các đoạn thẳng, độ chính xác càng cao thì càng nhiều đoạn; là đa tuyến 3D khi spline không nằm phẳng, song song với mặt phẳng XY. Lựa chọn này kết thúc lệnh. Độ chính xác được giữ cho đến hết phiên làm việc, và lệnh chuyển đổi của PEDIT cũng dùng nó.

### Reverse

Đảo chiều spline, điểm đầu thành điểm cuối: <Message id="splineReversed" />.

### Undo

Hoàn tác lựa chọn vừa làm, cả một lần Fit data hoặc Edit vertex cùng lúc. Khi không còn gì: <Message id="commandCompletelyUndone" />.

### eXit

Kết thúc lệnh, như Enter.

## Missing

Kink, đặt một góc gãy tại một điểm khớp hoặc một đỉnh; toLerance, làm khớp lại spline trong một dung sai; Tangents của spline đóng. convert to Polyline tạo ra nhiều đỉnh hơn hẳn AutoCAD với spline điểm khớp, không bao giờ tạo cung tròn, và luôn thay thế spline. Group ở `Select spline:`. Dấu `+` mà AutoCAD vẽ trên điểm hiện tại khi bạn đi qua từng điểm.

## Questions

### Lệnh tắt của SPLINEDIT trong CAD là gì?

`SPE`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_SPLINEDIT` trong AutoCAD ở mọi ngôn ngữ. Nhấp đúp vào một spline cũng chạy lệnh này.

### Cách chuyển spline thành polyline trong CAD?

Chạy SPLINEDIT, chọn spline và chọn <Keyword id="convert to Polyline" />; độ chính xác 10 cho một đa tuyến trơn. <Command id="PEDIT" /> chạy trên một spline cũng đề nghị chuyển đổi nó.

### Cách thêm hoặc dời điểm trên spline?

Chọn <Keyword id="Fit data" /> để làm việc với các điểm mà spline đi qua, rồi <Keyword id="Add" /> hoặc <Keyword id="Move" />. Chọn <Keyword id="Edit vertex" /> để làm việc với các đỉnh điều khiển tạo khung cho nó.

### Cách đóng một spline?

Chọn <Keyword id="Close" />: spline đóng lại một cách trơn, không có góc gãy ở chỗ nó gặp chính nó. <Keyword id="Open" /> mở nó ra lại.

### Cách nối hai spline với nhau?

Chọn <Keyword id="Join" /> và chọn spline có đầu mút gặp đầu mút của spline này, hoặc dùng <Command id="JOIN" />.
