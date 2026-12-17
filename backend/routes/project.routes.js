const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getRecentProjects } = require('../controllers/projectController');

const router = express.Router();

router.use(protect);

router.get('/recent', getRecentProjects);

module.exports = router;
