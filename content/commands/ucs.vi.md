---
title: "Lệnh UCS (hệ tọa độ người dùng) trong AutoCAD"
metaTitle: "Lệnh UCS trong CAD: xoay hệ tọa độ, về World"
description: "Lệnh UCS dời và xoay hệ tọa độ người dùng theo từng dòng nhắc: gốc và 3 điểm, Object, View, X, Y, Z, ZAxis, Named, World. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình hộp nhìn từ hướng đông nam: UCS dời gốc tọa độ lên mặt trên của nó, và đường tròn vẽ tại 30,20 sau đó nằm trên mặt trên, không nằm dưới nền."
sourceHash: "d70280c9f3cf"
---

Lệnh UCS đặt hệ tọa độ người dùng: một gốc tọa độ cùng các trục X và Y ở bất kỳ đâu trong không gian, nên mặt phẳng XY của nó có thể nghiêng. Các tọa độ bạn nhập được hiểu trong hệ này, và những gì bạn vẽ nằm trên mặt phẳng XY của nó: khi gốc được dời lên mặt trên của một hình hộp, đường tròn có tâm tại `30,20` nằm trên mặt trên. Trước hết lệnh báo tên của UCS hiện hành, `*WORLD*`, `*NO NAME*` hoặc tên đã lưu, rồi hỏi gốc mới hoặc một lựa chọn; Enter ở đó trở về World. Một điểm là gốc tọa độ, với Z của nó, và một điểm không có Z nằm ở cao độ hiện hành. Sau đó là một điểm trên chiều dương của trục X và một điểm trên mặt phẳng XY, được hiểu trong UCS hiện hành: Enter ở dòng nhắc nào cũng giữ nguyên các trục. Một điểm thì dời UCS; ba điểm thì xoay nó theo bất kỳ hướng nào.

Các lệnh sau đó làm việc trên mặt phẳng XY của UCS: <Command id="LINE" /> và <Command id="CIRCLE" /> vẽ trên đó, còn <Command id="BOX" /> và <Command id="EXTRUDE" /> dựng lên từ đó theo trục Z của nó. Mỗi đối tượng giữ mặt phẳng riêng của nó khi UCS thay đổi, và <Command id="PLAN" /> nhìn thẳng xuống UCS hiện hành. UCS được lưu trong bản vẽ, và mỗi lần chạy là một bước hoàn tác. Phần 3D của MellowCAD chỉ có khối rắn và vẫn chưa đầy đủ.

## Options

### Face

Căn UCS theo một mặt của khối rắn: mặt dưới con trỏ sáng lên và biểu tượng UCS cho thấy UCS sẽ nằm ở đâu, và một cú nhấp chấp nhận nó, gốc tại điểm đã chọn và Z hướng ra ngoài khối rắn. X chạy dọc theo cạnh của mặt gần chỗ con trỏ đi vào mặt nhất, hoặc nằm ngang khi cạnh đó dựng đứng. Sau đó <Keyword id="Next" /> chuyển sang mặt kế tiếp phía sau theo hướng nhìn của bạn (trên một cạnh thì sang mặt còn lại của cạnh đó), <Keyword id="Xflip" /> và <Keyword id="Yflip" /> xoay UCS nửa vòng quanh trục X hoặc Y của nó, và Enter chấp nhận. Một điểm không có mặt khối rắn nào bên dưới thì lệnh báo <Message id="noSolidSurfaceOrMesh" />, và UCS kết thúc.

### NAmed

Các UCS đã lưu, theo tên. <Keyword id="Save" /> lưu UCS hiện hành, hỏi <Keyword id="Yes" /> hoặc <Keyword id="No" /> trước khi thay thế một tên đã lưu; <Keyword id="Restore" /> đặt một UCS đã lưu làm hiện hành, tên viết hoa hay thường đều được; <Keyword id="Delete" /> nhận các tên, với dấu phẩy và ký tự đại diện; <Keyword id="?" /> liệt kê chúng, mỗi cái với gốc và các trục. Tên có thể chứa dấu cách, nhưng không chứa `<>/\":;|,=*?` hay dấu backquote: <Message id="invalidUcsName" />.

### OBject

Căn UCS theo một đối tượng bạn chọn: đoạn thẳng, đường tròn, cung tròn, elip, đa tuyến, spline, văn bản, văn bản nhiều dòng, định nghĩa thuộc tính hoặc tham chiếu khối. Gốc và trục X được đặt ở nơi AutoCAD đặt cho từng loại, và Z là pháp tuyến riêng của đối tượng, nên UCS nằm trên mặt phẳng của đối tượng. Có thể chọn đối tượng nằm trên lớp bị khóa. Với mặt cắt, lệnh báo <Message id="ucsNoCoordinateSystem" />, và UCS kết thúc với UCS như cũ.

