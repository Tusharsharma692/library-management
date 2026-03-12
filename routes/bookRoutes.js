const express = require('express');
const router = express.Router();

const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
} = require('../controllers/bookController');

// ⚠️ IMPORTANT: /search MUST be before /:id
// Otherwise Express treats the word "search" as an ID
router.get('/search', searchBooks);

router.post('/',      addBook);
router.get('/',       getAllBooks);
router.get('/:id',    getBookById);
router.put('/:id',    updateBook);
router.delete('/:id', deleteBook);

module.exports = router;