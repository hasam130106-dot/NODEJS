
exports.showForm = (req, res) => {
  res.render('index', {
    error: null,
    result: null
  });
};

exports.calculateScore = (req, res, next) => {
  try {
    const { fullname, regular, midterm, final } = req.body;

    if (!fullname || !fullname.trim()) {
      return res.status(400).render('index', {
        error: 'Vui lòng nhập họ tên.',
        result: null
      });
    }

    const scores = [regular, midterm, final].map(Number);

    if (scores.some(value => !Number.isFinite(value) || value < 0 || value > 10)) {
      return res.status(400).render('index', {
        error: 'Điểm phải là số từ 0 đến 10.',
        result: null
      });
    }

    const average = scores[0] * 0.2 + scores[1] * 0.3 + scores[2] * 0.5;

    let rank;

    if (average >= 8) rank = 'Giỏi';
    else if (average >= 6.5) rank = 'Khá';
    else if (average >= 5) rank = 'Trung bình';
    else rank = 'Yếu';

    res.render('index', {
      error: null,
      result: {
        fullname: fullname.trim(),
        regular: scores[0],
        midterm: scores[1],
        final: scores[2],
        average: average.toFixed(2),
        rank
      }
    });
  } catch (error) {
    next(error);
  }
};
