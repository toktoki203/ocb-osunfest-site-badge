# Business Rules — OCB OSUNFEST Product Holding

## Trạng thái tài liệu

Tài liệu này tổng hợp các rule đã được ghi nhận trong yêu cầu dự án. Đây chưa phải bộ quy tắc production đã được phê duyệt. Mọi điều kiện tính điểm, cấp badge và chốt kỳ phải được Product Owner/đơn vị nghiệp vụ xác nhận trước khi kết nối dữ liệu thật.

## 1. OCB START

Đối tượng: CBNV thử việc.

- Nhóm sản phẩm: CASA, OMNI, Debit.
- Dự kiến có 3 mini badge.
- Điều kiện hoàn thành bộ START và điểm thưởng cần đối chiếu văn bản cuối cùng.
- Không mặc định nhận huy hiệu tháng.

## 2. OCB PLUS

Đối tượng: CBNV chính thức.

- Nhóm sản phẩm: CASA, OMNI, Card, Savings.
- Dự kiến có 4 mini badge.
- Điều kiện hoàn thành PLUS, điểm thưởng và huy hiệu tháng phải căn cứ rule được phê duyệt.

## 3. Mini badge

| Badge | Điều kiện đã ghi nhận |
|---|---|
| Tài khoản vững vàng | CASA không phải tài khoản nhận lương; số dư tối thiểu 100.000 VND |
| Chủ động trên OMNI | Có ít nhất 1 giao dịch chuyển tiền, nạp tiền hoặc thanh toán hóa đơn |
| Chi tiêu qua thẻ | START dùng Debit; PLUS dùng Debit/Credit |
| Tích lũy tương lai | E-Savings/Flexi Savings tối thiểu 1.000.000 VND; PLUS theo rule đã ghi nhận |

Các chi tiết như thời điểm chốt số dư, giao dịch bị đảo/hoàn, tài khoản đồng sở hữu, thời gian duy trì và loại trừ giao dịch nội bộ cần được xác định trong tài liệu nghiệp vụ.

## 4. Huy hiệu tháng

- UI cần có đúng 12 vị trí tháng.
- Bộ mockup hiện có artwork tháng 11 là artwork đang mở; đây là trạng thái minh họa giao diện.
- Điều kiện đủ tháng, thời gian ghi nhận, trạng thái hết hạn/đóng kỳ và điểm thưởng cần được phê duyệt.
- Không coi việc hiển thị huy hiệu tháng 11 trong fixture demo là xác nhận quyền lợi của nhân viên.

## 5. Huy hiệu thử thách

Catalog demo gồm 25 vị trí, 5 nhóm: Tài khoản, OMNI, Debit, Credit, Savings. Tên và điều kiện từng thử thách phải được đối chiếu với danh mục chính thức. Điều kiện chưa rõ phải hiển thị pending/locked, không tự suy diễn.

## 6. Silver / Gold / Diamond

Các mốc liên tiếp từng được đề xuất chỉ là cấu hình tham khảo. Không triển khai logic nâng hạng cho tới khi có quyết định chính thức về:

- Số kỳ đủ điều kiện liên tiếp.
- Cách xử lý gián đoạn, kỳ không áp dụng và nhân sự thay đổi trạng thái.
- Ngày chốt, ngày cấp và cơ chế điều chỉnh.
- Quyền lợi/điểm thưởng tương ứng.

## 7. Trạng thái hiển thị

- ACHIEVED: đạt điều kiện đã xác minh.
- LOCKED: chưa đạt hoặc chưa đủ dữ liệu.
- IN_PROGRESS: đang thực hiện.
- PENDING: chờ xác minh hoặc chờ chốt.
- UPGRADED: đã nâng cấp theo rule đã phê duyệt.
- EXPIRED: đã hết thời hạn hợp lệ.
- NOT_APPLICABLE: không áp dụng cho nhóm đối tượng.
- PERIOD_CLOSED: kỳ đã đóng.

## 8. Nguyên tắc production

1. Rule phải có version, ngày hiệu lực và người phê duyệt.
2. Dữ liệu nguồn phải có định nghĩa, độ trễ và cơ chế đối soát.
3. Cấp badge/điểm phải idempotent, có audit trail.
4. Không sửa lịch sử trao thưởng âm thầm; mọi điều chỉnh phải có lý do và log.
5. Demo fixture không được dùng làm nguồn cấp thưởng thật.