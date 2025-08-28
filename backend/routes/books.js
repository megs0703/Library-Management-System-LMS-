const express = require('express');
const { getAllBooks, createBook, updateBook, deleteBook, searchBooks } = require('../controllers/bookController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllBooks);
router.get('/search', auth, searchBooks);
router.post('/', auth, authorize(['Admin', 'Librarian']), createBook);
router.put('/:id', auth, authorize(['Admin', 'Librarian']), updateBook);
router.delete('/:id', auth, authorize(['Admin', 'Librarian']), deleteBook);

module.exports = router;