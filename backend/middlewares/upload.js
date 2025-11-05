const multer = require('multer');
const storage = multer.memoryStorage(); // store in memory before sending to Cloudinary
module.exports = multer({ storage });
