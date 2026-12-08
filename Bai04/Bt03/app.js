
const express = require('express');

const {
  logger,
  counter,
  getRequestCount,
  checkAdmin
} = require('./middleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(counter);

function layout(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>${title}</title>
      <style>
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f1f5f9;
          color: #1e293b;
        }

        header {
          background: #164e63;
          color: white;
          padding: 25px;
          text-align: center;
        }

        nav {
          background: #0e7490;
          padding: 15px;
          text-align: center;
        }

        nav a {
          color: white;
          text-decoration: none;
          margin: 0 15px;
          font-weight: bold;
        }

        main {
          max-width: 850px;
          margin: 35px auto;
          padding: 30px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 3px 12px #00000012;
        }

        h2 {
          color: #0e7490;
        }

        input, button {
          padding: 12px;
          border-radius: 6px;
          border: 1px solid #cbd5e1;
          margin-top: 10px;
        }

        button {
          background: #0e7490;
          color: white;
          border: none;
          cursor: pointer;
        }

        footer {
          text-align: center;
          padding: 20px;
          color: #64748b;
        }
      </style>
    </head>
    <body>
      <header>
        <h1>EXPRESS WEB APPLICATION</h1>
        <p>Ứng dụng quản lý và thống kê truy cập</p>
      </header>

      <nav>
        <a href="/">Trang chủ</a>
        <a href="/news">Tin tức</a>
        <a href="/admin">Quản trị</a>
        <a href="/stats">Thống kê</a>
      </nav>

      <main>
        ${content}
      </main>

      <footer>
        Bài tập thực hành Express Framework
      </footer>
    </body>
    </html>
  `;
}

// Trang chủ
app.get('/', (req, res) => {
  res.status(200).send(layout('Trang chủ', `
    <h2>Chào mừng bạn!</h2>
    <p>Đây là ứng dụng được xây dựng bằng Express Framework.</p>
    <p>Hệ thống hỗ trợ quản lý trang, bảo mật và thống kê truy cập.</p>

    <h3>Đăng nhập quản trị</h3>
    <form action="/admin" method="GET">
      <input
        type="password"
        name="code"
        placeholder="Nhập mã truy cập"
        required
      >
      <button type="submit">Đăng nhập</button>
    </form>
  `));
});

// Trang tin tức
app.get('/news', (req, res) => {
  res.status(200).send(layout('Tin tức', `
    <h2>Trang tin tức</h2>
    <p>Chào mừng đến với chuyên mục tin tức.</p>
    <p>Tại đây cập nhật những thông tin mới nhất.</p>
  `));
});

// Trang quản trị
app.get('/admin', checkAdmin, (req, res) => {
  res.status(200).send(layout('Quản trị', `
    <h2>Trang quản trị</h2>
    <p>Chúc mừng! Bạn đã truy cập thành công.</p>
    <p>Đây là khu vực dành cho quản trị viên.</p>
    <a href="/stats">Xem thống kê truy cập</a>
  `));
});

// Trang thống kê
app.get('/stats', (req, res) => {
  res.status(200).send(layout('Thống kê', `
    <h2>Thống kê hệ thống</h2>
    <h3>Tổng số yêu cầu: ${getRequestCount()}</h3>
    <p>Máy chủ đang hoạt động bình thường.</p>
  `));
});

// Xử lý trang không tồn tại
app.use((req, res) => {
  res.status(404).send(layout('404', `
    <h2>404 - Không tìm thấy trang</h2>
    <p>Đường dẫn bạn truy cập không tồn tại.</p>
    <a href="/">Quay về trang chủ</a>
  `));
});

// Khởi động máy chủ
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
