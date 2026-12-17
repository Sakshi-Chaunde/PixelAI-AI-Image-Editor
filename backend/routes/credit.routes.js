const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getBalance,
  getHistory,
  getSummary,
} = require('../controllers/creditController');

const router = express.Router();

router.use(protect);

router.get('/balance', getBalance);
router.get('/history', getHistory);
router.get('/summary', getSummary);

module.exports = router;
