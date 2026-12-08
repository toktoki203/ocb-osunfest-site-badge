# OCB OSUNFEST — Product Holding Achievement Hub

> **Trạng thái:** Bản dựng demo / reconstructed implementation  
> **Mục tiêu:** Tái dựng giao diện và luồng trải nghiệm “Mảnh ghép OCB” dựa trên tài liệu yêu cầu hiện có. Đây **không phải source code gốc** của hệ thống OCB và chưa được kết nối với hệ thống nội bộ.

## 1. Tổng quan

OCB OSUNFEST Achievement Hub là giao diện demo gamification cho hành trình Product Holding của CBNV. Người dùng nhập Sale Code để xem trạng thái badge, mảnh ghép, huy hiệu tháng và huy hiệu thử thách.

Repository này được chuẩn bị làm nền tảng cho bản triển khai React + TypeScript + Vite. Các rule nghiệp vụ chưa được phê duyệt phải được giữ ở trạng thái cấu hình/chờ xác nhận, không tự suy diễn thành quy tắc production.

## 2. Phạm vi bản demo

- Giao diện responsive cho màn hình desktop và mobile.
- Tra cứu bằng Sale Code demo: `OSF-PLUS-FULL-1111`.
- Khu vực mảnh ghép OCB: mảnh đã mở hiển thị màu; mảnh chưa mở hiển thị grayscale và trạng thái khóa.
- Hiển thị khung Silver / Gold / Diamond kể cả khi chưa đạt.
- Huy hiệu tháng: danh mục đủ 12 tháng; dữ liệu artwork demo hiện chỉ mô phỏng tháng 11 đã mở.
- Huy hiệu thử thách: cấu trúc danh mục 25 badge theo nhóm.
- Các trạng thái hiển thị: `LOCKED`, `IN_PROGRESS`, `PENDING`, `ACHIEVED`, `UPGRADED`, `EXPIRED`, `NOT_APPLICABLE`, `PERIOD_CLOSED`.
- Các tương tác demo và bản xem trước/in PDF (nếu được triển khai trong phiên bản hiện tại).

**Lưu ý:** Sale Code demo chỉ dùng để kiểm thử giao diện. Không nhập Sale Code thật hoặc dữ liệu CBNV thật vào bản public này.

## 3. Định hướng giao diện

- Giữ tinh thần thiết kế OSUNFEST hiện có, không tự ý redesign toàn bộ.
- Hero/background sử dụng ảnh gốc sắc nét, không blur và không phủ overlay quá nặng.
- Các panel tra cứu và badge theo phong cách Liquid Glass, bảo đảm độ tương phản và khả năng đọc.
- Bố cục desktop: khu vực tra cứu và mini badge ở bên trái; “Huy hiệu tháng” và “Huy hiệu thử thách” ở bên phải.
- Badge hiển thị dạng lưới ngang, ưu tiên 5 badge mỗi hàng; có thể mở rộng hoặc cuộn để xem thêm.
- Badge bị khóa vẫn phải nhìn thấy, dùng artwork grayscale/lock và mô tả điều kiện mở khóa.
- Mảnh ghép có hiệu ứng floating nhẹ; không để hiệu ứng gây cản trở thao tác hoặc làm giảm khả năng đọc.

## 4. Rule nghiệp vụ đã ghi nhận

### OCB START

Đối tượng: CBNV thử việc.

- Nhóm sản phẩm: CASA, OMNI, Debit.
- Bộ mini badge dự kiến gồm 3 badge tương ứng.
- Điều kiện hoàn thành bộ START và điểm thưởng phải được xác nhận theo văn bản nghiệp vụ cuối cùng trước khi bật production.
- START không mặc định được nhận huy hiệu tháng.

### OCB PLUS

Đối tượng: CBNV chính thức.

- Nhóm sản phẩm: CASA, OMNI, Card, Savings.
- Bộ mini badge dự kiến gồm 4 badge tương ứng.
- Điều kiện hoàn thành PLUS và điểm thưởng/huy hiệu tháng cần được đối chiếu với rule đã phê duyệt trước khi bật production.

### Các mini badge

| Badge | Điều kiện đã ghi nhận |
|---|---|
| Tài khoản vững vàng | CASA không phải tài khoản nhận lương; số dư từ 100.000 VND |
| Chủ động trên OMNI | Có ít nhất 1 giao dịch chuyển tiền, nạp tiền hoặc thanh toán hóa đơn |
| Chi tiêu qua thẻ | START: Debit; PLUS: Debit/Credit |
| Tích lũy tương lai | E-Savings/Flexi Savings từ 1.000.000 VND; áp dụng PLUS theo rule đã ghi nhận |

### Huy hiệu tháng và thử thách

