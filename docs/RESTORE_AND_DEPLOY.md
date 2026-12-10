# Chạy, chỉnh sửa và triển khai source đã khôi phục

## 1. Chạy local

Ứng dụng chính là HTML/CSS/JavaScript module trong `dist/`, không có bước cài React/Vite. Với Node.js 20 trở lên:

```bash
npm run dev
```

Mở http://127.0.0.1:5173. Dùng `OCB004` để xem demo đầy đủ các phần đang được triển khai. Với Python:

```bash
python3 -m http.server 8000 --directory dist
```

## 2. Chọn đúng file để sửa

| Muốn sửa | File |
|---|---|
| Bố cục, trường nhập và dialog | `dist/index.html` |
| Màu, bố cục responsive, floating/hiệu ứng | `dist/style.css` |
| Luồng tra cứu, gallery, badge detail | `dist/app.js` |
| Tên, mô tả, nhóm, mapping ảnh badge | `dist/catalog.mjs` |
| Chọn record, khóa/mở, điều kiện hiển thị | `dist/model.mjs`, `dist/eligibility.mjs` |
| Hiển thị bộ sưu tập | `dist/collection.mjs` |
| Xuất ảnh bảng vinh danh | `dist/honors.mjs` |
| Mapping sản phẩm | `dist/data/product-artwork.json` |

Nếu thay catalog, chạy `npm run export:data`. Ba file được tạo lại là `badge-catalog.v2.json`, `rules.draft.v1.json` và `asset-manifest.v2.json`. Runtime đang đọc catalog module; các JSON là dữ liệu bàn giao cho tích hợp.

## 3. Kiểm tra trước khi đưa lên hosting

```bash
npm run check
npm run build
npm run preview
```

Mở URL preview, thử `OCB004`, `OCB002`, `OCBSTAR`, nhập mã không hợp lệ, đổi bộ lọc/tháng, mở chi tiết và xuất ảnh. Kiểm tra desktop/mobile sau các thay đổi giao diện.

## 4. Triển khai tĩnh

- Thư mục xuất: `build/` sau `npm run build`.
- Có thể phục vụ `dist/` trực tiếp nếu hosting chỉ nhận thư mục tĩnh.
- Cần phục vụ `.js` và `.mjs` với MIME JavaScript; ảnh và JSON giữ đường dẫn tương đối.
- Không cần token của Site gốc, database hoặc environment variable để chạy demo.
- Google Fonts là tài nguyên ngoài được source gốc tham chiếu; font hệ thống được dùng nếu tài nguyên này không tải được.

Lần bàn giao này cập nhật repository GitHub. Việc triển khai lên một hosting mới là thao tác riêng.

## 5. Bản dựng React trước đây

Bản dựng lại cũ được chuyển vào `archive/react-demo/`, giữ source, cấu hình và tài liệu cũ để đối chiếu. Muốn chạy riêng bản đó, vào đúng thư mục và cài dependency theo README trong đó. Bản gốc v23 ở root không phụ thuộc vào thư mục archive.

## 6. Các phần chưa có trong source

Đây vẫn là demo với fixture giả. Source không bao gồm backend tính điểm production, SSO OCB hoặc kho dữ liệu CBNV. Các quyết định nghiệp vụ còn chờ phê duyệt được giữ trong `QUYET_DINH_CAN_PHE_DUYET.md`; việc khôi phục ảnh/source không thay đổi trạng thái đó.
