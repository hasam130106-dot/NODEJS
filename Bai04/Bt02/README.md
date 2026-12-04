
# BÀI THỰC HÀNH NODE.JS - BT02

## I. GIỚI THIỆU

Xây dựng ứng dụng quản lý sản phẩm sử dụng Node.js và Express.

Các chức năng chính:
- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm theo mã.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá.
- Xử lý trường hợp không tìm thấy sản phẩm.

Ứng dụng sử dụng mảng dữ liệu gồm 10 sản phẩm, mỗi sản phẩm có mã, tên, giá và danh mục.

# PHẦN 1: CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. Các công cụ sử dụng

- Node.js
- Visual Studio Code
- Express
- Google Chrome

## 2. Các bước thực hiện


### Bước 1 : Khởi tạo project Node.js

Mở Terminal tại thư mục Bt02 và thực hiện lệnh:

```bash
npm init -y
```


### Bước 4: Viết chương trình

Tạo file server.js và viết chương trình quản lý sản phẩm bằng Node.js và Express.

Chương trình sử dụng mảng dữ liệu gồm 10 sản phẩm và xây dựng các đường dẫn xử lý yêu cầu.

### Bước 5: Khởi chạy chương trình

Mở Terminal và nhập lệnh:

```bash
node server.js
```

Kết quả:

Server chạy tại địa chỉ:

http://localhost:3000

## 3. Kết quả thực hiện

### 3.1. Hiển thị danh sách sản phẩm

Đường dẫn:

http://localhost:3000/products



<img width="281" height="471" alt="image" src="https://github.com/user-attachments/assets/fe700279-c74a-4ed2-84c7-52e3eaff78f8" />

<img width="395" height="475" alt="image" src="https://github.com/user-attachments/assets/6021b1c3-5fc8-47f8-8063-a53e9cd0afa8" />



### 3.2. Xem chi tiết sản phẩm

Đường dẫn:http://localhost:3000/products/8



<img width="520" height="193" alt="image" src="https://github.com/user-attachments/assets/b10d7444-40a0-432f-941c-a610a83a0a38" />


### 3.3. Tìm kiếm sản phẩm theo tên

Đường dẫn:http://localhost:3000/search?name=iPhone



<img width="566" height="255" alt="image" src="https://github.com/user-attachments/assets/ec0d40e6-a16e-464d-8b63-121f62290750" />


### 3.4. Lọc sản phẩm theo giá

Đường dẫn:http://localhost:3000/filter?maxPrice=10000000



<img width="1535" height="488" alt="image" src="https://github.com/user-attachments/assets/c1785074-b9f9-4c64-9d3d-46a54e5cad63" />


### 3.5. Xử lý trường hợp không tìm thấy sản phẩm

Kiểm tra sản phẩm không tồn tại:http://localhost:3000/search?name=Oppo



Kết quả: Hệ thống thông báo "Không tìm thấy sản phẩm".

<img width="380" height="219" alt="image" src="https://github.com/user-attachments/assets/434ee048-bf59-475d-9e44-9f1377bad1c9" />



Link Github:https://github.com/hasam130106-dot/NODEJS/tree/main/Bai04/Bt02

# III. KẾT LUẬN

Đã hoàn thành ứng dụng quản lý sản phẩm bằng Node.js và Express.

Ứng dụng thực hiện được các chức năng hiển thị danh sách, xem chi tiết, tìm kiếm, lọc theo giá và xử lý trường hợp không tìm thấy sản phẩm.

Đồng thời, đã thực hiện đưa mã nguồn lên GitHub và triển khai ứng dụng trên nền tảng hosting miễn phí.

