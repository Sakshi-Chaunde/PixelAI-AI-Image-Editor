const Project = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get recent projects for authenticated user
// @route   GET /api/projects/recent
exports.getRecentProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .limit(5)
    .select('projectName operationType imageFormat imageSize status processedImage createdAt');

  res.status(200).json({
    success: true,
    projects,
  });
});