### Previous

Trở về UCS trước đó, tối đa mười lần trong một phiên làm việc, kể cả các UCS có tên và các UCS hình chiếu vuông góc. Khi không còn: <Message id="noPreviousUcs" />.

### View

Xoay mặt phẳng XY vuông góc với hướng nhìn của bạn, X theo phương ngang của màn hình, giữ nguyên gốc: văn bản vẽ sau đó nằm phẳng trên màn hình của một góc nhìn 3D.

### World

Trở về hệ tọa độ thế giới, hệ không bao giờ di chuyển. Đây là mặc định của dòng nhắc đầu tiên, nên Enter ở đó chọn nó, và nó cũng đặt cao độ về 0.

### X

Xoay UCS quanh trục X của nó: mặc định 90 độ, một góc nhập vào, hoặc một điểm cho ra góc đó. Góc dương xoay theo quy tắc bàn tay phải, nên 90 dựng mặt phẳng XY đứng lên trên trục X cũ.

### Y

Xoay UCS quanh trục Y của nó, như <Keyword id="X" /> làm với trục X.

### Z

Xoay UCS quanh trục Z của nó, như <Keyword id="X" /> làm với trục X: 30 xoay X và Y 30 độ ngược chiều kim đồng hồ, nhìn từ trên xuống.

### ZAxis

Một gốc mới, Enter giữ gốc hiện hành, rồi một điểm trên chiều dương của trục Z: mặt phẳng XY đứng vuông góc với nó, trục X của nó giữ nằm ngang so với mặt phẳng XY của hệ tọa độ thế giới. Hai điểm trùng nhau thì lệnh báo <Message id="pointsAreCoincident" />. <Keyword id="Object" /> của nó nhận một đoạn thẳng, một cung tròn, một đa tuyến hở hoặc một spline: gốc ở đầu mút gần chỗ chọn nhất, Z chạy dọc theo đối tượng, hướng ra xa.

## Missing

<Keyword id="Face" /> trên bề mặt và mặt lưới, mà MellowCAD chưa có, cùng các chế độ cửa sổ và Fence của nó trên khối rắn. Apply và SEction, được liệt kê ở dòng nhắc đầu tiên nhưng bị từ chối ở đây, vì chỉ có một khung nhìn và không có đối tượng tiết diện. Hộp thoại UCS (UCSMAN), các grip của biểu tượng và menu chuột phải của nó, và việc biểu tượng hiển thị UCS mới trong lúc bạn đặt nó. Sợi tóc con trỏ xoay theo UCS: nó vẫn đứng thẳng trên màn hình cho đến khi <Command id="PLAN" /> căn góc nhìn theo UCS. UCSFOLLOW và UCSVP. <Keyword id="OBject" /> trên kích thước, và Group khi chọn. Độ sâu mà một UCS hình chiếu vuông góc giữ. Lần dừng Press ENTER to continue trong một danh sách dài.

## Questions

### Cách đưa UCS về World trong CAD?

Chạy UCS và nhấn Enter: <Keyword id="World" /> là mặc định. Để lại nhìn thẳng xuống bản vẽ, chạy <Command id="PLAN" /> và chọn <Keyword command="PLAN" id="World" />.

### Cách xoay UCS trong CAD?

Chạy UCS, chọn <Keyword id="Z" /> và nhập góc: `30` xoay X và Y 30 độ ngược chiều kim đồng hồ. <Keyword id="X" /> và <Keyword id="Y" /> dựng nghiêng mặt phẳng XY lên, mặc định 90 độ.

### UCS và WCS khác nhau thế nào?

Hệ tọa độ thế giới (WCS) không bao giờ di chuyển; hệ tọa độ người dùng (UCS) là hệ bạn dời và xoay. Lúc đầu hai hệ trùng nhau, và UCS báo UCS hiện hành là `*WORLD*`. Tọa độ bạn nhập được hiểu trong UCS, và những gì bạn vẽ nằm trên mặt phẳng XY của nó.

### Cách vẽ trên một mặt của khối 3D?

Dời UCS lên mặt đó. UCS, <Keyword id="Face" />, rồi nhấp vào mặt và nhấn Enter: UCS nằm trên mặt đó, Z hướng ra ngoài khối rắn. Với mặt trên của hình hộp, chỉ cần gốc tọa độ cũng đủ: UCS, rồi một góc của mặt trên, rồi Enter, như phần minh họa. Sau đó hãy vẽ: những gì bạn vẽ nằm trên mặt đó.
