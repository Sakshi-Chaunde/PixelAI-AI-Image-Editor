const crypto = require('crypto');
const sharp = require('sharp');
const mongoose = require('mongoose');
const Project = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');
const { removeBackgroundFromUrl } = require('../services/backgroundRemovalService');
const { getOperationCost } = require('../config/creditConfig');
const { deductCredits, refundCredits } = require('../services/creditService');
const {
  fetchSourceBuffer,
  resizeImageBuffer,
  compressImageBuffer,
  filterImageBuffer,
  convertImageBuffer,
} = require('../services/imageProcessingService');

const ALLOWED_SHARP_FORMATS = ['jpeg', 'png', 'webp'];
const MAX_PIXEL_COUNT = 50000000; // 50 MP decompression bomb guard

// @desc    Upload original image to Cloudinary & save Project
// @route   POST /api/image/upload
exports.uploadImage = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    const err = new Error('Please select an image file to upload');
    err.statusCode = 400;
    err.code = 'NO_FILE';
    return next(err);
  }

  // Validate actual image content & metadata with sharp
  let metadata;
  try {
    metadata = await sharp(req.file.buffer).metadata();
  } catch {
    const err = new Error('Corrupted or invalid image file');
    err.statusCode = 400;
    err.code = 'INVALID_IMAGE';
    return next(err);
  }

  if (!metadata.format || !ALLOWED_SHARP_FORMATS.includes(metadata.format)) {
    const err = new Error('Image content does not match allowed formats (JPEG, PNG, WebP)');
    err.statusCode = 400;
    err.code = 'FORMAT_MISMATCH';
    return next(err);
  }

  if (metadata.width * metadata.height > MAX_PIXEL_COUNT) {
    const err = new Error('Image dimensions exceed maximum allowed pixel limit');
    err.statusCode = 400;
    err.code = 'IMAGE_TOO_LARGE';
    return next(err);
  }

  if (!isCloudinaryConfigured()) {
    const err = new Error('Cloudinary is not configured on the server');
    err.statusCode = 503;
    err.code = 'CLOUDINARY_NOT_CONFIGURED';
    return next(err);
  }

  const uniqueId = `img_${Date.now()}_${crypto.randomBytes(6).toString('hex')}`;
  const folder = `pixelai/users/${req.user._id}/originals`;

  const uploadResult = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: uniqueId,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(req.file.buffer);
  });

  try {
    const projectName =
      req.body.projectName?.trim() ||
      req.file.originalname.replace(/\.[^/.]+$/, '') ||
      'Untitled Project';

    const project = await Project.create({
      userId: req.user._id,
      projectName,
      originalImage: {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      },
      processedImage: {
        url: null,
        publicId: null,
      },
      operationType: 'upload',
      imageFormat: metadata.format,
      imageSize: req.file.size,
      status: 'uploaded',
      metadata: {
        width: metadata.width,
        height: metadata.height,
        mimeType: req.file.mimetype,
        originalFilename: req.file.originalname,
        uploadedAt: new Date().toISOString(),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Image uploaded successfully',
      data: {
        projectId: project._id,
        originalImage: project.originalImage.url,
        projectName: project.projectName,
        imageFormat: project.imageFormat,
        imageSize: project.imageSize,
        metadata: project.metadata,
      },
    });
  } catch (dbError) {
    // Rollback Cloudinary asset to prevent orphaned files
    await cloudinary.uploader.destroy(uploadResult.public_id).catch(() => {});
    return next(dbError);
  }
});

// @desc    Get uploaded images for authenticated user
// @route   GET /api/image/my-uploads
exports.getUploadedImages = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 12));
  const search = req.query.search?.trim();
  const operationType = req.query.operationType?.trim();
  const status = req.query.status?.trim();
  const sortOrder = req.query.sort === 'oldest' ? 1 : -1;

  const query = { userId: req.user._id };
  if (search) {
    query.projectName = { $regex: search, $options: 'i' };
  }
  if (operationType && operationType !== 'all') {
    query.operationType = operationType;
  }
  if (status && status !== 'all') {
    query.status = status;
  }

  const [projects, total] = await Promise.all([
    Project.find(query)
      .sort({ createdAt: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit),
    Project.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    projects,
    pagination: {
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  });
});

