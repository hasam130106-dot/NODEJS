
let requestCount = 0;

function logger(req, res, next) {
  const time = new Date().toLocaleString('vi-VN');

  console.log(
    `[${time}] ${req.method} ${req.originalUrl}`
  );

  next();
}

function counter(req, res, next) {
  requestCount++;

  next();
}

function getRequestCount() {
  return requestCount;
}

function checkAdmin(req, res, next) {
  const code = req.query.code;

  if (code === (process.env.ADMIN_CODE || '1234')) {
    next();
  } else {
    res.status(403).send(`
      <h1>403 - Access Denied</h1>
      <p>Bạn không có quyền truy cập trang quản trị!</p>
      <a href="/">Quay về trang chủ</a>
    `);
  }
}

module.exports = {
  logger,
  counter,
  getRequestCount,
  checkAdmin
};
