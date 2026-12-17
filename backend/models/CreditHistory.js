const mongoose = require('mongoose');

const creditHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    type: {
      type: String,
      required: [true, 'Credit history type is required'],
      enum: ['credit', 'debit', 'refund'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    operationType: {
      type: String,
      default: 'system',
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      default: null,
    },
    referenceId: {
      type: String,
      index: true,
    },
    idempotencyKey: {
      type: String,
      sparse: true,
      unique: true,
    },
    balanceAfter: {
      type: Number,
      required: [true, 'Balance after is required'],
      min: [0, 'Balance cannot be negative'],
    },
  },
  { timestamps: true }
);

creditHistorySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('CreditHistory', creditHistorySchema);
