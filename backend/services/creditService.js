const User = require('../models/User');
const CreditHistory = require('../models/CreditHistory');

const getCreditBalance = async (userId) => {
  const user = await User.findById(userId).select('credits');
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    err.code = 'USER_NOT_FOUND';
    throw err;
  }
  return user.credits;
};

const deductCredits = async (userId, amount, { description, operationType, projectId, referenceId, idempotencyKey } = {}) => {
  if (!amount || amount <= 0) {
    const err = new Error('Deduction amount must be positive');
    err.statusCode = 400;
    err.code = 'INVALID_AMOUNT';
    throw err;
  }

  if (idempotencyKey) {
    const existing = await CreditHistory.findOne({ idempotencyKey: `debit:${idempotencyKey}` });
    if (existing) {
      return { alreadyProcessed: true, balance: existing.balanceAfter, history: existing };
    }
  }

  const updatedUser = await User.findOneAndUpdate(
    { _id: userId, credits: { $gte: amount } },
    { $inc: { credits: -amount } },
    { new: true }
  ).select('credits');

  if (!updatedUser) {
    const currentBalance = await getCreditBalance(userId);
    const err = new Error(`Insufficient credits. Required: ${amount}, Available: ${currentBalance}`);
    err.statusCode = 402;
    err.code = 'INSUFFICIENT_CREDITS';
    err.requiredCredits = amount;
    err.availableCredits = currentBalance;
    throw err;
  }

  const history = await CreditHistory.create({
    userId,
    type: 'debit',
    amount: -amount,
    description: description || `Used ${amount} credits for ${operationType}`,
    operationType: operationType || 'image-processing',
    projectId: projectId || null,
    referenceId: referenceId || null,
    idempotencyKey: idempotencyKey ? `debit:${idempotencyKey}` : undefined,
    balanceAfter: updatedUser.credits,
  });

  return { alreadyProcessed: false, balance: updatedUser.credits, history };
};

const refundCredits = async (userId, amount, { description, operationType, projectId, referenceId, idempotencyKey } = {}) => {
  if (!amount || amount <= 0) return null;

  if (idempotencyKey) {
    const existingRefund = await CreditHistory.findOne({ idempotencyKey: `refund:${idempotencyKey}` });
    if (existingRefund) {
      return { alreadyRefunded: true, balance: existingRefund.balanceAfter, history: existingRefund };
    }
  }

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { $inc: { credits: amount } },
    { new: true }
  ).select('credits');

  if (!updatedUser) return null;

  const history = await CreditHistory.create({
    userId,
    type: 'refund',
    amount: amount,
    description: description || `Refunded ${amount} credits for failed ${operationType}`,
    operationType: operationType || 'refund',
    projectId: projectId || null,
    referenceId: referenceId || null,
    idempotencyKey: idempotencyKey ? `refund:${idempotencyKey}` : undefined,
    balanceAfter: updatedUser.credits,
  });

  return { alreadyRefunded: false, balance: updatedUser.credits, history };
};

const addCredits = async (userId, amount, { description, operationType, referenceId, idempotencyKey } = {}) => {
  if (!amount || amount <= 0) {
    const err = new Error('Credit amount must be positive');
    err.statusCode = 400;
    err.code = 'INVALID_AMOUNT';
    throw err;
  }

  if (idempotencyKey) {
    const existing = await CreditHistory.findOne({ idempotencyKey: `credit:${idempotencyKey}` });
    if (existing) {
      return { alreadyProcessed: true, balance: existing.balanceAfter, history: existing };
    }
  }

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { $inc: { credits: amount } },
    { new: true }
  ).select('credits');

  const history = await CreditHistory.create({
    userId,
    type: 'credit',
    amount,
    description: description || `Added ${amount} credits`,
    operationType: operationType || 'system',
    referenceId: referenceId || null,
    idempotencyKey: idempotencyKey ? `credit:${idempotencyKey}` : undefined,
    balanceAfter: updatedUser.credits,
  });

  return { alreadyProcessed: false, balance: updatedUser.credits, history };
};

const getCreditHistory = async (userId, { page = 1, limit = 15, type = 'all' } = {}) => {
  const query = { userId };
  if (type && type !== 'all') {
    query.type = type;
  }

  const [history, total] = await Promise.all([
    CreditHistory.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    CreditHistory.countDocuments(query),
  ]);

  return {
    history,
    pagination: {
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  };
};

const getCreditSummary = async (userId) => {
  const [balance, stats, recentActivity] = await Promise.all([
    getCreditBalance(userId),
    CreditHistory.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: '$type',
          total: { $sum: { $abs: '$amount' } },
        },
      },
    ]),
    CreditHistory.find({ userId }).sort({ createdAt: -1 }).limit(5),
  ]);

  const summary = {
    balance,
    totalEarned: 0,
    totalConsumed: 0,
    totalRefunded: 0,
    recentActivity,
  };

  stats.forEach((s) => {
    if (s._id === 'credit') summary.totalEarned = s.total;
    if (s._id === 'debit') summary.totalConsumed = s.total;
    if (s._id === 'refund') summary.totalRefunded = s.total;
  });

  return summary;
};

module.exports = {
  getCreditBalance,
  deductCredits,
  refundCredits,
  addCredits,
  getCreditHistory,
  getCreditSummary,
};
