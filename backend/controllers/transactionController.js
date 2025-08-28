const Transaction = require('../models/Transaction');

const issueBook = async (req, res) => {
  try {
    const { book_id, member_id } = req.body;
    const issued_by = req.user.userId;
    
    const transactionId = await Transaction.issueBook({ book_id, member_id, issued_by });
    res.status(201).json({ message: 'Book issued successfully', transactionId });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const returnBook = async (req, res) => {
  try {
    const { transaction_id, fine } = req.body;
    await Transaction.returnBook(transaction_id, fine || 0);
    res.json({ message: 'Book returned successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getActiveTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.getActiveTransactions();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getOverdueBooks = async (req, res) => {
  try {
    const overdueBooks = await Transaction.getOverdueBooks();
    res.json(overdueBooks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { issueBook, returnBook, getActiveTransactions, getOverdueBooks };