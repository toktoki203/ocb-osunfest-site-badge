# HƯỚNG DẪN SỬ DỤNG — OCB OSUNFEST Design Guidelines V1.0

> Mục tiêu: bàn giao một hệ thống thiết kế huy hiệu thống nhất cho Designer/MKT/PO/Dev, triển khai trên Landing Page nội bộ chương trình **Mảnh ghép OCB**. Bộ PNG này là **design boards để chốt phương hướng**, chưa phải 48 asset hoàn chỉnh hoặc Figma editable.

## 1. Chia đúng 5 hệ sản phẩm

| Hệ | Board | Số artwork lõi | Nhiệm vụ | Phân biệt bằng tạo hình |
|---|---|---:|---|---|
| A — Mảnh ghép sản phẩm | `A_Product_Puzzle_Board.png` | 5 | Xác nhận từng tiêu chí sản phẩm ở Chặng 1 | Puzzle ghép được |
| B — Trọn bộ START/PLUS | `B_Bundle_Completion_Board.png` | 2 | Ghi nhận kết thúc Chặng 1, cấp một lần | Khiên/biểu tượng hoàn thiện, không giống huy chương tháng |
| C — Mini Badge | `C_Monthly_Mini_Badges_Board.png` | 4 | Kiểm tra thói quen sử dụng từng tháng | Huy hiệu nhỏ gọn có icon nghiệp vụ |
| D — Huy chương tháng | `D_12_Month_Medals_Board.png` | 12 | Chỉ PLUS nhận khi đủ 4/4 Mini Badge tháng | Medal dây đeo, số tháng rõ |
| E — Thử thách | `E_25_Challenge_Badges_Board.png` | 25 | Gamification nâng cao theo nhóm sản phẩm | Badge lục giác + artwork lõi |
| E2 — Master states/tiers | `E2_Tiers_States_UI_Board.png` | 4 frames | Khung Đồng/Bạc/Vàng/Kim cương + trạng thái UI | Khung cấp độ và dấu trạng thái |

## 2. Quy tắc nhận diện mascot — bắt buộc

Ảnh chuẩn: `00_Mascot_Reference/OSUNFEST_Original_Mascot_Reference.png`.

- Giữ **mặt tròn cam-vàng**; một mắt tròn đen mở, mắt kia nháy; miệng cười; cánh hoa dày bo tròn chuyển sắc vàng → xanh; tay/chân xanh, găng tay vàng, giày xanh trắng.
- Có thể thêm **costume/đạo cụ** tương ứng nghiệp vụ (thẻ, điện thoại, hũ tiết kiệm, bảng tiến độ, áo tốt nghiệp, ong), nhưng mascot luôn là nhân vật hoa OSUNFEST, **không biến thành ong/chim cánh cụt/mặt trời khác**.
- Không thêm slogan dưới logo OCB; thay logo trên các concept bằng vector chính thức. Tone thương hiệu đề xuất: xanh `#008C44`, vàng `#E39717`, Arial; xác nhận theo Brand Guideline nội bộ trước production.
- Bản vẽ từ AI có thể sai chính tả, nhãn/brand/logo và hình sản phẩm, Designer phải biên tập thủ công; không coi chữ trong mockup là bản được duyệt.

## 3. Bộ A — 5 Mảnh ghép sản phẩm

CASA / OMNI / Debit / Credit / Tiền gửi tiết kiệm. Mỗi mảnh là một puzzle có hình dáng liên kết, cần tạo được khối lớn “Mảnh ghép OCB”.

- Ghi nhận một lần sau khi đối soát. Mỗi mảnh **đề xuất** +10 điểm.
- START: CASA + OMNI + Debit = 3 mảnh.
- PLUS: tài liệu có điểm chưa thống nhất về tiêu chí thẻ/tiết kiệm; **chuẩn bị đủ 5 asset**, chưa hardcode rule.
- Đủ 4 trạng thái riêng: `achieved`, `not_achieved/locked`, `pending`, `not_applicable`; hiển thị cần giữ được form puzzle.
- Trong giao diện, chỉ assemble những mảnh đã đạt; mảnh chưa đạt nằm dạng silhouette đúng vị trí.

