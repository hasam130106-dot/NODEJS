
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const products = [
    { id: 1, name: 'iPhone 15', price: 20000000, category: 'Điện thoại' },
    { id: 2, name: 'Samsung S24', price: 18000000, category: 'Điện thoại' },
    { id: 3, name: 'Laptop Dell', price: 25000000, category: 'Laptop' },
    { id: 4, name: 'MacBook Air', price: 28000000, category: 'Laptop' },
    { id: 5, name: 'Tai nghe Sony', price: 1500000, category: 'Phụ kiện' },
    { id: 6, name: 'Chuột Logitech', price: 500000, category: 'Phụ kiện' },
    { id: 7, name: 'Bàn phím cơ', price: 1200000, category: 'Phụ kiện' },
    { id: 8, name: 'iPad Air', price: 15000000, category: 'Máy tính bảng' },
    { id: 9, name: 'Apple Watch', price: 8000000, category: 'Đồng hồ' },
    { id: 10, name: 'Samsung Tab', price: 12000000, category: 'Máy tính bảng' }
];

app.get('/', (req, res) => {
    res.send('Website quản lý sản phẩm Node.js');
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }

    res.json(product);
});

app.get('/search', (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({ message: 'Vui lòng nhập tên sản phẩm' });
    }

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );

    if (result.length === 0) {
        return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }

    res.json(result);
});

app.get('/filter', (req, res) => {
    const maxPrice = Number(req.query.maxPrice);

    if (req.query.maxPrice === undefined || req.query.maxPrice === '' || !Number.isFinite(maxPrice) || maxPrice < 0) {
        return res.status(400).json({ message: 'Vui lòng nhập giá hợp lệ' });
    }

    const result = products.filter(p => p.price <= maxPrice);

    if (result.length === 0) {
        return res.status(404).json({ message: 'Không có sản phẩm phù hợp' });
    }

    res.json(result);
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
