# BÀI 4 – XÂY DỰNG WEB VỚI EXPRESS FRAMEWORK

## 1. Giới thiệu
Xây dựng ứng dụng tính điểm trung bình và xếp loại học tập bằng Node.js, Express và Pug.

### Chức năng
- Nhập họ tên sinh viên.
- Nhập điểm thường xuyên, giữa kỳ và cuối kỳ.
- Tính điểm trung bình theo trọng số 20%, 30%, 50%.
- Hiển thị điểm trung bình và xếp loại học tập.
- Kiểm tra dữ liệu đầu vào.
- Sử dụng Middleware xử lý lỗi.

## 2. Công nghệ sử dụng
- Node.js
- Express Framework
- Pug Template Engine
- HTML, CSS
- GitHub
- Render

## 3. Cấu trúc thư mục

```text
Bt04/
├── app.js
├── package.json
├── controllers/
│   └── scoreController.js
├── routes/
│   └── scoreRoutes.js
├── middleware/
│   └── errorHandler.js
├── views/
│   ├── layout.pug
│   └── index.pug
├── public/
│   └── style.css
├── images/
└── README.md
```

## 4. Các bước thực hiện trên máy cá nhân

### Bước 1: Cài đặt thư viện

```bash
npm install
```

### Bước 2: Khởi chạy ứng dụng

```bash
npm start
```

### Bước 3: Truy cập ứng dụng

http://localhost:3000

### Ảnh 1: Giao diện ứng dụng

<img width="649" height="708" alt="image" src="https://github.com/user-attachments/assets/fdc4658d-6c9a-4b85-b405-64097b162265" />


### Ảnh 2: Nhập thông tin và điểm sinh viên

<img width="612" height="593" alt="image" src="https://github.com/user-attachments/assets/ab0ad387-0f7b-4688-b4c4-6fc069fef9d6" />


### Ảnh 3: Kết quả tính điểm trung bình

<img width="640" height="579" alt="image" src="https://github.com/user-attachments/assets/21a6f833-ece3-4d32-9ebe-c4bc1ecbbab8" />


### Ảnh 4: Kiểm tra dữ liệu đầu vào

<img width="643" height="549" alt="image" src="https://github.com/user-attachments/assets/e7d202d0-2895-4527-a0ff-517996b89860" />


## 5. Công thức tính điểm

Điểm trung bình = Điểm thường xuyên × 20% + Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%.

Ví dụ:
- Điểm thường xuyên: 8
- Điểm giữa kỳ: 7
- Điểm cuối kỳ: 9

Kết quả:
- Điểm trung bình: 8.10
- Xếp loại: Giỏi.



### Link GitHub





## 7. Kết luận

Ứng dụng đã xây dựng được chức năng tính điểm trung bình và xếp loại học tập bằng Express Framework và Pug. Có sử dụng phương thức POST để tiếp nhận dữ liệu, kiểm tra dữ liệu đầu vào và Middleware xử lý lỗi.

