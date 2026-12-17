const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { uploadProfileImageMiddleware } = require('../middleware/uploadMiddleware');
const {
  getProfile,
  updateProfile,
  uploadProfileImage,
  getDashboardStats,
} = require('../controllers/userController');

const router = express.Router();

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/profile-image', uploadProfileImageMiddleware.single('image'), uploadProfileImage);
router.get('/dashboard-stats', getDashboardStats);

module.exports = router;
