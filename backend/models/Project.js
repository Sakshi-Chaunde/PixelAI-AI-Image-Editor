const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    projectName: {
      type: String,
      trim: true,
      default: 'Untitled Project',
    },
    originalImage: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    processedImage: {
      url: { type: String, default: null },
      publicId: { type: String, default: null },
    },
    operationType: {
      type: String,
      required: [true, 'Operation type is required'],
      enum: ['upload', 'remove-bg', 'remove-background', 'resize', 'compress', 'filter', 'convert'],
      default: 'upload',
    },
    imageFormat: {
      type: String,
      default: 'png',
    },
    imageSize: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['uploaded', 'processing', 'pending', 'completed', 'failed'],
      default: 'uploaded',
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

projectSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);
