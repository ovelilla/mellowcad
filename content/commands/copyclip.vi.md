---
title: "Lệnh COPYCLIP (sao chép vào bảng tạm) trong AutoCAD"
metaTitle: "Lệnh COPYCLIP (Ctrl+C): copy, dán trong CAD"
description: "Cách dùng lệnh COPYCLIP (Ctrl+C) cùng CUTCLIP, COPYBASE và PASTECLIP: sao chép đối tượng vào bảng tạm và dán tại một điểm. Dùng thử miễn phí trên trình duyệt."
figure: "COPYCLIP lỗ của một tấm, rồi PASTECLIP tại 65,20: bản sao được đặt ở đó theo góc dưới bên trái, thành lỗ thứ hai."
sourceHash: "f84c995e7c2b"
---

Lệnh COPYCLIP (sao chép vào bảng tạm) sao chép các đối tượng bạn chọn vào bảng tạm, cùng các lớp, kiểu và khối mà chúng dùng; bản vẽ không thay đổi, và các đối tượng được chọn trước lệnh vẫn được chọn. Ctrl+C chạy lệnh này và hủy lệnh đang chạy. Sau đó <Command id="PASTECLIP" />, Ctrl+V, hỏi điểm chèn: các đối tượng đi theo con trỏ và được đặt với góc dưới bên trái của phạm vi chúng tại điểm đó, trong UCS hiện hành, tất cả trong một bước mà <Command id="U" /> hoàn tác được. Có thể dán vào chính bản vẽ đó hoặc một bản vẽ khác: bảng tạm là của hệ thống, nên bản vẽ ở một tab khác cũng đọc được, nếu trình duyệt cho phép trang đọc bảng tạm. Khi một lớp, kiểu hoặc khối được dán trùng tên với một lớp, kiểu hoặc khối bản vẽ đã có, bản vẽ dùng cái của chính nó.

<Command id="CUTCLIP" />, Ctrl+X, sao chép các đối tượng rồi xóa chúng, như ERASE. <Command id="COPYBASE" />, Ctrl+Shift+C, hỏi điểm cơ sở trước, và khi đó PASTECLIP đặt các đối tượng theo điểm này thay vì theo góc của chúng, nên chúng nằm đúng chỗ bạn muốn. Ctrl+A chọn mọi đối tượng trong bản vẽ.

## Missing

PASTEBLOCK và CUTBASE, nên Ctrl+Shift+V và Ctrl+Shift+X được để lại cho trình duyệt, cũng như Ctrl+Shift+A. PASTEORIG, PASTESPEC, kéo đối tượng giữa các cửa sổ, và văn bản từ chương trình khác được dán thành văn bản nhiều dòng. Các lựa chọn ẩn của INSERT tại điểm chèn của PASTECLIP, nên khi dán không thể đổi tỷ lệ, xoay hay phá vỡ đối tượng.

## Questions

### COPY và COPYCLIP khác nhau thế nào?

<Command id="COPY" /> đặt các bản sao trong cùng bản vẽ, từ một điểm cơ sở đến điểm thứ hai. COPYCLIP đưa đối tượng vào bảng tạm, để dán bằng PASTECLIP vào bản vẽ này hoặc bản vẽ khác.

### Cách copy có điểm cơ sở trong CAD?

Nhấn Ctrl+Shift+C hoặc gõ `COPYBASE`, chỉ định điểm cơ sở rồi chọn đối tượng. Sau đó Ctrl+V đặt chúng theo điểm này.

### Cách copy đối tượng từ bản vẽ này sang bản vẽ khác?

Chọn chúng và nhấn Ctrl+C, mở bản vẽ kia và nhấn Ctrl+V, rồi chọn điểm chèn. Lớp, kiểu và khối của chúng đi kèm theo.

### Vì sao không dán (paste) được trong CAD?

Trình duyệt có thể hỏi trang có được đọc bảng tạm không: hãy cho phép. Nếu bị từ chối, PASTECLIP dán thứ được sao chép gần nhất trong cùng trang. Nếu chưa sao chép gì, lệnh không dán gì.
