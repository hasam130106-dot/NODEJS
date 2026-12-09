# BÀI TẬP: XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN

## 1. Giới thiệu
Xây dựng website quản lý thư viện sử dụng Node.js và Express theo mô hình MVC (Models – Views – Controllers – Routes).

Ứng dụng cho phép quản lý thông tin sách trong thư viện với giao diện thân thiện, dễ sử dụng.

## 2. Công nghệ sử dụng
- Node.js
- Express.js
- Pug (Template Engine)
- HTML, CSS
- JavaScript
- Middleware

## 3. Chức năng chính
- Hiển thị danh sách sách.
- Xem thông tin chi tiết từng quyển sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Tìm kiếm sách theo tên hoặc tác giả.
- Kiểm tra tính hợp lệ của dữ liệu nhập vào.
- Sử dụng Middleware ghi nhật ký hoạt động.
- Xử lý lỗi trong ứng dụng.

## 4. Cấu trúc thư mục

```text
QUANLYTHUVIEN/
│
├── models/
│   └── bookModel.js
│
├── views/
│   ├── layout.pug
│   ├── index.pug
│   ├── detail.pug
│   └── form.pug
│
├── controllers/
│   └── bookController.js
│
├── routes/
│   └── bookRoutes.js
│
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
│
├── public/
│   └── styles.css
│
├── app.js
├── package.json
└── README.md
```

## 5. Dữ liệu sách
Chương trình khởi tạo ít nhất 10 quyển sách với các thông tin:
- Mã sách.
- Tên sách.
- Tác giả.
- Thể loại.
- Năm xuất bản.
- Số lượng.

## 6. Hướng dẫn chạy chương trình

**Bước 1:** Mở thư mục dự án bằng VS Code.

**Bước 2:** Mở Terminal và cài đặt thư viện:

```bash
npm install
```

**Bước 3:** Khởi chạy chương trình:

```bash
node app.js
```

**Bước 4:** Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

## 7. Kết quả giao diện

### Giao diện danh sách sách
<img width="1390" height="814" alt="image" src="https://github.com/user-attachments/assets/94ae48bc-7752-4ede-8a42-ff12eb2e8dce" />

<img width="1228" height="327" alt="image" src="https://github.com/user-attachments/assets/e22ef0fc-4179-4bae-981d-b1275b15d83f" />



### Giao diện thêm sách
<img width="1367" height="811" alt="image" src="https://github.com/user-attachments/assets/a64d3706-857d-41d6-b9a8-d2bf268aeba9" />


### Giao diện chi tiết sách
<img width="1255" height="717" alt="image" src="https://github.com/user-attachments/assets/0e1482a7-a6f5-42cb-b1b6-23d0d4ef7fea" />


### Giao diện sửa sách
<img width="1189" height="816" alt="image" src="https://github.com/user-attachments/assets/141b53c8-6ed7-48cf-bfcf-5266f7fbfb1a" />


### Giao diện tìm kiếm sách
<img width="1338" height="679" alt="image" src="https://github.com/user-attachments/assets/b8881523-91e6-439d-92ba-5743f79acbe2" />


## 8. Kết luận
Qua bài tập, em đã thực hành xây dựng website quản lý thư viện bằng Node.js và Express, áp dụng mô hình MVC để tổ chức mã nguồn. Đồng thời, em đã tìm hiểu cách sử dụng Template Engine Pug, Middleware, kiểm tra dữ liệu và xử lý lỗi trong ứng dụng.
