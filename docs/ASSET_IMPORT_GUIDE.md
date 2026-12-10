# Hướng dẫn sử dụng và cập nhật asset

## Asset hiện có

Source v23 đã có đầy đủ **84 file ảnh/biểu tượng đang lưu trong source**, bao gồm hero desktop/mobile, các mảnh sản phẩm, bộ START/PLUS, mini badge, huy chương tháng, thử thách, khung, bản HIRES và design board. Xem [danh mục](ASSET_CATALOG.md).

Ứng dụng dùng đường dẫn tương đối `assets/...` tính từ `dist/index.html`. Giữ file chạy tại `dist/assets/`; material bổ sung nằm trong `design-assets/` ở cấp repository và chưa tự động đưa vào giao diện.

## Thay hoặc thêm một artwork

1. Thêm file vào nhóm phù hợp trong `dist/assets/`, giữ tên rõ ràng và không có dấu cách.
2. Cập nhật `dist/catalog.mjs` nếu thay artwork của catalog A–E. Các mapping chi tiết khác nằm trong `dist/data/product-artwork.json`, `dist/app.js`, `dist/honors.mjs` và `dist/legacy.mjs`.
3. Chạy `npm run export:data` để đồng bộ ba JSON tích hợp.
4. Chạy `npm run check` rồi kiểm tra ảnh, trạng thái màu/xám, khung và xuất PNG trên trình duyệt.
5. Chạy `npm run build` để tạo lại bản triển khai.

Không đổi tên hoặc xóa ảnh dựa chỉ trên catalog A–E: bộ xuất bảng vinh danh, bộ sưu tập cũ và các reference board có mapping riêng.

## Vai trò các nhóm

- `product-v3/`: 60 PNG, gồm bản thường và HIRES. Catalog runtime dùng bản HIRES ở một số mini/monthly badge.
- `boards/`: sáu design board nguyên tấm; giữ làm tham chiếu thiết kế.
- PNG/SVG ring và các WebP ở cấp `assets/`: vẫn thuộc source gốc và có thể được sử dụng bởi collection/legacy/export.
- `design-assets/originals/`: background và poster đã thu hồi nguyên bản.
- `design-assets/references/` và `concepts/`: hình tham khảo, không tự thay thế artwork hoặc điều kiện nghiệp vụ của ứng dụng.

Các huy chương tháng khác tháng 11 vẫn được giữ khóa trong catalog v23 dù có file thiết kế trong thư mục. Có file ảnh không đồng nghĩa badge được mở hoặc người dùng đã đạt điều kiện.
