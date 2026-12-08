# BÀI 4: XÂY DỰNG WEB VỚI EXPRESS FRAMEWORK

## 1. Giới thiệu

Xây dựng ứng dụng web sử dụng Node.js và Express Framework.

Các chức năng chính:
- Xây dựng trang chủ `/`.
- Xây dựng trang tin tức `/news`.
- Xây dựng trang quản trị `/admin`.
- Xây dựng trang thống kê `/stats`.
- Middleware ghi nhật ký truy cập.
- Middleware đếm số lượng yêu cầu gửi đến máy chủ.
- Kiểm soát truy cập trang quản trị bằng mã truy cập.
- Xử lý các trạng thái HTTP 200, 403 và 404.

## 2. Cấu trúc thư mục

```text
Bt03/
├── app.js
├── middleware.js
├── package.json
├── package-lock.json
└── README.md
```

## 3. Các bước thực hiện trên máy cá nhân

### Bước 1: Cài đặt thư viện

Mở Terminal tại thư mục Bt03 và chạy lệnh:

```bash
npm install
```

### Bước 2: Khởi chạy ứng dụng

```bash
npm start
```

Kết quả: Máy chủ chạy tại địa chỉ http://localhost:3000.

### Bước 3: Kiểm tra các trang

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | http://localhost:3000 |
| Tin tức | http://localhost:3000/news |
| Quản trị | http://localhost:3000/admin?code=1234 |
| Thống kê | http://localhost:3000/stats |

### Bước 4: Kiểm tra trạng thái HTTP

| Trạng thái | Đường dẫn | Kết quả |
|---|---|---|
| 200 | `/` | Truy cập thành công |
| 403 | `/admin?code=1111` | Không có quyền truy cập |
| 404 | `/abc` | Không tìm thấy trang |

Mã truy cập quản trị mặc định: `1234`.

## 4. Kết quả chạy trên localhost

### Hình 1: Giao diện trang chủ

<img width="1303" height="696" alt="image" src="https://github.com/user-attachments/assets/dcf4b019-becf-4250-bc4c-73a7fe58b21a" />



### Hình 2: Giao diện trang tin tức

<img width="1217" height="619" alt="image" src="https://github.com/user-attachments/assets/9eae603d-339b-4afb-b7c5-ebd7ce1b61d2" />


### Hình 3: Giao diện trang quản trị

<img width="1264" height="610" alt="image" src="https://github.com/user-attachments/assets/b32c258a-c9ce-4ee1-8934-3e5c022ebe77" />


### Hình 4: Giao diện thống kê

<img width="1283" height="658" alt="image" src="https://github.com/user-attachments/assets/9e1f6dec-08c6-4486-834b-f67514207c81" />


### Hình 5: Trạng thái HTTP 403

<img width="310" height="202" alt="image" src="https://github.com/user-attachments/assets/29f03421-47ac-4318-9c5f-837c29a14f00" />


### Hình 6: Trạng thái HTTP 404

<img width="1134" height="632" alt="image" src="https://github.com/user-attachments/assets/f6b8324d-e5d9-4d58-8d77-b910b473d1af" />


## link github:https://github.com/hasam130106-dot/NODEJS/tree/main/Bai04/Bt03



## 6. Kết luận

Hoàn thành ứng dụng web sử dụng Express Framework với các chức năng quản lý trang, ghi nhật ký truy cập, đếm số lượng yêu cầu, kiểm soát quyền truy cập quản trị và xử lý các trạng thái HTTP 200, 403, 404.


