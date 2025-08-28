const express = require('express');
const { issueBook, returnBook, getActiveTransactions, getOverdueBooks } = require('../controllers/transactionController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/issue', auth, authorize(['Admin', 'Librarian']), issueBook);
router.post('/return', auth, authorize(['Admin', 'Librarian']), returnBook);
router.get('/active', auth, authorize(['Admin', 'Librarian']), getActiveTransactions);
router.get('/overdue', auth, authorize(['Admin', 'Librarian']), getOverdueBooks);

module.exports = router;