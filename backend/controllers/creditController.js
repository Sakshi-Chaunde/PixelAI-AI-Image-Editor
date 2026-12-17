const asyncHandler = require('../utils/asyncHandler');
const {
  getCreditBalance,
  getCreditHistory,
  getCreditSummary,
} = require('../services/creditService');

// @desc    Get authenticated user's credit balance
// @route   GET /api/credits/balance
exports.getBalance = asyncHandler(async (req, res) => {
  const balance = await getCreditBalance(req.user._id);
  res.status(200).json({
    success: true,
    credits: balance,
  });
});

// @desc    Get paginated credit history for authenticated user
// @route   GET /api/credits/history
exports.getHistory = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 15));
  const type = req.query.type?.trim() || 'all';

  const result = await getCreditHistory(req.user._id, { page, limit, type });

  res.status(200).json({
    success: true,
    ...result,
  });
});

// @desc    Get credit summary for authenticated user
// @route   GET /api/credits/summary
exports.getSummary = asyncHandler(async (req, res) => {
  const summary = await getCreditSummary(req.user._id);
  res.status(200).json({
    success: true,
    summary,
  });
});