## 4. Bộ B — 2 Huy hiệu Trọn bộ

- **OCB START HOÀN THÀNH**: sau khi đã đạt 3/3 CASA + OMNI + Debit; phong cách nhẹ, biểu trưng điểm khởi đầu.
- **OCB PLUS TRỌN BỘ**: sau khi hoàn thành toàn bộ điều kiện gói PLUS được duyệt; vật liệu vàng, cảm giác cao hơn START.
- **Độc lập** với D: không dùng huy chương tháng thay B; không tặng lại hàng tháng.

## 5. Bộ C — 4 Mini Badge tháng

| ID | Tên | Ngưỡng đề xuất | Áp dụng |
|---|---|---|---|
| MINI_CASA | Tài khoản vững vàng | CASA khác TK chi lương, số dư từ 100.000đ | START / PLUS |
| MINI_OMNI | Chủ động trên OMNI | ≥1 chuyển tiền, nạp tiền hoặc thanh toán hóa đơn hợp lệ | START / PLUS |
| MINI_CARD | Chi tiêu qua thẻ | START: Debit ≥1 giao dịch; PLUS: Debit/Credit theo rule xác nhận | START / PLUS |
| MINI_SAVINGS | Tích lũy tương lai | E-Savings/Flexi Savings từ 1.000.000đ | PLUS |

- START hiển thị **3/3 mini badge**, đạt đủ có đề xuất cộng **500 điểm** (cần chốt một lần hay hàng tháng), **không nhận huy chương D**.
- PLUS hiển thị **4/4**, đạt đủ sẽ được **huy chương tháng D và đề xuất 100 điểm** (sau đối soát).
- Mini Badge **reset trạng thái theo tháng**, lưu lịch sử theo `(sale_code, period, badge_id)`.

## 6. Bộ D — 12 Huy chương tháng

- Thiết kế **một master medal duy nhất** có dây đeo OCB, vòng nguyệt quế, mascot, số tháng; biến thể từ 01 đến 12. Có thể đổi phụ kiện theo mùa, nhưng ý tưởng tháng trong board là **gợi ý**, chờ Product/MKT phê duyệt.
- Chỉ PLUS hoàn thành **4/4 Mini Badge trong chính tháng đó** mới nhận huy chương. Không mở khóa trước kỳ.
- `locked`: kỳ chưa đến → ổ khóa/silhouette.
- `achieved`: đạt + đối soát → màu đầy đủ + ngày đạt.
- `expired`: đã hết tháng, không đạt → grayscale + nhãn “Hết kỳ chưa đạt”, **không dùng ổ khóa**.
- Không làm huy chương 13 hoặc cấp medal theo START.
- Với kế hoạch gắn **năm 2027**, period nên là `2027-01`...`2027-12`, nhưng xác nhận năm triển khai chính thức trước khi khóa UI.

## 7. Bộ E — 25 huy hiệu thử thách

5 nhóm × 5 artwork lõi:
- CASA `CH_01...CH_05`: Duy trì số dư; Số dư tích cực; Gia tăng dòng tiền; Tài khoản gắn kết; Tài khoản ổn định.
- OMNI `CH_06...CH_10`: Chuyển khoản đều đặn; Thanh toán hóa đơn; Nạp tiền chủ động; Khám phá tiện ích OMNI; Kết nối mọi người.
- Debit `CH_11...CH_15`: Chuyên gia không chạm; Nội trợ thông thái; Tín đồ ẩm thực; Mua sắm trực tuyến; Chi tiêu đều đặn.
- Credit `CH_16...CH_20`: Chủ động với thẻ tín dụng; Mua sắm bằng thẻ tín dụng; Ẩm thực cùng OCB; Trải nghiệm đa ngành hàng; Thanh toán dư nợ đúng hạn.
- Savings `CH_21...CH_25`: Tích tiểu thành đại; Nâng mức tích lũy; Duy trì tiền gửi; Gửi tiết kiệm đều đặn; Tiết kiệm bền vững.

