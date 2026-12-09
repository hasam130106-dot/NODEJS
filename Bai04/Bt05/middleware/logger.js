
module.exports = (req, res, next) => {
  console.log(
    `[${new Date().toLocaleString('vi-VN')}] ${req.method} ${req.url}`
  );
  next();
};