// @desc    Delete uploaded image & Cloudinary asset
// @route   DELETE /api/image/:projectId
exports.deleteUploadedImage = asyncHandler(async (req, res, next) => {
  const { projectId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    const err = new Error('Invalid project ID');
    err.statusCode = 400;
    err.code = 'INVALID_ID';
    return next(err);
  }

  const project = await Project.findOne({ _id: projectId, userId: req.user._id });
  if (!project) {
    const err = new Error('Project not found');
    err.statusCode = 404;
    err.code = 'NOT_FOUND';
    return next(err);
  }

  if (isCloudinaryConfigured() && project.originalImage?.publicId) {
    const result = await cloudinary.uploader.destroy(project.originalImage.publicId);
    if (result.result !== 'ok' && result.result !== 'not found') {
      const err = new Error('Failed to delete image from cloud storage');
      err.statusCode = 502;
      err.code = 'CLOUDINARY_DELETE_FAILED';
      return next(err);
    }
  }

  if (isCloudinaryConfigured() && project.processedImage?.publicId) {
    await cloudinary.uploader.destroy(project.processedImage.publicId).catch(() => {});
  }

  await project.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Project deleted successfully',
  });
});

// @desc    Remove background from an uploaded project image
// @route   POST /api/image/remove-background
exports.removeBackground = asyncHandler(async (req, res, next) => {
  const { projectId } = req.body;

  if (!projectId || !mongoose.Types.ObjectId.isValid(projectId)) {
    const err = new Error('Valid projectId is required');
    err.statusCode = 400;
    err.code = 'INVALID_ID';
    return next(err);
  }

  const project = await Project.findOne({ _id: projectId, userId: req.user._id });
  if (!project) {
    const err = new Error('Project not found');
    err.statusCode = 404;
    err.code = 'NOT_FOUND';
    return next(err);
  }

  if (!project.originalImage?.url) {
    const err = new Error('Project does not have a valid original image');
    err.statusCode = 400;
    err.code = 'NO_ORIGINAL_IMAGE';
    return next(err);
  }

  if (project.status === 'processing') {
    const err = new Error('This project is already being processed');
    err.statusCode = 409;
    err.code = 'ALREADY_PROCESSING';
    return next(err);
  }

  const startTime = Date.now();
  const cost = getOperationCost('remove-background');
  const idempotencyKey = req.headers['idempotency-key'] || `rembg_${project._id}_${startTime}`;

  const deduction = await deductCredits(req.user._id, cost, {
    description: `AI Background Removal for ${project.projectName}`,
    operationType: 'remove-background',
    projectId: project._id,
    idempotencyKey,
  });

  project.status = 'processing';
  await project.save();

  let uploadedProcessed = null;
  try {
    const { buffer, metadata: outMeta } = await removeBackgroundFromUrl(project.originalImage.url);

    if (!isCloudinaryConfigured()) {
      const err = new Error('Cloudinary is not configured on the server');
      err.statusCode = 503;
      err.code = 'CLOUDINARY_NOT_CONFIGURED';
      throw err;
    }

    const uniqueId = crypto.randomBytes(4).toString('hex');
    const folder = `pixelai/users/${req.user._id}/processed`;
    const publicId = `background-removed-${project._id}-${uniqueId}`;

    uploadedProcessed = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: publicId,
          resource_type: 'image',
          format: 'png',
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(buffer);
    });

    const previousPublicId = project.processedImage?.publicId;

    project.processedImage = {
      url: uploadedProcessed.secure_url,
      publicId: uploadedProcessed.public_id,
    };
    project.operationType = 'remove-background';
    project.status = 'completed';
    project.imageFormat = outMeta.format || 'png';
    project.metadata = {
      ...project.metadata,
      provider: 'ClearBackdrop',
      processedAt: new Date().toISOString(),
      outputWidth: outMeta.width,
      outputHeight: outMeta.height,
      durationMs: Date.now() - startTime,
    };

    await project.save();

    if (previousPublicId && previousPublicId !== uploadedProcessed.public_id) {
      await cloudinary.uploader.destroy(previousPublicId).catch(() => {});
    }

    res.status(200).json({
      success: true,
      message: 'Background removed successfully',
      data: {
        projectId: project._id,
        originalImage: project.originalImage.url,
        processedImage: project.processedImage.url,
        status: project.status,
        creditsDeducted: cost,
        creditsRemaining: deduction.balance,
        metadata: project.metadata,
      },
    });
  } catch (error) {
    if (uploadedProcessed?.public_id) {
      await cloudinary.uploader.destroy(uploadedProcessed.public_id).catch(() => {});
    }
    if (!deduction.alreadyProcessed) {
      await refundCredits(req.user._id, cost, {
        description: `Refund for failed Background Removal (${project.projectName})`,
        operationType: 'remove-background',
        projectId: project._id,
        idempotencyKey,
      }).catch(() => {});
    }
    project.status = 'failed';
    await project.save().catch(() => {});
    return next(error);
  }
});

