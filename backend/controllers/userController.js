const User = require('../models/User');
const Project = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

const formatSafeProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  profileImage: user.profileImage,
  credits: user.credits,
  role: user.role,
  authProvider: user.authProvider,
  isActive: user.isActive,
  createdAt: user.createdAt,
});

// @desc    Get current user profile
// @route   GET /api/user/profile
exports.getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: formatSafeProfile(req.user),
  });
});

// @desc    Update current user profile (name only)
// @route   PUT /api/user/profile
exports.updateProfile = asyncHandler(async (req, res, next) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    const err = new Error('Name must be at least 2 characters long');
    err.statusCode = 400;
    err.code = 'VALIDATION_ERROR';
    return next(err);
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    { name: name.trim() },
    { new: true, runValidators: true }
  ).select('-password');

  res.status(200).json({
    success: true,
    user: formatSafeProfile(updatedUser),
  });
});

// @desc    Upload profile image to Cloudinary
// @route   POST /api/user/profile-image
exports.uploadProfileImage = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    const err = new Error('Please select an image file to upload');
    err.statusCode = 400;
    err.code = 'NO_FILE';
    return next(err);
  }

  if (!isCloudinaryConfigured()) {
    const err = new Error('Cloudinary is not configured on the server');
    err.statusCode = 503;
    err.code = 'CLOUDINARY_NOT_CONFIGURED';
    return next(err);
  }

  const uploadResult = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `pixelai/profiles/${req.user._id}`,
        resource_type: 'image',
        transformation: [{ width: 400, height: 400, crop: 'fill', gravity: 'face' }],
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(req.file.buffer);
  });

  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    { profileImage: uploadResult.secure_url },
    { new: true }
  ).select('-password');

  res.status(200).json({
    success: true,
    user: formatSafeProfile(updatedUser),
  });
});

// @desc    Get dashboard statistics
// @route   GET /api/user/dashboard-stats
exports.getDashboardStats = asyncHandler(async (req, res) => {
  const totalProjects = await Project.countDocuments({ userId: req.user._id });
  const recentProjectCount = Math.min(totalProjects, 5);

  res.status(200).json({
    success: true,
    stats: {
      totalProjects,
      availableCredits: req.user.credits,
      recentProjectCount,
    },
  });
});