- Danh mục huy hiệu tháng có đúng 12 tháng.
- Artwork mockup hiện có đánh dấu tháng 11 là tháng đang mở; các tháng còn lại thể hiện trạng thái khóa theo thiết kế.
- Danh mục thử thách gồm 25 badge, chia theo các nhóm Tài khoản, OMNI, Debit, Credit, Savings và các nhóm sưu tập/thử thách liên quan.
- Không tự suy diễn điều kiện nhận Diamond hoặc các rule thử thách chưa được phê duyệt.

### Khung Silver / Gold / Diamond

Các mốc số tháng liên tiếp từng được đề xuất là cấu hình tham khảo, **chưa được xem là rule chính thức** nếu chưa có phê duyệt nghiệp vụ. Không hard-code các mốc này như điều kiện trao thưởng production.

## 5. Kiến trúc và công nghệ dự kiến

Bản dựng hướng tới:

- React
- TypeScript
- Vite
- CSS responsive
- Tách riêng catalog badge, domain status, demo data và UI components

Các lệnh dự kiến sau khi source code được bổ sung:

```bash
npm install
npm run dev
```

Kiểm tra chất lượng (nếu đã được cấu hình trong package):

```bash
npm run typecheck
npm run test
npm run build
```

## 6. Cấu trúc thư mục dự kiến

```text
.
├── public/
│   └── assets/
├── src/
│   ├── components/
│   ├── data/
│   ├── domain/
│   ├── services/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── docs/
│   ├── BUSINESS_RULES.md
│   └── ASSET_IMPORT_GUIDE.md
├── index.html
├── package.json
└── README.md
```

Cấu trúc này là định hướng tổ chức source; chỉ những file thực sự xuất hiện trong repository mới được xem là đã triển khai.

## 7. Tình trạng asset

Các artwork, ảnh nền và bộ badge gốc thuộc bộ tài liệu thiết kế OSUNFEST cần được nhập từ file nguồn có quyền sử dụng.

- Không thay artwork chính thức bằng hình minh họa tự tạo rồi gắn nhãn là asset OCB.
- Nếu dùng SVG placeholder để dựng UI, phải ghi rõ đó là placeholder.
- Khi bổ sung asset, giữ tên file dễ nhận biết, phân nhóm theo loại và cập nhật manifest/guide.
- Không commit file ZIP/ảnh dung lượng lớn nếu chưa kiểm tra quyền chia sẻ, dung lượng và chính sách repository.

## 8. Giới hạn và điều kiện trước production

Bản demo **không**:

- Kết nối OCB SSO hoặc hệ thống nhân sự.
- Truy vấn dữ liệu tài khoản, thẻ, OMNI hoặc tiền gửi thực tế.
- Xác minh quyền lợi CBNV từ hệ thống nguồn.
- Phát hành điểm thưởng, huy hiệu hoặc quyền đổi quà thực.
- Thay thế quy trình kiểm soát, đối soát hoặc phê duyệt nghiệp vụ.

Trước khi production cần tối thiểu:

1. Phê duyệt Business Rules và versioning rule.
2. Tích hợp xác thực/ủy quyền và API backend chính thức.
3. Đối soát dữ liệu từ hệ thống nguồn; xác định thời điểm chốt dữ liệu.
4. Chống cấp badge/điểm trùng lặp bằng idempotency.
5. Audit log cho tra cứu, tính điều kiện và cấp thưởng.
6. Kiểm thử bảo mật, phân quyền, tải và khả năng truy cập.
7. Phê duyệt chính thức toàn bộ artwork và nội dung truyền thông.

## 9. Bảo mật repository

Repository public không được chứa:

- `.env`, API key, token, mật khẩu hoặc thông tin đăng nhập.
- Sale Code thật, mã nhân viên hoặc dữ liệu định danh CBNV.
- Số dư, lịch sử giao dịch, dữ liệu tài khoản/thẻ hoặc dữ liệu khách hàng.
- Dữ liệu nội bộ chưa được phép công khai.
- Tài liệu hoặc artwork chưa được cấp quyền chia sẻ công khai.

Nếu phát hiện thông tin nhạy cảm đã commit, cần thu hồi/rotate secret ngay; xóa file ở commit mới không bảo đảm xóa được lịch sử Git.

## 10. Quy trình đóng góp

1. Tạo branch cho từng thay đổi.
2. Chỉ cập nhật rule sau khi có nguồn phê duyệt.
3. Ghi rõ thay đổi UI, logic và asset trong commit message.
4. Chạy typecheck, test và build trước khi merge.
5. Không đưa dữ liệu thật vào fixture, screenshot hoặc test snapshot.

---

**Disclaimer:** Đây là tài liệu mô tả phạm vi và định hướng của bản reconstructed demo. Không được hiểu là xác nhận hệ thống đã kết nối dữ liệu OCB hoặc các điều kiện thưởng đã được phê duyệt.
