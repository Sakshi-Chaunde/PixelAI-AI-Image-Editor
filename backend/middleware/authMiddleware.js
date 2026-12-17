const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    const error = new Error('Not authorized, authentication token missing');
    error.statusCode = 401;
    error.code = 'UNAUTHORIZED';
    return next(error);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user || !user.isActive) {
      const error = new Error('Not authorized, user account not found or inactive');
      error.statusCode = 401;
      error.code = 'UNAUTHORIZED';
      return next(error);
    }

    req.user = user;
    next();
  } catch (err) {
    const error = new Error(
      err.name === 'TokenExpiredError'
        ? 'Session expired, please log in again'
        : 'Not authorized, invalid token'
    );
    error.statusCode = 401;
    error.code = 'UNAUTHORIZED';
    return next(error);
  }
});

module.exports = { protect };
