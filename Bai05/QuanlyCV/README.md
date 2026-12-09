
# BÀI 05 – XÂY DỰNG API QUẢN LÝ CÔNG VIỆC (QUANLYCV)

## 1. Giới thiệu đề tài

Xây dựng hệ thống RESTful API quản lý các công việc hằng ngày bằng Node.js, Express.js và MongoDB.

Mỗi công việc bao gồm các thông tin:
- Tiêu đề công việc (title).
- Mô tả công việc (description).
- Thời hạn hoàn thành (deadline).
- Mức độ ưu tiên (priority).
- Trạng thái công việc (status).

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Visual Studio Code

## 3. Cấu trúc thư mục

```text
QuanlyCV/
│
├── models/
│   └── taskModel.js
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── app.js
└── README.md
```

## 4. Các lệnh thực hiện

### Bước 1: Khởi tạo dự án

Mở Terminal trong Visual Studio Code và nhập:

```bash
npm init -y
```

### Bước 2: Cài đặt thư viện

```bash
npm install express mongoose dotenv
```

Cài đặt Nodemon:

```bash
npm install --save-dev nodemon
```

### Bước 3: Khởi chạy chương trình

```bash
npm start
```

Sau khi chạy thành công, hệ thống kết nối MongoDB và khởi động server tại:

```text
http://localhost:3000
```

## 5. Các chức năng API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/tasks | Lấy danh sách công việc |
| GET | /api/tasks/:id | Xem chi tiết công việc |
| POST | /api/tasks | Thêm công việc |
| PUT | /api/tasks/:id | Cập nhật công việc |
| DELETE | /api/tasks/:id | Xóa công việc |
| GET | /api/tasks?status=completed | Lọc công việc đã hoàn thành |
| GET | /api/tasks?priority=high | Lọc công việc ưu tiên cao |

## 6. Kiểm thử API bằng Postman

Địa chỉ API:

```text
http://localhost:3000/api/tasks
```

### 6.1. Lấy danh sách công việc (GET)

```text
GET http://localhost:3000/api/tasks
```

<img width="905" height="654" alt="1" src="https://github.com/user-attachments/assets/fea20b54-3eae-486d-a27f-1f04cda56ebf" />


### 6.2. Xem chi tiết công việc (GET)

```text
GET http://localhost:3000/api/tasks/:id
```

<img width="710" height="725" alt="chi tiết" src="https://github.com/user-attachments/assets/9fe33e8b-2a10-4c7c-81bd-b6b90999ef79" />


### 6.3. Thêm công việc (POST)

```text
POST http://localhost:3000/api/tasks
```

Dữ liệu JSON:

```json
{
  "title": "Hoàn thành bài tập NodeJS",
  "description": "Xây dựng API quản lý công việc",
  "deadline": "2026-12-15",
  "priority": "high",
  "status": "pending"
}
```

<img width="963" height="738" alt="thêm" src="https://github.com/user-attachments/assets/f74dc25f-fc2d-4e6a-a268-c04b9851b607" />

### 6.4. Cập nhật công việc (PUT)

```text
PUT http://localhost:3000/api/tasks/:id
```

<img width="699" height="659" alt="cập nhat" src="https://github.com/user-attachments/assets/3d58aa0b-445a-4f24-89a2-2109e38019ab" />


### 6.5. Xóa công việc (DELETE)

```text
DELETE http://localhost:3000/api/tasks/:id
```

<img width="638" height="544" alt="xóa" src="https://github.com/user-attachments/assets/dbad2952-bd25-40ac-ba0a-7948937cd270" />


### 6.6. Lọc công việc đã hoàn thành

```text
GET http://localhost:3000/api/tasks?status=completed
```

<img width="707" height="724" alt="lọc" src="https://github.com/user-attachments/assets/f5e71e77-4bf5-4748-91bb-016304c25367" />


### 6.7. Lọc công việc ưu tiên cao

```text
GET http://localhost:3000/api/tasks?priority=high
```

<img width="709" height="690" alt="lọc ưu tiên" src="https://github.com/user-attachments/assets/0fe6d0cc-b482-41f6-ab3b-5a22e245e1fa" />


## 7. Kết quả thực hiện

- Xây dựng thành công API quản lý công việc.
- Kết nối và lưu trữ dữ liệu bằng MongoDB.
- Thực hiện đầy đủ các chức năng thêm, xem, sửa, xóa công việc.
- Hỗ trợ lọc công việc theo trạng thái và mức độ ưu tiên.
- Trao đổi dữ liệu bằng định dạng JSON.
- Kiểm thử API bằng Postman.
- Sử dụng các mã trạng thái HTTP phù hợp: 200, 201, 400, 404, 500.

### Hình ảnh kết quả chạy trên máy cá nhân
http://localhost:3000/api/tasks

<img width="420" height="387" alt="image" src="https://github.com/user-attachments/assets/fcae5ae9-f70a-4154-8175-0f7423bf3810" />



## 8. Triển khai ứng dụng trên Free Host

Sử dụng Render để triển khai ứng dụng Node.js và MongoDB Atlas để lưu trữ dữ liệu trực tuyến.

### Các bước triển khai

1. Tạo tài khoản MongoDB Atlas.
2. Tạo Database và lấy MongoDB Connection String.
3. Đưa mã nguồn dự án lên GitHub.
4. Truy cập https://render.com/
5. Tạo Web Service mới và kết nối GitHub Repository.
6. Cấu hình:
   - Build Command: `npm install`
   - Start Command: `npm start`
7. Thêm biến môi trường trong Render:
   - `MONGODB_URI`: Đường dẫn kết nối MongoDB Atlas.
   - `PORT`: Để Render tự cấp cổng hoặc sử dụng cấu hình PORT phù hợp trong ứng dụng.
8. Nhấn Deploy để triển khai ứng dụng.

### Đường link ứng dụng sau khi triển khai

- Link ứng dụng: CHƯA TRIỂN KHAI
- Link API: CHƯA TRIỂN KHAI

*Sau khi triển khai thành công, thay các dòng trên bằng URL Render thực tế.*

## 9. Kết luận

Qua bài thực hành, em đã xây dựng được hệ thống API quản lý công việc sử dụng Node.js, Express.js và MongoDB. Qua đó hiểu rõ hơn về cách xây dựng RESTful API, tổ chức mã nguồn theo mô hình MVC, kết nối cơ sở dữ liệu và kiểm thử API bằng Postman.
