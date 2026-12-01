# Hướng dẫn Cập nhật Nội dung 9 Khối BMC (`.md`), Media & Triển khai Tên miền

Website **SmartBMS-AI** được tách hoàn toàn giữa **Nội dung (`content/`)** và **Giao diện (`src/`)**. Khi 7 thành viên nộp đủ 9 file Markdown và bạn đã thống nhất số liệu, chỉ cần cập nhật đúng các file dưới đây là toàn bộ website (kể cả chế độ Máy chiếu, Sơ đồ 9 khối BMC và Kho Phản biện) tự động đồng bộ.

---

## 1. Cập nhật 9 khối Business Model Canvas
Sửa trực tiếp 9 file trong thư mục `content/pitch/` mà web dùng để hiển thị.

| File | Khối BMC | Thành viên phụ trách |
| :--- | :--- | :--- |
| `01-cs.md` | **CS** — Customer Segments | Nguyễn Hữu Nghĩa (`123220115`) |
| `02-vp.md` | **VP** — Value Propositions | Lê Thanh Lâm (`123220110`) |
| `03-ch.md` | **CH** — Channels | Nguyễn Trường Thịnh (`123220126`) |
| `04-cr.md` | **CR** — Customer Relationships | Nguyễn Trường Thịnh (`123220126`) |
| `05-revenue.md` | **R$** — Revenue Streams | Phạm Trà Đình Bảo (`123220087`) |
| `06-kr.md` | **KR** — Key Resources | Nguyễn Quang Trường & Trịnh Quang Khải |
| `07-ka.md` | **KA** — Key Activities | Nguyễn Quang Trường & Trịnh Quang Khải |
| `08-kp.md` | **KP** — Key Partnerships | Nguyễn Quang Trường & Trịnh Quang Khải |
| `09-cost.md` | **C$** — Cost Structure | Đoàn Anh Khoa (`123220108`) |

> **Mẹo giữ tính nhất quán:** Giữ nguyên phần đầu giữa 2 dấu `---` (YAML frontmatter: `headline`, `tagline`, `speaker`, `kpis`, `highlights`), sau đó viết nội dung phân tích ngắn gọn bên dưới bằng Markdown chuẩn. Xem mẫu tại `content/TEMPLATE_BMC_BLOCK.md`.
> Có thể gắn trực tiếp nhãn bằng chứng trong nội dung như `[E1]`, `[E2]`, `[EST]`, `[H]`, `[E3]`, `[LB/TECH]` — website sẽ tự tô màu badge tương tác bấm mở giải thích!

---

## 2. Thay ảnh nguyên mẫu & thêm video demo thực tế
Thả file vào thư mục `public/media/` (giữ đúng tên file để tự động hiện trên web):
- `pbl5-prototype.jpg` — Ảnh nguyên mẫu phần cứng PBL5 thật (đã trích sẵn từ báo cáo gốc).
- `architecture-level1.png` — Sơ đồ kiến trúc F1–F5.
- `cell-pack-3d.png` — Ảnh cụm cell pin 3D.
- `demo.mp4` *(tùy chọn)* — Nếu có video quay nguyên mẫu thật, đặt đúng tên `demo.mp4` vào `public/media/` và bật `hasDemoVideo: true` trong `src/config/site.config.ts`.

---

## 3. Cập nhật Kho Minh chứng & Hỏi – Đáp Phản biện
- `content/evidence/qa-bank.json` — Thêm/sửa câu hỏi giảng viên có thể hỏi và câu trả lời 30 giây.
- `content/evidence/ledger.json` — Sổ minh chứng `L01–L43` và bảng đối chiếu số liệu cũ → mới.

---

## 4. Triển khai lên Tên miền riêng (Bàn giao cho Codex / Cloudflare Pages / Vercel)
1. *(Tùy chọn)* Nếu muốn khóa cứng mã QR trỏ về tên miền riêng ngay cả khi chạy thử cục bộ, mở `src/config/site.config.ts` và điền:
   ```ts
   publicUrl: 'https://smartbms-ai.vn', // để rỗng "" sẽ tự lấy đúng domain đang mở trên trình duyệt
   ```
2. Kiểm tra build tĩnh:
   ```bash
   npm run build
   ```
3. Thư mục `dist/` là **100% tĩnh (HTML/CSS/JS/Media)** — Codex có thể deploy thẳng lên Cloudflare Pages, Vercel, Netlify hoặc GitHub Pages với tên miền riêng trong 1 phút.
4. **Dự phòng mất Wi-Fi trên lớp:** Chạy `npm run preview` trên laptop thuyết trình và mở `http://localhost:4173/?mode=present`.

---

## 5. Phím tắt khi thuyết trình trên máy chiếu
- `P` — Bật / tắt **Chế độ Máy chiếu (Stage Mode)**
- `→` hoặc `Space` — Sang cảnh tiếp theo (tương thích bút trình chiếu)
- `←` — Quay lại cảnh trước
- `R` — Phóng to **Mã QR toàn màn hình** cho cả lớp quét
- `B` — Mở nhanh **Sơ đồ 9 khối BMC**
- `Q` hoặc `Ctrl + K` — Mở **Kho Minh chứng & Phản biện tức thì**
- `Esc` — Đóng mọi khung phụ
