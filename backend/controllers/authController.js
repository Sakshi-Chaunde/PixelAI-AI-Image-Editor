const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const CreditHistory = require('../models/CreditHistory');
const asyncHandler = require('../utils/asyncHandler');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  };
};

const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  profileImage: user.profileImage,
  credits: user.credits,
  role: user.role,
  authProvider: user.authProvider,
});

// @desc    Register a new user
// @route   POST /api/auth/signup
exports.signup = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    const err = new Error('Name, email, and password are required');
    err.statusCode = 400;
    err.code = 'VALIDATION_ERROR';
    return next(err);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(normalizedEmail)) {
    const err = new Error('Please provide a valid email address');
    err.statusCode = 400;
    err.code = 'INVALID_EMAIL';
    return next(err);
  }

  if (password.length < 8) {
    const err = new Error('Password must be at least 8 characters long');
    err.statusCode = 400;
    err.code = 'WEAK_PASSWORD';
    return next(err);
  }

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    const err = new Error('An account with this email already exists');
    err.statusCode = 409;
    err.code = 'EMAIL_EXISTS';
    return next(err);
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    authProvider: 'local',
    credits: 20,
  });

  await CreditHistory.create({
    userId: user._id,
    type: 'credit',
    amount: 20,
    description: 'Welcome bonus credits on signup',
    balanceAfter: 20,
  });

  const token = signToken(user._id);
  res.cookie('token', token, getCookieOptions());

  res.status(201).json({
    success: true,
    user: formatUser(user),
  });
});

// @desc    Login user
// @route   POST /api/auth/login
exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const err = new Error('Email and password are required');
    err.statusCode = 400;
    err.code = 'VALIDATION_ERROR';
    return next(err);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+password');

  if (!user) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    err.code = 'INVALID_CREDENTIALS';
    return next(err);
  }

  if (!user.isActive) {
    const err = new Error('Your account has been deactivated');
    err.statusCode = 403;
    err.code = 'ACCOUNT_INACTIVE';
    return next(err);
  }

  if (user.authProvider === 'google' && !user.password) {
    const err = new Error('This account uses Google Sign-In. Please continue with Google.');
    err.statusCode = 400;
    err.code = 'GOOGLE_ACCOUNT_ONLY';
    return next(err);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    err.code = 'INVALID_CREDENTIALS';
    return next(err);
  }

  const token = signToken(user._id);
  res.cookie('token', token, getCookieOptions());

  res.status(200).json({
    success: true,
    user: formatUser(user),
  });
});

// @desc    Google OAuth Login / Signup
// @route   POST /api/auth/google
exports.googleAuth = asyncHandler(async (req, res, next) => {
  const { credential } = req.body;

  if (!credential) {
    const err = new Error('Google ID token is required');
    err.statusCode = 400;
    err.code = 'VALIDATION_ERROR';
    return next(err);
  }

  if (!process.env.GOOGLE_CLIENT_ID) {
    const err = new Error('Google OAuth is not configured on the server');
    err.statusCode = 500;
    err.code = 'OAUTH_NOT_CONFIGURED';
    return next(err);
  }

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    payload = ticket.getPayload();
  } catch (error) {
    const err = new Error('Invalid or expired Google token');
    err.statusCode = 401;
    err.code = 'INVALID_GOOGLE_TOKEN';
    return next(err);
  }

  const { sub: googleId, email, name, picture } = payload;
  const normalizedEmail = email.trim().toLowerCase();

  let user = await User.findOne({ googleId });

  if (!user) {
    const existingEmailUser = await User.findOne({ email: normalizedEmail });
    if (existingEmailUser) {
      const err = new Error(
        'An account with this email already exists using email/password. Please sign in with your password.'
      );
      err.statusCode = 409;
      err.code = 'ACCOUNT_CONFLICT';
      return next(err);
    }

    user = await User.create({
      name: name || 'PixelAI User',
      email: normalizedEmail,
      googleId,
      authProvider: 'google',
      profileImage: picture || '',
      credits: 20,
    });

    await CreditHistory.create({
      userId: user._id,
      type: 'credit',
      amount: 20,
      description: 'Welcome bonus credits on Google signup',
      balanceAfter: 20,
    });
  }

  if (!user.isActive) {
    const err = new Error('Your account has been deactivated');
    err.statusCode = 403;
    err.code = 'ACCOUNT_INACTIVE';
    return next(err);
  }

  const token = signToken(user._id);
  res.cookie('token', token, getCookieOptions());

  res.status(200).json({
    success: true,
    user: formatUser(user),
  });
});

// @desc    Logout user & clear cookie
// @route   POST /api/auth/logout
exports.logout = asyncHandler(async (req, res) => {
  const options = getCookieOptions();
  res.clearCookie('token', {
    httpOnly: options.httpOnly,
    secure: options.secure,
    sameSite: options.sameSite,
    path: options.path,
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

// @desc    Get current authenticated user
// @route   GET /api/auth/me
exports.getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: formatUser(req.user),
  });
});
