# OSUNFEST v23 — bàn giao bản tái hiện
Baseline GitHub: `390a45a6492f6e9f9b199709f27b8dfb0e6e11d0`. Site nguồn v23: `901049edc9de8d380791f7222ad01a22a6b3ce57`.

## Chạy và triển khai
Với Node.js ≥20: `npm run dev` → http://127.0.0.1:5173. Dùng **OCB004**, kỳ 11/2026. Chạy `npm run check`, `npm run build`, rồi `npm run preview`. Deploy tĩnh từ `build/` hoặc trực tiếp từ `dist/`; phục vụ JS/MJS với MIME JavaScript.
- `dist/` và 84 asset giữ nguyên từng byte so với baseline. Không dùng bản React lưu trữ, không thay font, CSS, dữ liệu, ảnh hay animation.
- `scripts/serve.mjs`: chấp nhận `--strictPort` do hạ tầng preview truyền vào. Server đã báo lỗi khi cổng bận; không đổi logic phục vụ file.
- `docs/V23_PREVIEW_QA.md`: tài liệu này. Bản ChatGPT Sites dùng thêm cấu hình hosting riêng, không cần để chạy từ GitHub.

## Kiểm tra thực tế
- 17/17 test tự động; kiểm tra 84 ảnh, 48 mục core và 91 tham chiếu cục bộ; build thành công.
- Chrome: báo lỗi mã không hợp lệ, chuẩn hóa khoảng trắng/chữ thường cho OCB004; PLUS 4/4 tháng 11, 0/4 tháng 12 (thành tích tháng 11 vẫn xem được trong danh sách lịch sử; huy chương tháng 12 khóa); OCB002 1/4 và một mini chờ đối soát; OCBSTAR START 3/3.
- Mở chi tiết huy chương 11, phát lại hiệu ứng, mở studio; xuất thực tế PNG 1920×1080, 1080×1080, 1080×1920. Ảnh dọc được mở kiểm tra chữ tiếng Việt và không có tên khi checkbox tắt. PDF A4 5 trang mở được; trang đầu ghi DEMO và hiển thị đúng ảnh.
- Mảnh ghép: 2 trên/3 dưới; phím Space mở chi tiết Debit; khung Silver xem riêng và ghi mốc chờ phê duyệt. Kho quà “Chưa mở đổi”, bốn số dư là dấu gạch ngang.
- Iframe Chrome 1440/768/390/360 px: lưới lần lượt 5/3/2/2 cột; không tràn ngang và không có ảnh đã tải bị vỡ trong gallery thử. Modal 360 px cuộn dọc nội bộ.
- Bản preview dùng đúng `dist/`, nên đối chiếu visual bằng kiểm tra byte giữa source và bản build, cùng quan sát Chrome. Chưa thử máy iOS/Android thật, toàn bộ song song mọi bộ lọc, hay checklist trợ năng hoàn chỉnh.

## Giới hạn nghiệp vụ
Hồ sơ và kỳ thử là dữ liệu mẫu. Không bật cấp thưởng, đổi quà, ngưỡng nghiệp vụ hay SSO. Chưa có mascot/logo tách lớp hoặc video intro. Giữ các quyết định trong `docs/QUYET_DINH_CAN_PHE_DUYET.md` ở trạng thái chờ phê duyệt.
