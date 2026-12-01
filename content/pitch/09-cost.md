---
id: cost
code: C$
title: "09 · C$ — Cost Structure"
speaker: "Đoàn Anh Khoa"
mssv: "123220108"
nextSpeaker: "Kiểm chứng An toàn & Cổng Stage-Gate"
headline: "Tinh gọn theo giá trị: Biến phí 570k, Hòa vốn 30 bộ/tháng, Vốn mồi 96,25 triệu"
tagline: "Kiểm toán trọn vẹn từ Full BOM 430k, Giá thành toàn phần, Định phí nhảy bậc (F₁→F₂) đến bài kiểm tra stress ±20% và hoàn vốn 3,42–3,89 năm."
bmcSummary: "Biến phí 570k (BOM 430k + SMT 55k + QC 30k + Giao 20k + BH 35k); CM 280k (32,94%); F₁ = 8,40 tr/tháng → Hòa vốn 30 bộ/tháng (Q4 Y1); F₂ = 10,50 tr (>40 bộ); Vốn mồi 96,25 tr (13,75 tr/TV); Hoàn vốn 3,42–3,89 năm."
kpis:
  - label: "Biến phí / Số dư ĐP"
    value: "570k / 280k"
    sub: "BOM 430k · Biên 32,94%"
    badge: "EST"
  - label: "Hòa vốn tiền mặt"
    value: "30 bộ/tháng"
    sub: "F₁ = 8,40 tr/tháng (Q4 Y1)"
    badge: "EST"
  - label: "Tổng vốn mồi"
    value: "96,25 triệu"
    sub: "13,75 tr × 7 thành viên"
    badge: "EST"
  - label: "Hoàn vốn sau thuế"
    value: "3,42–3,89 năm"
    sub: "NPV(10%) +7,35 tr · IRR 17,4%"
    badge: "EST"
highlights:
  - "Giá thành toàn phần giảm mạnh theo quy mô: 1.032k (Y1 · 240 bộ) → 834k (Y2 · 420 bộ — có lãi EBIT!) → 822k (Y3) → 761k (Y4 · biên EBIT 10,5%)."
  - "Định phí nhảy bậc minh bạch: Bậc 1 F₁ = 8,40 tr/tháng (≤40 bộ, Sweat Equity + 2 phụ cấp 3,8 tr + phòng QC 2,0 tr); Bậc 2 F₂ = 10,50 tr/tháng (41–75 bộ từ Y3, Q₀₂ = 38 < 40 nên không bị hụt tiền khi vượt bậc)."
  - "Khóa sàn giá cứng ≥ 780k (Q_BE = 40 bộ); nếu BOM tăng +20% (516k), Q_BE vọt sang Bậc 2 (55 bộ/tháng); nếu giá bị ép −20% (680k) → kích hoạt Pivot PA2."
  - "Thành lập Công ty TNHH siêu nhỏ (TT 132/2018) từ Q1 Năm 1 để xuất hóa đơn VAT B2B và chuyển lỗ hợp pháp (−43,6 tr Y1) giúp thuế TNDN Y4 chỉ còn 7,44 triệu."
---

### 4 Giới hạn trung thực của mô hình tài chính
1. **Sweat Equity Y1–Y2:** Chỉ tính `3,8 tr/tháng` phụ cấp cho 2 đầu mối vận hành, chưa tính lương thị trường cho 7 kỹ sư toàn thời gian sau 2027.
2. **Quỹ bảo hành `35k/bộ`:** Đủ bù tối đa `6,14%` đổi mới toàn phần hoặc `20–25%` sửa linh kiện — không chịu được lỗi thiết kế hàng loạt (nên khóa cứng cổng an toàn 48V).
3. **Vốn lưu động (NWC):** Lô đầu `24,25 tr` (50 bộ); lô lớn hơn ở Y2–Y4 (`105–135 bộ`) được bù bằng chính sách cọc 50% B2B và dòng tiền dương.
4. **Trạng thái kiểm chứng:** Toàn bộ dự phóng mang nhãn `[EST]`, chỉ mở khóa chi `24,25 tr` lô đầu sau khi vượt cổng `[E3]` và đơn thử trả tiền thật.
