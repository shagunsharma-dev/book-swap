const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const { protect } = require('../middlewares/auth');

router.post('/', protect, requestController.createRequest);
router.get('/', protect, requestController.getRequests);
router.put('/:id', protect, requestController.updateRequest);
router.delete('/:id', protect, requestController.deleteRequest);

module.exports = router;
