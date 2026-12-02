---
title: "Lệnh LTSCALE (tỷ lệ kiểu đường) trong AutoCAD"
metaTitle: "Lệnh LTSCALE (LTS): tỷ lệ nét đứt trong CAD"
description: "Lệnh LTSCALE (LTS) đặt tỷ lệ kiểu đường cho toàn bản vẽ, để nét đứt hiện rõ các nét gạch ở mọi kích thước. Dùng thử miễn phí ngay trên trình duyệt."
before: "Một tấm dài 4 mét, lỗ được vẽ với HIDDEN và các trục với CENTER, ở tỷ lệ kiểu đường mặc định là 1: các nét gạch quá nhỏ để nhìn thấy."
figure: "Cùng tấm đó sau LTSCALE 20: các nét gạch của lỗ và các trục được vẽ dài gấp 20 lần."
sourceHash: "33b956c956fa"
---

Lệnh LTSCALE đặt hệ số tỷ lệ kiểu đường toàn cục: độ dài của các nét gạch và khoảng hở của mọi kiểu nét đứt trong bản vẽ. Lệnh hỏi hệ số mới, đề xuất hệ số hiện hành, là 1.0000 trong bản vẽ mới: 2 làm mọi nét gạch dài gấp đôi, 0.5 ngắn còn một nửa. Hệ số phải lớn hơn 0, nếu không lệnh báo <Message id="positiveNonzero" /> và hỏi lại, và `1/2` và `1e3` được đọc là số. Một thay đổi vẽ lại toàn bộ bản vẽ, `Regenerating model.` như AutoCAD 2027 ghi, và được lưu cùng bản vẽ; đó là một bước mà <Command id="U" /> hoàn tác. Khi nhập kèm dấu nháy đơn trong một lệnh, `'LTSCALE`, bản vẽ được vẽ lại khi lệnh đó kết thúc.

Kiểu đường là những mẫu làm cho bản vẽ cỡ tờ giấy: trong một bản vẽ rộng 4 mét, đơn vị milimét, mẫu của CENTER, dài khoảng 51 đơn vị, lặp lại chừng 80 lần trên chiều rộng đó, quá nhỏ để nhìn thấy, và một đường ngắn hơn một mẫu được vẽ thành nét liền. Tỷ lệ nên dùng thường là tỷ lệ của chính bản vẽ: 20 cho bản vẽ đọc ở 1:20, 50 ở 1:50.

## Missing

Linetype Manager, trong đó Global scale factor là LTSCALE và Current object scale là CELTSCALE. PSLTSCALE và MSLTSCALE, vì không có không gian giấy. Hình dạng của các kiểu đường phức hợp như BATTING, được vẽ thành các khoảng hở của chúng.

## Questions

### Lệnh tắt của LTSCALE trong CAD là gì?

`LTS`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_LTSCALE` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao nét đứt trong CAD không hiện, chỉ thấy nét liền?

Mẫu của nó không vừa với bản vẽ ở tỷ lệ hiện hành. Một đường ngắn hơn một lần lặp của mẫu được vẽ thành nét liền; một đường dài ở tỷ lệ nhỏ thì các nét gạch sít nhau đến mức trông như nét liền. Tăng LTSCALE cho bản vẽ lớn, giảm cho bản vẽ nhỏ, cho đến khi các nét gạch hiện ra.

### Nên đặt LTSCALE bằng bao nhiêu?

Bằng tỷ lệ của bản vẽ: bản vẽ đơn vị milimét để đọc ở 1:50 thì `50`. Với bản vẽ cỡ tờ giấy, 1.

### LTSCALE và kiểu đường khác nhau thế nào?

Kiểu đường, đặt bằng <Command id="LINETYPE" /> hoặc theo lớp, là mẫu: nét gạch, chấm và khoảng hở. LTSCALE là độ dài vẽ ra của mẫu đó, cùng một hệ số cho mọi đối tượng trong bản vẽ.
