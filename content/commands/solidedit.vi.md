---
title: "Lệnh SOLIDEDIT (sửa khối rắn) trong AutoCAD"
metaTitle: "Lệnh SOLIDEDIT trong CAD: sửa mặt khối 3D"
description: "Cách dùng lệnh SOLIDEDIT sửa các mặt của khối rắn 3D trong AutoCAD theo từng dòng nhắc: Extrude, Move, Rotate, Offset, Taper, Delete và Copy. Dùng thử miễn phí."
figure: "Mặt trên của một hình hộp được SOLIDEDIT đùn lên 15 với độ côn 15 độ: một hình chóp cụt trên hình hộp, nhìn từ hướng đông nam."
sourceHash: "775cdc271d4f"
---

Lệnh SOLIDEDIT sửa một khối rắn 3D theo các mặt của nó. Lệnh cho biết mỗi lần sửa có được kiểm tra không, rồi hỏi sửa gì: <Keyword id="Face" />, rồi lựa chọn mặt, rồi các mặt, rồi những gì lựa chọn đó cần. Mỗi lần sửa được thực hiện ngay, và các lựa chọn mặt được hỏi lại, nên một lượt chạy có thể sửa nhiều lần; <Keyword id="eXit" /> hoặc Enter rời các lựa chọn mặt, rồi rời lệnh. Các mặt kề bên đi theo một mặt: dời mặt trên của hình hộp lên thì các mặt bên dài ra để gặp nó.

Khối rắn giữ lớp và thuộc tính của nó nhưng mất những gì đã tạo ra nó: một hình hộp không còn là hình hộp. Cả lượt chạy là một bước hoàn tác, và <Keyword id="Undo" /> của nó lấy lại từng lần sửa bên trong lượt đó. Enter ở dòng nhắc `Command:` chạy lại lệnh từ câu hỏi đầu tiên. Nút các mặt của nhóm Sửa khối rắn chạy trực tiếp từng lựa chọn mặt. 3D của MellowCAD chỉ có khối rắn, và vẫn mới một phần.

## Options

### Face

Các lựa chọn mặt. Mỗi lựa chọn hỏi các mặt, cho đến khi Enter: một cú nhấp hoặc một điểm gõ vào lấy mặt gần bạn nhất bên dưới nó, hoặc hai mặt của một cạnh ở đó, và một mặt đã lấy rồi thì cho mặt phía sau nó. Khi đã lấy một mặt, <Keyword id="ALL" /> lấy mọi mặt của khối rắn đó; <Keyword id="Remove" /> thay vào đó bỏ các mặt khỏi nhóm, và <Keyword id="Undo" /> lấy lại lần chọn sau cùng. Chọn vào chỗ trống báo <Message id="noSolidsDetected" />. Chỉ các mặt của một khối rắn.

### Extrude

Hỏi chiều cao và góc côn: mỗi mặt mọc thành một lăng trụ, thêm vào khối rắn hoặc, với chiều cao âm, lấy đi khỏi khối, thu hẹp dần khi đi lên với góc dương. Enter ở dòng nhắc chiều cao lấy chiều cao mà các khối cơ sở hoặc <Command id="EXTRUDE" /> dùng lần trước.

### Move

Hỏi điểm cơ sở và điểm thứ hai: một mặt phẳng dời đi một khoảng bằng hình chiếu của đoạn đó lên pháp tuyến của nó, các mặt kề bên đi theo. Enter ở điểm thứ hai lấy điểm cơ sở làm độ dời.

### Rotate

Hỏi một trục, bằng hai điểm hoặc dọc theo <Keyword id="Xaxis" />, <Keyword id="Yaxis" /> hoặc <Keyword id="Zaxis" /> của UCS, hoặc vuông góc với màn hình bằng <Keyword id="View" />, rồi một góc: mặt xoay quanh trục theo quy tắc bàn tay phải.

### Offset

Hỏi khoảng cách: mặt dời ra ngoài theo pháp tuyến, hoặc vào trong với khoảng cách âm, các mặt kề bên đi theo, cả mặt cong quanh trục của nó. Một lần dời vào trong bằng nửa cạnh lớn nhất của hộp bao quanh khối rắn bị từ chối, và lệnh cho biết được dời tối đa bao xa.

### Taper

Hỏi điểm cơ sở, một điểm dọc theo trục côn và một góc: mặt nghiêng quanh đường nó gặp mặt phẳng qua điểm cơ sở, góc dương làm nó nghiêng vào trong dọc theo trục.

### Delete

Bỏ thành của một lỗ, lấp lỗ lại, hoặc dải bo góc hay vát mép, trả lại cạnh mà nó đã thay thế.

### Copy

Tạo một miền từ mỗi mặt phẳng, tại chỗ nó nằm hoặc dời đi bằng hai điểm, trên lớp hiện hành và với thuộc tính hiện hành.

### Undo

Ở các lựa chọn mặt, lấy lại lần sửa sau cùng của lượt chạy này; khi không còn lần nào, <Message id="commandCompletelyUndone" />.

### eXit

Rời các lựa chọn mặt về câu hỏi đầu tiên, và eXit của câu hỏi đó rời lệnh; Enter cũng vậy.

## Missing

<Keyword id="Edge" /> và <Keyword id="Body" />, và <Keyword id="coLor" /> và <Keyword id="mAterial" /> của các mặt, được đưa ra nhưng bị từ chối, cũng như <Keyword id="Path" /> của Extrude, trục theo đối tượng và góc <Keyword id="Reference" /> của Rotate. Crossing, Fence và CPolygon để chọn mặt. Dời, xoay, làm côn hoặc sao chép một mặt cong, dời song song một mặt cong giữa các mặt kề bên khác, xóa một mặt không phải thành lỗ hay dải bo, và một lần sửa thay đổi hình khối rắn nhiều đến mức một mặt làm mất một mặt khác. Các lần sửa bên cạnh một mặt đã đùn có độ côn. Một lần dời ra ngoài quá xa không tạo được, mà AutoCAD bỏ qua không báo còn MellowCAD vẫn tạo. Bản xem trước trong lúc bạn cho khoảng cách hoặc góc.

## Questions

### Cách sửa khối 3D trong CAD?

Chạy SOLIDEDIT, chọn <Keyword id="Face" /> rồi chọn việc cần làm: <Keyword id="Extrude" /> hoặc <Keyword id="Move" /> một mặt để khối cao hơn, <Keyword id="Delete" /> để lấp một lỗ, <Keyword id="Taper" /> để làm nghiêng một mặt bên. Chọn các mặt, nhấn Enter và trả lời các dòng nhắc của lựa chọn. Để nhấn hoặc kéo nhanh, <Command id="PRESSPULL" /> cũng kéo được một mặt.

### Cách đùn một mặt của khối 3D trong CAD?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Extrude" />, chọn mặt và nhấn Enter, rồi chiều cao và góc côn: `15` và `15` trong phần minh họa dựng một hình chóp cụt trên mặt trên của hình hộp.

### Cách xóa lỗ trên khối rắn trong CAD?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Delete" />, chọn thành lỗ và nhấn Enter: lỗ được lấp. Cách đó cũng bỏ được một bo góc hoặc vát mép.

### Lệnh SOLIDEDIT và PRESSPULL khác nhau thế nào?

<Command id="PRESSPULL" /> dời một mặt bằng cách kéo hoặc theo một khoảng cách, vuông góc với chính nó. SOLIDEDIT làm được điều đó và hơn thế: làm côn, xoay, dời song song, xóa và sao chép các mặt, nhiều mặt cùng lúc.
