const axios = require('axios');
const sharp = require('sharp');

const isClearBackdropConfigured = () => {
  return Boolean(process.env.CLEARBACKDROP_API_KEY && process.env.CLEARBACKDROP_API_URL);
};

/**
 * Calls the configured ClearBackdrop AI background removal provider.
 * Downloads the image from Cloudinary and sends it as multipart/form-data ('image').
 * Validates the returned image buffer using sharp.
 *
 * @param {string} imageUrl - Trusted Cloudinary secure URL of the original image
 * @returns {Promise<{ buffer: Buffer, metadata: object }>}
 */
const removeBackgroundFromUrl = async (imageUrl) => {
  if (!isClearBackdropConfigured()) {
    const err = new Error(
      'ClearBackdrop AI provider is not configured. Set CLEARBACKDROP_API_KEY and CLEARBACKDROP_API_URL in backend/.env.'
    );
    err.statusCode = 503;
    err.code = 'PROVIDER_NOT_CONFIGURED';
    throw err;
  }

  let imageBuffer;
  try {
    const imgResponse = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      timeout: 15000,
    });
    imageBuffer = Buffer.from(imgResponse.data);
  } catch {
    const err = new Error('Failed to fetch original image for processing.');
    err.statusCode = 502;
    err.code = 'IMAGE_FETCH_FAILED';
    throw err;
  }

  const formData = new FormData();
  formData.append('image', new Blob([imageBuffer], { type: 'image/png' }), 'image.png');

  let response;
  try {
    response = await axios.post(process.env.CLEARBACKDROP_API_URL, formData, {
      headers: {
        'x-api-key': process.env.CLEARBACKDROP_API_KEY,
      },
      responseType: 'arraybuffer',
      timeout: 30000,
    });
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      const err = new Error('AI background removal timed out. Please try again.');
      err.statusCode = 504;
      err.code = 'PROVIDER_TIMEOUT';
      throw err;
    }
    if (error.response?.status === 429) {
      const err = new Error('AI provider rate limit reached. Please wait a moment and retry.');
      err.statusCode = 429;
      err.code = 'PROVIDER_RATE_LIMIT';
      throw err;
    }
    console.error(
      'ClearBackdrop API Error:',
      error.response?.status,
      error.response?.data ? Buffer.from(error.response.data).toString('utf8').slice(0, 300) : error.message
    );
    const err = new Error('AI background removal provider failed to process the image.');
    err.statusCode = 502;
    err.code = 'PROVIDER_ERROR';
    throw err;
  }

  const outputBuffer = Buffer.from(response.data);
  let outputMeta;
  try {
    outputMeta = await sharp(outputBuffer).metadata();
  } catch {
    const err = new Error('AI provider returned an invalid image response.');
    err.statusCode = 502;
    err.code = 'INVALID_PROVIDER_RESPONSE';
    throw err;
  }

  return { buffer: outputBuffer, metadata: outputMeta };
};

module.exports = { removeBackgroundFromUrl, isClearBackdropConfigured };
