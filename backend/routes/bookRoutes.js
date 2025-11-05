const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const upload = require('../middlewares/upload'); // ✅ import multer
const bookController = require('../controllers/bookController');

// Upload middleware handles 'image' field in multipart/form-data
router.get('/', bookController.getBooks);
router.post('/', protect, upload.single('image'), bookController.createBook);
router.get('/:id', bookController.getBook);
router.put('/:id', protect, bookController.updateBook);
router.delete('/:id', protect, bookController.deleteBook);

module.exports = router;