**4 Master Frame:** Đồng / Bạc / Vàng / Kim cương. Tạo **25 core artwork + 4 frame components**, không vẽ thủ công 100 hình; khi cần xuất ảnh, ghép lõi + frame theo dữ liệu. Kim cương chỉ cho những thử thách được phê duyệt có chuỗi 12 tháng.

Không tự gán KPI, số lần, giá trị tiền hoặc số tháng nếu brief chưa xác nhận. E là **thử thách bổ sung**, không thay thế các mini badge C.

## 8. Quy chuẩn 7 trạng thái UI

| State | Hiển thị | Tương tác |
|---|---|---|
| `locked` | Silhouette + lock; không lộ tên/mục tiêu bí mật | Không share, không reveal |
| `in_progress` | Artwork hơi mờ + vòng tiến độ; có thể hiển thị % nếu không nhạy cảm | Nhấn xem nhiệm vụ |
| `pending` | Trung tính + đồng hồ | Nhấn xem “Chờ đối soát” |
| `achieved` | Full color, ngày đạt, điểm nếu có | Phát reveal, cho share |
| `upgraded` | Khung cấp độ mới, giữ lịch sử cấp cũ | Reveal cấp mới |
| `expired` | Grayscale + nhãn kỳ đã kết thúc | Không dùng lock của kỳ tương lai |
| `not_applicable` | Faded + “Không áp dụng” hoặc ẩn | Không tính mẫu số tiến độ |

## 9. Cách sử dụng trong Figma (Designer)

1. Tạo page `00_REFERENCES` và đặt 6 board + mascot đã khóa; không sửa mascot canonical.
2. Tạo page `01_FOUNDATIONS`: brand colors/tokens, grid, stroke, highlight, shadow, typographic styles; tạo `Mascot/OSUNFEST/Main` và các layer găng tay/mắt/cánh/giày.
3. Page `02_CORE_ARTWORK`: A 5 puzzle; B 2 full-set; C 4 mini; D 1 master medal + 12 month variants; E 25 core challenge artworks.
4. Page `03_COMPONENTS`: 4 frames cấp độ; 7 trạng thái; 48/96 px thumb; detail modal; tooltip; progress ring.
5. Page `04_MOTION`: Idle / Unlock / Tier upgrade / Monthly collect; export preview mp4/webm và reduced-motion fallback.
6. Page `05_HANDOFF`: export SVG có vector/text chuẩn, PNG nền trong suốt 512×512 tối thiểu; nếu art raster vẽ lớn hơn và xuất thumbnail 96×96, 48×48; mọi asset có ID ổn định.

**Không dùng board 1448×1086 làm nguồn cắt badge production**: bảng đã hòa nền, text và viền; nên redraw artwork riêng để export vector và motion layer.

Quy ước tên: `badge_{family}_{id}_{tier}_{status}.svg` hoặc `medal_month_{MM}_{status}.svg`.

## 10. Cách áp dụng vào Landing Page (PO / Dev)

- Tổ chức IA: `Mảnh ghép sản phẩm` → `Huy hiệu Trọn bộ` → `Thử thách tháng (Mini Badge + 12 huy chương)` → `Thử thách nâng cao`.
- SaleCode **chỉ là mã tra cứu**, không phải cơ chế xác thực đủ an toàn. Ở production cần SSO hoặc xác minh danh tính và phân quyền server-side.
- Dữ liệu badge master tách khỏi bảng thành tích nhân viên; khóa theo `badge_id`, `sale_code`, `period`, `tier`, `status`, `verified_at`. Chỉ backend quyết định `achieved`.
- Kiểm tra **đúng kỳ**: badge A/B ghi nhận một lần; C reset theo tháng; D chỉ xét từng tháng PLUS; E theo cấu hình thử thách.
- Animation dùng layer hoặc Rive/Lottie khi cần mascot cử động thật; CSS glow/scale trên PNG chỉ tạo hiệu ứng bề mặt, **không phải** hoạt họa nhân vật.
- Asset xuất social: PNG tĩnh và MP4 thực; không xuất animation từ PNG. Bản chia sẻ không chứa SaleCode hay thông tin tài chính nhạy cảm.

