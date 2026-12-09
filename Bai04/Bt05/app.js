
const express = require('express');
const path = require('path');

const app = express();
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(logger);

app.use('/', bookRoutes);

app.use((req, res) => {
  res.status(404).send('404 - Không tìm thấy trang!');
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`SÂM LIBRARY đang chạy tại http://localhost:${PORT}`);
});
