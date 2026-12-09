# PMG201c Exam Practice Hub (PE & FE)

Ứng dụng web ôn thi **PMG201c** (Quản Trị Dự Án) hỗ trợ cả **PE (Tự luận)** và **FE (Trắc nghiệm)** trên máy tính và điện thoại.

---

## 1. Truy cập Web học trực tuyến

- **Link truy cập chính thức (GitHub Pages):**  
  👉 **https://de180551chauvuonghoang-svg.github.io/PMG201c/**
- **Giao diện tối giản, dịu mắt (Sáng / Tối)** hỗ trợ **Responsive** cho cả **PC** và **Mobile** (trên điện thoại có thanh điều hướng `Câu trước / Câu tiếp` ghim cố định ở cạnh dưới để bấm bằng một tay).

---

## 2. Cấu trúc các mục luyện thi

### 📝 Luyện Thi PE (Tự Luận — 120 phút)
- Tổng hợp **21 đề PE** từ `SU23` đến `FA26` (bao gồm đề mới **`FA26 - FA26_PE1 (CodeBridge 2026)`**).
- Xem đề trực tiếp (PDF hoặc Ảnh) song song với khung soạn thảo bài làm bên phải.
- Đồng hồ đếm ngược mặc định **120 phút** (có thể chọn 60 / 90 / 120 phút hoặc bấm giờ tăng dần), hỗ trợ **Tạm dừng / Đặt lại**.

### ✅ Luyện Thi FE (Trắc Nghiệm — 50 phút)
- **23 đề thi thật** các kỳ từ `SU23` đến `FA26` (`FA26 FE 228696`, `SP26`, `SU26`, `FA25`, `SU25`, `SP25`, `2024`, `2023`).
- **2 đề dự đoán FA26 Retake:**
  - `🎯 FA26 RE DỰ ĐOÁN - Kiểu 1 (Theo Chương)`
  - `🔀 FA26 RE DỰ ĐOÁN - Kiểu 2 (Xáo Trộn)`
- **4 bộ đề chuyên đề ôn tủ + Kho câu gắn cờ:**
  - `🚩 KHO CÂU GẮN CỜ`: Tự động gom toàn bộ câu bạn gắn cờ từ tất cả các đề vào 1 bộ đề riêng **ở trạng thái trắng (chưa chọn đáp án)** để luyện lại từ đầu
  - `⭐ ĐỀ ĐẶC BIỆT`: **71 câu** mẹo nhớ cụm dễ nhầm *(4 nguyên tắc chất lượng, Contingency/Management Reserve, Công cụ nhân sự vs Biểu đồ chất lượng, Top-down/Bottom-up, Nối cặp Interactive/Push/Pull & Report Types...)*
  - `✅ ĐỀ TRUE/FALSE`: Toàn bộ 107 câu Đúng/Sai
  - `❌ ĐỀ TOÀN FALSE`: Toàn bộ 49 câu sai (bẫy)
  - `🔢 ĐỀ TÍNH TOÁN`: Toàn bộ 22 câu tính ra số & công thức toán (`EVM`, `PERT`, `Kênh giao tiếp`, `Critical Path`)

### 📖 Cẩm Nang & Mẫu Trả Lời
- Tra cứu nhanh công thức **EVM**, **CPM**, và các **khung mẫu trả lời PE** chuẩn để viết bài nhanh.

---

## 3. Hướng dẫn làm bài & các chức năng chính

1. **Danh sách đề tự động chia `📌 Chưa làm` / `✅ Đã làm`:**
   - Hệ thống tự động gom các đề bạn chưa động tới vào nhóm `📌 Chưa làm` và các đề đang làm / đã xong vào nhóm `✅ Đã làm (X/50 câu)`.
2. **Chuyển đổi chế độ `📄 Text (Rõ nét)` / `🖼️ Ảnh gốc`:**
   - Mặc định hiển thị văn bản rõ nét (bao gồm bảng **Project Status Chart** kẻ sẵn ở các câu tính EVM); có thể bấm **`🖼️ Ảnh gốc`** bất cứ lúc nào để đối chiếu ảnh chụp đề thi.
3. **Chế độ `Luyện tập tự do` vs `Thi thử 50 phút`:**
   - Chọn **`Thi thử 50 phút`** để bật đồng hồ đếm ngược; có nút **`⏸ / ▶`** ngay cạnh đồng hồ để tạm dừng hoặc tiếp tục khi cần.
4. **Nút `⚡ Hiện đúng/sai ngay` (BẬT / TẮT):**
   - **Khi BẬT:** Click chọn đáp án sẽ hiện ngay kết quả Đúng/Sai và giải thích chi tiết.
   - **Khi TẮT:** Ẩn hoàn toàn Đúng/Sai và màu chấm điểm trong lúc làm bài; kết quả chỉ hiển thị sau khi bạn bấm **`Nộp bài & Chấm điểm`**.
5. **Kho câu gắn cờ (`🚩 KHO CÂU GẮN CỜ`) & ôn câu sai:**
   - Mọi câu bạn bấm **`Đánh dấu (F)`** ở bất kỳ đề nào đều được gom tự động vào **`🚩 KHO CÂU GẮN CỜ`** với trạng thái **chưa chọn đáp án** (tách biệt với đáp án ở đề gốc) để bạn tự kiểm tra lại từ đầu; ngoài ra vẫn có bộ lọc riêng cho câu làm sai trong từng đề.
6. **Tự động lưu & Sao lưu bài làm:**
   - Mọi đáp án, cờ đánh dấu và ghi chú cá nhân tự động lưu vào trình duyệt (`localStorage`). Hỗ trợ xuất/nạp file `.json` để chuyển tiến độ sang máy khác.
7. **Phím tắt trên máy tính:**
   - `←` / `→`: Chuyển câu trước / câu tiếp
   - `A` – `F`: Chọn nhanh đáp án
   - `F`: Gắn / bỏ cờ câu hiện tại
   - `Ctrl + S`: Lưu thủ công

---

## 4. Chạy Local Real-time & Deploy nhanh (Dành cho người chỉnh sửa code)

- **Chạy server local có Live Reload (tự tải lại trang khi sửa code):**
  ```bash
  node dev_server.js
  ```
  Truy cập `http://localhost:3000` trên máy tính hoặc qua IP Wi-Fi LAN hiển thị trên terminal để xem trên điện thoại.
- **Mở cổng Internet tạm thời từ máy cá nhân:**
  Nháy đúp file `start_live_public.bat` (sử dụng OpenSSH tunnel `localhost.run`).
- **Deploy nhanh lên GitHub Pages (1-click):**
  Nháy đúp file `deploy.bat` (hoặc chạy `node deploy.js`) để tự động kiểm tra cú pháp JS, nâng cache `?v=...` trong `index.html`, commit và push lên `main`.
