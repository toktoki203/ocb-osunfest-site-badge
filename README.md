# OCB OSUNFEST — Site Badge

**Đã khôi phục source của Site gốc phiên bản 23, kèm toàn bộ 84 asset đang có trong source và bộ material bổ sung.** Đây là source của trải nghiệm **“OCB OSUNFEST | Bộ sưu tập huy hiệu”**, có thể chạy độc lập để xem, chỉnh sửa và triển khai lại.

- Site nguồn: [OCB OSUNFEST | Bộ sưu tập huy hiệu](https://ocb-osunfest-achievements.nguoidungthongminh25.chatgpt.site).
- Phiên bản nguồn: **23**, commit `901049edc9de8d380791f7222ad01a22a6b3ce57`.
- Ngày khôi phục vào repository: **10/12/2026**.
- Bản React dựng lại trước đây được giữ tại [`archive/react-demo/`](archive/react-demo/) để tham khảo. Ứng dụng chính hiện dùng source Site gốc trong [`dist/`](dist/).

![Ảnh nền desktop đang dùng trên Site](dist/assets/hero-desktop.jpg)

## Mở và chạy ngay

Yêu cầu **Node.js 20 trở lên**. Ứng dụng và các script chạy local không cần cài thư viện ngoài.

```bash
git clone https://github.com/toktoki203/ocb-osunfest-site-badge.git
cd ocb-osunfest-site-badge
npm run dev
```

Mở **http://127.0.0.1:5173**. Có thể truyền cổng hoặc host khác:

```bash
npm run dev -- --port 8000 --host 0.0.0.0
```

Nếu chỉ có Python, có thể chạy trực tiếp:

```bash
python3 -m http.server 8000 --directory dist
```

Không mở `dist/index.html` bằng `file://`, vì các JavaScript module cần được phục vụ qua HTTP.

## Mã xem thử

| Sale Code | Mục đích |
|---|---|
| **`OCB004`** | Xem hồ sơ demo đầy đủ các huy hiệu đang triển khai, các mảnh ghép và trạng thái khung |
| `OCB001` | PLUS đủ 4/4 mini badge trong kỳ mẫu |
| `OCB002` | Hồ sơ một phần, có trạng thái chờ đối soát |
| `OCB003` | Hồ sơ một phần, có trạng thái đang thực hiện |
| `OCBSTAR`, `START3` | START đủ 3/3 mini badge |
| `START0`, `PLUS0`, `PLUS4` | Các tình huống kiểm thử zero/full |

Mã `OSF-PLUS-FULL-1111` là fixture phục vụ kiểm tra giao diện và chỉ tự bật trên hostname local được source cho phép. Dùng **`OCB004`** khi cần một mã demo hoạt động cả trên bản triển khai tĩnh.

Source vẫn là **demo công khai**, dùng hồ sơ giả và kỳ minh họa `2026-11`. Huy chương tháng 11 đang được mở trong bộ thiết kế; các tháng khác giữ trạng thái khóa theo source. Backend nghiệp vụ, SSO và dữ liệu nhân viên thực chưa nằm trong repository này.

## Asset và material đã có

| Thư mục | Nội dung |
|---|---|
| [`dist/assets/`](dist/assets/) | **84 asset** của source Site gốc, khoảng 54,8 MB |
| [`dist/assets/product-v3/`](dist/assets/product-v3/) | **60 PNG**: mảnh sản phẩm, bộ START/PLUS, mini badge, huy chương, thử thách, khung và bản HIRES |
| [`dist/assets/boards/`](dist/assets/boards/) | **6 design board** nguyên tấm: A, B, C, D, E, E2 |
| [`design-assets/originals/backgrounds/`](design-assets/originals/backgrounds/) | 2 background OSUNFEST gốc 2400 × 2400 |
| [`design-assets/originals/campaign/`](design-assets/originals/campaign/) | Poster chặng 2 và poster quy tắc tính điểm |
| [`design-assets/references/`](design-assets/references/) | 3 hình tham khảo mảnh ghép/huy hiệu |
| [`design-assets/concepts/`](design-assets/concepts/) | ZIP concept, contact sheet và 10 PNG concept đã giải nén |

**Xem toàn bộ theo nhóm tại [Danh mục asset](docs/ASSET_CATALOG.md).** Tên file nguồn, kích thước byte và SHA-256 của material bổ sung được ghi trong [`design-assets/manifest.json`](design-assets/manifest.json).

Mascot có trong ảnh nền và một số artwork đã lưu. Bộ đã thu hồi **chưa có file mascot hoặc logo độc lập**. Bộ concept bổ sung là hình tham khảo; tiêu chí trong README concept không thay thế catalog hoặc rule của ứng dụng.

## Cấu trúc source

| Đường dẫn | Vai trò |
|---|---|
| [`dist/index.html`](dist/index.html), [`dist/style.css`](dist/style.css) | Bố cục và giao diện gốc |
| [`dist/app.js`](dist/app.js) | Tra cứu, bộ sưu tập, chi tiết, hiệu ứng và thao tác xuất |
| [`dist/catalog.mjs`](dist/catalog.mjs) | Catalog 48 mục A–E và đường dẫn artwork đang dùng |
| [`dist/model.mjs`](dist/model.mjs), [`dist/eligibility.mjs`](dist/eligibility.mjs) | Trạng thái, điều kiện hiển thị và fixture demo |
| [`dist/collection.mjs`](dist/collection.mjs), [`dist/honors.mjs`](dist/honors.mjs) | Bộ sưu tập và xuất bảng vinh danh |
| [`dist/legacy.mjs`](dist/legacy.mjs), [`dist/program.mjs`](dist/program.mjs) | Dữ liệu/mapping và nội dung chương trình gốc |
| [`dist/visual-demo.mjs`](dist/visual-demo.mjs) | Fixture phục vụ kiểm tra thiết kế |
| [`dist/data/`](dist/data/) | Catalog, rule dự thảo và manifest để tích hợp |
| [`scripts-export.mjs`](scripts-export.mjs) | Xuất lại các JSON tích hợp từ catalog hiện tại |
| [`tests/`](tests/), [`visual-demo.test.mjs`](visual-demo.test.mjs) | Các bài kiểm tra từ source gốc |
| [`scripts/`](scripts/) | Server local, kiểm tra asset và đóng gói thư mục triển khai |
| [`archive/react-demo/`](archive/react-demo/) | Bản React cũ được bảo tồn để đối chiếu |

`dist/` ở dự án này là **source tĩnh có thể chỉnh sửa**, được giữ theo cấu trúc của Site gốc và được theo dõi bằng Git. Không xóa thư mục này như thư mục build sinh ra của một dự án Vite.

## Kiểm tra và tạo bản triển khai

```bash
npm run check
npm run build
npm run preview
```

`npm run build` kiểm tra các đường dẫn asset rồi sao chép ứng dụng vào **`build/`**. Đưa nội dung thư mục `build/` lên static hosting hoặc dùng trực tiếp `dist/`. Chỉ các file ứng dụng được đưa vào bản chạy; material thiết kế và bản React lưu trữ vẫn ở repository.

Sau khi sửa catalog, cập nhật các JSON tích hợp bằng:

```bash
npm run export:data
```

Các `activeExpression` nghiệp vụ vẫn là `null` theo thiết kế gốc. Không có thay đổi rule hay cấp quyền thật trong lần khôi phục này.

## Guide để tiếp tục làm việc

- [Hướng dẫn sử dụng gốc](docs/HUONG_DAN_SU_DUNG.md).
- [Hướng dẫn chạy, chỉnh sửa và triển khai](docs/RESTORE_AND_DEPLOY.md).
- [Danh mục và vị trí toàn bộ asset](docs/ASSET_CATALOG.md).
- [Hướng dẫn nhập/thay asset](docs/ASSET_IMPORT_GUIDE.md).
- [Prompt tích hợp cho developer](docs/PROMPT_TICH_HOP_CHO_DEVELOPER.md).
- [Prompt triển khai cho designer](docs/PROMPT_TRIEN_KHAI_CHO_DESIGNER.md).
- [Checklist bàn giao](docs/HANDOFF_CHECKLIST.md).
- [Các quyết định nghiệp vụ đang chờ phê duyệt](docs/QUYET_DINH_CAN_PHE_DUYET.md).
- [Báo cáo khôi phục và nguồn gốc file](docs/SOURCE_RECOVERY.md).

Các guide gốc phản ánh thời điểm được viết và có thể còn mô tả artwork v2. Khi cần xác định ảnh hiện có, dùng catalog thực tế, danh mục asset và README này. [README nguyên bản v23](docs/README_ORIGINAL_V23.md) được giữ nguyên để đối chiếu.
