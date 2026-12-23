# Thiệp chúc mừng song ngữ

## Sửa tiêu đề và lời chúc
Mở [thiệp engagement](https://app.pagescms.org/github/duchuytony3-pixel/hilton-cards/main/collection/cards/entry/cards/engagement.json), sửa bốn ô tiếng Việt và tiếng Anh rồi bấm Save. Giữ nguyên mã thiệp. Tiêu đề khi gửi link là mục riêng.

## Tạo thiệp mới
Trong Thiệp chúc mừng, tạo mục mới và nhập mã duy nhất như mai-nam-01. Nên dùng mã ngẫu nhiên nếu không muốn tên xuất hiện trong link. Chỉnh lời chúc Việt và Anh, ngôn ngữ mở đầu và hiệu ứng giọt nước. Ảnh chia sẻ riêng có thể bỏ trống. Lưu và đợi quy trình Xuất bản thiệp trong GitHub Actions báo xanh. Mở phần Summary của lần chạy để sao chép link có đuôi /cards/mai-nam-01/. Kiểm tra trước khi gửi. Không đổi tên file hoặc xóa thiệp đã gửi nếu muốn giữ link. Ngôn ngữ đã chọn được nhớ theo từng thiệp.

Trong Giao diện chung có logo, ảnh nền, hai loại hoa, ảnh Hilton khi chia sẻ và màu sắc. Thay đổi ở đây áp dụng cho tất cả thiệp. Giữ các ảnh cũ nếu còn dùng. Chỉ tải hình ảnh vào mục tài nguyên, không xóa phông chữ. Thay đổi nội dung của một thiệp riêng không sửa thiệp khác.

## Kết nối lần đầu
Dùng kho GitHub riêng cho dự án, nhánh main. Đưa toàn bộ nội dung thư mục này lên gốc kho, bao gồm .pages.yml và .github/workflows/deploy.yml. Không đưa dist lên kho. Trong Settings → Pages chọn GitHub Actions. Trong Actions chọn Xuất bản thiệp → Run workflow nếu cần. Khi thiết lập Pages CMS, chỉ cấp quyền cho kho thiệp. Đọc thêm tại https://pagescms.org/docs/ .

Khi lưu, Pages CMS cập nhật nội dung trong GitHub. Workflow chạy node build.mjs và triển khai thư mục dist lên GitHub Pages. Bản này không tự cập nhật địa chỉ ChatGPT Sites trước đây. Trang gốc và /engagement/ là bản sao của thiệp engagement. Mỗi thiệp có đường dẫn /cards/<mã>/ riêng. Nếu dùng kho công khai, bất kỳ ai cũng có thể đọc dữ liệu và lịch sử sửa. Không nhập thông tin riêng tư. noindex không phải bảo mật.

## Kiểm tra trên máy
Dùng Node.js 22 trở lên. Chạy node build.mjs ở thư mục dự án, mở dist/cards/engagement/index.html. Địa chỉ trong metadata lấy từ BASE_URL khi triển khai. Nếu mã khác tên file, sửa lại mã trong Pages CMS. Nếu đổi tên kho, dùng URL thật do GitHub Pages trả về.

