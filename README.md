# IRON DUSK · Ashen Village

Game 3D cho trình duyệt máy tính có WebGL 2, dùng TypeScript, Vite, Three.js và Cloudflare Workers.

- [Chơi bản chính](https://verdefsoft.me/tank-war/)
- [Chơi bản thử](https://verdefsoft.me/tank-war-beta/)
- [Nguồn tài nguyên và giấy phép](public/CREDITS.txt)

## Bản 2.2

Gara có 24 xe của 7 quốc gia. Chọn **★ 12 xe mới** hoặc lọc theo quốc gia. Cả nhóm nên tải lại trang trước khi tạo phòng. Máy chủ duy trì giới hạn 12 xe cho phòng tạo từ tab cũ.

- Liên Xô có IS-6 và IS-3. Ba Lan có 53TP Markowskiego. Mỹ có T32.
- Đức có Tiger II, VK 45.02 (P) Ausf. A, Pz.Kpfw. 55, Löwe, E 75 TS, VK 168.01 (P) / Mauerbrecher, VK 75.01 (K) và E 65 Zwilling.
- Mauerbrecher là tên thứ hai của một lựa chọn. E 65 Zwilling có hiệu ứng luân phiên giữa hai nòng, mỗi lượt bắn tạo một viên đạn. Tất cả xe mới là thiết kế riêng của trò chơi.

**Giáp nghiêng** tính độc lập ở thân và tháp xe. Hướng xoay của phần trúng đạn, độ nghiêng bề mặt của mẫu xe và hướng va chạm làm thay đổi điểm giáp hiệu dụng. Giao diện hiện vị trí và điểm này khi trúng đạn. Mức thưởng được giới hạn để cân bằng game. Đơn vị là điểm trong game.

`src/expansion.json` lưu thuộc tính và mô tả mỹ thuật của 12 xe bổ sung. `npm run models` tạo lại toàn bộ 24 file GLB. Chạy `node tests/smoke.mjs http://127.0.0.1:5192/ --expansion` để chụp riêng 12 xe mới. Cờ `--fleet` chụp cả 24 xe.

## Bản 2.1

Gara hiển thị thêm điểm giáp và sức xuyên. Đây là chỉ số cân bằng riêng của trò chơi. Kết quả va chạm phụ thuộc vào cặp xe, hướng và góc tiếp xúc cùng độ biến thiên của mỗi lần bắn. Nếu bị chặn hoặc nảy đạn, cú chạm không trừ máu, không cộng điểm sát thương, không gây cháy hay đứt xích. Vệt nảy chỉ là hiệu ứng. Lửa từ lần trúng trước vẫn có thể gây sát thương. Cả hai chế độ online dùng chung luật với chơi đơn và nhận kết quả từ máy chủ.

Bộ dựng trong `art/` tính sẵn bóng tiếp xúc trên từng phần chuyển động và xếp chi tiết nhỏ cuối danh sách tam giác. Trình duyệt dùng chung bộ đệm cho hai mức chi tiết, chuyển theo khoảng cách và độ phóng đại. Hình dáng và màu sơn tham khảo [ảnh trưng bày](public/CREDITS.txt). Các vùng va chạm xấp xỉ thân và tháp xe, không tính riêng phụ kiện.

## Chơi cùng bạn

Chọn **Chơi cùng bạn**, nhập biệt danh và tạo phòng riêng. Gửi liên kết hoặc mã sáu ký tự cho bạn bè. Mỗi người vào đội, chọn xe và bấm **Sẵn sàng**. Chủ phòng có thể thêm bot, đổi luật trước khi mọi người sẵn sàng và bắt đầu trận. Cần tối thiểu hai người thật, mỗi đội có ít nhất một thành viên. Tối đa bốn vị trí mỗi đội, tính cả bot.

- **Đấu đội** kéo dài 8 phút hoặc đến khi một đội đạt 15 điểm. Hồi sinh sau 8 giây. Nếu hòa, hiệp phụ dài tối đa 60 giây.
- **Đấu loại** kéo dài tối đa 4 phút mỗi hiệp. Thắng 3 hiệp để kết thúc trận.
- **Chơi đơn** gồm năm màn và tối đa năm đồng minh. Trận chơi đơn chạy ngay trên trình duyệt và độc lập với máy chủ phòng.

| Điều khiển | Chức năng |
| --- | --- |
| W, A, S, D | Di chuyển |
| R, F | Tăng hoặc giảm ga tự động |
| Chuột trái, Space | Bắn trong game |
| Chuột phải, con lăn | Đổi góc nhìn và độ phóng đại |
| Alt trái | Nhìn tự do |
| 1, 2 | Chọn AP hoặc HE |
| E | Màn khói |
| Esc, M | Tùy chọn, bật tắt âm thanh |

## Phát triển

Dùng Node.js 24 và npm. Trên Windows có thể chạy các lệnh bằng npm.cmd.

```sh
npm ci
npm run server
```

Trong cửa sổ PowerShell thứ hai, đặt máy chủ WebSocket cục bộ rồi khởi động Vite.

```powershell
$env:VITE_ROOMS = 'ws://127.0.0.1:8787/v2/'
npm run dev -- --host 127.0.0.1 --port 5192
```

Chạy build phát hành trong phiên shell sạch để sử dụng địa chỉ Worker công khai mặc định. Khi có biến VITE_ROOMS, bản build sẽ dùng địa chỉ do biến đó chỉ định. Worker công khai chấp nhận origin https://verdefsoft.me. Máy chủ phát triển chấp nhận localhost và 127.0.0.1.

- `npm run models` tạo lại 24 GLB từ thiết kế trong art/build.mjs. Các mẫu là minh họa cách điệu và chỉ số chỉ dùng cho trò chơi.
- `npm test` kiểm tra quy tắc, model, màn chơi, trạng thái và kết quả.
- `npm run build` kiểm tra kiểu và tạo dist.
- `npm run smoke` dùng Chrome đã cài để kiểm tra luồng chơi đơn trên cổng 5192.
- `node tests/online.mjs` và `node tests/match.mjs` mở phòng thử trên mạng, tiêu thụ hạn mức Worker. Bài match chạy 8 client tự động với thao tác đã lập trình.
- `node tests/impact.mjs https://verdefsoft.me/tank-war-beta/` tạo phòng thử bằng Chrome và một kết nối WebSocket, kiểm tra thông báo tiếng Việt, việc vẽ tia lửa và số máu sau hai cú chạm.
- `node tests/perf.mjs https://verdefsoft.me/tank-war-beta/` đo khung hình trên trình duyệt tại máy chạy thử.
- `node tests/duo.mjs https://verdefsoft.me/tank-war-beta/` đo ở 1920×1080 với một phiên Chrome, một người chơi mô phỏng qua WebSocket và ba bot mỗi đội. Hai lần lấy mẫu kéo dài 5,3 giây mỗi lần, khi lái và khi dùng khói. So sánh số khung hình camera thực sự dịch chuyển (`changed`) với tổng số khung hình (`frames`). Bài thử cũng ghi thời gian khung hình ở phân vị 95, số khung trên 50 ms và khoảng cách giữa các gói tin. Khoảng cách gói tin khác với thời gian khứ hồi của mạng.
- `node tests/smoke.mjs https://verdefsoft.me/tank-war-beta/` kiểm tra giao diện chơi đơn và mở phòng đấu loại bằng hai phiên Chrome độc lập với sáu bot. Các bài kiểm tra online tạo phòng tạm, dùng hạn mức của Worker.

## Triển khai và phục hồi

Nhánh tank-war-v2 chứa mã nguồn. Nhánh main của site chỉ nhận tài nguyên đã build dưới hai thư mục riêng. Cần đăng nhập GitHub bằng Git và đăng nhập Wrangler để phát hành. Dùng tài khoản có sẵn, tuyệt đối không đưa thông tin đăng nhập vào repository.

```sh
npm run deploy:rooms
npm run build
node scripts/publish.mjs tank-war-beta
node scripts/verify.mjs tank-war-beta
node tests/smoke.mjs https://verdefsoft.me/tank-war-beta/
node scripts/publish.mjs tank-war
node scripts/verify.mjs tank-war
```

Script xuất bản so sánh manifest beta với bản build, chỉ cập nhật đường dẫn được chọn, kiểm tra CNAME và từ chối ghi đè thay đổi đồng thời. Nếu cần phục hồi, tạo commit đảo thay đổi của riêng lần phát hành game trên main. Bản HTML ban đầu được lưu tại legacy/index.html. Khi cập nhật Worker, tránh thời điểm có trận đang chạy.

Mỗi phòng chạy trong một Durable Object, mô phỏng 20 lần/giây, gửi bản tin trạng thái khoảng 10 lần/giây. Trình duyệt nội suy chuyển động xe khác giữa các bản tin và dự đoán chuyển động xe đang lái trong tối đa 150 ms. Máy chủ vẫn quyết định va chạm, điểm số và kết quả trận. Trạng thái phòng chỉ lưu trong bộ nhớ. Sau khi mất kết nối, trình duyệt thử khôi phục trong khoảng 30 giây. Khi phiên máy chủ khởi động lại, phòng có thể mất. Phòng chờ không hoạt động được đóng sau 15 phút. Người có mã mời có thể tham gia khi còn chỗ. Không có tài khoản, ghép trận công khai hoặc lưu thành tích lâu dài.

Theo dõi số yêu cầu và thời gian hoạt động trong Cloudflare Workers & Pages. [Hạn mức Cloudflare](https://developers.cloudflare.com/durable-objects/platform/pricing/) phụ thuộc gói tài khoản và lưu lượng của các ứng dụng dùng chung.
