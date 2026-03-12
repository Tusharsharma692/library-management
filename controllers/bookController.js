const Book = require('../models/Book');

// POST /books — Add a new book
const addBook = async (req, res) => {
  try {
    const existingBook = await Book.findOne({ isbn: req.body.isbn });
    if (existingBook) {
      return res.status(400).json({ success: false, message: 'A book with this ISBN already exists' });
    }
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, message: 'Book added successfully', data: book });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server Error: ' + error.message });
  }
};

// GET /books — Get all books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error: ' + error.message });
  }
};

// GET /books/:id — Get one book
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    if (error.kind === 'ObjectId') return res.status(400).json({ success: false, message: 'Invalid ID format' });
    res.status(500).json({ success: false, message: 'Server Error: ' + error.message });
  }
};

// PUT /books/:id — Update a book
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book updated successfully', data: book });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server Error: ' + error.message });
  }
};

// DELETE /books/:id — Delete a book
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book deleted successfully', data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error: ' + error.message });
  }
};

// GET /books/search?title=xyz — Search books
const searchBooks = async (req, res) => {
  try {
    const { title, author } = req.query;
    if (!title && !author) {
      return res.status(400).json({ success: false, message: 'Provide ?title=xxx or ?author=xxx' });
    }
    const filter = {};
    if (title)  filter.title  = { $regex: title,  $options: 'i' };
    if (author) filter.author = { $regex: author, $options: 'i' };

    const books = await Book.find(filter);
    if (books.length === 0) return res.status(404).json({ success: false, message: 'No books found' });
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error: ' + error.message });
  }
};

module.exports = { addBook, getAllBooks, getBookById, updateBook, deleteBook, searchBooks };