# OCB OSUNFEST — Product Holding Achievement Hub

> **Trạng thái:** Reconstructed demo implementation  
> **Phạm vi:** Bản dựng giao diện React + TypeScript + Vite từ đặc tả dự án; không phải source code gốc của OCB và chưa kết nối hệ thống nội bộ.

## Tổng quan

OCB OSUNFEST Achievement Hub mô phỏng trải nghiệm “Mảnh ghép OCB” cho hành trình Product Holding: tra cứu Sale Code, theo dõi mini badge, mảnh ghép, huy hiệu tháng, huy hiệu thử thách và các khung Silver / Gold / Diamond.

Bản demo hiện chạy bằng dữ liệu mẫu ở frontend. Không nhập dữ liệu CBNV thật hoặc thông tin tài khoản/thẻ thật vào repository public này.

## Chạy dự án

Yêu cầu: Node.js 18+ và npm.

~~~bash
npm install
npm run dev
~~~

Mở URL local được Vite hiển thị (mặc định http://localhost:5173).

Kiểm tra TypeScript và build production:

~~~bash
npm run typecheck
npm run build
npm run preview
~~~

## Sale Code demo

~~~text
OSF-PLUS-FULL-1111
~~~

Mã này là fixture giả lập để xem giao diện. Các trạng thái mini badge, mảnh ghép, tháng 11 và thử thách không phản ánh quyền lợi của nhân viên thực tế.

## Tính năng đang có

- Responsive UI desktop/mobile theo hướng OCB OSUNFEST.
- Tra cứu Sale Code demo; mã không hợp lệ hiển thị trạng thái không tìm thấy.
- 4 mini badge: CASA, OMNI, Card, Savings.
- Mảnh ghép hiển thị màu khi mở và grayscale khi khóa, có floating motion nhẹ.
- Khung Silver / Gold / Diamond luôn hiển thị, trạng thái khóa trong demo.
- Bộ sưu tập huy hiệu tháng gồm đủ 12 tháng; tháng 11 mở trong fixture demo.
- Bộ sưu tập 25 huy hiệu thử thách thuộc 5 nhóm: Tài khoản, OMNI, Debit, Credit, Savings.
- Hiển thị trạng thái ACHIEVED, LOCKED, IN_PROGRESS, PENDING, UPGRADED, EXPIRED, NOT_APPLICABLE và PERIOD_CLOSED.

## Cấu trúc source

~~~text
.
├── docs/
│   ├── ASSET_IMPORT_GUIDE.md
│   └── BUSINESS_RULES.md
├── public/
│   └── assets/
│       └── README.md
├── src/
│   ├── data/
│   │   └── catalog.ts
│   ├── domain/
│   │   └── status.ts
│   ├── services/
│   │   └── demoRepository.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
~~~

## Rule nghiệp vụ

Các rule đã ghi nhận được tổng hợp tại docs/BUSINESS_RULES.md. Một số điều kiện còn cần phê duyệt, bao gồm chi tiết cấp điểm, điều kiện đủ tháng, thử thách và mốc nâng hạng Silver / Gold / Diamond.

Không coi fixture trong source là rule production. Trước khi kết nối dữ liệu thật cần có rule versioning, phê duyệt nghiệp vụ, kiểm soát thời điểm chốt dữ liệu, đối soát và audit trail.

## Asset

Hiện repository chưa chứa artwork gốc OSUNFEST. Giao diện đang dùng CSS, biểu tượng ký hiệu và placeholder để mô phỏng bố cục/trạng thái. Xem docs/ASSET_IMPORT_GUIDE.md trước khi thêm ảnh nền, mascot, puzzle, monthly badges, challenge badges hoặc tier frames chính thức.

Không được gắn nhãn hình placeholder là artwork OCB chính thức.

## Giới hạn bản demo

Bản demo không:
- Kết nối OCB SSO hoặc hệ thống nhân sự.
- Truy vấn dữ liệu CASA, OMNI, thẻ hoặc tiền gửi thực tế.
- Xác minh quyền lợi nhân viên từ hệ thống nguồn.
- Phát hành điểm, badge hoặc quyền đổi quà thực.
- Thay thế quy trình kiểm soát, đối soát và phê duyệt nghiệp vụ.

## Trước khi production

1. Phê duyệt đầy đủ Business Rules và versioning.
2. Tích hợp SSO, backend và API được ủy quyền.
3. Định nghĩa nguồn dữ liệu, độ trễ và thời điểm chốt.
4. Chống cấp badge/điểm trùng lặp bằng idempotency.
5. Lưu audit log cho tra cứu, tính điều kiện và cấp thưởng.
6. Kiểm thử bảo mật, phân quyền, tải và accessibility.
7. Phê duyệt artwork và quyền công khai tài sản thương hiệu.

## Bảo mật repository public

Không commit:
- API key, token, mật khẩu, file .env hoặc thông tin đăng nhập.
- Sale Code thật, mã nhân viên hoặc dữ liệu định danh CBNV.
- Số dư, lịch sử giao dịch, dữ liệu tài khoản/thẻ hoặc dữ liệu khách hàng.
- Tài liệu nội bộ và artwork chưa được phép công khai.

Nếu secret đã được commit, cần thu hồi/rotate ngay. Xóa file trong commit mới không xóa secret khỏi lịch sử Git.

---

**Disclaimer:** Đây là bản dựng demo được tái tạo từ đặc tả, không phải source code gốc hoặc hệ thống chính thức của OCB.
