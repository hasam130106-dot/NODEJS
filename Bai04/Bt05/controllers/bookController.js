
const Book = require('../models/bookModel');

exports.index = (req, res) => {
  const keyword = req.query.keyword || '';
  const books = keyword ? Book.search(keyword) : Book.getAll();

  res.render('books', { books, keyword });
};

exports.detail = (req, res) => {
  const book = Book.getById(req.params.id);
  if (!book) return res.status(404).send('Không tìm thấy sách');
  res.render('detail', { book });
};

exports.create = (req, res) => {
  res.render('edit', { book: null, error: null });
};

exports.store = (req, res) => {
  const { code, name, author, category, year, quantity } = req.body;

  if (!code || !name || !author || !category ||
      !year || !quantity || !Number.isInteger(Number(year)) ||
      Number(year) < 1 || Number(year) > new Date().getFullYear() ||
      !Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).render('edit', {
      book: req.body,
      error: 'Vui lòng nhập đầy đủ thông tin hợp lệ!'
    });
  }

  if (Book.getAll().some(b => b.code.toLowerCase() === code.trim().toLowerCase())) {
    return res.status(400).render('edit', {
      book: req.body,
      error: 'Mã sách đã tồn tại!'
    });
  }

  Book.add({
    code: code.trim(),
    name: name.trim(),
    author: author.trim(),
    category: category.trim(),
    year: Number(year),
    quantity: Number(quantity)
  });

  res.redirect('/');
};

exports.edit = (req, res) => {
  const book = Book.getById(req.params.id);
  if (!book) return res.status(404).send('Không tìm thấy sách');
  res.render('edit', { book, error: null });
};

exports.update = (req, res) => {
  const { code, name, author, category, year, quantity } = req.body;
  const book = Book.getById(req.params.id);

  if (!book) return res.status(404).send('Không tìm thấy sách');

  if (!code || !name || !author || !category ||
      !year || !Number.isInteger(Number(year)) ||
      Number(year) < 1 || Number(year) > new Date().getFullYear() ||
      !Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
    return res.status(400).render('edit', {
      book: { ...req.body, id: book.id },
      error: 'Vui lòng nhập đầy đủ thông tin hợp lệ!'
    });
  }

  if (Book.getAll().some(b =>
    b.id !== book.id && b.code.toLowerCase() === code.trim().toLowerCase()
  )) {
    return res.status(400).render('edit', {
      book: { ...req.body, id: book.id },
      error: 'Mã sách đã tồn tại!'
    });
  }

  Book.update(req.params.id, {
    code: code.trim(),
    name: name.trim(),
    author: author.trim(),
    category: category.trim(),
    year: Number(year),
    quantity: Number(quantity)
  });

  res.redirect('/');
};

exports.remove = (req, res) => {
  Book.delete(req.params.id);
  res.redirect('/');
};
