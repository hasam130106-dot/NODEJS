
const express = require('express');
const { connectDB } = require('./models/dbConnection');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());

app.use('/api', taskRoutes);

// API không tồn tại
app.use((req, res) => {
    res.status(404).json({
        message: 'Không tìm thấy đường dẫn API'
    });
});

// Xử lý lỗi JSON và lỗi server
app.use((err, req, res, next) => {
    const status = err.status === 400 ? 400 : 500;

    res.status(status).json({
        message: status === 400
            ? 'Dữ liệu JSON không hợp lệ'
            : 'Lỗi máy chủ',
        error: err.message
    });
});

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log('');
            console.log('╔══════════════════════════════════════════════════════╗');
            console.log('║           API QUẢN LÝ CÔNG VIỆC HẰNG NGÀY            ║');
            console.log('╠══════════════════════════════════════════════════════╣');
            console.log('║  TRẠNG THÁI: SERVER ĐANG HOẠT ĐỘNG                   ║');
            console.log(`║  SERVER: http://localhost:${PORT}`);
            console.log(`║  API:    http://localhost:${PORT}/api/tasks`);
            console.log('╠══════════════════════════════════════════════════════╣');
            console.log('║  GET     /api/tasks           Danh sách công việc    ║');
            console.log('║  GET     /api/tasks/:id       Chi tiết công việc     ║');
            console.log('║  POST    /api/tasks           Thêm công việc         ║');
            console.log('║  PUT     /api/tasks/:id       Cập nhật công việc     ║');
            console.log('║  DELETE  /api/tasks/:id       Xóa công việc          ║');
            console.log('║  GET     /api/tasks?status=completed                 ║');
            console.log('║  GET     /api/tasks?priority=high                    ║');
            console.log('╚══════════════════════════════════════════════════════╝');
            console.log('');
        });
    })
    .catch(error => {
        console.log('Lỗi kết nối MongoDB:', error);
    });
