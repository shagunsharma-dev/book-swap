const asyncHandler = require('express-async-handler');
const Book = require('../models/Book');
const cloudinary = require('cloudinary').v2;

// === CREATE BOOK ===
exports.createBook = asyncHandler(async (req, res) => {
  const { title, author, condition } = req.body;
  let imageUrl = '';

  // ✅ Upload image to Cloudinary if provided
  if (req.file) {
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'bookswap' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });
    imageUrl = uploadResult.secure_url;
  }

  const book = await Book.create({
    title,
    author,
    condition,
    image: imageUrl,
    owner: req.user._id,
  });

  res.status(201).json(book);
});

// === GET ALL BOOKS ===
exports.getBooks = asyncHandler(async (req, res) => {
  const { q, owner, available } = req.query;
  const filter = {};
  if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { author: new RegExp(q, 'i') }];
  if (owner) filter.owner = owner;
  if (available === 'true') filter.isAvailable = true;

  const books = await Book.find(filter).populate('owner', 'name email');
  res.json(books);
});

// === GET SINGLE BOOK ===
exports.getBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id).populate('owner', 'name email');
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// === UPDATE BOOK ===
exports.updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  if (book.owner.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not owner' });

  Object.assign(book, req.body);
  await book.save();
  res.json(book);
});

// === DELETE BOOK ===
exports.deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  if (book.owner.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not owner' });

  await book.deleteOne();
  res.json({ message: 'Book removed' });
});
