const db = require('../config/database');

class Book {
  static async create(bookData) {
    const { title, author, isbn, category } = bookData;
    const [result] = await db.execute(
      'INSERT INTO books (title, author, isbn, category, status) VALUES (?, ?, ?, ?, "available")',
      [title, author, isbn, category]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await db.execute('SELECT * FROM books ORDER BY title');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM books WHERE book_id = ?', [id]);
    return rows[0];
  }

  static async search(query) {
    const [rows] = await db.execute(
      'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR category LIKE ?',
      [`%${query}%`, `%${query}%`, `%${query}%`]
    );
    return rows;
  }

  static async update(id, bookData) {
    const { title, author, isbn, category, status } = bookData;
    await db.execute(
      'UPDATE books SET title = ?, author = ?, isbn = ?, category = ?, status = ? WHERE book_id = ?',
      [title, author, isbn, category, status, id]
    );
  }

  static async delete(id) {
    await db.execute('DELETE FROM books WHERE book_id = ?', [id]);
  }
}

module.exports = Book;