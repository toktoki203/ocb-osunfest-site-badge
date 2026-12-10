# Checklist bàn giao — Designer / Product / Dev / QA

## Designer
- [ ] Dùng mascot OSUNFEST gốc, không đổi thành hoa khác, ong thật hoặc nhân vật khác.
- [ ] Vẽ từng badge riêng, tránh crop từ board concept để dùng production.
- [ ] Đồng nhất #008C44 / #E39717 hoặc token OCB chính thức, sử dụng logo OCB chuẩn.
- [ ] Mỗi artwork có vector editable hoặc layer rõ ràng.
- [ ] Export SVG, PNG trong suốt ≥512×512, thumbnail 96 và 48.
- [ ] Kiểm tra tên/diacritics, đặc biệt chữ bé; text dài nên đặt ngoài artwork.
- [ ] Chuẩn bị spec animation thật (layer/rig) và static fallback.

## MKT / Product
- [ ] Duyệt cả 5 hệ A/B/C/D/E.
- [ ] Chốt tiêu chí PLUS, 12 chủ đề D, KPI tiers E, điểm START.
- [ ] Duyệt thông điệp công khai/brand và danh sách huy hiệu trước import.

## Developer
- [ ] Import dữ liệu master / achievement theo ID, không theo tên text.
- [ ] Có phân quyền và đối soát server; SaleCode không làm mật khẩu.
- [ ] A/B một lần, C theo tháng, D chỉ PLUS, E theo điều kiện riêng.
- [ ] 7 trạng thái map đúng, không trao badge pending/expired.
- [ ] Motion không ảnh hưởng FPS mobile; prefers-reduced-motion hoạt động.

## QA
- [ ] Dùng tài khoản demo START/PLUS mỗi trường hợp 0/3, 3/3, 0/4, 4/4.
- [ ] Kiểm tra chuyển tháng, chờ đối soát, hết kỳ, hạ cấp/đổi frame.
- [ ] Tên/logo/màu mascot chuẩn, kiểm tra 48/96/512 px.
- [ ] PDF/video/social không lộ mã Sales hoặc dữ liệu giao dịch nhạy cảm.
