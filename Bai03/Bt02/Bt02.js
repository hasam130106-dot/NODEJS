
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>Xin chào!</h1>
            <h2>Ứng dụng Node.js</h2>
            <p>Họ và tên: HÀ VĂN SÂM</p>
            <p>Mã sinh viên: CD-CNTT18A24</p>
        `);

    } else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>Giới thiệu bản thân</h1>
            <p>Họ và tên: HÀ VĂN SÂM</p>
            <p>Mã sinh viên: CD-CNTT18A24</p>
            <p>Lớp: CNTT18A</p>
            <p>Ngành học: Công nghệ thông tin</p>
        `);

    } else {
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end('<h1>404 - Không tìm thấy trang!</h1>');
    }
});

server.listen(3000, () => {
    console.log('Server đang chạy tại http://localhost:3000');
});