## 11. Motion specification tối thiểu

- `idle`: 2.8–4 giây, translateY nhẹ, quét viền 1 lần/chu kỳ, không lắc mạnh.
- `unlock`: 2.2–2.8 giây: silhouette → ánh sáng từ tâm → nhẫn vàng → artwork bật ra (overshoot nhẹ) → confetti → giữ thành tích.
- `assemble_A`: puzzle đạt được bay từ vị trí danh sách vào vị trí khối trong 0.7–1 giây, không xếp nhầm ô.
- `bundle_B`: ghép đủ tiêu chí → badge START/PLUS xuất hiện; PLUS premium hơn.
- `monthly_D`: số tháng trồi lên và vòng nguyệt quế lấp lánh; không play unlock khi chưa đủ 4/4.
- `tier_E`: frame cũ thu về, frame mới khóa đúng cấp độ, giữ biểu tượng lõi.
- Respect `prefers-reduced-motion`, có Pause/Replay; animation một badge chỉ chạy khi visible hoặc khi được người dùng chọn.

## 12. Điểm cần chốt trước production

1. PLUS có badge Thẻ chung hay tách Debit + Credit, và điều kiện Tiền gửi liên quan thế nào.
2. Chủ đề và tên biến thể từng huy chương tháng, năm bắt đầu chương trình.
3. Ngưỡng cấp Đồng/Bạc/Vàng/Kim cương cho từng thử thách và badge nào có Kim cương.
4. START 500 điểm nhận một lần hay lặp hàng tháng; các điểm 10/100 có phải cơ chế chính thức hay chưa.
5. Nội dung chữ có in trên badge hay để ở card/tooltip; cần QA chính tả ở 48/96 px.
6. Quy tắc bảo mật, đối soát dữ liệu gốc và quyền cho phép chia sẻ ngoài nội bộ.

## 13. Checklist nghiệm thu nhanh

- [ ] Mascot giữ đúng khuôn mặt/cánh hoa/găng tay/giày; “Con Ong” là costume, không phải nhân vật mới.
- [ ] Logo OCB lấy từ asset chính thức; không thêm tagline vào logo.
- [ ] 5+2+4+12+25 = 48 artwork lõi, 4 master frame, không đánh đồng các hệ.
- [ ] A puzzle liên kết đúng vị trí; START 3/3; PLUS theo rule được chốt.
- [ ] C và D reset/khóa theo tháng đúng logic; START không nhận D.
- [ ] Locked ≠ expired; Pending ≠ Achieved; NA không tính mẫu số.
- [ ] E ghép core + frame đúng tier và badge ID; kim cương không hiển thị bừa.
- [ ] Dùng được ở 48 px; chữ dài đặt ngoài badge nếu không đọc được.
- [ ] Có SVG, PNG nền trong suốt, thumbnails, Figma editable và animation source sau khi hoàn thiện.
- [ ] Landing Page không tiết lộ dữ liệu người khác chỉ bằng SaleCode.

## 14. Bàn giao cho các nhóm

**Designer:** mascot reference + 6 board + guide + Figma spec + badge catalog. **MKT/PO:** guide + pending-approval list, chốt nội dung tên/ngưỡng. **Dev:** catalog CSV/JSON + state schema + motion spec + approved exported assets từ Designer. **QA:** checklist + sample data demo.
