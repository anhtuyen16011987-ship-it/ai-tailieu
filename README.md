# AI OFFICE

Trợ lý đọc và nghiên cứu tài liệu Excel, chạy ngay trên trình duyệt. Dữ liệu lưu trong máy, không gửi đi đâu.

## Chức năng
- Thêm, cập nhật, xóa tài liệu (XLSX, XLS, XLSM, CSV, TXT, MD); xem trước từng sheet
- Hỏi đáp tìm trong tài liệu, kết quả kèm file, sheet, dòng nguồn
- Sao chép, xuất báo cáo, vẽ sơ đồ các bước từ kết quả
- Báo cáo số liệu và biểu đồ cột; so sánh hai tài liệu
- Lịch sử câu hỏi (ghim, xóa); sao lưu và khôi phục

Không có mô hình AI: ứng dụng tìm theo từ khóa và trích đúng dòng dữ liệu, không viết lại câu trả lời.

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub, tải toàn bộ file trong thư mục này lên (giữ nguyên cấu trúc).
2. Vào **Settings → Pages**, mục *Build and deployment* chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm Save.
3. Sau 1-2 phút, app chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Chạy offline hoàn toàn
1. Tải https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js
2. Lưu vào `lib/xlsx.full.min.js`, rồi commit lên GitHub.
3. Mở app một lần khi có mạng. Từ đó app tự lưu vào máy và mở lại được khi mất mạng.

## Cài lên điện thoại hoặc máy tính
- iPhone (Safari): Chia sẻ → Thêm vào MH chính.
- Android (Chrome): Menu ⋮ → Cài đặt ứng dụng.
- Máy tính (Chrome, Edge): bấm biểu tượng cài đặt ở thanh địa chỉ.

## Lưu ý
- Cần mở bằng https (GitHub Pages đã có) để cài và chạy offline. Mở trực tiếp file `index.html` vẫn dùng được nhưng không cài được.
- Dữ liệu nằm trong trình duyệt của từng thiết bị. Hãy dùng *Cá nhân → Sao lưu dữ liệu* trước khi xóa dữ liệu trình duyệt.
- Chưa hỗ trợ Word, PDF, ZIP.
