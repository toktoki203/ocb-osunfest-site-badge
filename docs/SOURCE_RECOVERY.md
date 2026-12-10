# Báo cáo khôi phục source OSUNFEST

**Ngày:** 10/12/2026.

## Nguồn được xác minh

- Site: [OCB OSUNFEST | Bộ sưu tập huy hiệu](https://ocb-osunfest-achievements.nguoidungthongminh25.chatgpt.site).
- Saved version: **23**.
- Source commit: `901049edc9de8d380791f7222ad01a22a6b3ce57`.
- Commit của bản demo GitHub trước khi nhập: `ef725b52c9f7f3c7027dfa0cd8a4ba56e985123e`.

Source được lấy từ repository gắn với saved version của Site. Ứng dụng HTML/CSS/JS và các file ảnh được phục hồi từ source đó. Bộ manifest [`source-v23-manifest.json`](source-v23-manifest.json) ghi kích thước và SHA-256 của **109 file nguồn** trước khi thêm hướng dẫn/script của lần bàn giao.

## Phạm vi thu hồi

| Nhóm | Số lượng | Dung lượng trước đồng bộ JSON |
|---|---:|---:|
| Ứng dụng trong `dist/` | 99 file | 55.013.264 byte |
| Ảnh/biểu tượng trong `dist/assets/` | 84 file | 54.846.826 byte |
| Guide/handoff gốc | 5 file | Giữ nguyên |
| File test gốc | 3 file | Giữ nguyên |
| Script export gốc | 1 file | Giữ nguyên |
| Material bổ sung | 20 file | 16.746.997 byte |

84 asset Site gồm 69 PNG, 7 WebP, 6 SVG và 2 JPG. Material bổ sung có 18 ảnh, 1 ZIP và 1 README giải nén. Tổng cộng **102 ảnh/biểu tượng** trong source và material bổ sung, chưa tính các bản ảnh bên trong ZIP.

## Những thay đổi phục vụ bàn giao

1. Chuyển bản React dựng lại trước đây vào `archive/react-demo/`. Lịch sử commit trước đó vẫn được giữ.
2. Đặt ứng dụng tĩnh gốc tại `dist/`, cùng các test, export script và guide gốc.
3. Giữ README nguồn nguyên văn tại `docs/README_ORIGINAL_V23.md`; viết README mới phản ánh đúng v23.
4. Dùng `scripts-export.mjs` gốc để tái tạo ba JSON tích hợp. Có **37 mapping artwork** trong hai JSON catalog/manifest cũ chưa khớp `catalog.mjs`; sau tái tạo chúng khớp module đang chạy. Quy tắc vẫn ở trạng thái dự thảo, `activeExpression` vẫn là `null`.
5. Thêm script chạy local, kiểm tra asset và sao chép bản triển khai; không thêm dependency bên ngoài.
6. Bổ sung material, danh mục và manifest nguồn gốc. Nội dung 20 file material giữ nguyên byte; một số tên được đổi sang ASCII.

Manifest nguồn ghi đường dẫn **tại source gốc**. Vì vậy mục `README.md` trong manifest tương ứng với `docs/README_ORIGINAL_V23.md` của repo này; ba JSON đã tái tạo có thể khác hash nguồn. Các file runtime còn lại, ảnh và guide gốc giữ nguyên nội dung.

Không đưa metadata liên kết xuất bản Site vào bản GitHub độc lập. Source demo không cần thông tin đó để chạy qua HTTP.

## Kiểm tra trước khi bàn giao

- `npm run check`: **17/17** bài kiểm thử gốc đạt; JavaScript kiểm tra cú pháp đạt.
- Asset validator: **91 đường dẫn cục bộ** hợp lệ; đủ **84 ảnh**; JSON catalog/manifest khớp artwork runtime.
- `npm run build`: tạo thành công thư mục `build/` và giữ nguyên `dist/`.
- Toàn bộ 84 asset được đối chiếu byte với source v23: giữ nguyên.
- Các link nội bộ trong README và tài liệu mới được kiểm tra: không thiếu đích đến.
- Server local đã kiểm tra phản hồi HTML/module, MIME ảnh và lỗi file không tồn tại. Chưa thực hiện kiểm tra giao diện trực quan bằng trình duyệt trong lần khôi phục này.

## Giới hạn đã xác minh

- Source và artwork thuộc Site v23 đã thu hồi; chưa có file mascot/logo độc lập hoặc video intro trong bộ này.
- 10 badge concept là crop có nền theo README gốc, chỉ để tham khảo.
- Có đủ 12 file thiết kế huy chương tháng nhưng runtime v23 chủ động chỉ mở artwork tháng 11.
- Source là demo dùng dữ liệu giả; không có backend production hoặc dữ liệu nhân viên thực.
- Các guide viết trước v23 có thể còn câu mô tả thiếu artwork. Catalog runtime và danh mục asset hiện tại phản ánh nội dung đã thu hồi.
