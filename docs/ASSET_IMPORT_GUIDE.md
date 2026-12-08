# Asset Import Guide

## Nguyên tắc

Repository hiện chỉ có placeholder CSS/UI, chưa chứa artwork gốc OSUNFEST. Không được gắn nhãn placeholder là tài sản thương hiệu chính thức.

## Asset cần nhập

Khi có file gốc được cấp quyền sử dụng, có thể tổ chức theo cấu trúc:

- public/assets/background/ — ảnh nền desktop/mobile.
- public/assets/puzzle/ — artwork mảnh ghép.
- public/assets/monthly/ — 12 huy hiệu tháng.
- public/assets/challenges/ — 25 huy hiệu thử thách.
- public/assets/frames/ — Silver, Gold, Diamond.
- public/assets/mascot/ — mascot OSUNFEST được duyệt.

## Quy tắc file

- Giữ file gốc, không ghi đè bản nguồn.
- Dùng tên file rõ ràng, không dấu, có nhóm và số thứ tự.
- Ưu tiên WebP/AVIF cho ảnh web sau khi giữ lại bản gốc chất lượng cao.
- Kiểm tra kích thước, tỷ lệ, độ trong suốt và vùng an toàn.
- Không commit asset nội bộ/chưa được phép công khai vào repository public.
- Với asset lớn, cân nhắc Git LFS hoặc kho lưu trữ được tổ chức phê duyệt.

## Thay placeholder

Sau khi import, cập nhật catalog và CSS/component tương ứng. Kiểm tra desktop/mobile, độ sắc nét, tương phản của trạng thái locked/grayscale và quyền hiển thị của artwork.

## Chưa có asset gốc?

Giữ nguyên CSS artwork demo hiện tại. Không tạo hình giả có logo/mascot OCB rồi trình bày như artwork chính thức.