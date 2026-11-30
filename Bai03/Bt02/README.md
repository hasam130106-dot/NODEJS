# Bài 2. Tạo Web Server với Node.js

## 1. Thông tin sinh viên

- Họ và tên: HÀ VĂN SÂM
- Mã sinh viên: CD-CNTT18A24
- Lớp: CNTT18A
- Công nghệ: Node.js

## 2. Mục tiêu bài thực hành

Sử dụng module HTTP của Node.js để xây dựng Web Server chạy tại cổng 3000.

Chương trình có các chức năng:
- Trang chủ `/`: Hiển thị lời chào và thông tin sinh viên.
- Trang `/about`: Hiển thị thông tin giới thiệu bản thân.
- Đường dẫn không tồn tại: Trả về mã trạng thái HTTP 404.

## 3. Cấu trúc thư mục

```text
Bt02/
├── Bt02.js
├── README.md
└── images/
    ├── terminal.png
    ├── trangchu.png
    ├── about.png
    └── error404.png
```

## 4. Mô tả cách thực hiện

### Bước 1: Sử dụng module HTTP

```javascript
const http = require('http');
```

### Bước 2: Tạo Web Server

Sử dụng `http.createServer()` để tiếp nhận và xử lý yêu cầu từ trình duyệt.

### Bước 3: Xử lý các đường dẫn

- `/`: Hiển thị lời chào và thông tin sinh viên.
- `/about`: Hiển thị thông tin giới thiệu bản thân.
- Các đường dẫn khác: Hiển thị lỗi 404.

### Bước 4: Khởi chạy Server

Sử dụng `server.listen(3000)` để chạy Web Server tại cổng 3000.

## 5. Cách chạy chương trình

Mở Terminal tại thư mục chứa file `Bt02.js`.

Nhập lệnh:

```bash
node Bt02.js
```

Khi chạy thành công, Terminal hiển thị:

```text
Server đang chạy tại http://localhost:3000
```

Mở trình duyệt và truy cập:

- Trang chủ: http://localhost:3000
- Giới thiệu: http://localhost:3000/about
- Kiểm tra lỗi 404: http://localhost:3000/test

## 6. Kết quả thực hiện

### 6.1. Chạy chương trình trên Terminal

<img width="319" height="36" alt="image" src="https://github.com/user-attachments/assets/1c052d9e-bff3-4d0e-bc12-91d16e38feb1" />


### 6.2. Giao diện trang chủ

<img width="285" height="260" alt="image" src="https://github.com/user-attachments/assets/c0ec976c-4539-4f6a-a635-d1290e54165b" />


### 6.3. Giao diện giới thiệu bản thân

<img width="418" height="123" alt="image" src="https://github.com/user-attachments/assets/594d8c5f-6db3-4b2e-83ca-e68ff8f4fee5" />


### 6.4. Kết quả HTTP 404

<img width="345" height="259" alt="image" src="https://github.com/user-attachments/assets/724bda33-3b1f-4466-a465-35437af6a7cd" />


## 7. Kết luận

Đã hoàn thành bài thực hành tạo Web Server với Node.js. Biết cách sử dụng module HTTP, xử lý các yêu cầu từ trình duyệt, hiển thị thông tin cá nhân và trả về mã trạng thái HTTP 404 khi truy cập đường dẫn không tồn tại.
