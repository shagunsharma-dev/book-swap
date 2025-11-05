const asyncHandler = require('express-async-handler');
const Request = require('../models/Request');
const Book = require('../models/Book');

exports.createRequest = asyncHandler(async (req, res) => {
  const { bookId, message } = req.body;
  const book = await Book.findById(bookId);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  if (book.owner.toString() === req.user._id.toString()) return res.status(400).json({ message: 'Cannot request your own book' });

  const existing = await Request.findOne({ book: bookId, requester: req.user._id, status: 'pending' });
  if (existing) return res.status(400).json({ message: 'You already have a pending request' });

  const reqDoc = await Request.create({
    book: bookId,
    requester: req.user._id,
    owner: book.owner,
    message
  });
  res.status(201).json(reqDoc);
});

exports.getRequests = asyncHandler(async (req, res) => {
  // show incoming and outgoing for the user
  const incoming = await Request.find({ owner: req.user._id }).populate('book requester', 'title name');
  const outgoing = await Request.find({ requester: req.user._id }).populate('book owner', 'title name');
  res.json({ incoming, outgoing });
});

exports.updateRequest = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'accepted' or 'declined'
  const reqDoc = await Request.findById(id).populate('book');
  if (!reqDoc) return res.status(404).json({ message: 'Request not found' });
  if (reqDoc.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not owner' });

  reqDoc.status = status;
  reqDoc.respondedAt = new Date();
  await reqDoc.save();

  if (status === 'accepted') {
    const book = await Book.findById(reqDoc.book._id);
    book.isAvailable = false;
    await book.save();
  }
  res.json(reqDoc);
});

exports.deleteRequest = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const reqDoc = await Request.findById(id);
  if (!reqDoc) return res.status(404).json({ message: 'Request not found' });
  if (req.user._id.toString() !== reqDoc.requester.toString() && req.user._id.toString() !== reqDoc.owner.toString()) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  await reqDoc.remove();
  res.json({ message: 'Request removed' });
});
