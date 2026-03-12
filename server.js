// 1. Load environment variables FIRST before anything else
const dotenv = require('dotenv');
dotenv.config();

// 2. Import packages
const express = require('express');
const cors    = require('cors');

// 3. Import our own files
const connectDB                  = require('./config/db');
const bookRoutes                 = require('./routes/bookRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// 4. Connect to MongoDB
connectDB();

// 5. Create the Express app
const app = express();

// 6. Register middleware
app.use(cors());         // Allow requests from browser, Postman, Render etc.
app.use(express.json()); // Read JSON data from request body

// 7. Register routes
app.use('/books', bookRoutes);

// 8. Root route — health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '📚 Library Management API is running!',
    routes: {
      'POST   /books':               'Add a new book',
      'GET    /books':               'Get all books',
      'GET    /books/:id':           'Get book by ID',
      'PUT    /books/:id':           'Update a book',
      'DELETE /books/:id':           'Delete a book',
      'GET    /books/search?title':  'Search by title',
      'GET    /books/search?author': 'Search by author',
    },
  });
});

// 9. Error handling — must be AFTER all routes
app.use(notFound);
app.use(errorHandler);

// 10. Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});