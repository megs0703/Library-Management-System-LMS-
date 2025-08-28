const db = require('../config/database');

class Transaction {
  static async issueBook(transactionData) {
    const { book_id, member_id, issued_by } = transactionData;
    const issue_date = new Date();
    const due_date = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // 14 days

    await db.execute('START TRANSACTION');
    
    const [result] = await db.execute(
      'INSERT INTO transactions (book_id, member_id, issued_by, issue_date, due_date) VALUES (?, ?, ?, ?, ?)',
      [book_id, member_id, issued_by, issue_date, due_date]
    );
    
    await db.execute('UPDATE books SET status = "issued" WHERE book_id = ?', [book_id]);
    await db.execute('COMMIT');
    
    return result.insertId;
  }

  static async returnBook(transaction_id, fine = 0) {
    const return_date = new Date();
    
    await db.execute('START TRANSACTION');
    
    const [transaction] = await db.execute('SELECT book_id FROM transactions WHERE transaction_id = ?', [transaction_id]);
    
    await db.execute(
      'UPDATE transactions SET return_date = ?, fine = ? WHERE transaction_id = ?',
      [return_date, fine, transaction_id]
    );
    
    await db.execute('UPDATE books SET status = "available" WHERE book_id = ?', [transaction[0].book_id]);
    await db.execute('COMMIT');
  }

  static async getActiveTransactions() {
    const [rows] = await db.execute(`
      SELECT t.*, b.title, b.author, m.name as member_name 
      FROM transactions t 
      JOIN books b ON t.book_id = b.book_id 
      JOIN members m ON t.member_id = m.member_id 
      WHERE t.return_date IS NULL
    `);
    return rows;
  }

  static async getOverdueBooks() {
    const [rows] = await db.execute(`
      SELECT t.*, b.title, b.author, m.name as member_name 
      FROM transactions t 
      JOIN books b ON t.book_id = b.book_id 
      JOIN members m ON t.member_id = m.member_id 
      WHERE t.return_date IS NULL AND t.due_date < NOW()
    `);
    return rows;
  }
}

module.exports = Transaction;