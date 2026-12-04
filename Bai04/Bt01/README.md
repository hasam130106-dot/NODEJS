
# BÀI TẬP 01 – XÂY DỰNG WEBSITE CÁ NHÂN NODE.JS

## PHẦN 1. THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Khởi tạo dự án

Sử dụng lệnh:

```bash
npm init -y
```



### 2. Cài đặt Express

```bash
npm install express
```


### 3. Chạy chương trình

```bash
npm start
```

Địa chỉ chạy: http://localhost:3000

<img width="330" height="128" alt="image" src="https://github.com/user-attachments/assets/0af2536b-0650-47ee-8446-41aafb61b511" />


### 4. Kết quả chương trình

**Trang chủ**

<img width="427" height="329" alt="image" src="https://github.com/user-attachments/assets/5d1daaad-f25e-4662-bb82-5a39759015f5" />


**Trang giới thiệu**

<img width="344" height="333" alt="image" src="https://github.com/user-attachments/assets/fc196975-ef3e-4cad-8de2-d2832cf33f94" />


**Trang kỹ năng**

<img width="363" height="357" alt="image" src="https://github.com/user-attachments/assets/a2853807-e161-463f-b04a-c72f7faa023a" />


**Trang sở thích**

<img width="334" height="364" alt="image" src="https://github.com/user-attachments/assets/4af7854a-ff57-420e-8344-fd2d36885ff7" />


**Trang liên hệ**

<img width="378" height="376" alt="image" src="https://github.com/user-attachments/assets/750b332d-a87a-4ce0-b0fa-cfe8e15b8cae" />


**Trang lỗi 404**

<img width="407" height="274" alt="image" src="https://github.com/user-attachments/assets/b4875257-cb3a-4593-9fd4-bddb2f1e80aa" />


### 5. Các đường dẫn của website

- `/` : Trang chủ.
- `/about` : Giới thiệu.
- `/skills` : Kỹ năng.
- `/hobbies` : Sở thích.
- `/contact` : Liên hệ.
- `/abc` : Trang lỗi 404.

---

## PHẦN 2. TRIỂN KHAI WEBSITE LÊN FREE HOST

### 1. Khảo sát hosting miễn phí

| Hosting | Đặc điểm |
|---|---|
| Render | Hỗ trợ Node.js |
| Railway | Hỗ trợ Node.js |
| Vercel | Hỗ trợ Node.js dạng serverless |

Em lựa chọn Render để triển khai website.

Website: https://render.com/

### 2. Các bước triển khai

- Bước 1: Đưa source code lên GitHub.
- Bước 2: Đăng nhập Render bằng GitHub.
- Bước 3: Chọn New Web Service.
- Bước 4: Chọn repository NodeJS.
- Bước 5: Nhập Root Directory: `Bai04/Bt01`.
- Bước 6: Build Command: `npm install`.
- Bước 7: Start Command: `npm start`.
- Bước 8: Chọn Free và nhấn Deploy Web Service.
- Bước 9: Chờ triển khai thành công.

### 3. Kết quả triển khai

![Website triển khai trên Render](images/render.png)

**Link website:** DÁN LINK RENDER SAU KHI TRIỂN KHAI THÀNH CÔNG.

---

## KẾT LUẬN

Qua bài thực hành, em đã biết cách sử dụng Node.js và Express để xây dựng website cá nhân, tạo các Route, thiết kế giao diện HTML/CSS, xử lý lỗi 404 và triển khai website lên hosting miễn phí.
