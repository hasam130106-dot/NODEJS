
module.exports = (err, req, res, next) => {
  console.error(err.stack);

  res.status(500).render('index', {
    error: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại.',
    result: null
  });
};
