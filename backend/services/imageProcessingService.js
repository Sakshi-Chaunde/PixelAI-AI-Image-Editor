const axios = require('axios');
const sharp = require('sharp');

const MAX_DIMENSION = 4096;
const ALLOWED_FORMATS = ['jpeg', 'jpg', 'png', 'webp'];

const fetchSourceBuffer = async (imageUrl) => {
  const response = await axios.get(imageUrl, {
    responseType: 'arraybuffer',
    timeout: 15000,
  });
  return Buffer.from(response.data);
};

const resizeImageBuffer = async (sourceBuffer, { width, height, maintainAspect = true }) => {
  const w = Number(width);
  const h = Number(height);

  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1 || w > MAX_DIMENSION || h > MAX_DIMENSION) {
    const err = new Error(`Width and height must be between 1 and ${MAX_DIMENSION}px`);
    err.statusCode = 400;
    err.code = 'INVALID_DIMENSIONS';
    throw err;
  }

  const meta = await sharp(sourceBuffer).metadata();
  const fit = maintainAspect ? 'inside' : 'fill';

  const buffer = await sharp(sourceBuffer)
    .resize(Math.round(w), Math.round(h), { fit, withoutEnlargement: false })
    .toBuffer();

  const outMeta = await sharp(buffer).metadata();
  return { buffer, outMeta, inMeta: meta };
};

const compressImageBuffer = async (sourceBuffer, { quality = 75, format }) => {
  const q = Number(quality);
  if (!Number.isFinite(q) || q < 10 || q > 100) {
    const err = new Error('Quality must be between 10 and 100');
    err.statusCode = 400;
    err.code = 'INVALID_QUALITY';
    throw err;
  }

  const meta = await sharp(sourceBuffer).metadata();
  const targetFormat = (format || meta.format || 'jpeg').toLowerCase();
  const normalizedFormat = targetFormat === 'jpg' ? 'jpeg' : targetFormat;

  if (!['jpeg', 'png', 'webp'].includes(normalizedFormat)) {
    const err = new Error('Supported compression formats: jpeg, png, webp');
    err.statusCode = 400;
    err.code = 'UNSUPPORTED_FORMAT';
    throw err;
  }

  let pipeline = sharp(sourceBuffer);
  if (normalizedFormat === 'jpeg') {
    pipeline = pipeline.jpeg({ quality: Math.round(q), mozjpeg: true });
  } else if (normalizedFormat === 'webp') {
    pipeline = pipeline.webp({ quality: Math.round(q) });
  } else {
    pipeline = pipeline.png({ compressionLevel: 9, palette: true, quality: Math.round(q) });
  }

  const buffer = await pipeline.toBuffer();
  const outMeta = await sharp(buffer).metadata();
  return { buffer, outMeta, inMeta: meta };
};

const filterImageBuffer = async (
  sourceBuffer,
  { brightness = 100, contrast = 100, saturation = 100, grayscale = false, sepia = false, blur = 0, sharpen = false, rotate = 0 }
) => {
  const b = Number(brightness);
  const c = Number(contrast);
  const s = Number(saturation);
  const bl = Number(blur);
  const rot = Number(rotate);

  if (b < 20 || b > 200 || c < 20 || c > 200 || s < 0 || s > 200 || bl < 0 || bl > 20) {
    const err = new Error('Filter values are out of allowed range');
    err.statusCode = 400;
    err.code = 'INVALID_FILTER_VALUES';
    throw err;
  }

  const meta = await sharp(sourceBuffer).metadata();
  let pipeline = sharp(sourceBuffer);

  if (rot && [90, 180, 270].includes(rot)) {
    pipeline = pipeline.rotate(rot);
  }

  pipeline = pipeline.modulate({
    brightness: b / 100,
    saturation: s / 100,
  });

  if (c !== 100) {
    const factor = c / 100;
    pipeline = pipeline.linear(factor, -(128 * factor) + 128);
  }

  if (grayscale) {
    pipeline = pipeline.grayscale();
  }

  if (sepia) {
    pipeline = pipeline.recomb([
      [0.393, 0.769, 0.189],
      [0.349, 0.686, 0.168],
      [0.272, 0.534, 0.131],
    ]);
  }

  if (bl > 0) {
    pipeline = pipeline.blur(Math.max(0.3, bl));
  }

  if (sharpen) {
    pipeline = pipeline.sharpen();
  }

  const buffer = await pipeline.toBuffer();
  const outMeta = await sharp(buffer).metadata();
  return { buffer, outMeta, inMeta: meta };
};

const convertImageBuffer = async (sourceBuffer, { targetFormat = 'webp', backgroundColor = '#ffffff' }) => {
  const fmt = targetFormat.toLowerCase();
  if (!ALLOWED_FORMATS.includes(fmt)) {
    const err = new Error('Supported target formats: png, jpeg, webp');
    err.statusCode = 400;
    err.code = 'UNSUPPORTED_FORMAT';
    throw err;
  }

  const normalized = fmt === 'jpg' ? 'jpeg' : fmt;
  const meta = await sharp(sourceBuffer).metadata();
  let pipeline = sharp(sourceBuffer);

  if (normalized === 'jpeg') {
    pipeline = pipeline.flatten({ background: backgroundColor }).jpeg({ quality: 90 });
  } else if (normalized === 'webp') {
    pipeline = pipeline.webp({ quality: 90 });
  } else {
    pipeline = pipeline.png();
  }

  const buffer = await pipeline.toBuffer();
  const outMeta = await sharp(buffer).metadata();
  return { buffer, outMeta, inMeta: meta };
};

module.exports = {
  fetchSourceBuffer,
  resizeImageBuffer,
  compressImageBuffer,
  filterImageBuffer,
  convertImageBuffer,
};
