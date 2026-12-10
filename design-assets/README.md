# Material thiết kế OSUNFEST bổ sung

Thư mục này lưu **20 file**, gồm 9 file nguồn đã thu hồi và 11 file được giải nén nguyên vẹn từ bộ concept. Tổng dung lượng nguồn: **16.746.997 byte**.

| Nhóm | Vị trí | Cách dùng |
|---|---|---|
| Ảnh nền | [`originals/backgrounds/`](originals/backgrounds/) | Hai JPG 2400 × 2400, giữ nguyên byte của file gốc |
| Poster | [`originals/campaign/`](originals/campaign/) | Ấn phẩm chặng 2 và quy tắc tính điểm |
| Hình tham khảo | [`references/`](references/) | Mockup mảnh ghép và bộ thử thách; tham khảo bố cục/thiết kế |
| Bộ concept | [`concepts/`](concepts/) | ZIP nguồn, contact sheet, 10 PNG và README gốc |

Các PNG trong bộ concept là ảnh crop có nền, theo mô tả của README đi kèm; không phải bộ asset trong suốt dùng trực tiếp cho từng badge. Đường dẫn chính xác của artwork đang chạy trên Site nằm trong [`../dist/catalog.mjs`](../dist/catalog.mjs) và [`../dist/assets/`](../dist/assets/).

![Contact sheet 10 concept](concepts/osunfest_10_badges_contact_sheet.png)

[`manifest.json`](manifest.json) ghi đường dẫn mới, tên file nguồn, phân loại, kích thước và SHA-256. Tên có dấu được đổi thành tên ASCII dễ dùng trong code; nội dung ảnh được giữ nguyên. Không có file mascot độc lập trong bộ thu hồi; mascot xuất hiện trong các ảnh nền/artwork.
