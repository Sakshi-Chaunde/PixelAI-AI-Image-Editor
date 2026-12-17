const express = require('express');
const rateLimit = require('express-rate-limit');
const { protect } = require('../middleware/authMiddleware');
const { uploadImageMiddleware } = require('../middleware/uploadMiddleware');
const {
  uploadImage,
  getUploadedImages,
  deleteUploadedImage,
  removeBackground,
  resizeImage,
  compressImage,
  applyFilter,
  convertImage,
} = require('../controllers/imageController');

const router = express.Router();

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many upload requests. Please try again later.',
    },
  },
});

router.use(protect);

router.post('/upload', uploadLimiter, uploadImageMiddleware.single('image'), uploadImage);
router.post('/remove-background', uploadLimiter, removeBackground);
router.post('/resize', uploadLimiter, resizeImage);
router.post('/compress', uploadLimiter, compressImage);
router.post('/filter', uploadLimiter, applyFilter);
router.post('/convert', uploadLimiter, convertImage);
router.get('/my-uploads', getUploadedImages);
router.delete('/:projectId', deleteUploadedImage);

module.exports = router;