const runSharpOperation = async (req, res, next, operationType, processorFn) => {
  const { projectId, ...options } = req.body;

  if (!projectId || !mongoose.Types.ObjectId.isValid(projectId)) {
    const err = new Error('Valid projectId is required');
    err.statusCode = 400;
    err.code = 'INVALID_ID';
    return next(err);
  }

  const project = await Project.findOne({ _id: projectId, userId: req.user._id });
  if (!project) {
    const err = new Error('Project not found');
    err.statusCode = 404;
    err.code = 'NOT_FOUND';
    return next(err);
  }

  if (!project.originalImage?.url) {
    const err = new Error('Project does not have a valid original image');
    err.statusCode = 400;
    err.code = 'NO_ORIGINAL_IMAGE';
    return next(err);
  }

  if (project.status === 'processing') {
    const err = new Error('This project is already being processed');
    err.statusCode = 409;
    err.code = 'ALREADY_PROCESSING';
    return next(err);
  }

  const startTime = Date.now();
  const cost = getOperationCost('remove-background');
  const idempotencyKey = req.headers['idempotency-key'] || `rembg_${project._id}_${startTime}`;

  const deduction = await deductCredits(req.user._id, cost, {
    description: `AI Background Removal for ${project.projectName}`,
    operationType: 'remove-background',
    projectId: project._id,
    idempotencyKey,
  });

  project.status = 'processing';
  await project.save();

  let uploadedProcessed = null;
  try {
    const sourceBuffer = await fetchSourceBuffer(project.originalImage.url);
    const { buffer, outMeta, inMeta } = await processorFn(sourceBuffer, options);

    if (!isCloudinaryConfigured()) {
      const err = new Error('Cloudinary is not configured on the server');
      err.statusCode = 503;
      err.code = 'CLOUDINARY_NOT_CONFIGURED';
      throw err;
    }

    const uniqueId = crypto.randomBytes(4).toString('hex');
    const folder = `pixelai/users/${req.user._id}/processed`;
    const publicId = `${operationType}-${project._id}-${uniqueId}`;

    uploadedProcessed = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: publicId,
          resource_type: 'image',
          format: outMeta.format || 'png',
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(buffer);
    });

    const previousPublicId = project.processedImage?.publicId;

    project.processedImage = {
      url: uploadedProcessed.secure_url,
      publicId: uploadedProcessed.public_id,
    };
    project.operationType = operationType;
    project.status = 'completed';
    project.imageFormat = outMeta.format || project.imageFormat;
    project.metadata = {
      ...project.metadata,
      options,
      inputFormat: inMeta.format,
      outputFormat: outMeta.format,
      outputWidth: outMeta.width,
      outputHeight: outMeta.height,
      originalSize: project.imageSize,
      processedSize: buffer.length,
      processedAt: new Date().toISOString(),
      durationMs: Date.now() - startTime,
    };

    await project.save();

    if (previousPublicId && previousPublicId !== uploadedProcessed.publicId) {
      await cloudinary.uploader.destroy(previousPublicId).catch(() => {});
    }

    res.status(200).json({
      success: true,
      message: `Image ${operationType} completed successfully`,
      data: {
        projectId: project._id,
        originalImage: project.originalImage.url,
        processedImage: project.processedImage.url,
        imageFormat: project.imageFormat,
        originalSize: project.imageSize,
        processedSize: buffer.length,
        status: project.status,
        creditsDeducted: cost,
        creditsRemaining: deduction.balance,
        metadata: project.metadata,
      },
    });
  } catch (error) {
    if (uploadedProcessed?.public_id) {
      await cloudinary.uploader.destroy(uploadedProcessed.public_id).catch(() => {});
    }
    if (!deduction.alreadyProcessed) {
      await refundCredits(req.user._id, cost, {
        description: `Refund for failed ${operationType} (${project.projectName})`,
        operationType,
        projectId: project._id,
        idempotencyKey,
      }).catch(() => {});
    }
    project.status = 'failed';
    await project.save().catch(() => {});
    return next(error);
  }
};

exports.resizeImage = asyncHandler(async (req, res, next) =>
  runSharpOperation(req, res, next, 'resize', resizeImageBuffer)
);

exports.compressImage = asyncHandler(async (req, res, next) =>
  runSharpOperation(req, res, next, 'compress', compressImageBuffer)
);

exports.applyFilter = asyncHandler(async (req, res, next) =>
  runSharpOperation(req, res, next, 'filter', filterImageBuffer)
);

exports.convertImage = asyncHandler(async (req, res, next) =>
  runSharpOperation(req, res, next, 'convert', convertImageBuffer)
);
