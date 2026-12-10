# OCB OSUNFEST · Bản demo huy hiệu

**Bàn giao coding agent: mã nguồn gốc của Site tĩnh v23** (commit nguồn `901049edc9de8d380791f7222ad01a22a6b3ce57`). Nhánh này độc lập với bản React demo trên `main`. Trên nhánh này, `dist/` chính là mã frontend chỉnh trực tiếp, không phải thư mục build có thể xóa. Không cần `npm install`.

```sh
node --test tests/*.test.mjs visual-demo.test.mjs
node --check dist/app.js
python3 -m http.server 8000 --directory dist
```

Mở http://localhost:8000 và dùng `OCB001`. Toàn bộ 84 asset của Site v23 đã có trong `dist/assets/`; không cần tải ảnh từ Site. Chạy `python3 scripts/fetch-assets.py` nếu muốn đối chiếu SHA-256 của 78 ảnh raster. Xem [4 ấn phẩm truyền thông](assets/campaign/README.md) lưu riêng, không dùng làm dữ liệu cho Site. Không cần thông tin đăng nhập để chạy local. Định danh triển khai của ChatGPT Sites và tài liệu nội bộ không nằm trong nhánh public.
Triển khai tĩnh từ `dist`. Ba mã thử là OCB001, OCB002, OCB003.
Ảnh WebP được chuyển từ bảy JPEG đã cung cấp, với phần nền trắng ngoài viền được tách. Biểu tượng khóa chung là SVG. Chưa có file mascot độc lập, logo rời hoặc phim intro.
Bản demo chứa duy nhất dữ liệu giả và ảnh demo. Không đưa dữ liệu nhân viên vào mã nguồn. Khi chuyển production, triển khai OCB SSO, kiểm tra quyền từng yêu cầu ở máy chủ, cấp URL riêng tư cho artwork, bổ sung nhập liệu có kiểm duyệt và dịch vụ kết xuất H.264.
PNG xuất từ cùng canvas dùng cho bản xem trước. Ba tỷ lệ: 1920×1080, 1080×1080, 1080×1920.

## Badge system v2 (A–E) — 2026-11-03

This release is a PUBLIC DEMO. No employee registry, SSO, production rule engine, admin imports, database or real financial eligibility calculation is included. SaleCodes select fictitious browser-side fixtures only. Never add real employee/financial data to these files.

- `dist/catalog.mjs`: 48 draft core entries (A 5, B 2, C 4, D 12, E 25), stable IDs and separate rule/art fields.
- `dist/model.mjs`: display selectors and defensive award checks; not a production evaluator. Missing records are `not_evaluated`; no badge is granted by clicking, changing filters, changing months or completing a local counter.
- `dist/data/badge-catalog.v2.json`, `rules.draft.v1.json`, `asset-manifest.v2.json`: integration exports; regenerate using `node scripts-export.mjs`. All active expressions remain null. Proposal values are unapproved and not executable award rules. Programme year is null; 2026-11 is explicitly demo-only.
- `dist/legacy.mjs`: original artwork mappings and prior sample collections. Original image files unchanged.
- `dist/assets/boards/`: six supplied boards retained whole for the reference viewer, not cropped into production art. Individual A/B/D/E art is still missing. C temporarily reuses the existing matching product illustrations and labels this in UI.
- Default five columns; ten cards fit within the vertical scroll viewport. Narrow screens scroll horizontally inside that viewport to keep five readable columns; page itself does not overflow.
- All seven specified statuses supported, plus `not_evaluated`. Not applicable entries excluded from personal counts. Progress and tiers require explicit approved/verified flags. Diamond additionally requires catalog eligibility.
- START is the package name in the handoff; the prior OCB Star onboarding demo maps to START. START has three monthly minis and no D medals. No points are awarded. PLUS has four minis; D additionally requires a verified award record and all four matching-period mini records.
- A/B records use badge ID once; C/D include month in their key. E has no invented thresholds.

### Demo/QA cases
`OCB001` PLUS 4/4; `OCB002` partial + pending; `OCB003` partial + in progress; `OCBSTAR` START 3/3. Additional codes `START0`, `START3`, `PLUS0`, `PLUS4` cover zero/full cases. Month switching shows unknown records rather than carrying awards forward. Past medal failures are explicitly seeded demo records, not inferred from missing data.

Run `node --test tests/catalog.test.mjs` and `node --check dist/app.js`. Chrome preview verified lookup, five-column/two-row viewport, detail state, share preview, filter and reference board interactions. Other browsers require device QA.

### Production integration boundary
Replace demo fixtures with an authenticated, server-authorized minimal badge registry response. Key records by employeeId/badgeId/period/tier; maintain verificationStatus, verifiedAt, source, ruleVersion and audit history. Server issuance must be idempotent. Only approved rule versions may evaluate upstream transactions; do not return balances, account numbers or transactions to this UI. Keep draft expressions disabled. Confirm PLUS, points, programme year and tier rules with Product before enabling them. Supply approved separate badge art via the manifest; never substitute a board crop.

Responsive QA: Chromium iframe viewports at 360px and 768px confirmed document scrollWidth equals clientWidth; only the badge viewport scrolls horizontally. Desktop gallery measured five equal columns and exactly ten fully visible cards. Pending sample correctly remains non-shareable. START D filter shows not applicable empty state. Board viewer loads full 1448px source. Safari/iOS and Edge were not run in this environment.
