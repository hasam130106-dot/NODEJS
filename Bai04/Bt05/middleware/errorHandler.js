
module.exports = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Đã xảy ra lỗi trên máy chủ!');
};
