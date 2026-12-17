import api from './api';

export const uploadImage = async (file, projectName, onProgress) => {
  const formData = new FormData();
  formData.append('image', file);
  if (projectName) {
    formData.append('projectName', projectName);
  }

  const { data } = await api.post('/image/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percent);
      }
    },
  });

  return data.data;
};

export const getMyUploads = async ({ page = 1, limit = 12, search = '', operationType = 'all', status = 'all', sort = 'newest' } = {}) => {
  const params = new URLSearchParams({ page, limit, sort });
  if (search) params.append('search', search);
  if (operationType && operationType !== 'all') params.append('operationType', operationType);
  if (status && status !== 'all') params.append('status', status);
  const { data } = await api.get(`/image/my-uploads?${params.toString()}`);
  return data;
};

export const deleteUploadedImage = async (projectId) => {
  const { data } = await api.delete(`/image/${projectId}`);
  return data;
};

export const removeBackground = async (projectId) => {
  const { data } = await api.post('/image/remove-background', { projectId }, { timeout: 60000 });
  return data.data;
};

export const resizeImage = async (projectId, { width, height, maintainAspect }) => {
  const { data } = await api.post('/image/resize', { projectId, width, height, maintainAspect }, { timeout: 30000 });
  return data.data;
};

export const compressImage = async (projectId, { quality, format }) => {
  const { data } = await api.post('/image/compress', { projectId, quality, format }, { timeout: 30000 });
  return data.data;
};

export const applyFilter = async (projectId, options) => {
  const { data } = await api.post('/image/filter', { projectId, ...options }, { timeout: 30000 });
  return data.data;
};

export const convertFormat = async (projectId, { targetFormat, backgroundColor }) => {
  const { data } = await api.post('/image/convert', { projectId, targetFormat, backgroundColor }, { timeout: 30000 });
  return data.data;
};
