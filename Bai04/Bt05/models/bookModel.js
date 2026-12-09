
let books = [
  { id: 1, code: 'S001', name: 'Dế Mèn Phiêu Lưu Ký', author: 'Tô Hoài', category: 'Văn học', year: 1941, quantity: 10 },
  { id: 2, code: 'S002', name: 'Tắt Đèn', author: 'Ngô Tất Tố', category: 'Văn học', year: 1939, quantity: 8 },
  { id: 3, code: 'S003', name: 'Lão Hạc', author: 'Nam Cao', category: 'Truyện ngắn', year: 1943, quantity: 12 },
  { id: 4, code: 'S004', name: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', year: 1988, quantity: 7 },
  { id: 5, code: 'S005', name: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Kỹ năng', year: 1936, quantity: 15 },
  { id: 6, code: 'S006', name: 'Tuổi Trẻ Đáng Giá Bao Nhiêu', author: 'Rosie Nguyễn', category: 'Kỹ năng', year: 2016, quantity: 9 },
  { id: 7, code: 'S007', name: 'Harry Potter', author: 'J.K. Rowling', category: 'Giả tưởng', year: 1997, quantity: 6 },
  { id: 8, code: 'S008', name: 'Mắt Biếc', author: 'Nguyễn Nhật Ánh', category: 'Tiểu thuyết', year: 1990, quantity: 11 },
  { id: 9, code: 'S009', name: 'Số Đỏ', author: 'Vũ Trọng Phụng', category: 'Văn học', year: 1936, quantity: 5 },
  { id: 10, code: 'S010', name: 'Clean Code', author: 'Robert C. Martin', category: 'Công nghệ', year: 2008, quantity: 4 }
];

module.exports = {
  getAll() {
    return books;
  },

  getById(id) {
    return books.find(book => book.id === Number(id));
  },

  add(book) {
    book.id = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;
    books.push(book);
  },

  update(id, data) {
    const index = books.findIndex(book => book.id === Number(id));
    if (index === -1) return false;
    books[index] = { ...books[index], ...data, id: Number(id) };
    return true;
  },

  delete(id) {
    const index = books.findIndex(book => book.id === Number(id));
    if (index === -1) return false;
    books.splice(index, 1);
    return true;
  },

  search(keyword) {
    const key = keyword.toLowerCase();
    return books.filter(book =>
      [book.code, book.name, book.author, book.category]
        .some(value => value.toLowerCase().includes(key))
    );
  }
};
